<?php

namespace App\Http\Controllers;

use App\Models\ContentItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use RuntimeException;

class ContentController extends Controller
{
    private const COLLECTIONS = [
        'regions',
        'cities',
        'monuments',
        'natureSites',
        'experiences',
        'gastronomy',
        'hotels',
        'packages',
        'blogArticles',
    ];

    public function index(): JsonResponse
    {
        $collections = array_fill_keys(self::COLLECTIONS, []);
        $siteImages = [];

        foreach (ContentItem::query()->orderBy('id')->get() as $item) {
            if ($item->collection === 'siteImages') {
                $siteImages[$item->item_id] = $item->payload['url'];

                continue;
            }

            if (array_key_exists($item->collection, $collections)) {
                $collections[$item->collection][] = $item->payload;
            }
        }

        return response()->json([
            'collections' => $collections,
            'siteImages' => $siteImages,
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $collectionRules = [];
        foreach (self::COLLECTIONS as $collection) {
            $collectionRules["collections.$collection"] = ['present', 'array'];
        }

        $data = $request->validate([
            'collections' => ['required', 'array:'.implode(',', self::COLLECTIONS)],
            ...$collectionRules,
            'collections.*.*' => ['required', 'array'],
            'collections.*.*.id' => ['required', 'string', 'max:191'],
            'siteImages' => ['present', 'array'],
            'siteImages.*' => ['required', 'string', 'max:20000000'],
        ]);

        foreach (self::COLLECTIONS as $collection) {
            $ids = array_column($data['collections'][$collection], 'id');
            if (count($ids) !== count(array_unique($ids))) {
                throw ValidationException::withMessages([
                    "collections.$collection" => ['Item IDs must be unique within a collection.'],
                ]);
            }
        }

        $data['collections'] = $this->normalizeImageValues($data['collections']);
        $data['siteImages'] = array_map(
            fn (string $src): string => $this->normalizeImageValue($src),
            $data['siteImages']
        );

        DB::transaction(function () use ($data): void {
            foreach (self::COLLECTIONS as $collection) {
                $items = $data['collections'][$collection];
                $ids = array_column($items, 'id');
                $now = now();

                if ($items !== []) {
                    $rows = array_map(
                        fn (array $item): array => [
                            'collection' => $collection,
                            'item_id' => $item['id'],
                            'payload' => json_encode(
                                $item,
                                JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
                            ),
                            'created_at' => $now,
                            'updated_at' => $now,
                        ],
                        $items
                    );

                    DB::table('content_items')->upsert(
                        $rows,
                        ['collection', 'item_id'],
                        ['payload', 'updated_at']
                    );
                }

                $query = DB::table('content_items')->where('collection', $collection);
                if ($ids === []) {
                    $query->delete();
                } else {
                    $query->whereNotIn('item_id', $ids)->delete();
                }
            }

            foreach ($data['siteImages'] as $imageId => $url) {
                ContentItem::query()->updateOrCreate(
                    ['collection' => 'siteImages', 'item_id' => (string) $imageId],
                    ['payload' => ['url' => $url]]
                );
            }
        });

        return $this->index();
    }

    private function normalizeImageValues(mixed $value, bool $imageContext = false): mixed
    {
        if (is_string($value)) {
            return $imageContext ? $this->normalizeImageValue($value) : $value;
        }

        if (! is_array($value)) {
            return $value;
        }

        foreach ($value as $key => $nestedValue) {
            $nestedImageContext = $imageContext || in_array($key, ['image', 'gallery'], true);
            $value[$key] = $this->normalizeImageValues($nestedValue, $nestedImageContext);
        }

        return $value;
    }

    private function normalizeImageValue(string $src): string
    {
        $src = $this->removeLocalhostFromImageUrl($src);

        return str_starts_with($src, 'data:image/')
            ? $this->storeInlineImage($src)
            : $src;
    }

    private function removeLocalhostFromImageUrl(string $src): string
    {
        if (! preg_match('/^https?:\/\//i', $src)) {
            return $src;
        }

        $parts = parse_url($src);
        $host = strtolower(trim($parts['host'] ?? '', '[]'));
        if (! in_array($host, ['localhost', '127.0.0.1', '::1'], true)) {
            return $src;
        }

        return ($parts['path'] ?? '/')
            .(isset($parts['query']) ? '?'.$parts['query'] : '')
            .(isset($parts['fragment']) ? '#'.$parts['fragment'] : '');
    }

    private function storeInlineImage(string $src): string
    {
        if (strlen($src) > 14 * 1024 * 1024
            || ! preg_match('/^data:(image\/(?:jpeg|png|gif|webp));base64,([A-Za-z0-9+\/=\r\n]+)$/D', $src, $matches)) {
            throw ValidationException::withMessages([
                'images' => ['Images must be valid JPEG, PNG, GIF, or WebP files smaller than 10 MB.'],
            ]);
        }

        $contents = base64_decode(str_replace(["\r", "\n"], '', $matches[2]), true);
        if ($contents === false || strlen($contents) > 10 * 1024 * 1024) {
            throw ValidationException::withMessages([
                'images' => ['Images must be valid JPEG, PNG, GIF, or WebP files smaller than 10 MB.'],
            ]);
        }

        $mimeType = (new \finfo(FILEINFO_MIME_TYPE))->buffer($contents);
        if ($mimeType !== $matches[1]) {
            throw ValidationException::withMessages([
                'images' => ['The image content does not match its declared file type.'],
            ]);
        }

        $extension = [
            'image/jpeg' => 'jpg',
            'image/png' => 'png',
            'image/gif' => 'gif',
            'image/webp' => 'webp',
        ][$mimeType] ?? null;

        if ($extension === null) {
            throw ValidationException::withMessages([
                'images' => ['Only JPEG, PNG, GIF, and WebP images are supported.'],
            ]);
        }

        $path = 'content-images/'.hash('sha256', $contents).'.'.$extension;
        $disk = Storage::disk('public');
        if (! $disk->exists($path) && ! $disk->put($path, $contents)) {
            throw new RuntimeException('Unable to store uploaded content image.');
        }

        return '/storage/'.$path;
    }
}

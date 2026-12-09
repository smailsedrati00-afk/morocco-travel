<?php

namespace App\Http\Controllers;

use App\Models\ContentItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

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
}

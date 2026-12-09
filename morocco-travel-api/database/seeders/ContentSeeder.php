<?php

namespace Database\Seeders;

use App\Models\ContentItem;
use Illuminate\Database\Seeder;
use RuntimeException;

class ContentSeeder extends Seeder
{
    public function run(): void
    {
        $path = database_path('seeders/content.json');
        if (! is_file($path)) {
            throw new RuntimeException('Content seed data is missing. Run `npm run export:content` from the frontend project.');
        }

        $content = json_decode(file_get_contents($path), true, flags: JSON_THROW_ON_ERROR);

        foreach ($content['collections'] as $collection => $items) {
            foreach ($items as $item) {
                ContentItem::query()->firstOrCreate(
                    ['collection' => $collection, 'item_id' => $item['id']],
                    ['payload' => $item]
                );
            }
        }

        foreach ($content['siteImages'] as $id => $url) {
            ContentItem::query()->firstOrCreate(
                ['collection' => 'siteImages', 'item_id' => $id],
                ['payload' => ['url' => $url]]
            );
        }
    }
}

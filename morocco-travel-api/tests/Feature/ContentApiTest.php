<?php

namespace Tests\Feature;

use App\Models\ContentItem;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContentApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_content_endpoint_returns_database_content_and_site_images(): void
    {
        ContentItem::query()->create([
            'collection' => 'cities',
            'item_id' => 'marrakech',
            'payload' => ['id' => 'marrakech', 'name' => 'Marrakech'],
        ]);
        ContentItem::query()->create([
            'collection' => 'siteImages',
            'item_id' => 'heroSahara',
            'payload' => ['url' => 'https://example.test/sahara.jpg'],
        ]);

        $this->getJson('/api/content')
            ->assertOk()
            ->assertJsonPath('collections.cities.0.name', 'Marrakech')
            ->assertJsonPath('siteImages.heroSahara', 'https://example.test/sahara.jpg')
            ->assertJsonPath('collections.regions', []);
    }

    public function test_content_endpoint_replaces_database_content_and_site_images(): void
    {
        ContentItem::query()->create([
            'collection' => 'cities',
            'item_id' => 'old-city',
            'payload' => ['id' => 'old-city'],
        ]);

        $collections = array_fill_keys([
            'regions',
            'cities',
            'monuments',
            'natureSites',
            'experiences',
            'gastronomy',
            'hotels',
            'packages',
            'blogArticles',
        ], []);
        $collections['cities'] = [['id' => 'new-city', 'name' => 'New City']];

        $this->putJson('/api/content', [
            'collections' => $collections,
            'siteImages' => ['heroSahara' => 'https://example.test/new-sahara.jpg'],
        ])
            ->assertOk()
            ->assertJsonPath('collections.cities.0.name', 'New City')
            ->assertJsonPath('siteImages.heroSahara', 'https://example.test/new-sahara.jpg');

        $this->assertDatabaseMissing('content_items', ['collection' => 'cities', 'item_id' => 'old-city']);
        $this->assertDatabaseHas('content_items', ['collection' => 'cities', 'item_id' => 'new-city']);
    }

    public function test_content_endpoint_rejects_duplicate_ids_in_a_collection(): void
    {
        $collections = array_fill_keys([
            'regions',
            'cities',
            'monuments',
            'natureSites',
            'experiences',
            'gastronomy',
            'hotels',
            'packages',
            'blogArticles',
        ], []);
        $collections['cities'] = [['id' => 'duplicate'], ['id' => 'duplicate']];

        $this->putJson('/api/content', [
            'collections' => $collections,
            'siteImages' => [],
        ])->assertUnprocessable();
    }
}

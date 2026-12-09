<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('content_items', function (Blueprint $table): void {
            $table->id();
            $table->string('collection', 40);
            $table->string('item_id', 191);
            $table->json('payload');
            $table->timestamps();
            $table->unique(['collection', 'item_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('content_items');
    }
};

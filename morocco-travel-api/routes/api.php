<?php

use App\Http\Controllers\ContentController;
use Illuminate\Support\Facades\Route;

Route::get('/content', [ContentController::class, 'index']);
Route::put('/content', [ContentController::class, 'update']);

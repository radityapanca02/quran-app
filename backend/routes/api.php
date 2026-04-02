<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SurahController;


/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/health', function () {
    return response()->json([
        'status' => true,
        'message' => 'API Is Working Perfectly! 🚀',
        'data' => null
    ]);
});

Route::get('/list-surah', [SurahController::class, 'index']);
Route::get('/surah/{id}', [SurahController::class, 'show']);
Route::get('/juz/{id}', [SurahController::class, 'showJuz']);
Route::get('/tafsir/{id}', [SurahController::class, 'tafsir']);

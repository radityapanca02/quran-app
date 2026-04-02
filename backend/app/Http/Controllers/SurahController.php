<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class SurahController extends Controller
{
    public function index()
    {
        $res = Http::get('https://equran.id/api/v2/surat');
        return response()->json($res->json()['data']);
    }

    public function show($id)
    {
        $res = Http::get("https://equran.id/api/v2/surat/{$id}");
        return response()->json($res->json()['data']);
    }

    public function tafsir($id)
    {
        $res = Http::get("https://equran.id/api/v2/tafsir/{$id}");
        return response()->json($res->json()['data']);
    }

    public function showJuz(Request $request, $id)
    {
        $lang = $request->query('lang', 'id');
        $translationEdition = ($lang === 'en') ? 'en.sahih' : 'id.indonesian';

        $arabRes = Http::get("https://api.alquran.cloud/v1/juz/{$id}/quran-tajweed");
        $transRes = Http::get("https://api.alquran.cloud/v1/juz/{$id}/{$translationEdition}");

        return response()->json([
            $arabRes->json()['data'],
            $transRes->json()['data']
        ]);
    }
}

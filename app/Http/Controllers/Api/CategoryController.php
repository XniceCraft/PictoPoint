<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        // Ambil semua kategori beserta produk-produknya
        $categories = Category::with('products')->get();

        return response()->json([
            'data' => $categories
        ]);
    }
}

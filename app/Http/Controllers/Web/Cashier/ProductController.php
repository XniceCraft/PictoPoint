<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Events\ProductDataUpdated;
use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::with('categories')->orderByDesc('stock')->get();
        return Inertia::render('Cashier/Product', compact('products'));
    }

    public function update(Request $request, Product $product) {
        $fields = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|numeric|min:0',
        ]);

        $product->update($fields);

        ProductDataUpdated::dispatch();

        return back()->with('success', 'Produk berhasil diubah');
    }
}

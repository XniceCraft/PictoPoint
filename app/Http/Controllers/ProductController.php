<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Http\Request;
use Spatie\LaravelImageOptimizer\Facades\ImageOptimizer;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = Product::all();
        return response()->json($products);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $fields = $request->validate([
            "name" => "required|string|max:255",
            "description" => "required|string|max:2048",
            "price" => "required|integer|min:0",
            "stock" => "required|integer|min:0",
            "image" => "required|image|mimes:jpg,png|max:2048",
            "categories" => "required|array",
            'categories.*' => 'integer'
        ]);

        $product = new Product(
            [
                "name" => $fields["name"],
                "description" => $fields["description"],
                "price" => $fields["price"],
                "stock" => $fields["stock"],
            ]
        );
        $product->generateSlug();

        $fileName = $product->slug . "." . $request->file("image")->extension();
        $filePath = $request->file("image")->storeAs(env("PRODUCT_IMAGE_PATH", "products"), $fileName, env("PRODUCT_IMAGE_STORAGE", "public"));
        ImageOptimizer::optimize(Storage::disk(env("PRODUCT_IMAGE_STORAGE", "public"))->path($filePath));
        $product->image = $filePath;
        $product->save();

        if ($fields["categories"]) {
            $data = array_map(function ($val) use ($product) {
                return [
                    "product_id" => $product->id,
                    "category_id" => $val,
                    "created_at" => now(),
                    "updated_at" => now()
                ];
            }, $fields["categories"]);
            ProductCategory::insert($data);
        }

        return back();
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        $fields = $request->validate([
            "name" => "required|string|max:255",
            "description" => "required|string|max:2048",
            "price" => "required|integer|min:0",
            "stock" => "required|integer|min:0",
            "image" => "required|image|mimes:jpg,png|max:2048",
            "categories" => "required|array",
            'categories.*' => 'integer'
        ]);
        [
            "name" => $fields["name"],
            "description" => $fields["description"],
            "price" => $fields["price"],
            "stock" => $fields["stock"],
        ]
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        //
    }
}

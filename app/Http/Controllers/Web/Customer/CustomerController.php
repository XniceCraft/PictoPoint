<?php

namespace App\Http\Controllers\Web\Customer;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function index() {
        $products = Product::with('categories')->where('stock', '>', '0')->get();
        $categories = Category::all();

        return Inertia::render('Customer/Home', compact('products', 'categories'));
    }
}

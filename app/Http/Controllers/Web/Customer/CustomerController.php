<?php

namespace App\Http\Controllers\Web\Customer;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Services\CashierStateService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function index() {
        $products = Product::with('categories')->orderByDesc('stock')->get();
        $categories = Category::all();

        return Inertia::render('Customer/Home', compact('products', 'categories'));
    }

    public function closed() {
        $message = CashierStateService::get_close_message();
        return Inertia::render('Customer/Closed', compact('message'));
    }
}

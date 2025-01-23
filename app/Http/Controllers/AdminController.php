<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use App\Models\Category;
use App\Models\Product;

class AdminController extends Controller
{
    public function overview()
    {
        return inertia("Admin/Overview");
    }

    public function products() {
        $products = Product::with("categories")->get();
        $categories = Category::all();
        return inertia("Admin/Products", [
            "products" => $products,
            "categories" => $categories
        ]);
    }

    public function cashs() {
        return inertia("Admin/Cashs");
    }

    public function users()
    {
        $admins = User::where("role", "admin")->get();
        $cashiers = User::where("role", "cashier")->get();
        return inertia("Admin/Users", compact("admins", "cashiers"));
    }
}

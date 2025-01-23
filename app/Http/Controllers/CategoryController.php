<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;

class CategoryController extends Controller
{
    public function store(Request $request) {
        $fields = $request->validate([
            "name" => "required|string|max:255"
        ]);
        Category::create($fields);

        return back();
    }

    public function update(Request $request, Category $category) {
        $fields = $request->validate([
            "name" => "required|string|max:255"
        ]);
        $category->update($fields);

        return back();
    }
}

<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
use App\Http\Middleware\AdminOnly;
use Illuminate\Support\Facades\Route;

Route::middleware(AdminOnly::class)->prefix("/admin")->group(function () {
    Route::get("/", [AdminController::class, "overview"])->name("admin.dashboard");
    Route::get("/cashs", [AdminController::class, "cashs"])->name("admin.cash.index");
    Route::get("/users", [AdminController::class, "users"])->name("admin.user.index");

    Route::get("/products", [AdminController::class, "products"])->name("admin.product.index");
    Route::post("/products", [ProductController::class, "store"])->name("admin.product.store");
    Route::post("/products/{product}", [ProductController::class, "update"])->name("admin.product.update");
    Route::delete("/products/{product}", [ProductController::class, "delete"])->name("admin.product.delete");

    Route::post("/categories", [CategoryController::class, "store"])->name("admin.category.store");
    Route::post("/categories/{category}", [CategoryController::class, "update"])->name("admin.category.update");
});

Route::middleware("auth")->prefix("/cashier")->group(function () {
    Route::get("/")->name("cashier.dashboard");
});

Route::get("/", function(){
    return inertia("Home");
});

require_once 'auth.php';
require_once 'api.php';
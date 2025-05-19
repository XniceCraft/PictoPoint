<?php

use App\Http\Controllers\API\CategoryController;
use App\Http\Controllers\API\ProductController;
use App\Http\Controllers\API\PaymentController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/products', [ProductController::class, 'index']);
Route::get('/categories-with-products', [CategoryController::class, 'index']);

Route::post('/order/{order}/qris', [PaymentController::class, 'qris'])->name('payment.qris');
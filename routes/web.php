<?php

use App\Http\Controllers\Web\Cashier\AuthController;
use App\Http\Controllers\Web\Customer\CustomerController;
use Illuminate\Support\Facades\Route;

Route::prefix('/cashier')->group(function() {
    Route::get('/login', [AuthController::class, 'show']);
});

Route::prefix('/customer')->group(function() {
    Route::get('/', [CustomerController::class, 'show'])->name('customer.index');
    Route::get('/detail', [CustomerController::class, 'showDetail'])->name('customer.detail');
    Route::get('/payment', [CustomerController::class, 'showPayment'])->name('customer.payment');
});

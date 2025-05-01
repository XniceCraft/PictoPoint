<?php

use App\Http\Controllers\Web\Cashier;
use Illuminate\Support\Facades\Route;

Route::prefix('/cashier')->group(function () {
    Route::middleware('guest')->group(function () {
        Route::get('/login', [Cashier\AuthController::class, 'showLogin'])->name('cashier.login');
        Route::post('/login', [Cashier\AuthController::class, 'login'])->name('cashier.auth.login');
    });

    Route::middleware('auth')->group(function () {
        Route::post('/logout', [Cashier\AuthController::class, 'logout'])->name('cashier.logout');

        Route::get('/', [Cashier\CashierController::class, 'index'])->name('cashier.index');
        Route::get('/order', [Cashier\CashierController::class, 'order'])->name('cashier.order');
    });
});

Route::prefix('/customer')->group(function () {});

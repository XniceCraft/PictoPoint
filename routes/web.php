<?php

use App\Http\Controllers\Web\Cashier;
use App\Http\Controllers\Web\Customer\CustomerController;
use App\Http\Controllers\Web\Customer\OrderController;
use Illuminate\Support\Facades\Route;

Route::prefix('/cashier')->group(function () {
    Route::middleware('guest')->group(function () {
        Route::get('/login', [Cashier\AuthController::class, 'showLogin'])->name('cashier.login');
        Route::post('/login', [Cashier\AuthController::class, 'login'])->name('cashier.auth.login');
    });

    Route::middleware('auth')->group(function () {
        Route::post('/logout', [Cashier\AuthController::class, 'logout'])->name('cashier.logout');

        Route::get('/', [Cashier\CashierController::class, 'index'])->name('cashier.index');
        Route::get('/product', [Cashier\CashierController::class, 'product'])->name('cashier.product');
        Route::get('/transaction', [Cashier\CashierController::class, 'transaction'])->name('cashier.transaction');

        Route::prefix('/order')->group(function () {
            Route::get('/', [Cashier\OrderController::class, 'index'])->name('cashier.order.index');
            Route::get('/create', [Cashier\OrderController::class, 'create'])->name('cashier.order.create');
            Route::post('/', [Cashier\OrderController::class, 'store'])->name('cashier.order.store');
            Route::get('/{order}/edit', [Cashier\OrderController::class, 'edit'])->name('cashier.order.edit');
            Route::post('/{order}', [Cashier\OrderController::class, 'update'])->name('cashier.order.update');
            Route::get('/{order}/checkout', [Cashier\OrderController::class, 'checkout'])->name('cashier.order.checkout');
            Route::delete('/{order}', [Cashier\OrderController::class, 'destroy'])->name('cashier.order.destroy');
            Route::post('/{order}/pay', [Cashier\OrderController::class, 'pay'])->name('cashier.order.pay');
            Route::post('/{order}/next_step', [Cashier\OrderController::class, 'next_step'])->name('cashier.order.next_step');
        });
    });
});

Route::redirect('/login', '/cashier/login')->name('login');
Route::redirect('/', '/customer');

Route::prefix('/customer')->group(function () {
    Route::get('/', [CustomerController::class, 'index'])->name('customer.index');

    Route::post('/create', [OrderController::class, 'create'])->name('customer.order.create');
    Route::post('{order}/pay_cash', [OrderController::class, 'pay_cash'])->name('customer.order.pay_cash');
    Route::post('/{order}/cancel', [OrderController::class, 'cancel'])->name('customer.order.cancel');
    Route::get('/{order}/checkout', [OrderController::class, 'checkout'])->name('customer.order.checkout');
    Route::get('/{order}/receipt', [OrderController::class, 'showNota'])->name('customer.nota');
});

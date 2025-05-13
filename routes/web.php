<?php

use App\Http\Controllers\Web\Cashier;
use App\Http\Controllers\Web\Customer;
use App\Http\Controllers\Web\TransactionController;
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
            Route::post('/{order}/pay', [Cashier\OrderController::class, 'pay'])->name('cashier.order.pay');
        });
    });
});

Route::redirect('/login', '/cashier/login')->name('login');
Route::redirect('/', '/customer');

Route::prefix('/customer')->group(function() {
    Route::get('/', [Customer\CustomerController::class, 'show'])->name('customer.index');
    Route::get('/detail', [Customer\CustomerController::class, 'showDetail'])->name('customer.detail');
    Route::get('/payment', [Customer\CustomerController::class, 'showPayment'])->name('customer.payment');
    Route::get('/checkout', [Customer\CustomerController::class, 'showCheckout'])->name('customer.checkout');
});

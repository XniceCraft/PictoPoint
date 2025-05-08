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
        Route::get('/order', [Cashier\OrderController::class, 'index'])->name('cashier.order.index');
        Route::get('/order/create', [Cashier\OrderController::class, 'create'])->name('cashier.order.create');
        Route::get('/order/{order}', [Cashier\OrderController::class, 'show'])->name('cashier.order.show');
        Route::get('/transaction', [Cashier\CashierController::class, 'transaction'])->name('cashier.transaction');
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

Route::prefix('/order')->group(function() {
    Route::post('/create', [TransactionController::class, 'create_order'])->name('order.create');
    Route::post('/pay/{order}', [TransactionController::class, 'pay_order'])->name('order.pay');
    Route::post('/cancel/{order}', [TransactionController::class, 'cancel_order'])->name('order.cancel');
    Route::get('/checkout', [TransactionController::class, 'show_checkout'])->name('order.checkout');
    Route::get('/nota/{order}', [TransactionController::class, 'show_nota'])->name('nota');
});

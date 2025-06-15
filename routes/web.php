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
        Route::get('/transaction', [Cashier\CashierController::class, 'transaction'])->name('cashier.transaction');
        Route::get('/product_sales', [Cashier\CashierController::class, 'product_sales'])->name('cashier.product_sales');
        Route::post('/print_receipt/{order}', [Cashier\CashierController::class, 'print'])->name('cashier.print_receipt');

        Route::prefix('/order')->name('cashier.order.')->group(function () {
            Route::resource('/', Cashier\OrderController::class)
                ->parameters(['' => 'order'])
                ->names([
                    'index' => 'index',
                    'create' => 'create',
                    'store' => 'store',
                    'edit' => 'edit',
                    'update' => 'update',
                    'destroy' => 'destroy',
                ])
                ->only(['index', 'create', 'store', 'edit', 'update', 'destroy']);

            Route::get('/{order}/checkout', [Cashier\OrderController::class, 'checkout'])->name('checkout');
            Route::post('/{order}/pay', [Cashier\OrderController::class, 'pay'])->name('pay');
            Route::post('/{order}/next_step', [Cashier\OrderController::class, 'next_step'])->name('next_step');
        });

        Route::prefix('/product')->group(function () {
            Route::get('/', [Cashier\ProductController::class, 'index'])->name('cashier.product');
            Route::post('/{product}', [Cashier\ProductController::class, 'update'])->name('cashier.product.update');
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

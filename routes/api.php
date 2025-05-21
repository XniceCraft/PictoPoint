<?php

use App\Http\Controllers\API\PaymentController;
use App\Http\Middleware\ForceJSON;
use Illuminate\Support\Facades\Route;

Route::prefix('/order')->group(function () {
    Route::post('/{order}/qris', [PaymentController::class, 'qris'])->name('payment.qris');
});

Route::post('/transaction/callback',  [PaymentController::class, 'callback'])->name('midtrans.callback')->middleware([ForceJSON::class]);

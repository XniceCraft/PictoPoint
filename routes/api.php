<?php

use App\Http\Controllers\API\PaymentController;
use Illuminate\Support\Facades\Route;

Route::post('/order/{order}/qris', [PaymentController::class, 'qris'])->name('payment.qris');
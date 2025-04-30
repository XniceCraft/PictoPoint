<?php

use App\Http\Controllers\Web\Cashier\AuthController;
use Illuminate\Support\Facades\Route;

Route::prefix('/cashier')->group(function() {
    Route::get('/login', [AuthController::class, 'show']);
});

Route::prefix('/customer')->group(function() {
    
});
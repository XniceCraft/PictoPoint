<?php

use App\Http\Controllers\Web\CashierController;
use Illuminate\Support\Facades\Route;

Route::prefix('/cashier')->group(function() {
    Route::get('/login', [CashierController::class, 'showLogin']);
});

Route::prefix('/customer')->group(function() {
    
});
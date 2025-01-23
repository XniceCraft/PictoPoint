<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

Route::middleware("guest")->group(function () {
    Route::get('/login', [AuthController::class, "showLogin"])->name("login");
    Route::post('/login', [AuthController::class, "login"])->name("auth.login");
});

Route::get('/logout', [AuthController::class, "logout"])->name("logout")->middleware("auth");
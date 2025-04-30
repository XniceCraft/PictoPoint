<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function show() {
        return Inertia::render('Cashier/Auth/Login');
    }
}

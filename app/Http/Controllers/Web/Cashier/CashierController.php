<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CashierController extends Controller
{
    public function index() {
        return Inertia::render('Cashier/Home');
    }
}

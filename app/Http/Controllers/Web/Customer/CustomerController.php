<?php

namespace App\Http\Controllers\Web\Customer;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function show() {
        return Inertia::render('Customer/Home');
    }

    public function showDetail() {
        return Inertia::render('Customer/DetailPesanan');
    }

    public function showPayment() {
        return Inertia::render('Customer/Payment');
    }

    public function showCheckout() {
        return Inertia::render('Customer/Checkout');
    }
}

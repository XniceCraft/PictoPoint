<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index() {
        $orders = Order::all();
        return Inertia::render('Cashier/Order/Index', compact('orders'));
    }
}

<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class CashierController extends Controller
{
    public function index() {
        $data = [
            'today_transaction' => Order::whereDate('created_at', Carbon::today())->where('payment_status', 'paid')->sum('total_price'),
            'today_transaction_count' => Transaction::whereDate('created_at', Carbon::today())->count(),
            'today_order_count' => Order::whereDate('created_at',  Carbon::today())->count(),
            'order_waiting_count' => Order::where('order_status', 'waiting')->count(),
            'order_preparing_count' => Order::where('order_status', 'preparing')->count(),
            'order_ready_count' => Order::where('order_status', 'ready')->count(),
            'order_completed_count' => Order::where('order_status', 'completed')->count(),
        ];
        return Inertia::render('Cashier/Home', compact('data'));
    }

    public function transaction() {
        $transactions = Transaction::latest()->get();
        $order_doesnt_payed = Order::whereDoesntHave('transaction')->count();
        $today_transaction_count = Transaction::whereDate('created_at', Carbon::today())->count();

        return Inertia::render('Cashier/Transaction', [
            'transactions' => $transactions,
            'data' => compact('order_doesnt_payed', 'today_transaction_count')
        ]);
    }
}

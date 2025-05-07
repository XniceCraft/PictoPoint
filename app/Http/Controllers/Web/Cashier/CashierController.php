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
    public function index()
    {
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

    public function transaction(Request $request)
    {
        $query = Transaction::query();
        $query->with(['order', 'cashier']);
        $order_doesnt_payed = Order::whereDoesntHave('transaction')->count();
        $today_transaction_count = Transaction::whereDate('created_at', Carbon::today())->count();

        match ($request->input('time_range')) {
            '7' => $query->where('paid_at', '>=', Carbon::now()->subWeek()),
            '30' => $query->where('paid_at', '>=', Carbon::now()->subMonth()),
            default => $query->whereToday('paid_at')
        };

        if ($request->input('payment_method') && in_array($request->input('payment_method'), ['cash', 'e-wallet']))
            $query->where('payment_method', $request->input('payment_method'));

        match ($request->input('sort')) {
            'newest' => $query->orderBy('paid_at', 'DESC'),
            'oldest' => $query->orderBy('paid_at', 'ASC'),
            default => null
        };

        $transactions = $query->get();

        return Inertia::render('Cashier/Transaction', [
            'transactions' => $transactions,
            'data' => compact('order_doesnt_payed', 'today_transaction_count')
        ]);
    }
}

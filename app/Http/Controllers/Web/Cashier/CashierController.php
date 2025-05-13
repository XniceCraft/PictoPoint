<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class CashierController extends Controller
{
    public function index()
    {
        $result = Order::selectRaw("
                COUNT(CASE WHEN order_status = 'waiting_confirmation' THEN 1 END) AS waiting_confirmation,
                COUNT(CASE WHEN order_status = 'preparing' THEN 1 END) AS preparing,
                COUNT(CASE WHEN order_status = 'ready' THEN 1 END) AS ready,
                COUNT(CASE WHEN order_status = 'completed' THEN 1 END) AS completed,
                COUNT(CASE WHEN DATE(created_at) = ? THEN 1 ELSE 0 END) AS order_count_today,
                SUM(CASE WHEN DATE(created_at) = ? AND payment_status = 'paid' THEN total_price ELSE 0 END) AS transaction_sum_today
            ", [Carbon::today()->toDateString(), Carbon::today()->toDateString()])
            ->first();
        $today = [
            'transaction_sum' => $result->transaction_sum_today,
            'transaction_count' => Transaction::whereDate('created_at', Carbon::today())->count(),
            'order_count' => $result->order_count_today
        ];
        return Inertia::render('Cashier/Home', [
            'today' => $today,
            'order_count' => [
                'waiting_confirmation' => $result->waiting_confirmation,
                'preparing' => $result->preparing,
                'ready' => $result->ready,
                'completed' => $result->completed,
            ]
        ]);
    }

    public function product() {
        $products = Product::with('categories')->get();
        return Inertia::render('Cashier/Product', compact('products'));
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

<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Exceptions\PrinterServiceException;
use App\Http\Controllers\Controller;
use App\Models\CashierPrinter;
use App\Models\Order;
use App\Models\Product;
use App\Models\Transaction;
use App\Services\CashierPrinterService;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CashierController extends Controller
{
    public function index()
    {
        $result = Order::whereToday('created_at')
            ->selectRaw("
                COUNT(CASE WHEN order_status = 'waiting_payment' THEN 1 END) AS waiting_payment,
                COUNT(CASE WHEN order_status = 'waiting_confirmation' THEN 1 END) AS waiting_confirmation,
                COUNT(CASE WHEN order_status = 'preparing' THEN 1 END) AS preparing,
                COUNT(CASE WHEN order_status = 'ready' THEN 1 END) AS ready,
                COUNT(CASE WHEN order_status = 'completed' THEN 1 END) AS completed,
                COUNT(*) AS order_count_today,
                SUM(CASE WHEN payment_status = 'paid' THEN total ELSE 0 END) AS transaction_sum_today
            ")
            ->first();
        $today = [
            'transaction_sum' => $result->transaction_sum_today,
            'transaction_count' => Transaction::whereToday('created_at')->count(),
            'order_count' => $result->order_count_today
        ];
        return Inertia::render('Cashier/Home', [
            'today' => $today,
            'order_count' => [
                'waiting_payment' => $result->waiting_payment,
                'waiting_confirmation' => $result->waiting_confirmation,
                'preparing' => $result->preparing,
                'ready' => $result->ready,
                'completed' => $result->completed,
            ]
        ]);
    }

    public function transaction(Request $request)
    {
        $query = Transaction::query();
        $query->with(['order', 'cashier'])->orderByDesc('paid_at');
        $order_doesnt_payed = Order::whereDoesntHave('transaction');
        $today_transaction_count = Transaction::whereDate('created_at', Carbon::today());

        match ($request->input('time_range')) {
            '7' => $query->where('paid_at', '>=', Carbon::now()->subWeek()),
            '30' => $query->where('paid_at', '>=', Carbon::now()->subMonth()),
            default => $query->whereToday('paid_at')
        };

        $transactions = $query->get();

        return Inertia::render('Cashier/Transaction', [
            'transactions' => $transactions,
            'data' => fn() => [
                'order_doesnt_payed' => $order_doesnt_payed->count(),
                'today_transaction_count' => $today_transaction_count->count()
            ]
        ]);
    }

    public function print(Request $request, Order $order)
    {
        $printer = CashierPrinter::where('cashier_id', $request->user()->id)->first();
        if (!$printer)
            return back()->withErrors(['printer' => 'Printer untuk kasir tidak ditemukan']);

        try {
            CashierPrinterService::receipt($order, $printer->printer_id);
        } catch (PrinterServiceException) {
        }
        return back();
    }

    public function order_item(Request $request) {
        $fields = $request->validate([
            'date' => 'nullable|date'
        ]);

        $query = Product::query()
            ->leftJoin('order_items', 'products.id', '=', 'order_items.product_id')
            ->leftJoin('orders', function ($join) use ($fields) {
                $join->on('order_items.order_id', '=', 'orders.id')
                    ->where('orders.order_status', '=', 'completed');
                
                if (isset($fields['date']))
                    $join->whereDate('orders.completed_at', $fields['date']);
            })
            ->select([
                'products.*',
                DB::raw('COALESCE(SUM(order_items.quantity), 0) as total_sold'),
                DB::raw('COALESCE(SUM(order_items.quantity * order_items.price), 0) as total_revenue'),
            ])
            ->groupBy([
                'products.id',
            ])->orderByDesc('total_sold');
        
        return Inertia::render('Cashier/OrderItem', [
            'items' => fn() => $query->get()
        ]);
    }
}

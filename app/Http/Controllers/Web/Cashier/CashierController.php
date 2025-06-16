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
        $fields = $request->validate([
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date'
        ]);
        $start_date = isset($fields['start_date']) ? Carbon::parse($fields['start_date'])->setTimezone(config('app.timezone'))->startOfDay() : Carbon::now()->startOfDay();
        $end_date = isset($fields['end_date']) ? Carbon::parse($fields['end_date'])->setTimezone(config('app.timezone'))->endOfDay() : Carbon::now()->endOfDay();

        $order_doesnt_payed = Order::whereDoesntHave('transaction');
        $today_transaction_count = Transaction::whereDate('paid_at', Carbon::today());

        $query = Transaction::query()
            ->with(['order', 'cashier'])
            ->orderByDesc('paid_at')
            ->whereBetween('paid_at', [$start_date, $end_date]);

        return Inertia::render('Cashier/Transaction', [
            'transactions' => fn() => $query->get(),
            'startDate' => $start_date,
            'endDate' => $end_date,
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

    public function product_sales(Request $request)
    {
        $fields = $request->validate([
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date'
        ]);
        $start_date = isset($fields['start_date']) ? Carbon::parse($fields['start_date'])->setTimezone(config('app.timezone'))->startOfDay() : null;
        $end_date = isset($fields['end_date']) ? Carbon::parse($fields['end_date'])->setTimezone(config('app.timezone'))->endOfDay() : null;

        $salesStatsQuery = DB::table('order_items')
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('orders.order_status', 'completed')
            ->when($start_date, function ($query) use ($start_date, $end_date) {
                return $query->whereBetween('orders.created_at', [$start_date, $end_date]);
            })
            ->select([
                'order_items.product_id',
                DB::raw('SUM(order_items.quantity) as total_sold'),
                DB::raw('SUM(order_items.quantity * order_items.price) as total_revenue')
            ])
            ->groupBy('order_items.product_id');

        $query = Product::query()
            ->leftJoinSub($salesStatsQuery, 'sales_stats', function ($join) {
                $join->on('products.id', '=', 'sales_stats.product_id');
            })
            ->select([
                'products.*',
                DB::raw('COALESCE(sales_stats.total_sold, 0) as total_sold'),
                DB::raw('COALESCE(sales_stats.total_revenue, 0) as total_revenue')
            ])
            ->orderByDesc('total_sold');

        $items = $query->get();

        return Inertia::render('Cashier/ProductSales', [
            'items' => $items,
            'totalRevenueSum' => fn() => $items->sum('total_revenue'),
            'startDate' =>  fn() => $start_date,
            'endDate' => fn() => $end_date
        ]);
    }
}

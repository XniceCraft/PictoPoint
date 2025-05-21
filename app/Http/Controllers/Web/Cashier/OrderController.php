<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Exceptions\AlreadyPaidException;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOrderRequest;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Carbon;
use App\Exceptions\InsufficientStockException;
use App\Exceptions\OrderExpiredException;
use App\Exceptions\PrinterServiceException;
use App\Exceptions\ProductNotFoundException;
use App\Http\Requests\PayOrderRequest;
use App\Models\CashierPrinter;
use App\Services\CashierPrinterService;
use App\Services\OrderService;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $query = Order::query();
        $query->with('items.product');

        match ($request->input('time_range')) {
            '7' => $query->where('created_at', '>=', Carbon::now()->subWeek()),
            '30' => $query->where('created_at', '>=', Carbon::now()->subMonth()),
            default => $query->whereToday('created_at')
        };

        $orders = $query->get();

        $order_counts = Order::selectRaw("
                COUNT(CASE WHEN order_status = 'waiting_confirmation' THEN 1 END) AS waiting_confirmation,
                COUNT(CASE WHEN order_status = 'preparing' THEN 1 END) AS preparing,
                COUNT(CASE WHEN order_status = 'ready' THEN 1 END) AS ready,
                COUNT(CASE WHEN order_status = 'completed' THEN 1 END) AS completed
            ")
            ->first();

        return Inertia::render('Cashier/Order/Index', compact('orders', 'order_counts'));
    }

    public function store(StoreOrderRequest $request)
    {
        try {
            $order = OrderService::create($request->validated());
            return to_route('cashier.order.checkout', $order->order_code);
        } catch (InsufficientStockException | ProductNotFoundException $exc) {
            return back()->withErrors(['error' => $exc->getMessage()]);
        }
    }

    public function create()
    {
        $products = Product::with('categories')->where('stock', '>', '0')->get();
        return Inertia::render('Cashier/Order/Create', compact('products'));
    }

    public function edit(Request $request, Order $order)
    {
        if (OrderService::is_expired($order))
            return back()->withErrors(['message' => 'Order telah expired']);

        $order->load(['items:id,order_id,product_id,quantity']);
        $products = Product::with('categories')->get();
        return Inertia::render('Cashier/Order/Edit', compact('products', 'order'));
    }

    public function update(StoreOrderRequest $request, Order $order)
    {
        try {
            $order = OrderService::edit($order, $request->validated());
            return to_route('cashier.order.checkout', $order->order_code);
        } catch (InsufficientStockException | ProductNotFoundException | AlreadyPaidException $exc) {
            return back()->withErrors(['error' => $exc->getMessage()]);
        }
    }

    public function checkout(Request $request, Order $order)
    {
        if (OrderService::is_expired($order))
            return back()->withErrors(['message' => 'Order telah expired']);
        $order->load(['items' => function ($item) {
            $item->with('product');
        }]);
        return Inertia::render('Cashier/Order/Checkout', compact('order'));
    }

    public function destroy(Order $order)
    {
        try {
            $order->delete();

            return to_route('cashier.order.index')->with('success', 'Order berhasil dihapus');
        } catch (AlreadyPaidException $exc) {
            return back()->withErrors(['message' => $exc->getMessage()]);
        }
    }

    public function pay(PayOrderRequest $request, Order $order)
    {
        $fields = $request->validated();
        try {
            $printer_id = CashierPrinter::where('user_id', $request->user()->id)->first();
            if (!$printer_id)
                return back()->withErrors(['printer' => 'Printer untuk kasir tidak ditemukan']);

            CashierPrinterService::receipt($order, $printer_id);
            OrderService::payCash($request, $order, $fields);
            return to_route('cashier.order.index')->with('success', 'Order berhasil dibuat');
        } catch (OrderExpiredException | AlreadyPaidException | PrinterServiceException | InsufficientStockException | InsufficientStockException $exc) {
            return back()->withErrors(['printer' => $exc->getMessage()]);
        }
    }

    public function next_step(Request $request, Order $order)
    {
        if (is_null($order->transaction->cashier))
            $order->transaction->update(['cashier_id' => $request->user()->id]);

        match ($order->order_status) {
            'waiting_confirm' => $order->update(['order_status' => 'preparing']),
            'preparing' => $order->update(['order_status' => 'ready']),
            'ready' => $order->update(['order_status' => 'completed', 'completed_at' => now()]),
        };
        return back();
    }
}

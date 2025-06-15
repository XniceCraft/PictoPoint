<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Enums\OrderSourceEnum;
use App\Events\OrderCreatedEvent;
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
use App\Models\UserActivity;
use App\Services\CashierPrinterService;
use App\Services\OrderService;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $fields = $request->validate([
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date'
        ]);
        $start_date = isset($fields['start_date']) ? Carbon::parse($fields['start_date'])->setTimezone(config('app.timezone'))->startOfDay() : Carbon::now()->startOfDay();
        $end_date = isset($fields['end_date']) ? Carbon::parse($fields['end_date'])->setTimezone(config('app.timezone'))->endOfDay() : Carbon::now()->endOfDay();

        $query = Order::query()
            ->with('items.product')
            ->orderBy('created_at', 'DESC')
            ->whereBetween('created_at', [$start_date, $end_date]);

        $order_count = Order::whereToday('created_at')->selectRaw("
                COUNT(CASE WHEN order_status = 'waiting_payment' THEN 1 END) AS waiting_payment,
                COUNT(CASE WHEN order_status = 'waiting_confirmation' THEN 1 END) AS waiting_confirmation,
                COUNT(CASE WHEN order_status = 'preparing' THEN 1 END) AS preparing,
                COUNT(CASE WHEN order_status = 'ready' THEN 1 END) AS ready,
                COUNT(CASE WHEN order_status = 'completed' THEN 1 END) AS completed
            ");

        return Inertia::render('Cashier/Order/Index', [
            'orders' => fn() => $query->get(),
            'order_count' => fn() => $order_count->first(),
            'startDate' => $start_date,
            'endDate' => $end_date
        ]);
    }

    public function store(StoreOrderRequest $request)
    {
        try {
            $order = OrderService::create($request->validated());

            OrderCreatedEvent::dispatch($order, OrderSourceEnum::CASHIER);

            UserActivity::info($request->user(), "Membuat pesanan baru No. #{$order->id}");

            return to_route('cashier.order.checkout', $order->order_code);
        } catch (InsufficientStockException | ProductNotFoundException $exc) {
            return back()->withErrors(['error' => $exc->getMessage()]);
        }
    }

    public function create()
    {
        $products = Product::with('categories')->get();
        return Inertia::render('Cashier/Order/Create', compact('products'));
    }

    public function edit(Request $request, Order $order)
    {
        if (OrderService::is_expired($order))
            return to_route('cashier.order.index')->withErrors(['message' => 'Order telah expired']);

        DB::transaction(function () use ($order) {
            $order->update([
                'expired_at' => null
            ]);
        });

        $order->load(['items:id,order_id,product_id,quantity']);
        $products = Product::with('categories')->get();
        return Inertia::render('Cashier/Order/Edit', compact('products', 'order'));
    }

    public function update(StoreOrderRequest $request, Order $order)
    {
        try {
            $order = OrderService::edit($order, $request->validated());
            UserActivity::info($request->user(), "Mengubah pesanan No. #{$order->id}");
            return to_route('cashier.order.checkout', $order->order_code);
        } catch (InsufficientStockException | ProductNotFoundException | AlreadyPaidException $exc) {
            return back()->withErrors(['error' => $exc->getMessage()]);
        }
    }

    public function checkout(Request $request, Order $order)
    {
        if (OrderService::is_expired($order))
            return to_route('cashier.order.index')->withErrors(['message' => 'Order telah expired']);

        $order->load(['items.product']);
        return Inertia::render('Cashier/Order/Checkout', compact('order'));
    }

    public function destroy(Request $request, Order $order)
    {
        try {
            UserActivity::info($request->user(), "Membatalkan pesanan No. #{$order->id}");

            OrderService::cancel($order);

            return to_route('cashier.order.index')->with('success', 'Order berhasil dibatalkan');
        } catch (AlreadyPaidException $exc) {
            return back()->withErrors(['message' => $exc->getMessage()]);
        }
    }

    public function pay(PayOrderRequest $request, Order $order)
    {
        $fields = $request->validated();
        try {
            $printer = CashierPrinter::where('cashier_id', $request->user()->id)->first();
            OrderService::payCash($request, $order, $fields);
            if ($printer) {
                try {
                    CashierPrinterService::receipt($order, $printer->printer_id);
                } catch (PrinterServiceException) {
                }
            }

            UserActivity::info($request->user(), "Melakukan pembayaran pesanan No. #{$order->id}");

            return to_route('cashier.order.index')->with('success', 'Order berhasil dibayar');
        } catch (OrderExpiredException | AlreadyPaidException | InsufficientStockException | InsufficientStockException $exc) {
            return back()->withErrors(['printer' => $exc->getMessage()]);
        }
    }

    public function next_step(Request $request, Order $order)
    {
        if (in_array($order->order_status, ['completed', 'expired']))
            return back()->withErrors(['message' => 'Pesanan sudah expired atau selesai']);

        if (is_null($order->transaction->cashier))
            $order->transaction->update(['cashier_id' => $request->user()->id]);

        match ($order->order_status) {
            'waiting_confirm' => $order->update(['order_status' => 'preparing']),
            'preparing' => $order->update(['order_status' => 'ready']),
            'ready' => $order->update(['order_status' => 'completed', 'completed_at' => now()]),
        };
        return to_route('cashier.order.index');
    }
}

<?php

namespace App\Http\Controllers\Web\Customer;

use App\Enums\OrderSourceEnum;
use App\Events\CashierOrderCanceledEvent;
use App\Events\OrderCreatedEvent;
use App\Exceptions\AlreadyPaidException;
use App\Exceptions\InsufficientStockException;
use App\Exceptions\OrderExpiredException;
use App\Exceptions\ProductNotFoundException;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use App\Http\Requests\StoreOrderRequest;
use App\Models\Order;
use App\Services\OrderService;
use App\Services\KioskPrinterService;
use Exception;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function create(StoreOrderRequest $request)
    {
        try {
            $order = OrderService::create($request->validated());

            OrderCreatedEvent::dispatch($order, OrderSourceEnum::KIOSK);

            return to_route('customer.order.checkout', $order->order_code);
        } catch (InsufficientStockException | ProductNotFoundException $e) {
            return back()->withErrors(['message' => $e->getMessage()]);
        }
    }

    public function pay_cash(Order $order)
    {
        if (OrderService::is_expired($order))
            return to_route('customer.index')->withErrors(['message' => 'Pesanan telah expired']);

        DB::transaction(function () use ($order) {
            $order->update([
                'expired_at' => null
            ]);
        });
        try {
            KioskPrinterService::number($order);
        } catch (Exception $exc) {
            Log::error($exc->getMessage());
        }
        return redirect()->route('customer.index')
            ->with('message', 'Pembayaran berhasil');
    }

    public function checkout(Order $order)
    {
        if (OrderService::is_expired($order))
            return to_route('customer.index')->withErrors(['message' => 'Pesanan telah expired']);

        $order->load(['items.product']);

        return Inertia::render('Customer/Checkout', compact('order'));
    }
    
    public function showNota(Order $order)
    {
        $order->load('items.product');

        return Inertia::render('Customer/CashReceipt', [
            'order' => $order
        ]);
    }

    public function cancel(Order $order): RedirectResponse
    {
        try {
            OrderService::cancel($order);

            CashierOrderCanceledEvent::dispatch($order);

            return redirect()->route('customer.index')->with('success', 'Pesanan berhasil dibatalkan.');
        } catch (OrderExpiredException | AlreadyPaidException $exc) {
            return back()->withErrors(['message' => $exc->getMessage()]);
        }
    }
}

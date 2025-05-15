<?php

namespace App\Http\Controllers\Web\Customer;

use App\Exceptions\InsufficientStockException;
use App\Exceptions\ProductNotFoundException;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use App\Http\Requests\StoreOrderRequest;
use App\Models\Order;
use App\Services\OrderService;
use App\Services\KioskPrinterService;
use Exception;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function create(StoreOrderRequest $request)
    {
        try {
            $order = OrderService::create($request->validated());

            return to_route('customer.order.checkout', $order->order_code);
        } catch (InsufficientStockException | ProductNotFoundException $e) {
            return back()->withErrors(['message' => $e->getMessage()]);
        }
    }

    public function pay_cash(Order $order)
    {
        try {
            DB::transaction(function () use ($order) {
                $order->update([
                    'expired_at' => null
                ]);
            });
            KioskPrinterService::number($order);
            return redirect()->route('customer.index')
                ->with('message', 'Pembayaran berhasil');
        } catch (Exception $exc) {
            return back()->withErrors(['message' => $exc->getMessage()]);
        }
    }

    public function checkout(Order $order)
    {
        $formattedItems = $order->items->map(fn($item) => [
            'id' => $item->product_id,
            'name' => $item->product->name ?? 'Produk tidak ditemukan',
            'quantity' => $item->quantity,
            'price' => $item->price,
        ]);

        return Inertia::render('Customer/Checkout', [
            'order' => [
                'order_id' => $order->id,
                'order_code' => $order->order_code,
                'items' => $formattedItems,
                'total_price' => $order->total_price,
                'notes' => $order->notes,
            ],
        ]);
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
        OrderService::cancel($order);
        return redirect()->route('customer.index')->with('success', 'Pesanan berhasil dibatalkan.');
    }
}

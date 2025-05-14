<?php

namespace App\Http\Controllers\Web\Customer;

use App\Exceptions\AlreadyPaidException;
use App\Exceptions\InsufficientStockException;
use App\Exceptions\OrderExpiredException;
use App\Exceptions\ProductNotFoundException;
use App\Http\Controllers\Controller;
use App\Http\Requests\PayOrderRequest;
use App\Http\Requests\StoreOrderRequest;
use App\Models\Order;
use App\Services\OrderService;
use Illuminate\Support\Facades\Session;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function create(StoreOrderRequest $request)
    {
        try {
            $order = OrderService::create($request->validated());

            // Simpan hanya ID untuk keamanan dan efisiensi
            Session::put('latest_order_id', $order->id);

            return to_route('customer.checkout');
        } catch (InsufficientStockException | ProductNotFoundException $e) {
            return back()->withErrors(['message' => $e->getMessage()]);
        }
    }

    public function pay(PayOrderRequest $request, Order $order)
    {
        try {
            OrderService::pay($request, $order, $request->validated());
            return redirect()->route('customer.nota', $order->order_code)
                             ->with('message', 'Pembayaran berhasil');
        } catch (OrderExpiredException | AlreadyPaidException $e) {
            return back()->withErrors(['message' => $e->getMessage()]);
        }
    }

    public function showCheckout()
    {
        $orderId = Session::get('latest_order_id');

        if (!$orderId) {
            return redirect()->route('customer.index')->with('message', 'Pesanan tidak ditemukan.');
        }

        $order = Order::with('items.product')->find($orderId);

        if (!$order) {
            return redirect()->route('customer.index')->with('message', 'Data pesanan tidak valid.');
        }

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

        $formattedItems = $order->items->map(fn($item) => [
            'id' => $item->product_id,
            'name' => $item->product->name ?? 'Produk tidak ditemukan',
            'quantity' => $item->quantity,
            'price' => $item->price,
        ]);

        return Inertia::render('Customer/Nota', [
            'order' => [
                'order_code' => $order->order_code,
                'items' => $formattedItems,
                'total_price' => $order->total_price,
                'notes' => $order->notes,
            ],
        ]);
    }
}

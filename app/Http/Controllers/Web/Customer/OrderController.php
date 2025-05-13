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
use Inertia\Inertia;

class OrderController extends Controller
{
    public function create(StoreOrderRequest $request)
    {
        try {
            $order = OrderService::create($request->validated());
            return Inertia::render('Customer/Checkout', [
                'order' => $order
            ]);
        } catch (InsufficientStockException | ProductNotFoundException $exc) {
            return back()->withErrors(['error' => $exc->getMessage()]);
        }
    }

    public function pay(PayOrderRequest $request, Order $order)
    {
        $fields = $request->validated();
        try {
            OrderService::pay($request, $order, $fields);
            # TODO: Implement pay function
        } catch (OrderExpiredException | AlreadyPaidException $exc) {
            return back()->withErrors(['message' => $exc->getMessage()]);
        }
    }

    public function showCheckout()
    {
        $orderData = session('order_data');
        if (!$orderData) {
            return redirect()->route('customer.index')->with('message', 'Pesanan tidak ditemukan.');
        }

        return Inertia::render('Customer/Checkout', [
            'order' => $orderData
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

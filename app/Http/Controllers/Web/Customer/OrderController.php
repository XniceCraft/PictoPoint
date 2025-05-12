<?php

namespace App\Http\Controllers\Web\Customer;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function create(Request $request)
    {
        $fields = $request->validate([
            'notes' => 'nullable|string|max:1024',
            'items' => 'required|array|min:1',
            'items.*.id' => 'required|integer|exists:products,id',
            'items.*.quantity' => 'required|numeric|min:0',
            'items.*.notes' => 'required|string|max:255',
        ]);

        $items = collect($fields['items']);
        $products = Product::whereIn('id', $items->pluck('id'))->get()->keyBy('id');

        foreach ($items as $item) {
            $product = $products->get($item['id']);

            if (!$product || $product->stock < $item['quantity']) {
                return response()->json([
                    'message' => "Stok tidak cukup untuk {$product->name}",
                ], 422);
            }
        }

        $total = $items->reduce(fn($carry, $item) => $carry + $products[$item['id']]->price * $item['quantity'], 0);

        DB::transaction(function () use ($fields, $total, $products, $items) {
            $order = Order::create([
                'total_price' => $total,
                'order_status' => 'waiting_payment',
                'payment_status' => 'pending',
                'notes' => $fields['notes']
            ]);

            foreach ($fields['items'] as $item) {
                $product = $products[$item['id']];
                $order->items()->create([
                    'product_id' => $item['id'],
                    'quantity' => $item['quantity'],
                    'price' => $product->price,
                ]);
                $product->decrement('stock', $item['quantity']);
            }

            session(['order_data' => [
                'order_id' => $order->id,
                'order_code' => $order->order_code,
                'items' => $items->map(fn($item) => [
                    'id' => $item['id'],
                    'name' => $products[$item['id']]->name,
                    'quantity' => $item['quantity'],
                    'price' => $products[$item['id']]->price,
                    'notes' => $item['notes'],
                ]),
                'total_price' => $total,
                'notes' => $fields['notes'] ?? null,
            ]]);
        });

        return Inertia::render('Customer/Checkout', [
            'order' => session('order_data')
        ]);
    }

    public function pay(Request $request, Order $order)
    {
        $fields = $request->validate([
            'method' => ['required', Rule::in(['cash', 'e-wallet'])],
            'paid_amount' => 'required_if:method,cash',
        ]);

        if ($fields['method'] === 'cash') {
            if (!$request->user())
                return response()->json(['message' => 'Unauthorized'], 422);

            if ($fields['paid_amount'] < $order->amount)
                return response()->json(['message' => 'Pembayaran tidak mencukupi'], 422);

            DB::transaction(function () use ($order, $request, $fields) {
                $order->update([
                    'order_status' => 'prepared',
                    'payment_status' => 'paid',
                ]);
                $order->transaction()->create([
                    'cashier_id' => $request->user()->id,
                    'method' => 'cash',
                    'amount' => $order->amount,
                    'paid_amount' => $fields['paid_amount'],
                    'change' => $fields['paid_amount'] - $order->amount,
                    'paid_at' => now()
                ]);
            });
        }

        return response()->json(['message' => 'Pembayaran berhasil'], 201);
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

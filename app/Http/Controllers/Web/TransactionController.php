<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function create_order(Request $request)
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

            if (!$product)
                return response()->json(['message' => "Product ID {$item['id']} not found."], 404);

            if ($product->stock < $item['quantity']) {
                return response()->json([
                    'message' => "Insufficient stock for product ID {$item['id']} ({$product->name}).",
                    'available_stock' => $product->stock,
                    'requested_quantity' => $item['quantity']
                ], 422);
            }
        }

        $total = $items->reduce(function ($carry, $item) use ($products) {
            $product = $products->get($item['id']);
            return $carry + ($product->price * $item['quantity']);
        }, 0);

        DB::transaction(function () use ($fields, $total, $products, $items) {
            $order = Order::create([
                'total_price' => $total,
                'order_status' => 'waiting_payment',
                'payment_status' => 'pending',
                'completed_at' => null,
                'notes' => $fields['notes']
            ]);

            foreach ($fields['items'] as $item) {
                $product = $products[$item['id']];
                $order->items()->create([
                    'product_id' => $item['id'],
                    'quantity' => $item['quantity'],
                    'price' => $product->price,
                ]);

                $product->update([
                    'stock' => $product->stock -  $item['quantity']
                ]);
            }

            session(['order_data' => [
                'order_id' => $order->id,
                'order_code' => $order->order_code,
                'items' => $items->map(function ($item) use ($products) {
                    $product = $products[$item['id']];
                    return [
                        'id' => $item['id'],
                        'name' => $product->name,
                        'quantity' => $item['quantity'],
                        'price' => $product->price,
                        'notes' => $item['notes'],
                    ];
                }),
                'total_price' => $total,
                'notes' => $fields['notes'] ?? null,
            ]]);

        });

        return Inertia::render('Customer/Checkout', [
            'order' => session('order_data')
        ]);
    }

    public function cancel_order(Request $request, Order $order) {}

    public function pay_order(Request $request, Order $order)
    {
        $fields = $request->validate([
            'method' => ['required', Rule::in(['cash', 'e-wallet'])],
            'paid_amount' => 'required_if:payment_method,cash'
        ]);

        if ($fields['method'] === 'cash') {
            if (!$request->user())
                return response()->json(['message' => 'Kamu bukan kasir'], 422);

            if ($fields['paid_amount'] < $order->amount)
                return response()->json(['message' => 'Uang yang dibayarkan tidak mencukupi'], 422);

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
                    'change' => $fields['paid_amount'] -  $order->amount,
                    'paid_at' => now()
                ]);
            });
            return response()->json(['message' => 'Transaksi sukses'], 201);
        }

        // TODO: Handle E-Wallet
        return response()->json(['message' => 'Transaksi berhasil dibuat'], 201);
    }

    public function show_checkout(Request $request)
    {
        $orderData = session('order_data');

        if (!$orderData) {
            return redirect()->route('home')->with('message', 'Tidak ada pesanan yang ditemukan.');
        }

        return Inertia::render('Checkout', [
            'order' => $orderData
        ]);
    }

    public function show_nota(Order $order)
    {

        $order->load(['items.product']);  // Mengambil data terkait

        $formattedItems = $order->items->map(function ($item) {
            return [
                'id' => $item->product_id,
                'name' => $item->product->name ?? 'Produk tidak ditemukan',
                'quantity' => $item->quantity,
                'price' => $item->price,
            ];
        });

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

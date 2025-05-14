<?php

namespace App\Services;

use App\Exceptions\AlreadyPaidException;
use App\Exceptions\ProductNotFoundException;
use App\Exceptions\InsufficientStockException;
use App\Exceptions\InsufficientPaidAmountException;
use App\Exceptions\OrderExpiredException;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use App\Models\Order;
use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Http\Request;

class OrderService
{
    const EXPIRED_IN_MINUTES = 5;

    public static function is_expired(Order $order): bool
    {
        if (now()->diffInMinutes($order->expired_at) < OrderService::EXPIRED_IN_MINUTES)
            return false;

        OrderService::cancel($order);
        return true;
    }

    public static function create(array $fields): Order
    {
        $items = collect($fields['items']);
        $products = Product::whereIn('id', $items->pluck('id'))->get()->keyBy('id');

        foreach ($items as $item) {
            $product = $products->get($item['id']);
            if (!$product) throw new ProductNotFoundException("Produk dengan ID {$item['id']} tidak ditemukan");

            if ($product->stock < $item['quantity']) {
                throw new InsufficientStockException($product, $item['quantity']);
            }
        }

        $total = $items->reduce(fn($carry, $item) =>
        $carry + ($products[$item['id']]->price * $item['quantity']), 0);

        return DB::transaction(function () use ($fields, $total, $products) {
            $order = Order::create([
                'total_price' => $total,
                'order_status' => 'waiting_payment',
                'payment_status' => 'pending',
                'notes' => $fields['notes'],
                'expired_at' => Carbon::now()->addMinutes(OrderService::EXPIRED_IN_MINUTES),
                'completed_at' => null,
            ]);

            foreach ($fields['items'] as $item) {
                $product = $products[$item['id']];
                $order->items()->create([
                    'product_id' => $item['id'],
                    'quantity' => $item['quantity'],
                    'price' => $product->price,
                ]);
                $product->update(['stock' => $product->stock - $item['quantity']]);
            }

            $order->load('items.product');
            return $order;
        });
    }

    public static function cancel(Order $order)
    {
        if ($order->payment_status === 'paid')
            throw new AlreadyPaidException('Pesanan tidak dapat dibatalkan karena sudah dibayar');

        DB::transaction(function () use ($order) {
            foreach ($order->items as $item) {
                $product = $item->product;
                $product->update(['stock' => $product->stock + $item->quantity]);
            }
            $order->delete();
        });
    }

    public static function edit(Order $order, array $fields): Order
    {
        if ($order->payment_status === 'paid')
            throw new AlreadyPaidException('Pesanan tidak dapat diubah karena sudah dibayar atau sedang disiapkan.');

        $items = collect($fields['items']);
        $products = Product::whereIn('id', $items->pluck('id'))->get()->keyBy('id');

        foreach ($items as $item) {
            $product = $products->get($item['id']);
            if (!$product) throw new ProductNotFoundException("Produk dengan ID {$item['id']} tidak ditemukan");

            if ($product->stock < $item['quantity']) {
                throw new InsufficientStockException($product, $item['quantity']);
            }
        }

        $total = $items->reduce(fn($carry, $item) =>
        $carry + ($products[$item['id']]->price * $item['quantity']), 0);

        return DB::transaction(function () use ($order, $fields, $products, $total) {
            foreach ($order->items as $item) {
                $item->product->update([
                    'stock' => $item->product->stock + $item->quantity
                ]);
            }

            $order->items()->delete();

            foreach ($fields['items'] as $item) {
                $product = $products[$item['id']];
                $order->items()->create([
                    'product_id' => $item['id'],
                    'quantity' => $item['quantity'],
                    'price' => $product->price,
                ]);
                $product->update(['stock' => $product->stock - $item['quantity']]);
            }

            $order->update([
                'total_price' => $total,
                'notes' => $fields['notes'],
                'expired_at' => now()->addMinutes(OrderService::EXPIRED_IN_MINUTES),
            ]);

            return $order->load('items.product');
        });
    }

    public static function payCash(Request $request, Order $order, array $fields): Transaction
    {
        if (OrderService::is_expired($order))
            throw new OrderExpiredException("Pesanan telah expired.");

        if ($order->payment_status === 'paid')
            throw new AlreadyPaidException('Pesanan telah dibayar');

        if ($fields['paid_amount'] < $order->amount)
            throw new InsufficientPaidAmountException($order->total_price, $fields['paid_amount']);

        return DB::transaction(function () use ($order, $request, $fields) {
            $order->update([
                'order_status' => 'preparing',
                'payment_status' => 'paid',
                'expired_at' => null
            ]);
            return $order->transaction()->create([
                'cashier_id' => $request->user()->id,
                'payment_method' => 'cash',
                'amount' => $order->total_price,
                'paid_amount' => $fields['paid_amount'],
                'change' => $fields['paid_amount'] -  $order->amount,
                'paid_at' => now()
            ]);
        });
    }

    public static function payEwallet(Request $request, Order $order, array $fields): array
    {
        if (OrderService::is_expired($order))
            throw new OrderExpiredException("Pesanan telah expired.");

        if ($order->payment_status === 'paid')
            throw new AlreadyPaidException('Pesanan telah dibayar');

        # Implement Midtrans
        return [
            "qr_code" => asset('images/qr-code.png')
        ];
    }
}

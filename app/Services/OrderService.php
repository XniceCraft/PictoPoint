<?php

namespace App\Services;

use App\Enums\PaymentMethod;
use App\Events\OrderExpiredUpdate;
use App\Exceptions\AlreadyPaidException;
use App\Exceptions\ProductNotFoundException;
use App\Exceptions\InsufficientStockException;
use App\Exceptions\InsufficientPaidAmountException;
use App\Exceptions\OrderExpiredException;
use App\Jobs\CancelExpiredOrder;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use App\Models\Order;
use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Http\Request;
use App\Services\MidtransService;

/**
 * Service class for handling order-related operations such as creation, editing, payment, and cancellation.
 */
class OrderService
{
    /**
     * The number of minutes before an order expires.
     */
    const EXPIRED_IN_MINUTES = 5;

    /**
     * Check if the given order is expired. If expired, cancels the order.
     *
     * @param Order $order
     * @return bool True if expired, false otherwise
     */
    public static function is_expired(Order $order): bool
    {
        return $order?->expired_at ? now()->greaterThan($order->expired_at) : false;
    }

    /**
     * Validate the order for expiration and payment status.
     *
     * @param Order $order
     * @throws OrderExpiredException
     * @throws AlreadyPaidException
     */
    public static function validate(Order $order)
    {
        if (OrderService::is_expired($order))
            throw new OrderExpiredException("Pesanan telah expired.");

        if ($order->payment_status === 'paid')
            throw new AlreadyPaidException('Pesanan telah dibayar');
    }

    /**
     * Create a new order with the given fields and update product stock.
     *
     * @param array $fields
     * @return Order
     * @throws ProductNotFoundException
     * @throws InsufficientStockException
     */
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
                'subtotal' => $total,
                'total' => TaxService::calculateTotal($total),
                'order_status' => 'waiting_payment',
                'payment_status' => 'pending',
                'notes' => $fields['notes'] ?? "",
                // 'expired_at' => Carbon::now()->addMinutes(OrderService::EXPIRED_IN_MINUTES),
                'expired_at' => null,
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

            //CancelExpiredOrder::dispatch($order->id)->delay(now()->addMinutes(self::EXPIRED_IN_MINUTES));

            $order->load('items.product');
            return $order;
        });
    }

    /**
     * Cancel the given order and restore product stock.
     *
     * @param Order $order
     * @throws AlreadyPaidException
     */
    public static function cancel(Order $order)
    {
        if ($order->payment_status === 'paid')
            throw new AlreadyPaidException('Pesanan telah dibayar');

        if ($order->order_status === 'canceled')
            return;

        if ($order->order_status === 'completed')
            throw new \Exception('Pesanan sudah selesai tidak dapat dibatalkan');

        DB::transaction(function () use ($order) {
            $order->load('items.product');

            foreach ($order->items as $item) {
                $item->product->increment('stock', $item->quantity);
            }

            $order->update([
                'order_status' => 'canceled',
                'expired_at' => null
            ]);
        });
    }

    /**
     * Edit an existing order and update product stock accordingly.
     *
     * @param Order $order
     * @param array $fields
     * @return Order
     * @throws AlreadyPaidException
     * @throws ProductNotFoundException
     * @throws InsufficientStockException
     */
    public static function edit(Order $order, array $fields): Order
    {
        OrderService::validate($order);

        $newItems = collect($fields['items'])->keyBy('id');
        $productIds = $newItems->pluck('id')->merge($order->items->pluck('product_id'))->unique();
        $products = Product::whereIn('id', $productIds)->lockForUpdate()->get()->keyBy('id');

        return DB::transaction(function () use ($order, $fields, $products, $newItems) {
            foreach ($order->items as $oldItem) {
                $productId = $oldItem->product_id;
                $product = $products[$productId];
                $newItem = $newItems->get($productId);

                if (!$newItem) {
                    $product->increment('stock', $oldItem->quantity);
                } elseif ($newItem['quantity'] !== $oldItem->quantity) {
                    $stockDifference = $oldItem->quantity - $newItem['quantity'];

                    if ($stockDifference < 0 && $product->stock < abs($stockDifference)) {
                        throw new InsufficientStockException($product, abs($stockDifference));
                    }

                    $product->increment('stock', $stockDifference);
                }
            }

            $oldProductIds = $order->items->pluck('product_id');
            $newProductIds = $newItems->keys()->diff($oldProductIds);

            foreach ($newProductIds as $productId) {
                $product = $products[$productId];
                $quantity = $newItems[$productId]['quantity'];

                if (!$product) {
                    throw new ProductNotFoundException("Produk dengan ID {$productId} tidak ditemukan");
                }

                if ($product->stock < $quantity) {
                    throw new InsufficientStockException($product, $quantity);
                }

                $product->decrement('stock', $quantity);
            }

            $order->items()->delete();

            foreach ($fields['items'] as $item) {
                $order->items()->create([
                    'product_id' => $item['id'],
                    'quantity' => $item['quantity'],
                    'price' => $products[$item['id']]->price,
                ]);
            }

            $subtotal = collect($fields['items'])->reduce(fn($carry, $item) =>
            $carry + ($products[$item['id']]->price * $item['quantity']), 0);

            $order->update([
                'subtotal' => $subtotal,
                'total' => TaxService::calculateTotal($subtotal),
                'notes' => $fields['notes'] ?? "",
                'expired_at' => null
                // 'expired_at' => Carbon::now()->addMinutes(OrderService::EXPIRED_IN_MINUTES),
            ]);

            // CancelExpiredOrder::dispatch($order->id)->delay(now()->addMinutes(self::EXPIRED_IN_MINUTES));

            return $order->load('items.product');
        });
    }

    /**
     * Pay for an order using cash and create a transaction record.
     *
     * @param Request $request
     * @param Order $order
     * @param array $fields
     * @return Transaction
     * @throws OrderExpiredException
     * @throws AlreadyPaidException
     * @throws InsufficientPaidAmountException
     */
    public static function payCash(Request $request, Order $order, array $fields): Transaction
    {
        OrderService::validate($order);

        if ($fields['paid_amount'] < $order->total)
            throw new InsufficientPaidAmountException($order->total, $fields['paid_amount']);

        return DB::transaction(function () use ($order, $request, $fields) {
            $order->update([
                'order_status' => 'preparing',
                'payment_status' => 'paid',
                'expired_at' => null
            ]);
            return $order->transaction()->create([
                'cashier_id' => $request->user()->id,
                'payment_method' => PaymentMethod::CASH,
                'amount' => $order->total,
                'paid_amount' => $fields['paid_amount'],
                'change' => $fields['paid_amount'] - $order->total,
                'paid_at' => now()
            ]);
        });
    }

    /**
     * Initiate payment for an order using e-wallet (Midtrans integration placeholder).
     *
     * @param Request $request
     * @param Order $order
     * @param array $fields
     * @return array
     */
    public static function payEwallet(Order $order): array
    {
        OrderService::validate($order);

        DB::transaction(function () use ($order) {
            $order->update([
                'expired_at' => now()->addMinutes(OrderService::EXPIRED_IN_MINUTES + 1),
                'total' => TaxService::calculateTotal($order->subtotal, PaymentMethod::E_WALLET),
            ]);
        });

        CancelExpiredOrder::dispatch($order->id)->delay(now()->addMinutes(self::EXPIRED_IN_MINUTES + 1));
        OrderExpiredUpdate::dispatch($order);

        $midtrans = new MidtransService();
        $result = $midtrans->chargeQris($order);

        return $result;
    }

    public static function EWalletSettlement(Order $order, string $paid_at)
    {
        DB::transaction(function () use ($order, $paid_at) {
            $order->update([
                'order_status' => 'preparing',
                'payment_status' => 'paid',
                'expired_at' => null
            ]);

            $order->transaction()->create([
                'payment_method' => 'e-wallet',
                'amount' => $order->total,
                'paid_amount' => $order->total,
                'change' => 0,
                'paid_at' => $paid_at
            ]);
        });
    }
}

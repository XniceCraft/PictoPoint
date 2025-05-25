<?php

namespace App\Services;

use App\Events\OrderTransactionEvent;
use App\Exceptions\PrinterServiceException;
use App\Services\MidtransService;
use App\Models\Order;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;

class TransactionService
{
    public static function removeQRISURL(Order $order)
    {
        if (Cache::get(MidtransService::$cacheKey . $order->id))
            Cache::delete(MidtransService::$cacheKey . $order->id);
    }
    public static function settlementCallback(Order $order, string $paid_at)
    {
        if ($order->payment_status === 'paid')
            return;

        self::removeQRISURL($order);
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

        OrderTransactionEvent::dispatch($order, 'paid');
        try {
            KioskPrinterService::number($order);
        } catch (PrinterServiceException) {
        }
    }

    public static function denyCallback(Order $order)
    {
        self::removeQRISURL($order);
    }

    public static function failureCallback(Order $order, array $fields)
    {
        self::removeQRISURL($order);
        Log::error("Payment Failure: {$fields}");
    }

    public static function expireCallback(Order $order)
    {
        self::removeQRISURL($order);
        DB::transaction(function () use ($order) {
            $order->update([
                'total' => TaxService::calculateTotal($order->subtotal),
            ]);
        });
    }
}

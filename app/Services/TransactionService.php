<?php

namespace App\Services;

use App\Events\OrderTransactionEvent;
use App\Exceptions\PrinterServiceException;
use App\Models\Order;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class TransactionService
{
    public static function settlementCallback(Order $order, string $paid_at)
    {
        if ($order->payment_status === 'paid')
            return;

        MidtransCacheService::delete($order->id);
        OrderService::EWalletSettlement($order, $paid_at);

        OrderTransactionEvent::dispatch($order, 'paid');
        try {
            KioskPrinterService::number($order);
        } catch (PrinterServiceException) {
        }
    }

    public static function denyCallback(Order $order)
    {
        MidtransCacheService::delete($order->id);
    }

    public static function failureCallback(Order $order, array $fields)
    {
        MidtransCacheService::delete($order->id);
        Log::error("Payment Failure: {$fields}");
    }

    public static function expireCallback(Order $order)
    {
        MidtransCacheService::delete($order->id);
        DB::transaction(function () use ($order) {
            $order->update([
                'total' => TaxService::calculateTotal($order->subtotal),
            ]);
        });
    }
}

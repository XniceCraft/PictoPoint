<?php

namespace App\Services;

use App\Models\Order;
use Midtrans\Config;
use Midtrans\CoreApi;
use Midtrans\Transaction;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;
use Exception;
use Illuminate\Support\Carbon;
use stdClass;

class MidtransService
{
    public static $cacheKey = "qris_order_";

    public function __construct()
    {
        Config::$serverKey = config('midtrans.server_key');
        Config::$clientKey = config('midtrans.client_key');
        Config::$isProduction = env('midtrans.is_production', false);
        Config::$isSanitized = true;
        Config::$is3ds = true;
    }

    private function getQrFromResponse(stdClass $response): string | null
    {
        $qrCodeUrl = null;
        foreach ($response->actions as $action) {
            if ($action->name === 'generate-qr-code') {
                $qrCodeUrl = $action->url;
                break;
            }
        }
        return $qrCodeUrl;
    }

    public function cancel(Order $order)
    {
        $cache = Cache::get(self::$cacheKey . $order->id);
        if (!$cache)
            throw new Exception('Transaksi dengan e-wallet tidak ada');

        Cache::delete(self::$cacheKey . $order->id);

        try {
            Transaction::cancel($order->id);
        } catch (Exception $exc) {
            Log::error('Payment Cancel Error: ' . $exc->getMessage());
            throw new Exception('Terjadi kesalahan dengan sistem pembayaran. Segera melapor!');
        }
    }

    public function chargeQris(Order $order): array
    {
        $cache = Cache::get(self::$cacheKey . $order->id);
        if ($cache && now()->lessThan(Carbon::parse($cache['expired_at']))) {
            return [
                'qr_url' => $cache['qr_url'],
                'expiry_time' => $cache['expired_at']
            ];
        }

        $order->load(['items.product', 'transaction.cashier']);
        $transaction_details = [
            'order_id' => $order->id,
            'gross_amount' => $order->total
        ];
        $item_details = $order->items->map(function ($item) {
            return [
                'id' => $item->product->id,
                'price' => $item->price,
                'quantity' => $item->quantity,
                'name' => $item->product->name,
            ];
        })->toArray();
        array_push($item_details, [
            'id' => 'tax',
            'price' => $order->total - $order->subtotal,
            'quantity' => 1,
            'name' => "Biaya Penanganan",
        ]);
        $custom_expiry = [
            'expiry_duration' => OrderService::EXPIRED_IN_MINUTES,
            'unit' => 'minute'
        ];

        try {
            $response = CoreApi::charge([
                'payment_type' => 'qris',
                'transaction_details' => $transaction_details,
                'item_details' => $item_details,
                'custom_expiry' => $custom_expiry,
                "qris" => [
                    "acquirer" => "gopay"
                ]
            ]);

            $result = [
                'qr_url' => $this->getQrFromResponse($response),
                'expiry_time' => $response->expiry_time
            ];

            Cache::put(
                self::$cacheKey . $order->id,
                [
                    'qr_url' => $result['qr_url'],
                    'expired_at' => $result['expiry_time']
                ],
                now()->diffInSeconds(Carbon::parse($result['expired_at']))
            );

            return $result;
        } catch (Exception $exc) {
            Log::error('Payment Error: ' . $exc->getMessage());
            throw new Exception('Terjadi kesalahan dengan sistem pembayaran. Segera melapor!');
        }
    }
}

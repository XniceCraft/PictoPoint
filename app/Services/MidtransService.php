<?php

namespace App\Services;

use App\Models\Order;
use Midtrans\Config;
use Midtrans\CoreApi;
use Midtrans\Transaction;
use Exception;
use Illuminate\Support\Facades\Log;
use stdClass;

class MidtransService
{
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

    public function charge_qris(Order $order): string | null
    {
        $order->load(['items.product', 'transaction.cashier']);
        $transaction_details = [
            'order_id' => $order->id,
            'gross_amount' => $order->total_price
        ];
        $item_details = $order->items->map(function ($item) {
            return [
                'id' => $item->product->id,
                'price' => $item->price,
                'quantity' => $item->quantity,
                'name' => $item->product->name,
            ];
        })->toArray();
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
            return $this->getQrFromResponse($response);
        } catch (Exception $exc) {
            Log::error('Payment Error: ' . $exc->getMessage());
            throw new Exception('Terjadi kesalahan dengan sistem pembayaran. Segera melapor!');
        }
    }
}

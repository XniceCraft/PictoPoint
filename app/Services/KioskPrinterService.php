<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use App\Exceptions\PrinterServiceException;
use GuzzleHttp\Exception\ConnectException;
use App\Models\Order;

class KioskPrinterService
{
    public static function receipt(Order $order)
    {
        $order->load(['items.product', 'transaction.cashier']);

        $host = env('KIOSK_PRINTER_HOST', "http://127.0.0.1:9000");
        $items = $order->items->map(function ($item) {
            return [
                'name' => $item->product->name,
                'price' => $item->price,
                'quantity' => $item->quantity,
            ];
        })->toArray();

        $transaction = $order->transaction;
        try {
            $response = Http::timeout(5)
                ->retry(3, 300)
                ->asJson()
                ->post("{$host}/print_receipt?printer_id=1", [
                    'order_id' => $order->id,
                    'transaction' => [
                        'cashier' => $transaction->cashier->name,
                        'payment_method' => $transaction->payment_method,
                        'amount' => $transaction->amount,
                        'paid_amount' => $transaction->paid_amount,
                        'change' => $transaction->change,
                        'paid_at' => $transaction->paid_at,
                    ],
                    'items' => $items,
                ]);
        } catch (ConnectException) {
            throw new PrinterServiceException("Koneksi ke printer gagal. Harap hubungi petugas.");
        }

        if ($response->status() !== 201)
            throw new PrinterServiceException("Terjadi kesalahan dengan server printer. Harap hubungi petugas.");
    }

    public static function number(Order $order)
    {
        $host = env('KIOSK_PRINTER_HOST', "http://127.0.0.1:9000");
        try {
            $response = Http::asJson()->post("{$host}/print_number?printer_id=1", [
                'order_id' => $order->id,
            ]);
        } catch (ConnectException) {
            throw new PrinterServiceException("Koneksi ke printer gagal. Harap hubungi petugas.");
        }

        if ($response->status() !== 201)
            throw new PrinterServiceException("Terjadi kesalahan dengan server printer. Harap hubungi petugas.");
    }
}

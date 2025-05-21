<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use App\Exceptions\PrinterServiceException;
use App\Models\Order;
use Illuminate\Http\Client\ConnectionException;

class CashierPrinterService
{
    public static function receipt(Order $order, int $printer_id)
    {
        $order->load(['items.product', 'transaction.cashier']);

        $host = env('CASHIER_PRINTER_HOST', "http://127.0.0.1:9000");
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
                ->withQueryParameters(['printer_id' => $printer_id])
                ->post("{$host}/print_receipt", [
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
        } catch (ConnectionException) {
            throw new PrinterServiceException("Koneksi ke printer gagal. Harap hubungi petugas.");
        }

        if ($response->status() !== 201)
            throw new PrinterServiceException("Terjadi kesalahan dengan server printer. Harap hubungi petugas.");
    }
}

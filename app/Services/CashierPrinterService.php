<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use App\Exceptions\PrinterServiceException;
use App\Models\Order;
use GuzzleHttp\Exception\ConnectException;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Log;

class CashierPrinterService
{
    public static function receipt(Order $order, int $printer_id)
    {
        $order->load(['items.product', 'transaction.cashier']);

        $host = env('CASHIER_PRINTER_HOST', "http://192.168.1.3:9000");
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
                    'subtotal' => $order->subtotal,
                    'total' => $order->total,
                    'transaction' => [
                        'cashier' => $transaction->cashier?->name ?? "-",
                        'payment_method' => $transaction->payment_method,
                        'amount' => $transaction->amount,
                        'paid_amount' => $transaction->paid_amount,
                        'change' => $transaction->change,
                        'paid_at' => $transaction->paid_at->format('Y-m-d H:i:s'),
                    ],
                    'items' => $items,
                ]);

            if (!$response->successful()) {
                Log::error("Cashier printer gagal.");
                throw new PrinterServiceException("Terjadi kesalahan dengan printer kasir. Harap hubungi petugas.");
            }
        } catch (ConnectionException | ConnectException) {
            throw new PrinterServiceException("Koneksi ke printer kasir gagal. Harap hubungi petugas.");
        }
    }
}

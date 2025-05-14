<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use App\Exceptions\PrinterServiceException;
use App\Models\Order;

class KioskPrinterService
{
    public static function receipt(Order $order)
    {
        $order->load(['items.product', 'transaction']);

        $host = env('KIOSK_PRINTER_HOST', "http://127.0.0.1:9000");
        $items = $order->items->map(function ($item) {
            return [
                'name' => $item->product->name,
                'price' => $item->price,
                'quantity' => $item->quantity,
            ];
        })->toArray();

        $response = Http::asJson()->post("{$host}/print_receipt", [
            'order_id' => $order->id,
            'transaction' => $order->transaction,
            'items' => $items,
        ]);

        if ($response->status() !== 201)
            throw new PrinterServiceException("Terjadi kesalahan dengan server printer. Harap hubungi petugas.");
    }

    public static function number(Order $order)
    {
        $host = env('KIOSK_PRINTER_HOST', "http://127.0.0.1:9000");
        $response = Http::asJson()->post("{$host}/print_number", [
            'order_id' => $order->id,
        ]);

         if ($response->status() !== 201)
            throw new PrinterServiceException("Terjadi kesalahan dengan server printer. Harap hubungi petugas.");
    }
}

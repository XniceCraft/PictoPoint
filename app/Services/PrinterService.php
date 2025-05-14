<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use App\Models\Order;

class PrinterService
{
    const HOST = "http://127.0.0.1:9000";

    public static function receipt(Order $order)
    {
        $order->load('items.product');

        $host = self::HOST;
        $items = $order->items->map(function ($item) {
            return [
                'name' => $item->product->name,
                'price' => $item->price,
                'quantity' => $item->quantity,
            ];
        })->toArray();

        $response = Http::asJson()->post("{$host}/print_receipt", [
            'order_id' => $order->id,
            'items' => $items,
        ]);

        return $response;
    }
}

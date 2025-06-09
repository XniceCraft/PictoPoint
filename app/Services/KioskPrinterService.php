<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use App\Exceptions\PrinterServiceException;
use GuzzleHttp\Exception\ConnectException;
use Illuminate\Http\Client\ConnectionException;
use App\Models\Order;
use Illuminate\Support\Facades\Log;

class KioskPrinterService
{
    public static function number(Order $order)
    {
        $host = env('KIOSK_PRINTER_HOST', "http://127.0.0.1:9000");
        try {
            $response = Http::asJson()->post("{$host}/print_number?printer_id=1", [
                'order_id' => $order->id,
            ]);
            if (!$response->successful()) {
                Log::error("Kiosk printer gagal.");
                throw new PrinterServiceException("Terjadi kesalahan dengan printer kiosk. Harap hubungi petugas.");
            }
        } catch (ConnectException | ConnectionException) {
            Log::error("Kiosk printer gagal.");
            throw new PrinterServiceException("Koneksi ke printer gagal. Harap hubungi petugas.");
        }
    }
}

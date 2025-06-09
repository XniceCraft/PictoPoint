<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Carbon;

class MidtransCacheService
{
    public static $cacheKey = "qris_order_";

    public static function create(int $order_id, string $qr_url, string $expiry_time)
    {
        Cache::put(
            self::$cacheKey . $order_id,
            [
                'qr_url' => $qr_url,
                'expired_at' => $expiry_time
            ],
            now()->diffInSeconds(Carbon::parse($expiry_time))
        );
    }

    public static function get(int $order_id): null | array
    {
        return Cache::get(self::$cacheKey . $order_id);
    }

    public static function delete(int $order_id)
    {
        Cache::delete(self::$cacheKey . $order_id);
    }
}

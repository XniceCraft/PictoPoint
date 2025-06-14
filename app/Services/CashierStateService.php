<?php

namespace App\Services;

use Carbon\Carbon;
use Illuminate\Support\Facades\Cache;
use App\Events\CashierOpened;
use App\Events\CashierClosed;

class CashierStateService
{
    private const CACHE_KEY_IS_OPEN = 'cashier.is_open';
    private const CACHE_KEY_CLOSE_MESSAGE = 'cashier.close_message';

    /**
     * Cek apakah kasir sedang buka
     */
    public static function is_open(): bool
    {
        return Cache::get(self::CACHE_KEY_IS_OPEN, false);
    }

    /**
     * Buka kasir
     */
    public static function open(): void
    {
        if (self::is_open())
            return;

        Cache::put(self::CACHE_KEY_IS_OPEN, true);
        Cache::forget(self::CACHE_KEY_CLOSE_MESSAGE);

        CashierOpened::dispatch();
    }

    /**
     * Tutup kasir
     */
    public static function close(string $message): void
    {
        if (!self::is_open())
            return;

        $closeMessage = $message ?: 'Kasir ditutup';

        Cache::put(self::CACHE_KEY_CLOSE_MESSAGE, $closeMessage, now()->addHours(24));
        Cache::forget(self::CACHE_KEY_IS_OPEN);

        CashierClosed::dispatch();
    }

    /**
     * Get pesan penutupan kasir terakhir
     */
    public static function get_close_message(): ?string
    {
        return Cache::get(self::CACHE_KEY_CLOSE_MESSAGE, '');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Str;

class Order extends Model
{
    protected $fillable = [
        'order_code',
        'subtotal',
        'total',
        'order_status',
        'payment_status',
        'notes',
        'expired_at',
        'completed_at'
    ];

    protected static function booted()
    {
        static::creating(function ($order) {
            $order->order_code = self::generateOrderCode();
        });
    }

    protected static function generateOrderCode()
    {
        $current = now();
        $number = $current->second + $current->minute + $current->hour;
        $code = 'ORD-' . $current->format('Ymd') . str_pad($number, 3, '0', STR_PAD_LEFT) . '-' . Str::upper(Str::random(6));

        return $code;
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class, 'order_id');
    }

    public function transaction(): HasOne
    {
        return $this->hasOne(Transaction::class, 'order_id');
    }

    public function transactions()
    {
        return $this->transaction();
    }

    public function getRouteKeyName()
    {
        return 'order_code';
    }

    protected function casts(): array
    {
        return [
            'expired_at' => 'datetime',
        ];
    }
}

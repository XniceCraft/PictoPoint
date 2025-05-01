<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Order extends Model
{
    protected $fillable = [
        'order_code',
        'customer_name',
        'total_price',
        'payment_status',
        'completed_at'
    ];

    public function items(): HasMany {
        return $this->hasMany(OrderItem::class, 'order_id');
    }

    public function transaction(): HasOne {
        return $this->hasOne(Order::class, 'order_id');
    }
}

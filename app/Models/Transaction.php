<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Transaction extends Model
{
    protected $fillable = [
        'order_id',
        'cashier_id',
        'payment_method',
        'amount',
        'paid_amount',
        'change',
        'paid_at',
    ];

    protected $hidden = [
        'order_id',
        'cashier_id'
    ];

    public function order(): BelongsTo {
        return $this->belongsTo(Order::class, 'order_id');
    }

    public function cashier(): BelongsTo {
        return $this->belongsTo(User::class, 'cashier_id');
    }

    protected function casts(): array
    {
        return [
            'paid_at' => 'datetime',
        ];
    }
}

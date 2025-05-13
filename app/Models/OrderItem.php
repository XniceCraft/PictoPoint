<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrderItem extends Model
{
    protected $fillable = [
        'order_id',
        'product_id',
        'quantity',
        'price',
        'served_at'
    ];

    protected $hidden = ['order_id'];

    protected static function booted()
    {
        static::creating(function ($item) {
            $product = Product::find($item->product_id);
            $item->price = $item->quantity * $product->price;
        });

        static::updating(function ($item) {
            $product = Product::find($item->product_id);
            $item->price = $item->quantity * $product->price;
        });

        static::saved(function ($item) {
            $item->order->updateTotalPrice();
        });

        static::deleted(function ($item) {
            $item->order->updateTotalPrice();
        });
    }


    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class, 'order_id');
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class, 'product_id');
    }
}

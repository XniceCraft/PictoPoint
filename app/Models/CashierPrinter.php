<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CashierPrinter extends Model
{
    protected $fillable = ['cashier_id', 'printer_id'];
    
    public function cashier(): BelongsTo {
        return $this->belongsTo(User::class, 'cashier_id');
    }
}

<?php

namespace App\Exceptions;

use Exception;

class InsufficientStockException extends Exception {
    public $product, $requested;

    public function __construct($product, $requested) {
        parent::__construct("Stok untuk produk {$product->name} tidak mencukupi");
        $this->product = $product;
        $this->requested = $requested;
    }
}
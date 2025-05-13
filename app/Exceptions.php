<?php

namespace App\Exceptions;

use Exception;

class ProductNotFoundException extends Exception {}
class InsufficientStockException extends Exception {
    public $product, $requested;

    public function __construct($product, $requested) {
        parent::__construct("Stok untuk produk {$product->name} tidak mencukupi");
        $this->product = $product;
        $this->requested = $requested;
    }
}
class InsufficientPaidAmountException extends Exception {
    public $total, $paid_amount;

    public function __construct($total, $paid_amount) {
        parent::__construct("Uang yang dibayarkan tidak mencukupi. Total belanja: {$total}, yang dibayarkan: {$paid_amount}");
        $this->total = $total;
        $this->paid_amount = $paid_amount;
    }
}
class AlreadyPaidException extends Exception {}
class OrderExpiredException extends Exception {}
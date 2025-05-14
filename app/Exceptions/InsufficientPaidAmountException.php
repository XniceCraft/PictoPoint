<?php

namespace App\Exceptions;

use Exception;

class InsufficientPaidAmountException extends Exception {
    public $total, $paid_amount;

    public function __construct($total, $paid_amount) {
        parent::__construct("Uang yang dibayarkan tidak mencukupi. Total belanja: {$total}, yang dibayarkan: {$paid_amount}");
        $this->total = $total;
        $this->paid_amount = $paid_amount;
    }
}
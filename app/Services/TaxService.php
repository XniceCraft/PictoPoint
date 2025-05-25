<?php

namespace App\Services;

/**
 * Service for calculating tax and total amounts based on payment method.
 */
class TaxService
{
    /**
     * The tax rate percentage.
     *
     * @var int
     */
    protected static float $taxRate = 2;

    /**
     * The value added tax rate percentage.
     *
     * @var int
     */
    protected static float $vat = 11;


    /**
     * Calculate the tax amount based on the original amount and payment method.
     *
     * @param int $originalAmount The original amount before tax.
     * @param string $paymentMethod The payment method (e.g., 'e-wallet').
     * @return int The calculated tax amount (rounded up).
     */
    public static function calculateTax(int $originalAmount, string $paymentMethod = ""): int
    {
        if ($paymentMethod == "e-wallet") {
            $transactionFee = $originalAmount * 0.7;
            $midtransFee = $transactionFee * self::$vat / 100;
            return ceil($midtransFee);
        }

        return ceil($originalAmount * self::$taxRate / 100);
    }

    /**
     * Calculate the total amount including tax, rounded up to the nearest hundred.
     *
     * @param int $originalAmount The original amount before tax.
     * @param string $paymentMethod The payment method (e.g., 'e-wallet').
     * @return int The total amount including tax, rounded up to the nearest hundred.
     */
    public static function calculateTotal(int $originalAmount, string $paymentMethod = ""): int
    {
        $tax = self::calculateTax($originalAmount, $paymentMethod);
        $total = $originalAmount + $tax;
        return ceil($total / 100) * 100;
    }
}

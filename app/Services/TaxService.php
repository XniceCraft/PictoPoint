<?php

namespace App\Services;

use App\Enums\PaymentMethod;

/**
 * TaxService provides utility methods for calculating tax and total payment amounts
 * based on different payment methods, including support for e-wallet (QRIS) fees.
 *
 * This service centralizes tax logic, ensuring consistent calculations across the application.
 *
 * Usage example:
 *   $tax = TaxService::calculateStandardTax(10000);
 *   $total = TaxService::calculateTotal(10000, PaymentMethod::E_WALLET);
 */
class TaxService
{
    /**
     * The standard tax rate percentage applied to all payments.
     *
     * @var float
     */
    public static float $taxRate = 2.0;

    /**
     * The additional QRIS (e-wallet) fee percentage.
     *
     * @var float
     */
    public static float $qrisTaxRate = 0.7;

    /**
     * Calculate the additional fee for QRIS (e-wallet) payments using Midtrans.
     *
     * @param int $totalAmount The amount (including tax) before QRIS fee.
     * @return int The calculated QRIS fee, rounded up to the nearest integer.
     */
    public static function calculateMidtransFee(int $totalAmount): int
    {
        return ceil($totalAmount * self::$qrisTaxRate / 100);
    }

    /**
     * Calculate the total tax amount for a given payment, not including QRIS fee.
     *
     * @param int $originalAmount The original amount before tax.
     * @return int The total tax amount based on the standard tax rate, rounded up.
     */
    public static function calculateStandardTax(int $originalAmount): int
    {
        return ceil($originalAmount * self::$taxRate / 100);
    }

    /**
     * Calculate the total payment amount, including tax and any additional fees.
     * For standard payments, the result is rounded up to the nearest 1000.
     * For e-wallet payments, an additional QRIS fee is applied after rounding.
     *
     * @param int $originalAmount The original amount before tax.
     * @param PaymentMethod|null $paymentMethod The payment method (defaults to null for standard payments).
     * @return int The total payment amount.
     */
    public static function calculateTotal(int $originalAmount, ?PaymentMethod $paymentMethod = null): int
    {   
        $tax = self::calculateStandardTax($originalAmount);
        $subtotalWithTax = ceil(($originalAmount + $tax) / 1000) * 1000;
        if ($paymentMethod === PaymentMethod::E_WALLET) {
            return $subtotalWithTax + self::calculateMidtransFee($subtotalWithTax);
        }
        return $subtotalWithTax;
    }
}
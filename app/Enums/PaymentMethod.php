<?php

namespace App\Enums;

enum PaymentMethod: string
{
    case E_WALLET = "e-wallet";
    case CASH = "cash";
}

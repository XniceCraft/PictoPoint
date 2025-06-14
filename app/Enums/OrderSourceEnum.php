<?php

namespace App\Enums;

enum OrderSourceEnum: string
{
    case KIOSK = "kiosk";
    case CASHIER = "cashier";
}

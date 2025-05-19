<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Services\OrderService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function qris(Order $order): JsonResponse
    {
        try {
            $result = OrderService::payEwallet($order);
            return response()->json($result, 201);
        } catch (Exception $exc) {
            return response()->json([
                'error' => $exc->getMessage()
            ], 500);
        }
    }
}

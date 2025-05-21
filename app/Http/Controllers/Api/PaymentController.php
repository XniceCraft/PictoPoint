<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Services\OrderService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Midtrans\Notification;
use Exception;
use Illuminate\Support\Facades\Log;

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

    public function callback(Request $request)
    {
        $fields = $request->validate([
            'transaction_status' => 'required|string',
            'status_code' => 'required|numeric',
            'gross_amount' => 'required|numeric',
            'order_id' => 'required|string',
            'signature_key' => 'required|string',
            'transaction_time' => 'required|date_format:Y-m-d H:i:s'
        ]);
        $generated_signature = $fields['order_id'] . $fields['status_code'] . $fields['gross_amount'] . config('midtrans.server_key');
        $signature = openssl_digest($generated_signature, 'sha512');
        if ($signature !== $fields['signature_key'])
            return response()->json(['message' => 'Signature key doesn\'t valid'], 422);

        if ($fields['transaction_status'] === "settlement") {
            $order = Order::find($fields['order_id']);
            OrderService::settlementCallback($order, $fields['transaction_time']);
        }

        return response()->json(['message' => 'Notification handled']);
    }
}

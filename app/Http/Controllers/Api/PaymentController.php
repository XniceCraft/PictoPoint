<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Services\OrderService;
use App\Services\TransactionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Exception;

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
            return response()->json(['message' => 'Signature key invalid'], 422);

        $order = Order::find($fields['order_id']);
        if ($order) {
            switch ($fields['transaction_status']) {
                case "settlement":
                    TransactionService::settlementCallback($order, $fields['settlement_time']);
                    break;
                case "deny":
                    TransactionService::denyCallback($order);
                    break;
                case "failure":
                    TransactionService::failureCallback($order, $request->all());
                    break;
                case "expire":
                    TransactionService::expireCallback($order);
                    break;
            }
        }

        return response()->json(['message' => 'OK']);
    }
}

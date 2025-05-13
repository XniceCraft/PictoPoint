<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function create_order(Request $request)
    {
        $fields = $request->validate([
            'notes' => 'nullable|string|max:1024',
            'items' => 'required|array|min:1',
            'items.*.id' => 'required|integer|exists:products,id',
            'items.*.quantity' => 'required|numeric|min:0',
        ]);
    }

    public function cancel_order(Request $request, Order $order) {

    }

    public function pay_order(Request $request, Order $order)
    {
        $fields = $request->validate([
            'method' => ['required', Rule::in(['cash', 'e-wallet'])],
            'paid_amount' => 'required_if:payment_method,cash'
        ]);

        if ($fields['method'] === 'cash') {
            if (!$request->user())
                return response()->json(['message' => 'Kamu bukan kasir'], 422);

            if ($fields['paid_amount'] < $order->amount)
                return response()->json(['message' => 'Uang yang dibayarkan tidak mencukupi'], 422);

            DB::transaction(function () use ($order, $request, $fields) {
                $order->update([
                    'order_status' => 'prepared',
                    'payment_status' => 'paid',
                ]);
                $order->transaction()->create([
                    'cashier_id' => $request->user()->id,
                    'method' => 'cash',
                    'amount' => $order->amount,
                    'paid_amount' => $fields['paid_amount'],
                    'change' => $fields['paid_amount'] -  $order->amount,
                    'paid_at' => now()
                ]);
            });
            return response()->json(['message' => 'Transaksi sukses'], 201);
        }

        // TODO: Handle E-Wallet
        return response()->json(['message' => 'Transaksi berhasil dibuat'], 201);
    }

    public function show_checkout(Request $request)
    {
        $orderData = session('order_data');

        if (!$orderData) {
            return redirect()->route('home')->with('message', 'Tidak ada pesanan yang ditemukan.');
        }

        return Inertia::render('Checkout', [
            'order' => $orderData
        ]);
    }
}

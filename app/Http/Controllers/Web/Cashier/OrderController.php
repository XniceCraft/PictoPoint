<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Http\JsonResponse;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::withCount([
            'items',
            'items as completed_count' => function ($query) {
                $query->whereNotNull('served_at');
            }
        ])->get();

        return Inertia::render('Cashier/Order/Index', compact('orders'));
    }

    public function create()
    {
        $products = Product::where('stock', '>', '1')->get();
        return Inertia::render('Cashier/Order/Create', compact('products'));
    }

    public function show(Order $order): JsonResponse
    {
        $order->load(['items' => function ($items) {
            $items->with('product');
        }]);
        return response()->json($order);
    }
}

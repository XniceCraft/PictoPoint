<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Carbon;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $query = Order::query();
        $query->withCount([
            'items',
            'items as completed_count' => function ($query) {
                $query->whereNotNull('served_at');
            }
        ])->get();
        
        match ($request->input('time_range')) {
            '7' => $query->where('created_at', '>=', Carbon::now()->subWeek()),
            '30' => $query->where('created_at', '>=', Carbon::now()->subMonth()),
            default => $query->whereToday('created_at')
        };

        if ($request->input('status') && in_array($request->input('status'), ['waiting_payment', 'waiting_verification', 'preparing', 'ready', 'completed', 'canceled']))
            $query->where('status', $request->input('status'));

        match ($request->input('sort')) {
            'newest' => $query->orderBy('created_at', 'DESC'),
            'oldest' => $query->orderBy('created_at', 'ASC'),
            default => null
        };

        $orders = $query->get();

        return Inertia::render('Cashier/Order/Index', [
            'order_counts' => [
                'waiting' => Order::where('order_status', 'waiting')->count(),
                'preparing' => Order::where('order_status', 'preparing')->count(),
                'ready' => Order::where('order_status', 'ready')->count(),
                'completed' => Order::where('order_status', 'completed')->count(),
            ],
            'orders' => $orders
        ]);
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

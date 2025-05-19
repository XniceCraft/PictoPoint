<?php

namespace App\Filament\Resources\OrderResource\Pages;

use App\Filament\Resources\OrderResource;
use App\Models\Order;
use Filament\Resources\Components\Tab;
use Filament\Resources\Pages\ListRecords;
use Illuminate\Database\Eloquent\Builder;

class ListOrders extends ListRecords
{
    protected static string $resource = OrderResource::class;

    public function getTabs(): array
    {
        $order_counts = Order::selectRaw("
                COUNT(CASE WHEN order_status = 'waiting_payment' THEN 1 END) AS waiting_payment,
                COUNT(CASE WHEN order_status = 'waiting_confirmation' THEN 1 END) AS waiting_confirmation,
                COUNT(CASE WHEN order_status = 'preparing' THEN 1 END) AS preparing,
                COUNT(CASE WHEN order_status = 'ready' THEN 1 END) AS ready,
                COUNT(CASE WHEN order_status = 'completed' THEN 1 END) AS completed,
                COUNT(CASE WHEN order_status = 'canceled' THEN 1 END) AS canceled
            ")
            ->first();
        return [
            'all' => Tab::make('Semua'),
            'waiting_payment' => Tab::make('Menunggu Pembayaran')
                ->badge($order_counts->waiting_payment)
                ->modifyQueryUsing(fn(Builder $query) => $query->where('order_status', 'waiting_payment')),
            'waiting_confirmation' => Tab::make('Menunggu Konfirmasi')
                ->badge($order_counts->waiting_confirmation)
                ->modifyQueryUsing(fn(Builder $query) => $query->where('order_status', 'waiting_confirmation')),
            'preparing' => Tab::make('Sedang Disiapkan')
                ->badge($order_counts->preparing)
                ->modifyQueryUsing(fn(Builder $query) => $query->where('order_status', 'preparing')),
            'ready' => Tab::make('Siap Diambil')
                ->badge($order_counts->ready)
                ->modifyQueryUsing(fn(Builder $query) => $query->where('order_status', 'ready')),
            'completed' => Tab::make('Selesai')
                ->badge($order_counts->completed)
                ->modifyQueryUsing(fn(Builder $query) => $query->where('order_status', 'completed')),
            'canceled' => Tab::make('Dibatalkan')
                ->badge($order_counts->canceled)
                ->modifyQueryUsing(fn(Builder $query) => $query->where('order_status', 'canceled')),
        ];
    }
}

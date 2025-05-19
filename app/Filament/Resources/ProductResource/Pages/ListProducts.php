<?php

namespace App\Filament\Resources\ProductResource\Pages;

use App\Filament\Resources\ProductResource;
use App\Models\Product;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;
use Filament\Resources\Components\Tab;
use Illuminate\Database\Eloquent\Builder;

class ListProducts extends ListRecords
{
    protected static string $resource = ProductResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }

    public function getTabs(): array
    {
        $product_counts = Product::selectRaw("
                COUNT(CASE WHEN stock < 6 THEN 1 END) AS five_or_less,
                COUNT(CASE WHEN stock = 0 THEN 1 END) AS sold_out
            ")
            ->first();
        return [
            'all' => Tab::make('Semua'),
            'five_or_less' => Tab::make('Sisa Sedikit')
                ->badge($product_counts->five_or_less)
                ->modifyQueryUsing(fn(Builder $query) => $query->where('stock', '<', '6')),
            'sold_out' => Tab::make('Habis')
                ->badge($product_counts->sold_out)
                ->modifyQueryUsing(fn(Builder $query) => $query->where('stock', '0'))
        ];
    }
}
<?php

namespace App\Filament\Resources;

use App\Filament\Resources\OrderItemResource\Pages;
use App\Models\Product;
use Carbon\Carbon;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Illuminate\Support\Facades\DB;
use Malzariey\FilamentDaterangepickerFilter\Filters\DateRangeFilter;

class OrderItemResource extends Resource
{
    protected static ?string $model = Product::class;

    protected static ?string $navigationIcon = 'heroicon-o-chart-bar';
    protected static ?string $navigationLabel = 'Penjualan Produk';
    protected static ?string $navigationGroup = 'Produk';
    protected static ?string $modelLabel = 'Laporan Penjualan';
    protected static ?string $pluralModelLabel = 'Laporan Penjualan Produk';

    public static $dateFilters = [];

    public static function form(Form $form): Form
    {
        return $form->schema([]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->label('Nama Produk')
                    ->searchable()
                    ->sortable(),

                Tables\Columns\TextColumn::make('total_sold')
                    ->label('Jumlah Terjual')
                    ->numeric()
                    ->sortable()
                    ->suffix(' unit')
                    ->placeholder('0'),

                Tables\Columns\TextColumn::make('total_revenue')
                    ->label('Total Penjualan')
                    ->money('IDR')
                    ->sortable()
                    ->placeholder('Rp 0'),

                Tables\Columns\TextColumn::make('price')
                    ->label('Harga Satuan Saat Ini')
                    ->money('IDR')
                    ->sortable(),

                Tables\Columns\TextColumn::make('stock')
                    ->label('Stok Tersisa')
                    ->numeric()
                    ->sortable(),
            ])
            ->filters([
                DateRangeFilter::make('sales_period')
                    ->label('Periode Penjualan')
                    ->placeholder('Pilih rentang tanggal')
                    ->modifyQueryUsing(function (Builder $query, ?Carbon $startDate, ?Carbon $endDate, $dateString) {
                        if (!empty($dateString)) {
                            static::$dateFilters = [
                                'start' => $startDate?->startOfDay() ?? null,
                                'end' => $endDate?->endOfDay() ?? null
                            ];
                        } else {
                            static::$dateFilters = [];
                        }
                        return $query;
                    }),

                Tables\Filters\SelectFilter::make('stock_status')
                    ->label('Status Stok')
                    ->placeholder('Semua status')
                    ->options([
                        'in_stock' => 'Ada Stok (> 10)',
                        'low_stock' => 'Stok Menipis (1-10)',
                        'out_of_stock' => 'Stok Habis (0)',
                    ])
                    ->query(function (Builder $query, array $data): Builder {
                        return match ($data['value'] ?? null) {
                            'in_stock' => $query->where('products.stock', '>', 10),
                            'low_stock' => $query->whereBetween('products.stock', [1, 10]),
                            'out_of_stock' => $query->where('products.stock', 0),
                            default => $query,
                        };
                    }),
            ])
            ->filtersFormColumns(2)
            ->actions([])
            ->bulkActions([])
            ->defaultSort('total_sold', 'desc')
            ->poll('60s')
            ->persistFiltersInSession();
    }

    public static function getRelations(): array
    {
        return [];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListOrderItems::route('/'),
        ];
    }

    public static function getEloquentQuery(): Builder
    {
        $query = parent::getEloquentQuery()
            ->leftJoin('order_items', 'products.id', '=', 'order_items.product_id')
            ->leftJoin('orders', function ($join) {
                $join->on('order_items.order_id', '=', 'orders.id')
                    ->where('orders.order_status', '=', 'completed');

                if (!empty(static::$dateFilters)) {
                    $join->whereBetween('orders.completed_at', [
                        static::$dateFilters['start'],
                        static::$dateFilters['end']
                    ]);
                }
            })
            ->select([
                'products.*',
                DB::raw('COALESCE(SUM(order_items.quantity), 0) as total_sold'),
                DB::raw('COALESCE(SUM(order_items.quantity * order_items.price), 0) as total_revenue'),
            ])
            ->groupBy([
                'products.id',
                'products.name',
                'products.slug',
                'products.price',
                'products.description',
                'products.stock',
                'products.image',
                'products.order_count',
                'products.created_at',
                'products.updated_at'
            ])
            ->withoutGlobalScopes([
                SoftDeletingScope::class,
            ]);

        return $query;
    }
}

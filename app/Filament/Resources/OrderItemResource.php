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
    protected static ?string $model = Product::class; // Changed to Product model
    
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
                    ->placeholder('Rp 0')
            ])
            ->filters([
                DateRangeFilter::make('sales_period')
                    ->label('Periode Penjualan')
                    ->placeholder('Pilih rentang tanggal')
                    ->modifyQueryUsing(function (Builder $query, ?Carbon $startDate, ?Carbon $endDate, $dateString) {
                        if (!empty($dateString)) {
                            static::$dateFilters = [
                                'start' => $startDate?->startOfDay(),
                                'end' => $endDate?->endOfDay()
                            ];
                            
                            // Apply the sales data join with date filter
                            static::applySalesDataJoin($query, $startDate?->startOfDay(), $endDate?->endOfDay());
                        } else {
                            static::$dateFilters = [];
                            // Apply the sales data join without date filter
                            static::applySalesDataJoin($query);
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
            ->withoutGlobalScopes([
                SoftDeletingScope::class,
            ]);

        // Apply sales data join by default (without date filter)
        static::applySalesDataJoin($query);

        return $query;
    }

    public static function applySalesDataJoin(Builder $query, ?Carbon $startDate = null, ?Carbon $endDate = null): void
    {
        // Build the sales stats subquery
        $salesStatsQuery = DB::table('order_items')
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('orders.order_status', 'completed')
            ->when($startDate && $endDate, function ($query) use ($startDate, $endDate) {
                return $query->whereBetween('orders.created_at', [$startDate, $endDate]);
            })
            ->select([
                'order_items.product_id',
                DB::raw('SUM(order_items.quantity) as total_sold'),
                DB::raw('SUM(order_items.quantity * order_items.price) as total_revenue')
            ])
            ->groupBy('order_items.product_id');

        // Apply the join to the main query
        $query->leftJoinSub($salesStatsQuery, 'sales_stats', function ($join) {
                $join->on('products.id', '=', 'sales_stats.product_id');
            })
            ->select([
                'products.*',
                DB::raw('COALESCE(sales_stats.total_sold, 0) as total_sold'),
                DB::raw('COALESCE(sales_stats.total_revenue, 0) as total_revenue')
            ]);
    }
}
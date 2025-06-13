<?php

namespace App\Filament\Resources;

use App\Filament\Resources\OrderItemResource\Pages;
use App\Models\Product;
use Carbon\Carbon;
use Filament\Forms;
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

    protected static ?string $modelLabel = 'Laporan Penjualan';

    protected static ?string $pluralModelLabel = 'Laporan Penjualan Produk';

    protected static ?string $navigationGroup = 'Produk';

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
                    ->label('Harga Satuan')
                    ->money('IDR')
                    ->sortable(),

                Tables\Columns\TextColumn::make('stock')
                    ->label('Stok Tersisa')
                    ->numeric()
                    ->sortable(),

                Tables\Columns\TextColumn::make('updated_at')
                    ->label('Terakhir Diperbarui')
                    ->dateTime('d/m/Y H:i')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                DateRangeFilter::make('sales_period')
                    ->label('Period Penjualan')
                    ->modifyQueryUsing(function (Builder $query, ?Carbon $startDate, ?Carbon $endDate, $dateString) {
                        if (!empty($dateString) && $startDate && $endDate) {
                            $query->whereHas('orderItems', function (Builder $subQuery) use ($startDate, $endDate) {
                                $subQuery->whereHas('order', function (Builder $orderQuery) use ($startDate, $endDate) {
                                    $orderQuery->where('order_status', 'completed')
                                        ->whereBetween('completed_at', [
                                            $startDate->startOfDay(),
                                            $endDate->endOfDay()
                                        ]);
                                });
                            });
                        }
                        return $query;
                    }),
                Tables\Filters\Filter::make('has_sales')
                    ->label('Hanya Produk Terjual')
                    ->query(
                        fn(Builder $query): Builder =>
                        $query->where('total_sold', '>', 0)
                    ),
                Tables\Filters\Filter::make('no_sales')
                    ->label('Produk Belum Terjual')
                    ->query(
                        fn(Builder $query): Builder =>
                        $query->where(function ($query) {
                            $query->whereNull('total_sold')
                                ->orWhere('total_sold', 0);
                        })
                    ),

                Tables\Filters\SelectFilter::make('stock_status')
                    ->label('Status Stok')
                    ->options([
                        'in_stock' => 'Ada Stok',
                        'low_stock' => 'Stok Menipis (< 10)',
                        'out_of_stock' => 'Stok Habis',
                    ])
                    ->query(function (Builder $query, array $data): Builder {
                        return match ($data['value'] ?? null) {
                            'in_stock' => $query->where('stock', '>', 10),
                            'low_stock' => $query->whereBetween('stock', [1, 9]),
                            'out_of_stock' => $query->where('stock', 0),
                            default => $query,
                        };
                    }),
            ])
            ->actions([])
            ->bulkActions([])
            ->defaultSort('total_sold', 'desc')
            ->poll('30s');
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
        return parent::getEloquentQuery()
            ->leftJoin('order_items', 'products.id', '=', 'order_items.product_id')
            ->leftJoin('orders', 'order_items.order_id', '=', 'orders.id')
            ->where(function ($query) {
                $query->where('orders.order_status', 'completed')
                    ->orWhereNull('orders.id');
            })
            ->select([
                'products.*',
                DB::raw('COALESCE(SUM(order_items.quantity), 0) as total_sold'),
                DB::raw('COALESCE(SUM(order_items.quantity * order_items.price), 0) as total_revenue')
            ])
            ->groupBy('products.id')
            ->withoutGlobalScopes([
                SoftDeletingScope::class,
            ]);
    }
}

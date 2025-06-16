<?php

namespace App\Filament\Resources;

use App\Filament\Exports\TransactionExport;
use App\Filament\Resources\TransactionResource\Pages;
use App\Models\Transaction;
use App\Services\TaxService;
use Filament\Actions\Exports\ExportColumn;
use pxlrbt\FilamentExcel\Actions\Tables\ExportAction;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Tables\Columns\Summarizers;
use Illuminate\Database\Query\Builder;
use Malzariey\FilamentDaterangepickerFilter\Filters\DateRangeFilter;

class TransactionResource extends Resource
{
    protected static ?string $model = Transaction::class;

    protected static ?string $navigationIcon = 'heroicon-c-credit-card';

    protected static ?string $navigationLabel = 'Transaksi';

    protected static ?string $navigationGroup = 'Transaksi';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('order.id')
                    ->label("Pesanan")
                    ->numeric()
                    ->sortable()
                    ->searchable(),
                Tables\Columns\TextColumn::make('cashier.name')
                    ->label('Kasir')
                    ->numeric(),
                Tables\Columns\TextColumn::make('payment_method')
                    ->label("Metode Pembayaran")
                    ->badge(true)
                    ->color(fn(string $state): string => match ($state) {
                        'cash' => 'warning',
                        'e-wallet' => 'success',
                    })->formatStateUsing(function (string $state) {
                        return match ($state) {
                            'cash' => 'Cash',
                            'e-wallet' => 'E-Wallet',
                            default => $state
                        };
                    }),
                Tables\Columns\TextColumn::make('amount')
                    ->label('Total')
                    ->money('IDR')
                    ->sortable()
                    ->summarize([
                        Summarizers\Sum::make()
                            ->label('Cash')
                            ->query(fn(Builder $query) => $query->where('payment_method', 'cash'))
                            ->money("IDR"),
                        Summarizers\Sum::make()
                            ->label('E-Wallet')
                            ->query(fn(Builder $query) => $query->where('payment_method', 'e-wallet'))
                            ->money("IDR"),
                        Summarizers\Sum::make()
                            ->label('Semua')
                            ->money("IDR"),
                    ]),
                Tables\Columns\TextColumn::make('order.subtotal')
                    ->label('Subtotal')
                    ->money('IDR')
                    ->sortable()
                    ->summarize(Summarizers\Sum::make()
                        ->label('Semua')
                        ->money("IDR")),
                Tables\Columns\TextColumn::make('tax')
                    ->label("Biaya Penanganan")
                    ->money('IDR')
                    ->getStateUsing(function ($record) {
                        return $record->order->total -  $record->order->subtotal;
                    })
                    ->sortable(),
                Tables\Columns\TextColumn::make('midtrans_fee')
                    ->label("Biaya Midtrans")
                    ->money('IDR')
                    ->getStateUsing(function ($record) {
                        if ($record->payment_method !== 'e-wallet')
                            return 0;
                        $subtotalWithTax = $record->order->subtotal + TaxService::calculateStandardTax($record->order->subtotal);
                        return TaxService::calculateMidtransFee($subtotalWithTax);
                    })
                    ->sortable(),
                Tables\Columns\TextColumn::make('paid_amount')
                    ->label('Bayar')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\TextColumn::make('change')
                    ->label('Kembalian')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\TextColumn::make('paid_at')
                    ->label('Waktu Pembayaran')
                    ->dateTime()
                    ->sortable(),
                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

            ])
            ->filters([
                DateRangeFilter::make('paid_at')
                    ->label("Waktu Pembayaran"),
            ])
            ->headerActions([
                ExportAction::make()->exports([
                    TransactionExport::make('table')->fromTable()
                ])
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListTransactions::route('/'),
        ];
    }
}

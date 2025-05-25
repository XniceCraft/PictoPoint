<?php

namespace App\Filament\Resources;

use App\Filament\Resources\OrderResource\Pages;
use App\Filament\Resources\OrderResource\RelationManagers\ItemsRelationManager;
use App\Models\Order;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Infolists\Infolist;
use Filament\Infolists;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class OrderResource extends Resource
{
    protected static ?string $model = Order::class;

    protected static ?string $navigationIcon = 'heroicon-c-shopping-bag';

    protected static ?string $navigationLabel = 'Pesanan';

    protected static ?string $navigationGroup = 'Transaksi';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([]);
    }

    public static function infolist(Infolist $infolist): Infolist
    {
        return $infolist
            ->schema([
                Infolists\Components\TextEntry::make('id')
                    ->label('No. Pesanan'),
                Infolists\Components\TextEntry::make('order_code')
                    ->label("Kode Pesanan"),
                Infolists\Components\TextEntry::make('order_status')
                    ->label("Status Pesanan")
                    ->badge(true)
                    ->color(fn(string $state): string => match ($state) {
                        'waiting_payment' => 'warning',
                        'waiting_confirm' => 'warning',
                        'preparing' => 'info',
                        'ready' => 'success',
                        'completed' => 'success',
                        'canceled' => 'danger',
                    })->formatStateUsing(function (string $state) {
                        return match ($state) {
                            'waiting_payment' => 'Menunggu Pembayaran',
                            'waiting_confirm' => 'Menunggu Konfirmasi',
                            'preparing' => 'Sedang Disiapkan',
                            'ready' => 'Siap Diambil',
                            'completed' => 'Selesai',
                            'canceled' => 'Dibatalkan',
                            default => $state
                        };
                    }),
                Infolists\Components\TextEntry::make('payment_status')
                    ->label("Status Pembayaran")
                    ->badge(true)
                    ->color(fn(string $state): string => match ($state) {
                        'pending' => 'warning',
                        'paid' => 'success',
                        'canceled' => 'danger',
                    })->formatStateUsing(function (string $state) {
                        return match ($state) {
                            'pending' => 'Menunggu Pembayaran',
                            'paid' => 'Selesai',
                            'canceled' => 'Dibatalkan',
                            default => $state
                        };
                    }),
                Infolists\Components\TextEntry::make('subtotal')
                    ->label("Subtotal")
                    ->money('IDR'),
                Infolists\Components\TextEntry::make('total')
                    ->label("Total")
                    ->money('IDR'),
                Infolists\Components\TextEntry::make('created_at')
                    ->label("Waktu Pembuatan"),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('id')
                    ->label("No. Pesanan")
                    ->numeric()
                    ->sortable()
                    ->searchable(),
                Tables\Columns\TextColumn::make('order_code')
                    ->label("Kode Pesanan"),
                Tables\Columns\TextColumn::make('order_status')
                    ->label("Status Pesanan")
                    ->badge(true)
                    ->color(fn(string $state): string => match ($state) {
                        'waiting_payment' => 'warning',
                        'waiting_confirm' => 'warning',
                        'preparing' => 'info',
                        'ready' => 'success',
                        'completed' => 'success',
                        'canceled' => 'danger',
                    })->formatStateUsing(function (string $state) {
                        return match ($state) {
                            'waiting_payment' => 'Menunggu Pembayaran',
                            'waiting_confirm' => 'Menunggu Konfirmasi',
                            'preparing' => 'Sedang Disiapkan',
                            'ready' => 'Siap Diambil',
                            'completed' => 'Selesai',
                            'canceled' => 'Dibatalkan',
                            default => $state
                        };
                    }),
                Tables\Columns\TextColumn::make('payment_status')
                    ->label("Status Pembayaran")
                    ->badge(true)
                    ->color(fn(string $state): string => match ($state) {
                        'pending' => 'warning',
                        'paid' => 'success',
                        'canceled' => 'danger',
                    })->formatStateUsing(function (string $state) {
                        return match ($state) {
                            'pending' => 'Menunggu Pembayaran',
                            'paid' => 'Selesai',
                            'canceled' => 'Dibatalkan',
                            default => $state
                        };
                    }),
                Tables\Columns\TextColumn::make('subtotal')
                    ->label("Subtotal")
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\TextColumn::make('total')
                    ->label("Total")
                    ->money('IDR')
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
                //
            ])
            ->actions([
                Tables\Actions\ViewAction::make(),
            ])
            ->bulkActions([]);
    }

    public static function getRelations(): array
    {
        return [
            ItemsRelationManager::class
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListOrders::route('/'),
            'view' => Pages\ViewOrder::route('/{record}'),
        ];
    }
}

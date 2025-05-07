<?php

namespace App\Filament\Resources;

use App\Filament\Resources\OrderResource\Pages;
use App\Filament\Resources\OrderResource\RelationManagers;
use App\Models\Order;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class OrderResource extends Resource
{
    protected static ?string $model = Order::class;

    protected static ?string $navigationIcon = 'heroicon-c-receipt-percent';

    protected static ?string $navigationLabel = 'Order';

    protected static ?string $navigationGroup = 'Transaksi';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('order_status')
                    ->required()
                    ->options([
                        'waiting_payment' => 'Menunggu Pembayaran',
                        'waiting_confirm' => 'Menunggu Konfirmasi',
                        'preparing' => 'Disiapkan Dapur',
                        'ready' => 'Pesanan Siap',
                        'completed' => 'Pesanan Selesai',
                        'canceled' => 'Dibatalkan'
                    ]),
                Forms\Components\Select::make('payment_status')
                    ->required()
                    ->options([
                        'pending' => 'Menunggu pembayaran',
                        'paid' => 'Telah dibayar',
                        'canceled' => 'Dibatalkan'
                    ]),
                Forms\Components\TextInput::make('notes')
                    ->columnSpanFull(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('order_code')
                    ->searchable(),
                Tables\Columns\TextColumn::make('total_price')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\SelectColumn::make('order_status')
                    ->options([
                        'waiting_payment' => 'Menunggu Pembayaran',
                        'waiting_confirm' => 'Menunggu Konfirmasi',
                        'preparing' => 'Disiapkan Dapur',
                        'ready' => 'Siap Diantar',
                        'completed' => 'Selesai',
                        'canceled' => 'Dibatalkan'
                    ])->rules(['required']),
                Tables\Columns\SelectColumn::make('payment_status')
                    ->options([
                        'pending' => 'Menunggu pembayaran',
                        'paid' => 'Telah dibayar',
                        'canceled' => 'Dibatalkan'
                    ])->rules(['required']),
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
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            RelationManagers\ItemsRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListOrders::route('/'),
            'create' => Pages\CreateOrder::route('/create'),
            'edit' => Pages\EditOrder::route('/{record}/edit'),
        ];
    }
}

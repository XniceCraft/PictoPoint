<?php

namespace App\Filament\Resources;

use App\Filament\Resources\CashierPrinterResource\Pages;
use App\Filament\Resources\CashierPrinterResource\RelationManagers;
use App\Models\CashierPrinter;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class CashierPrinterResource extends Resource
{
    protected static ?string $model = CashierPrinter::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    protected static ?string $navigationLabel = 'Printer';

    protected static ?string $navigationGroup = 'Sistem';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('cashier_id')
                    ->relationship('cashier', 'name')
                    ->required(),
                Forms\Components\TextInput::make('printer_id')
                    ->label('No. Printer')
                    ->unique()
                    ->required()
                    ->numeric(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('cashier.name')
                    ->label('Kasir')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('printer_id')
                    ->label('No. Printer')
                    ->numeric()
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
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListCashierPrinters::route('/'),
            'create' => Pages\CreateCashierPrinter::route('/create'),
            'edit' => Pages\EditCashierPrinter::route('/{record}/edit'),
        ];
    }
}

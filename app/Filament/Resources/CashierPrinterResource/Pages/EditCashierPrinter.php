<?php

namespace App\Filament\Resources\CashierPrinterResource\Pages;

use App\Filament\Resources\CashierPrinterResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditCashierPrinter extends EditRecord
{
    protected static string $resource = CashierPrinterResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}

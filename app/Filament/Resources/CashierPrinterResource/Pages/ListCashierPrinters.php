<?php

namespace App\Filament\Resources\CashierPrinterResource\Pages;

use App\Filament\Resources\CashierPrinterResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListCashierPrinters extends ListRecords
{
    protected static string $resource = CashierPrinterResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}

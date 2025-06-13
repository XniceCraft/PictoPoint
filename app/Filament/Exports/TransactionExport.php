<?php

namespace App\Filament\Exports;

use Maatwebsite\Excel\Events\AfterSheet;
use Maatwebsite\Excel\Events\BeforeSheet;
use pxlrbt\FilamentExcel\Exports\ExcelExport;
use Illuminate\Support\Number;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use pxlrbt\FilamentExcel\Columns\Column;

class TransactionExport extends ExcelExport
{
    protected function searchColumnByHeader(string $header): ?string
    {
        $headings = array_keys($this->getHeadings());

        $index = array_search($header, $headings);
        if ($index === false) return null;

        return ($index + 1);
    }

    public function registerEvents(): array
    {
        $events = [
            AfterSheet::class => function (AfterSheet $event) {
                $sheet = $event->sheet->getDelegate();
                $rowCount = $sheet->getHighestRow();

                $colIndex = $this->searchColumnByHeader('amount');
                $stringColumn = Coordinate::stringFromColumnIndex($colIndex - 1);
                $totalColumn = Coordinate::stringFromColumnIndex($colIndex);
                $subtotalColumn = Coordinate::stringFromColumnIndex($colIndex + 1);

                $query = $this->query();
                $query
                    ->with(['order'])
                    ->leftJoin('orders', 'transactions.order_id', '=', 'orders.id')
                    ->selectRaw("SUM(amount) AS order_total, SUM(orders.subtotal) AS order_subtotal");
                $result = $query->first();
                $order_total = Number::currency($result->order_total, 'IDR');
                $admin_fee = Number::currency($result->order_total - $result->order_subtotal, 'IDR');

                $sheet->setCellValue($stringColumn . ($rowCount + 1), 'Total:');
                $sheet->setCellValue($totalColumn . ($rowCount + 1), $order_total);
                $sheet->setCellValue($subtotalColumn . ($rowCount + 1), $admin_fee);
            }
        ];

        if ($this->isRtl) {
            array_push($event, [
                BeforeSheet::class => function (BeforeSheet $event) {
                    $event->sheet->getDelegate()->setRightToLeft(true);
                },
            ]);
        }

        return $events;
    }
}

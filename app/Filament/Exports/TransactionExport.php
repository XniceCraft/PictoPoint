<?php

namespace App\Filament\Exports;

use Maatwebsite\Excel\Events\AfterSheet;
use Maatwebsite\Excel\Events\BeforeSheet;
use pxlrbt\FilamentExcel\Exports\ExcelExport;
use Illuminate\Support\Number;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;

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

                $query = $this->query();
                $query
                    ->with(['order'])
                    ->leftJoin('orders', 'transactions.order_id', '=', 'orders.id')
                    ->selectRaw("SUM(amount) AS order_total, SUM(orders.subtotal) AS order_subtotal");
                $result = $query->first();
                $order_total = Number::currency($result->order_total, 'IDR');
                $order_subtotal = Number::currency($result->order_subtotal, 'IDR');
                $admin_fee = Number::currency($result->order_total - $result->order_subtotal, 'IDR');

                $sheet->setCellValue(Coordinate::stringFromColumnIndex(1) . ($rowCount + 1), 'Total');
                $sheet->setCellValue(Coordinate::stringFromColumnIndex($colIndex) . ($rowCount + 1), $order_total);
                $sheet->setCellValue(Coordinate::stringFromColumnIndex($colIndex + 1) . ($rowCount + 1), $order_subtotal);
                $sheet->setCellValue(Coordinate::stringFromColumnIndex($colIndex + 2) . ($rowCount + 1), $admin_fee);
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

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
                $totalColumn = Coordinate::stringFromColumnIndex($colIndex - 1);
                $amountColumn = Coordinate::stringFromColumnIndex($colIndex);

                $query = $this->query();
                $total = Number::currency($query->selectRaw("SUM(paid_amount) AS total")->first()->total, 'IDR');

                $sheet->setCellValue($totalColumn . ($rowCount + 1), 'Total:');
                $sheet->setCellValue("{$amountColumn}" . ($rowCount + 1), $total);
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

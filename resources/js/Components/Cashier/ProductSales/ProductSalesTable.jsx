import { DateRangePicker } from "@/Components/DatePicker";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/Components/ui/button";
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    getPaginationRowModel,
    flexRender,
} from "@tanstack/react-table";
import { LuSearch, LuArrowDown, LuArrowUp } from "react-icons/lu";
import { router } from "@inertiajs/react";
import { useEffect, useState, useRef } from "react";
import formatRupiah from "@/Utils/formatRupiah";

export default function ProductSalesTable({ data, totalRevenueSum, startDate, endDate }) {
    const hasMounted = useRef(false);
    const [sorting, setSorting] = useState([]);
    const [columnFilters, setColumnFilters] = useState([]);
    const [filterDate, setFilterDate] = useState({
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null
    });

    const onDateChange = (start, end) => {
        setFilterDate({
            startDate: start,
            endDate: end
        })
    }

    useEffect(() => {
        if (!hasMounted.current) {
            hasMounted.current = true;
            return;
        }

        router.reload({
            only: ['items', 'totalRevenueSum'],
            preserveScroll: true,
            preserveState: false,
            data: {
                start_date: filterDate.startDate,
                end_date: filterDate.endDate
            }
        });
    }, [filterDate]);

    const columns = [
        {
            accessorKey: "image",
            header: "Gambar",
            cell: ({ getValue }) => <img src={`/storage/${getValue()}`} className="size-8 rounded-lg"></img>
        },
        {
            accessorKey: "name",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Nama
                        {column.getIsSorted() === "asc" ? <LuArrowUp /> : <LuArrowDown />}
                    </Button>
                )
            },
        },
        {
            accessorKey: "total_sold",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Jumlah Terjual
                        {column.getIsSorted() === "asc" ? <LuArrowUp /> : <LuArrowDown />}
                    </Button>
                )
            },
        },
        {
            accessorKey: "total_revenue",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Total Penjualan
                        {column.getIsSorted() === "asc" ? <LuArrowUp /> : <LuArrowDown />}
                    </Button>
                )
            },
            cell: ({ getValue }) => <div className="font-medium">{formatRupiah(getValue())}</div>
        },
    ];

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            columnFilters,
        },
        initialState: {
            pagination: { pageSize: 20, pageIndex: 0 }
        },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        onColumnFiltersChange: setColumnFilters,
    });

    return (
        <div className="rounded-lg border p-6 bg-white">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-5 mb-5">
                <h1 className="font-medium text-lg">Penjualan Produk</h1>
                <div className="flex gap-3 flex-col sm:flex-row items-center">
                    <DateRangePicker startDate={filterDate.startDate} endDate={filterDate.endDate} onChange={onDateChange} />
                    <div className="max-w-80">
                        <label htmlFor="order-number-search" className="mb-2 text-sm font-medium text-gray-900 sr-only">Search</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                <LuSearch className="w-4 h-4 text-gray-500" />
                            </div>
                            <input type="text" id="order-number-search" className="block w-full px-4 py-2.5 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500" placeholder="Cari Produk" value={table.getColumn("name")?.getFilterValue()}
                                onChange={(event) =>
                                    table.getColumn("name")?.setFilterValue(event.target.value)
                                } />
                        </div>
                    </div>
                </div>
            </div>
            <p className="text-sm mb-5">Total Semua Penjualan : {formatRupiah(totalRevenueSum)}</p>
            <Table>
                <TableHeader>
                    {table.getHeaderGroups().map(headerGroup => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map(header => (
                                <TableHead key={header.id}>
                                    {flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )}
                                </TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows?.length ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow
                                key={row.id}
                                data-state={row.getIsSelected() && "selected"}
                            >
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell key={cell.id}>
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={columns.length} className="h-24 text-center">
                                Tidak ada data
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            <div className="flex items-center justify-between space-x-2 py-4">
                <h1>Menampilkan halaman {(table.getState()?.pagination?.pageIndex || 0) + 1} dari {table.getPageCount()}</h1>
                <div className="flex space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Sebelumnya
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Selanjutnya
                    </Button>
                </div>
            </div>
        </div>
    );
}
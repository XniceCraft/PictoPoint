import { Button } from "@/Components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    getPaginationRowModel,
    flexRender,
} from "@tanstack/react-table";
import { LuArrowDown, LuArrowUp, LuSearch } from "react-icons/lu";
import { router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { useState, useEffect, useRef } from 'react';
import dayjs from 'dayjs';
import formatRupiah from '@/Utils/formatRupiah';
import SelectFilter from '../SelectFilter';
import PaymentMethodBadge from "./PaymentMethodBadge";

const columns = [
    {
        accessorFn: row => row.order.id,
        id: "id",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    No. Pesanan
                    {column.getIsSorted() === "asc" ? <LuArrowUp /> : <LuArrowDown />}
                </Button>
            )
        },
        filterFn: (row, columnId, filterValue) => {
            return String(row.getValue(columnId)).includes(filterValue);
        },
    },
    {
        accessorKey: "payment_method",
        header: "Metode Pembayaran",
        cell: ({ getValue }) => <PaymentMethodBadge method={getValue()} />
    },
    {
        accessorKey: "amount",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Total
                    {column.getIsSorted() === "asc" ? <LuArrowUp /> : <LuArrowDown />}
                </Button>
            )
        },
        cell: ({ getValue }) => {
            const amount = parseInt(getValue())

            return <div className="font-medium">{formatRupiah(amount)}</div>
        },
    },
    {
        accessorFn: row => row.cashier?.name,
        id: "cashierName",
        header: "Kasir"
    },
    {
        accessorKey: "paid_at",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Waktu Transaksi
                    {column.getIsSorted() === "asc" ? <LuArrowUp /> : <LuArrowDown />}
                </Button>
            )
        },
        cell: ({ getValue }) => dayjs(getValue()).format('YYYY-MM-DD HH:mm:ss'),
        sortingFn: "datetime",
    },
];

export default function TransactionTable({ data }) {
    const hasMounted = useRef(false);
    const [timeRange, setTimeRange] = useState(1);
    const [sorting, setSorting] = useState([]);
    const [columnFilters, setColumnFilters] = useState([]);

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

    useEffect(() => {
        if (!hasMounted.current) {
            hasMounted.current = true;
            return;
        }

        router.visit(route('cashier.transaction'), {
            method: 'get',
            data: {
                time_range: timeRange
            },
            preserveScroll: true,
            preserveState: true,
            only: ['transactions']
        });
    }, [timeRange]);

    return (
        <div className="rounded-lg border p-6 bg-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0 mb-5">
                <SelectFilter value={timeRange} onValueChange={(value) => setTimeRange(value)} placeholder="Rentang Waktu" items={[
                    { value: 1, label: 'Hari Ini' },
                    { value: 7, label: 'Minggu Ini' },
                    { value: 30, label: 'Bulan Ini' },
                ]} />
                <div>
                    <label htmlFor="order-number-search" className="mb-2 text-sm font-medium text-gray-900 sr-only">Search</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <LuSearch className="w-4 h-4 text-gray-500" />
                        </div>
                        <input type="number" min="0" id="order-number-search" className="block w-full px-4 py-3 ps-10 text-sm text-gray-900 border border-gray-300 rounded-full bg-gray-50 focus:ring-blue-500 focus:border-blue-500" placeholder="Cari nomor pesanan" value={table.getColumn("id")?.getFilterValue()}
                            onChange={(event) =>
                                table.getColumn("id")?.setFilterValue(event.target.value)
                            } />
                    </div>
                </div>
            </div>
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
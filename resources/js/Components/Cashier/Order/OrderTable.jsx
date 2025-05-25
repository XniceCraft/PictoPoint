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
import { LuArrowDown, LuArrowUp, LuSearch, LuEye } from "react-icons/lu";
import { useState, useRef, useEffect } from "react";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";
import dayjs from 'dayjs';
import OrderStatusBadge from "@/Components/Cashier/Order/OrderStatusBadge";
import SelectFilter from '@/Components/Cashier/SelectFilter';
import NextActionButton from '@/Components/Cashier/Order/NextActionButton';
import formatRupiah from '@/Utils/formatRupiah';

export default function OrderTable({ data, setCurrentProduct, setDialogOpen }) {
    const hasMounted = useRef(false);
    const [timeRange, setTimeRange] = useState(1);
    const [sorting, setSorting] = useState([]);
    const [columnFilters, setColumnFilters] = useState([]);

    const showModal = (product) => {
        setCurrentProduct(product);
        setDialogOpen(true);
    }

    const columns = [
        {
            accessorKey: "id",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        No.
                        {column.getIsSorted() === "asc" ? <LuArrowUp /> : <LuArrowDown />}
                    </Button>
                )
            },
            filterFn: (row, columnId, filterValue) => {
                return String(row.getValue(columnId)).includes(filterValue);
            },
        },
        {
            accessorKey: "created_at",
            cell: ({ getValue }) => dayjs(getValue()).format('YYYY-MM-DD HH:mm:ss'),
            sortingFn: "datetime",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Waktu Pemesanan
                        {column.getIsSorted() === "asc" ? <LuArrowUp /> : <LuArrowDown />}
                    </Button>
                )
            },
        },
        {
            accessorKey: "order_status",
            cell: ({ getValue }) => <OrderStatusBadge status={getValue()} />,
            header: ({ table }) => (
                <SelectFilter
                    onValueChange={(val) =>
                        table.getColumn("order_status")?.setFilterValue(val !== "all" ? val : "")
                    }
                    value={table.getColumn("order_status")?.getFilterValue() ?? ""}
                    placeholder="Status"
                    items={[
                        { value: "all", label: "Semua" },
                        { value: "waiting_payment", label: "Menunggu Pembayaran" },
                        { value: "waiting_confirm", label: "Menunggu Konfirmasi" },
                        { value: "preparing", label: "Disiapkan dapur" },
                        { value: "ready", label: "Siap diantar" },
                        { value: "completed", label: "Selesai" },
                        { value: "canceled", label: "Dibatalkan" },
                    ]}
                    className="w-[180px] border-none shadow-none focus:ring-0 focus:outline-none bg-transparent"
                />
            ),
        },
        {
            accessorKey: "subtotal",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Subtotal
                        {column.getIsSorted() === "asc" ? <LuArrowUp /> : <LuArrowDown />}
                    </Button>
                )
            },
            cell: ({ getValue }) => {
                const amount = parseInt(getValue())

                return <div className="text-right font-medium">{formatRupiah(amount)}</div>
            },
        },
        {
            accessorKey: "total",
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

                return <div className="text-right font-medium">{formatRupiah(amount)}</div>
            },
        },
        {
            id: "next_action",
            header: "Aksi Selanjutnya",
            cell: ({ row }) =>
            (
                <NextActionButton order={row.original} className="text-xs px-4 py-3 rounded-lg border bg-slate-50 hover:bg-slate-100 transition-colors" />
            ),
        },
        {
            id: "details",
            header: "Detail",
            cell: ({ row }) =>
            (
                <Button variant="ghost" onClick={() => showModal(row.original)}><LuEye/></Button>
            ),
        },
    ];

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            columnFilters,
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

        router.visit(route('cashier.order.index'), {
            method: 'get',
            data: {
                time_range: timeRange
            },
            preserveScroll: true,
            preserveState: true,
            only: ['orders']
        });
    }, [timeRange]);

    return (
        <div className="rounded-lg border p-6 bg-white">
            <div className="flex flex-col md:flex-row justify-between gap-3 md:gap-0 mb-5">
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
            <div className="flex items-center justify-end space-x-2 py-4">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                >
                    Previous
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                >
                    Next
                </Button>
            </div>
        </div>
    );
}

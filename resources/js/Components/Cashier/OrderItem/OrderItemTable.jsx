import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/Components/ui/button";
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    getPaginationRowModel,
    flexRender,
} from "@tanstack/react-table";
import { LuSearch, LuArrowDown, LuArrowUp } from "react-icons/lu";
import { useEffect, useState } from "react";
import formatRupiah from "@/Utils/formatRupiah";
import { router } from "@inertiajs/react";

export default function OrerItemTable({ data, filter_date }) {
    const [sorting, setSorting] = useState([]);
    const [columnFilters, setColumnFilters] = useState([]);
    const [dateFilter, setDateFilter] = useState(filter_date);

    useEffect(() => {
        router.reload({
            only: ['items'],
            preserveScroll: true,
            preserveState: false,
            data: {
                date: dateFilter
            }
        });
    }, [dateFilter]);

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
        {
            accessorKey: "stock",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Stok Tersisa
                        {column.getIsSorted() === "asc" ? <LuArrowUp /> : <LuArrowDown />}
                    </Button>
                )
            },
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
            <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0">
                <h1 className="font-medium text-lg">Penjual Peritem</h1>
                <div>
                    <label htmlFor="order-number-search" className="mb-2 text-sm font-medium text-gray-900 sr-only">Search</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <LuSearch className="w-4 h-4 text-gray-500" />
                        </div>
                        <input type="text" id="order-number-search" className="block w-full px-4 py-3 ps-10 text-sm text-gray-900 border border-gray-300 rounded-full bg-gray-50 focus:ring-blue-500 focus:border-blue-500" placeholder="Cari Produk" value={table.getColumn("name")?.getFilterValue()}
                            onChange={(event) =>
                                table.getColumn("name")?.setFilterValue(event.target.value)
                            } />
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-3 mb-5">
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            data-empty={!dateFilter}
                            className="data-[empty=true]:text-muted-foreground w-[280px] justify-start text-left font-normal"
                        >
                            <CalendarIcon />
                            {dateFilter ? format(dateFilter, "PPP") : <span>Filter Tanggal</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={dateFilter} onSelect={setDateFilter} />
                    </PopoverContent>
                </Popover>
                {dateFilter && <Button variant="destructive" onClick={() => setDateFilter(null)}>Hapus</Button>}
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
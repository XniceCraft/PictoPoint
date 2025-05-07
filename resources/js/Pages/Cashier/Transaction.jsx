import { usePage, Head, router } from '@inertiajs/react';
import Sidebar from '@/Components/Cashier/Sidebar/Sidebar';
import { HiOutlineShoppingCart, HiShoppingBag } from "react-icons/hi";
import dayjs from 'dayjs';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import formatRupiah from '@/Utils/formatRupiah';
import { useState, useEffect, useRef } from 'react';
import { route } from 'ziggy-js';

const paymentMethod = {
    'cash': 'Cash',
    'e-wallet': 'E-Wallet'
}

export default function Transaction() {
    const { transactions, data } = usePage().props;
    const [transactionFilter, setTransactionFilter] = useState({
        time_range: '1',
        payment_method: 'all',
        sort: 'newest'
    });
    const hasMounted = useRef(false);

    const changeFilter = (key, value) => {
        setTransactionFilter((lastFilter) => ({ ...lastFilter, [key]: value }));
    }

    const resetFilter = () => {
        setTransactionFilter({
            time_range: '1',
            payment_method: 'all',
            sort: 'newest'
        });
    }

    useEffect(() => {
        if (!hasMounted.current) {
            hasMounted.current = true;
            return;
        }

        router.visit(route('cashier.transaction'), {
            method: 'get',
            data: transactionFilter,
            preserveScroll: true,
            preserveState: true,
        });
    }, [transactionFilter]);

    return (
        <>
            <Head>
                <title>Transaksi - Kasir</title>
            </Head>

            <Sidebar current="cashier.transaction" />

            <div className="p-4 sm:ml-64">
                <section className="container-fluid p-0 overflow-hidden mb-5">
                    <div className="g-3 row row-cols-1 md:row-cols-2">
                        <div className="col">
                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                <div className="bg-teal-500 text-white p-2 rounded-full">
                                    <HiOutlineShoppingCart className="size-6" />
                                </div>
                                <div className="ms-4">
                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Jumlah Transaksi</h1>
                                    <p className="text-xl font-medium">{data.today_transaction_count}</p>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                <div className="bg-teal-500 text-white p-2 rounded-full">
                                    <HiShoppingBag className="size-6" />
                                </div>
                                <div className="ms-4">
                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Jumlah Order Belum Dibayar</h1>
                                    <p className="text-xl font-medium">{data.order_doesnt_payed}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className='bg-white rounded-lg border'>
                    <h1 className="text-gray-700 font-medium text-xl p-6 border-b">Riwayat Transaksi</h1>
                    <div className='p-6'>
                        <section className='container-fluid p-0 mb-5'>
                            <div className="g-3 row items-end">
                                <div className="col-auto">
                                    <p className='text-sm mb-2'>Rentang Waktu:</p>
                                    <Select value={transactionFilter.time_range} onValueChange={(value) => changeFilter('time_range', value)}>
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Rentang Waktu" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="1">Hari Ini</SelectItem>
                                            <SelectItem value="7">Minggu Ini</SelectItem>
                                            <SelectItem value="30">Bulan Ini</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="col-auto">
                                    <p className='text-sm mb-2'>Metode Pembayaran</p>
                                    <Select value={transactionFilter.payment_method} onValueChange={(value) => changeFilter('payment_method', value)}>
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Metode Pembayaran" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Semua</SelectItem>
                                            <SelectItem value="cash">Cash</SelectItem>
                                            <SelectItem value="e-wallet">E-Wallet</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="col-auto">
                                    <p className='text-sm mb-2'>Urutkan:</p>
                                    <Select value={transactionFilter.sort} onValueChange={(value) => changeFilter('sort', value)}>
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Urutkan" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="newest">Terbaru</SelectItem>
                                            <SelectItem value="oldest">Terlama</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className='col-auto'>
                                    <button type="button" className="text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-xs px-5 py-2.5 text-center" onClick={resetFilter}>Reset Filter</button>
                                </div>
                            </div>
                        </section>
                        <section className='space-y-4'>
                            {transactions.map((transaction) => (
                                <div key={transaction.id} className='border rounded-lg'>
                                    <div className='p-6 border-b text-sm text-gray-700 font-medium'>{dayjs(transaction.paid_at).format('YYYY-MM-DD HH:mm:ss')}</div>
                                    <div className='p-6 coontainer-fluid'>
                                        <div className="g-3 row row-cols-1 md:row-cols-2 lg:row-cols-3 xl:row-cols-4">
                                            <div className='col'>
                                                <h3 className="mb-1 font-bold uppercase text-gray-700 text-xs">Kode Order</h3>
                                                <p>{transaction.order.order_code}</p>
                                            </div>
                                            <div className='col'>
                                                <h3 className="mb-1 font-bold uppercase text-gray-700 text-xs">Pemesan</h3>
                                                <p>{transaction.order.customer_name}</p>
                                            </div>
                                            <div className='col'>
                                                <h3 className="mb-1 font-bold uppercase text-gray-700 text-xs">Metode</h3>
                                                <p>{paymentMethod[transaction.payment_method]}</p>
                                            </div>
                                            <div className='col'>
                                                <h3 className="mb-1 font-bold uppercase text-gray-700 text-xs">Besaran</h3>
                                                <p>{formatRupiah(transaction.amount)}</p>
                                            </div>
                                            <div className='col'>
                                                <h3 className="mb-1 font-bold uppercase text-gray-700 text-xs">Kasir</h3>
                                                <p>{transaction.cashier ? transaction.cashier.name : 'Tidak ada'}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </section>
                    </div>
                </section>
            </div>
        </>
    );
}
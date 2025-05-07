import { Head, Link, usePage, router } from "@inertiajs/react";
import { route } from "ziggy-js";
import { HiOutlineSearch, HiArrowRight, HiOutlineShoppingCart, HiOutlinePlusSm } from "react-icons/hi";
import dayjs from 'dayjs';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import Sidebar from "../../../Components/Cashier/Sidebar/Sidebar";
import OrderStatusBadge from "../../../Components/Cashier/Order/OrderStatusBadge";
import formatRupiah from '../../../Utils/formatRupiah';
import { useState, useEffect, useRef } from 'react';
import DetailModal from "../../../Components/Cashier/Order/DetailModal";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";


export default function Index() {
    const { orders, order_counts } = usePage().props;

    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [orderFilter, setOrderFilter] = useState({
        sort: 'newest',
        status: 'all',
        time_range: '1',
        search: ''
    });
    const hasMounted = useRef(false);

    const openModal = (orderCode) => {
        setSelectedOrder(orderCode);
        setIsModalOpen(true);
    };

    const changeFilter = (key, value) => {
        setOrderFilter((lastFilter) => ({ ...lastFilter, [key]: value }));
    }

    useEffect(() => {
        if (!hasMounted.current) {
            hasMounted.current = true;
            return;
        }

        router.visit(route('cashier.order.index'), {
            method: 'get',
            data: orderFilter,
            preserveScroll: true,
            preserveState: true,
        });
    }, [orderFilter]);

    return (
        <>
            <Head>
                <title>Order - Kasir</title>
            </Head>

            <Sidebar current="cashier.order.index" />

            <div className="p-4 sm:ml-64">
                <section className="bg-white px-6 py-2 rounded-lg shadow-sm border mb-5">
                    <Accordion type="single" collapsible>
                        <AccordionItem value="rekap-order" className="border-0">
                            <AccordionTrigger className="uppercase text-gray-700 font-semibold hover:no-underline">Rekap Orderan Hari Ini</AccordionTrigger>
                            <AccordionContent>
                                <div className="container-fluid p-0 overflow-hidden">
                                    <div className="g-3 row row-cols-1 md:row-cols-2 lg:row-cols-4">
                                        <div className="col">
                                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                                <div className="bg-orange-500 text-white p-2 rounded-full">
                                                    <HiOutlineShoppingCart className="size-6" />
                                                </div>
                                                <div className="ms-4">
                                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Menunggu Konfirmasi</h1>
                                                    <p className="text-xl font-medium">{order_counts.waiting_confirmation}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col">
                                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                                <div className="bg-blue-500 text-white p-2 rounded-full">
                                                    <HiOutlineShoppingCart className="size-6" />
                                                </div>
                                                <div className="ms-4">
                                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Disiapkan Dapur</h1>
                                                    <p className="text-xl font-medium">{order_counts.preparing}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col">
                                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                                <div className="bg-teal-500 text-white p-2 rounded-full">
                                                    <HiOutlineShoppingCart className="size-6" />
                                                </div>
                                                <div className="ms-4">
                                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Siap Diantar</h1>
                                                    <p className="text-xl font-medium">{order_counts.ready}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col">
                                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                                <div className="bg-green-500 text-white p-2 rounded-full">
                                                    <HiOutlineShoppingCart className="size-6" />
                                                </div>
                                                <div className="ms-4">
                                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Pesanan Selesai</h1>
                                                    <p className="text-xl font-medium">{order_counts.completed}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </section>

                <section className="bg-white p-6 rounded-lg shadow-sm border mb-5">
                    <div className='container-fluid p-0 mb-5'>
                        <div className="g-3 row row-cols-1 md:row-cols-2 lg:row-cols-4 items-end">
                            <div className="col">
                                <p className='text-sm mb-2'>Rentang Waktu:</p>
                                <Select value={orderFilter.time_range} onValueChange={(value) => changeFilter('time_range', value)}>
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
                            <div className="col">
                                <p className='text-sm mb-2'>Metode Pembayaran</p>
                                <Select value={orderFilter.status} onValueChange={(value) => changeFilter('status', value)}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Metode Pembayaran" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua</SelectItem>
                                        <SelectItem value="waiting_transaction">Menunggu Pembayaran</SelectItem>
                                        <SelectItem value="waiting_confirm">Menunggu Konfirmasi</SelectItem>
                                        <SelectItem value="preparing">Disiapkan dapur</SelectItem>
                                        <SelectItem value="ready">Siap diantar</SelectItem>
                                        <SelectItem value="completed">Selesai</SelectItem>
                                        <SelectItem value="canceled">Dibatalkan</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="col">
                                <p className='text-sm mb-2'>Urutkan:</p>
                                <Select value={orderFilter.sort} onValueChange={(value) => changeFilter('sort', value)}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Urutkan" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="newest">Terbaru</SelectItem>
                                        <SelectItem value="oldest">Terlama</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className='col'>
                                <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only">Search</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                        <HiOutlineSearch className="w-4 h-4 text-gray-500" />
                                    </div>
                                    <input type="search" id="default-search" className="block w-full px-4 py-3 ps-10 text-sm text-gray-900 border border-gray-300 rounded-full bg-gray-50 focus:ring-blue-500 focus:border-blue-500" placeholder="Cari orderan" required />
                                    <button type="submit" className="text-white absolute end-2 bottom-2 bg-teal-600 hover:bg-teal-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-xs px-4 py-2">Cari</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="space-y-4">
                    {orders.map((order) => {
                        const percent = Math.round(order.completed_count / order.items_count * 100);
                        return (
                            <div className="bg-white rounded-lg shadow-sm border" key={order.id}>
                                <div className="flex justify-between items-center p-6 border-b">
                                    <p className="text-gray-700 text-sm">{order.order_code}</p>
                                    <OrderStatusBadge status={order.order_status} />
                                </div>
                                <div className="p-6 flex">
                                    <section className="flex-1">
                                        <p className="mb-1 text-lg font-medium">{order.customer_name}</p>
                                        <p className="text-xs text-gray-700 mb-5">{dayjs(order.created_at).format('YYYY-MM-DD HH:mm:ss')}</p>
                                        <button className="flex items-center gap-3 p-2 rounded-full bg-white shadow text-sm text-teal-700" onClick={() => openModal(order.order_code)}>
                                            <div className="size-8">
                                                <CircularProgressbar value={percent} text={`${percent}%`} />
                                            </div>
                                            {order.items_count} Item
                                            <HiArrowRight />
                                        </button>
                                    </section>
                                    <section>
                                        <p>{formatRupiah(order.total_price)}</p>
                                    </section>
                                </div>
                            </div>
                        )
                    })}
                </section>
            </div>

            <Link href={route('cashier.order.create')} className="fixed bottom-5 right-5 block text-white bg-teal-600 hover:bg-teal-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-3xl p-2 focus:outline-none"><HiOutlinePlusSm /></Link>

            <DetailModal
                orderCode={selectedOrder}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
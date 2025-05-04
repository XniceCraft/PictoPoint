import { Head, Link, usePage } from "@inertiajs/react";
import { HiOutlineSearch, HiArrowRight } from "react-icons/hi";
import Select from 'react-select'
import dayjs from 'dayjs';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import Sidebar from "../../../Components/Cashier/Sidebar/Sidebar";
import OrderStatusBadge from "../../../Components/Cashier/Order/OrderStatusBadge";
import formatRupiah from '../../../Utils/formatRupiah';
import { useState } from 'react';
import DetailModal from "../../../Components/Cashier/Order/DetailModal";


const orderStatusOptions = [
    { value: 'waiting', label: 'Menunggu' },
    { value: 'preparing', label: 'Menyiapkan' },
    { value: 'ready', label: 'Telah siap' },
    { value: 'completed', label: 'Selesai' },
    { value: 'canceled', label: 'Dibatalkan' },
];

export default function Index() {
    const { props } = usePage();
    const orders = props.orders;

    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = (orderCode) => {
        setSelectedOrder(orderCode);
        setIsModalOpen(true);
    };

    return (
        <>
            <Head>
                <title>Order - Kasir</title>
            </Head>

            <Sidebar current="cashier.order.index" />

            <div className="p-4 sm:ml-64">
                <div className="bg-white p-6 rounded-lg shadow-sm border mb-5">
                    <div className="flex items-center justify-between mb-5">
                        <h1 className="text-2xl font-medium">Daftar Order</h1>
                        <form className="max-w-md w-full">
                            <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only">Search</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                    <HiOutlineSearch className="w-4 h-4 text-gray-500" />
                                </div>
                                <input type="search" id="default-search" className="block w-full px-4 py-3 ps-10 text-sm text-gray-900 border border-gray-300 rounded-full bg-gray-50 focus:ring-blue-500 focus:border-blue-500" placeholder="Cari orderan" required />
                                <button type="submit" className="text-white absolute end-2 bottom-2 bg-teal-600 hover:bg-teal-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-xs px-4 py-2">Cari</button>
                            </div>
                        </form>
                        <Link href={route('cashier.order.create')} className="block text-white bg-teal-600 hover:bg-teal-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none">Tambah</Link>
                    </div>
                    <div className="flex items-center justify-between">
                        <Select options={orderStatusOptions} />
                    </div>
                </div>
                <div className="space-y-4">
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
                </div>
            </div>

            <DetailModal
                orderCode={selectedOrder}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
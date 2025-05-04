import { Head, usePage } from "@inertiajs/react";
import { HiOutlineCurrencyDollar, HiOutlineShoppingCart, HiShoppingBag } from "react-icons/hi";
import Sidebar from '../../Components/Cashier/Sidebar/Sidebar';
import formatRupiah from "../../Utils/formatRupiah";

export default function Home() {
    const { data } = usePage().props;

    return (
        <>
            <Head>
                <title>Beranda - Kasir</title>
            </Head>

            <Sidebar current="cashier.index" />

            <div className="p-4 sm:ml-64">
                <h1 className="mb-5 text-2xl font-medium">Beranda</h1>
                <section className="container-fluid p-0 overflow-hidden mb-5">
                    <h1 className="uppercase text-gray-700 font-semibold text-sm mb-3">Rekap Transaksi Hari Ini</h1>
                    <div className="g-3 row row-cols-1 md:row-cols-2 lg:row-cols-3">
                        <div className="col">
                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                <div className="bg-teal-500 text-white p-2 rounded-full">
                                    <HiOutlineCurrencyDollar className="size-6" />
                                </div>
                                <div className="ms-4">
                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Pemasukan Hari Ini</h1>
                                    <p className="text-xl font-medium">{formatRupiah(data.today_transaction)}</p>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                <div className="bg-teal-500 text-white p-2 rounded-full">
                                    <HiOutlineShoppingCart className="size-6" />
                                </div>
                                <div className="ms-4">
                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Jumlah Pemasukan Hari Ini</h1>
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
                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Jumlah Penjualan Hari Ini</h1>
                                    <p className="text-xl font-medium">{data.today_order_count}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="container-fluid p-0 overflow-hidden">
                    <h1 className="uppercase text-gray-700 font-semibold text-sm mb-3">Ringkasan Order</h1>
                    <div className="g-3 row row-cols-1 md:row-cols-2 lg:row-cols-4">
                        <div className="col">
                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                <div className="bg-orange-500 text-white p-2 rounded-full">
                                    <HiOutlineShoppingCart className="size-6" />
                                </div>
                                <div className="ms-4">
                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Order Menunggu</h1>
                                    <p className="text-xl font-medium">{data.order_waiting_count}</p>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                <div className="bg-blue-500 text-white p-2 rounded-full">
                                    <HiOutlineShoppingCart className="size-6" />
                                </div>
                                <div className="ms-4">
                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Order Disiapkan</h1>
                                    <p className="text-xl font-medium">{data.order_preparing_count}</p>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                <div className="bg-teal-500 text-white p-2 rounded-full">
                                    <HiOutlineShoppingCart className="size-6" />
                                </div>
                                <div className="ms-4">
                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Order Siap</h1>
                                    <p className="text-xl font-medium">{data.order_ready_count}</p>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="bg-white border rounded-xl p-6 flex items-center h-full">
                                <div className="bg-green-500 text-white p-2 rounded-full">
                                    <HiOutlineShoppingCart className="size-6" />
                                </div>
                                <div className="ms-4">
                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Order Selesai</h1>
                                    <p className="text-xl font-medium">{data.order_completed_count}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
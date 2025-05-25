import { Head, usePage } from "@inertiajs/react";
import { HiOutlineCurrencyDollar, HiOutlineShoppingCart, HiShoppingBag } from "react-icons/hi";
import formatRupiah from "../../Utils/formatRupiah";
import Layout from "@/Components/Cashier/Layout";
import OrderCardInfo from "@/Components/Cashier/Order/OrderCardInfo";

export default function Home() {
    const { today, order_count } = usePage().props;

    return (
        <Layout currentRoute="cashier.index">
            <Head>
                <title>Beranda - Kasir</title>
            </Head>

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
                                <p className="text-xl font-medium">{formatRupiah(today.transaction_sum)}</p>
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
                                <p className="text-xl font-medium">{today.transaction_count}</p>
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
                                <p className="text-xl font-medium">{today.order_count}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="container-fluid p-0 overflow-hidden">
                <h1 className="uppercase text-gray-700 font-semibold text-sm mb-3">Ringkasan Order</h1>
                <div className="g-3 row row-cols-1 md:row-cols-2 lg:row-cols-4">
                    <div className="col">
                        <OrderCardInfo background="bg-orange-500" icon={<HiOutlineShoppingCart className="size-6" />} label="Menunggu Pembayaran" value={order_count.waiting_payment} />
                    </div>

                    <div className="col">
                        <OrderCardInfo background="bg-yellow-500" icon={<HiOutlineShoppingCart className="size-6" />} label="Menunggu Konfirmasi" value={order_count.waiting_confirmation} />
                    </div>

                    <div className="col">
                        <OrderCardInfo background="bg-blue-500" icon={<HiOutlineShoppingCart className="size-6" />} label="Sedang Disiapkan" value={order_count.preparing} />
                    </div>

                    <div className="col">
                        <OrderCardInfo background="bg-teal-500" icon={<HiOutlineShoppingCart className="size-6" />} label="Siap Diambil" value={order_count.ready} />
                    </div>

                    <div className="col">
                        <OrderCardInfo background="bg-green-500" icon={<HiOutlineShoppingCart className="size-6" />} label="Selesai" value={order_count.completed} />
                    </div>
                </div>
            </section>
        </Layout>
    )
}
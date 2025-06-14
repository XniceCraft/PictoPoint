import { Head, usePage } from "@inertiajs/react";
import { LuChefHat, LuClock, LuDollarSign, LuCheck, LuUtensils } from "react-icons/lu";
import formatRupiah from "../../Utils/formatRupiah";
import Layout from "@/Components/Cashier/Layout";
import OrderCardInfo from "@/Components/Cashier/Order/OrderCardInfo";
import ErrorToast from "@/Components/ErrorToast";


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
                        <OrderCardInfo color="bg-green-100 text-green-600" icon={<LuDollarSign className="size-6" />} label="Transaksi Hari Ini" value={formatRupiah(today.transaction_sum)} />
                    </div>

                    <div className="col">
                        <OrderCardInfo color="bg-purple-100 text-purple-600" icon={<LuClock className="size-6" />} label="Jumlah Transaksi Hari Ini" value={today.transaction_count} />
                    </div>

                    <div className="col">
                        <OrderCardInfo color="bg-blue-100 text-blue-600" icon={<LuChefHat className="size-6" />} label="Jumlah Pesanan Hari Ini" value={today.order_count} />
                    </div>
                </div>
            </section>
            <section className="container-fluid p-0 overflow-hidden">
                <h1 className="uppercase text-gray-700 font-semibold text-sm mb-3">Ringkasan Order</h1>
                <div className="g-3 row row-cols-1 md:row-cols-2 lg:row-cols-4">
                    <div className="col">
                        <OrderCardInfo color="bg-orange-100 text-orange-600" icon={<LuDollarSign className="size-6" />} label="Menunggu Pembayaran" value={order_count.waiting_payment} />
                    </div>

                    <div className="col">
                        <OrderCardInfo color="bg-yellow-100 text-yellow-600" icon={<LuClock className="size-6" />} label="Menunggu Konfirmasi" value={order_count.waiting_confirmation} />
                    </div>

                    <div className="col">
                        <OrderCardInfo color="bg-blue-100 text-blue-600" icon={<LuChefHat className="size-6" />} label="Sedang Disiapkan" value={order_count.preparing} />
                    </div>

                    <div className="col">
                        <OrderCardInfo color="bg-green-100 text-green-600" icon={<LuUtensils className="size-6" />} label="Siap Diambil" value={order_count.ready} />
                    </div>

                    <div className="col">
                        <OrderCardInfo color="bg-purple-100 text-purple-600" icon={<LuCheck className="size-6" />} label="Selesai" value={order_count.completed} />
                    </div>
                </div>
            </section>

            <ErrorToast />
        </Layout>
    )
}
import { HiOutlineShoppingCart, HiOutlinePlusSm } from "react-icons/hi";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Head, Link, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import { useState, useEffect } from "react";
import OrderCardInfo from "@/Components/Cashier/Order/OrderCardInfo";
import Swal from "sweetalert2";
import Layout from "@/Components/Cashier/Layout";
import OrderTable from "@/Components/Cashier/Order/OrderTable";
import OrderDetail from "@/Components/Cashier/Order/OrderDetail";
import toast from "react-hot-toast";


export default function Index() {
    const { orders, order_count, success, errors } = usePage().props;
    const [dialogOpen, setDialogOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState({});

    useEffect(() => {
        if (success)
            Swal.fire({
                title: "Transaksi",
                text: success,
                icon: "success"
            });
    }, [success]);

    useEffect(() => {
        if (Object.keys(errors).length !== 0) {
            toast.error(Object.values(errors)[0]);
        }
    }, [errors]);

    return (
        <Layout currentRoute="cashier.order.index">
            <Head>
                <title>Order - Kasir</title>
            </Head>

            <section className="bg-white px-6 py-2 rounded-lg shadow-sm border mb-5">
                <Accordion type="single" collapsible>
                    <AccordionItem value="rekap-order" className="border-0">
                        <AccordionTrigger className="uppercase text-gray-700 font-semibold hover:no-underline">Rekap Orderan Hari Ini</AccordionTrigger>
                        <AccordionContent>
                            <div className="container-fluid p-0 overflow-hidden">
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
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>

            <OrderTable data={orders} setCurrentProduct={setCurrentProduct} setDialogOpen={setDialogOpen} />

            <Link href={route('cashier.order.create')} className="fixed bottom-5 right-5 block text-white bg-teal-600 hover:bg-teal-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-3xl p-2 focus:outline-none"><HiOutlinePlusSm /></Link>

            <OrderDetail order={currentProduct} dialogOpen={dialogOpen} setDialogOpen={setDialogOpen} />
        </Layout>
    );
}
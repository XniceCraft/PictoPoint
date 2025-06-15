import { HiOutlinePlusSm } from "react-icons/hi";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { LuChefHat, LuClock, LuDollarSign, LuCheck, LuUtensils } from "react-icons/lu";
import { Head, Link, usePage, router } from "@inertiajs/react";
import { route } from "ziggy-js";
import { useState, useEffect } from "react";
import OrderCardInfo from "@/Components/Cashier/Order/OrderCardInfo";
import ErrorToast from "@/Components/ErrorToast";
import Swal from "sweetalert2";
import Layout from "@/Components/Cashier/Layout";
import OrderTable from "@/Components/Cashier/Order/OrderTable";
import OrderDetail from "@/Components/Cashier/Order/OrderDetail";
import useAudio from "@/Utils/useAudio";


export default function Index() {
    const { orders, order_count, success, startDate, endDate } = usePage().props;
    const [dialogOpen, setDialogOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState({});
    const [filterDate, setFilterDate] = useState({
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null
    });

    const refresh = () => {
        router.reload({
            data: {
                start_date: filterDate.startDate,
                end_date: filterDate.endDate
            },
            preserveScroll: true,
            only: ['orders']
        });
    }

    const onDateChange = (start, end) => {
        setFilterDate({
            startDate: start,
            endDate: end
        })
    }

    const { play: playDing } = useAudio('/assets/sfx/Ding.m4a');

    useEffect(() => {
        if (success)
            Swal.fire({
                title: "Berhasil",
                text: success,
                icon: "success",
                timer: 1000
            });
    }, [success]);

    useEffect(() => {
        window.Echo.channel("cashier.order.event")
            .listen('.cashier.order.canceled', (e) => {
                refresh();
            });

        window.Echo.channel("order-event")
            .listen('.order.created', (e) => {
                playDing();
                refresh();
            });

        return () => {
            window.Echo.leave("cashier.order.event");
            window.Echo.leave("order-event");
        };
    }, []);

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
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>

            <OrderTable data={orders} filterDate={filterDate} refresh={refresh} onDateChange={onDateChange} setCurrentProduct={setCurrentProduct} setDialogOpen={setDialogOpen} />

            <Link href={route('cashier.order.create')} className="fixed bottom-5 right-5 block text-white bg-teal-600 hover:bg-teal-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-3xl p-2 focus:outline-none"><HiOutlinePlusSm /></Link>

            <OrderDetail order={currentProduct} dialogOpen={dialogOpen} setDialogOpen={setDialogOpen} />

            <ErrorToast />
        </Layout>
    );
}
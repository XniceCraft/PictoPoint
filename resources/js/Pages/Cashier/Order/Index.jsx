import { HiOutlineShoppingCart, HiOutlinePlusSm } from "react-icons/hi";
import DetailModal from "@/Components/Cashier/Order/DetailModal";
import OrderTable from "@/Components/Cashier/Order/OrderTable";
import Sidebar from "@/Components/Cashier/Sidebar/Sidebar";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Head, Link, usePage } from "@inertiajs/react";
import { useState } from 'react';
import { route } from "ziggy-js";
import Swal from "sweetalert2";


export default function Index() {
    const { orders, order_counts, success } = usePage().props;

    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = (orderCode) => {
        setSelectedOrder(orderCode);
        setIsModalOpen(true);
    };

    if (success)
        Swal.fire({
            title: "Transaksi",
            text: success,
            icon: "success"
        });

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
                                                    <h1 className="font-medium text-gray-700 text-sm mb-1">Telah Siap</h1>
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

                <OrderTable data={orders} />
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
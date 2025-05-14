import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { usePage, Head } from '@inertiajs/react';
import { HiOutlineShoppingCart, HiShoppingBag } from "react-icons/hi";
import Sidebar from '@/Components/Cashier/Sidebar/Sidebar';
import TransactionTable from '@/Components/Cashier/Transaction/TransactionTable';

export default function Transaction() {
    const { transactions, data } = usePage().props;

    return (
        <>
            <Head>
                <title>Transaksi - Kasir</title>
            </Head>

            <Sidebar current="cashier.transaction" />

            <div className="p-4 sm:ml-64">
                <section className="bg-white px-6 py-2 rounded-lg shadow-sm border mb-5">
                    <Accordion type="single" collapsible>
                        <AccordionItem value="rekap-order" className="border-0">
                            <AccordionTrigger className="uppercase text-gray-700 font-semibold hover:no-underline">Rekap Transaksi Hari Ini</AccordionTrigger>
                            <AccordionContent>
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
                                                <h1 className="font-medium text-gray-700 text-sm mb-1">Order Belum Dibayar</h1>
                                                <p className="text-xl font-medium">{data.order_doesnt_payed}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </section>

                <TransactionTable data={transactions} />
            </div>
        </>
    );
}
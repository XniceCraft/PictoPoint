import { usePage, Head } from '@inertiajs/react';
import Sidebar from '../../Components/Cashier/Sidebar/Sidebar';
import { HiOutlineShoppingCart, HiShoppingBag } from "react-icons/hi";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"


export default function Transaction() {
    const { transactions, data } = usePage().props;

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

                <section className='bg-white rounded-lg p-6 border'>
                    <h1 className="text-gray-700 font-medium text-xl mb-3">Riwayat</h1>
                    <section className='flex gap-3'>
                        <Select>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Theme" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Light</SelectItem>
                                <SelectItem value="dark">Dark</SelectItem>
                                <SelectItem value="system">System</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Theme" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Light</SelectItem>
                                <SelectItem value="dark">Dark</SelectItem>
                                <SelectItem value="system">System</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Theme" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Light</SelectItem>
                                <SelectItem value="dark">Dark</SelectItem>
                                <SelectItem value="system">System</SelectItem>
                            </SelectContent>
                        </Select>
                    </section>
                    <section className='space-y-4'>
                        {transactions.map((item) => (
                            <div key={item.id}></div>
                        ))}
                    </section>
                </section>
            </div>
        </>
    );
}
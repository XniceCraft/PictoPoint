import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { route } from 'ziggy-js';
import toast from "react-hot-toast";
import CurrencyInput from 'react-currency-input-field';
import formatRupiah from "@/Utils/formatRupiah";
import Layout from "@/Components/Cashier/Layout";
import { Separator } from "@/Components/ui/separator";

export default function Checkout() {
    const { order, errors } = usePage().props;
    const { data, setData, post } = useForm({
        method: "cash",
        paid_amount: 0
    });
    const [change, setChange] = useState(0);
    
    useEffect(() => {
        const paid = parseInt(data.paid_amount) || 0;
        setChange(paid < order.total ? 0 : paid - order.total);
    }, [data.paid_amount]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (data.paid_amount < order.total) {
            toast.error('Uang tidak mencukupi');
            return;
        }
        post(route('cashier.order.pay', order.order_code));
    }

    const deleteData = () => {
        router.delete(route('cashier.order.destroy', order.order_code));
    }

    useEffect(() => {
        if (Object.keys(errors).length !== 0) {
            toast.error(Object.values(errors)[0]);
        }
    }, [errors]);

    return (
        <Layout currentRoute="cashier.order.index">
            <Head>
                <title>Checkout - Kasir</title>
            </Head>

            <h1 className="mb-5 text-xl font-medium">Checkout</h1>
            <section className="flex gap-3">
                <div className="space-y-4 flex-1">
                    {order.items.map((item) => (
                        <div className="p-4 bg-white rounded-lg border" key={item.id}>
                            <h1 className="font-medium">{item.product.name}</h1>
                            <div className="flex justify-between text-sm">
                                <p>{item.quantity} x {formatRupiah(item.price)}</p>
                                <p>{formatRupiah(item.price * item.quantity)}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="w-[18rem] bg-white border rounded-lg p-6">
                    <div className="space-y-4">
                         <div className="flex justify-between items-center text-xs text-gray-600">
                            <h5>No Pesanan</h5>
                            <p>#{order.id}</p>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-600">
                            <h5>Subtotal</h5>
                            <p>{formatRupiah(order.subtotal)}</p>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-600">
                            <h5>Biaya Penanganan</h5>
                            <p>{formatRupiah(order.total - order.subtotal)}</p>
                        </div>
                        <Separator />
                        <div className="flex justify-between items-center text-xs text-gray-900 font-medium">
                            <h5>Total</h5>
                            <p>{formatRupiah(order.total)}</p>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-900 font-medium">
                            <h5>Kembalian</h5>
                            <p>{formatRupiah(change)}</p>
                        </div>
                        <button className="block transition-colors w-full bg-teal-600 hover:bg-teal-700 rounded-lg text-white px-4 py-3 text-sm font-medium" onClick={() => sendCheckout()}>Bayar</button>
                    </div>
                    {/* <h1 className="uppercase text-gray-700 font-semibold text-xs"></h1>
                    <p className="mb-5">{order.id}</p>
                    <h1 className="uppercase text-gray-700 font-semibold text-xs">Total</h1>
                    <p className="mb-5">{formatRupiah(order.total)}</p>
                    <h1 className="uppercase text-gray-700 font-semibold text-xs">Kembalian</h1>
                    <p className="mb-5">{formatRupiah(change)}</p>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-5">
                            <label htmlFor="paid-amount-input" className="block mb-2 uppercase text-gray-700 font-semibold text-xs">Bayar</label>
                            <CurrencyInput
                                id="paid-amount-input"
                                name="paid_amount"
                                intlConfig={{ locale: 'id-ID', currency: 'IDR' }}
                                prefix="Rp "
                                required={true}
                                allowNegativeValue={false}
                                allowDecimals={false}
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                                value={data.paid_amount}
                                onValueChange={(value) => setData('paid_amount', parseInt(value || 0))}
                            />
                        </div>
                        <button className="block w-full transition-colors text-white bg-teal-600 hover:bg-teal-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none">Bayar</button>
                        <Link href={route('cashier.order.edit', order.order_code)} as="button" className="block w-full transition-colors text-gray-900 bg-slate-50 hover:bg-teal-700 hover:text-white focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none">Edit Pesanan</Link>
                        <button type="button" className="block w-full transition-colors text-gray-900 bg-slate-50 hover:bg-red-600 hover:text-white focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none" onClick={deleteData}>Batalkan Pesanan</button>
                    </form> */}
                </div>
            </section>
        </Layout>
    );
}
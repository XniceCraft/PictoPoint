import { Separator } from "@/Components/ui/separator";
import { LuDelete } from "react-icons/lu";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { route } from 'ziggy-js';
import toast from "react-hot-toast";
import formatRupiah from "@/Utils/formatRupiah";
import Layout from "@/Components/Cashier/Layout";

export default function Checkout() {
    const { order, errors } = usePage().props;
    const { data, setData, post } = useForm({
        method: "cash",
        paid_amount: 0
    });
    const [change, setChange] = useState(0);
    const [displayAmount, setDisplayAmount] = useState('0');

    useEffect(() => {
        const paid = parseInt(data.paid_amount) || 0;
        setChange(paid < order.total ? 0 : paid - order.total);
    }, [data.paid_amount]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            console.log(event.key)
            const handledKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Backspace', 'Delete', 'Escape', 'Enter', " "];
            if (handledKeys.includes(event.key)) {
                event.preventDefault();
            }

            if (event.key >= '0' && event.key <= '9') {
                handleNumberClick(parseInt(event.key));
            }

            else if (event.key === 'Backspace') {
                handleBackspace();
            }

            else if (event.key === 'Delete' || event.key === 'Escape') {
                handleClear();
            }

            else if (event.key === 'Enter') {
                handleSubmit(event);
            }

            else if (event.key === " ") {
                handleExactAmount();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [displayAmount, data.paid_amount, order.total]);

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

    const handleNumberClick = (num) => {
        if (displayAmount === '0') {
            setDisplayAmount(num.toString());
        } else {
            setDisplayAmount(displayAmount + num.toString());
        }
        const newAmount = parseInt((displayAmount === '0' ? num.toString() : displayAmount + num.toString()));
        setData('paid_amount', newAmount);
    };

    const handleClear = () => {
        setDisplayAmount('0');
        setData('paid_amount', 0);
    };

    const handleBackspace = () => {
        if (displayAmount.length > 1) {
            const newDisplay = displayAmount.slice(0, -1);
            setDisplayAmount(newDisplay);
            setData('paid_amount', parseInt(newDisplay));
            return;
        }
        setDisplayAmount('0');
        setData('paid_amount', 0);
    };

    const handleExactAmount = () => {
        setDisplayAmount(order.total.toString());
        setData('paid_amount', order.total);
    };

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
            
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-700">
                    <strong>Shortcut Keyboard: </strong> 
                    Tekan 0-9 untuk angka • Backspace untuk hapus • Delete/Esc untuk kosongkan • Enter untuk bayar • Space untuk uang pas
                </p>
            </div>

            <section className="flex gap-6">
                <div className="flex-1 space-y-4">
                    <div className="bg-white border rounded-lg p-6">
                        <h2 className="text-lg font-medium mb-4">Ringkasan Pesanan</h2>
                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between items-center text-sm text-gray-600">
                                <h5>No Pesanan</h5>
                                <p>#{order.id}</p>
                            </div>
                            <div className="flex justify-between items-center text-sm text-gray-600">
                                <h5>Subtotal</h5>
                                <p>{formatRupiah(order.subtotal)}</p>
                            </div>
                            <div className="flex justify-between items-center text-sm text-gray-600">
                                <h5>Biaya Penanganan</h5>
                                <p>{formatRupiah(order.total - order.subtotal)}</p>
                            </div>
                            <Separator />
                            <div className="flex justify-between items-center text-lg text-gray-900 font-semibold">
                                <h5>Total</h5>
                                <p>{formatRupiah(order.total)}</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="font-medium text-gray-700">Item Pesanan</h3>
                            {order.items.map((item) => (
                                <div className="p-3 bg-gray-50 rounded-lg" key={item.id}>
                                    <h4 className="font-medium text-sm">{item.product.name}</h4>
                                    <div className="flex justify-between text-xs text-gray-600 mt-1">
                                        <p>{item.quantity} x {formatRupiah(item.price)}</p>
                                        <p className="font-medium">{formatRupiah(item.price * item.quantity)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 space-y-2">
                            <Link
                                href={route('cashier.order.edit', order.order_code)}
                                as="button"
                                className="block w-full transition-colors text-gray-900 bg-slate-100 hover:bg-slate-200 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 focus:outline-none"
                            >
                                Edit Pesanan
                            </Link>
                            <button
                                type="button"
                                className="block w-full transition-colors text-white bg-red-500 hover:bg-red-600 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 focus:outline-none"
                                onClick={deleteData}
                            >
                                Batalkan Pesanan
                            </button>
                        </div>
                    </div>
                </div>

                <div className="w-80">
                    <div className="bg-white border rounded-lg p-6">
                        <h2 className="text-lg font-medium mb-4">Pembayaran</h2>

                        <div className="mb-6">
                            <div className="bg-gray-50 border rounded-lg p-4 mb-4">
                                <div className="text-xs text-gray-600 mb-1">Jumlah Bayar</div>
                                <div className="text-2xl font-bold text-right">
                                    {formatRupiah(parseInt(displayAmount) || 0)}
                                </div>
                            </div>

                            <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                                <div className="text-xs text-teal-600 mb-1">Kembalian</div>
                                <div className="text-xl font-bold text-right text-teal-700">
                                    {formatRupiah(change)}
                                </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleExactAmount}
                            className="w-full mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200 font-medium rounded-lg text-sm px-4 py-2 transition-colors"
                        >
                            Uang Pas ({formatRupiah(order.total)})
                        </button>

                        <div className="grid grid-cols-3 gap-2 mb-4">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                <button
                                    key={num}
                                    type="button"
                                    onClick={() => handleNumberClick(num)}
                                    className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg text-lg px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
                                >
                                    {num}
                                </button>
                            ))}

                            <button
                                type="button"
                                onClick={handleClear}
                                className="bg-red-100 hover:bg-red-200 text-red-700 font-medium rounded-lg text-sm px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-red-300"
                            >
                                C
                            </button>
                            <button
                                type="button"
                                onClick={() => handleNumberClick(0)}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg text-lg px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
                            >
                                0
                            </button>
                            <button
                                type="button"
                                onClick={handleBackspace}
                                className="bg-orange-100 hover:bg-orange-200 text-orange-700 font-medium rounded-lg text-sm px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300"
                            >
                                <LuDelete/>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <button
                                type="submit"
                                className="block w-full transition-colors text-white bg-teal-600 hover:bg-teal-700 focus:ring-4 focus:ring-teal-300 font-medium rounded-lg text-sm px-5 py-3 focus:outline-none"
                            >
                                Bayar Sekarang
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
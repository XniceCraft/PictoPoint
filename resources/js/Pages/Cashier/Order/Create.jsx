import { usePage, Head } from '@inertiajs/react';
import Sidebar from '@/Components/Cashier/Sidebar/Sidebar';
import formatRupiah from '@/Utils/formatRupiah';
import { HiMinusSm, HiOutlinePlusSm } from "react-icons/hi";
import { useState } from 'react';
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"
import { useForm } from '@inertiajs/react'


export default function Transaction() {
    const { products } = usePage().props;
    const [cart, setCart] = useState({});

    const decrementQty = (product) => {
        setCart(prevCart => {
            const newCart = { ...prevCart };
            if (newCart[product.id]) {
                if (newCart[product.id].quantity > 1) {
                    newCart[product.id].quantity -= 1;
                } else {
                    delete newCart[product.id];
                }
            }
            return newCart;
        });
    };

    const incrementQty = (product) => {
        setCart(prevCart => {
            const newCart = { ...prevCart };
            if (newCart[product.id]) {
                if (newCart[product.id].quantity + 1 > product.stock)
                    toast("Pesanan melebihi stock")
                else
                    newCart[product.id].quantity += 1;
            }
            else {
                newCart[product.id] = {
                    ...product,
                    quantity: 1
                };
            }
            return newCart;
        });
    };


    return (
        <>
            <Head>
                <title>Buat Order - Kasir</title>
            </Head>

            <Sidebar current="cashier.order.index" />

            <div className="sm:ml-64 sm:mr-64">
                <section className='p-4'>
                    <h1 className='text-xl font-medium mb-5'>Tambah Orderan</h1>
                    <div className="flex gap-3 justify-center">
                        {
                            products.map((product) => (
                                <div className='max-w-48 bg-white rounded-xl border overflow-hidden'>
                                    <img src={`/storage/${product.image}`} className='size-48 border object-contain'></img>
                                    <div className='p-4 border-b'>
                                        <h3 className='font-medium'>{product.name}</h3>
                                        <p className='font-medium text-xs text-gray-700 mb-4'>Stok: {product.stock}</p>
                                        <div className='flex justify-between items-center'>
                                            <p className="text-sm text-gray-700">{formatRupiah(product.price)}</p>
                                            <button className='transition-colors rounded-lg p-2 text-lg border bg-teal-600 hover:bg-teal-700 text-white' onClick={() => incrementQty(product)}><HiOutlinePlusSm /></button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </section>
            </div>
            <section className='fixed top-0 right-0 z-40 w-80 h-screen transition-transform -translate-x-full sm:translate-x-0 bg-white p-8 border'>
                <div className="mb-5">
                    <h1 className='mb-2 font-medium text-lg'>Keranjang</h1>
                    <div className="space-y-4">
                        {Object.values(cart).length === 0 ? (
                            <p className="text-sm text-gray-500">Keranjang kosong</p>
                        ) : (
                            Object.values(cart).map(item => (
                                <div key={item.id} className='p-4 rounded-lg border'>
                                    <div className='flex gap-3 mb-3'>
                                        <img src={`/storage/${item.image}`} className='size-12 rounded-lg object-contain'></img>
                                        <div>
                                            <p className='font-medium'>{item.name}</p>
                                            <p className='text-xs mb-3'>{formatRupiah(item.price * item.quantity)}</p>
                                        </div>
                                    </div>
                                    <div className='flex gap-3'>
                                        <button className='block p-2 border rounded-lg' onClick={() => decrementQty(item)}><HiMinusSm /></button>
                                        <input type='number' min="0" value={item.quantity} className='w-12 p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block'></input>
                                        <button className='block p-2 border rounded-lg' onClick={() => incrementQty(item)}><HiOutlinePlusSm /></button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    {Object.values(cart).length && (
                        <button>Checkout</button>
                    )}
                </div>
            </section>
            <Toaster />
        </>
    );
}
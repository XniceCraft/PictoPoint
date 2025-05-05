import { usePage, Head } from '@inertiajs/react';
import Sidebar from '@/Components/Cashier/Sidebar/Sidebar';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import formatRupiah from '@/Utils/formatRupiah';
import { HiMinusSm, HiOutlinePlusSm } from "react-icons/hi";
import { useState } from 'react';


export default function Transaction() {
    const { products } = usePage().props;
    const [cart, setCart] = useState({});

    const addToCart = (product) => {
        setCart(prevCart => {
            const newCart = { ...prevCart };
            if (newCart[product.id]) {
                newCart[product.id].quantity += 1;
            } else {
                newCart[product.id] = {
                    ...product,
                    quantity: 1
                };
            }
            return newCart;
        });
    };

    const decrementQty = (product) => {

    }

    const increementQty = (product) => {
        
    }

    return (
        <>
            <Head>
                <title>Buat Order - Kasir</title>
            </Head>

            <Sidebar current="cashier.order.index" />

            <div className="sm:ml-64 sm:mr-64">
                <section className='p-4'>
                    <h1 className='text-xl font-medium'>Tambah Orderan</h1>
                    <div className="flex gap-3 justify-center">
                        {
                            products.map((product) => (
                                <div className='max-w-48 bg-white rounded-xl border'>
                                    <img src={`/storage/${product.image}`} className='size-48 border object-contain'></img>
                                    <div className='p-4 border-b'>
                                        <h3 className='font-medium mb-1'>{product.name}</h3>
                                        <p className="text-sm text-gray-700 mb-5">{formatRupiah(product.price)}</p>
                                        <button className='ms-auto rounded px-4 py-2 text-xs border' onClick={() => addToCart(product)}>Tambah</button>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </section>
                <section className='fixed top-0 right-0 z-40 w-80 h-screen transition-transform -translate-x-full sm:translate-x-0 bg-white p-8 border'>
                    <div className="mb-5">
                        <Label htmlFor="customer_name">Nama Customer</Label>
                        <Input type="text" id="customer_name" className="mb-5" />
  
                        <h1 className='mb-2'>Barang</h1>
                        <div className="space-y-4">
                            {Object.values(cart).length === 0 ? (
                                <p className="text-sm text-gray-500">Keranjang kosong</p>
                            ) : (
                                Object.values(cart).map(item => (
                                    <div key={item.id} className='p-4 rounded-lg border'>
                                        <p className='font-medium'>{item.name}</p>
                                        <p className='text-xs mb-3'>{formatRupiah(item.price * item.quantity)}</p>
                                        <div className='flex gap-3'>
                                            <button className='block p-2 border rounded-lg'><HiMinusSm /></button>
                                            <input type='number' min="0" value={item.quantity} className='w-12 p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block'></input>
                                            <button className='block p-2 border rounded-lg'><HiOutlinePlusSm /></button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
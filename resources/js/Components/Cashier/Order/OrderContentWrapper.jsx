import formatRupiah from '@/Utils/formatRupiah';
import { HiMinusSm, HiOutlinePlusSm, HiOutlineShoppingCart, HiOutlineTrash } from "react-icons/hi";
import { useEffect, useState, useMemo } from 'react';
import { useForm } from '@inertiajs/react'
import { toast } from 'react-hot-toast';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { GiCoffeeCup } from "react-icons/gi";
import { RiBowlFill } from "react-icons/ri";
import { CiFries } from "react-icons/ci";
import { route } from 'ziggy-js';

const categories = {
    'makanan': {
        icon: <RiBowlFill />,
        label: 'Makanan'
    },
    'minuman': {
        icon: <GiCoffeeCup />,
        label: 'Minuman'
    },
    'snack': {
        icon: <CiFries />,
        label: 'Snack'
    },
}

export default function OrderContentWrapper({products, initialCart, action = "create", order = null}) {
    const { setData, post } = useForm({
        notes: null,
        items: []
    });
    const [currentProducts, setCurrentProducts] = useState([]);
    const [currentCategory, setCurrentCategory] = useState('makanan');
    const [cart, setCart] = useState(initialCart);
    const productMap = useMemo(() => {
        const map = {};
        products.forEach(product => {
            map[product.id] = product;
        });
        return map;
    }, [products]);
    console.log(productMap)
    const totalPrice = useMemo(() => {
        return Object.values(cart).reduce((acc, item) => acc + productMap[item.id].price * item.quantity, 0);
    }, [cart]);

    useEffect(() => {
        setCurrentProducts(() => products.filter((product) => product.categories.some(category => category.name.toLowerCase() === currentCategory.toLowerCase())));
    }, [currentCategory]);

    useEffect(() => {
        setData('items', Object.values(cart));
    }, [cart]);

    const deleteFromCart = (id) => {
        setCart(prevCart => {
            const newCart = { ...prevCart };
            if (newCart[id])
                delete newCart[id];
            return newCart;
        });
    }

    const decrementQty = (id) => {
        setCart(prevCart => {
            const newCart = { ...prevCart };
            if (!newCart[id])
                return newCart;

            if (newCart[id].quantity > 1) {
                newCart[id].quantity -= 1;
                return newCart;
            }

            delete newCart[id];
            return newCart;
        });
    };

    const incrementQty = (id) => {
        setCart(prevCart => {
            const newCart = { ...prevCart };
            if (!newCart[id]) {
                newCart[id] = {
                    id: id,
                    quantity: 1
                };
                return newCart;
            }
            if (newCart[id].quantity + 1 > productMap[id].stock) {
                toast.error("Pesanan melebihi stock")
                return newCart;
            }
            newCart[id].quantity += 1;
            return newCart;
        });
    };

    const changeQty = (e, id) => {
        const val = parseInt(e.target.value);
        if (val >= 0 && val <= productMap[id].stock) {
            setCart(prev => ({
                ...prev,
                [id]: {
                    ...prev[id],
                    quantity: val
                }
            }));
        }
    };

    const sendCheckout = () => {
        post(action === "create" ? route('cashier.order.store') : route('cashier.order.update', order.order_code));
    };

    return (
        <>
            <section className=' p-6 rounded-lg bg-white border mb-5'>
                <div className='flex justify-between'>
                    <h1 className='text-xl font-medium mb-5'>{action === "create" ? "Tambah Pesanan" : "Edit Pesanan"}</h1>
                    <Sheet>
                        <SheetTrigger asChild>
                            <button className="block px-4 rounded-lg bg-teal-600 text-white text-sm">
                                <span className='inline-block align-middle'><HiOutlineShoppingCart className="text-lg" /></span>
                                <span className='inline-block align-middle ms-2'>Keranjang</span>
                                <span className='inline-block align-middle bg-white py-1 px-2 text-teal-600 rounded-lg ms-2 text-xs'>{Object.values(cart).length}</span>
                            </button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-80 overflow-y-auto">
                            <h1 className='mb-4 font-medium text-lg'>Keranjang</h1>
                            <div className="space-y-4">
                                {Object.values(cart).length === 0 ? (
                                    <p className="text-sm text-gray-500">Keranjang kosong</p>
                                ) : (
                                    Object.values(cart).map(item => {
                                        const product = productMap[item.id];
                                        return (
                                            <div key={item.id} className='p-4 rounded-lg border'>
                                                <div className='flex gap-3 mb-3'>
                                                    <img src={`/storage/${product.image}`} className='size-12 rounded-lg object-contain' />
                                                    <div>
                                                        <p className='font-medium'>{product.name}</p>
                                                        <p className='text-xs mb-3'>{formatRupiah(product.price * item.quantity)}</p>
                                                    </div>
                                                </div>
                                                <div className='flex gap-3'>
                                                    <button className='block py-2 px-3 rounded-lg bg-red-600 text-white' onClick={() => deleteFromCart(item.id)}><HiOutlineTrash /></button>
                                                    <button className='block p-2 border rounded-lg' onClick={() => decrementQty(item.id)}><HiMinusSm /></button>
                                                    <input
                                                        type='number'
                                                        min="0"
                                                        value={item.quantity}
                                                        onChange={(e) => changeQty(e, item.id)}
                                                        className='w-full block p-2.5 bg-gray-50 border text-xs rounded-lg'
                                                    />
                                                    <button className='block p-2 border rounded-lg' onClick={() => incrementQty(item.id)} disabled={item.quantity >= product.stock}>
                                                        <HiOutlinePlusSm />
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                            {Object.values(cart).length > 0 && (
                                <div className="mt-4">
                                    <h5 className='uppercase text-gray-700 text-xs font-semibold mb-1'>Total</h5>
                                    <p className='mb-4'>{formatRupiah(totalPrice)}</p>
                                    <button className="block w-full bg-teal-600 rounded-lg text-white px-4 py-3 text-sm font-medium" onClick={() => sendCheckout()}>Checkout</button>
                                </div>
                            )}
                        </SheetContent>
                    </Sheet>
                </div>
                <div className='flex gap-3'>
                    {Object.entries(categories).map(([key, category]) => (
                        <button key={key} className={`px-4 py-2 border rounded-lg text-sm ${key === currentCategory ? 'bg-teal-600 text-white' : ''}`} onClick={() => setCurrentCategory(key)}>
                            <span className='inline-block align-middle'>{category.icon}</span>
                            <span className='inline-block align-middle ms-2'>{category.label}</span>
                        </button>
                    ))}
                </div>
            </section>
            <div className="flex gap-3 justify-center flex-wrap">
                {
                    currentProducts.map((product) => (
                        <div className='max-w-48 bg-white rounded-xl border relative' key={product.id}>
                            <img src={`/storage/${product.image}`} className='rounded-t-xl size-48 border object-contain' />
                            <div className='p-4 border-b'>
                                <h3 className='font-medium'>{product.name}</h3>
                                <p className='font-medium text-xs text-gray-700 mb-4'>Stok: {product.stock}</p>
                                <div className='flex justify-between items-center'>
                                    <p className="text-sm text-gray-700">{formatRupiah(product.price)}</p>
                                    <button className='transition-colors rounded-lg p-2 text-lg border bg-teal-600 hover:bg-teal-700 text-white' onClick={() => incrementQty(product.id)}><HiOutlinePlusSm /></button>
                                </div>
                            </div>
                            {
                                cart[product.id] && <div className='absolute top-0 right-0 z-10 bg-teal-600 -translate-y-1/2 translate-x-1/2 text-white text-sm rounded-full size-8 flex items-center justify-center'>
                                    {cart[product.id].quantity}
                                </div>
                            }
                        </div>
                    ))
                }
            </div>
        </>
    );
}

import formatRupiah from '@/Utils/formatRupiah';
import { HiMinusSm, HiOutlinePlusSm, HiOutlineShoppingCart, HiOutlineTrash } from "react-icons/hi";
import { useEffect, useState, useMemo } from 'react';
import { useForm } from '@inertiajs/react'
import { toast } from 'react-hot-toast';
import { GiCoffeeCup } from "react-icons/gi";
import { RiBowlFill } from "react-icons/ri";
import { route } from 'ziggy-js';
import CartDrawer from './CartDrawer';
import OrderCard from './OrderCard';
import { Input } from '@/Components/ui/input';

const categories = {
    'makanan': {
        icon: <RiBowlFill />,
        label: 'Makanan'
    },
    'minuman': {
        icon: <GiCoffeeCup />,
        label: 'Minuman'
    },
}

export default function OrderContentWrapper({ products, initialCart, action = "create", order = null }) {
    const { setData, post, put } = useForm({
        notes: null,
        items: []
    });
    const [currentProducts, setCurrentProducts] = useState([]);
    const [currentCategory, setCurrentCategory] = useState('');
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState(search);
    const [cart, setCart] = useState(initialCart);
    const productMap = useMemo(() => {
        const map = {};
        products.forEach(product => {
            map[product.id] = product;
        });
        return map;
    }, [products]);
    const subtotal = useMemo(() => {
        return Object.values(cart).reduce((acc, item) => acc + productMap[item.id].price * item.quantity, 0);
    }, [cart]);

    useEffect(() => {
        let newProducts = products;

        if (currentCategory !== "") {
            newProducts = newProducts.filter((product) =>
                product.categories.some(category =>
                    category.name.toLowerCase() === currentCategory.toLowerCase()
                )
            );
        }

        if (debouncedSearch) {
            newProducts = newProducts.filter((product) =>
                product.name.toLowerCase().includes(debouncedSearch.toLowerCase())
            );
        }

        setCurrentProducts(newProducts);
    }, [currentCategory, debouncedSearch]);

    useEffect(() => {
        setData('items', Object.values(cart));
    }, [cart]);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500);

        return () => {
            clearTimeout(handler);
        };
    }, [search]);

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
        if (isNaN(val) || val < 0 || val > productMap[id].stock) return;

        if (val === 0) {
            deleteFromCart(id);
            return;
        }

        setCart(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                quantity: val
            }
        }));
    };

    const sendCheckout = () => {
        if (Object.keys(cart).length === 0) {
            toast.error("Keranjang kosong");
            return;
        }

        if (action === "create") {
            post(route('cashier.order.store'));
            return;
        }
        put(route('cashier.order.update', order.order_code));
    };

    const updateSearch = (e) => {
        setSearch(e.target.value);
    }

    return (
        <>
            <div>
                <section className='p-6 rounded-lg bg-white border mb-5'>
                    <div className='flex justify-between'>
                        <h1 className='text-lg mb-4'>{action === "create" ? "Tambah Pesanan" : "Edit Pesanan"}</h1>
                        <Input className="max-w-48 rounded-full px-4 text-xs md:text-xs" type="search" placeholder="Cari menu" value={search} onChange={updateSearch} />
                    </div>
                    <div className='flex gap-3'>
                        <button className={`transition-colors px-4 py-2 border rounded-full text-sm ${currentCategory === "" ? 'bg-teal-600 text-white' : 'hover:bg-teal-50'}`} onClick={() => setCurrentCategory("")}>
                            Semua
                        </button>
                        {Object.entries(categories).map(([key, category]) => (
                            <button key={key} className={`transition-colors px-4 py-2 border rounded-full text-sm ${key === currentCategory ? 'bg-teal-600 text-white' : 'hover:bg-teal-50'}`} onClick={() => setCurrentCategory(key)}>
                                <span className='inline-block align-middle'>{category.icon}</span>
                                <span className='inline-block align-middle ms-2'>{category.label}</span>
                            </button>
                        ))}
                    </div>
                </section>
                <section className="container-fluid p-0 overflow-hidden">
                    <div className="g-3 row row-cols-1 md:row-cols-2 lg:row-cols-4">
                        {
                            currentProducts.map((product) => (
                                <div className='col' key={product.id}>
                                    <OrderCard
                                        product={product}
                                        incrementQty={incrementQty}
                                        decrementQty={decrementQty}
                                        deleteFromCart={deleteFromCart}
                                        cart={cart}
                                    />
                                </div>
                            ))
                        }
                    </div>
                </section>
            </div>
            <CartDrawer
                cart={cart}
                productMap={productMap}
                subtotal={subtotal}
                incrementQty={incrementQty}
                decrementQty={decrementQty}
                deleteFromCart={deleteFromCart}
                sendCheckout={sendCheckout} />
        </>
    );
}

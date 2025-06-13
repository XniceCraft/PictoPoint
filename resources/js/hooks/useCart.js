import { useState, useMemo } from 'react';
import { router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import toast from "react-hot-toast";

export const useCart = (productMap) => {
    const [cartItems, setCartItems] = useState({});

    const totalPrice = useMemo(() => {
        return Object.values(cartItems).reduce((acc, item) => 
            acc + productMap[item.id]?.price * item.quantity, 0
        );
    }, [cartItems, productMap]);

    const increaseQty = (product) => {
        setCartItems(prevCart => {
            const newCart = { ...prevCart };
            if (!newCart[product.id]) {
                newCart[product.id] = { id: product.id, quantity: 1 };
                return newCart;
            }
            if (newCart[product.id].quantity + 1 > product.stock) {
                toast.error("Pesanan melebihi stock");
                return newCart;
            }
            newCart[product.id].quantity += 1;
            return newCart;
        });
    };

    const decreaseQty = (product) => {
        setCartItems(prevCart => {
            const newCart = { ...prevCart };
            if (!newCart[product.id]) return newCart;
            if (newCart[product.id].quantity > 1) {
                newCart[product.id].quantity -= 1;
                return newCart;
            }
            delete newCart[product.id];
            return newCart;
        });
    };

    const deleteFromCart = (id) => {
        setCartItems(prevCart => {
            const newCart = { ...prevCart };
            if (newCart[id])
                delete newCart[id];
            return newCart;
        });
    };

    const addQty = (product, qty) => {
        setCartItems(prevCart => {
            const newCart = { ...prevCart };
            if (!newCart[product.id]) {
                if (product.stock - qty < 0) {
                    toast.error("Pesanan melebihi stock");
                    return newCart;
                }
                newCart[product.id] = { id: product.id, quantity: qty };
                return newCart;
            }
            if (newCart[product.id].quantity + qty > product.stock) {
                toast.error("Pesanan melebihi stock");
                return newCart;
            }
            newCart[product.id].quantity += qty;
            return newCart;
        });
    };

    const checkout = () => {
        const items = Object.values(cartItems);
        if (items.length == 0) {
            toast.error("Keranjang kamu kosong");
            return;
        }

        router.post(route('customer.order.create'), {
            notes: '',
            items: items
        });
    }

    return {
        cartItems,
        setCartItems,
        totalPrice,
        increaseQty,
        decreaseQty,
        deleteFromCart,
        addQty,
        checkout
    };
};
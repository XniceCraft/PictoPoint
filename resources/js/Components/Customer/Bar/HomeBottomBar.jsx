import React, { useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import CartItem from "../Cart/CartItem";
import CartDrawer from "../Cart/CartDrawer";

const HomeBottomBar = ({ cartItems = [], setCartItems }) => {
    const [totalPrice, setTotalPrice] = useState(0);

    const handleResetCart = () => {
        setCartItems([]);
    };

    useEffect(() => {
        const total = cartItems.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        );
        setTotalPrice(total);
    }, [cartItems]);

    const handleIncrease = (id) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const handleDecrease = (id) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    const handleDelete = (id) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <div className="fixed bottom-0 left-0 w-full bg-gray-50 border-t border-gray-300 p-8 flex justify-center items-center z-50">
            <div className="flex flex-col gap-y-4">
                <div className="flex gap-8">
                    <div className="flex items-center gap-4">
                        <p>
                            <FaShoppingCart size={24} />
                        </p>
                        <h1 className="text-3xl font-bold">
                            Rp {totalPrice.toLocaleString()}
                        </h1>
                    </div>
                    <CartDrawer
                        cartItems={cartItems}
                        handleIncrease={handleIncrease}
                        handleDecrease={handleDecrease}
                        handleDelete={handleDelete}
                        totalPrice={totalPrice}
                    />
                </div>

                <div className="text-xl py-4 font-semibold rounded-md px-14 bg-gray-100 border border-gray-500 text-gray-500 text-center hover:bg-gray-400 hover:text-white">
                    <button onClick={handleResetCart}>Mulai dari awal</button>
                </div>
            </div>
        </div>
    );
};

export default HomeBottomBar;

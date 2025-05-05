import React, { useEffect, useState } from "react";
import {
    Drawer,
    DrawerContent,
    DrawerTrigger,
    DrawerClose,
} from "@/components/ui/drawer";
import DetailCard from "../Card/DetailCard";
import CartBottomBar from "../Bar/CartBottomBar";
import { FaShoppingCart } from "react-icons/fa";

const TotalBar = ({ cartItems = [], setCartItems }) => {
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        const total = cartItems.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        );
        setTotalPrice(total);
    }, [cartItems]);

    // Recalculate total price when cart changes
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
                    <div>
                        <Drawer>
                            <DrawerTrigger asChild>
                                <button className="text-xl py-4 font-semibold rounded-md px-14 bg-teal-400 text-white hover:bg-teal-500">
                                    Lihat Pesanan Saya
                                </button>
                            </DrawerTrigger>

                            <DrawerContent className="h-[60%] rounded-t-xl px-10 pt-6 pb-32">
                                <div className="overflow-y-auto h-full pb-40">
                                    <div className="flex justify-between items-center mb-4 border-b pb-4">
                                        <h2 className="text-2xl font-bold">
                                            Pesanan Anda
                                        </h2>
                                        <DrawerClose asChild>
                                            <button className="text-xl font-semibold text-red-500">
                                                Tutup
                                            </button>
                                        </DrawerClose>
                                    </div>

                                    {cartItems.length === 0 ? (
                                        <p className="text-gray-500">
                                            Belum ada pesanan.
                                        </p>
                                    ) : (
                                        <div className="space-y-8">
                                            {cartItems.map((item) => (
                                                <DetailCard
                                                    key={item.id}
                                                    id={item.id}
                                                    name={item.name}
                                                    price={item.price}
                                                    quantity={item.quantity}
                                                    image={item.image}
                                                    onIncrease={handleIncrease}
                                                    onDecrease={handleDecrease}
                                                    onDelete={handleDelete}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="fixed bottom-0 left-0 w-full">
                                    <CartBottomBar totalPrice={totalPrice} />
                                </div>
                            </DrawerContent>
                        </Drawer>
                    </div>
                </div>

                <div className="text-xl py-4 font-semibold rounded-md px-14 bg-gray-100 border border-gray-500 text-gray-500 text-center hover:bg-gray-400 hover:text-black">
                    <button onClick={() => setCartItems([])}>Mulai dari awal</button>
                </div>
            </div>
        </div>
    );
};

export default TotalBar;

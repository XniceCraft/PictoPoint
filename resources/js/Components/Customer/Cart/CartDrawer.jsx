import React from "react";
import {
    Drawer,
    DrawerContent,
    DrawerTrigger,
    DrawerClose,
    DrawerTitle,
    DrawerDescription,
} from "@/components/ui/drawer";
import CartItem from "./CartItem";
import CartBottomBar from "../Bar/CartBottomBar";

const CartDrawer = ({
    cartItems,
    handleIncrease,
    handleDecrease,
    handleDelete,
    totalPrice,
}) => {
    return (
        <Drawer>
            <DrawerTrigger asChild>
                <button className="text-xl py-4 font-semibold rounded-md px-14 bg-teal-400 text-white hover:bg-teal-500">
                    Lihat Pesanan Saya
                </button>
            </DrawerTrigger>

            <DrawerContent className="h-[60%] rounded-t-xl px-10 pt-2 pb-32">
                <div className="overflow-y-auto h-full pb-40">
                    <div className="flex justify-between items-center mb-2 border-b">
                        <div>
                            <DrawerTitle className="text-2xl font-bold">
                                Pesanan Anda
                            </DrawerTitle>
                            <DrawerDescription className="mb-4 text-sm text-gray-500">
                                Berikut adalah item yang telah Anda pesan.
                            </DrawerDescription>
                        </div>
                        <DrawerClose asChild>
                            <button className="text-xl font-semibold text-red-500">
                                Tutup
                            </button>
                        </DrawerClose>
                    </div>

                    {cartItems.length === 0 ? (
                        <p className="text-gray-500">Belum ada pesanan.</p>
                    ) : (
                        <div className="space-y-8">
                            {cartItems.map((item) => (
                                <CartItem
                                    key={item.id}
                                    id={item.id}
                                    name={item.name}
                                    price={item.price}
                                    quantity={item.quantity}
                                    stock={item.stock}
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
                    <CartBottomBar totalPrice={totalPrice} cartItems={cartItems}/>
                </div>
            </DrawerContent>
        </Drawer>
    );
};

export default CartDrawer;

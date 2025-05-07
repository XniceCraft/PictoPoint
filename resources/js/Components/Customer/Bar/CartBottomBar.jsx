import React from "react";
import { router } from "@inertiajs/react";

const CartbottomBar = ({ totalPrice, cartItems }) => {
    const handleCheckout = () => {
        // Kirim POST request untuk membuat pesanan
        router.post('/order/create', {
            notes: 'Catatan opsional',
            items: cartItems.map(item => ({
                id: item.id,
                quantity: item.quantity,
                notes: item.notes || '-', // sesuaikan field
            }))
        }, {
            onSuccess: (response) => {
                // Setelah berhasil membuat pesanan, redirect ke halaman checkout
                router.get('/order/checkout'); // Pastikan ini sesuai dengan route checkout di backend
            }
        });
    };

    return (
        <div className="fixed bottom-0 left-0 w-full bg-gray-50 shadow-md px-10 py-10 border-t border-gray-300 z-50">
            <div className="w-full h-full flex flex-col items-end justify-end gap-y-4">
                <div className="flex justify-end gap-x-10 mb-6">
                    <div>
                        <h1>Sub total</h1>
                        <h1 className="text-2xl font-bold">Total</h1>
                    </div>
                    <div>
                        <h1>Rp {totalPrice.toLocaleString()}</h1>
                        <h1 className="text-2xl font-bold">
                            Rp {totalPrice.toLocaleString()}
                        </h1>
                    </div>
                </div>
                <div className="flex gap-x-3">
                    <button
                        onClick={handleCheckout}
                        className="text-lg py-4 font-semibold rounded-md px-20 bg-teal-400 hover:bg-teal-500 text-white"
                    >
                        Selesaikan Pesanan
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartbottomBar;

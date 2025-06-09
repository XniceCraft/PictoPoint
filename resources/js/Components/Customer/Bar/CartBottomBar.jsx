import { router } from "@inertiajs/react";
import { route } from "ziggy-js";
import { calculateAmount } from '@/Utils/tax';
import formatRupiah from "@/Utils/formatRupiah";

const CartbottomBar = ({ totalPrice, cartItems, playTouch }) => {
    const handleCheckout = () => {
        playTouch();
        router.post(route('customer.order.create'), {
            notes: '',
            items: Object.values(cartItems)
        });
    };
    const total = calculateAmount(totalPrice);

    return (
        <div className="fixed bottom-0 left-0 w-full bg-gray-50 shadow-md px-10 py-10 border-t border-gray-300 z-50">
            <div className="w-full h-full flex flex-col items-end justify-end gap-y-4">
                <div className="flex justify-end gap-x-10 mb-6">
                    <div>
                        <h1>Subtotal</h1>
                        <h1>Biaya Penanganan</h1>
                        <h1 className="text-2xl font-bold">Total</h1>
                    </div>
                    <div>
                        <h1>{formatRupiah(totalPrice)}</h1>
                        <h1>{formatRupiah(total - totalPrice)}</h1>
                        <h1 className="text-2xl font-bold">
                            {formatRupiah(total)}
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

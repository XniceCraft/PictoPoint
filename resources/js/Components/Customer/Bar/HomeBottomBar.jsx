import { FaShoppingCart } from "react-icons/fa";
import { Button } from "@/Components/ui/button";
import CartDrawer from "../Cart/CartDrawer";
import formatRupiah from "@/Utils/formatRupiah";

const HomeBottomBar = ({ productMap, increaseQty, decreaseQty, deleteFromCart, totalPrice, cartItems, setCartItems, playTouch, playErase, checkout }) => {
    const handleResetCart = () => {
        playTouch();
        setCartItems({});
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
                            {formatRupiah(totalPrice)}
                        </h1>
                    </div>
                    <CartDrawer
                        productMap={productMap}
                        cartItems={cartItems}
                        increaseQty={increaseQty}
                        decreaseQty={decreaseQty}
                        deleteFromCart={deleteFromCart}
                        totalPrice={totalPrice}
                        playTouch={playTouch}
                        playErase={playErase}
                        checkout={checkout}
                    />
                </div>

                <Button variant="outline" className="py-4 text-xl h-auto" onClick={handleResetCart}>Mulai dari awal</Button>
            </div>
        </div>
    );
};

export default HomeBottomBar;

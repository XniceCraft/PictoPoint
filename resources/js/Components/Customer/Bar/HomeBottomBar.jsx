import { FaShoppingCart } from "react-icons/fa";
import CartDrawer from "../Cart/CartDrawer";

const HomeBottomBar = ({ productMap, increaseQty, decreaseQty, deleteFromCart, totalPrice, cartItems, setCartItems }) => {
    const handleResetCart = () => {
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
                            Rp {totalPrice.toLocaleString()}
                        </h1>
                    </div>
                    <CartDrawer
                        productMap={productMap}
                        cartItems={cartItems}
                        increaseQty={increaseQty}
                        decreaseQty={decreaseQty}
                        deleteFromCart={deleteFromCart}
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

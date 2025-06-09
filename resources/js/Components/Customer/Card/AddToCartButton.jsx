import { FaShoppingCart } from "react-icons/fa";

const baseClass = "w-full transition-colors block border mt-5 text-white font-semibold py-3 flex items-center justify-center gap-3 rounded-md";

export default function AddToCartButton({ handleAddToCart, quantity, remainStock, productStock }) {
    const isOutOfStock = productStock === 0 || (quantity === 0 && remainStock === 0);
    return (
        <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`${isOutOfStock
                ? "bg-gray-300 cursor-not-allowed"
                : (
                    quantity === 0 ? "bg-gray-600 hover:bg-gray-700" : "bg-teal-500 hover:bg-teal-600"
                )
                } ${baseClass}`}
        >
            <FaShoppingCart />
            {isOutOfStock
                ? "Stok habis"
                : (
                    quantity === 0 ? "Tambah terlebih dahulu!" : "Tambah ke keranjang"
                )}
        </button>
    );
}
import { FaPlus, FaMinus, FaShoppingCart } from "react-icons/fa";
import { useState, useMemo } from "react";
import Modal from "react-modal";
import Swal from "sweetalert2";

Modal.setAppElement("#app");

const ProductCard = ({ product, cartItems, increaseQty, decreaseQty, deleteFromCart }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const quantity = cartItems[product.id]?.quantity || 0;
    const totalPrice = useMemo(() => {
        return product.price * quantity
    }, [quantity]);

    const handleAddToCart = () => {
        setIsModalOpen(false);

        Swal.fire({
            icon: "success",
            title: "Berhasil!",
            text: "Produk ditambahkan ke keranjang.",
            timer: 2000,
            showConfirmButton: false,
        });
    };

    const cancelAddToCart = () => {
        setIsModalOpen(false);
        deleteFromCart(product.id);
    };

    return (
        <>
            {/* Product Card */}
            <div
                onClick={() => setIsModalOpen(true)}
                className="bg-gray-50 shadow-md rounded max-w-72 border relative cursor-pointer"
            >
                <img
                    src={`/storage/${product.image}`}
                    alt={product.name}
                    className="size-72 border object-contain rounded"
                />
                <div className="flex flex-wrap items-start justify-center text-start h-40">

                    <div className="w-full px-6">
                        <div className="mt-8 w-fit">
                            <h1 className="font-bold text-xl">{product.name}</h1>
                            <p className="text-lg font-normal text-gray-600">
                                Rp {product.price.toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-0 right-0 bg-teal-400 p-4 rounded-tl-3xl">
                    <FaShoppingCart size={22} className="text-white" />
                </div>
            </div>

            {/* Modal */}
            <Modal
                isOpen={isModalOpen}
                onRequestClose={() => setIsModalOpen(false)}
                contentLabel="Detail Produk"
                className="bg-white rounded-lg w-full max-w-lg mx-auto p-8 mt-20 outline-none shadow-lg"
                overlayClassName="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
            >
                <div>
                    <div className="flex justify-center items-center mb-4">
                        <div>
                            <div className="flex items-center justify-center">
                                <img
                                    src={`/storage/${product.image}`}
                                    alt={product.name}
                                    className="w-52 object-cover rounded mb-4"
                                />
                            </div>
                            <div>
                                <h1 className="font-bold text-3xl">{product.name}</h1>
                                <p className="mt-4 text-sm text-gray-600">
                                    {product.description || "Tidak ada deskripsi produk."}
                                </p>

                                <div className="flex justify-between items-center mt-3">
                                    <p className="text-lg font-bold text-white bg-teal-600 py-2 px-4 w-fit rounded-sm">
                                        Rp {totalPrice.toLocaleString()}
                                    </p>
                                    <p className={`font-medium text-lg ${quantity >= product.stock ? 'text-red-600' : 'text-black'}`}>
                                        {quantity >= product.stock === 0 ? "Stok Habis" : `Stock Tersedia: ${product.stock - quantity}`}
                                    </p>
                                </div>
                            </div>

                            <div className="flex w-full items-center justify-between mt-6">
                                <button
                                    className="border border-black px-10 py-4"
                                    onClick={() => decreaseQty(product)}
                                >
                                    <FaMinus />
                                </button>
                                <span className="border border-black px-28 py-2 text-2xl">
                                    {quantity}
                                </span>
                                <button
                                    className="border border-black px-10 py-4"
                                    onClick={() => increaseQty(product)}
                                >
                                    <FaPlus />
                                </button>
                            </div>

                            <div>
                                <button
                                    onClick={handleAddToCart}
                                    disabled={quantity >= product.stock}
                                    className={`w-full border mt-2 ${quantity >= product.stock
                                        ? "bg-gray-300 cursor-not-allowed"
                                        : "bg-teal-400 hover:bg-teal-500"
                                        } text-white font-semibold py-3 flex items-center justify-center gap-3`}
                                >
                                    <FaShoppingCart />
                                    {quantity >= product.stock 
                                        ? "Stok Habis"
                                        : `Tambah ke Keranjang (Rp ${totalPrice.toLocaleString()})`}
                                </button>
                                <button
                                    onClick={cancelAddToCart}
                                    className="w-full border border-gray-800 hover:bg-gray-300 text-black font-semibold py-3 mt-8"
                                >
                                    Batal
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default ProductCard;

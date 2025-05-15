import React, { useState } from "react";
import Modal from "react-modal";
import { FaTimes, FaPlus, FaMinus, FaShoppingCart } from "react-icons/fa";
import Swal from "sweetalert2";

// Wajib set root element jika pakai Modal
Modal.setAppElement("#app");

const ProductCard = ({ product, onAddToCart }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [localStock, setLocalStock] = useState(product.stock);

    const totalPrice = product.price * quantity;

    const increaseQty = () => {
        if (quantity >= product.stock) {
            Swal.fire({
                icon: "warning",
                title: "Stok tidak mencukupi",
                text: `Stok maksimum untuk produk ini adalah ${product.stock}`,
                timer: 2000,
                showConfirmButton: false,
            });
        } else {
            setQuantity((q) => q + 1);
        }
    };

    const decreaseQty = () => {
        setQuantity((q) => (q > 1 ? q - 1 : 1));
    };

    const handleAddToCart = () => {
        onAddToCart(product, quantity);
        setLocalStock((prev) => prev - quantity);
        setQuantity(1);
        setIsModalOpen(false);

        Swal.fire({
            icon: "success",
            title: "Berhasil!",
            text: "Produk ditambahkan ke keranjang.",
            timer: 2000,
            showConfirmButton: false,
        });
    };

    return (
        <>
            {/* Product Card */}
            <div
                onClick={() => setIsModalOpen(true)}
                className="bg-gray-50 shadow-md w-72 h-96 py-2 rounded relative cursor-pointer"
            >
                <div className="flex flex-col items-center justify-center h-full text-start">
                    <div className="flex items-center justify-center">
                        <img
                            src={`/storage/${product.image}`}
                            alt={product.name}
                            className="max-w-52 h-40 object-cover rounded"
                        />
                    </div>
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
                                    <p className={`font-medium text-lg ${localStock === 0 ? 'text-red-600' : 'text-black'}`}>
                                        {localStock === 0 ? "Stok Habis" : `Stock Tersedia: ${localStock}`}
                                    </p>
                                </div>
                            </div>

                            <div className="flex w-full items-center justify-between mt-6">
                                <button
                                    className="border border-black px-10 py-4"
                                    onClick={decreaseQty}
                                >
                                    <FaMinus />
                                </button>
                                <span className="border border-black px-28 py-2 text-2xl">
                                    {quantity}
                                </span>
                                <button
                                    className="border border-black px-10 py-4"
                                    onClick={increaseQty}
                                >
                                    <FaPlus />
                                </button>
                            </div>

                            <div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="w-full border border-gray-800 hover:bg-gray-300 text-black font-semibold py-3 mt-8"
                                >
                                    Batal
                                </button>

                                <button
                                    onClick={handleAddToCart}
                                    disabled={localStock === 0}
                                    className={`w-full border mt-2 ${
                                        localStock === 0
                                            ? "bg-gray-300 cursor-not-allowed"
                                            : "bg-teal-400 hover:bg-teal-500"
                                    } text-white font-semibold py-3 flex items-center justify-center gap-3`}
                                >
                                    <FaShoppingCart />
                                    {localStock === 0
                                        ? "Stok Habis"
                                        : `Tambah ke Keranjang (Rp ${totalPrice.toLocaleString()})`}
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

import { FaPlus, FaMinus, FaShoppingCart } from "react-icons/fa";
import { Button } from "@/Components/ui/button";
import { useState, useEffect } from "react";
import Modal from "react-modal";
import Swal from "sweetalert2";
import AddToCartButton from "./AddToCartButton";
import formatRupiah from "@/Utils/formatRupiah";
import toast from "react-hot-toast";
import useAudio from "@/Utils/useAudio";

Modal.setAppElement("#app");

const ProductCard = ({ product, cartItems, addQty, playTouch }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [remainStock, setRemainStock] = useState(product.stock);
    const [quantity, setQuantity] = useState(remainStock ? 1 : 0);
    const [totalPrice, setTotalPrice] = useState(0);
    const [cartQuantity, setCartQuantity] = useState(cartItems[product.id]?.quantity || 0);
    const { play: playCart } = useAudio('/assets/sfx/Buying.m4a');

    useEffect(() => {
        setCartQuantity(cartItems[product.id]?.quantity || 0);
    }, [cartItems]);

    useEffect(() => {
        setRemainStock(product.stock - cartQuantity - quantity);
        setTotalPrice(product.price * quantity);
    }, [quantity, cartQuantity]);

    const handleAddToCart = () => {
        if (quantity === 0 || remainStock < 0) return;

        playCart();

        setIsModalOpen(false);
        addQty(product, quantity);
        setQuantity(0);

        Swal.fire({
            title: "Berhasil!",
            text: "Produk ditambahkan ke keranjang.",
            imageUrl: 'assets/img/success.gif',
            timer: 2000,
            showConfirmButton: false,
            customClass: {
                title: 'text-green-600',
                popup: 'rounded-xl p-12'
            },
        });
    };

    const openModal = () => {
        playTouch();

        if (product.stock == 0)
            return;

        setIsModalOpen(true);
        setQuantity(1);
    }

    const cancelAddToCart = () => {
        playTouch();
        setIsModalOpen(false);
        setQuantity(0);
    };

    const incrementLocal = () => {
        playTouch();
        if (remainStock > 0) {
            setQuantity((lastQty) => lastQty + 1);
            return;
        }
        toast.error("Pesanan melebihi stock")
    };

    const decrementLocal = () => {
        playTouch();
        if (quantity <= 0)
            return;

        setQuantity((lastQty) => lastQty - 1);
    }

    return (
        <>
            <div
                onClick={openModal}
                className="bg-gray-50 shadow-md rounded-xl max-w-72 relative cursor-pointer overflow-hidden border"
            >
                <img
                    src={`/storage/${product.image}`}
                    alt={product.name}
                    className={`size-72 border object-cover rounded ${product.stock == 0 ? "grayscale" : ""}`}
                />
                <div className="flex h-40">
                    <div className="w-full px-6 py-8">
                        <h1 className="font-bold text-xl">{product.name}</h1>
                        <p className="text-lg font-normal text-gray-600">
                            {formatRupiah(product.price)}
                        </p>
                    </div>
                </div>

                    <div className={`absolute bottom-0 right-0 ${product.stock == 0 ? "bg-red-500" : "bg-teal-400"}  p-4 rounded-tl-3xl text-white`}>
                        {
                            product.stock ? <FaShoppingCart size={22} /> : <p>Habis</p>
                        }
                    </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onRequestClose={() => setIsModalOpen(false)}
                contentLabel="Detail Produk"
                className="bg-white rounded-lg w-full max-w-lg mx-auto p-8 mt-20 outline-none shadow-lg"
                overlayClassName="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
            >
                <div>
                    <div className="space-y-4">
                        <section>
                            <img
                                src={`/storage/${product.image}`}
                                alt={product.name}
                                className="w-52 object-cover rounded mb-4 mx-auto"
                            />
                            <div>
                                <h1 className="font-bold text-3xl">{product.name}</h1>
                                <p className="mt-4 text-sm text-gray-600">
                                    {product.description || "Tidak ada deskripsi produk."}
                                </p>
                            </div>
                        </section>

                        <div className="flex justify-between items-center">
                            <p className="text-lg font-bold text-white bg-teal-600 py-2 px-4 w-fit rounded-sm">{formatRupiah(totalPrice)}
                            </p>
                            <p className={`font-medium text-lg ${remainStock === 0 ? 'text-red-600' : 'text-black'}`}>
                                {remainStock === 0 ? "Stok Habis" : `Stok Tersisa: ${remainStock}`}
                            </p>
                        </div>

                        <div className="flex w-full items-stretch">
                            <Button className="rounded-r-none h-auto" variant="outline" onClick={() => decrementLocal()}><FaMinus /></Button>
                            <div className="w-full text-2xl inline-flex items-center justify-center border border-input bg-background py-2">{quantity}</div>
                            <Button className="rounded-l-none h-auto" variant="outline" onClick={() => incrementLocal()}><FaPlus /></Button>
                        </div>

                        <AddToCartButton handleAddToCart={handleAddToCart} quantity={quantity} remainStock={remainStock} productStock={product.stock} />
                        <Button variant="outline" onClick={cancelAddToCart} className="w-full">Batal</Button>
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default ProductCard;

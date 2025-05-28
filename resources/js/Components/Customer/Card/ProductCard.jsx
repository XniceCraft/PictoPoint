import { FaPlus, FaMinus, FaShoppingCart } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import Modal from "react-modal";
import Swal from "sweetalert2";
import AddToCartButton from "./AddToCartButton";
import formatRupiah from "@/Utils/formatRupiah";
import { Button } from "@/Components/ui/button";
import toast from "react-hot-toast";

Modal.setAppElement("#app");

const ProductCard = ({ product, cartItems, addQty }) => {
    console.log(addQty)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [quantity, setQuantity] = useState(0);
    const [remainStock, setRemainStock] = useState(product.stock);
    const [totalPrice, setTotalPrice] = useState(0);
    const [cartQuantity, setCartQuantity] = useState(cartItems[product.id]?.quantity || 0);
    const audioRef = useRef(null);


    useEffect(() => {
        setCartQuantity(cartItems[product.id]?.quantity || 0);
    }, [cartItems]);

    useEffect(() => {
        setRemainStock(product.stock - cartQuantity - quantity);
        setTotalPrice(product.price * quantity);
    }, [quantity, cartQuantity]);

    const handleAddToCart = () => {
        if (quantity === 0 || remainStock < 0) return;

        setIsModalOpen(false);
        addQty(product, quantity);
        setQuantity(0);

        if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play();
        }

        Swal.fire({
            title: "Berhasil!",
            text: "Produk ditambahkan ke keranjang.",
            imageUrl: 'assets/img/success.gif',
            timer: 2000,
            showConfirmButton: false,
            customClass: {
                title: 'text-green-600',
            },
        });
    };

    const cancelAddToCart = () => {
        setIsModalOpen(false);
        setQuantity(0);
    };

    const incrementLocal = () => {
        if (remainStock > 0) {
            setQuantity((lastQty) => lastQty + 1);
            return;
        }
        toast.error("Pesanan melebihi stock")
    };

    const decrementLocal = () => {
        if (quantity <= 0)
            return;

        setQuantity((lastQty) => lastQty - 1);
    }

    return (
        <>
            <div
                onClick={() => setIsModalOpen(true)}
                className="bg-gray-50 shadow-md rounded-xl max-w-72 relative cursor-pointer overflow-hidden"
            >
                <audio ref={audioRef} src="/sounds/PushRank.mp3" preload="auto" />
                <img
                    src={`/storage/${product.image}`}
                    alt={product.name}
                    className="size-72 border object-cover rounded"
                />
                <div className="flex h-40">
                    <div className="w-full px-6 py-8">
                        <h1 className="font-bold text-xl">{product.name}</h1>
                        <p className="text-lg font-normal text-gray-600">
                            {formatRupiah(product.price)}
                        </p>
                    </div>
                </div>

                <div className="absolute bottom-0 right-0 bg-teal-400 p-4 rounded-tl-3xl">
                    <FaShoppingCart size={22} className="text-white" />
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

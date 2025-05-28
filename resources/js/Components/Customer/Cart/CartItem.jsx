import React, { useRef } from "react";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import toast from 'react-hot-toast';

const globalAudio = new Audio('/sounds/PushRank.mp3');
globalAudio.preload = 'auto';
export default function CartItem({ product, quantity, increaseQty, decreaseQty, deleteFromCart }) {
    const audioRef = useRef(null);

    const handleDelete = () => {
        toast.success('Item berhasil dihapus!');

        try {
            globalAudio.currentTime = 0;
            globalAudio.play().catch(console.error);
        } catch (error) {
            console.log('Audio play error:', error);
        }

        deleteFromCart(product.id);
    };

    return (
        <div className="flex items-center justify-between my-10">
            <audio ref={audioRef} src="/sounds/PushRank.mp3" preload="auto" />
            <div className="flex items-center gap-8 me-8">
                <button
                    onClick={handleDelete}
                    className="bg-red-500 hover:bg-red-600 text-white rounded-lg p-3"
                >
                    <FaTrash size={16} />
                </button>
                <img
                    src={`/storage/${product.image}`}
                    alt={product.name}
                    className="w-40 h-40 object-cover"
                />
                <h1 className="font-bold text-xl">{product.name}</h1>
            </div>
            <div className="flex items-center gap-x-8">
                <div className="flex items-center justify-center">
                    <button
                        onClick={() => decreaseQty(product)}
                        className="border border-black px-4 py-4 rounded-s"
                    >
                        <FaMinus size={12} />
                    </button>
                    <span className="border-t border-b border-black px-6 py-2 text-lg">
                        {quantity}
                    </span>
                    <button
                        onClick={() => increaseQty(product)}
                        className="border border-black px-4 py-4 rounded-e"
                    >
                        <FaPlus size={12} />
                    </button>
                </div>
                <div>
                    <h1 className="text-xl font-bold">
                        Rp {(product.price * quantity).toLocaleString()}
                    </h1>
                </div>
            </div>
        </div>
    );
};

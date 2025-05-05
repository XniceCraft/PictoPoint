import React from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import toast from 'react-hot-toast';

const DetailCard = ({ id, name, price, quantity, image, onIncrease, onDecrease, onDelete }) => {
    const handleDelete = () => {
        toast.success('Item berhasil dihapus!');
        onDelete(id);
    };

    return (
        <div className="flex items-center justify-between my-10">
            <div className="flex items-center gap-8 me-8">
                <button
                    onClick={() => onDelete(id)}
                    className="font-medium bg-white border border-gray-500 hover:bg-gray-400 hover:text-white rounded-md py-3 px-8 h-full flex items-center"
                >
                    Hapus
                </button>
                <img
                    src={`/storage/${image}`}
                    alt={name}
                    className="w-40 h-40 object-cover"
                />
                <h1 className="font-bold text-xl">{name}</h1>
            </div>
            <div className="flex items-center gap-x-8">
                <div className="flex items-center justify-center">
                    <button
                        onClick={() => onDecrease(id)}
                        className="border border-black px-4 py-4 rounded-s"
                    >
                        <FaMinus size={12} />
                    </button>
                    <span className="border-t border-b border-black px-6 py-2 text-lg">
                        {quantity}
                    </span>
                    <button
                        onClick={() => onIncrease(id)}
                        className="border border-black px-4 py-4 rounded-e"
                    >
                        <FaPlus size={12} />
                    </button>
                </div>
                <div>
                    <h1 className="text-xl font-bold">
                        Rp {(price * quantity).toLocaleString()}
                    </h1>
                </div>
            </div>
        </div>
    );
};

export default DetailCard;

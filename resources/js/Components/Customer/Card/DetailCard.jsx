import React from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import { FaCheckCircle } from 'react-icons/fa';
import toast from 'react-hot-toast';

const DetailCard = ({ name, price, quantity }) => {
    const handleDelete = () => {
        toast.success('Item berhasil dihapus!');
      };

    return (
        <div className="flex items-center gap-x-40 my-10">
            <div className="flex items-center gap-8 me-8">
                <button
                    onClick={handleDelete}
                    className="font-medium bg-white border border-gray-500 hover:bg-gray-400 rounded-md py-3 px-8 h-full flex items-center"
                >
                    hapus
                </button>
                <img
                    src="/images/wonton.png"
                    alt=""
                    className="w-40 h-40 object-cover"
                />
                <h1 className="font-bold text-xl">
                    Dimsum Pedas Special
                </h1>
            </div>
            <div className="flex items-center gap-x-8">
                <div className="flex items-center justify-center">
                    <button className="border border-black px-4 py-4 rounded-s"><FaMinus size={12}/></button>
                    <span className="border-t border-b border-black px-6 py-2 text-lg">1</span>
                    <button className="border border-black px-4 py-4 rounded-e"><FaPlus size={12}/></button>
                </div>
                <div>
                    <h1 className="text-xl font-bold">Rp.35.000</h1>
                </div>
            </div>
        </div>
    );
};

export default DetailCard;

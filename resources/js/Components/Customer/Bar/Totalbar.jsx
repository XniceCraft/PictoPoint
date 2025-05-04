import React, { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { route } from "ziggy-js";
import DetailCard from "../Card/DetailCard";
import DetailTotalbar from "./DetailTotalbar";

const TotalBar = ({ totalPrice, cartItems }) => {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    return (
        <>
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
                        <div>
                            <button
                                onClick={() => setIsDrawerOpen(true)}
                                className="text-xl py-4 font-semibold rounded-md px-14 bg-teal-400 text-white hover:bg-teal-500"
                            >
                                Lihat Pesanan Saya
                            </button>
                        </div>
                    </div>
                    <div className="text-xl py-4 font-semibold rounded-md px-14 bg-gray-100 border border-gray-500 text-gray-500 text-center hover:bg-gray-400 hover:text-black">
                        <button>Mulai dari awal</button>
                    </div>
                </div>
            </div>

            {/* Drawer */}
            {isDrawerOpen && (
                <div className="fixed bottom-0 left-0 w-full h-[60%] bg-white shadow-lg border-t border-gray-300 z-[60] overflow-y-auto transition-all duration-300">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4 pb-4">
                            <h2 className="text-2xl font-bold">Pesanan Anda</h2>
                            <button
                                className="text-xl font-semibold text-red-500"
                                onClick={() => setIsDrawerOpen(false)}
                            >
                                Tutup
                            </button>
                        </div>
                        {cartItems.length === 0 ? (
                            <p className="text-gray-500">Belum ada pesanan.</p>
                        ) : (
                            <ul className="divide-y">
                                {cartItems.length === 0 ? (
                                    <p className="text-gray-500">
                                        Belum ada pesanan.
                                    </p>
                                ) : (
                                    <div className="space-y-4">
                                        {cartItems.map((item) => (
                                            <DetailCard
                                                key={item.id}
                                                name={item.name}
                                                price={item.price}
                                                quantity={item.quantity}
                                            />
                                        ))}
                                    </div>
                                )}
                            </ul>
                        )}
                    </div>
                    <DetailTotalbar totalPrice={totalPrice} />
                </div>
            )}
        </>
    );
};

export default TotalBar;

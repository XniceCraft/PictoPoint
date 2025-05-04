import React from "react";
import { route } from "ziggy-js";

const DetailTotalbar = ({ totalPrice }) => {
    return (
        <div className="fixed bottom-0 left-0 w-full flex justify-end shadow-md px-14 py-10 border-t border-black">
            <div className="w-fit flex items-center gap-20">
                <div>
                    <div className="flex items-center justify-end gap-x-40">
                        <div>
                            <h1>Sub total</h1>
                            <h1 className="text-2xl font-bold">Total</h1>
                        </div>
                        <div>
                            <h1>Rp {totalPrice.toLocaleString()}</h1>
                            <h1 className="text-2xl font-bold">Rp70.000</h1>
                        </div>
                    </div>
                    <div className="flex gap-x-3 mt-16">
                        <a href={route("customer.index")}>
                            <button className="text-lg py-4 font-semibold rounded-md px-8 border border-gray-500 hover:bg-gray-300">
                                Tambah Pesanan
                            </button>
                        </a>
                        <a href={route("customer.payment")}>
                            <button className="text-lg py-4 font-semibold rounded-md px-20 bg-teal-400 hover:bg-teal-500 text-white">
                                Selesaikan Pesanan
                            </button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailTotalbar;

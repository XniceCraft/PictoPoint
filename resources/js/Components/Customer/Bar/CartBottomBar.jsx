import React from "react";
import { route } from "ziggy-js";

const DetailTotalbar = ({ totalPrice }) => {
    return (
        <div className="fixed bottom-0 left-0 w-full bg-gray-50 shadow-md px-10 py-10 border-t border-gray-300 z-50">
            <div className="flex justify-between items-start w-full">
                <div className="w-1/3">
                    <label htmlFor="nama" className="block text-xl text-gray-800 font-medium mb-2">
                        Masukkan Nama:
                    </label>
                    <input
                        id="nama"
                        type="text"
                        className="px-3 py-2 text-xl border border-gray-200 focus:outline-none focus:outline-teal-500 bg-white shadow-sm w-full rounded-lg"
                    />
                </div>

                <div className="w-2/3 flex flex-col items-end justify-between h-full">
                    <div className="flex justify-end gap-x-10 mb-6">
                        <div>
                            <h1>Sub total</h1>
                            <h1 className="text-2xl font-bold">Total</h1>
                        </div>
                        <div>
                            <h1>Rp {totalPrice.toLocaleString()}</h1>
                            <h1 className="text-2xl font-bold">Rp {totalPrice.toLocaleString()}</h1>
                        </div>
                    </div>
                    <div className="flex gap-x-3">
                        {/* <a href={route("customer.index")}>
                            <button className="text-lg py-4 font-semibold rounded-md px-8 border border-gray-500 hover:bg-gray-300">
                                Tambah Pesanan
                            </button>
                        </a> */}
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

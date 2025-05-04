import React from "react";
import { BiQrScan } from "react-icons/bi";
import { MdPointOfSale } from "react-icons/md";
import { route } from "ziggy-js";


const Payment = () => {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="flex items-center justify-center">
                <div>
                    <div className="text-center">
                        <h1 className="text-5xl font-bold">Di mana Anda</h1>
                        <h1 className="text-5xl font-bold">ingin membayar</h1>
                    </div>
                    <div className="flex items-center justify-center gap-8 mt-8">
                        <div className="h-96 w-64 rounded-sm shadow-md border border-gray-600 text-center flex items-center justify-center bg-white text-gray-700 hover:bg-teal-500 hover:text-white py-8 px-4">
                            <div className="">
                                <div className="justify-items-center mb-12">
                                    <BiQrScan size={100} />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold">
                                        Bayar menggunakan
                                    </h1>
                                    <h1 className="text-3xl font-bold">QRIS</h1>
                                </div>
                            </div>
                        </div>
                        <div className="h-96 w-64 rounded-sm shadow-md border border-gray-600 text-center flex items-center justify-center bg-white text-gray-700 hover:bg-teal-500 hover:text-white py-8 px-4">
                            <div className="">
                                <div className="justify-items-center mb-12">
                                    <MdPointOfSale size={100} />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold">
                                        Bayar di
                                    </h1>
                                    <h1 className="text-3xl font-bold">
                                        Kasir
                                    </h1>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center bg-white mt-8">
                        <a href={route('customer.detail')} className="w-full py-4 shadow-md bg-white border border-gray-600 text-gray-700 hover:bg-gray-300 text-center">
                            <button className="font-bold text-xl">
                                Kembali
                            </button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;

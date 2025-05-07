import React, { useState } from "react";
import Modal from "react-modal";
import { BiQrScan } from "react-icons/bi";
import { MdPointOfSale } from "react-icons/md";
import { route } from "ziggy-js";

// Set root modal element
Modal.setAppElement("#app");

const Payment = () => {
    const [isQrisModalOpen, setIsQrisModalOpen] = useState(false);

    // Ganti totalHarga sesuai nilai dinamis kalau ada
    const totalHarga = 75000;

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="flex items-center justify-center">
                <div>
                    <div className="text-center">
                        <h1 className="text-5xl font-bold">Di mana Anda</h1>
                        <h1 className="text-5xl font-bold">ingin membayar</h1>
                    </div>
                    <div className="flex items-center justify-center gap-8 mt-8">
                        {/* Kartu QRIS */}
                        <div
                            onClick={() => setIsQrisModalOpen(true)}
                            className="h-96 w-64 rounded-sm shadow-md border border-gray-600 text-center flex items-center justify-center bg-white text-gray-700 hover:bg-teal-500 hover:text-white py-8 px-4 cursor-pointer"
                        >
                            <div>
                                <div className="justify-items-center mb-12">
                                    <BiQrScan size={100} />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold">Bayar menggunakan</h1>
                                    <h1 className="text-3xl font-bold">QRIS</h1>
                                </div>
                            </div>
                        </div>

                        {/* Kartu Kasir */}
                        <div className="h-96 w-64 rounded-sm shadow-md border border-gray-600 text-center flex items-center justify-center bg-white text-gray-700 hover:bg-teal-500 hover:text-white py-8 px-4">
                            <div>
                                <div className="justify-items-center mb-12">
                                    <MdPointOfSale size={100} />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold">Bayar di</h1>
                                    <h1 className="text-3xl font-bold">Kasir</h1>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tombol Kembali */}
                    <div className="flex items-center justify-center bg-white mt-8">
                        <a
                            href={route("customer.index")}
                            className="w-full py-4 shadow-md bg-white border border-gray-600 text-gray-700 hover:bg-gray-300 text-center"
                        >
                            <button className="font-bold text-xl">Kembali</button>
                        </a>
                    </div>
                </div>
            </div>

            {/* Modal QRIS */}
            <Modal
                isOpen={isQrisModalOpen}
                onRequestClose={() => setIsQrisModalOpen(false)}
                contentLabel="Pembayaran QRIS"
                className="bg-white rounded-lg w-full max-w-md mx-auto p-6 outline-none shadow-xl"
                overlayClassName="fixed inset-0 bg-black/60 flex justify-center items-center z-50"
            >
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Scan QRIS untuk Pembayaran</h2>
                    <img
                        src="/images/qr-code.png" // Ganti dengan path gambar QRIS-mu
                        alt="QRIS Code"
                        className="w-60 h-60 mx-auto mb-4"
                    />
                    <p className="text-sm text-red-600 font-semibold">
                        *Harap bayar sesuai dengan total pemesanan Anda: <br />
                        Rp {totalHarga.toLocaleString()}
                    </p>
                    <button
                        onClick={() => setIsQrisModalOpen(false)}
                        className="mt-6 bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded"
                    >
                        Tutup
                    </button>
                </div>
            </Modal>
        </div>
    );
};

export default Payment;

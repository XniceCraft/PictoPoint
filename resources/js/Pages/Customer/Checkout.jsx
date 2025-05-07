import React from "react";
import dayjs from "dayjs";

const Checkout = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 print:bg-white">
            <div className="p-8 max-w-md w-full bg-white text-black font-mono rounded shadow print:shadow-none print:bg-white">
                <h1 className="text-2xl font-bold text-center mb-4">
                    Pictografest 7
                </h1>

                <div className="text-sm mb-2">
                    <p>
                        Nama Pelanggan:{" "}
                        <span className="font-semibold">Tayo</span>
                    </p>
                    <p>Tanggal: {dayjs().format("DD/MM/YYYY HH:mm")}</p>
                    <p>No Pemesanan: #PIU2IDSADS</p>
                </div>

                <div className="border-t border-b py-2 my-4">
                    <div>
                        <h2 className="font-bold mb-2">Makanan:</h2>
                        <div className="flex justify-between text-sm mb-1">
                            <span>Thai dishes Ujang Kedu x2</span>
                            <span>Rp 100.000</span>
                        </div>
                        <div className="flex justify-between text-sm mb-1">
                            <span>Thai dishes Ujang Kedu x2</span>
                            <span>Rp 100.000</span>
                        </div>
                    </div>
                    <div>
                        <h2 className="font-bold mb-2">Minuman:</h2>
                        <div className="flex justify-between text-sm mb-1">
                            <span>Lemon with Ice Cube x2</span>
                            <span>Rp 20.000</span>
                        </div>
                    </div>
                    <div>
                        <h2 className="font-bold mb-2">Snack:</h2>
                        <div className="flex justify-between text-sm mb-1">
                            <span>Risol Mayo x2</span>
                            <span>Rp 30.000</span>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between text-lg font-bold mb-6">
                    <span>Total</span>
                    <span>Rp 200.000</span>
                </div>

                <div className="text-center print:hidden">
                    <button
                        onClick={() => window.print()}
                        className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded"
                    >
                        Cetak Nota
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;

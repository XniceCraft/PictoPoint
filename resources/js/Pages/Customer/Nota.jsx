import React, { useEffect } from "react";
import { Head } from "@inertiajs/react";
import dayjs from "dayjs";

const Nota = ({ order }) => {
    if (!order) {
        return <div>Loading...</div>;  // Menampilkan loading jika data order belum ada
    }
    useEffect(() => {
        setTimeout(() => {
            window.print();
        }, 500);
    }, []);
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 print:bg-white">
            <div className="p-8 max-w-md w-full bg-white text-black font-mono rounded shadow print:shadow-none print:bg-white">
                <h1 className="text-2xl font-bold text-center mb-4">
                    Pictografest 7
                </h1>

                <div className="text-sm mb-2">
                    <p>Tanggal: {dayjs().format("DD/MM/YYYY HH:mm")}</p>
                    <p>No Pemesanan: #{order?.order_id}</p>
                </div>

                <div className="border-t border-b py-2 my-4 space-y-3">
                    <h2 className="font-bold mb-2">Pesanan:</h2>
                    {order?.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                            <span>
                                {item.name} x{item.quantity}
                            </span>
                            <span>
                                Rp{" "}
                                {(item.price * item.quantity).toLocaleString()}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="flex justify-between text-lg font-bold mb-6">
                    <span>Total</span>
                    <span>Rp {order?.total_price.toLocaleString()}</span>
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

export default Nota;

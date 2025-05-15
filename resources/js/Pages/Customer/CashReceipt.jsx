import React, { useEffect } from "react";
import { Head } from "@inertiajs/react";
import dayjs from "dayjs";

const CashReceipt = ({ order }) => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 print:bg-white">
            <div className="p-8 max-w-md w-full bg-white text-black font-mono rounded shadow print:shadow-none print:bg-white">
                <h1 className="text-3xl font-bold text-center mb-4">
                    Pictografest 7
                </h1>
                <div className="text-sm mb-2 text-end">
                    <p>Tanggal: {dayjs().format("DD/MM/YYYY HH:mm")}</p>
                </div>
                <p className="text-2xl text-center">
                    Silahkan bawa struk ini ke kasir
                </p>
                <div className="text-2xl font-bold text-center mt-2">
                    <p>{order?.id}</p>
                </div>
            </div>
        </div>
    )
}

export default CashReceipt

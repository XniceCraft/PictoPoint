import { Loader2, RotateCcw } from "lucide-react";
import { Button } from "@/Components/ui/button";

export default function QRISModalContent({ qrisData, payEwallet }) {
    if (qrisData.state === "loading")
        return (
            <Loader2
                className='my-28 h-16 w-16 text-primary/60 mx-auto animate-spin'
            />);

    if (qrisData.state === "error")
        return (
            <>
                <div className="w-full h-24 py-6 flex justify-center items-center">
                    <Button variant="outline" className="rounded-full" onClick={payEwallet}><RotateCcw className="size-36" /></Button>
                </div>
                <p className="text-sm text-red-600 font-semibold mt-4">
                    *Jika tetap gagal silakan bayar via kasir
                </p>
            </>
        );

    if (qrisData.state === "expired")
        return (
            <>
                <p className="text-sm text-red-600 font-semibold mt-4">
                    Waktu pembayaran habis
                </p>
            </>
        );

    return (
        <>
            <img
                src={qrisData.qr_url}
                alt="QRIS Code"
                className="size-80 mx-auto"
            />
            <p className="text-sm text-red-600 font-semibold mt-4">
                {`Waktu tersisa: ${qrisData.expiry_time_str}`}
            </p>
            <p className="text-sm text-red-600 font-semibold mt-4">
                *Harap jangan tinggalkan layar sebelum membayar
            </p>
            <p className="text-sm text-gray-800 font-medium mt-2">
                *Menu akan tertutup otomatis jika pembayaran sukses
            </p>
        </>
    );
}
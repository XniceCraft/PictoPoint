import { CreditCard, QrCode } from "lucide-react"
import { Button } from "@/Components/ui/button";
import { Separator } from "@/Components/ui/separator";
import { useState, useEffect } from "react";
import { Head, router, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import toast from "react-hot-toast";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import Modal from "react-modal";
import Swal from 'sweetalert2';
import axios from "axios";
import formatRupiah from "@/Utils/formatRupiah";
import useOrderSocket from "@/hooks/useOrderSocket";
import useTimer from "@/hooks/useTimer";
import useAudio from "@/Utils/useAudio";
import QRISModalContent from "@/Components/Customer/Checkout/QRISModalContent";

dayjs.extend(duration);
Modal.setAppElement("#app");

const Checkout = () => {
    const { order, errors } = usePage().props;
    const { play: playTouch } = useAudio('/assets/sfx/Touch.m4a');
    const [isQrisModalOpen, setIsQrisModalOpen] = useState(false);
    const [isCashModalOpen, setIsCashModalOpen] = useState(false);
    const [qrisData, setQrisData] = useState({
        state: null,
        qr_url: null,
        expiry_time: null,
        expiry_time_str: "-"
    });
    const [remainingTime, setRemainingTime] = useState("");
    const [expiredTime, setExpiredTime] = useState(order.expired_at);

    useOrderSocket(order.id, setIsQrisModalOpen, setExpiredTime);
    useTimer(
        qrisData.expiry_time,
        (value) => {
            setQrisData((data) => ({
                ...data,
                expiry_time_str: value
            }));
        },
        () => {
            setQrisData((data) => ({
                ...data,
                state: "expired"
            }));
        }
    )
    useTimer(
        expiredTime,
        setRemainingTime,
        () => {
            router.get(route('customer.index'));
        }
    )

    useEffect(() => {
        if (Object.keys(errors).length !== 0) {
            toast.error(Object.values(errors)[0]);
        }
    }, [errors]);

    const payCash = () => {
        playTouch();
        setIsCashModalOpen(true);
        setTimeout(() => {
            router.post(route('customer.order.pay_cash', order.order_code));
        }, 2000);
    }

    const cancelOrder = () => {
        playTouch();

        Swal.fire({
            title: 'Batalkan Pesanan?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#aaa',
            confirmButtonText: 'Ya, batalkan!',
            cancelButtonText: 'Tidak'
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('customer.order.cancel', order.order_code), {}, {
                    onSuccess: () => {
                        Swal.fire({
                            title: 'Dibatalkan!',
                            text: 'Pesanan berhasil dibatalkan.',
                            icon: 'success',
                            timer: 1500,
                            showConfirmButton: false,
                        });
                    }
                });
            }
        });
    };

    const cancelQRIS = () => {
        playTouch();
        setIsQrisModalOpen(false);
    };

    const payEwallet = async () => {
        playTouch();

        if (!isQrisModalOpen)
            setIsQrisModalOpen(true);

        try {
            setQrisData((data) => ({
                ...data,
                state: "loading",
            }));
            const resp = await axios.post(route('payment.qris', order.order_code));
            setQrisData((data) => ({
                ...data,
                qr_url: resp.data.qr_url,
                expiry_time: resp.data.expiry_time,
                state: "finished",
            }));
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.error || 'Gagal memproses pembayaran. Hubungi kasir segera');
            setQrisData((data) => ({
                ...data,
                state: "error",
            }));
        }
    };

    return (
        <>
            <Head>
                <title>Checkout - PictoPoint</title>
            </Head>
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="p-8 max-w-xl w-full bg-white rounded-2xl shadow-lg">
                    <img src="/assets/img/MASKOT Picto 7.png" className="size-36 mx-auto object-contain"></img>

                    <div className="text-sm text-gray-700 mb-4">
                        <p className="text-red-600 font-semibold">
                            Sisa Waktu Bayar: {remainingTime}
                        </p>
                        <p>Waktu Pemesanan: {dayjs(order.created_at).format("DD/MM/YYYY HH:mm")}</p>
                        <p>
                            No. Pesanan:
                            <span className="font-bold">
                                {` #${order?.id}`}
                            </span>
                        </p>
                    </div>
                    <Separator />
                    <div className="my-4">
                        <h2 className="text-lg font-medium text-gray-900 mb-1">
                            Detail Pesanan
                        </h2>
                        <ul className="space-y-2">
                            {order?.items.map((item, i) => (
                                <li
                                    key={i}
                                    className="flex justify-between text-sm"
                                >
                                    <div>
                                        {item.product.name} x{item.quantity}
                                    </div>
                                    <div className="text-right">
                                        {formatRupiah(item.product.price * item.quantity)}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <Separator />
                    <h2 className="text-lg font-medium text-gray-900 mt-4 mb-1">
                        Ringkasan
                    </h2>
                    <div className="text-sm space-y-1 mb-4">
                        <div className="flex justify-between text-gray-700">
                            <span>Subtotal</span>
                            <span>{formatRupiah(order.subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-gray-700">
                            <span>Biaya Penanganan</span>
                            <span>{formatRupiah(order.total - order.subtotal)}</span>
                        </div>
                        <Separator />
                        <div className="mt-2 flex justify-between text-base font-medium text-gray-900">
                            <span>Total</span>
                            <span>{formatRupiah(order.total)}</span>
                        </div>
                    </div>

                    {/* <div className="mb-4">
                        <h3 className="text-center text-gray-900 font-semibold mb-2">
                            Pilih Metode Pembayaran
                        </h3>
                        <div className="container-fluid p-0 overflow-hidden">
                            <div className="row">
                                <div className="col">
                                    <button
                                        onClick={payCash}
                                        className="h-auto w-full flex items-center gap-3 bg-gray-50 hover:bg-teal-600 text-gray-700 hover:text-white border rounded-lg transition-colors px-4 py-3"
                                    >
                                        <CreditCard className="text-xl" />
                                        <div>
                                            <h5 className="text-left font-medium">Tunai</h5>
                                            <p className="text-left text-xs font-light">Bayar di kasir</p>
                                        </div>
                                    </button>
                                </div>
                                <div className="col">
                                    <button
                                        onClick={payEwallet}
                                        className="h-auto w-full flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors px-4 py-3"
                                    >
                                        <QrCode className="text-xl" />
                                        <div>
                                            <h5 className="text-left font-medium">QRIS</h5>
                                            <p className="text-left text-xs font-light">Bayar dengan QRIS</p>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-700 font-medium mt-4">
                            *Membayar melalui QRIS terdapat biaya tambahan sebesar 0,7%
                        </p>
                    </div> */}
                    <button
                        onClick={payCash}
                        className="mb-4 w-full flex items-center justify-center text-sm gap-3 bg-gray-50 hover:bg-teal-600 text-gray-700 hover:text-white border rounded-lg font-medium transition-colors px-4 py-3"
                    >
                        <CreditCard className="text-xl" />
                        Bayar Tunai di kasir
                        </button>
                    <button
                        onClick={cancelOrder}
                        className="transition-colors px-4 py-3 bg-gray-50 hover:bg-red-600 hover:text-white rounded-lg border font-medium text-sm w-full"
                    >
                        Batalkan Pesanan
                    </button>
                    <p className="text-sm text-gray-700 font-medium mt-4">
                        *Silakan segera bayar dikasir ketika checkout!
                    </p>
                </div>

                {/* Modal QRIS */}
                <Modal
                    isOpen={isQrisModalOpen}
                    onRequestClose={() => { }}
                    contentLabel="Pembayaran QRIS"
                    className="bg-white rounded-xl w-auto mx-auto p-8 outline-none shadow-xl"
                    overlayClassName="fixed inset-0 bg-black/60 flex justify-center items-center z-50"
                >
                    <div className="text-center">
                        <h2 className="text-2xl mb-4">
                            Scan QRIS untuk membayar
                        </h2>
                        <QRISModalContent qrisData={qrisData} payEwallet={payEwallet} />
                        <Button variant="destructive" className="mt-5" onClick={cancelQRIS}>Batalkan Pembayaran</Button>
                    </div>
                </Modal>

                {/* Modal Tunai */}
                <Modal
                    isOpen={isCashModalOpen}
                    onRequestClose={() => { }}
                    contentLabel="Pembayaran Tunai"
                    className="bg-white rounded-lg w-full max-w-lg mx-auto p-12 outline-none shadow-xl"
                    overlayClassName="fixed inset-0 bg-black/60 flex justify-center items-center z-50"
                >
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-green-600 mb-8">
                            Terima kasih telah memesan!
                        </h2>
                        <p className="text-base text-gray-700 mb-6">
                            Silakan bawa struk ke kasir. Lalu bayar pesanan Anda.
                        </p>
                        <p className="text-base text-gray-700">
                            Halaman ini akan tertutup otomatis dalam 5 detik.
                        </p>
                    </div>
                </Modal>
            </div>
        </>
    );
};

export default Checkout;

import { BiQrScan } from "react-icons/bi";
import { MdPointOfSale } from "react-icons/md";
import { Skeleton } from "@/Components/ui/skeleton";
import { useState, useRef, useEffect } from "react";
import { Head, router, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import toast from "react-hot-toast";
import dayjs from "dayjs";
import Modal from "react-modal";
import Swal from 'sweetalert2';
import axios from "axios";

Modal.setAppElement("#app");

const Checkout = () => {
    const { order, errors } = usePage().props;
    if (Object.keys(errors).length !== 0)
        toast.error(Object.values(errors)[0]);

    const [isQrisModalOpen, setIsQrisModalOpen] = useState(false);
    const [isCashModalOpen, setIsCashModalOpen] = useState(false);
    const [qrisURL, setQrisURL] = useState(null);
    const hasSubscribed = useRef(false);

    const subtotal = order?.items?.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
    const tax = Math.round(subtotal * 0.1);
    const developerFee = 1000;
    const total = subtotal + tax + developerFee;

    const payCash = () => {
        setIsCashModalOpen(true);
        setTimeout(() => {
            router.post(route('customer.order.pay_cash', order.order_code));
        }, 2000);
    }

    const cancelOrder = () => {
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

    const payEwallet = async () => {
        setIsQrisModalOpen(true);

        if (qrisURL) return;

        try {
            const resp = await axios.post(route('payment.qris', order.order_code));
            setQrisURL(resp.data.qr_url);

            if (!hasSubscribed.current) {
                window.Echo.channel(`order.${order.id}`)
                    .listen('.order.paid', (e) => {
                        console.log("Order paid!", e);
                        Swal.fire({
                            icon: "success",
                            title: "Berhasil!",
                            text: "Berhasil dibayar",
                            timer: 2000,
                            showConfirmButton: false,
                        });
                        setIsQrisModalOpen(false);
                    });

                hasSubscribed.current = true;
            }
        } catch (err) {
            console.log(err);
            toast.error(err.response?.data?.error || 'Gagal memproses pembayaran.');
        }
    };

    useEffect(() => {
        return () => {
            if (order?.id) {
                window.Echo.leave(`order.${order.id}`);
            }
        };
    }, []);

    return (
        <>
            <Head>
                <title>Checkout - PictoPoint</title>
            </Head>
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                <Head title="Checkout" />
                <div className="p-8 max-w-xl w-full bg-white rounded-2xl shadow-lg">
                    <h1 className="text-3xl font-bold text-center text-teal-600 mb-6">
                        Pictografest 7
                    </h1>

                    <div className="text-sm text-gray-700 mb-4">
                        <p>Waktu: {dayjs().format("DD/MM/YYYY HH:mm")}</p>
                        <p>
                            No. Pesanan:
                            <span className="font-bold">
                                #{order?.order_id}
                            </span>
                        </p>
                    </div>

                    <div className="border-y py-4 mb-4">
                        <h2 className="text-lg font-semibold text-gray-800 mb-3">
                            Detail Pesanan
                        </h2>
                        <div className="space-y-2">
                            {order?.items.map((item, i) => (
                                <div
                                    key={i}
                                    className="flex justify-between text-sm"
                                >
                                    <div>
                                        <div className="font-medium">
                                            {item.name} x{item.quantity}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        Rp
                                        {(item.price * item.quantity).toLocaleString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="text-sm space-y-1 mb-6">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>Rp {Number(subtotal || 0).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Pajak (10%)</span>
                            <span>Rp {Number(tax || 0).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Biaya Developer</span>
                            <span>Rp {Number(developerFee || 0).toLocaleString()}</span>
                        </div>
                        <div className="border-t mt-2 pt-2 flex justify-between text-base font-bold text-gray-800">
                            <span>Total Bayar</span>
                            <span>Rp {Number(total || 0).toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="mb-4">
                        <h3 className="text-center text-gray-700 font-semibold mb-2">
                            Pilih Metode Pembayaran
                        </h3>
                        <div className="flex justify-center gap-6">
                            <button
                                onClick={payCash}
                                className="flex items-center gap-2 px-4 py-3 bg-teal-500 hover:bg-teal-600 text-white text-sm rounded-lg transition-colors"
                            >
                                <MdPointOfSale className="text-xl" />
                                <span>Bayar Tunai</span>
                            </button>
                            <button
                                onClick={payEwallet}
                                className="flex items-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors"
                            >
                                <BiQrScan className="text-xl" />
                                <span>E-Wallet</span>
                            </button>
                        </div>
                        <div className="flex items-center justify-center mt-4">
                            <button
                                onClick={cancelOrder}
                                className="transition-colors px-4 py-3 bg-gray-50 hover:bg-red-600 hover:text-white rounded-lg border font-medium text-sm"
                            >
                                Batalkan Pesanan
                            </button>
                        </div>
                    </div>
                </div>

                {/* Modal QRIS */}
                <Modal
                    isOpen={isQrisModalOpen}
                    onRequestClose={() => setIsQrisModalOpen(false)}
                    contentLabel="Pembayaran QRIS"
                    className="bg-white rounded-xl w-auto mx-auto p-8 outline-none shadow-xl"
                    overlayClassName="fixed inset-0 bg-black/60 flex justify-center items-center z-50"
                >
                    <div className="text-center">
                        <h2 className="text-2xl mb-4">
                            Scan QRIS untuk membayar
                        </h2>
                        {
                            qrisURL ?
                                (<img
                                    src={qrisURL}
                                    alt="QRIS Code"
                                    className="size-80 mx-auto"
                                />)
                                :
                                (<Skeleton className="w-full h-24 py-6" />)
                        }
                        <p className="text-sm text-red-600 font-semibold mt-4">
                            *Harap jangan tinggalkan layar sebelum membayar
                        </p>
                        <p className="text-sm text-gray-800 font-medium mt-2">
                            *Menu akan tertutup otomatis jika pembayaran sukses
                        </p>
                    </div>
                </Modal>

                {/* Modal Tunai */}
                <Modal
                    isOpen={isCashModalOpen}
                    onRequestClose={() => setIsCashModalOpen(false)}
                    contentLabel="Pembayaran Tunai"
                    className="bg-white rounded-lg w-full max-w-md mx-auto p-6 outline-none shadow-xl"
                    overlayClassName="fixed inset-0 bg-black/60 flex justify-center items-center z-50"
                >
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-green-600 mb-4">
                            Terima kasih telah order!
                        </h2>
                        <p className="text-sm text-gray-700 mb-4">
                            Silakan bawa struk ke kasir lalu bayar pesanan Anda. Halaman ini akan tertutup otomatis
                        </p>
                    </div>
                </Modal>
            </div>
        </>
    );
};

export default Checkout;

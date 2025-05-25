import { BiQrScan } from "react-icons/bi";
import { MdPointOfSale } from "react-icons/md";
import { Skeleton } from "@/Components/ui/skeleton";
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
import { Separator } from "@/Components/ui/separator";

dayjs.extend(duration);
Modal.setAppElement("#app");

const Checkout = () => {
    const { order, errors } = usePage().props;
    const [isQrisModalOpen, setIsQrisModalOpen] = useState(false);
    const [isCashModalOpen, setIsCashModalOpen] = useState(false);
    const [qrisData, setQrisData] = useState({
        qr_url: null,
        expiry_time: null,
        expiredTimeStr: ""
    });
    const [remainingTime, setRemainingTime] = useState("");
    const [expiredTime, setExpiredTime] = useState(order.expired_at);

    useEffect(() => {
        if (Object.keys(errors).length !== 0) {
            toast.error(Object.values(errors)[0]);
        }
    }, [errors]);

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

        try {
            const resp = await axios.post(route('payment.qris', order.order_code));
            setQrisData((data) => ({
                ...data,
                qr_url: resp.data.qr_url,
                expiry_time: resp.data.expiry_time,
            }));
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.error || 'Gagal memproses pembayaran. Hubungi kasir segera');
        }
    };

    useEffect(() => {
        window.Echo.channel(`order.${order.id}`)
            .listen('.order.transaction.event', (e) => {
                if (e.message === "paid") {
                    Swal.fire({
                        icon: "success",
                        title: "Berhasil!",
                        text: "Berhasil dibayar",
                        timer: 2000,
                        showConfirmButton: false,
                    });
                    setIsQrisModalOpen(false);
                    setTimeout(() => {
                        router.get(route('customer.index'));
                    }, 2000);
                }
                else if (e.message === "deny") {
                    toast.error('Transaksi kamu ditolak oleh penyedia layanan atau transaksi fraud.');
                }
                else if (e.message === "failure") {
                    toast.error('Terjadi kesalahan pembayaran. Segera melapor ke kasir!');
                }
            })
            .listen('.order.expired.update', (e) => {
                setExpiredTime(e.order.expired_at);
            });
        return () => {
            window.Echo.leave(`order.${order.id}`);
        };
    }, [qrisData.qr_url]);

    useEffect(() => {
        const interval = setInterval(() => {
            const now = dayjs();
            const expiration = dayjs(qrisData.expiry_time);
            const diff = expiration.diff(now);

            if (diff <= 0) {
                setQrisData((data) => ({
                    ...data,
                    expiredTimeStr: "Waktu habis"
                }));
                clearInterval(interval);
                return;
            }
            const dur = dayjs.duration(diff);
            const formatted = `${dur.minutes().toString().padStart(2, "0")}:${dur.seconds().toString().padStart(2, "0")}`;
            setQrisData((data) => ({
                ...data,
                expiredTimeStr: formatted
            }));
        }, 1000);

        return () => {
            clearInterval(interval);
        };
    }, [qrisData.expiry_time]);

    useEffect(() => {
        const interval = setInterval(() => {
            const now = dayjs();
            const expiration = dayjs(expiredTime);
            const diff = expiration.diff(now);

            if (diff <= 0) {
                setRemainingTime("Waktu habis");
                clearInterval(interval);
                return;
            }
            const dur = dayjs.duration(diff);
            const formatted = `${dur.minutes().toString().padStart(2, "0")}:${dur.seconds().toString().padStart(2, "0")}`;
            setRemainingTime(formatted);
        }, 1000);

        return () => clearInterval(interval);
    }, [expiredTime]);

    return (
        <>
            <Head>
                <title>Checkout - PictoPoint</title>
            </Head>
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="p-8 max-w-xl w-full bg-white rounded-2xl shadow-lg">
                    <img src="/assets/img/Picto 7.png" className="size-36 mx-auto object-contain"></img>

                    <div className="text-sm text-gray-700 mb-4">
                        <p className="text-red-600 font-semibold">
                            Sisa Waktu Bayar: {remainingTime}
                        </p>
                        <p>Waktu Pemasanan: {dayjs(order.created_at).format("DD/MM/YYYY HH:mm")}</p>
                        <p>
                            No. Pesanan:
                            <span className="font-bold">
                                {` #${order?.id}`}
                            </span>
                        </p>
                    </div>
                    <Separator />
                    <div className="my-4">
                        <h2 className="text-lg font-semibold text-gray-800 mb-3">
                            Detail Pesanan
                        </h2>
                        <ul className="space-y-2">
                            {order?.items.map((item, i) => (
                                <li
                                    key={i}
                                    className="flex justify-between text-sm"
                                >
                                    <div className="font-medium">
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
                    <div className="text-sm space-y-1 my-4">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>{formatRupiah(order.subtotal)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Biaya Penanganan</span>
                            <span>{formatRupiah(order.total - order.subtotal)}</span>
                        </div>
                        <Separator />
                        <div className="mt-2 flex justify-between text-base font-bold text-gray-800">
                            <span>Total Bayar</span>
                            <span>{formatRupiah(order.total)}</span>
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
                            qrisData.qr_url ?
                                <>
                                    <img
                                        src={qrisData.qr_url}
                                        alt="QRIS Code"
                                        className="size-80 mx-auto"
                                    />
                                    <p className="text-sm text-red-600 font-semibold mt-4">
                                        {`Waktu tersisa: ${qrisData.expiredTimeStr}`}
                                    </p>
                                </>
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

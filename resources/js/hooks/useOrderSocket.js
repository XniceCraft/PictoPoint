import { useEffect } from "react";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";
import toast from "react-hot-toast";
import Swal from 'sweetalert2';

export default function useOrderSocket(orderId, setIsQrisModalOpen, setExpiredTime) {
    useEffect(() => {
        window.Echo.channel(`order.${orderId}`)
            .listen('.order.transaction.event', (e) => {
                if (e.message === "paid") {
                    setTimeout(() => {
                        router.get(route('customer.index'));
                    }, 2000);
                    Swal.fire({
                        icon: "success",
                        title: "Berhasil!",
                        text: "Berhasil dibayar",
                        timer: 2000,
                        showConfirmButton: false,
                    });
                    setIsQrisModalOpen(false);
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
            window.Echo.leave(`order.${orderId}`);
        };
    }, [orderId]);
};
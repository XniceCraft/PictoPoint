import { Link } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function NextActionButton({ order, className = '' }) {
    const { order_status, order_code } = order;
    let button = null;

    switch (order_status) {
        case "waiting_payment":
            button = (
                <Link href={route('cashier.order.checkout', order_code)} as="button" className={className}>
                    Bayar
                </Link>
            );
            break;
        case "waiting_confirm":
            button = (
                <Link href={route('cashier.order.next_step', order_code)} method="POST" className={className}>
                    Tandai Disiapkan
                </Link>
            );
            break;
        case "preparing":
            button = (
                <Link href={route('cashier.order.next_step', order_code)} method="POST" className={className}>
                    Tandai Siap Diambil
                </Link>
            );
            break;
        case "ready":
            button = (
                <Link href={route('cashier.order.next_step', order_code)} method="POST" className={className}>
                    Tandai Selesai
                </Link>
            );
            break;
        default:
            button = null;
    }

    return button;
}
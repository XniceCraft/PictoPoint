import { Button } from "@/Components/ui/button";
import { router } from "@inertiajs/react";
import { Link } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function NextActionButton({ order, className = '' }) {
    const { order_status, order_code } = order;
    let button = null;

    const nextStep = () => {
        router.visit(route('cashier.order.next_step', order_code), {
            method: 'post',
            preserveScroll: true,
            preserveState: true,
        });
    }

    switch (order_status) {
        case "waiting_payment":
            button = (
                <Link href={route('cashier.order.checkout', order_code)} as="button" className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 ${className}`}>
                    Bayar
                </Link>
            );
            break;
        case "waiting_confirm":
            button = (
                <Button onClick={nextStep} variant="outline" className={className}>
                    Disiapkan
                </Button>
            );
            break;
        case "preparing":
            button = (
                <Button onClick={nextStep} variant="outline" className={className}>
                    Siap Diambil
                </Button>
            );
            break;
        case "ready":
            button = (
                <Button onClick={nextStep} variant="outline" className={className}>
                    Selesai
                </Button>
            );
            break;
        default:
            button = null;
    }

    return button;
}
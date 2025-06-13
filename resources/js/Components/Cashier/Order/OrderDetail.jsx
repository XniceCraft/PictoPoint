import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import NextActionButton from "./NextActionButton";
import OrderStatusBadge from "./OrderStatusBadge";
import formatRupiah from "@/Utils/formatRupiah";
import { Button } from "@/Components/ui/button";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function OrderDetail({ order = null, dialogOpen, setDialogOpen }) {
    if (!order)
        return null;

    const printReceipt = () => {
        router.post(route('cashier.print_receipt', {
            'order': order
        }));
    }

    return (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent aria-describedby={undefined}>
                <DialogHeader>
                    <DialogTitle>No. Pesanan: #{order.id}</DialogTitle>
                </DialogHeader>
                <section>
                    <div className="mb-5">
                        <h3 className="text-gray-700 uppercase text-xs font-semibold">Subtotal</h3>
                        <p className="text-black">{formatRupiah(order.subtotal)}</p>
                    </div>
                    <div className="mb-5">
                        <h3 className="text-gray-700 uppercase text-xs font-semibold">Total</h3>
                        <p className="text-black">{formatRupiah(order.total)}</p>
                    </div>
                    <div className="mb-5">
                        <h3 className="text-gray-700 uppercase text-xs font-semibold">Status Pesanan</h3>
                        <p className="text-black"><OrderStatusBadge status={order.order_status} /></p>
                    </div>
                    {order.completed_at && <div className="mb-5">
                        <h3 className="text-gray-700 uppercase text-xs font-semibold">Waktu Selesai</h3>
                        <p className="text-black">{order.completed_at}</p>
                    </div>
                    }
                    <div>
                        <h3 className="text-gray-700 uppercase text-xs font-semibold">Pesanan</h3>
                        <ul className="space-y-4">
                            {
                                order?.items?.map((item) => (
                                    <li className="flex justify-between" key={item.id}>
                                        <span>
                                            {item.product.name} x{item.quantity}
                                        </span>
                                        {formatRupiah(item.product.price)}
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    <div className="flex gap-3 items-center justify-end mt-4">
                        {['waiting_confirm', 'preparing', 'ready', 'completed'].includes(order.order_status) ? (
                            <Button variant="outline" onClick={printReceipt}>Cetak Struk</Button>
                        ) : <></>}
                        {['waiting_payment', 'waiting_confirm', 'preparing', 'ready'].includes(order.order_status) ? (
                            <NextActionButton order={order} className="text-gray-700 hover:text-gray-900" />
                        ) : <></>}
                    </div>
                </section>
            </DialogContent>
        </Dialog>
    );
}
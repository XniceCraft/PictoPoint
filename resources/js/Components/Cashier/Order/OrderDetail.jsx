import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import NextActionButton from "./NextActionButton";
import OrderStatusBadge from "./OrderStatusBadge";
import formatRupiah from "@/Utils/formatRupiah";

export default function OrderDetail({ order = null, dialogOpen, setDialogOpen }) {
    if (!order)
        return null;

    return (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent aria-describedby={undefined}>
                <DialogHeader>
                    <DialogTitle>No. Pesanan: #{order.id}</DialogTitle>
                </DialogHeader>
                <section>
                    <div className="mb-5">
                        <h3 className="text-gray-700 uppercase text-xs font-semibold">Total Harga</h3>
                        <p className="text-black">{formatRupiah(order.total_price)}</p>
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
                    {['waiting_payment', 'waiting_confirm', 'preparing', 'ready'].includes(order.order_status) ? (
                        <NextActionButton order={order} className="block ms-auto text-xs font-medium px-4 py-3 border rounded-lg mt-4 bg-teal-500 hover:bg-teal-600 text-white transition-colors" />
                    ) : <></>}
                </section>
            </DialogContent>
        </Dialog>
    );
}
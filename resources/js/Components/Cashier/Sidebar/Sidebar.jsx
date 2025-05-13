import { usePage } from "@inertiajs/react";
import { HiOutlineUserCircle, HiOutlineViewGrid, HiShoppingCart, HiOutlineLogout, HiOutlineCreditCard, HiOutlineInbox  } from "react-icons/hi";
import SidebarMenu from "./SidebarMenu";

export default function Sidebar({ current = "" }) {
    const { auth } = usePage().props;
    return (
        <aside
            id="default-sidebar"
            className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0"
            aria-label="Sidebar"
        >
            <div className="flex flex-col h-full p-4 overflow-y-auto bg-white border shadow-sm">
                <ul className="space-y-2 font-medium flex-1">
                    <li className="border-b">
                        <div className="flex flex-nowrap gap-3 items-center pt-2 pb-4">
                            <img className="size-8 rounded-full" src="/assets/img/Picto7.jpg"></img>
                            <h1>PictoPoint</h1>
                        </div>
                    </li>
                    <SidebarMenu label="Beranda" Icon={HiOutlineViewGrid} itemRoute="cashier.index" currentRoute={current} />
                    <SidebarMenu label="Order" Icon={HiShoppingCart} itemRoute="cashier.order.index" currentRoute={current} />
                    <SidebarMenu label="Produk" Icon={HiOutlineInbox} itemRoute="cashier.product" currentRoute={current} />
                    <SidebarMenu label="Transaksi" Icon={HiOutlineCreditCard} itemRoute="cashier.transaction" currentRoute={current} />
                    <SidebarMenu label="Keluar" Icon={HiOutlineLogout} itemRoute="cashier.logout" currentRoute={current} method="POST" className="w-full" />
                </ul>
                <div className="bg-white rounded-lg border p-4 flex items-center">
                    <HiOutlineUserCircle className="size-8" />
                    <div className="ms-3">
                        <p className="font-medium">{auth.user.name}</p>
                        <p className="text-ray-700 text-xs">{auth.user.username}</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
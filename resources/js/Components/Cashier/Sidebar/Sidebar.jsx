import { HiOutlineViewGrid, HiShoppingCart, HiOutlineLogout } from "react-icons/hi";
import SidebarMenu from "./SidebarMenu";

export default function Sidebar({current = ""}) {
    return (
        <aside
            id="default-sidebar"
            className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0"
            aria-label="Sidebar"
        >
            <div className="h-full p-4 overflow-y-auto bg-white border shadow-sm">
                <ul className="space-y-2 font-medium">
                    <li className="border-b">
                        <div className="flex flex-nowrap gap-3 items-center pt-2 pb-4">
                            <img className="size-8 rounded-full" src="/assets/img/Picto7.jpg"></img>
                            <h1>PictoPoint</h1>
                        </div>
                    </li>
                    <SidebarMenu label="Beranda" Icon={HiOutlineViewGrid} itemRoute="cashier.index" currentRoute={current} />
                    <SidebarMenu label="Order" Icon={HiShoppingCart} itemRoute="cashier.order" currentRoute={current} />
                    <SidebarMenu label="Keluar" Icon={HiOutlineLogout} itemRoute="cashier.logout" currentRoute={current} method="POST" className="w-full" />
                </ul>
            </div>
        </aside>
    );
}
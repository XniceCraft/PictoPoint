import { Package, Home, Inbox, ReceiptText, ChevronUp, User2, Coffee } from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarFooter,
    SidebarHeader
} from "@/components/ui/sidebar";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem
} from "@/Components/ui/dropdown-menu";
import { Link, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";

const items = [
    {
        title: "Beranda",
        route: 'cashier.index',
        icon: Home,
    },
    {
        title: "Order",
        route: 'cashier.order.index',
        icon: Inbox,
    },
    {
        title: "Produk",
        route: 'cashier.product',
        icon: Package,
    },
    {
        title: "Transaksi",
        route: 'cashier.transaction',
        icon: ReceiptText,
    },
        {
        title: "Penjualan Produk",
        route: 'cashier.product_sales',
        icon: Coffee,
    },
]

export default function AppSidebar({ currentRoute = "" }) {
    const { auth } = usePage().props;
    return (
        <Sidebar className="p-4 bg-white border shadow-sm font-medium text-gray-900">
            <SidebarHeader className="flex-row gap-3 items-center border-b pb-4">
                <img className="size-8 rounded-full object-contain" src="/assets/img/Icon Picto.png"></img>
                <h1>PictoPoint</h1>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link href={route(item.route)} className={`h-auto ${item.route === currentRoute ? 'bg-teal-500 hover:bg-teal-600 text-white hover:text-white active:text-white' : 'hover:bg-teal-600 active:bg-teal-600 text-gray-900 active:text-white hover:text-white'} px-4 py-3 group/link`}>
                                            <item.icon className={`transition-colors size-5 ${item.route === currentRoute ? 'text-white' : 'text-gray-400 group-hover/link:text-white'}`} />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="border-t">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton>
                                    <User2 /> {auth.user.name}
                                    <ChevronUp className="ml-auto" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                side="top"
                                className="w-[--radix-popper-anchor-width]"
                            >
                                <DropdownMenuItem asChild>
                                    <Link href={route('cashier.logout')} method="POST" className="w-full cursor-pointer" as="button">Keluar</Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
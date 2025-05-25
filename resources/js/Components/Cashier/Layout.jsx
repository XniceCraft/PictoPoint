import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { usePage } from "@inertiajs/react";
import AppSidebar from "@/Components/Cashier/Sidebar/AppSidebar";
 
export default function Layout({ children, currentRoute = "" }) {
  return (
    <SidebarProvider>
      <AppSidebar currentRoute={currentRoute} />
      <main className="w-full p-4">
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}
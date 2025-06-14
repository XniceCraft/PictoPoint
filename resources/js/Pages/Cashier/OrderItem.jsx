import { usePage, Head } from "@inertiajs/react";
import OrderItemTable from '@/Components/Cashier/OrderItem/OrderItemTable';
import ErrorToast from "@/Components/ErrorToast";
import Layout from "@/Components/Cashier/Layout";

export default function OrderItem() {
    const { items } = usePage().props;

    return (
    <Layout currentRoute="cashier.order_item">
        <Head>
            <title>Penjualan Item - Kasir</title>
        </Head>

        <OrderItemTable data={items}/>

        <ErrorToast />
    </Layout>
    );
}
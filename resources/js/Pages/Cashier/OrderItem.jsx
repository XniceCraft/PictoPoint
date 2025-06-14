import { usePage, Head } from "@inertiajs/react";
import OrderItemTable from '@/Components/Cashier/OrderItem/OrderItemTable';
import ErrorToast from "@/Components/ErrorToast";
import Layout from "@/Components/Cashier/Layout";

export default function OrderItem() {
    const { items, filter_date } = usePage().props;

    return (
    <Layout currentRoute="cashier.order_item">
        <Head>
            <title>Penjualan Item - Kasir</title>
        </Head>

        <OrderItemTable data={items} filter_date={filter_date}/>

        <ErrorToast />
    </Layout>
    );
}
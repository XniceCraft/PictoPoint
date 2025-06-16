import { usePage, Head } from "@inertiajs/react";
import ProductSalesTable from '@/Components/Cashier/ProductSales/ProductSalesTable';
import ErrorToast from "@/Components/ErrorToast";
import Layout from "@/Components/Cashier/Layout";

export default function ProductSales() {
    const { items, totalRevenueSum, startDate, endDate } = usePage().props;

    return (
    <Layout currentRoute="cashier.product_sales">
        <Head>
            <title>Penjualan Item - Kasir</title>
        </Head>

        <ProductSalesTable data={items} totalRevenueSum={totalRevenueSum} startDate={startDate} endDate={endDate}/>

        <ErrorToast />
    </Layout>
    );
}
import Layout from "@/Components/Cashier/Layout";
import ProductTable from "@/Components/Cashier/Product/ProductTable"
import { usePage, Head } from "@inertiajs/react"

export default function Product() {
    const { products } = usePage().props;
    return (
        <Layout currentRoute="cashier.product">
            <Head>
                <title>Beranda - Kasir</title>
            </Head>

            <ProductTable data={products} />
        </Layout>
    )
}
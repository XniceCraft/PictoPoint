import ProductTable from "@/Components/Cashier/Product/ProductTable"
import Sidebar from "@/Components/Cashier/Sidebar/Sidebar"
import { usePage, Head } from "@inertiajs/react"

export default function Product() {
    const { products } = usePage().props;
    return (
        <>
            <Head>
                <title>Beranda - Kasir</title>
            </Head>

            <Sidebar current="cashier.product" />

            <div className="p-4 sm:ml-64">
                <ProductTable data={products} />
            </div>
        </>
    )
}
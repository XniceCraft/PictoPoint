import { usePage, Head } from "@inertiajs/react";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import Layout from "@/Components/Cashier/Layout";
import ProductUpdate from "@/Components/Cashier/Product/ProductUpdate";
import ProductTable from "@/Components/Cashier/Product/ProductTable";
import ErrorToast from "@/Components/ErrorToast";


export default function Product() {
    const { products, success } = usePage().props;
    const [dialogOpen, setDialogOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState({});

    const refresh = () => {
        router.reload({
            only: ['products'],
            preserveScroll: true
        });
    }

    useEffect(() => {
        if (success)
            Swal.fire({
                title: "Berhasil",
                text: success,
                icon: "success",
                timer: 3000
            });
    }, [success]);

    useEffect(() => {
        window.Echo.channel("product")
            .listen('.data.update', (e) => {
                refresh();
            });

        return () => {
            window.Echo.leave("product");
        };
    }, []);

    return (
        <Layout currentRoute="cashier.product">
            <Head>
                <title>Beranda - Kasir</title>
            </Head>

            <ProductTable data={products} setCurrentProduct={setCurrentProduct} setDialogOpen={setDialogOpen} />
            <ProductUpdate product={currentProduct} dialogOpen={dialogOpen} setDialogOpen={setDialogOpen} />

            <ErrorToast />
        </Layout>
    )
}
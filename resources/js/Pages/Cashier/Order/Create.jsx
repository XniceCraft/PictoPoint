import Layout from '@/Components/Cashier/Layout';
import OrderContentWrapper from '@/Components/Cashier/Order/OrderContentWrapper';
import { usePage, Head } from '@inertiajs/react'

export default function Create() {
    const { products } = usePage().props;

    return (
        <Layout currentRoute="cashier.order.index">
            <Head>
                <title>Buat Order - Kasir</title>
            </Head>

            <OrderContentWrapper products={products} initialCart={{}} />
        </Layout>
    );
}

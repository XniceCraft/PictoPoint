import Layout from '@/Components/Cashier/Layout';
import OrderContentWrapper from '@/Components/Cashier/Order/OrderContentWrapper';
import { usePage, Head } from '@inertiajs/react'
import { useMemo } from 'react';


export default function Edit() {
    const { products, order } = usePage().props;
    const cart = useMemo(() => order.items.reduce((acc, item) => {
        acc[item.product_id] = {
            id: item.product_id,
            quantity: item.quantity
        };
        return acc;
    }, {}), [order]);

    return (
        <Layout currentRoute="cashier.order.index">
            <Head>
                <title>Edit Order - Kasir</title>
            </Head>

            <OrderContentWrapper products={products} initialCart={cart} action='edit' order={order} />
        </Layout>
    );
}

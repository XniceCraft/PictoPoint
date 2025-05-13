import OrderContentWrapper from '@/Components/Cashier/Order/OrderContentWrapper';
import Sidebar from '@/Components/Cashier/Sidebar/Sidebar';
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
        <>
            <Head>
                <title>Edit Order - Kasir</title>
            </Head>

            <Sidebar current="cashier.order.index" />

            <div className="sm:ml-64 sm:mr-4 p-4">
                <OrderContentWrapper products={products} initialCart={cart} action='edit' order={order} />
            </div>
        </>
    );
}

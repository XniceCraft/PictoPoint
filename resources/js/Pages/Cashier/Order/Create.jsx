import OrderContentWrapper from '@/Components/Cashier/Order/OrderContentWrapper';
import Sidebar from '@/Components/Cashier/Sidebar/Sidebar';
import { usePage, Head } from '@inertiajs/react'


export default function Create() {
    const { products } = usePage().props;

    return (
        <>
            <Head>
                <title>Buat Order - Kasir</title>
            </Head>

            <Sidebar current="cashier.order.index" />

            <div className="sm:ml-64 sm:mr-4 p-4">
                <OrderContentWrapper products={products} initialCart={{ }}/>
            </div>
        </>
    );
}

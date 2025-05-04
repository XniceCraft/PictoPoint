import { usePage, Head } from '@inertiajs/react';
import Sidebar from '../../../Components/Cashier/Sidebar/Sidebar';

export default function Transaction() {
    const { products } = usePage().props;

    return (
        <>
            <Head>
                <title>Buat Order - Kasir</title>
            </Head>

            <Sidebar current="cashier.order.index" />

            <div className="p-4 sm:ml-64">
                
            </div>
        </>
    );
}
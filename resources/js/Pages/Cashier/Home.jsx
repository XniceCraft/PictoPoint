import { Head } from "@inertiajs/react";
import Sidebar from '../../Components/Cashier/Sidebar/Sidebar';

export default function Home() {
    return (
        <>
            <Head>
                <title>Beranda - Kasir</title>
            </Head>

            <Sidebar current="cashier.index"/>
        </>
    )
}
import { useEffect, useState } from 'react';
import { route } from 'ziggy-js';
import axios from 'axios';
import { HiX } from "react-icons/hi";
import formatRupiah from '../../../Utils/formatRupiah';
// import Select from 'react-select';

const orderStatusMessage = [
    { label: 'Menunggu Pembayaran', value: 'waiting_payment' },
    { label: 'Pesanan disiapkan', value: 'preparing' },
    { label: 'Pesanan siap', value: 'ready' },
    { label: 'Pesanan selesai', value: 'completed' },
    { label: 'Pesanan dibatalkan', value: 'canceled' },
];

const paymentStatusMessage = [
    { label: 'Menunggu Pembayaran', value: 'pending' },
    { label: 'Telah dibayar', value: 'paid' },
    { label: 'Dibatalkan', value: 'canceled' }
]

export default function DetailModal({ orderCode, isOpen, onClose }) {
    // const [order, setOrder] = useState(null);

    // useEffect(() => {
    //     setOrder(null);

    //     const fetchOrder = async () => {
    //         if (isOpen && orderCode) {
    //             try {
    //                 const resp = await axios.get(route('cashier.order.show', orderCode));
    //                 setOrder(resp.data);
    //             }
    //             catch (err) {
    //                 console.error(err);
    //             }
    //         }
    //     }
    //     fetchOrder();
    // }, [isOpen, orderCode]);

    // const changeField = (key, value) => {
    //     setOrder((order) => ({ ...order, [key]: value }));
    // }

    // if (!isOpen) return null;

    // return (
    //     <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
    //         <div className="bg-white rounded-xl w-[500px] shadow-xl" onClick={(e) => e.stopPropagation()}>
    //             <div className="border-b flex justify-between p-6">
    //                 <h2 className="text-lg text-gray-700 font-medium">#{order?.order_code}</h2>
    //                 <button className="" onClick={onClose}>
    //                     <HiX />
    //                 </button>
    //             </div>
    //             <div className='p-6 space-y-4'>
    //                 {!order ? (
    //                     <p className='text-gray-700 text-sm'>Memuat Item Orderan...</p>
    //                 ) : (
    //                     <>
    //                         <div>
    //                             <h1 className='text-xs text-gray-700 uppercase'>Customer</h1>
    //                             <p className='text-gray-900 text-lg'>{order.customer_name}</p>
    //                         </div>
    //                         <div>
    //                             <h1 className='text-xs text-gray-700 uppercase'>Status Order</h1>
    //                             <Select
    //                                 options={orderStatusMessage}
    //                                 value={orderStatusMessage.find(option => option.value === order.order_status)}
    //                                 onChange={(value) => changeField('order_status', value['value'])}
    //                             />
    //                         </div>
    //                         <div>
    //                             <h1 className='text-xs text-gray-700 uppercase'>Status Pembayaran</h1>
    //                             <Select
    //                                 options={paymentStatusMessage}
    //                                 value={paymentStatusMessage.find(option => option.value === order.payment_status)}
    //                                 onChange={(value) => changeField('payment_status', value['value'])}
    //                             />
    //                         </div>
    //                         <div>
    //                             <h1 className='text-xs text-gray-700 uppercase'>Total</h1>
    //                             <p className='text-gray-900 text-lg'>{formatRupiah(order.total_price)}</p>
    //                         </div>

    //                         <div>
    //                             <h1 className='text-xs text-gray-700 uppercase'>Pesanan</h1>

    //                             <ul className="space-y-2">
    //                                 {order.items.map((item) => (
    //                                     <li key={item.id}>
    //                                         <div className='border rounded-lg flex'>
    //                                             <img src={`/storage/${item.product.image}`} className='size-24 object-contain rounded-lg border'></img>
    //                                             <div className='p-3'>
    //                                                 <p className="font-medium">{item.product.name}</p>
    //                                                 <p className='text-sm'>Qty: {item.quantity}</p>
    //                                                 <p className='text-sm'>Price: {formatRupiah(item.price)}</p>
    //                                             </div>
    //                                         </div>
    //                                     </li>
    //                                 ))}
    //                             </ul>
    //                         </div>
    //                     </>
    //                 )}
    //             </div>
    //         </div>
    //     </div>
    // );
}
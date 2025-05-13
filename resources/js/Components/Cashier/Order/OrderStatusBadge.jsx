const message = {
    waiting_payment: 'Menunggu Pembayaran',
    waiting_confirm: 'Menunggu Konfirmasi',
    preparing: 'Pesanan disiapkan',
    ready: 'Pesanan siap',
    completed: 'Pesanan selesai',
    canceled: 'Pesanan dibatalkan'
};

const statusColors = {
    waiting_payment: 'bg-orange-100 text-orange-800',
    waiting_confirm: 'bg-orange-100 text-orange-800',
    preparing: 'bg-blue-100 text-blue-800',
    ready: 'bg-teal-100 text-teal-800',
    completed: 'bg-green-100 text-green-800',
    canceled: 'bg-red-100 text-red-800',
};

export default function OrderStatusBadge({ status }) {
    const colorClasses = statusColors[status] || 'bg-gray-100 text-gray-800';

    return <span className={`inline-block text-xs font-medium me-2 px-2.5 py-2 rounded-lg ${colorClasses}`}>{message[status] || ''}</span>;
}
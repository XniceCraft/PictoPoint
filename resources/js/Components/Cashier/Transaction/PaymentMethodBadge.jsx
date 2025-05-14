const methodStyle = {
    'cash': 'bg-blue-100 text-blue-700',
    'e-wallet': 'bg-teal-100 text-teal-700',
}

const methodText = {
    'cash': 'Cash',
    'e-wallet': 'E-Wallet',
}

export default function PaymentMethodBadge({method}) {
    return <span className={`py-2 px-4 rounded font-medium text-xs ${methodStyle[method]}`}>{methodText[method]}</span>
}
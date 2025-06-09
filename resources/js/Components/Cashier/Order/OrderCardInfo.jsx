export default function OrderCardInfo({ label, icon, value, color = '' }) {
    return (
        <div className="bg-white border rounded-xl p-6 flex items-center h-full">
            <div className={`${color} p-3 rounded-lg`}>
                {icon}
            </div>
            <div className="ms-4">
                <h1 className="font-medium text-gray-500 text-sm mb-1">{label}</h1>
                <p className="text-2xl font-medium">{value}</p>
            </div>
        </div>
    );
}
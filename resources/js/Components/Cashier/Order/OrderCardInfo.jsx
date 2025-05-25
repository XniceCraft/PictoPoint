export default function OrderCardInfo({ label, icon, value, background = '' }) {
    return (
        <div className="bg-white border rounded-xl p-6 flex items-center h-full">
            <div className={`${background} text-white p-2 rounded-full`}>
                {icon}
            </div>
            <div className="ms-4">
                <h1 className="font-medium text-gray-700 text-sm mb-1">{label}</h1>
                <p className="text-xl font-medium">{value}</p>
            </div>
        </div>
    );
}
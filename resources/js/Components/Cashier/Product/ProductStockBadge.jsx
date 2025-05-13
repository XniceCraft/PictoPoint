const colors = {
    "danger": "bg-orange-600 text-white",
    "empty": "bg-red-600 text-white",
}

export default function ProductStockBadge({stock}) {
    let style = null;
    if (stock == 0)
        style = "empty";
    else if (stock <= 5)
        style = "danger";

    return <span className={`px-4 py-2 rounded ${style ? colors[style] : ""}`}>{stock}</span>;
}
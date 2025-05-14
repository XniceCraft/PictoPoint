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

    return <span className={`px-5 py-2 rounded text-xs ${style ? colors[style] : ""}`}>{stock}</span>;
}
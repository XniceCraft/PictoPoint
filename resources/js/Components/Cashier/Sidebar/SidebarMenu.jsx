import { Link } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function SidebarMenu({label, Icon, currentRoute = "", itemRoute = null, className = '', ...args}) {
    return (
        <li>
            <Link
                href={itemRoute ? route(itemRoute) : '#'} {...args}
                className={`flex items-center px-4 py-3 rounded-xl ${itemRoute === currentRoute ? 'bg-teal-500 hover:bg-teal-600 text-white' : 'hover:bg-teal-600 text-gray-900 hover:text-white'} group transition-colors ${className}`}
            >
                <Icon className={`transition-colors size-5 ${itemRoute === currentRoute ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                <span className="ms-3">{label}</span>
            </Link>
        </li>
    );
}
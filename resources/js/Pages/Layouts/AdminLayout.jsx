import { Link } from '@inertiajs/react';
import { FiDollarSign, FiPieChart, FiShoppingBag, FiUser } from "react-icons/fi";
import { MdLogout } from "react-icons/md";
import { FaBitcoin } from "react-icons/fa";


const AdminLayout = ({ children, current }) => {
    return (
        <div className="flex font-outfit h-full">
            <nav className="bg-gray-800 max-w-60 w-full">
                <div className="flex flex-wrap items-center justify-between mx-auto p-4">
                    <Link href="/admin" className="block py-3 px-4 text-gray-500 tracking-wide font-medium text-xl transition-colors rounded-lg">
                        <FaBitcoin className="inline-block align-middle" />
                        <span className="ms-3 align-middle">
                            PictoPoint
                        </span>
                    </Link>
                    <ul className="w-full">
                        <li className="mt-3">
                            <Link href="/admin" className={`block py-3 px-4 tracking-wide font-medium text-md transition-colors rounded-lg ${current == "/admin" ? "bg-gray-700 text-gray-300" : "text-gray-500 hover:bg-white/10 hover:text-gray-300"}`}>
                                <FiPieChart className="inline-block align-middle" />
                                <span className="ms-3 align-middle">
                                    Overview
                                </span>
                            </Link>
                        </li>
                        <li className="mt-3">
                            <Link href="/admin/products" className={`block py-3 px-4 tracking-wide font-medium text-md transition-colors rounded-lg ${current == "/admin/products" ? "bg-gray-700 text-gray-300" : "text-gray-500 hover:bg-white/10 hover:text-gray-300"}`}>
                                <FiShoppingBag className="inline-block align-middle" />
                                <span className="ms-3 align-middle">
                                    Produk
                                </span>
                            </Link>
                        </li>
                        <li className="mt-3">
                            <Link href="/admin/cashs" className={`block py-3 px-4 tracking-wide font-medium text-md transition-colors rounded-lg ${current == "/admin/cashs" ? "bg-gray-700 text-gray-300" : "text-gray-500 hover:bg-white/10 hover:text-gray-300"}`}>
                                <FiDollarSign className="inline-block align-middle" />
                                <span className="ms-3 align-middle">
                                    Keuangan
                                </span>
                            </Link>
                        </li>
                        <li className="mt-3">
                            <Link href="/admin/users" className={`block py-3 px-4 tracking-wide font-medium text-md transition-colors rounded-lg ${current == "/admin/users" ? "bg-gray-700 text-gray-300" : "text-gray-500 hover:bg-white/10 hover:text-gray-300"}`}>
                                <FiUser className="inline-block align-middle" />
                                <span className="ms-3 align-middle">
                                    Pengguna
                                </span>
                            </Link>
                        </li>
                        <li className="mt-3">
                            <a href="/logout" className="block py-3 px-4 tracking-wide font-medium text-md transition-colors rounded-lg text-gray-500 hover:bg-white/10 hover:text-gray-300">
                                <MdLogout className="inline-block align-middle" />
                                <span className="ms-3 align-middle">
                                    Keluar
                                </span>
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
            <div className="flex-1 p-6">{children}</div>
        </div>
    );
};

export default AdminLayout;
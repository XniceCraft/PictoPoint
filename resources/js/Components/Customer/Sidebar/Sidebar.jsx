import React, { useEffect, useState } from 'react';
import { MdRestaurantMenu } from "react-icons/md";
import { FaCoffee } from "react-icons/fa";
import { GiFrenchFries } from "react-icons/gi";
import axios from "axios";

const iconMap = {
    makanan: <MdRestaurantMenu />,
    minuman: <FaCoffee />,
    snack: <GiFrenchFries />,
};

const Sidebar = ({ onSelectCategory, selectedCategory, categories }) => {
    const handleClick = (category) => {
        onSelectCategory(category);
    };

    return (
        <aside className="fixed top-0 left-0 z-40 w-20 h-screen transition-transform bg-gray-50 border-r border-gray-200 p-4 flex flex-col">
            <div className="text-2xl font-bold mb-6 flex items-center justify-center border-b-4 pt-4 pb-6 w-full border-gray-300">
                <img src="/images/Picto7.jpg" alt="" className='w-20 rounded-full' />
            </div>

            <nav className="flex flex-col gap-2">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => handleClick(category.name)}
                        className={`flex items-center justify-center gap-3 p-4 rounded-xl transition text-xl font-medium ${selectedCategory === category.name
                                ? "bg-teal-500 text-white"
                                : "hover:bg-teal-500 hover:text-white"
                            }`}
                    >
                        <span className="text-2xl">
                            {iconMap[category.slug] || <MdRestaurantMenu />}
                        </span>
                    </button>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;

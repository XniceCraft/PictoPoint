import React from 'react';
import { MdRestaurantMenu } from "react-icons/md";
import { FaCoffee } from "react-icons/fa";
import { GiFrenchFries } from "react-icons/gi";

const Sidebar = () => {
  const menuItems = [
    { icon: <MdRestaurantMenu/>, label: 'Makanan' },
    { icon: <FaCoffee/>, label: 'Minuman' },
    { icon: <GiFrenchFries/>, label: 'Snack' },
  ];

  return (
    <aside
      id="custom-sidebar"
      className="fixed top-0 left-0 z-40 w-72 h-screen transition-transform bg-gray-50 border-r border-gray-200 p-4 flex flex-col"
    >
      {/* Header */}
      <div className="text-2xl font-bold mb-6 flex items-center justify-center border-b-4 pt-4 pb-6 w-full border-gray-300">
        <img src="/images/Picto7.jpg" alt="" className='w-20 rounded-full' />
      </div>

      {/* Menu Items */}
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-3 p-4 rounded-xl hover:bg-teal-500 hover:text-white transition text-xl font-medium"
          >
            <span className="text-2xl">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>


    </aside>
  );
};

export default Sidebar;

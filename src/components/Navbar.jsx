import React from 'react';

const Navbar = ({ activeTab, setActiveTab, navItems }) => {
    return (
        <nav className="hidden md:flex flex-col gap-4 bg-white p-3 rounded-full shadow-lg absolute right-[-80px] top-6 z-10">
            {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 group relative ${isActive
                                ? 'text-primary bg-gray-50'
                                : 'text-gray-400 hover:text-primary hover:bg-gray-50'
                            }`}
                    >
                        <Icon size={22} strokeWidth={1.5} />

                        {/* Tooltip */}
                        <span className="absolute right-full mr-4 bg-white text-gray-600 text-xs px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            {item.label}
                        </span>
                    </button>
                );
            })}
        </nav>
    );
};

export default Navbar;

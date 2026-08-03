import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Bell, Menu, Sun, Moon } from "lucide-react";

const Navbar = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(true);
  const [openDropdown, setOpenDropdown] = useState(false);

  // Dark mode logic
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    navigate("/");
  };

  return (
    <div className="flex justify-between items-center 
   bg-gradient-to-r from-gray-900 via-black to-green-900 
border border-gray-800 
  
    px-8 py-4 rounded-2xl mb-8 shadow-lg">

      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">

        {/* Sidebar Toggle */}
        <button 
          onClick={toggleSidebar}
          className="text-gray-300 hover:text-orange-400 transition"
        >
          <Menu size={24} />
        </button>

        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">
          <span className="text-orange-500">HireNet</span>
        </h1>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-6 relative">

        {/* Notification Bell */}
        <div className="relative cursor-pointer">
          <Bell className="text-gray-300 hover:text-orange-400 transition" />
          <span className="absolute -top-2 -right-2 
          bg-red-500 text-xs text-white 
          px-1.5 rounded-full">
            3
          </span>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-gray-300 hover:text-orange-400 transition"
        >
          {darkMode ? <Sun size={22} /> : <Moon size={22} />}
        </button>

        {/* Profile Section */}
        <div className="relative">
          <img
            onClick={() => setOpenDropdown(!openDropdown)}
            className="w-10 h-10 rounded-full border-2 border-orange-500 cursor-pointer"
            alt="Profile"
            src="https://i.pinimg.com/1200x/29/ea/c7/29eac78865302b12ed149134e8c50ac1.jpg"
          />

          {openDropdown && (
            <div className="absolute right-0 mt-3 w-40 
            bg-gray-900 border border-white/10 
            rounded-xl shadow-lg overflow-hidden">

              <button
                onClick={() => navigate("/profile")}
                className="block w-full text-left px-4 py-2 
                hover:bg-gray-800 text-gray-300"
              >
                View Profile
              </button>

              <button
                onClick={() => navigate("/settings")}
                className="block w-full text-left px-4 py-2 
                hover:bg-gray-800 text-gray-300"
              >
                Settings
              </button>

              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 
                hover:bg-red-600 text-red-400"
              >
                Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Navbar;
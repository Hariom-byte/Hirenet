import React from "react";
import { Link, useLocation } from "react-router";
import { FaHome, FaBook, FaBriefcase, FaUser, FaStar } from "react-icons/fa";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, path: "/main" },
    { name: "Interview Schedule", icon: <FaBook />, path: "/main/InterviewSchedule" },
    { name: "Jobs", icon: <FaBriefcase />, path: "/main/jobs" },
    { name: "Profile", icon: <FaUser />, path: "/main/profile" },
    { name: "Recommend", icon: <FaStar />, path: "/main/recommend" },
  ];

  return (
    <div className="h-screen w-64 
    bg-black/60 backdrop-blur-xl 
    border-r border-green-700/20 
    text-white p-6">

      {/* Logo */}
      <h1 className="text-3xl font-bold mb-10 tracking-wide">
        Hire<span className="text-orange-500">Net</span>
      </h1>

      {/* Menu */}
      <ul className="space-y-4">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;

          return (
            <li key={index}>
              <Link
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300
                ${
                  isActive
                    ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                    : "text-gray-800 hover:bg-white/5 hover:text-orange-400"
                }`}
              >
                <span className="text-2xl">{item.icon}</span>
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Sidebar;
import React, { useEffect, useState } from "react";
import { MdLightMode } from "react-icons/md";
import { FaUserAlt } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Load saved preference
  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode === "true") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      localStorage.setItem("darkMode", newMode);
      return newMode;
    });
  };

  return (
    <nav className="flex items-center justify-between px-8 h-24 border-b border-gray-800 bg-white dark:bg-black">
      <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-t from-blue-500 to-slate-200">
        GenUI
      </h3>

     <div>
        <button className="p-3 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
          <FaUserAlt size={24} className="text-gray-800 dark:text-white" />
        </button>

        <button className="p-3 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
          <IoSettings size={24} className="text-gray-800 dark:text-white" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

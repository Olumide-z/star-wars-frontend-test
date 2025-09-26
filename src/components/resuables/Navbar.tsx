"use client";

import React, { useState } from "react";
import { MdOutlineNotifications } from "react-icons/md";
import { FiMoreHorizontal } from "react-icons/fi"; // action icon
import Image from "next/image";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    setMenuOpen(false);
    router.push("/login");
  };

  return (
    <nav className="flex justify-end items-center py-4 px-6 bg-white shadow-xs">
     
      {/* Right section */}
      <div className="flex items-center md:gap-6 gap-4 relative">
        <MdOutlineNotifications className="text-gray-500 cursor-pointer" size={20} />
        <div className="w-[1px] h-[25px] bg-[#E5E5E5]"></div>
        <div className="flex items-center gap-2">
          <Image
            src="/images/profile.svg"
            alt="Profile"
            width={28}
            height={28}
            className="rounded-full"
          />
          <span className="hidden sm:block text-[#303B54]">John Doe</span>
        </div>

        {/* Action Icon */}
        <div className="relative">
          <FiMoreHorizontal
            size={22}
            className="text-[#E5E5E5] cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          />
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

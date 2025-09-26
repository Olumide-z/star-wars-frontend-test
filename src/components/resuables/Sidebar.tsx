"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { IoGrid } from "react-icons/io5";
import { FiMenu } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import { IoMdSquare } from "react-icons/io";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const menu = [
    { label: "Overview", icon: <IoGrid />, href: "/overview" },
    {
      label: "Starships",
      icon: <IoMdSquare className="text-[#A9C1FF]" />,
      href: "/starships",
    },
    {
      label: "People",
      icon: <IoMdSquare className="text-[#FFA9EC]" />,
      href: "/people",
    },
    {
      label: "Species",
      icon: <IoMdSquare className="text-[#FDFFA9]" />,
      href: "/species",
    },
  ];

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="md:hidden p-3 text-white bg-[var(--color-primary)] fixed top-4 left-4 z-50 rounded-lg"
        onClick={() => setOpen(!open)}
      >
        <FiMenu size={22} className="text-white"/>
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-[var(--color-primary)] text-white w-64 transform md:translate-x-0 transition-transform duration-200 z-40
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Logo */}
        <div className="flex items-center justify-center py-8">
          <Image
            src="/images/logo.svg"
            alt="Star Wars Logo"
            width={105}
            height={46}
            priority
          />
        </div>

        {/* Navigation */}
        <nav className="mt-6 space-y-2">
          {menu.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const isOverview = item.label === "Overview";

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center mx-4 rounded-lg gap-3 px-6 py-3 transition-colors ${
                  isActive
                    ? "bg-[var(--color-primary-2)]"
                    : "hover:bg-white/20"
                } ${isOverview ? "mb-12" : ""}`} 
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

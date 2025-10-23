"use client";
import React from "react";
import Image from "next/image";
import { FiSearch, FiBell } from "react-icons/fi";

export default function Navbar() {
  return (
    <header className="fixed top-0 right-0 left-0 lg:[left:var(--sidebar-width)] z-30 h-[64px] bg-white border-b border-gray-200 flex items-center px-4">
      <div className="flex-1 max-w-xl">
        <div className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
          <FiSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search something here..."
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-gray-500"
          />
        </div>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <button
          aria-label="Notifications"
          className="relative w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50"
        >
          <FiBell className="text-gray-700" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
        </button>
        <div className="flex items-center gap-2">
          <Image
            src="/images/james.png"
            alt="Profile avatar"
            width={32}
            height={32}
            className="w-8 h-8 rounded-full ring-1 ring-gray-200"
          />
          <div className="hidden sm:block leading-tight">
            <p className="text-sm font-medium text-gray-900">Shorab Hossen</p>
            <p className="text-[11px] text-gray-500">UI/UX Designer</p>
          </div>
        </div>
      </div>
    </header>
  );
}
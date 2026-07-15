"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-white border-b border-gray-100 shadow-sm">
      <div className="flex items-center gap-4">
        <Link href="/" className="text-2xl md:text-3xl font-extrabold tracking-tighter">
          <span className="bg-gradient-to-r from-[#D32F2F] to-[#af101a] bg-clip-text text-transparent">
            DEXTERITY
          </span>
        </Link>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#D32F2F] rounded-full"></span>
        </button>
        
        <div className="w-9 h-9 rounded-full overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 cursor-pointer hover:ring-2 hover:ring-[#D32F2F] transition-all">
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-sm font-medium text-gray-600">👤</span>
          </div>
        </div>
      </div>
    </header>
  );
}
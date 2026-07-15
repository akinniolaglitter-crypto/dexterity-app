"use client";

import Link from "next/link";

export default function CartButton() {
  return (
    <Link
      href="/booking"
      className="fixed bottom-8 right-6 w-14 h-14 bg-[#D32F2F] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-red-700 transition-all hover:scale-110 active:scale-95 z-40 group"
    >
      <svg 
        className="w-7 h-7 group-hover:scale-110 transition-transform" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" 
        />
      </svg>
    </Link>
  );
}
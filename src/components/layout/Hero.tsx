"use client";

import Link from "next/link";
import { useState } from "react";

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="pt-28 pb-12 px-6 max-w-7xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold mb-3 text-gray-900">
        Hello, The Grand Curator
      </h1>
      <p className="text-gray-600 text-lg mb-10">
        Welcome back to your dashboard of elegance.
      </p>
      
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-2 flex flex-col md:flex-row gap-3 max-w-2xl">
        <div className="flex-1 flex items-center gap-3 px-4">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="What are you celebrating? (e.g., Wedding, Birthday, Corporate Event)"
            className="flex-1 py-3 outline-none text-gray-800 placeholder:text-gray-400 bg-transparent"
          />
        </div>
        <Link
          href="/booking"
          className="bg-[#D32F2F] text-white px-8 py-3 rounded-xl font-semibold text-center hover:bg-red-700 transition-all hover:shadow-lg active:scale-95 whitespace-nowrap"
        >
          Plan Your Event →
        </Link>
      </div>
    </section>
  );
}
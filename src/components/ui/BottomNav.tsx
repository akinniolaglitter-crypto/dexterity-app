"use client";

import { useState } from "react";

const navItems = [
  { id: "home", label: "Home", icon: "home", fill: true },
  { id: "events", label: "Events", icon: "event_seat", fill: false },
  { id: "search", label: "Search", icon: "search", fill: false },
  { id: "profile", label: "Profile", icon: "person", fill: false },
];

export default function BottomNav() {
  const [active, setActive] = useState("home");

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-[#f9f9f9]/80 dark:bg-slate-950/80 backdrop-blur-md shadow-[0px_-10px_30px_rgba(175,16,26,0.05)] md:hidden">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActive(item.id)}
          className={`flex flex-col items-center justify-center transition-all ${
            active === item.id
              ? "text-[#af101a] dark:text-[#d32f2f] font-bold scale-110"
              : "text-slate-400 dark:text-slate-500 hover:text-[#af101a] dark:hover:text-[#d32f2f]"
          }`}
        >
          <span
            className="material-symbols-outlined"
            style={
              active === item.id && item.fill
                ? { fontVariationSettings: "'FILL' 1" }
                : undefined
            }
          >
            {item.icon}
          </span>
          <span className="font-body text-[10px] font-semibold uppercase tracking-widest mt-1">
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
}

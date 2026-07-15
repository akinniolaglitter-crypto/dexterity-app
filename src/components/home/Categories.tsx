"use client";

import Link from "next/link";

const categories = [
  {
    id: 1,
    name: "Birthdays",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUUzF4vj09-K5bhlDPZZgq_Qmnr_qfe3oE5wZzGFZH2Ph0bwP_btdn5HkVk5VKyrbYRAbLw_5jBEmW4NFaXRGwoRr1tlW9ssyhjieV2LOJyDQJaYlUf9oAN2-2EpNbYrfwYCEsoSBESyg5i-peTWEZjHHJCS2DgW57N4_5r0J4tpZTuYgJPRSx4Q5B6iMiWJGiEc5qFd33aaN5vnsB6c0gM-8okjaEIrmHjPmWfBXPcSawAbq-e0vOAQoqUF5ignkqS5kVV9swLoY",
  },
  {
    id: 2,
    name: "Weddings",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJF0Saovg8pNoAEiQFi4dNnu-pGQESa1jF4w2zaAmjAJ0xApB-drnxp_3KpDNcwWxeCg-XX42G0-EKlOylw7pQYFD3Nx5jDdksju-0wtle8pPC8d_Q5xFhxDNuPVS77rsZDjct2eBvwpb-TDLWTKoLU0yTQRVnyON123fedz-ULlvBUDdZz_yzu5tKJsBENEGH8zC9Qd7aGKt5SuVMQCHTk5URNxKipeb9WcY4ZYXORbxWjDxBa2iH71stJ3XwJS33_teXzyOAgRY",
  },
  {
    id: 3,
    name: "House Decor",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtwa0UCizYD5q30plnYQ47VsWzIxoGaWIR-TANX0mjcgHr6Qp6ub0acGXKwAvPCnubZL5ungZkUiOnOCEdmcN_Eax4DlPhGr9ifklfOoff8i73oQ9fzZINB4jh3hCUCa1WcEm7RP5h6o-tSZ2BPbETAkWmmZ5SgnRg7NKEI3VLD9SxbPoAs_ssI2prjs7XN3Uuwdp_Gd3KKRoQpcJu_fKhJDRM5CkGwS3iPV3M5toNE4gQ1ls_OC-w-NoN8L0TS1d8W7AEJaGIE9A",
  },
  {
    id: 4,
    name: "Club Events",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFqr_ArTuD1R89jc8K3IpiePIdvaQlxocHd2T_Nj8OCGpUoRGHAIq93RNqVZmgmMjEdN345PdlXwydN4nnvZuaIcelEonxWSkllKkWtMzNrDbTOXmut7FHNNo2mM7tmag0a9WYFQ1BZbWdDsUIgE2PlcKsKPhQVK7MIjb7qCByIWeQjHTOxfY709nh-rOYX12vjCyGgbqjHcvUbQ_QfFj19TAgh39sKWZnH7fNbWMqCKU42Se1Kd5EasWtWcQyEPADegNgpruE6VE",
  },
  {
    id: 5,
    name: "Proposals",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDifOJ9xzciTDQyV6718On_zMtDmvfKSXU2Xj_85j7P2vfBymq8aQ25iuGHsKJsn7y_slp6AMCp-dAmBDxopFLnY_roGdEJY9LYpEpNk7B2L62y-WVeXTrRwPPQ0RHv3AHUc4uA4u3gvvS6CAq6SBW-SYl1DE-jBrTdXNtV_DnKOQqNNKg8DxR94BDTPlXB7aeghvKRRBgGLcQCvyWjT1nrKq2QnrDtE6Xz-ozxtB4P-o7a3lF9vpZnEUDXm4EaZbUcTitinsT6LtA",
  },
  {
    id: 6,
    name: "Royal & Ritzy",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaywCW7Tj9vTi16UzdV46SIiMsRNtVF1jYd_lEFfCYKDoIbODH4hyXcrxziI_09adVD_o1NT7aJ8V9PB4ae02QYrDL1w6pyYceXCq-etYfZFr_51rg-q3hDsLSlypVLUJwsMxCEbPAKXVg2wkH7lh_GdnqTlZTKlqo4KUyyMrimPuVhSxy6grOrN8aX3rXmxwhLygDmnjiy2oQkDuBlHlBA9xTDtdFv3weNtBqoI_SRY6YKICc3XlmxAjctoS-f8qB2wuYX9y3-wE",
    isFeatured: true,
  },
];

export default function Categories() {
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Service Categories</h2>
          <p className="text-gray-500 text-sm mt-1">Choose from our premium event services</p>
        </div>
        <Link
          href="/booking"
          className="text-[#D32F2F] font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
        >
          View All
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
      
      <div className="flex gap-5 overflow-x-auto pb-6 no-scrollbar">
        {categories.map((category) => (
          <Link
            key={category.id}
            href="/booking"
            className="flex-shrink-0 w-64 group cursor-pointer"
          >
            <div className="h-80 rounded-xl overflow-hidden relative shadow-md group-hover:shadow-xl transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={category.image}
                alt={category.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              {category.isFeatured && (
                <div className="absolute top-4 right-4 bg-[#C6A43F] text-[#4f3d00] text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest shadow-lg">
                  Royalty
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-white text-xl font-bold tracking-wide">
                  {category.name}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
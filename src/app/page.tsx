import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/layout/Hero";
import Categories from "@/components/home/Categories";
import Gallery from "@/components/home/Gallery";
import CartButton from "@/components/ui/CartButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Categories />
      <Gallery />
      <CartButton />
      
      {/* Floating Action Button */}
      <Link
        href="/booking"
        className="fixed bottom-24 right-6 w-14 h-14 bg-[#D32F2F] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-red-700 transition-all hover:scale-110 active:scale-95 z-40"
      >
        <span className="text-2xl font-bold">+</span>
      </Link>
    </main>
  );
}

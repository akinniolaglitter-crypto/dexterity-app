"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("bookingId");
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("lastBooking");
    if (stored) {
      setBooking(JSON.parse(stored));
    }
  }, []);

  const whatsappLink = `https://wa.me/2348012345678?text=Hello%20Dexterity%2C%20I%20just%20made%20a%20booking%20%23${bookingId}%20and%20I%20want%20to%20confirm%20the%20details.`;

  return (
    <main className="min-h-screen bg-[#f9f9f9] pt-24 pb-32 px-6">
      <div className="max-w-2xl mx-auto text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">✓</span>
        </div>

        <h1 className="text-3xl font-bold mb-2">
          Your Event is Almost Confirmed! 🎉
        </h1>
        <p className="text-gray-500 mb-8">
          Booking Reference:{" "}
          <span className="font-mono font-bold">{bookingId}</span>
        </p>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="font-bold text-lg mb-4">Next Steps</h2>
          <p className="text-gray-600 mb-6">
            Chat with our team on WhatsApp to finalize your booking and make
            payment.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors mb-6"
          >
            <span>📱</span>
            Chat with Dexterity on WhatsApp
          </a>

          <div className="border-t pt-6">
            <p className="text-sm text-gray-500 mb-2">
              Or contact us directly:
            </p>
            <p className="font-medium">📧 bookings@dexterity.com</p>
            <p className="font-medium">📞 +234 801 234 5678</p>
            <p className="font-medium">🇬🇧 +44 20 1234 5678</p>
          </div>
        </div>

        <Link
          href="/"
          className="inline-block text-[#D32F2F] font-semibold hover:underline"
        >
          ← Return to Home
        </Link>
      </div>
    </main>
  );
}
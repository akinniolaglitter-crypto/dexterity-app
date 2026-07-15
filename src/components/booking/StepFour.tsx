"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  data: any;
  prevStep: () => void;
}

export default function StepFour({ data, prevStep }: Props) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateEstimate = () => {
    let total = 0;

    // Chair costs
    if (data.chairType === "standard") total += data.guestCount * 5;
    if (data.chairType === "premium") total += data.guestCount * 12;
    if (data.chairType === "royalty") total += data.guestCount * 25;

    // Base decor fee
    total += 5000;

    // Flower selection premium
    total += data.flowers.length * 10;

    return total;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Here you would send to your backend
    // For now, simulate API call
    setTimeout(() => {
      const bookingId =
        "DEX-" + Math.random().toString(36).substr(2, 8).toUpperCase();

      // WhatsApp link
      const whatsappLink = `https://wa.me/2348012345678?text=Hello%20Dexterity%2C%20I%20just%20made%20a%20booking%20%23${bookingId}%20and%20I%20want%20to%20confirm%20the%20details.`;

      // Store in localStorage for confirmation page
      localStorage.setItem(
        "lastBooking",
        JSON.stringify({
          bookingId,
          ...data,
          total: calculateEstimate(),
        }),
      );

      // Redirect to confirmation
      router.push(`/confirmation?bookingId=${bookingId}`);
    }, 1500);
  };

  return (
    <div>
      <h2 className="text-2xl text-black font-bold mb-6">Review Your Event</h2>

      <div className="space-y-6">
        {/* Event Summary */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-bold text-black mb-3">Event Details</h3>
          <div className="space-y-2 text-sm text-black">
            <p>
              <span className="font-medium text-black">Event Type:</span> {data.eventType}
            </p>
            <p>
              <span className="font-medium text-black">Date:</span> {data.eventDate}
            </p>
            <p>
              <span className="font-medium text-black">Guests:</span> {data.guestCount}
            </p>
            <p>
              <span className="font-medium text-black">Colors:</span> {data.primaryColor} /{" "}
              {data.secondaryColor}
            </p>
            {data.needsBackdrop && (
              <p>
                <span className="font-medium text-black">Backdrop:</span> ✓ Included
              </p>
            )}
          </div>
        </div>

        {/* Decor Summary */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-bold text-black mb-3">Selected Decor</h3>
          <div className="space-y-2 text-sm text-black">
            <p>
              <span className="font-medium text-black">Flowers:</span>{" "}
              {data.flowers.length} varieties selected
            </p>
            <p>
              <span className="font-medium text-black">Chairs:</span> {data.chairType}
            </p>
            {data.rugsDetails && (
              <p>
                <span className="font-medium text-black">Rug:</span> {data.rugsDetails}
              </p>
            )}
            {data.chandeliers && (
              <p>
                <span className="font-medium text-black">Chandelier:</span>{" "}
                {data.chandeliers}
              </p>
            )}
          </div>
        </div>

        {/* Service Summary */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-bold text-black mb-3">Service Type</h3>
          <p className="text-sm capitalize text-black">{data.serviceType}</p>
        </div>

        {/* Contact Summary */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-bold text-black mb-3">Contact Information</h3>
          <div className="space-y-2 text-sm text-black">
            <p>
              <span className="font-medium text-black">Name:</span> {data.name}
            </p>
            <p>
              <span className="font-medium text-black">Email:</span> {data.email}
            </p>
            <p>
              <span className="font-medium text-black">Phone:</span> {data.phone}
            </p>
            <p>
              <span className="font-medium text-black">Address:</span> {data.address}
            </p>
          </div>
        </div>

        {/* Price Estimate */}
        <div className="bg-gradient-to-r from-[#D32F2F] to-red-100 text-black p-6 rounded-lg">
          <h3 className="font-bold text-black text-lg mb-2">Estimated Total</h3>
          <p className="text-3xl text-black font-bold">
            ₦{calculateEstimate().toLocaleString()}
          </p>
          <p className="text-sm text-black opacity-90 mt-2">
            *Final price confirmed after consultation
          </p>
        </div>

        {/* Special Requests */}
        <div>
          <label className="block text-sm text-black font-medium mb-2">
            Special Requests (Optional)
          </label>
          <textarea
            value={data.specialRequests}
            onChange={(e) => {
              const updateData = (window as any).updateData;
              if (updateData) updateData({ specialRequests: e.target.value });
            }}
            rows={3}
            placeholder="Tell us about your vision, specific requirements, or anything else we should know..."
            className="w-full p-3 border border-gray-800 rounded-lg text-black focus:ring-2 focus:ring-[#D32F2F]"
          />
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={prevStep}
          className="flex-1 border border-gray-300 py-3 text-black rounded-lg font-semibold hover:bg-gray-50"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`flex-1 py-3 rounded-lg text-black font-semibold transition-colors
            ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#D32F2F] hover:bg-red-700 text-white"
            }`}
        >
          {isSubmitting ? "Booking..." : "Book Now"}
        </button>
      </div>
    </div>
  );
}

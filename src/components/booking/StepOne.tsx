"use client";

import { useState } from "react";

interface Props {
  data: any;
  updateData: (data: any) => void;
  nextStep: () => void;
}

const eventTypes = [
  "Wedding",
  "Birthday",
  "Corporate Event",
  "Proposal",
  "House Party",
  "Club Event",
  "Royal Event",
  "Other",
];

export default function StepOne({ data, updateData, nextStep }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!data.eventType) newErrors.eventType = "Please select an event type";
    if (!data.eventDate) newErrors.eventDate = "Please select an event date";
    if (!data.guestCount || data.guestCount < 10)
      newErrors.guestCount = "Please enter number of guests";
    if (!data.name) newErrors.name = "Please enter your name";
    if (!data.email) newErrors.email = "Please enter your email";
    if (!data.phone) newErrors.phone = "Please enter your phone number";

    if (Object.keys(newErrors).length === 0) {
      nextStep();
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div>
      <h2 className="text-2xl text-black font-bold mb-6">Event Details</h2>

      <div className="space-y-6">
        {/* Event Type */}
        <div>
          <label className="block text-black font-medium mb-2">Event Type</label>
          <select
            value={data.eventType}
            onChange={(e) => updateData({ eventType: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D32F2F] focus:"
          >
            <option value="">Select event type</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.eventType && (
            <p className="text-red-500 text-black mt-1">{errors.eventType}</p>
          )}
        </div>

        {/* Event Date */}
        <div>
          <label className="block text-black font-medium mb-2">Event Date</label>
          <input
            type="date"
            value={data.eventDate}
            onChange={(e) => updateData({ eventDate: e.target.value })}
            min={new Date().toISOString().split("T")[0]}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D32F2F]"
          />
          {errors.eventDate && (
            <p className="text-red-500 text-black mt-1">{errors.eventDate}</p>
          )}
        </div>

        {/* Guest Count */}
        <div>
          <label className="block text-black font-medium mb-2">
            Expected Number of Guests
          </label>
          <input
            type="number"
            value={data.guestCount || ""}
            onChange={(e) =>
              updateData({ guestCount: parseInt(e.target.value) })
            }
            placeholder="Enter number of guests"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D32F2F]"
          />
          {errors.guestCount && (
            <p className="text-red-500 text-sm mt-1">{errors.guestCount}</p>
          )}
        </div>

        {/* Event Colors */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-black font-medium mb-2">
              Primary Color
            </label>
            <input
              type="color"
              value={data.primaryColor || "#D32F2F"}
              onChange={(e) => updateData({ primaryColor: e.target.value })}
              className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
            />
          </div>
          <div>
            <label className="block text-black font-medium mb-2">
              Secondary Color
            </label>
            <input
              type="color"
              value={data.secondaryColor || "#F9F9F9"}
              onChange={(e) => updateData({ secondaryColor: e.target.value })}
              className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Backdrop Needed */}
        <div>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={data.needsBackdrop}
              onChange={(e) => updateData({ needsBackdrop: e.target.checked })}
              className="w-5 h-5 text-[#D32F2F] rounded"
            />
            <span className="text-black font-medium">
              I need a custom backdrop for my event
            </span>
          </label>
        </div>

        {/* Contact Information */}
        <div className="border-t pt-6 mt-6">
          <h3 className="text-black font-semibold mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div>
              <input
                type="text"
                value={data.name}
                onChange={(e) => updateData({ name: e.target.value })}
                placeholder="Full Name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D32F2F]"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>
            <div>
              <input
                type="email"
                value={data.email}
                onChange={(e) => updateData({ email: e.target.value })}
                placeholder="Email Address"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D32F2F]"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <input
                type="tel"
                value={data.phone}
                onChange={(e) => updateData({ phone: e.target.value })}
                placeholder="Phone Number"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D32F2F]"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>
            <div>
              <input
                type="text"
                value={data.address}
                onChange={(e) => updateData({ address: e.target.value })}
                placeholder="Event Address / Venue"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D32F2F]"
              />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={validate}
        className="w-full mt-8 bg-[#D32F2F] text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
      >
        Continue to Decor Selection →
      </button>
    </div>
  );
}

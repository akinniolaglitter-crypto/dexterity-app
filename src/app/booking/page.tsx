"use client";

import { useState } from "react";
import StepOne from "@/components/booking/StepOne";
import StepTwo from "@/components/booking/StepTwo";
import StepThree from "@/components/booking/StepThree";
import StepFour from "@/components/booking/StepFour";
import BookingProgress from "@/components/booking/BookingProgress";

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    // Step 1: Event Details
    eventType: "",
    eventDate: "",
    guestCount: 100,
    primaryColor: "",
    secondaryColor: "",
    needsBackdrop: false,

    // Step 2: Decor Inventory
    flowers: [] as string[],
    chairType: "",
    rugsDetails: "",
    chandeliers: "",

    // Step 3: Service Scope
    serviceType: "",

    // Step 4: Contact & Meeting
    name: "",
    email: "",
    phone: "",
    address: "",
    meetingRequested: false,
    meetingDate: "",
    specialRequests: "",
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  const updateData = (data: Partial<typeof bookingData>) => {
    setBookingData({ ...bookingData, ...data });
  };

  return (
    <main className="min-h-screen bg-[#f9f9f9] pt-24 pb-32 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-black mb-2">
          Plan Your Event
        </h1>
        <p className="text-center text-black mb-8">
          Tell us about your celebration and we'll create magic ✨
        </p>

        <BookingProgress currentStep={step} />

        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mt-8">
          {step === 1 && (
            <StepOne
              data={bookingData}
              updateData={updateData}
              nextStep={nextStep}
            />
          )}
          {step === 2 && (
            <StepTwo
              data={bookingData}
              updateData={updateData}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}
          {step === 3 && (
            <StepThree
              data={bookingData}
              updateData={updateData}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}
          {step === 4 && <StepFour data={bookingData} prevStep={prevStep} />}
        </div>
      </div>
    </main>
  );
}

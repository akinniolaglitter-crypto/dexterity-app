interface Props {
  currentStep: number;
}

export default function BookingProgress({ currentStep }: Props) {
  const steps = [
    { number: 1, label: "Event Details" },
    { number: 2, label: "Decor Selection" },
    { number: 3, label: "Service Type" },
    { number: 4, label: "Review & Book" },
  ];

  return (
    <div className="flex justify-between mb-8">
      {steps.map((step) => (
        <div key={step.number} className="flex-1 text-center">
          <div
            className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center font-bold mb-2
              ${
                currentStep >= step.number
                  ? "bg-[#D32F2F] text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
          >
            {step.number}
          </div>
          <p
            className={`text-sm ${currentStep >= step.number ? "text-[#D32F2F]" : "text-gray-400"}`}
          >
            {step.label}
          </p>
        </div>
      ))}
    </div>
  );
}

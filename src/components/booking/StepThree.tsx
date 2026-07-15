"use client";

interface Props {
  data: any;
  updateData: (data: any) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const serviceTypes = [
  {
    id: "full",
    name: "Full Setup",
    description: "We handle everything from delivery to take-down",
    icon: "🎨",
  },
  {
    id: "rental",
    name: "Rental Only",
    description: "Pick up the items (chairs, rugs, decor) yourself",
    icon: "📦",
  },
  {
    id: "consultation",
    name: "Consultation",
    description: "I need an expert to visit the venue and advise",
    icon: "🤝",
  },
];

export default function StepThree({
  data,
  updateData,
  nextStep,
  prevStep,
}: Props) {
  return (
    <div>
      <h2 className="text-2xl text-black font-bold mb-6">
        How do you want Dexterity to serve you?
      </h2>

      <div className="space-y-4">
        {serviceTypes.map((service) => (
          <button
            key={service.id}
            onClick={() => updateData({ serviceType: service.id })}
            className={`w-full p-6 rounded-lg border text-left transition-all
              ${
                data.serviceType === service.id
                  ? "border-[#D32F2F] bg-red-50"
                  : "border-gray-800 hover:border-[#D32F2F]"
              }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl">{service.icon}</span>
              <div>
                <div className="font-bold text-black text-lg">{service.name}</div>
                <div className="text-gray-500 text-black">
                  {service.description}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={prevStep}
          className="flex-1 border border-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-50"
        >
          Back
        </button>
        <button
          onClick={nextStep}
          disabled={!data.serviceType}
          className={`flex-1 py-3 rounded-lg text-black font-semibold transition-colors
            ${
              data.serviceType
                ? "bg-[#D32F2F] text-white hover:bg-red-700"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
        >
          Review & Book →
        </button>
      </div>
    </div>
  );
}

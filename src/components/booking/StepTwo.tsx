"use client";

import { useState } from "react";

interface Props {
  data: any;
  updateData: (data: any) => void;
  nextStep: () => void;
  prevStep: () => void;
}

// Flower varieties (30 options as requested)
const flowerVarieties = [
  "Roses (Red)",
  "Roses (White)",
  "Roses (Pink)",
  "Peonies",
  "Lilies",
  "Orchids",
  "Tulips",
  "Sunflowers",
  "Daisies",
  "Hydrangeas",
  "Carnations",
  "Chrysanthemums",
  "Gerberas",
  "Iris",
  "Jasmine",
  "Lavender",
  "Magnolia",
  "Marigolds",
  "Orchids (Dendrobium)",
  "Pansies",
  "Ranunculus",
  "Snapdragons",
  "Sweet Peas",
  "Anemones",
  "Delphiniums",
  "Freesias",
  "Gardenias",
  "Hyacinths",
  "Lilacs",
  "Protea",
];

const chairTypes = [
  {
    id: "standard",
    name: "Standard",
    price: 5,
    description: "Elegant standard chairs",
  },
  {
    id: "premium",
    name: "Premium",
    price: 12,
    description: "Plush cushioned chairs",
  },
  {
    id: "royalty",
    name: "Royalty Collection",
    price: 25,
    description: "Gold-accented throne-style chairs",
  },
];

export default function StepTwo({
  data,
  updateData,
  nextStep,
  prevStep,
}: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleFlower = (flower: string) => {
    const currentFlowers = [...data.flowers];
    if (currentFlowers.includes(flower)) {
      updateData({ flowers: currentFlowers.filter((f) => f !== flower) });
    } else {
      if (currentFlowers.length < 30) {
        updateData({ flowers: [...currentFlowers, flower] });
      }
    }
  };

  const validate = () => {
    if (!data.chairType) {
      setErrors({ chairType: "Please select a chair type" });
    } else {
      nextStep();
    }
  };

  return (
    <div>
      <h2 className="text-2xl text-black font-bold mb-6">Select Your Decor</h2>

      <div className="space-y-8">
        {/* Flowers Section */}
        <div>
          <label className="text-black font-semibold mb-2">
            Flowers (Select up to 30 varieties)
            <span className="text-black font-bold ml-2">
              ({data.flowers.length}/30 selected)
            </span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {flowerVarieties.map((flower) => (
              <button
                key={flower}
                onClick={() => toggleFlower(flower)}
                className={`p-3 rounded-lg border text-left transition-all
                  ${
                    data.flowers.includes(flower)
                      ? "border-[#D32F2F] bg-red-50 text-black [#D32F2F]"
                      : "border-black-300 hover:border-[#D32F2F]"
                  }`}
              >
                {flower}
              </button>
            ))}
          </div>
        </div>

        {/* Chairs Section */}
        <div>
          <label className="block text-black font-medium mb-2">
            Chair Selection
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {chairTypes.map((chair) => (
              <button
                key={chair.id}
                onClick={() => updateData({ chairType: chair.id })}
                className={`p-4 rounded-lg border text-left transition-all
                  ${
                    data.chairType === chair.id
                      ? "border-[#D32F2F] bg-red-50"
                      : "border-gray-300 hover:border-[#D32F2F]"
                  }`}
              >
                <div className="font-bold text-black mb-1">{chair.name}</div>
                <div className="text-sm text-gray-500 mb-2">
                  {chair.description}
                </div>
                <div className="text-black font-semibold">
                  From £{chair.price}/chair
                </div>
              </button>
            ))}
          </div>
          {errors.chairType && (
            <p className="text-red-500 text-black mt-1">{errors.chairType}</p>
          )}
        </div>

        {/* Rugs & Chandeliers */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-black font-medium mb-2">
              Rug Size & Color
            </label>
            <select
              value={data.rugsDetails}
              onChange={(e) => updateData({ rugsDetails: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg"
            >
              <option value="">Select rug option</option>
              <option value="small-beige">Small Beige Rug</option>
              <option value="small-red">Small Red Rug</option>
              <option value="small-gold">Small Gold Rug</option>
              <option value="medium-beige">Medium Beige Rug</option>
               <option value="medium-red">Medium Red Rug</option>
              <option value="medium-gold">Medium Gold Rug</option>
              <option value="large-beige">Large Beige Rug</option>
              <option value="large-red">Large Red Rug</option>
              <option value="large-gold">Large Gold Rug</option>
              </select>
          </div>

          <div>
            <label className="block text-black font-medium mb-2">
              Chandeliers
            </label>
            <select
              value={data.chandeliers}
              onChange={(e) => updateData({ chandeliers: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg"
            >
              <option value="">Select chandelier</option>
              <option value="small">Small Crystal Chandelier</option>
              <option value="medium">Medium Crystal Chandelier</option>
              <option value="large">Large Crystal Chandelier</option>
              <option value="premium">Premium Gold Chandelier</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={prevStep}
          className="flex-1 border border-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-50"
        >
          Back
        </button>
        <button
          onClick={validate}
          className="flex-1 bg-[#D32F2F] text-white py-3 rounded-lg font-semibold hover:bg-red-700"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}

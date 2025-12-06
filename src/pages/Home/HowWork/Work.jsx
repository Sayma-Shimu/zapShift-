import React from 'react';
import { Building, TruckIcon, MapPinIcon, PackageIcon } from 'lucide-react';

const Work = () => {
  const steps = [
    {
      icon: <PackageIcon className="w-10 h-10" />,
      title: "Booking Pick & Drop",
      description: "From personal packages to business shipments — we deliver on time, every time."
    },
    {
      icon: <TruckIcon className="w-10 h-10" />,
      title: "Cash On Delivery",
      description: "From personal packages to business shipments — we deliver on time, every time."
    },
    {
      icon: <MapPinIcon className="w-10 h-10" />,
      title: "Delivery Hub",
      description: "From personal packages to business shipments — we deliver on time, every time."
    },
    {
      icon: <Building className="w-10 h-10" />,
      title: "Booking SME & Corporate",
      description: "From personal packages to business shipments — we deliver on time, every time."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-left">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 p-8 text-center border border-gray-100"
            >
              <div className="flex justify-center mb-6 text-gray-600">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
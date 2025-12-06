import React from 'react';
import serviceImage from '../../../assets/service.png'

const OurServices = () => {
  const services = [
    {
      title: "Express & Standard Delivery",
      description: "We deliver parcels within 24-72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
    },
    {
      title: "Nationwide Delivery",
      description: "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
    },
    {
      title: "Fulfillment Solution",
      description: "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
    },
    {
      title: "Cash on Home Delivery",
      description: "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
    },
    {
      title: "Corporate Service / Contract In Logistics",
      description: "Customized corporate services which includes warehouse and inventory management support.",
    },
    {
      title: "Parcel Return",
      description: "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-teal-900 to-teal-800 rounded-xl">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Services
          </h2>
          <p className="text-teal-100 max-w-3xl mx-auto text-lg">
            Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. 
            From personal packages to business shipments — we deliver on time, every time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`
                group rounded-3xl p-8 shadow-lg transition-all duration-500 ease-in-out
                transform hover:scale-110 hover:shadow-2xl hover:-translate-y-3
                bg-white text-gray-800 border-4 border-transparent
                hover:bg-lime-300 hover:border-lime-300 hover:text-gray-900
                cursor-default
              `}
            >
              {/* icon */}
              <div className="flex justify-center mb-6 transition-colors duration-500 
                ${index === 1 ? 'text-teal-600' : 'text-teal-600'} 
                group-hover:text-gray-900">
                <img 
                  src={serviceImage} 
                  alt={service.title}
                  className="w-16 h-16 bg-gray-200 rounded-full p-3 object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* title */}
              <h3 className="text-2xl font-bold text-center mb-4 transition-colors duration-500 
                group-hover:text-gray-900">
                {service.title}
              </h3>

              {/* description */}
              <p className="text-center leading-relaxed text-sm transition-colors duration-500 
                text-gray-600 group-hover:text-gray-800 group-hover:font-medium">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
import React from 'react';
import { Wrench, Zap, Camera, BookOpen, Sparkles } from 'lucide-react';

const HeroSection2 = () => {
  const services = [
    { name: 'Plumber', icon: Wrench, bgColor: 'bg-blue-100', iconColor: 'text-blue-600' },
    { name: 'Electrician', icon: Zap, bgColor: 'bg-amber-100', iconColor: 'text-amber-600' },
    { name: 'Photographer', icon: Camera, bgColor: 'bg-pink-100', iconColor: 'text-pink-600' },
    { name: 'Tutor', icon: BookOpen, bgColor: 'bg-emerald-100', iconColor: 'text-emerald-600' },
    { name: 'Cleaner', icon: Sparkles, bgColor: 'bg-cyan-100', iconColor: 'text-cyan-600' }
  ];

  const steps = [
    {
      number: '1',
      title: 'Search Service',
      description: 'Tell us what service you need and your location'
    },
    {
      number: '2',
      title: 'Find Nearest Providers',
      description: 'Our smart algorithm finds the closest verified professionals'
    },
    {
      number: '3',
      title: 'Book & Track',
      description: 'Book instantly and track your service provider in real-time'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4">
      
      {/* Popular Services Section */}
      <section className="max-w-7xl mx-auto mb-24">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
          Popular Services
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-gray-100"
            >
              <div className={`w-20 h-20 ${service.bgColor} rounded-3xl flex items-center justify-center mx-auto mb-6 transition-transform duration-300 hover:scale-110`}>
                <service.icon className={`w-10 h-10 ${service.iconColor}`} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center">
                {service.name}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-20">
          How It Works
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center group"
            >
              {/* Step Number Circle */}
              <div className="flex justify-center mb-8">
                <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:shadow-2xl transition-all duration-300">
                  <span className="text-white text-4xl font-bold">
                    {step.number}
                  </span>
                </div>
              </div>
              
              {/* Step Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {step.title}
              </h3>
              
              {/* Step Description */}
              <p className="text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Connecting Line for Desktop */}
        <div className="hidden md:block relative -mt-16 mb-16">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
        </div>
      </section>

    </div>
  );
};

export default HeroSection2;
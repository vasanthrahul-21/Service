import React from 'react';
import { Shield, Award, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection3 = () => {
  const features = [
    {
      icon: Shield,
      bgColor: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      title: 'Skill-Based Screening',
      description: 'Every provider passes a rigorous skill verification test before joining'
    },
    {
      icon: Award,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600',
      title: 'Certificate Verification',
      description: 'All professional certificates and licenses are verified by our team'
    },
    {
      icon: Star,
      bgColor: 'bg-amber-100',
      iconColor: 'text-amber-600',
      title: 'Real Reviews',
      description: 'Honest reviews from verified customers help you make the right choice'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      
      {/* Why Choose Us Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
            Why Choose Us
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                {/* Icon */}
                <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon className={`w-8 h-8 ${feature.iconColor}`} strokeWidth={2} />
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Get Started Section */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          
          {/* Subheading */}
          <p className="text-lg md:text-xl text-blue-50 mb-10 leading-relaxed">
            Join thousands of satisfied customers finding trusted services
          </p>
          
          {/* CTA Button */}
          <Link to='/signup'><button className="px-12 py-4 bg-white text-blue-600 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105">
            Sign Up Now
          </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default HeroSection3;
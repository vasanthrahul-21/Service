import React, { useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';


const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-100 to-gray-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-5xl w-full text-center">
        
        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-4 leading-tight">
          Find Trusted Local Services
          <br />
          <span className="text-blue-600">Near You</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-600 mb-6 font-medium">
          Nearest • Skill Verified • Reliable
        </p>

        {/* Description */}
        <p className="text-base md:text-lg text-gray-500 mb-12 max-w-3xl mx-auto leading-relaxed">
          Connect with verified professionals in your area using smart location-based
          <br className="hidden md:block" />
          matching
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16">
         <Link to='/FindService'> <button className="w-full sm:w-auto px-10 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
            Find a Service
          </button></Link>
          <Link to='/ServiceProvider'><button className="w-full sm:w-auto px-10 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all shadow-md hover:shadow-lg transform hover:scale-105">
            Join as Provider
          </button></Link>
        </div>

        {/* Search Section */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-6 md:p-8 border border-gray-100">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="What service do you need?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-4 py-4 text-base md:text-lg text-gray-700 placeholder-gray-400 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>
            
            {/* Search Button */}
            <button className="w-full md:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-base md:text-lg hover:bg-blue-700 transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap">
              <MapPin className="w-5 h-5" />
              Search Nearby
            </button>
          </div>
        </div>

        {/* Made in Bolt Badge */}
        <div className="mt-12 flex items-center justify-end pr-8">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
            </svg>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;
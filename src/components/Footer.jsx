import React from 'react';
import { MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Logo and Description */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Smart Local Services
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Connecting you with trusted local service providers using intelligent location-based matching.
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#plumber" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Plumber
                </a>
              </li>
              <li>
                <a href="#electrician" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Electrician
                </a>
              </li>
              <li>
                <a href="#photographer" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Photographer
                </a>
              </li>
              <li>
                <a href="#tutor" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Tutor
                </a>
              </li>
              <li>
                <a href="#cleaner" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Cleaner
                </a>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-400 hover:text-blue-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-gray-400 hover:text-blue-400 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#careers" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#privacy" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#cookie" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider Line */}
        <div className="border-t border-gray-700 mb-8"></div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-gray-400 text-sm">
            © 2026 Project Work 2 .
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
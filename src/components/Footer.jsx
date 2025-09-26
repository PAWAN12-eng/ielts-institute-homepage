import React from 'react';
import { Globe, Mail, Phone, MapPin, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-gray-700 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 border-b border-gray-700 pb-10">
          
          {/* Column 1: Logo and Tagline (Full width on mobile, dedicated column on desktop) */}
          <div className="col-span-2 lg:col-span-1">
            <a href="#home" className="text-3xl font-extrabold text-white flex items-center mb-4">
                <Globe className="w-7 h-7 mr-2 text-teal-500" strokeWidth={2.5} />
                IELTS <span className="text-teal-500 ml-1">Ascent</span>
            </a>
            <p className="text-gray-400 text-sm max-w-xs">
                Master your IELTS with AI-powered tools and expert human coaching. Achieve your score faster.
            </p>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-teal-400 mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#home" className="text-gray-300 hover:text-teal-400 transition">Home</a></li>
              <li><a href="#features" className="text-gray-300 hover:text-teal-400 transition">Features</a></li>
              <li><a href="#testimonials" className="text-gray-300 hover:text-teal-400 transition">Success Stories</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-teal-400 transition">Enroll Now</a></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h4 className="text-lg font-bold text-teal-400 mb-4">Help & Info</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-teal-400 transition">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-teal-400 transition">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-teal-400 transition">Exam Guides</a></li>
              <li><a href="#" className="text-gray-300 hover:text-teal-400 transition">FAQ</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <h4 className="text-lg font-bold text-teal-400 mb-4">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-indigo-400 flex-shrink-0" /> 
                <span className="hover:text-teal-400 transition">support@ieltsascent.com</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-indigo-400 flex-shrink-0" /> 
                <span className="hover:text-teal-400 transition">+1 (800) 555-ASCN (2726)</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-indigo-400 flex-shrink-0 mt-1" /> 
                <span className="hover:text-teal-400 transition">Virtual Headquarters, Global Prep Tower, Suite 100</span>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Social Media and Copyright */}
        <div className="mt-8 flex flex-col md:flex-row md:justify-between items-center">
             {/* Social Links */}
             <div className="flex space-x-6 mb-4 md:mb-0">
                <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors">
                    <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors">
                    <Twitter className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors">
                    <Instagram className="w-6 h-6" />
                </a>
            </div>

            {/* Copyright */}
            <p className="text-gray-500 text-sm">
                &copy; {currentYear} IELTS Ascent. All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React, { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react"; // Using lucide-react for consistency and modern icons

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect scroll position to apply background blur/shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const navItems = [
    // { name: 'Courses', href: '#courses' },
    { name: 'Mock Tests', href: '#features' },
    { name: 'Student Results', href: '#testimonials' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const Logo = (
    <a href="#home" className="text-2xl font-extrabold text-indigo-800 flex items-center z-50">
      <Globe className="w-6 h-6 mr-2 text-teal-500" strokeWidth={2.5} />
      IELTS <span className="text-teal-500 ml-1">Ascent</span>
    </a>
  );

  return (
    <header
      className={`flex justify-center w-full fixed top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-lg bg-white/90 shadow-lg border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl w-full flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        {Logo}

        {/* Desktop Menu and CTA */}
        <nav className="hidden md:flex items-center space-x-6 text-gray-700">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="text-sm font-medium transition duration-200 hover:text-indigo-600 px-3 py-2 rounded-md"
            >
              {item.name}
            </a>
          ))}
          
          {/* Primary CTA Button */}
          <a href="#contact">
            <button className="ml-4 bg-teal-500 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-teal-600 transition duration-200 shadow-md">
              Enroll Now
            </button>
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center md:hidden z-50">
          <button 
            onClick={toggleMenu} 
            className="p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`absolute top-16 left-0 w-full md:hidden transition-all duration-300 ${
          menuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
      }`}>
        <div className="bg-white/95 backdrop-blur-md shadow-lg border-t border-gray-100 p-4">
          <ul className="flex flex-col items-center space-y-4 text-gray-700">
            {navItems.map((item) => (
              <li key={item.name} className="w-full text-center">
                <a
                  href={item.href}
                  onClick={toggleMenu}
                  className="block p-3 font-medium text-lg hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition duration-150"
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li className="w-full p-4">
              <a href="#contact">
                <button onClick={toggleMenu} className="w-full bg-teal-500 text-white px-5 py-3 rounded-xl text-base font-semibold hover:bg-teal-600 transition duration-200 shadow-lg">
                  Enroll Now
                </button>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

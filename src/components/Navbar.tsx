'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-50">
      {/* Top announcement bar */}
      <div className="bg-brand text-white text-center py-2 text-xs bg-[#67AEB8]">
        Register for FREE Webinar:
      </div>
      
      {/* Main navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <img 
                src="/naanal_logo.png" 
                alt="Naanal Logo" 
                className="h-12 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex text-xs space-x-2">
              <Link 
                href="/" 
                className={`transition-all duration-300 px-4 py-2 rounded-md ${
                  pathname === '/' 
                    ? 'text-white bg-[#68C4D1]' 
                    : 'text-gray-700 hover:text-white hover:bg-[#68C4D1]'
                }`}
              >
                Home
              </Link>
              <Link 
                href="/about" 
                className={`transition-all duration-300 px-4 py-2 rounded-md ${
                  pathname === '/about' 
                    ? 'text-white bg-[#68C4D1]' 
                    : 'text-gray-700 hover:text-white hover:bg-[#68C4D1]'
                }`}
              >
                About AJ
              </Link>
              
              {/* Services Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className={`transition-all duration-300 px-4 py-2 rounded-md flex items-center space-x-1 ${
                    pathname.startsWith('/services') 
                      ? 'text-white bg-[#68C4D1]' 
                      : 'text-gray-700 hover:text-white hover:bg-[#68C4D1]'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                
                {isServicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                    <Link 
                      href="/services" 
                      className="block px-4 py-2 text-gray-700 hover:bg-brand-50 hover:text-brand"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      All Services
                    </Link>
                    <Link 
                      href="/services/counselling" 
                      className="block px-4 py-2 text-gray-700 hover:bg-brand-50 hover:text-brand"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      Counselling
                    </Link>
                    <Link 
                      href="/services/coaching" 
                      className="block px-4 py-2 text-gray-700 hover:bg-brand-50 hover:text-brand"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      Coaching for Parents
                    </Link>
                    <Link 
                      href="/services/workshops" 
                      className="block px-4 py-2 text-gray-700 hover:bg-brand-50 hover:text-brand"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      Workshops
                    </Link>
                    <Link 
                      href="/services/awareness" 
                      className="block px-4 py-2 text-gray-700 hover:bg-brand-50 hover:text-brand"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      Awareness Programs
                    </Link>
                  </div>
                )}
              </div>

              <Link 
                href="/community" 
                className={`transition-all duration-300 px-4 py-2 rounded-md ${
                  pathname === '/community' 
                    ? 'text-white bg-[#68C4D1]' 
                    : 'text-gray-700 hover:text-white hover:bg-[#68C4D1]'
                }`}
              >
                Community login
              </Link>
              <Link 
                href="/contact" 
                className={`transition-all duration-300 px-4 py-2 rounded-md ${
                  pathname === '/contact' 
                    ? 'text-white bg-[#68C4D1]' 
                    : 'text-gray-700 hover:text-white hover:bg-[#68C4D1]'
                }`}
              >
                Contact us
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-brand"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {isOpen && (
            <div className="md:hidden bg-white border-t border-gray-200">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <Link 
                  href="/" 
                  className="block px-3 py-2 text-gray-700 hover:text-brand"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  href="/about" 
                  className="block px-3 py-2 text-gray-700 hover:text-brand"
                  onClick={() => setIsOpen(false)}
                >
                  About AJ
                </Link>
                <Link 
                  href="/services" 
                  className="block px-3 py-2 text-gray-700 hover:text-brand"
                  onClick={() => setIsOpen(false)}
                >
                  Services
                </Link>
                <Link 
                  href="/community" 
                  className="block px-3 py-2 text-gray-700 hover:text-brand"
                  onClick={() => setIsOpen(false)}
                >
                  Community login
                </Link>
                <Link 
                  href="/contact" 
                  className="block px-3 py-2 text-gray-700 hover:text-brand"
                  onClick={() => setIsOpen(false)}
                >
                  Contact us
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
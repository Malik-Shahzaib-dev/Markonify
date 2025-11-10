"use client"
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import markonify from '../../public/markonify.png';
import navigationData from '@/data/data.json';
import { NavigationData } from '@/types/navigation';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const data = navigationData as NavigationData;
  const { navItems, dropdownItems } = data;

  // Navigation items data
  
  return (
    <nav className="bg-white shadow-md rounded-4xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
  <Image
    src={markonify} // or .svg, .jpg, etc.
    alt="Markonify Logo"
    height={32}          // 32px = h-8 (since h-8 = 2rem = 32px @ 16px base)
    width={120}          // adjust based on your logo's aspect ratio
    className="h-8 w-auto"
  />
</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center   text-[var(--markoni)]  hover:text-[var(--markoni)] font-medium"
              >
                {item.name}
              </a>
            ))}

            {/* Dropdown for Services with Framer Motion */}
            <div 
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
            <Link href="/services" className="text-[var(--markoni)] group-hover:text-[var(--markoni)] px-3 py-2 rounded-md  font-medium flex items-center">
  Services
  <span className="ml-1">
    <ChevronDown size={20} />
  </span>
</Link>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 group"
                  >
                    {dropdownItems.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {item.name}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            
            <a className="px-5 py-2 text-[var(--markoni)] font-medium border border-[var(--markoni)] rounded-full hover:bg-gray-100 hover:border-gray-400 transition-all hover:scale-105  duration-500 ease-in-out" href='/contact'>
             Contact Us
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              <svg
                className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg
                className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {/* Mobile Menu */}
<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="md:hidden overflow-hidden"
    >
      <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium"
            onClick={() => setIsOpen(false)} // Close menu on nav click
          >
            {item.name}
          </a>
        ))}

        {/* Mobile Services Dropdown */}
        <div>
          <button
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="flex justify-between items-center w-full text-gray-600 hover:bg-gray-50 hover:text-gray-900 px-3 py-2 rounded-md text-base font-medium"
          >
            Services
            <motion.span
              animate={{ rotate: isDropdownOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={20} />
            </motion.span>
          </button>

          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden pl-4 mt-1 space-y-1"
              >
                {dropdownItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-base"
                    onClick={() => {
                      setIsOpen(false);
                      setIsDropdownOpen(false);
                    }}
                  >
                    {item.name}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <a
          href="/contact"
          className="block w-full text-center mt-2 bg-blue-600 text-white px-3 py-2 rounded-md text-base font-medium hover:bg-blue-700"
          onClick={() => setIsOpen(false)}
        >
          Contact Us
        </a>
      </div>
    </motion.div>
  )}
</AnimatePresence>

          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
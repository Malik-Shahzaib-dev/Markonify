
'use client';

import Image from 'next/image';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPinterestP } from 'react-icons/fa';
import Link from 'next/link';
import type { Service, Blog, Social } from '@/types/navigation';
import data from '@/data/data.json'
import Markonify from '@/public/markonify.png'

// Footer Component
const Footer = () => {
  // Data
 const { services, blogs, socials } = data;
 const socialIconMap: Record<string, JSX.Element> = {
  Facebook: <FaFacebookF className="text-white" />,
  Instagram: <FaInstagram className="text-white" />,
  LinkedIn: <FaLinkedinIn className="text-white" />,
  Pinterest: <FaPinterestP className="text-red-600" />,
};
  return (
    <footer className="bg-gradient-to-r from-[var(--markoni)] via-blue-900 to-[var(--markoni)] text-white py-10 px-6 md:px-12 lg:px-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Logo & Description */}
        <div>
          <Image
            src={Markonify} // Replace with your actual logo path
            alt="Markonify Logo"
            width={80}
            height={80}
            className="mb-4"
          />
          <p className="text-sm mb-2">
            Full-Stack Digital Marketing Agency
          </p>
          <p className="text-sm mb-2">
            Igniting Brands | Driving Results
          </p>
          <p className="text-xs">
            SMM | SEO | Web Development | Graphics | Video
          </p>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-bold text-lg mb-4">Services</h3>
          <ul className="space-y-2">
            {services.map((service, index) => (
              <li key={index}>
                <Link href="#" className="hover:underline">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="font-bold text-lg mb-4">Contact Us</h3>
          <p className="text-sm mb-4">
            Sarwar Market, Lane 22 Wafaqi Colony, Johar town, Lahore.
          </p>
          <p className="text-sm mb-4">+92 3441313133</p>
          <p className="text-sm mb-4">markonify@gmail.com</p>
         <div className="flex space-x-4">
            {(socials as Social[]).map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 w-10 h-10 rounded-full flex items-center justify-center transition"
                aria-label={social.name}
              >
                {socialIconMap[social.name]}
              </a>
            ))}
          </div>
        </div>

        {/* Latest Blogs */}
        <div>
          <h3 className="font-bold text-lg mb-4">Latest Blogs</h3>
          <ul className="space-y-3">
            {blogs.map((blog, index) => (
              <li key={index}>
                <Link
                  href={blog.href || '#'}
                  className="hover:underline text-sm leading-tight"
                >
                  {blog.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="mt-8 pt-4 border-t border-[var(--markoni)] text-center text-sm">
        <p>Copyright © 2025 Markonify.</p>
      </div>
    </footer>
  );
};

export default Footer;
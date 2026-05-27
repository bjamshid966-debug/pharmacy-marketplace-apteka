'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className='bg-gradient-to-t from-slate-950 to-slate-900 text-white mt-20 pt-16 pb-8'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-12'>
          {/* Brand */}
          <div>
            <div className='flex items-center gap-2 mb-4'>
              <div className='w-10 h-10 bg-gradient-to-r from-blue-600 to-orange-500 rounded-lg flex items-center justify-center'>
                <span className='font-bold'>Rx</span>
              </div>
              <span className='font-bold text-lg'>PharmaHub</span>
            </div>
            <p className='text-slate-400 text-sm mb-4'>
              Your trusted online pharmacy marketplace for premium and affordable medicines worldwide.
            </p>
            <div className='flex gap-3'>
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <button
                  key={i}
                  className='p-2 hover:bg-white/10 rounded-lg transition group'
                >
                  <Icon className='w-5 h-5 group-hover:text-blue-400' />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className='font-semibold mb-4 text-lg'>Company</h3>
            <ul className='space-y-2'>
              {['About Us', 'Careers', 'Blog', 'Press'].map((item) => (
                <li key={item}>
                  <Link
                    href='#'
                    className='text-slate-400 hover:text-blue-400 transition text-sm'
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className='font-semibold mb-4 text-lg'>Support</h3>
            <ul className='space-y-2'>
              {['Help Center', 'Contact Us', 'FAQ', 'Shipping Info'].map((item) => (
                <li key={item}>
                  <Link
                    href='#'
                    className='text-slate-400 hover:text-blue-400 transition text-sm'
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className='font-semibold mb-4 text-lg'>Contact Info</h3>
            <ul className='space-y-3'>
              <li className='flex items-start gap-3'>
                <MapPin className='w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5' />
                <span className='text-slate-400 text-sm'>123 Healthcare Ave, Medical City</span>
              </li>
              <li className='flex items-start gap-3'>
                <Phone className='w-5 h-5 text-blue-400 flex-shrink-0' />
                <span className='text-slate-400 text-sm'>+1 (555) 123-4567</span>
              </li>
              <li className='flex items-start gap-3'>
                <Mail className='w-5 h-5 text-blue-400 flex-shrink-0' />
                <span className='text-slate-400 text-sm'>support@pharmahub.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className='border-t border-white/10 py-8'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm'>
            <p>&copy; 2024 PharmaHub. All rights reserved.</p>
            <div className='flex gap-6'>
              <Link href='#' className='hover:text-blue-400 transition'>
                Privacy Policy
              </Link>
              <Link href='#' className='hover:text-blue-400 transition'>
                Terms of Service
              </Link>
              <Link href='#' className='hover:text-blue-400 transition'>
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

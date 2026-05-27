'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useMedicineStore } from '@/store/medicines';
import { Search, ShoppingCart, User, Moon, Sun, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { cart, theme, toggleTheme, language, setLanguage } = useMedicineStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-xl bg-white/10 dark:bg-black/20 border-b border-white/20'
          : 'bg-transparent'
      }`}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-20'>
          <Link href='/' className='flex items-center gap-2 group'>
            <div className='w-10 h-10 bg-gradient-to-r from-blue-600 to-orange-500 rounded-lg flex items-center justify-center'>
              <span className='text-white font-bold'>Rx</span>
            </div>
            <span className='font-bold text-xl'>PharmaHub</span>
          </Link>

          <div className='hidden md:flex items-center gap-8'>
            {['Medicines', 'Categories', 'Brands', 'Contact'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className='text-sm font-medium hover:text-blue-600 transition'
              >
                {item}
              </Link>
            ))}
          </div>

          <div className='flex items-center gap-4'>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className='text-xs px-2 py-1 rounded bg-white/10 border border-white/20 cursor-pointer'
            >
              <option value='ru'>РУ</option>
              <option value='en'>EN</option>
              <option value='uz'>УЗ</option>
            </select>

            <button
              onClick={toggleTheme}
              className='p-2 hover:bg-white/10 rounded-lg transition'
            >
              {theme === 'light' ? <Moon className='w-5 h-5' /> : <Sun className='w-5 h-5 text-yellow-400' />}
            </button>

            <button className='hidden sm:flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded-lg transition'>
              <User className='w-5 h-5' />
            </button>

            <Link href='/cart' className='relative p-2 hover:bg-white/10 rounded-lg transition'>
              <ShoppingCart className='w-5 h-5' />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className='absolute -top-2 -right-2 w-5 h-5 bg-orange-500 rounded-full text-xs font-bold text-white flex items-center justify-center'
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className='md:hidden p-2 hover:bg-white/10 rounded-lg transition'
            >
              {mobileMenuOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

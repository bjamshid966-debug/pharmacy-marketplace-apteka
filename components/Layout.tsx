'use client';

import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useMedicineStore } from '@/store/medicines';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { theme } = useMedicineStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className='min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300'>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

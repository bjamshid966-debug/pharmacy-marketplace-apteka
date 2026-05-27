'use client';

import React from 'react';
import { CATEGORIES } from '@/data/medicines';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CategoriesSection() {
  return (
    <section className='py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className='text-center mb-12'
      >
        <h2 className='text-4xl font-bold mb-4'>Medicine Categories</h2>
        <p className='text-slate-600 dark:text-slate-400 max-w-2xl mx-auto'>
          Explore our comprehensive collection of medicines organized by category
        </p>
      </motion.div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
        {CATEGORIES.map((category, i) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className='group cursor-pointer'
          >
            <Link href={`/categories/${category.name.toLowerCase()}`}>
              <div className='relative overflow-hidden rounded-2xl backdrop-blur-sm bg-gradient-to-br from-white/20 to-white/5 dark:from-white/5 dark:to-white/10 border border-white/20 group-hover:border-blue-500/50 p-8 h-full transition-all duration-300'>
                {/* Glow effect */}
                <div className='absolute inset-0 bg-gradient-to-br from-blue-600/0 to-orange-500/0 group-hover:from-blue-600/10 group-hover:to-orange-500/10 transition-all duration-300'></div>

                <div className='relative z-10 text-center h-full flex flex-col items-center justify-center gap-4'>
                  <span className='text-6xl'>{category.emoji}</span>
                  <h3 className='font-semibold text-xl group-hover:text-blue-600 transition'>
                    {category.name}
                  </h3>
                  <p className='text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300'>
                    Browse selection
                  </p>
                </div>

                {/* Hover border animation */}
                <div className='absolute inset-0 border-2 border-transparent group-hover:border-blue-500/50 rounded-2xl transition-all duration-300'></div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

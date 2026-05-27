'use client';

import React, { useState } from 'react';
import { MEDICINES_DATA } from '@/data/medicines';
import MedicineCard from '@/components/MedicineCard';
import { motion } from 'framer-motion';

export default function MedicinesSection() {
  const [sortBy, setSortBy] = useState<string>('newest');

  const sortedMedicines = [...MEDICINES_DATA].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'discount':
        return b.discount - a.discount;
      default:
        return 0;
    }
  });

  return (
    <section className='py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className='mb-12'
      >
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6'>
          <div>
            <h2 className='text-4xl font-bold mb-2'>Featured Medicines</h2>
            <p className='text-slate-600 dark:text-slate-400'>
              From luxury pharmaceuticals to affordable options
            </p>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className='px-4 py-2 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 focus:border-blue-500 focus:outline-none cursor-pointer'
          >
            <option value='newest'>Newest</option>
            <option value='price-asc'>Price: Low to High</option>
            <option value='price-desc'>Price: High to Low</option>
            <option value='rating'>Highest Rated</option>
            <option value='discount'>Biggest Discount</option>
          </select>
        </div>
      </motion.div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
        {sortedMedicines.map((medicine) => (
          <MedicineCard key={medicine.id} medicine={medicine} />
        ))}
      </div>
    </section>
  );
}

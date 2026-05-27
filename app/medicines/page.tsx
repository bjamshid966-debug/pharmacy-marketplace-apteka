'use client';

import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { MEDICINES_DATA } from '@/data/medicines';
import MedicineCard from '@/components/MedicineCard';
import { motion } from 'framer-motion';
import { Filter, X } from 'lucide-react';

export default function MedicinesPage() {
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<string>('newest');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 4000000]);

  const categories = ['Premium', 'Expensive', 'Moderate', 'Budget'];

  let filtered = MEDICINES_DATA.filter((m) => {
    if (categoryFilter && m.category !== categoryFilter) return false;
    if (m.price < priceRange[0] || m.price > priceRange[1]) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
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
    <Layout>
      <div className='pt-24 pb-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className='mb-8'
          >
            <h1 className='text-4xl font-bold mb-2'>All Medicines</h1>
            <p className='text-slate-600 dark:text-slate-400'>
              Explore {sorted.length} premium and affordable medicines from global brands
            </p>
          </motion.div>

          {/* Filters and Results */}
          <div className='grid grid-cols-1 lg:grid-cols-4 gap-8'>
            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}
            >
              <div className='sticky top-24 space-y-6'>
                <div className='flex items-center justify-between lg:hidden mb-4'>
                  <h3 className='font-semibold flex items-center gap-2'>
                    <Filter className='w-5 h-5' />
                    Filters
                  </h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className='p-1 hover:bg-white/10 rounded'
                  >
                    <X className='w-5 h-5' />
                  </button>
                </div>

                {/* Category Filter */}
                <div className='backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 rounded-lg p-4'>
                  <h3 className='font-semibold mb-4'>Category</h3>
                  <div className='space-y-2'>
                    <button
                      onClick={() => setCategoryFilter('')}
                      className={`w-full text-left px-3 py-2 rounded-lg transition ${
                        !categoryFilter
                          ? 'bg-blue-600 text-white'
                          : 'hover:bg-white/10'
                      }`}
                    >
                      All Categories
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategoryFilter(cat)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition ${
                          categoryFilter === cat
                            ? 'bg-blue-600 text-white'
                            : 'hover:bg-white/10'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className='backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 rounded-lg p-4'>
                  <h3 className='font-semibold mb-4'>Price Range</h3>
                  <div className='space-y-2'>
                    <div>
                      <label className='text-sm text-slate-600 dark:text-slate-400'>
                        Min: {(priceRange[0] / 1000).toFixed(0)}k
                      </label>
                      <input
                        type='range'
                        min='0'
                        max='4000000'
                        step='100000'
                        value={priceRange[0]}
                        onChange={(e) =>
                          setPriceRange([
                            parseInt(e.target.value),
                            priceRange[1],
                          ])
                        }
                        className='w-full'
                      />
                    </div>
                    <div>
                      <label className='text-sm text-slate-600 dark:text-slate-400'>
                        Max: {(priceRange[1] / 1000).toFixed(0)}k
                      </label>
                      <input
                        type='range'
                        min='0'
                        max='4000000'
                        step='100000'
                        value={priceRange[1]}
                        onChange={(e) =>
                          setPriceRange([
                            priceRange[0],
                            parseInt(e.target.value),
                          ])
                        }
                        className='w-full'
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Results */}
            <div className='lg:col-span-3'>
              {/* Sort and View Controls */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className='flex items-center justify-between mb-6 flex-wrap gap-4'
              >
                <p className='text-sm text-slate-600 dark:text-slate-400'>
                  Showing {sorted.length} results
                </p>

                <div className='flex items-center gap-4 flex-wrap'>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className='lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition'
                  >
                    <Filter className='w-4 h-4' />
                    Filters
                  </button>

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

              {/* Grid */}
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                {sorted.map((medicine, i) => (
                  <motion.div
                    key={medicine.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <MedicineCard medicine={medicine} />
                  </motion.div>
                ))}
              </div>

              {sorted.length === 0 && (
                <div className='text-center py-12'>
                  <p className='text-slate-600 dark:text-slate-400'>
                    No medicines found matching your filters
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

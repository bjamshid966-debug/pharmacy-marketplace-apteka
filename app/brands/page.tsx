'use client';

import React from 'react';
import Layout from '@/components/Layout';
import { BRANDS, MEDICINES_DATA } from '@/data/medicines';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function BrandsPage() {
  const brandsWithMedicines = BRANDS.map((brand) => ({
    name: brand,
    count: MEDICINES_DATA.filter((m) => m.brand === brand).length,
  }));

  return (
    <Layout>
      <div className='pt-24 pb-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className='text-center mb-12'
          >
            <h1 className='text-4xl font-bold mb-4'>Our Brands</h1>
            <p className='text-slate-600 dark:text-slate-400 max-w-2xl mx-auto'>
              Explore medicines from {BRANDS.length}+ trusted pharmaceutical brands
            </p>
          </motion.div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {brandsWithMedicines.map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5 }}
              >
                <Link href={`/brands/${brand.name.toLowerCase()}`}>
                  <div className='cursor-pointer backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 hover:border-blue-500/50 rounded-xl p-6 h-full transition-all duration-300 hover:shadow-glow group'>
                    <div className='text-center'>
                      <div className='w-16 h-16 mx-auto mb-4 rounded-lg bg-gradient-to-br from-blue-600 to-orange-500 flex items-center justify-center text-2xl font-bold text-white group-hover:scale-110 transition-transform'>
                        {brand.name[0]}
                      </div>
                      <h3 className='font-bold text-lg mb-2 group-hover:text-blue-600 transition'>
                        {brand.name}
                      </h3>
                      <p className='text-sm text-slate-600 dark:text-slate-400'>
                        {brand.count} products
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

'use client';

import React from 'react';
import Layout from '@/components/Layout';
import { CATEGORIES, MEDICINES_DATA } from '@/data/medicines';
import MedicineCard from '@/components/MedicineCard';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function CategoriesPage() {
  const params = useParams();
  const categoryName = params?.name as string;
  const decodedCategory = categoryName ? decodeURIComponent(categoryName) : '';

  const category = CATEGORIES.find(
    (c) => c.name.toLowerCase() === decodedCategory.toLowerCase()
  );

  const medicinesInCategory = MEDICINES_DATA.filter(
    (m) => m.category.toLowerCase() === decodedCategory.toLowerCase()
  );

  if (!category) {
    return (
      <Layout>
        <div className='min-h-screen flex items-center justify-center'>
          <div className='text-center'>
            <h1 className='text-3xl font-bold mb-2'>Category not found</h1>
            <Link href='/medicines' className='text-blue-600 hover:text-blue-700'>
              Back to medicines
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className='pt-24 pb-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className='mb-12'
          >
            <div className='flex items-center gap-4 mb-4'>
              <span className='text-5xl'>{category.emoji}</span>
              <h1 className='text-4xl font-bold'>{category.name} Medicines</h1>
            </div>
            <p className='text-slate-600 dark:text-slate-400'>
              Showing {medicinesInCategory.length} products in {category.name}
            </p>
          </motion.div>

          {/* All Medicines in Category */}
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {medicinesInCategory.length > 0 ? (
              medicinesInCategory.map((medicine, i) => (
                <motion.div
                  key={medicine.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <MedicineCard medicine={medicine} />
                </motion.div>
              ))
            ) : (
              <div className='col-span-full text-center py-12'>
                <p className='text-slate-600 dark:text-slate-400'>
                  No medicines found in this category
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

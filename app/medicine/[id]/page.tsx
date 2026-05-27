'use client';

import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { MEDICINES_DATA } from '@/data/medicines';
import { useMedicineStore } from '@/store/medicines';
import { Heart, ShoppingCart, Star, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function MedicineDetailPage() {
  const params = useParams();
  const medicineId = params?.id as string;
  const [quantity, setQuantity] = useState(1);

  const medicine = MEDICINES_DATA.find((m) => m.id === medicineId);
  const { addToCart, addToFavorites, removeFromFavorites, favorites } = useMedicineStore();

  if (!medicine) {
    return (
      <Layout>
        <div className='min-h-screen flex items-center justify-center'>
          <div className='text-center'>
            <h1 className='text-3xl font-bold mb-2'>Medicine not found</h1>
            <Link href='/medicines' className='text-blue-600 hover:text-blue-700'>
              Back to medicines
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const isFavorited = favorites.some((fav) => fav.id === medicine.id);
  const relatedMedicines = MEDICINES_DATA.filter(
    (m) => m.category === medicine.category && m.id !== medicine.id
  ).slice(0, 4);

  return (
    <Layout>
      <div className='pt-24 pb-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className='flex items-center gap-2 mb-8 text-sm'
          >
            <Link href='/' className='text-slate-600 dark:text-slate-400 hover:text-blue-600'>
              Home
            </Link>
            <span>/</span>
            <Link href='/medicines' className='text-slate-600 dark:text-slate-400 hover:text-blue-600'>
              Medicines
            </Link>
            <span>/</span>
            <span className='text-slate-900 dark:text-white'>{medicine.name}</span>
          </motion.div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className='relative'
            >
              <div className='sticky top-24 backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 rounded-2xl p-8 flex items-center justify-center min-h-96'>
                <img
                  src={medicine.image}
                  alt={medicine.name}
                  className='max-w-xs h-96 object-cover rounded-lg'
                />
                {medicine.discount > 0 && (
                  <div className='absolute top-4 right-4 bg-orange-500 text-white px-4 py-2 rounded-full font-bold'>
                    -{medicine.discount}%
                  </div>
                )}
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className='space-y-6'
            >
              <div>
                <p className='text-sm text-blue-600 font-semibold mb-2'>{medicine.brand}</p>
                <h1 className='text-4xl font-bold mb-2'>{medicine.name}</h1>
                <div className='flex items-center gap-4 mb-4'>
                  <div className='flex items-center gap-1'>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(medicine.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-slate-400'
                        }`}
                      />
                    ))}
                  </div>
                  <span className='text-sm text-slate-600'>({medicine.reviews} reviews)</span>
                </div>
              </div>

              {/* Price */}
              <div className='space-y-2'>
                <div className='flex items-baseline gap-4'>
                  <span className='text-5xl font-bold text-blue-600'>
                    {(medicine.price / 1000).toFixed(0)}k
                  </span>
                  {medicine.oldPrice && (
                    <span className='text-2xl text-slate-500 line-through'>
                      {(medicine.oldPrice / 1000).toFixed(0)}k
                    </span>
                  )}
                </div>
                <p className='text-green-500 font-semibold'>
                  Save {((medicine.oldPrice - medicine.price) / 1000).toFixed(0)}k
                </p>
              </div>

              {/* Stock Status */}
              <div className='flex items-center gap-2 py-3 px-4 rounded-lg bg-green-500/10 border border-green-500/30'>
                <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                <span className='text-green-600 font-semibold'>
                  {medicine.stock} in stock
                </span>
              </div>

              {/* Details */}
              <div className='grid grid-cols-2 gap-4'>
                {[
                  { label: 'Form', value: medicine.form },
                  { label: 'Dosage', value: medicine.dosage },
                  { label: 'Origin', value: medicine.country },
                  { label: 'Active Substance', value: medicine.activeSubstance },
                ].map((detail, i) => (
                  <div key={i} className='backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 rounded-lg p-4'>
                    <p className='text-xs text-slate-600 dark:text-slate-400 mb-1'>
                      {detail.label}
                    </p>
                    <p className='font-semibold'>{detail.value}</p>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className='space-y-4 pt-6'>
                <div className='flex gap-4'>
                  <div className='flex items-center border border-white/20 rounded-lg'>
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className='px-4 py-2 hover:bg-white/10 transition'
                    >
                      −
                    </button>
                    <span className='px-6 font-semibold'>{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className='px-4 py-2 hover:bg-white/10 transition'
                    >
                      +
                    </button>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => addToCart(medicine, quantity)}
                    className='flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition-all'
                  >
                    <ShoppingCart className='w-5 h-5' />
                    Add to Cart
                  </motion.button>

                  <button
                    onClick={() =>
                      isFavorited
                        ? removeFromFavorites(medicine.id)
                        : addToFavorites(medicine)
                    }
                    className='px-4 py-3 border border-white/20 hover:border-red-500/50 text-red-500 hover:bg-red-500/10 rounded-lg transition'
                  >
                    <Heart
                      className={`w-6 h-6 ${isFavorited ? 'fill-current' : ''}`}
                    />
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className='space-y-6 pt-6 border-t border-white/10'>
                <div>
                  <h3 className='font-bold text-lg mb-3'>Description</h3>
                  <p className='text-slate-600 dark:text-slate-400 leading-relaxed'>
                    {medicine.description}
                  </p>
                </div>

                <div>
                  <h3 className='font-bold text-lg mb-3'>Instructions</h3>
                  <p className='text-slate-600 dark:text-slate-400 leading-relaxed'>
                    {medicine.instructions}
                  </p>
                </div>

                <div>
                  <h3 className='font-bold text-lg mb-3'>Contraindications</h3>
                  <ul className='space-y-2'>
                    {medicine.contraindications.map((item, i) => (
                      <li key={i} className='flex items-start gap-2'>
                        <span className='text-red-500 font-bold'>•</span>
                        <span className='text-slate-600 dark:text-slate-400'>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Related Medicines */}
          {relatedMedicines.length > 0 && (
            <div className='mt-20'>
              <h2 className='text-3xl font-bold mb-8'>Related Medicines</h2>
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                {relatedMedicines.map((med, i) => (
                  <motion.div
                    key={med.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link href={`/medicine/${med.id}`}>
                      <div className='group cursor-pointer backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 hover:border-blue-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-glow'>
                        <div className='relative h-48 overflow-hidden'>
                          <img
                            src={med.image}
                            alt={med.name}
                            className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'
                          />
                        </div>
                        <div className='p-4'>
                          <p className='text-xs text-slate-500 mb-1'>{med.brand}</p>
                          <h3 className='font-semibold text-sm line-clamp-2 mb-2'>
                            {med.name}
                          </h3>
                          <div className='flex justify-between items-center'>
                            <span className='font-bold text-blue-600'>
                              {(med.price / 1000).toFixed(0)}k
                            </span>
                            <span className='text-xs bg-orange-500 text-white px-2 py-1 rounded'>
                              -{med.discount}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

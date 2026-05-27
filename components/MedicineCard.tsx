'use client';

import React from 'react';
import Link from 'next/link';
import { Medicine, useMedicineStore } from '@/store/medicines';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface MedicineCardProps {
  medicine: Medicine;
}

export default function MedicineCard({ medicine }: MedicineCardProps) {
  const { addToCart, addToFavorites, removeFromFavorites, favorites } = useMedicineStore();
  const isFavorited = favorites.some((fav) => fav.id === medicine.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className='group relative overflow-hidden rounded-2xl backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 hover:border-blue-500/50 transition-all duration-300'
    >
      {/* Image Container */}
      <div className='relative w-full h-48 overflow-hidden bg-gradient-to-br from-blue-50 to-orange-50 dark:from-slate-800 dark:to-slate-900'>
        <img
          src={medicine.image}
          alt={medicine.name}
          className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'
        />
        {medicine.discount > 0 && (
          <div className='absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold'>
            -{medicine.discount}%
          </div>
        )}
        {medicine.stock < 20 && medicine.stock > 0 && (
          <div className='absolute bottom-3 left-3 bg-orange-500/90 text-white px-2 py-1 rounded text-xs font-semibold'>
            Only {medicine.stock} left
          </div>
        )}
      </div>

      {/* Content */}
      <div className='p-4'>
        <p className='text-xs text-slate-500 dark:text-slate-400 mb-1'>{medicine.brand}</p>
        <h3 className='font-semibold text-sm line-clamp-2 mb-2 group-hover:text-blue-600 transition'>
          {medicine.name}
        </h3>

        {/* Rating */}
        <div className='flex items-center gap-2 mb-3'>
          <div className='flex text-yellow-400'>
            {[...Array(5)].map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
          <span className='text-xs text-slate-500'>({medicine.reviews})</span>
        </div>

        {/* Price */}
        <div className='mb-4'>
          <div className='flex items-baseline gap-2'>
            <span className='text-lg font-bold text-blue-600'>
              {(medicine.price / 1000).toFixed(0)}k
            </span>
            {medicine.oldPrice && (
              <span className='text-xs text-slate-500 line-through'>
                {(medicine.oldPrice / 1000).toFixed(0)}k
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className='space-y-2'>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => addToCart(medicine, 1)}
            className='w-full py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition-all'
          >
            <ShoppingCart className='w-4 h-4' />
            Add to Cart
          </motion.button>

          <div className='flex gap-2'>
            <button
              onClick={() =>
                isFavorited ? removeFromFavorites(medicine.id) : addToFavorites(medicine)
              }
              className='flex-1 py-2 border border-white/20 hover:border-red-500/50 text-red-500 hover:bg-red-500/10 rounded-lg transition flex items-center justify-center'
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
            <Link
              href={`/medicine/${medicine.id}`}
              className='flex-1 py-2 border border-white/20 hover:border-blue-500/50 text-blue-600 hover:bg-blue-500/10 rounded-lg transition flex items-center justify-center'
            >
              <Eye className='w-4 h-4' />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

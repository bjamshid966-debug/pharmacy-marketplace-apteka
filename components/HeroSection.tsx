'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden pt-20'>
      {/* Animated background */}
      <div className='absolute inset-0 -z-10'>
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse'></div>
        <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse animation-delay-2000'></div>
        <div className='absolute top-1/2 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl'></div>
      </div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className='mb-6'
            >
              <span className='inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-600 text-sm font-semibold'>
                ✨ Future of Healthcare
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className='text-5xl lg:text-7xl font-bold mb-6 leading-tight'
            >
              <span className='bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent'>
                Premium Medicine
              </span>
              <br />
              <span>Marketplace</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className='text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-lg'
            >
              Access the world's finest pharmaceuticals from luxury brands to budget-friendly options. Compare, order, and get delivered in hours.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className='flex flex-col sm:flex-row gap-4'
            >
              <Link
                href='/medicines'
                className='px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold rounded-xl transition-all hover:shadow-glow inline-block text-center'
              >
                Browse Medicines
              </Link>
              <button className='px-8 py-4 border-2 border-blue-600/50 hover:border-blue-600 text-blue-600 hover:bg-blue-600/10 font-semibold rounded-xl transition-all'>
                View Catalog
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className='grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/10'
            >
              {[
                { label: 'Medicines', value: '50K+' },
                { label: 'Brands', value: '5K+' },
                { label: 'Users', value: '2M+' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className='text-2xl font-bold text-blue-600'>{stat.value}</div>
                  <div className='text-sm text-slate-600 dark:text-slate-400'>{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - 3D Medicine Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className='relative h-full min-h-96 lg:min-h-screen'
          >
            <div className='absolute inset-0 flex items-center justify-center'>
              {/* Floating pills animation */}
              <div className='relative w-64 h-64'>
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -20, 0],
                      x: [0, Math.cos((i * Math.PI) / 2) * 30, 0],
                    }}
                    transition={{
                      duration: 4 + i,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`absolute w-20 h-20 rounded-full blur-sm ${
                      i % 2 === 0
                        ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                        : 'bg-gradient-to-br from-orange-500 to-orange-600'
                    }`}
                    style={{
                      top: `${Math.sin((i * Math.PI) / 2) * 80}px`,
                      left: `${Math.cos((i * Math.PI) / 2) * 80}px`,
                      opacity: 0.6,
                    }}
                  ></motion.div>
                ))}

                {/* Center glow */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className='absolute inset-0 bg-gradient-to-r from-blue-600 to-orange-500 rounded-full blur-2xl opacity-30'
                ></motion.div>

                {/* Center icon */}
                <div className='absolute inset-0 flex items-center justify-center'>
                  <div className='text-6xl'>💊</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

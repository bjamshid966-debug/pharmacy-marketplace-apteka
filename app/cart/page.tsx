'use client';

import React from 'react';
import Layout from '@/components/Layout';
import { useMedicineStore } from '@/store/medicines';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity } = useMedicineStore();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  return (
    <Layout>
      <div className='pt-24 pb-12 min-h-screen'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className='text-4xl font-bold mb-8'
          >
            Shopping Cart
          </motion.h1>

          {cart.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className='text-center py-20'
            >
              <div className='text-6xl mb-4'>🛒</div>
              <h2 className='text-2xl font-bold mb-2'>Your cart is empty</h2>
              <p className='text-slate-600 dark:text-slate-400 mb-6'>
                Add some medicines to get started
              </p>
              <Link
                href='/medicines'
                className='inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl hover:shadow-glow transition'
              >
                Continue Shopping
              </Link>
            </motion.div>
          ) : (
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
              {/* Cart Items */}
              <div className='lg:col-span-2 space-y-4'>
                {cart.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className='backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 rounded-xl p-4 flex gap-4'
                  >
                    {/* Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className='w-24 h-24 object-cover rounded-lg'
                    />

                    {/* Details */}
                    <div className='flex-1'>
                      <h3 className='font-semibold mb-1'>{item.name}</h3>
                      <p className='text-sm text-slate-600 dark:text-slate-400 mb-2'>
                        {item.brand}
                      </p>
                      <p className='font-bold text-blue-600'>
                        {(item.price / 1000).toFixed(0)}k
                      </p>
                    </div>

                    {/* Quantity */}
                    <div className='flex items-center gap-2 bg-white/10 rounded-lg p-1'>
                      <button
                        onClick={() =>
                          updateCartQuantity(item.id, Math.max(1, item.quantity - 1))
                        }
                        className='p-1 hover:bg-white/20 rounded transition'
                      >
                        <Minus className='w-4 h-4' />
                      </button>
                      <span className='px-2 font-semibold'>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity + 1)
                        }
                        className='p-1 hover:bg-white/20 rounded transition'
                      >
                        <Plus className='w-4 h-4' />
                      </button>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className='p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition'
                    >
                      <Trash2 className='w-5 h-5' />
                    </button>
                  </motion.div>
                ))}
              </div>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className='backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 rounded-xl p-6 h-fit sticky top-24'
              >
                <h3 className='font-bold text-lg mb-4'>Order Summary</h3>

                <div className='space-y-3 mb-4 pb-4 border-b border-white/10'>
                  <div className='flex justify-between text-sm'>
                    <span>Subtotal</span>
                    <span>{(subtotal / 1000).toFixed(0)}k</span>
                  </div>
                  <div className='flex justify-between text-sm'>
                    <span>Tax (10%)</span>
                    <span>{(tax / 1000).toFixed(0)}k</span>
                  </div>
                  <div className='flex justify-between text-sm'>
                    <span>Shipping</span>
                    <span className='text-green-400'>Free</span>
                  </div>
                </div>

                <div className='flex justify-between font-bold text-lg mb-6'>
                  <span>Total</span>
                  <span className='text-blue-600'>{(total / 1000).toFixed(0)}k</span>
                </div>

                <button className='w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-glow'>
                  Proceed to Checkout
                  <ArrowRight className='w-4 h-4' />
                </button>

                <Link
                  href='/medicines'
                  className='w-full mt-3 py-3 text-center border border-white/20 hover:border-blue-500 text-blue-600 font-semibold rounded-xl hover:bg-blue-500/10 transition'
                >
                  Continue Shopping
                </Link>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

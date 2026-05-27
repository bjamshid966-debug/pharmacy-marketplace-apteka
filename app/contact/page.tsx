'use client';

import React from 'react';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <Layout>
      <div className='pt-24 pb-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className='text-center mb-12'
          >
            <h1 className='text-4xl font-bold mb-4'>Contact Us</h1>
            <p className='text-slate-600 dark:text-slate-400 max-w-2xl mx-auto'>
              Have questions? We're here to help. Get in touch with our support team.
            </p>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-12'>
            {[
              {
                icon: Phone,
                title: 'Phone',
                details: ['+1 (555) 123-4567', 'Available 24/7'],
              },
              {
                icon: Mail,
                title: 'Email',
                details: ['support@pharmahub.com', 'Response within 2 hours'],
              },
              {
                icon: MapPin,
                title: 'Address',
                details: ['123 Healthcare Ave', 'Medical City, US'],
              },
              {
                icon: Clock,
                title: 'Hours',
                details: ['Mon-Fri: 9AM - 9PM', 'Sat-Sun: 10AM - 6PM'],
              },
            ].map((contact, i) => {
              const Icon = contact.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className='backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 rounded-xl p-6 hover:border-blue-500/50 transition'
                >
                  <Icon className='w-8 h-8 text-blue-600 mb-4' />
                  <h3 className='font-bold text-lg mb-2'>{contact.title}</h3>
                  {contact.details.map((detail, j) => (
                    <p
                      key={j}
                      className='text-slate-600 dark:text-slate-400 text-sm'
                    >
                      {detail}
                    </p>
                  ))}
                </motion.div>
              );
            })}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='max-w-2xl mx-auto backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20 rounded-xl p-8'
          >
            <h2 className='text-2xl font-bold mb-6'>Send us a message</h2>
            <form className='space-y-4'>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <input
                  type='text'
                  placeholder='Your Name'
                  className='px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition'
                />
                <input
                  type='email'
                  placeholder='Your Email'
                  className='px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition'
                />
              </div>
              <input
                type='text'
                placeholder='Subject'
                className='w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition'
              />
              <textarea
                placeholder='Message'
                rows={5}
                className='w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-blue-500 focus:outline-none transition resize-none'
              ></textarea>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type='submit'
                className='w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold rounded-lg transition-all'
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}

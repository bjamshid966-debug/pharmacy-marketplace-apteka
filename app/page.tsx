'use client';

import React from 'react';
import Layout from '@/components/Layout';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import MedicinesSection from '@/components/MedicinesSection';

export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <CategoriesSection />
      <MedicinesSection />
    </Layout>
  );
}

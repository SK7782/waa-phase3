// ============================================================
// 1. ADDITIONAL IMPLEMENTATION FILES
// ============================================================

// ========================================
// File: src/app/page.tsx (Home Page Component)
// ========================================

import { Suspense } from 'react';
import { getBranding } from '@/lib/branding';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { StatsSection } from '@/components/home/StatsSection';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';

export default async function HomePage() {
  const branding = await getBranding();

  return (
    <div className="min-h-screen">
      <Navigation branding={branding} />
      <Suspense fallback={<div className="h-[600px] bg-gradient-to-br from-blue-600 to-purple-600" />}>
        <HeroSection branding={branding} />
      </Suspense>
      <FeaturesSection />
      <StatsSection branding={branding} />
      <Footer />
    </div>
  );
}

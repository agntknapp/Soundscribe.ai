'use client';

import { useState } from 'react';
import { supabase } from '../../../shared/utils/client';   // fixed import
import { useUserInfo } from '../../hooks/useUserInfo';
import '../../styles/home-page.css';
import Header from './header/header';
import { HeroSection } from './hero-section/hero-section';
import { Pricing } from './pricing/pricing';
import { HomePageBackground } from '../gradients/home-page-background';
import { Footer } from './footer/footer';

export function HomePage() {
  const { user } = useUserInfo(supabase);
  const [country, setCountry] = useState('US');

  return (
    <div>
      <HomePageBackground />
      <Header user={user} />
      <HeroSection />
      <Pricing country={country} />
      <Footer />
    </div>
  );
}

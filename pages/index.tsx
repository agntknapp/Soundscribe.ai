import { GetServerSideProps } from 'next';
import { useState } from 'react';
import { User } from '@supabase/supabase-js';
import Header from '@/frontend/components/home/header/header';
import { HeroSection } from '@/frontend/components/home/hero-section/hero-section';
import { Pricing } from '@/frontend/components/home/pricing/pricing';
import { HomePageBackground } from '@/frontend/components/gradients/home-page-background';
import { Footer } from '@/frontend/components/home/footer/footer';
import '@/frontend/styles/home-page.css';
import { getSession } from '@/auth/pages-router';

interface HomeProps {
  user: User | null;
  country: string;
}

export default function Home({ user, country }: HomeProps) {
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

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Get user session
  const session = await getSession(context.req, context.res);

  // Get user's country from headers for localized pricing
  const country = context.req.headers['cf-ipcountry'] || 'US';

  return {
    props: {
      user: session?.user || null,
      country: typeof country === 'string' ? country : 'US',
    },
  };
};

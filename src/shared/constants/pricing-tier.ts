export interface Tier {
  name: string;
  id: 'starter' | 'pro' | 'advanced';
  icon: string;
  description: string;
  features: string[];
  featured: boolean;
  priceId?: Record<string, string>;
}

export const PricingTier: Tier[] = [
  {
    name: 'Free',
    id: 'starter',
    icon: '/assets/icons/price-tiers/free-icon.svg',
    description: 'Perfect for getting started with basic audio transcription and editing.',
    features: ['5 hours of transcription', 'Basic audio editing', 'Export to MP3 and WAV'],
    featured: false,
    priceId: {
      month: process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_FREE_MONTHLY || '',
      year: process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_FREE_YEARLY || ''
    },
  },
  {
    name: 'Pro',
    id: 'pro',
    icon: '/assets/icons/price-tiers/basic-icon.svg',
    description: 'Advanced features for content creators and professionals.',
    features: ['Unlimited transcription', 'Advanced audio editing', 'Noise reduction', 'Everything in Free'],
    featured: true,
    priceId: {
      month: process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_MONTHLY || '',
      year: process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_YEARLY || ''
    },
  },
  {
    name: 'Enterprise',
    id: 'advanced',
    icon: '/assets/icons/price-tiers/pro-icon.svg',
    description: 'Complete solution for teams and organizations with advanced needs.',
    features: [
      'Team collaboration',
      'API access',
      'Priority support',
      'Custom integrations',
      'Everything in Pro',
    ],
    featured: false,
  },
];

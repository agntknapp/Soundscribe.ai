"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const pricingTiers = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Try before you buy',
    features: [
      '30 minutes transcription',
      'Basic formats (SRT, VTT)',
      'Email support',
    ],
    cta: 'Start Free',
    href: '/login',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/mo',
    description: 'For serious creators',
    features: [
      '10 hours/month transcription',
      'All formats + translations',
      'Priority support',
      'API access',
      'Custom branding',
    ],
    cta: 'Start Pro',
    href: '/pricing',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For teams & agencies',
    features: [
      'Unlimited transcription',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantees',
    ],
    cta: 'Contact Sales',
    href: '/contact',
    featured: false,
  },
];

export function Pricing() {
  return (
    <section className="relative py-32 px-4 bg-zinc-950">
      {/* Section Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4"
        >
          Simple Pricing
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-zinc-400"
        >
          Start free. Scale when you're ready.
        </motion.p>
      </div>

      {/* Pricing Cards - Exact Glassmorphism Pattern */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {pricingTiers.map((tier, index) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className={`relative ${tier.featured ? 'md:scale-105 z-10' : ''}`}
          >
            {/* Glassmorphism Card - Exact Pattern */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/30 p-8 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-zinc-900/40 h-full flex flex-col">
              {/* Inner Gradient Glow for depth */}
              <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

              {/* Featured Badge */}
              {tier.featured && (
                <div className="absolute -top-px left-1/2 -translate-x-1/2">
                  <div className="px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-lg font-medium text-zinc-100">{tier.name}</h3>

                <div className="mt-4 flex items-baseline text-zinc-100">
                  <span className="text-5xl font-bold tracking-tight">{tier.price}</span>
                  {tier.period && (
                    <span className="ml-1 text-xl font-semibold text-zinc-400">{tier.period}</span>
                  )}
                </div>

                <p className="mt-3 text-sm text-zinc-400">{tier.description}</p>

                {/* Features */}
                <ul className="mt-8 space-y-3 flex-grow">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                      <svg
                        className="w-5 h-5 text-indigo-400 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  href={tier.href}
                  className={`
                    mt-8 w-full py-3 px-6 rounded-xl text-center font-semibold
                    transition-all duration-200
                    ${
                      tier.featured
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg hover:shadow-indigo-500/50 hover:scale-[1.02]'
                        : 'bg-white/5 text-zinc-100 hover:bg-white/10 border border-white/10'
                    }
                  `}
                >
                  {tier.cta}
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Note */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center mt-12 text-sm text-zinc-500"
      >
        All plans include 14-day free trial. Cancel anytime.
      </motion.div>
    </section>
  );
}

"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for trying out Soundscribe',
    features: [
      '30 minutes of transcription',
      'Basic subtitle formats',
      'Email support',
      '720p video support',
    ],
    cta: 'Get Started',
    href: '/login',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For creators who need more',
    features: [
      '10 hours of transcription/month',
      'All subtitle formats',
      'Priority support',
      '4K video support',
      'Custom branding',
      'API access',
    ],
    cta: 'Start Free Trial',
    href: '/pricing',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For teams and agencies',
    features: [
      'Unlimited transcription',
      'Dedicated support',
      'Custom integrations',
      'SLA guarantees',
      'Advanced analytics',
      'Team management',
    ],
    cta: 'Contact Sales',
    href: '/contact',
    featured: false,
  },
];

export function Pricing() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your needs. All plans include our core features.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative group"
            >
              {/* Glass Card */}
              <div
                className={`
                  relative h-full p-8 rounded-2xl backdrop-blur-sm border
                  transition-all duration-300
                  ${
                    tier.featured
                      ? 'bg-card/90 border-primary/50 shadow-[0_8px_30px_rgb(0,0,0,0.12)] shadow-primary/20 scale-105'
                      : 'bg-card/60 border-border/50 shadow-lg hover:shadow-xl hover:border-primary/30'
                  }
                `}
              >
                {/* Featured Badge */}
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full shadow-lg">
                    Most Popular
                  </div>
                )}

                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Header */}
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {tier.name}
                    </h3>
                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-5xl font-extrabold tracking-tight text-foreground">
                        {tier.price}
                      </span>
                      {tier.period && (
                        <span className="text-lg text-muted-foreground">
                          {tier.period}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {tier.description}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-grow">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link
                    href={tier.href}
                    className={`
                      block w-full py-3 px-6 rounded-lg text-center font-medium
                      transition-all duration-200
                      ${
                        tier.featured
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40'
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border'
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

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-sm text-muted-foreground">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

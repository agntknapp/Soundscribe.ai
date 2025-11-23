"use client";

import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'Lightning Fast',
    description: 'Process hours of content in minutes. No waiting, no queues.',
    stat: '10x faster',
  },
  {
    title: '100+ Languages',
    description: 'Transcribe and translate to any language. Global reach, zero effort.',
    stat: 'Global',
  },
  {
    title: 'Perfect Accuracy',
    description: 'AI that understands context, accents, and technical terms.',
    stat: '99% accuracy',
  },
];

export function Features() {
  return (
    <section className="relative py-24 px-4 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        {/* Simple grid - no bento complexity */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/30 p-8 backdrop-blur-xl hover:border-white/20 hover:bg-zinc-900/40 transition-all duration-300"
            >
              {/* Inner gradient glow */}
              <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

              <div className="relative z-10">
                <div className="text-sm font-semibold text-indigo-400 uppercase tracking-wide mb-3">
                  {feature.stat}
                </div>
                <h3 className="text-xl font-bold text-zinc-100 mb-2">
                  {feature.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

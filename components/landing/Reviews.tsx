"use client";

import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Saved me 10 hours a week. Worth every penny.",
    name: "Sarah Chen",
    role: "Content Creator",
  },
  {
    quote: "The accuracy is incredible. Better than hiring a human.",
    name: "Marcus Rodriguez",
    role: "Podcast Host",
  },
  {
    quote: "Game-changer for our team's workflow.",
    name: "Emily Watson",
    role: "Video Producer",
  },
];

export function Reviews() {
  return (
    <section className="relative py-16 px-4 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        {/* Minimalist testimonial strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative"
            >
              <div className="p-6 rounded-2xl border border-white/5 bg-zinc-900/20 backdrop-blur-sm">
                <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="text-zinc-100 text-sm font-medium">
                      {testimonial.name}
                    </div>
                    <div className="text-zinc-500 text-xs">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

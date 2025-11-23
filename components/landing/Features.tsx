"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Globe,
  Zap,
  Clock,
  Download,
  Users,
} from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'AI Transcription',
    description: 'State-of-the-art AI that understands context, accents, and technical jargon',
    className: 'md:col-span-2 md:row-span-2',
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    icon: Globe,
    title: '100+ Languages',
    description: 'Transcribe and translate in over 100 languages',
    className: 'md:col-span-1',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Process hours of content in minutes',
    className: 'md:col-span-1',
    gradient: 'from-yellow-500/20 to-orange-500/20',
  },
  {
    icon: Clock,
    title: 'Timestamps',
    description: 'Precise timestamps for every word and speaker',
    className: 'md:col-span-1',
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
  {
    icon: Download,
    title: 'Export Anywhere',
    description: 'SRT, VTT, TXT, and more',
    className: 'md:col-span-1',
    gradient: 'from-indigo-500/20 to-blue-500/20',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Share and collaborate with your team in real-time',
    className: 'md:col-span-2',
    gradient: 'from-rose-500/20 to-red-500/20',
  },
];

export function Features() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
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
            Everything You Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional-grade tools in a beautiful, intuitive interface
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`
                  group relative rounded-2xl p-6 overflow-hidden
                  bg-card/50 backdrop-blur-sm border border-border/50
                  hover:border-primary/50 transition-all duration-300
                  hover:shadow-xl hover:shadow-primary/10
                  ${feature.className}
                `}
              >
                {/* Gradient Background on Hover */}
                <div className={`
                  absolute inset-0 bg-gradient-to-br ${feature.gradient}
                  opacity-0 group-hover:opacity-100 transition-opacity duration-500
                `} />

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:14px_14px]" />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon */}
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>

                  {/* Text */}
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative Element for Large Cards */}
                  {feature.className.includes('row-span-2') && (
                    <div className="mt-auto pt-6">
                      <div className="flex items-center gap-2 text-xs text-primary/60 group-hover:text-primary transition-colors">
                        <span className="w-8 h-[1px] bg-primary/30 group-hover:bg-primary transition-colors" />
                        <span>Learn more</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Shine Effect on Hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:animate-shine" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

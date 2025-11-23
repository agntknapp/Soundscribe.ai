"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Soundscribe has completely transformed our content workflow. What used to take hours now takes minutes. The accuracy is incredible.",
    name: "Sarah Chen",
    role: "Content Creator",
    company: "TechVlog",
    avatar: "SC",
  },
  {
    id: 2,
    quote: "The multi-language support is a game-changer for our global audience. We're reaching more people than ever before.",
    name: "Marcus Rodriguez",
    role: "Head of Media",
    company: "GlobalNews",
    avatar: "MR",
  },
  {
    id: 3,
    quote: "Best investment we've made for our podcast. The show notes feature alone has saved us countless hours every week.",
    name: "Emily Watson",
    role: "Podcast Host",
    company: "TechTalk FM",
    avatar: "EW",
  },
  {
    id: 4,
    quote: "The quality of transcriptions is unmatched. Even with technical jargon and multiple speakers, it gets it right every time.",
    name: "David Kim",
    role: "Video Producer",
    company: "EduStream",
    avatar: "DK",
  },
];

export function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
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
            Loved by Creators Worldwide
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of content creators who trust Soundscribe for their transcription needs.
          </p>
        </motion.div>

        {/* Testimonial Cards - Card Stack Pattern */}
        <div className="relative h-[400px] md:h-[300px] max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {testimonials.map((testimonial, index) => {
              const offset = (index - currentIndex + testimonials.length) % testimonials.length;
              const isActive = offset === 0;
              const isNext = offset === 1;
              const isVisible = offset <= 2;

              if (!isVisible) return null;

              return (
                <motion.div
                  key={testimonial.id}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{
                    scale: isActive ? 1 : 0.95 - offset * 0.05,
                    opacity: isActive ? 1 : 0.6 - offset * 0.2,
                    y: offset * 20,
                    zIndex: testimonials.length - offset,
                  }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className={`
                    absolute inset-0
                    ${isActive ? 'cursor-default' : 'cursor-pointer'}
                  `}
                  onClick={() => {
                    if (isNext) {
                      setCurrentIndex(index);
                    }
                  }}
                >
                  <div className="h-full p-8 md:p-12 rounded-2xl bg-card/80 backdrop-blur-md border border-border/50 shadow-2xl">
                    {/* Quote Icon */}
                    <div className="mb-6">
                      <Quote className="w-10 h-10 text-primary/40" />
                    </div>

                    {/* Quote */}
                    <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-8">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-sm shadow-lg">
                        {testimonial.avatar}
                      </div>

                      {/* Info */}
                      <div>
                        <div className="font-semibold text-foreground">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.role} at {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Navigation Dots */}
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${
                    index === currentIndex
                      ? 'bg-primary w-8'
                      : 'bg-border hover:bg-primary/50'
                  }
                `}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

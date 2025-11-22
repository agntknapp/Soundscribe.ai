'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { FileText, Globe, Lock } from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'Auto-Transcribe',
    description: 'AI-powered transcription with speaker detection and timestamps',
    demo: 'transcript',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Support for 100+ languages with real-time translation',
    demo: 'globe',
  },
  {
    icon: Lock,
    title: 'Secure Storage',
    description: 'Enterprise-grade encryption for your sensitive audio files',
    demo: 'lock',
  },
];

function TranscriptDemo() {
  const [visibleChars, setVisibleChars] = React.useState(0);
  const text = 'Speaker 1: Welcome to Soundscribe...\nSpeaker 2: This is amazing!';

  React.useEffect(() => {
    const interval = setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= text.length) return 0;
        return prev + 1;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [text.length]);

  return (
    <div className="rounded-lg bg-muted/50 p-4 font-mono text-xs text-muted-foreground">
      <div className="flex items-center gap-2 mb-2">
        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
        <span className="text-[10px] uppercase tracking-wider">Transcribing...</span>
      </div>
      <pre className="whitespace-pre-wrap">
        {text.slice(0, visibleChars)}
        <span className="animate-pulse">|</span>
      </pre>
    </div>
  );
}

function GlobeDemo() {
  const points = [
    { x: '20%', y: '30%', delay: 0 },
    { x: '60%', y: '25%', delay: 0.2 },
    { x: '80%', y: '50%', delay: 0.4 },
    { x: '40%', y: '70%', delay: 0.6 },
    { x: '70%', y: '75%', delay: 0.8 },
  ];

  return (
    <div className="relative h-32 rounded-lg bg-muted/50 overflow-hidden">
      {/* Grid lines */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(5)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute w-full border-t border-primary"
            style={{ top: `${(i + 1) * 20}%` }}
          />
        ))}
        {[...Array(5)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute h-full border-l border-primary"
            style={{ left: `${(i + 1) * 20}%` }}
          />
        ))}
      </div>

      {/* Animated dots */}
      {points.map((point, i) => (
        <motion.div
          key={i}
          className="absolute h-3 w-3 rounded-full bg-primary"
          style={{ left: point.x, top: point.y }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: point.delay,
          }}
        />
      ))}
    </div>
  );
}

function LockDemo() {
  const [isLocked, setIsLocked] = React.useState(true);

  return (
    <motion.div
      className="flex items-center justify-center h-32 rounded-lg bg-muted/50 cursor-pointer"
      onHoverStart={() => setIsLocked(false)}
      onHoverEnd={() => setIsLocked(true)}
    >
      <motion.div
        animate={{
          scale: isLocked ? 1 : 1.1,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 20,
        }}
      >
        <Lock
          className={`h-16 w-16 transition-colors duration-300 ${
            isLocked ? 'text-primary' : 'text-success'
          }`}
          strokeWidth={1.5}
        />
      </motion.div>

      {!isLocked && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 rounded-lg border-2 border-success"
          style={{
            boxShadow: '0 0 20px hsl(var(--success) / 0.3)',
          }}
        />
      )}
    </motion.div>
  );
}

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative rounded-2xl bg-card border border-border p-6 transition-all hover:shadow-xl hover:shadow-primary/10"
    >
      {/* Gradient hover effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
          <Icon className="h-6 w-6" strokeWidth={1.5} />
        </div>

        <h3 className="mb-2 text-xl font-bold text-foreground">{feature.title}</h3>
        <p className="mb-6 text-sm text-muted-foreground">{feature.description}</p>

        {/* Demo section */}
        <div className="mt-auto">
          {feature.demo === 'transcript' && <TranscriptDemo />}
          {feature.demo === 'globe' && <GlobeDemo />}
          {feature.demo === 'lock' && <LockDemo />}
        </div>
      </div>
    </motion.div>
  );
}

export function FeatureGrid() {
  return (
    <section className="w-full py-20 sm:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Everything you need for{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              perfect transcription
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Professional-grade audio transcription powered by cutting-edge AI technology
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

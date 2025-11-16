// Paddle instance temporarily disabled for MVP deployment
// Re-enable after core transcription features are validated

// import { Environment, LogLevel, Paddle, PaddleOptions } from '@paddle/paddle-node-sdk'; // Disabled for MVP

export function getPaddleInstance(): never {
  throw new Error('Paddle integration disabled during MVP phase');
}

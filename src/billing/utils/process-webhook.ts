// Webhook processing temporarily disabled for MVP deployment
// Re-enable after core transcription features are validated

// import {
//   CustomerCreatedEvent,
//   CustomerUpdatedEvent,
//   EventEntity,
//   EventName,
//   SubscriptionCreatedEvent,
//   SubscriptionUpdatedEvent,
// } from '@paddle/paddle-node-sdk'; // Disabled for MVP
// import { createClient } from '@supabase/supabase-js'; // Disabled for MVP

export class ProcessWebhook {
  async processEvent(_eventData: any): Promise<void> {
    throw new Error('Webhook processing disabled during MVP phase');
  }
}

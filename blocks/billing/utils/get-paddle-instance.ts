import { Environment, LogLevel, Paddle, PaddleOptions } from '@paddle/paddle-node-sdk';

export function getPaddleInstance() {
  // Validate that PADDLE_API_KEY is set (server-side secret)
  const apiKey = process.env.PADDLE_API_KEY;

  if (!apiKey) {
    throw new Error(
      'PADDLE_API_KEY environment variable is not set. ' +
      'This should be your Paddle API Key (server-side secret), not the client token. ' +
      'Add it to your Doppler secrets or .env file.'
    );
  }

  // Validate that we're not accidentally using the client token
  if (apiKey === process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN) {
    throw new Error(
      'PADDLE_API_KEY is incorrectly set to the client token. ' +
      'Use your Paddle API Key (server-side secret) instead. ' +
      'Get it from: https://vendors.paddle.com/authentication'
    );
  }

  // Server-side should use PADDLE_ENV (not NEXT_PUBLIC_PADDLE_ENV)
  // Fall back to NEXT_PUBLIC_PADDLE_ENV for backward compatibility
  const environment = (process.env.PADDLE_ENV || process.env.NEXT_PUBLIC_PADDLE_ENV) as Environment;

  const paddleOptions: PaddleOptions = {
    environment: environment ?? Environment.sandbox,
    logLevel: LogLevel.error,
  };

  return new Paddle(apiKey, paddleOptions);
}

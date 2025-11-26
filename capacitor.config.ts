import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.soundscribe.ai',
  appName: 'Soundscribe AI',
  webDir: '.next',

  /**
   * Hosted Mode Configuration
   * App loads web content from cloud URL instead of bundled assets
   * Pros: Works with Next.js App Router + SSR, easy CI/CD, no rebuilds needed
   * Cons: Requires network connection (offline support via PWA/service worker)
   */
  server: {
    // Update this URL to your production domain when deployed
    url: 'https://app.soundscribe.ai',
    // During local development, use localhost:3000
    androidScheme: 'https',
  },

  /**
   * iOS Configuration
   * Uses WKWebView for best performance and compatibility
   */
  ios: {
    scheme: 'capacitor',
  },

  /**
   * Plugins Configuration
   * Core plugins needed for mobile-first experience
   */
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: '#000000',
      androidScaleType: 'CENTER_CROP',
      splashImmersive: true,
      layoutName: 'launch_screen',
      showSpinner: false,
    },
    StatusBar: {
      style: 'dark',
      backgroundColor: '#000000',
    },
  },
};

export default config;

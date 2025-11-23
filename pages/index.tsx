import Head from 'next/head';
import Hero from '@/components/Hero';

export default function Home() {
  return (
    <>
      <Head>
        <title>Soundscribe - AI Audio Transcription</title>
        <meta name="description" content="Transcribe audio to text in seconds with human-level accuracy." />
      </Head>

      {/* Hero Section (Contains Upload Logic) */}
      <Hero />

      {/* We will add Pricing here in the next step */}
    </>
  );
}

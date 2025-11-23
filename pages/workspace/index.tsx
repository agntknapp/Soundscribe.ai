import Head from 'next/head';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards } from 'swiper/modules';
import ModuleCard from '@/components/workspace/ModuleCard';
import { WORKSPACE_MODULES } from '@/config/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cards';

export default function WorkspacePage() {
  return (
    <>
      <Head>
        <title>Workspace - Soundscribe</title>
        <meta name="description" content="Modular workspace for audio transcription" />
      </Head>

      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Workspace
          </h1>
          <p className="text-zinc-400 text-lg">
            Swipe through your audio modules
          </p>
        </div>

        {/* Mobile View - Swipeable Deck */}
        <div className="md:hidden">
          <Swiper
            effect={'cards'}
            grabCursor={true}
            modules={[EffectCards]}
            className="w-[320px] h-[450px]"
          >
            {WORKSPACE_MODULES.map((module) => (
              <SwiperSlide key={module.id}>
                <ModuleCard module={module} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop View - Grid Layout */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8 max-w-7xl mx-auto">
          {WORKSPACE_MODULES.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-12 text-center text-zinc-500 text-sm">
          <p className="md:hidden">👆 Swipe to explore modules</p>
          <p className="hidden md:block">Click on any module to get started</p>
        </div>
      </div>
    </>
  );
}

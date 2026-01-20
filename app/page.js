'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Hero Section - Full Screen */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/monologo-audicne.png"
            alt="Niños participando en programa CENDES"
            fill
            className="object-cover"
            priority
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        {/* CENDES Logo - Top Left */}
        <div className="absolute top-6 left-6 md:top-8 md:left-8 z-20">
          <div className="bg-white/95 backdrop-blur-sm px-4 py-2 md:px-6 md:py-3 rounded-xl shadow-2xl">
            <Image
              src="/CENDES-logo.svg"
              alt="CENDES"
              width={140}
              height={50}
              className="h-10 md:h-12 w-auto"
            />
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
          <div className="max-w-4xl mx-auto text-center">
            {/* Main Title */}
            <h1 className="heading-premium text-3xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
              Descubre el programa de{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#43AEDD] via-[#986ABF] to-[#B04252]">
                prevención ideal
              </span>{' '}
              para tu escuela
            </h1>

            {/* Subtitle */}
            <div className="space-y-2 mb-6">
              <p className="body-premium text-lg md:text-xl text-white font-semibold">
                Responde 5 preguntas y recibe una propuesta personalizada en minutos
              </p>
              <p className="body-premium text-base md:text-lg text-white/90">
                Más de 2,000 escuelas ya protegen a su comunidad con CENDES
              </p>
            </div>

            {/* CTA Button */}
            <div className="mb-5">
              <button
                onClick={() => router.push('/steps/step-1-ubicacion')}
                className="btn-premium inline-flex items-center gap-3 px-8 py-4 text-white text-lg md:text-xl font-bold rounded-full shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Comenzar ahora
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>

            {/* Small text below button */}
            <p className="body-premium text-white/80 text-xs md:text-sm mb-8">
              ⏱️ Solo toma 2 minutos · 🔒 Sin compromiso · ✅ 100% confidencial
            </p>

            {/* Trust Section with Official Logos */}
            <div className="max-w-xl mx-auto">
              <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 md:p-6 shadow-2xl">
                <p className="heading-premium text-gray-800 text-xs md:text-sm mb-4 font-semibold">
                  Reconocidos y avalados por:
                </p>

                {/* Logos Grid */}
                <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
                  <div className="flex items-center justify-center">
                    <Image
                      src="/DIF_logo.svg.png"
                      alt="DIF"
                      width={90}
                      height={50}
                      className="h-10 md:h-12 w-auto opacity-80 hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <div className="flex items-center justify-center">
                    <Image
                      src="/SNDIF.png"
                      alt="SNDIF"
                      width={90}
                      height={50}
                      className="h-10 md:h-12 w-auto opacity-80 hover:opacity-100 transition-opacity"
                    />
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

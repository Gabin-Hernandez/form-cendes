'use client';

import { useRouter } from 'next/navigation';
import { useFormContext } from '@/contexts/FormContext';
import ProgressBar from '@/components/wizard/ProgressBar';
import NavigationButtons from '@/components/wizard/NavigationButtons';
import Image from 'next/image';
import { getAvailablePrograms, getAvailableFormats } from '@/lib/business-logic';

export default function Step4Resultados() {
    const router = useRouter();
    const { formData } = useFormContext();

    const availablePrograms = getAvailablePrograms(formData.niveles || []);
    const availableFormats = getAvailableFormats(formData.ubicacion);

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/bg-image-3.png"
                    alt="Background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/80"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 min-h-screen p-4 py-12">
                <div className="max-w-5xl mx-auto">
                    <ProgressBar currentStep={3} totalSteps={8} />

                    <div className="text-center mb-12 stagger-item">
                        <h2 className="heading-premium text-4xl text-white mb-4">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB800] via-[#43AEDD] to-[#986ABF]">
                                ¡Estos son los programas disponibles para tu escuela!
                            </span>
                        </h2>
                        <p className="body-premium text-lg text-white/90">
                            Basado en la información que proporcionaste
                        </p>
                    </div>

                    {/* Programas Section */}
                    <div className="mb-12 stagger-item" style={{ animationDelay: '0.2s' }}>
                        <h3 className="heading-premium text-2xl text-white mb-6 flex items-center gap-2">
                            📚 Programas de prevención
                        </h3>

                        <div className="grid gap-6">
                            {availablePrograms.map((programa) => (
                                <div
                                    key={programa.id}
                                    className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 hover:shadow-2xl transition-all duration-300"
                                >
                                    <h4 className="heading-premium text-xl text-gray-900 mb-2">
                                        {programa.titulo}
                                    </h4>
                                    <p className="text-[#986ABF] font-semibold mb-4">
                                        {programa.subtitulo}
                                    </p>
                                    <p className="body-premium text-gray-700 mb-4">
                                        {programa.descripcionCorta}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {programa.niveles.map((nivel) => (
                                            <span
                                                key={nivel}
                                                className="bg-gradient-to-r from-[#986ABF] to-[#43AEDD] text-white px-3 py-1 rounded-full text-sm font-semibold"
                                            >
                                                {nivel}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Formatos Section */}
                    <div className="mb-12 stagger-item" style={{ animationDelay: '0.4s' }}>
                        <h3 className="heading-premium text-2xl text-white mb-6 flex items-center gap-2">
                            🎬 Formatos disponibles
                        </h3>

                        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6">
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {availableFormats.map((formato) => (
                                    <div
                                        key={formato.id}
                                        className="text-center p-4 rounded-xl bg-gradient-to-br from-[#FFB800]/10 to-[#43AEDD]/10 hover:from-[#FFB800]/20 hover:to-[#43AEDD]/20 transition-all"
                                    >
                                        <div className="text-3xl mb-2">🎭</div>
                                        <h4 className="heading-premium text-sm text-gray-900 font-bold mb-1">
                                            {formato.nombre}
                                        </h4>
                                        <p className="text-xs text-gray-600 mb-2">
                                            {formato.descripcion}
                                        </p>
                                        <p className="text-lg font-bold text-[#986ABF]">
                                            {formato.costo}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 mb-8 text-center stagger-item" style={{ animationDelay: '0.6s' }}>
                        <p className="body-premium text-lg text-gray-700">
                            En los siguientes pasos podrás seleccionar el programa y formato que mejor se adapte a tu escuela
                        </p>
                    </div>

                    <NavigationButtons
                        onBack={() => router.push('/steps/step-3-nivel')}
                        onNext={() => router.push('/steps/step-5-programa')}
                    />
                </div>
            </div>
        </div>
    );
}

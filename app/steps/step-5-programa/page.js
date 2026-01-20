'use client';

import { useRouter } from 'next/navigation';
import { useFormContext } from '@/contexts/FormContext';
import QuestionContainer from '@/components/wizard/QuestionContainer';
import ProgressBar from '@/components/wizard/ProgressBar';
import NavigationButtons from '@/components/wizard/NavigationButtons';
import Image from 'next/image';
import { getAvailablePrograms } from '@/lib/business-logic';

export default function Step5Programa() {
    const router = useRouter();
    const { formData, updateField } = useFormContext();

    const availablePrograms = getAvailablePrograms(formData.niveles || []);

    const handleSelect = (programaId, programaTitulo) => {
        updateField('programa', programaTitulo);
        updateField('programaId', programaId);
        setTimeout(() => {
            router.push('/steps/step-6-formato');
        }, 300);
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/monologo-audicne.png"
                    alt="Background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/80"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
                <div className="max-w-4xl w-full">
                    <ProgressBar currentStep={4} totalSteps={8} />

                    <QuestionContainer
                        title="Selecciona el programa que más te interese"
                        subtitle="Elige el que mejor se adapte a las necesidades de tu escuela"
                        icon="🎭"
                    >
                        <div className="grid md:grid-cols-2 gap-6 mt-8">
                            {availablePrograms.map((programa, index) => (
                                <button
                                    key={programa.id}
                                    onClick={() => handleSelect(programa.id, programa.titulo)}
                                    className={`group relative bg-white/95 backdrop-blur-sm rounded-2xl p-6 text-left transition-all duration-300 hover:scale-105 hover:shadow-2xl stagger-item ${formData.programa === programa.titulo
                                            ? 'ring-4 ring-[#986ABF] shadow-2xl'
                                            : 'hover:ring-2 hover:ring-[#43AEDD]'
                                        }`}
                                    style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                                >
                                    {/* Selected Indicator */}
                                    {formData.programa === programa.titulo && (
                                        <div className="absolute -top-3 -right-3 bg-gradient-to-br from-[#986ABF] to-[#B04252] text-white rounded-full p-2 shadow-lg">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    )}

                                    <h3 className="heading-premium text-xl text-gray-900 mb-2 font-bold">
                                        {programa.titulo}
                                    </h3>
                                    <p className="text-[#986ABF] font-semibold mb-3 text-sm">
                                        {programa.subtitulo}
                                    </p>
                                    <p className="body-premium text-gray-700 text-sm mb-4">
                                        {programa.descripcionCorta.substring(0, 150)}...
                                    </p>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <span className="bg-gradient-to-r from-[#43AEDD]/20 to-[#986ABF]/20 text-[#986ABF] px-3 py-1 rounded-full font-medium">
                                            {programa.niveles.join(', ')}
                                        </span>
                                    </div>

                                    {/* Hover Effect Border */}
                                    <div className={`absolute inset-0 rounded-2xl border-2 transition-all ${formData.programa === programa.titulo
                                            ? 'border-[#986ABF]'
                                            : 'border-transparent group-hover:border-[#43AEDD]'
                                        }`}></div>
                                </button>
                            ))}
                        </div>

                        <NavigationButtons
                            onBack={() => router.push('/steps/step-4-resultados')}
                            showNext={false}
                        />
                    </QuestionContainer>
                </div>
            </div>
        </div>
    );
}

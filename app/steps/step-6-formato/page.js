'use client';

import { useRouter } from 'next/navigation';
import { useFormContext } from '@/contexts/FormContext';
import QuestionContainer from '@/components/wizard/QuestionContainer';
import ProgressBar from '@/components/wizard/ProgressBar';
import NavigationButtons from '@/components/wizard/NavigationButtons';
import Image from 'next/image';
import { getAvailableFormats } from '@/lib/business-logic';

export default function Step6Formato() {
    const router = useRouter();
    const { formData, updateField } = useFormContext();
    const availableFormats = getAvailableFormats(formData.ubicacion);

    const handleSelect = (formatoNombre) => {
        updateField('formato', formatoNombre);
        setTimeout(() => {
            router.push('/steps/step-7-fecha');
        }, 300);
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/bg-image-1.png"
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
                    <ProgressBar currentStep={5} totalSteps={8} />

                    <QuestionContainer
                        title="¿En qué formato te gustaría recibir el programa?"
                        subtitle="Selecciona la opción que mejor se ajuste a tu presupuesto y necesidades"
                        icon="🎬"
                    >
                        <div className="grid md:grid-cols-2 gap-6 mt-8">
                            {availableFormats.map((formato, index) => (
                                <button
                                    key={formato.id}
                                    onClick={() => handleSelect(formato.nombre)}
                                    className={`group relative bg-white/95 backdrop-blur-sm rounded-2xl p-8 text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl stagger-item ${formData.formato === formato.nombre
                                            ? 'ring-4 ring-[#986ABF] shadow-2xl'
                                            : 'hover:ring-2 hover:ring-[#43AEDD]'
                                        } ${formato.prioridad === 'alta' ? 'ring-2 ring-[#FFB800]' : ''}`}
                                    style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                                >
                                    {/* Recommended Badge */}
                                    {formato.prioridad === 'alta' && (
                                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#FFB800] to-[#43AEDD] text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                                            ⭐ RECOMENDADO
                                        </div>
                                    )}

                                    {/* Selected Indicator */}
                                    {formData.formato === formato.nombre && (
                                        <div className="absolute -top-3 -right-3 bg-gradient-to-br from-[#986ABF] to-[#B04252] text-white rounded-full p-2 shadow-lg">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    )}

                                    <h3 className="heading-premium text-2xl text-gray-900 mb-3 font-bold">
                                        {formato.nombre}
                                    </h3>
                                    <p className="body-premium text-gray-600 mb-4">
                                        {formato.descripcion}
                                    </p>
                                    <p className="heading-premium text-3xl text-[#986ABF] font-bold">
                                        {formato.costo}
                                    </p>

                                    {/* Hover Effect Border */}
                                    <div className={`absolute inset-0 rounded-2xl border-2 transition-all ${formData.formato === formato.nombre
                                            ? 'border-[#986ABF]'
                                            : 'border-transparent group-hover:border-[#43AEDD]'
                                        }`}></div>
                                </button>
                            ))}
                        </div>

                        {availableFormats.some(f => f.nota) && (
                            <div className="bg-white/95 backdrop-blur-sm mt-8 p-4 border-l-4 border-[#43AEDD] rounded-r-lg stagger-item" style={{ animationDelay: '0.6s' }}>
                                <p className="body-premium text-sm text-gray-700">
                                    ℹ️ {availableFormats.find(f => f.nota)?.nota}
                                </p>
                            </div>
                        )}

                        <NavigationButtons
                            onBack={() => router.push('/steps/step-5-programa')}
                            showNext={false}
                        />
                    </QuestionContainer>
                </div>
            </div>
        </div>
    );
}

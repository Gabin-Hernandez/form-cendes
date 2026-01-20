'use client';

import { useRouter } from 'next/navigation';
import { useFormContext } from '@/contexts/FormContext';
import QuestionContainer from '@/components/wizard/QuestionContainer';
import ProgressBar from '@/components/wizard/ProgressBar';
import NavigationButtons from '@/components/wizard/NavigationButtons';
import Image from 'next/image';

export default function Step1Ubicacion() {
    const router = useRouter();
    const { formData, updateField } = useFormContext();

    const opciones = [
        { value: 'CDMX', label: 'Ciudad de México', icon: '🏛️' },
        { value: 'Estado de México', label: 'Estado de México', icon: '🏔️' },
        { value: 'Otro', label: 'Otro estado', icon: '🗺️' }
    ];

    const handleSelect = (value) => {
        updateField('ubicacion', value);
        setTimeout(() => {
            router.push('/steps/step-2-alumnos');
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
                    <ProgressBar currentStep={0} totalSteps={8} />

                    <QuestionContainer
                        title="¿Dónde se encuentra tu escuela?"
                        subtitle="Selecciona la ubicación de tu institución educativa"
                        icon="📍"
                    >
                        <div className="grid md:grid-cols-3 gap-6 mt-8">
                            {opciones.map((opcion, index) => (
                                <button
                                    key={opcion.value}
                                    onClick={() => handleSelect(opcion.value)}
                                    className={`group relative bg-white/95 backdrop-blur-sm rounded-2xl p-8 text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl stagger-item ${formData.ubicacion === opcion.value
                                            ? 'ring-4 ring-[#986ABF] shadow-2xl'
                                            : 'hover:ring-2 hover:ring-[#43AEDD]'
                                        }`}
                                    style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                                >
                                    {/* Selected Indicator */}
                                    {formData.ubicacion === opcion.value && (
                                        <div className="absolute -top-3 -right-3 bg-gradient-to-br from-[#986ABF] to-[#B04252] text-white rounded-full p-2 shadow-lg">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    )}

                                    {/* Icon */}
                                    <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
                                        {opcion.icon}
                                    </div>

                                    {/* Label */}
                                    <h3 className="heading-premium text-xl text-gray-900 font-bold">
                                        {opcion.label}
                                    </h3>

                                    {/* Hover Effect Border */}
                                    <div className={`absolute inset-0 rounded-2xl border-2 transition-all ${formData.ubicacion === opcion.value
                                            ? 'border-[#986ABF]'
                                            : 'border-transparent group-hover:border-[#43AEDD]'
                                        }`}></div>
                                </button>
                            ))}
                        </div>

                        <NavigationButtons
                            onBack={() => router.push('/')}
                            showNext={false}
                        />
                    </QuestionContainer>
                </div>
            </div>
        </div>
    );
}

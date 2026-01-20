'use client';

import { useRouter } from 'next/navigation';
import { useFormContext } from '@/contexts/FormContext';
import QuestionContainer from '@/components/wizard/QuestionContainer';
import ProgressBar from '@/components/wizard/ProgressBar';
import NavigationButtons from '@/components/wizard/NavigationButtons';
import Image from 'next/image';

export default function Step2Alumnos() {
    const router = useRouter();
    const { formData, updateField } = useFormContext();

    const opciones = [
        { value: '1-100', label: '1 a 100 alumnos', icon: '👥', color: 'from-[#986ABF] to-[#B04252]' },
        { value: '101-300', label: '101 a 300 alumnos', icon: '👨‍👩‍👧‍👦', color: 'from-[#43AEDD] to-[#986ABF]' },
        { value: '301-500', label: '301 a 500 alumnos', icon: '🏫', color: 'from-[#B04252] to-[#986ABF]' },
        { value: '501-1000', label: '501 a 1,000 alumnos', icon: '🎓', color: 'from-[#986ABF] to-[#43AEDD]' },
        { value: '1001+', label: 'Más de 1,000 alumnos', icon: '🏛️', color: 'from-[#43AEDD] to-[#B04252]' }
    ];

    const handleSelect = (value) => {
        updateField('alumnos', value);
        setTimeout(() => {
            router.push('/steps/step-3-nivel');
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
                <div className="max-w-5xl w-full">
                    <ProgressBar currentStep={1} totalSteps={8} />

                    <QuestionContainer
                        title="¿Cuántos alumnos tiene tu escuela?"
                        subtitle="Esto nos ayuda a calcular el alcance del programa"
                        icon="📊"
                    >
                        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mt-8">
                            {opciones.map((opcion, index) => (
                                <button
                                    key={opcion.value}
                                    onClick={() => handleSelect(opcion.value)}
                                    className={`group relative bg-white/95 backdrop-blur-sm rounded-2xl p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl stagger-item ${formData.alumnos === opcion.value
                                            ? 'ring-4 ring-[#986ABF] shadow-2xl'
                                            : 'hover:ring-2 hover:ring-[#43AEDD]'
                                        }`}
                                    style={{ animationDelay: `${0.4 + index * 0.08}s` }}
                                >
                                    {/* Selected Indicator */}
                                    {formData.alumnos === opcion.value && (
                                        <div className={`absolute -top-3 -right-3 bg-gradient-to-br ${opcion.color} text-white rounded-full p-2 shadow-lg`}>
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    )}

                                    {/* Icon */}
                                    <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform">
                                        {opcion.icon}
                                    </div>

                                    {/* Label */}
                                    <h3 className="heading-premium text-base text-gray-900 font-bold">
                                        {opcion.label}
                                    </h3>

                                    {/* Hover Effect Border */}
                                    <div className={`absolute inset-0 rounded-2xl border-2 transition-all ${formData.alumnos === opcion.value
                                            ? 'border-[#986ABF]'
                                            : 'border-transparent group-hover:border-[#43AEDD]'
                                        }`}></div>
                                </button>
                            ))}
                        </div>

                        <NavigationButtons
                            onBack={() => router.push('/steps/step-1-ubicacion')}
                            showNext={false}
                        />
                    </QuestionContainer>
                </div>
            </div>
        </div>
    );
}

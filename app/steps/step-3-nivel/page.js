'use client';

import { useRouter } from 'next/navigation';
import { useFormContext } from '@/contexts/FormContext';
import QuestionContainer from '@/components/wizard/QuestionContainer';
import ProgressBar from '@/components/wizard/ProgressBar';
import NavigationButtons from '@/components/wizard/NavigationButtons';
import Image from 'next/image';

export default function Step3Nivel() {
    const router = useRouter();
    const { formData, updateField } = useFormContext();

    const niveles = [
        { value: 'Preescolar', label: 'Preescolar', icon: '🧸', color: '#FFB800' },
        { value: 'Primaria', label: 'Primaria', icon: '📚', color: '#43AEDD' },
        { value: 'Secundaria', label: 'Secundaria', icon: '🎒', color: '#986ABF' },
        { value: 'Preparatoria', label: 'Preparatoria', icon: '🎓', color: '#B04252' }
    ];

    const toggleNivel = (nivel) => {
        const nivelesActuales = formData.niveles || [];
        const nuevosNiveles = nivelesActuales.includes(nivel)
            ? nivelesActuales.filter(n => n !== nivel)
            : [...nivelesActuales, nivel];
        updateField('niveles', nuevosNiveles);
    };

    const handleContinue = () => {
        if (formData.niveles && formData.niveles.length > 0) {
            router.push('/steps/step-4-resultados');
        }
    };

    const isSelected = (nivel) => formData.niveles?.includes(nivel);

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/bg-image-2.png"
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
                    <ProgressBar currentStep={2} totalSteps={8} />

                    <QuestionContainer
                        title="¿Qué niveles educativos tiene tu escuela?"
                        subtitle="Puedes seleccionar uno o varios niveles"
                        icon="🎯"
                    >
                        <div className="grid md:grid-cols-2 gap-6 mt-8">
                            {niveles.map((nivel, index) => (
                                <button
                                    key={nivel.value}
                                    onClick={() => toggleNivel(nivel.value)}
                                    className={`group relative bg-white/95 backdrop-blur-sm rounded-2xl p-8 text-left transition-all duration-300 hover:scale-105 hover:shadow-2xl stagger-item ${isSelected(nivel.value)
                                            ? 'ring-4 shadow-2xl'
                                            : 'hover:ring-2 hover:ring-[#43AEDD]'
                                        }`}
                                    style={{
                                        animationDelay: `${0.4 + index * 0.1}s`,
                                        ringColor: isSelected(nivel.value) ? nivel.color : undefined
                                    }}
                                >
                                    {/* Checkbox Indicator */}
                                    <div className={`absolute top-4 right-4 w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all ${isSelected(nivel.value)
                                            ? 'bg-gradient-to-br from-[#986ABF] to-[#B04252] border-transparent'
                                            : 'border-gray-300 group-hover:border-[#43AEDD]'
                                        }`}>
                                        {isSelected(nivel.value) && (
                                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </div>

                                    {/* Icon */}
                                    <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
                                        {nivel.icon}
                                    </div>

                                    {/* Label */}
                                    <h3 className="heading-premium text-2xl text-gray-900 font-bold">
                                        {nivel.label}
                                    </h3>

                                    {/* Colored Bottom Border */}
                                    <div
                                        className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl transition-all ${isSelected(nivel.value) ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                                            }`}
                                        style={{ backgroundColor: nivel.color }}
                                    ></div>
                                </button>
                            ))}
                        </div>

                        {formData.niveles && formData.niveles.length > 0 && (
                            <div className="mt-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 text-center stagger-item" style={{ animationDelay: '0.8s' }}>
                                <p className="body-premium text-gray-700">
                                    <span className="font-bold text-[#986ABF]">{formData.niveles.length}</span> nivel{formData.niveles.length > 1 ? 'es' : ''} seleccionado{formData.niveles.length > 1 ? 's' : ''}
                                </p>
                            </div>
                        )}

                        <NavigationButtons
                            onBack={() => router.push('/steps/step-2-alumnos')}
                            onNext={handleContinue}
                            nextDisabled={!formData.niveles || formData.niveles.length === 0}
                        />
                    </QuestionContainer>
                </div>
            </div>
        </div>
    );
}

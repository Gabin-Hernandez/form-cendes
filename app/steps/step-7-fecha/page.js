'use client';

import { useRouter } from 'next/navigation';
import { useFormContext } from '@/contexts/FormContext';
import QuestionContainer from '@/components/wizard/QuestionContainer';
import ProgressBar from '@/components/wizard/ProgressBar';
import NavigationButtons from '@/components/wizard/NavigationButtons';
import Image from 'next/image';

export default function Step7Fecha() {
    const router = useRouter();
    const { formData, updateField } = useFormContext();

    // Generar opciones de fecha (próximos 12 meses)
    const generarOpciones = () => {
        const opciones = [];
        const meses = [
            'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
            'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
        ];

        const hoy = new Date();
        const mesActual = hoy.getMonth();
        const añoActual = hoy.getFullYear();

        for (let i = 0; i < 12; i++) {
            const mes = (mesActual + i) % 12;
            const año = añoActual + Math.floor((mesActual + i) / 12);
            opciones.push({
                value: `${meses[mes]} ${año}`,
                label: `${meses[mes]} ${año}`,
                mes: meses[mes],
                año: año
            });
        }

        return opciones;
    };

    const opciones = generarOpciones();

    const handleSelect = (fecha) => {
        updateField('fecha', fecha);
        setTimeout(() => {
            router.push('/steps/step-8-registro');
        }, 300);
    };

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
                <div className="max-w-5xl w-full">
                    <ProgressBar currentStep={6} totalSteps={8} />

                    <QuestionContainer
                        title="¿Cuándo te gustaría iniciar el programa?"
                        subtitle="Selecciona el mes aproximado en que te gustaría implementar el programa"
                        icon="📅"
                    >
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
                            {opciones.map((opcion, index) => (
                                <button
                                    key={opcion.value}
                                    onClick={() => handleSelect(opcion.value)}
                                    className={`group relative bg-white/95 backdrop-blur-sm rounded-2xl p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl stagger-item ${formData.fecha === opcion.value
                                            ? 'ring-4 ring-[#986ABF] shadow-2xl'
                                            : 'hover:ring-2 hover:ring-[#43AEDD]'
                                        }`}
                                    style={{ animationDelay: `${0.4 + (index * 0.05)}s` }}
                                >
                                    {/* Selected Indicator */}
                                    {formData.fecha === opcion.value && (
                                        <div className="absolute -top-2 -right-2 bg-gradient-to-br from-[#986ABF] to-[#B04252] text-white rounded-full p-1.5 shadow-lg">
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    )}

                                    <div className="body-premium text-sm text-gray-500 mb-2">{opcion.año}</div>
                                    <div className="heading-premium text-lg text-gray-900 font-bold">{opcion.mes}</div>

                                    {/* Hover Effect Border */}
                                    <div className={`absolute inset-0 rounded-2xl border-2 transition-all ${formData.fecha === opcion.value
                                            ? 'border-[#986ABF]'
                                            : 'border-transparent group-hover:border-[#43AEDD]'
                                        }`}></div>
                                </button>
                            ))}
                        </div>

                        <div className="bg-white/95 backdrop-blur-sm mt-8 p-4 border-l-4 border-[#FFB800] rounded-r-lg stagger-item" style={{ animationDelay: '1s' }}>
                            <p className="body-premium text-sm text-gray-700">
                                💡 Esta fecha es referencial. Nuestro equipo coordinará contigo la fecha exacta de implementación.
                            </p>
                        </div>

                        <NavigationButtons
                            onBack={() => router.push('/steps/step-6-formato')}
                            showNext={false}
                        />
                    </QuestionContainer>
                </div>
            </div>
        </div>
    );
}

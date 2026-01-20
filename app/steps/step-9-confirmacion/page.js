'use client';

import { useRouter } from 'next/navigation';
import { useFormContext } from '@/contexts/FormContext';
import ProgressBar from '@/components/wizard/ProgressBar';
import Image from 'next/image';

export default function Step9Confirmacion() {
    const router = useRouter();
    const { formData } = useFormContext();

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
            <div className="relative z-10 min-h-screen flex items-center justify-center p-4 py-12">
                <div className="max-w-4xl w-full">
                    <ProgressBar currentStep={8} totalSteps={8} />

                    {/* Success Message */}
                    <div className="text-center mb-12 stagger-item">
                        <div className="text-8xl mb-6 animate-float">✅</div>
                        <h2 className="heading-premium text-4xl md:text-5xl mb-4">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB800] via-[#43AEDD] to-[#986ABF]">
                                ¡Solicitud enviada con éxito!
                            </span>
                        </h2>
                        <p className="body-premium text-xl text-white/90">
                            Gracias por tu interés en los programas CENDES
                        </p>
                    </div>

                    {/* Summary Card */}
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 mb-8 stagger-item" style={{ animationDelay: '0.2s' }}>
                        <h3 className="heading-premium text-2xl text-gray-900 mb-6 flex items-center gap-2">
                            📋 Resumen de tu solicitud
                        </h3>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-gradient-to-br from-[#986ABF]/10 to-[#43AEDD]/10 p-4 rounded-xl">
                                <p className="text-sm text-gray-600 mb-1">Ubicación</p>
                                <p className="heading-premium text-lg text-gray-900 font-bold">{formData.ubicacion}</p>
                            </div>

                            <div className="bg-gradient-to-br from-[#43AEDD]/10 to-[#FFB800]/10 p-4 rounded-xl">
                                <p className="text-sm text-gray-600 mb-1">Alumnos</p>
                                <p className="heading-premium text-lg text-gray-900 font-bold">{formData.alumnos}</p>
                            </div>

                            <div className="bg-gradient-to-br from-[#FFB800]/10 to-[#B04252]/10 p-4 rounded-xl">
                                <p className="text-sm text-gray-600 mb-1">Niveles</p>
                                <p className="heading-premium text-lg text-gray-900 font-bold">
                                    {formData.niveles?.join(', ')}
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-[#B04252]/10 to-[#986ABF]/10 p-4 rounded-xl">
                                <p className="text-sm text-gray-600 mb-1">Programa</p>
                                <p className="heading-premium text-lg text-gray-900 font-bold">{formData.programa}</p>
                            </div>

                            <div className="bg-gradient-to-br from-[#986ABF]/10 to-[#43AEDD]/10 p-4 rounded-xl">
                                <p className="text-sm text-gray-600 mb-1">Formato</p>
                                <p className="heading-premium text-lg text-gray-900 font-bold">{formData.formato}</p>
                            </div>

                            <div className="bg-gradient-to-br from-[#43AEDD]/10 to-[#FFB800]/10 p-4 rounded-xl">
                                <p className="text-sm text-gray-600 mb-1">Fecha estimada</p>
                                <p className="heading-premium text-lg text-gray-900 font-bold">{formData.fecha}</p>
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <p className="text-sm text-gray-600 mb-2">Contacto</p>
                            <p className="heading-premium text-lg text-gray-900 font-bold">{formData.nombre}</p>
                            <p className="body-premium text-gray-700">{formData.rol} - {formData.escuela}</p>
                            <p className="body-premium text-gray-700">{formData.email} | {formData.telefono}</p>
                        </div>
                    </div>

                    {/* Next Steps */}
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 mb-8 stagger-item" style={{ animationDelay: '0.4s' }}>
                        <h3 className="heading-premium text-2xl text-gray-900 mb-6 flex items-center gap-2">
                            🚀 Próximos pasos
                        </h3>

                        <div className="space-y-4">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#986ABF] to-[#43AEDD] text-white rounded-full flex items-center justify-center font-bold">
                                    1
                                </div>
                                <div>
                                    <h4 className="heading-premium text-lg text-gray-900 font-bold mb-1">
                                        Revisión de tu solicitud
                                    </h4>
                                    <p className="body-premium text-gray-700">
                                        Nuestro equipo revisará tu información en las próximas 24 horas
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#43AEDD] to-[#FFB800] text-white rounded-full flex items-center justify-center font-bold">
                                    2
                                </div>
                                <div>
                                    <h4 className="heading-premium text-lg text-gray-900 font-bold mb-1">
                                        Propuesta personalizada
                                    </h4>
                                    <p className="body-premium text-gray-700">
                                        Recibirás por correo una propuesta detallada con costos y opciones
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#FFB800] to-[#B04252] text-white rounded-full flex items-center justify-center font-bold">
                                    3
                                </div>
                                <div>
                                    <h4 className="heading-premium text-lg text-gray-900 font-bold mb-1">
                                        Llamada de seguimiento
                                    </h4>
                                    <p className="body-premium text-gray-700">
                                        Un asesor se pondrá en contacto para resolver tus dudas
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="bg-gradient-to-r from-[#986ABF] to-[#43AEDD] rounded-2xl p-8 text-center text-white stagger-item" style={{ animationDelay: '0.6s' }}>
                        <h3 className="heading-premium text-2xl mb-4 font-bold">
                            ¿Tienes alguna pregunta?
                        </h3>
                        <p className="body-premium text-lg mb-6">
                            Nuestro equipo está disponible para ayudarte
                        </p>
                        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                            <a href="mailto:contacto@cendes.org" className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full hover:bg-white/30 transition-all">
                                📧 contacto@cendes.org
                            </a>
                            <a href="tel:+525512345678" className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full hover:bg-white/30 transition-all">
                                📱 55 1234 5678
                            </a>
                        </div>
                    </div>

                    <div className="text-center mt-8 stagger-item" style={{ animationDelay: '0.8s' }}>
                        <button
                            onClick={() => router.push('/')}
                            className="text-white/80 hover:text-white underline body-premium"
                        >
                            ← Volver al inicio
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

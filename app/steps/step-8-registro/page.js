'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFormContext } from '@/contexts/FormContext';
import ProgressBar from '@/components/wizard/ProgressBar';
import NavigationButtons from '@/components/wizard/NavigationButtons';
import Image from 'next/image';

export default function Step8Registro() {
    const router = useRouter();
    const { formData, updateField } = useFormContext();
    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};

        if (!formData.nombre) newErrors.nombre = 'El nombre es requerido';
        if (!formData.rol) newErrors.rol = 'El rol es requerido';
        if (!formData.escuela) newErrors.escuela = 'El nombre de la escuela es requerido';
        if (!formData.email) newErrors.email = 'El email es requerido';
        if (!formData.telefono) newErrors.telefono = 'El teléfono es requerido';
        if (!formData.privacidad) newErrors.privacidad = 'Debes aceptar el aviso de privacidad';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        router.push('/steps/step-9-confirmacion');
    };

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
            <div className="relative z-10 min-h-screen flex items-center justify-center p-4 py-12">
                <div className="max-w-3xl w-full">
                    <ProgressBar currentStep={7} totalSteps={8} />

                    <div className="text-center mb-8 stagger-item">
                        <div className="text-6xl mb-4">📝</div>
                        <h2 className="heading-premium text-3xl md:text-4xl mb-4">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB800] via-[#43AEDD] to-[#986ABF]">
                                ¡Último paso! Tus datos de contacto
                            </span>
                        </h2>
                        <p className="body-premium text-lg text-white/90">
                            Para enviarte la propuesta personalizada
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 stagger-item" style={{ animationDelay: '0.2s' }}>
                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Nombre */}
                            <div>
                                <label className="heading-premium block text-gray-900 mb-2 font-semibold">
                                    Nombre completo *
                                </label>
                                <input
                                    type="text"
                                    value={formData.nombre || ''}
                                    onChange={(e) => updateField('nombre', e.target.value)}
                                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${errors.nombre
                                            ? 'border-red-500 focus:border-red-500'
                                            : 'border-gray-300 focus:border-[#986ABF]'
                                        } focus:outline-none`}
                                    placeholder="Tu nombre"
                                />
                                {errors.nombre && <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>}
                            </div>

                            {/* Rol */}
                            <div>
                                <label className="heading-premium block text-gray-900 mb-2 font-semibold">
                                    Tu rol en la escuela *
                                </label>
                                <select
                                    value={formData.rol || ''}
                                    onChange={(e) => updateField('rol', e.target.value)}
                                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${errors.rol
                                            ? 'border-red-500 focus:border-red-500'
                                            : 'border-gray-300 focus:border-[#986ABF]'
                                        } focus:outline-none`}
                                >
                                    <option value="">Selecciona tu rol</option>
                                    <option value="Director/a">Director/a</option>
                                    <option value="Coordinador/a">Coordinador/a</option>
                                    <option value="Docente">Docente</option>
                                    <option value="Otro">Otro</option>
                                </select>
                                {errors.rol && <p className="text-red-500 text-sm mt-1">{errors.rol}</p>}
                            </div>

                            {/* Escuela */}
                            <div className="md:col-span-2">
                                <label className="heading-premium block text-gray-900 mb-2 font-semibold">
                                    Nombre de la escuela *
                                </label>
                                <input
                                    type="text"
                                    value={formData.escuela || ''}
                                    onChange={(e) => updateField('escuela', e.target.value)}
                                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${errors.escuela
                                            ? 'border-red-500 focus:border-red-500'
                                            : 'border-gray-300 focus:border-[#986ABF]'
                                        } focus:outline-none`}
                                    placeholder="Nombre completo de la institución"
                                />
                                {errors.escuela && <p className="text-red-500 text-sm mt-1">{errors.escuela}</p>}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="heading-premium block text-gray-900 mb-2 font-semibold">
                                    Correo electrónico *
                                </label>
                                <input
                                    type="email"
                                    value={formData.email || ''}
                                    onChange={(e) => updateField('email', e.target.value)}
                                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${errors.email
                                            ? 'border-red-500 focus:border-red-500'
                                            : 'border-gray-300 focus:border-[#986ABF]'
                                        } focus:outline-none`}
                                    placeholder="tu@email.com"
                                />
                                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                            </div>

                            {/* Teléfono */}
                            <div>
                                <label className="heading-premium block text-gray-900 mb-2 font-semibold">
                                    Teléfono *
                                </label>
                                <input
                                    type="tel"
                                    value={formData.telefono || ''}
                                    onChange={(e) => updateField('telefono', e.target.value)}
                                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${errors.telefono
                                            ? 'border-red-500 focus:border-red-500'
                                            : 'border-gray-300 focus:border-[#986ABF]'
                                        } focus:outline-none`}
                                    placeholder="55 1234 5678"
                                />
                                {errors.telefono && <p className="text-red-500 text-sm mt-1">{errors.telefono}</p>}
                            </div>

                            {/* Privacidad */}
                            <div className="md:col-span-2">
                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.privacidad || false}
                                        onChange={(e) => updateField('privacidad', e.target.checked)}
                                        className="mt-1 w-5 h-5 rounded border-2 border-gray-300 text-[#986ABF] focus:ring-[#986ABF]"
                                    />
                                    <span className="body-premium text-sm text-gray-700">
                                        Acepto el aviso de privacidad y autorizo el uso de mis datos para recibir información sobre los programas de CENDES *
                                    </span>
                                </label>
                                {errors.privacidad && <p className="text-red-500 text-sm mt-1">{errors.privacidad}</p>}
                            </div>
                        </div>

                        <div className="mt-8 flex justify-center">
                            <button
                                type="submit"
                                className="btn-premium px-12 py-4 text-white text-lg font-bold rounded-full shadow-2xl hover:scale-105 transition-all duration-300"
                            >
                                Enviar y recibir propuesta
                            </button>
                        </div>
                    </form>

                    <NavigationButtons
                        onBack={() => router.push('/steps/step-7-fecha')}
                        showNext={false}
                    />
                </div>
            </div>
        </div>
    );
}

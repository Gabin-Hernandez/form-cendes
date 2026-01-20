'use client';

export default function CadenaModal({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slideUp">
                {/* Header */}
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-white">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-4xl">
                            🛡️
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold">¡Excelente noticia!</h2>
                            <p className="text-green-100 text-lg">Tu escuela califica para un programa especial</p>
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="p-8">
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            Modelo Cadena de Protección
                        </h3>
                        <p className="text-gray-700 text-lg leading-relaxed mb-4">
                            Tu escuela cumple con los requisitos para participar en nuestro programa
                            <strong> Cadena de Protección</strong>, una iniciativa que permite llevar
                            nuestros programas de prevención <strong>SIN COSTO</strong> a tu institución.
                        </p>
                    </div>

                    <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-6 rounded-r-lg">
                        <h4 className="font-bold text-blue-900 mb-3 text-lg">¿Cómo funciona?</h4>
                        <ul className="space-y-3 text-blue-800">
                            <li className="flex items-start gap-3">
                                <span className="text-blue-500 font-bold text-xl">•</span>
                                <span>CENDES realiza la recaudación mediante donativos voluntarios de las familias</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-blue-500 font-bold text-xl">•</span>
                                <span>Tu escuela <strong>NO recibe ni gestiona dinero</strong></span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-blue-500 font-bold text-xl">•</span>
                                <span>Nosotros nos encargamos de toda la logística y administración</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-blue-500 font-bold text-xl">•</span>
                                <span>Tu escuela solo coordina espacios y comunicación con familias</span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-6 rounded-r-lg">
                        <h4 className="font-bold text-green-900 mb-3 text-lg">Beneficios adicionales</h4>
                        <ul className="space-y-3 text-green-800">
                            <li className="flex items-start gap-3">
                                <span className="text-green-500 text-xl">✓</span>
                                <span>Acceso a programas de alta calidad sin inversión inicial</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-green-500 text-xl">✓</span>
                                <span>Capacitación incluida para docentes y familias</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-green-500 text-xl">✓</span>
                                <span>Materiales educativos complementarios</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-green-500 text-xl">✓</span>
                                <span>Insignia "Escuela Protectora" al alcanzar 70% de participación</span>
                            </li>
                        </ul>
                    </div>

                    <p className="text-gray-600 text-sm italic mb-6">
                        En los siguientes pasos podrás seleccionar esta opción junto con otras alternativas disponibles.
                    </p>

                    <button
                        onClick={onClose}
                        className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-lg"
                    >
                        ¡Entendido! Continuar →
                    </button>
                </div>
            </div>
        </div>
    );
}

'use client';

export default function ProgressBar({ currentStep, totalSteps }) {
    const percentage = ((currentStep + 1) / totalSteps) * 100;

    return (
        <div className="w-full mb-8">
            <div className="flex justify-between items-center mb-3">
                <span className="heading-premium text-sm text-gray-700">
                    Paso {currentStep + 1} de {totalSteps}
                </span>
                <span className="heading-premium text-sm text-purple-600 font-semibold">
                    {Math.round(percentage)}%
                </span>
            </div>
            <div className="w-full h-1 bg-gradient-to-r from-gray-200 to-gray-100 rounded-full overflow-visible shadow-inner">
                <div
                    className="progress-glow h-full bg-gradient-to-r from-purple-500 via-pink-500 to-[#43AEDD] rounded-full transition-all duration-700 ease-out shadow-lg"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}


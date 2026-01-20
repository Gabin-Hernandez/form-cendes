'use client';

export default function NavigationButtons({
    onBack,
    onNext,
    showBack = true,
    showNext = true,
    nextLabel = 'Continuar',
    nextDisabled = false,
    loading = false
}) {
    return (
        <div className="flex gap-4 mt-8">
            {showBack && (
                <button
                    onClick={onBack}
                    disabled={loading}
                    className="glass glass-hover px-6 py-3 rounded-lg text-gray-700 heading-premium font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    ← Atrás
                </button>
            )}

            {showNext && (
                <button
                    onClick={onNext}
                    disabled={nextDisabled || loading}
                    className="btn-premium flex-1 px-6 py-3 rounded-lg text-white heading-premium font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Procesando...
                        </span>
                    ) : (
                        nextLabel
                    )}
                </button>
            )}
        </div>
    );
}


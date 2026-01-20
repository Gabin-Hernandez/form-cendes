export default function QuestionContainer({ title, subtitle, icon, children }) {
    return (
        <div className="min-h-[60vh] flex flex-col justify-center">
            {icon && (
                <div className="text-6xl mb-6 text-center animate-float stagger-item">
                    {icon}
                </div>
            )}

            {title && (
                <h2 className="heading-premium text-3xl md:text-4xl mb-4 text-center stagger-item">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB800] via-[#43AEDD] to-[#986ABF]">
                        {title}
                    </span>
                </h2>
            )}

            {subtitle && (
                <p className="body-premium text-lg text-white/90 mb-8 text-center max-w-2xl mx-auto stagger-item">
                    {subtitle}
                </p>
            )}

            <div className="mt-4 stagger-item">
                {children}
            </div>
        </div>
    );
}

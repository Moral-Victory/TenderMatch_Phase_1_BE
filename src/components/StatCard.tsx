export const StatCard = ({ title, value, subtext, icon: Icon, colorClass }: any) => {
    return (
        <div className="glass-panel group relative rounded-2xl p-6 overflow-hidden">
            {/* Background radial highlight */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 blur-3xl opacity-20 rounded-full transition-opacity group-hover:opacity-40 ${colorClass.split(' ')[0]}`} />

            <div className="relative z-10 flex items-center mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-white/5 ${colorClass}`}>
                    <Icon className="w-5 h-5 text-current drop-shadow-[0_0_8px_currentColor]" />
                </div>
                <h3 className="ml-4 text-sm font-medium tracking-wide text-gray-400 font-sans uppercase">{title}</h3>
            </div>

            <div className="relative z-10">
                <p className="text-4xl font-bold font-heading text-white tracking-tight drop-shadow-md">
                    {value}
                </p>
                <div className="mt-2 flex items-center text-xs font-mono">
                    <span className="text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-sm border border-emerald-500/20">{subtext}</span>
                </div>
            </div>

            {/* Glowing border effect mapped to pseudo elements via glow-border utility */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent pointer-events-none group-hover:border-indigo-500/20 transition-all duration-500" />
        </div>
    );
};

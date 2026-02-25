import type { Tender } from '../types/tender';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, Building2 } from 'lucide-react';

export const TenderCard = ({ tender }: { tender: Tender }) => {
    return (
        <div className="glass-panel glass-panel-hover group relative rounded-2xl p-6 transition-all duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <div className="w-24 h-24 bg-indigo-500/30 blur-[40px] rounded-full mix-blend-screen" />
            </div>

            <div className="relative z-10 flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-xl font-bold font-heading tracking-tight text-white mb-2 group-hover:text-indigo-300 transition-colors drop-shadow-md">
                        {tender.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-400 font-sans">
                        <Building2 className="w-4 h-4 text-gray-500" />
                        <span className="font-medium">{tender.organization}</span>
                    </div>
                </div>
                <span className={`px-3 py-1 text-[11px] font-bold tracking-widest uppercase rounded-md border border-white/10 backdrop-blur-md shadow-inner ${tender.status === 'Open' ? 'bg-emerald-500/10 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]' :
                        tender.status === 'Closed' ? 'bg-white/5 text-gray-400' :
                            'bg-indigo-500/10 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)]'
                    }`}>
                    {tender.status}
                </span>
            </div>

            <div className="relative z-10 flex flex-col gap-4">
                <div className="bg-black/40 rounded-xl p-4 border border-white/5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
                    <div className="flex justify-between items-center text-xs font-mono mb-2">
                        <span className="text-gray-500">AI Match Score</span>
                        <span className={`font-bold ${tender.matchScore > 80 ? 'text-emerald-400' : tender.matchScore > 50 ? 'text-yellow-400' : 'text-rose-400'}`}>
                            {tender.matchScore}%
                        </span>
                    </div>
                    <div className="w-full bg-black/80 rounded-full h-1.5 overflow-hidden relative">
                        <div
                            className={`absolute top-0 bottom-0 left-0 rounded-full shadow-[0_0_10px_currentColor] transition-all duration-1000 ${tender.matchScore > 80 ? 'bg-emerald-400' : tender.matchScore > 50 ? 'bg-yellow-400' : 'bg-rose-400'}`}
                            style={{ width: `${tender.matchScore}%` }}
                        >
                            <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-r from-transparent to-white/50" />
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-2 pt-4 border-t border-white/5">
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-400 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{new Date(tender.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <Link
                        to={`/tenders/${tender.id}`}
                        className="flex items-center justify-center p-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500 hover:text-white text-indigo-400 transition-all border border-indigo-500/20 group/btn shadow-[0_0_15px_rgba(99,102,241,0.1)] hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                    >
                        <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

import { useAuth } from '../context/AuthContext';
import { StatCard } from '../components/StatCard';
import { TenderCard } from '../components/TenderCard';
import { ShieldCheck, Zap, Activity, Orbit } from 'lucide-react';
import type { Tender } from '../types/tender';

const mockTenders: Tender[] = [
    { id: '1', title: 'Generative AI Pipeline', organization: 'NeoCorp Global', deadline: '2026-03-15', matchScore: 98, status: 'Open' },
    { id: '2', title: 'Quantum Encryption Module', organization: 'Cyberdyne Systems', deadline: '2026-04-01', matchScore: 89, status: 'Open' },
    { id: '3', title: 'Neural Network Optimization', organization: 'Synapse Core', deadline: '2026-03-20', matchScore: 75, status: 'Closed' },
];

export const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="space-y-10 relative">
            {/* Decorative top glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-32 bg-indigo-500/20 blur-[100px] pointer-events-none" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end relative z-10 border-b border-white/5 pb-8">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-3 tracking-tight">
                        System <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-500">Overview</span>
                    </h1>
                    <p className="text-gray-400 font-sans tracking-wide">
                        Welcome back, <span className="text-white font-medium">{user?.name}</span>. AI engine status operating at optimal capacity.
                    </p>
                </div>
                <div className="mt-6 md:mt-0 flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-xl backdrop-blur-md">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Engine Active</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                <StatCard
                    title="Optimal Matches"
                    value="1,402"
                    subtext="+24% accuracy"
                    icon={Orbit}
                    colorClass="text-indigo-400 bg-indigo-500/10 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
                />
                <StatCard
                    title="Active Queries"
                    value="89"
                    subtext="Processing..."
                    icon={Activity}
                    colorClass="text-fuchsia-400 bg-fuchsia-500/10 shadow-[0_0_20px_rgba(217,70,239,0.2)]"
                />
                <StatCard
                    title="Proposals Synced"
                    value="34"
                    subtext="Awaiting response"
                    icon={Zap}
                    colorClass="text-emerald-400 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                />
                <StatCard
                    title="Security Audits"
                    value="PASSED"
                    subtext="Zero vulnerabilities"
                    icon={ShieldCheck}
                    colorClass="text-cyan-400 bg-cyan-500/10 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                />
            </div>

            <div className="mt-12 relative z-10">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold font-heading text-white tracking-tight">Top Predictive Matches</h2>
                        <p className="text-sm text-gray-400 mt-1">High-confidence tender recommendations.</p>
                    </div>
                    <a href="/tenders" className="group flex items-center text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors bg-white/5 px-4 py-2 rounded-lg border border-white/10 hover:border-indigo-400/30">
                        View Dataset
                        <span className="inline-block transform group-hover:translate-x-1 transition-transform ml-2">→</span>
                    </a>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mockTenders.map(tender => (
                        <TenderCard key={tender.id} tender={tender} />
                    ))}
                </div>
            </div>
        </div>
    );
};

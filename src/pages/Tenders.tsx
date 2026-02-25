import type { Tender } from '../types/tender';
import { TenderCard } from '../components/TenderCard';
import { Filter, Download, Database } from 'lucide-react';

const allTenders: Tender[] = [
    { id: '1', title: 'Generative AI Pipeline', organization: 'NeoCorp Global', deadline: '2026-03-15', matchScore: 98, status: 'Open' },
    { id: '2', title: 'Quantum Encryption Module', organization: 'Cyberdyne Systems', deadline: '2026-04-01', matchScore: 89, status: 'Open' },
    { id: '3', title: 'Neural Network Optimization', organization: 'Synapse Core', deadline: '2026-03-20', matchScore: 75, status: 'Closed' },
    { id: '4', title: 'Distributed Ledger Core', organization: 'Hexagon FinTech', deadline: '2026-05-10', matchScore: 95, status: 'Open' },
    { id: '5', title: 'Autonomous Fleet Analytics', organization: 'AeroDynamics', deadline: '2026-04-15', matchScore: 82, status: 'Open' },
];

export const Tenders = () => {
    return (
        <div className="space-y-8 relative">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end bg-black/40 backdrop-blur-xl border border-white/5 p-8 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden">
                {/* Abstract background for header */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 blur-[80px] rounded-full pointer-events-none" />

                <div className="relative z-10 flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 border border-white/10 flex items-center justify-center backdrop-blur-md shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                        <Database className="w-8 h-8 text-indigo-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold font-heading text-white tracking-tight">Tender Analysis</h1>
                        <p className="text-gray-400 font-sans mt-1 max-w-md text-sm leading-relaxed">Cross-referenced database of active tenders ranked by machine learning suitability score.</p>
                    </div>
                </div>

                <div className="mt-6 lg:mt-0 flex gap-3 relative z-10 w-full lg:w-auto">
                    <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-all shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
                        <Filter className="w-4 h-4" />
                        Parameters
                    </button>
                    <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-indigo-600 rounded-xl text-sm font-medium text-white hover:bg-indigo-500 transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] border border-indigo-400/50">
                        <Download className="w-4 h-4" />
                        Export CSV
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                {allTenders.map(tender => (
                    <TenderCard key={tender.id} tender={tender} />
                ))}
            </div>
        </div>
    );
};

import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Fingerprint, ChevronRight } from 'lucide-react';

export const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'USER' | 'ADMIN1' | 'SUPERADMIN' | 'CUSTOMER_SUPPORT'>('USER');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const dummyToken = 'eyJhbGciOi...';
        login(dummyToken, {
            id: 1,
            name: 'System Admin',
            email,
            role: role
        });

        if (role === 'SUPERADMIN') navigate('/admin/organizations');
        else if (role === 'CUSTOMER_SUPPORT') navigate('/support/view/1');
        else navigate('/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#03040b] font-sans">
            {/* Immersive Deep Space / Node Background Effect */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/20 blur-[150px] rounded-full mix-blend-screen animate-pulse" />
                <div className="absolute top-[20%] left-[80%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fuchsia-900/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
            </div>

            <div className="z-10 w-full max-w-lg p-6">
                <div className="glass-panel backdrop-blur-3xl border border-white/10 rounded-3xl p-10 md:p-14 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden">

                    <div className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-500/20 blur-[60px] rounded-full" />

                    <div className="relative z-10">
                        <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-8 shadow-inner shadow-white/5 relative">
                            <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-2xl" />
                            <Fingerprint className="w-8 h-8 text-indigo-400 relative z-10" />
                        </div>

                        <h2 className="text-3xl font-heading font-bold text-white tracking-tight mb-2">
                            Authentication Portal
                        </h2>
                        <p className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-10">
                            Parallel Minds <span className="text-indigo-500">•</span> Security Level 4
                        </p>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">Operator ID</label>
                                    <input
                                        type="email"
                                        required
                                        className="block w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all font-sans shadow-inner"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="sysadmin@parallel-minds.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">Access Code</label>
                                    <input
                                        type="password"
                                        required
                                        className="block w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all font-sans shadow-inner font-mono tracking-widest"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••••••"
                                    />
                                </div>

                                <div className="pt-2">
                                    <label className="block text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">Clearance Protocol</label>
                                    <div className="relative">
                                        <select
                                            className="appearance-none block w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-gray-300 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all font-sans shadow-inner"
                                            value={role}
                                            onChange={(e) => setRole(e.target.value as any)}
                                        >
                                            <option value="USER" className="bg-black text-white">L1 - Basic Operator</option>
                                            <option value="ADMIN1" className="bg-black text-white">L2 - Organization Manager</option>
                                            <option value="SUPERADMIN" className="bg-black text-white">L0 - Root Access</option>
                                            <option value="CUSTOMER_SUPPORT" className="bg-black text-white">L3 - Service Terminal</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                            <ChevronRight className="w-4 h-4 text-gray-500 rotate-90" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6">
                                <button
                                    type="submit"
                                    className="group relative w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg bg-white text-black hover:bg-gray-100 focus:outline-none transition-all font-heading font-bold tracking-wide uppercase overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 via-indigo-500/10 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
                                    Initialize Link
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

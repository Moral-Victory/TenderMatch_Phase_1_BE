import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, FileText, User, BarChart, Users, Building, CreditCard, LifeBuoy, LogOut, Code2 } from 'lucide-react';

export const Sidebar = () => {
    const { user, hasRole, logout } = useAuth();
    const location = useLocation();

    const navigation = [
        { name: 'MatchMaker', href: '/dashboard', icon: LayoutDashboard, roles: ['USER', 'ADMIN1', 'CUSTOMER_SUPPORT'] },
        { name: 'Tender Analysis', href: '/tenders', icon: FileText, roles: ['USER', 'ADMIN1'] },
        { name: 'Vendor Profile', href: '/profile', icon: User, roles: ['USER', 'ADMIN1'] },
        { name: 'Deep Analytics', href: '/analytics', icon: BarChart, roles: ['ADMIN1'] },
        { name: 'Access Control', href: '/users', icon: Users, roles: ['ADMIN1'] },

        // SUPERADMIN
        { name: 'Platform Core', href: '/dashboard', icon: LayoutDashboard, roles: ['SUPERADMIN'] },
        { name: 'Organizations', href: '/admin/organizations', icon: Building, roles: ['SUPERADMIN'] },
        { name: 'Billing Configs', href: '/admin/subscriptions', icon: CreditCard, roles: ['SUPERADMIN'] },

        // CUSTOMER_SUPPORT
        { name: 'Support Tickets', href: '/support/view/1', icon: LifeBuoy, roles: ['CUSTOMER_SUPPORT'] },
    ];

    return (
        <div className="flex h-full flex-col bg-black/40 backdrop-blur-2xl border-r border-white/5 w-64 shadow-2xl relative z-20">
            <div className="flex items-center justify-start p-6 border-b border-white/5 gap-3">
                <div className="bg-gradient-to-br from-indigo-500 to-violet-600 p-2 rounded-xl mt-1 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                    <Code2 className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h1 className="text-xl font-bold font-heading tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Parallel Minds</h1>
                    <p className="text-[10px] uppercase font-mono tracking-widest text-indigo-400/80">TenderMatch AI</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
                <nav className="space-y-1">
                    {navigation.filter(item => hasRole(item.roles as any)).map((item) => {
                        const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`
                  flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 relative group overflow-hidden
                  ${isActive
                                        ? 'text-white bg-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] border border-white/10 glow-border'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-gray-200 border border-transparent'}
                `}
                            >
                                {isActive && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-transparent pointer-events-none" />
                                )}
                                <item.icon className={`mr-3 h-5 w-5 flex-shrink-0 transition-colors ${isActive ? 'text-indigo-400' : 'group-hover:text-indigo-300/70'}`} />
                                {item.name}
                            </Link>
                        )
                    })}
                </nav>
            </div>

            <div className="p-4 border-t border-white/5 bg-gradient-to-b from-transparent to-black/50">
                <div className="flex flex-col mb-4 p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                    <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                    <p className="text-xs text-indigo-400/70 uppercase tracking-widest font-mono mt-1 w-full">{user?.role}</p>
                </div>
                <button
                    onClick={logout}
                    className="w-full flex justify-center items-center px-4 py-3 text-sm font-medium text-gray-400 hover:text-white hover:bg-red-500/20 rounded-xl transition-colors border border-transparent hover:border-red-500/30 group"
                >
                    <LogOut className="mr-2 h-4 w-4 group-hover:text-red-400 transition-colors" />
                    Disconnect
                </button>
            </div>
        </div>
    );
};

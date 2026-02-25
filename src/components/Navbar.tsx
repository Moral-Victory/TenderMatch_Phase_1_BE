import { Bell, Search, Command } from 'lucide-react';

export const Navbar = () => {
    return (
        <header className="sticky top-0 bg-transparent backdrop-blur-xl border-b border-white/5 z-20">
            <div className="flex h-20 items-center justify-between px-6 lg:px-10">
                <div className="flex items-center flex-1">
                    <div className="max-w-md w-full relative group">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <Search className="h-4 w-4 text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
                        </div>
                        <input
                            type="text"
                            className="block w-full bg-black/40 border border-white/10 rounded-2xl py-2.5 pl-11 pr-4 text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-sans shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]"
                            placeholder="Query tender database..."
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                            <span className="flex items-center justify-center bg-white/5 border border-white/10 rounded-md px-1.5 py-0.5 text-xs text-gray-500">
                                <Command className="w-3 h-3 mr-0.5" /> K
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-6 ml-4">
                    <button className="relative p-2 text-gray-400 hover:text-white focus:outline-none transition-colors group">
                        <div className="absolute inset-0 bg-indigo-500/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-[#03040b] shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                        <Bell className="h-5 w-5 relative z-10" />
                    </button>

                    <div className="h-8 w-px bg-white/10" />

                    <button className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-fuchsia-500 flex items-center justify-center p-[2px]">
                            <div className="w-full h-full bg-black rounded-full border-2 border-transparent flex items-center justify-center overflow-hidden">
                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=transparent`} alt="avatar" className="w-full h-full object-cover p-1" />
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        </header>
    );
};

import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export const Layout = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-[#03040b] font-sans selection:bg-indigo-500/30">
            {/* Dynamic background effect common in PM aesthetic */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-violet-600/10 blur-[120px] rounded-full" />
            </div>

            <Sidebar />
            <div className="flex-1 flex flex-col relative overflow-hidden z-10 w-full backdrop-blur-3xl bg-black/20">
                <Navbar />
                <main className="flex-1 overflow-y-auto w-full max-w-7xl mx-auto p-4 md:p-8 lg:p-10 scroll-smooth">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

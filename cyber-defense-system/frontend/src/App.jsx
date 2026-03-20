import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Shield, History, Users, Terminal } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import ProtectionHistoryPage from './pages/ProtectionHistoryPage';

const SidebarMenu = () => {
    const location = useLocation();

    const navItems = [
        { name: 'Dashboard', path: '/', icon: Shield },
        { name: 'Protection History', path: '/protection-history', icon: History },
        { name: 'Attacker Profiles', path: '#', icon: Users, disabled: true },
        { name: 'System Logs', path: '#', icon: Terminal, disabled: true },
    ];

    return (
        <div className="w-64 bg-black/80 border-r border-gray-800 h-screen flex flex-col p-4 shadow-2xl z-50 fixed left-0 top-0">

            {/* Brand Header */}
            <div className="flex items-center gap-3 mb-10 pb-4 border-b border-gray-800">
                <div className="w-10 h-10 bg-blue-900/50 rounded-lg border border-blue-500 flex items-center justify-center">
                    <Shield size={24} className="text-blue-500" />
                </div>
                <div>
                    <h2 className="text-white font-bold tracking-widest text-sm">DEFENSE SOC</h2>
                    <p className="text-gray-500 font-mono text-xs">V. 4.0.1</p>
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 space-y-2">
                <h3 className="text-xs font-mono font-bold text-gray-600 uppercase tracking-widest mb-4 px-2">Operations Command</h3>

                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;

                    return item.disabled ? (
                        <div key={item.name} className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 cursor-not-allowed opacity-50">
                            <Icon size={18} />
                            <span className="font-semibold text-sm tracking-wide">{item.name}</span>
                        </div>
                    ) : (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-300 relative group
                ${isActive
                                    ? 'bg-blue-900/30 text-blue-400 border border-blue-500/30 font-bold shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                                    : 'text-gray-400 hover:bg-gray-900 hover:text-gray-200'}`}
                        >
                            <Icon size={18} className={isActive ? "animate-pulse" : "group-hover:scale-110 transition-transform"} />
                            <span className="text-sm tracking-wide">{item.name}</span>
                            {isActive && (
                                <span className="absolute left-0 top-1/4 h-1/2 w-1 bg-blue-500 rounded-r-md shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto border-t border-gray-800 pt-4 text-xs font-mono text-gray-600 text-center uppercase tracking-widest flex items-center justify-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse block"></span> Node Active
            </div>
        </div>
    );
};

function App() {
    return (
        <Router>
            <div className="flex h-screen bg-gray-950 overflow-hidden font-sans selection:bg-blue-500/30">

                {/* Global Sidebar Navigation */}
                <SidebarMenu />

                {/* Main Content Area (shifts to the right of the sidebar) */}
                <div className="flex-1 ml-64 relative bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-gray-950 to-gray-950 h-screen overflow-y-auto custom-scrollbar">

                    {/* Global background effects */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] opacity-10 pointer-events-none"></div>

                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/protection-history" element={<ProtectionHistoryPage />} />
                    </Routes>
                </div>

            </div>
        </Router>
    );
}

export default App;

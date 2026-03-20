import React, { useState, useEffect } from 'react';
import { Database, Shield, ShieldAlert, Lock, Unlock, Server } from 'lucide-react';

const DataVault = ({ isUnderAttack, onAttackCleared }) => {
    const [status, setStatus] = useState('SECURE');
    const [progress, setProgress] = useState(0);

    // Simulate ongoing data transfer
    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // React to attacks
    useEffect(() => {
        if (isUnderAttack) {
            setStatus('DEFENDING');
            // Auto-clear attack status after 3 seconds to show successful defense
            const timer = setTimeout(() => {
                setStatus('SECURE');
                if (onAttackCleared) onAttackCleared();
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [isUnderAttack, onAttackCleared]);

    return (
        <div className="bg-black/40 border border-gray-800 rounded-xl p-6 h-full flex flex-col backdrop-blur-md relative overflow-hidden group">
            {/* Background Effects */}
            <div className={`absolute inset-0 transition-opacity duration-500 ${status === 'DEFENDING' ? 'bg-red-900/10' : 'bg-blue-900/5'}`}></div>

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-800 relative z-10">
                <h2 className="text-xl font-black uppercase tracking-widest text-white flex items-center gap-3">
                    <Database className={status === 'DEFENDING' ? 'text-red-500 animate-bounce' : 'text-blue-500'} />
                    Classified Data Sync
                </h2>
                <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border flex items-center gap-2 ${status === 'SECURE'
                    ? 'border-green-500/50 bg-green-500/10 text-green-400'
                    : 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)] bg-red-500/20 text-white animate-pulse'
                    }`}>
                    {status === 'SECURE' ? <Shield size={14} /> : <ShieldAlert size={14} />}
                    {status}
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center relative z-10 w-full max-w-lg mx-auto">

                {/* Visual Server Nodes */}
                <div className="flex items-center justify-between w-full mb-12 relative px-8">
                    {/* Source Server */}
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-gray-900 border border-gray-700 rounded-xl flex items-center justify-center shadow-lg relative">
                            <Server className="text-gray-400" size={32} />
                            <div className="absolute -bottom-2 -right-2 w-4 h-4 rounded-full bg-green-500 animate-ping"></div>
                        </div>
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">HQ Server</span>
                    </div>

                    {/* Target Server (Vault) */}
                    <div className="flex flex-col items-center gap-3">
                        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 relative ${status === 'SECURE'
                            ? 'bg-blue-900/30 border-2 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.3)]'
                            : 'bg-black border-4 border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.8)] scale-110'
                            }`}>
                            <div className={`absolute inset-0 rounded-2xl border-2 transition-all duration-300 ${status === 'DEFENDING' ? 'border-red-400 scale-110 opacity-0 animate-ping' : 'border-blue-400/30 scale-100 opacity-100'}`}></div>
                            {status === 'SECURE' ? (
                                <Lock className="text-blue-400" size={36} />
                            ) : (
                                <ShieldAlert className="text-red-500 animate-pulse" size={40} />
                            )}
                        </div>
                        <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-widest flex items-center gap-2">
                            <Database size={12} /> Secure Vault
                        </span>
                    </div>
                </div>

                {/* Transfer Progress and Attack Vector Line */}
                <div className="w-full relative px-8 mb-6">
                    <div className="flex justify-between text-xs font-mono text-gray-500 mb-2">
                        <span>Encrypted Stream</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden relative border border-gray-800">
                        {/* Normal Data Stream */}
                        <div
                            className={`h-full transition-all duration-500 ease-linear ${status === 'SECURE' ? 'bg-blue-500' : 'bg-gray-600'}`}
                            style={{ width: `${progress}%` }}
                        ></div>

                        {/* Attack Intercept Visual */}
                        {status === 'DEFENDING' && (
                            <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-red-600 to-transparent animate-[slide_1s_ease-in-out_infinite]"></div>
                        )}
                    </div>
                </div>

                {/* Status Readout */}
                <div className="w-full bg-gray-950/50 border border-gray-800/50 rounded-lg p-4 font-mono text-sm">
                    {status === 'SECURE' ? (
                        <div className="text-blue-400/80 space-y-1">
                            <p>&gt; Enforcing AES-256 Encryption...</p>
                            <p>&gt; Zero anomalies detected.</p>
                            <p className="text-green-500 mt-2">&gt; Data transfer integrity: 100%</p>
                        </div>
                    ) : (
                        <div className="text-red-400 space-y-1 font-bold">
                            <p>&gt; WARNING: UNAUTHORIZED PAYLOAD DETECTED</p>
                            <p>&gt; INITIATING COUNTER-MEASURES...</p>
                            <p className="text-yellow-500 blink mt-2">&gt; PAYLOAD INTERCEPTED &amp; DESTROYED. FILE SECURE.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DataVault;

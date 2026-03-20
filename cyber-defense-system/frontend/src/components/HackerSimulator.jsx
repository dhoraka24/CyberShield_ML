import React, { useState } from 'react';
import { Terminal, Cpu, Network, Zap, Play, TerminalSquare } from 'lucide-react';

const attackTypes = [
    {
        id: 'sql',
        name: 'SQL Injection Payload',
        type: 'SQL Injection',
        icon: Database,
        desc: "Attempts to manipulate backend database queries",
        color: 'text-purple-500',
        bg: 'bg-purple-950/30 border-purple-500/30'
    },
    {
        id: 'ddos',
        name: 'Botnet DDoS Flood',
        type: 'DDoS',
        icon: Network,
        desc: "Overwhelms network with massive connection requests",
        color: 'text-orange-500',
        bg: 'bg-orange-950/30 border-orange-500/30'
    },
    {
        id: 'exfil',
        name: 'Data Exfiltration Script',
        type: 'Data Exfiltration',
        icon: Cpu,
        desc: "Attempts to siphon large encrypted file streams",
        color: 'text-red-500',
        bg: 'bg-red-950/30 border-red-500/30'
    },
    {
        id: 'brute',
        name: 'Brute Force SSH',
        type: 'Brute Force',
        icon: Terminal,
        desc: "Rapid dictionary attacks on administrative ports",
        color: 'text-yellow-500',
        bg: 'bg-yellow-950/30 border-yellow-500/30'
    }
];

// Need Database Icon for SQL attack
import { Database } from 'lucide-react';

const HackerSimulator = ({ onLaunchAttack, isDefending }) => {
    const [selectedAttack, setSelectedAttack] = useState(attackTypes[0]);
    const [isLaunching, setIsLaunching] = useState(false);

    const handleLaunch = () => {
        if (isDefending || isLaunching) return;

        setIsLaunching(true);
        // Pass the attack type back up to the parent to trigger the API
        onLaunchAttack(selectedAttack.type);

        // Reset launch button after a short delay
        setTimeout(() => {
            setIsLaunching(false);
        }, 1500);
    };

    return (
        <div className="bg-[#0a0a0a] border border-red-900/50 rounded-xl p-6 h-full flex flex-col relative overflow-hidden">
            {/* Hacker Theme Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(220,38,38,0.1),transparent_50%)] pointer-events-none"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.03)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 pointer-events-none"></div>

            <div className="flex items-center justify-between mb-6 pb-4 border-b border-red-900/50 relative z-10">
                <h2 className="text-xl font-black uppercase tracking-widest text-red-500 flex items-center gap-3">
                    <TerminalSquare /> Black Hat Console
                </h2>
                <div className="px-3 py-1 bg-red-950/50 border border-red-800 text-red-400 text-xs font-mono rounded">
                    SYS.OVR.ACTIVE
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-4 relative z-10">
                <p className="text-gray-400 text-sm font-mono mb-2">
                    Select a payload to deploy against the Defense Network's active data transfer.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    {attackTypes.map((attack) => {
                        const Icon = attack.icon;
                        const isSelected = selectedAttack.id === attack.id;
                        return (
                            <button
                                key={attack.id}
                                onClick={() => setSelectedAttack(attack)}
                                className={`flex flex-col text-left p-4 rounded-lg border transition-all duration-300 group ${isSelected
                                        ? `border-red-500 bg-red-950/40 shadow-[0_0_15px_rgba(239,68,68,0.2)]`
                                        : 'border-gray-800 bg-black/40 hover:border-red-900 hover:bg-red-950/20'
                                    }`}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <Icon className={isSelected ? 'text-red-400' : 'text-gray-500'} size={20} />
                                    <span className={`font-bold uppercase tracking-wider text-sm ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                                        {attack.name}
                                    </span>
                                </div>
                                <span className="text-xs font-mono text-gray-500">{attack.desc}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="mt-auto bg-black p-4 rounded-xl border border-gray-800 font-mono text-sm shadow-inner relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 to-transparent"></div>
                    <div className="text-red-400 mb-1">&gt; TARGET_IP: 192.168.1.100 (SECURE VAULT)</div>
                    <div className="text-red-400 mb-3">&gt; PAYLOAD_TYPE: {selectedAttack.type.toUpperCase()}</div>

                    <button
                        onClick={handleLaunch}
                        disabled={isDefending || isLaunching}
                        className={`w-full py-4 rounded font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 ${isDefending
                                ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                                : isLaunching
                                    ? 'bg-red-700 text-white animate-pulse border border-red-500'
                                    : 'bg-red-950 text-red-500 border border-red-600 hover:bg-red-900 hover:text-white hover:shadow-[0_0_20px_rgba(239,68,68,0.5)]'
                            }`}
                    >
                        {isDefending ? (
                            'Target Locked (Defending)'
                        ) : isLaunching ? (
                            <>Deploying Payload...</>
                        ) : (
                            <><Zap size={18} /> Launch Attack Vector</>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HackerSimulator;

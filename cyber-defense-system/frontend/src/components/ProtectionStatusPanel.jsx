import React, { useState, useEffect } from 'react';
import { ShieldAlert, ShieldCheck, Timer, AlertTriangle } from 'lucide-react';

const ProtectionStatusPanel = ({ isActive, triggerInfo, startTime, onTimerEnd }) => {
    // 5 minutes in seconds
    const [timeLeft, setTimeLeft] = useState(300);

    useEffect(() => {
        let timer;
        if (isActive) {
            if (timeLeft === 0) {
                onTimerEnd(); // Timer finished, trigger state change in App.jsx
            } else {
                timer = setInterval(() => {
                    setTimeLeft(prev => prev - 1);
                }, 1000);
            }
        } else {
            // Reset timer when inactive
            setTimeLeft(300);
        }

        return () => clearInterval(timer);
    }, [isActive, timeLeft, onTimerEnd]);

    // Format timeLeft to MM:SS
    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div className={`
      border rounded-xl p-4 h-full backdrop-blur-md transition-all duration-500 flex flex-col
      ${isActive
                ? 'bg-red-950/40 border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                : 'bg-black/40 border-gray-800'
            }
    `}>
            <div className="flex items-center gap-2 mb-4 border-b border-gray-800/50 pb-3">
                {isActive ? (
                    <ShieldAlert className="text-red-500 animate-pulse" size={24} />
                ) : (
                    <ShieldCheck className="text-gray-500" size={24} />
                )}
                <h2 className="text-xl font-bold bg-gradient-to-r from-gray-100 to-gray-400 bg-clip-text text-transparent uppercase tracking-wider">
                    Protection Layer
                </h2>
            </div>

            <div className="flex justify-between items-center mb-6">
                <span className="text-gray-400 font-mono text-sm">Status:</span>
                {isActive ? (
                    <span className="px-3 py-1 bg-red-500/20 text-red-500 border border-red-500/30 rounded-full font-bold text-sm flex items-center gap-2">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-ping absolute"></span>
                        <span className="w-2 h-2 bg-red-500 rounded-full relative"></span>
                        ACTIVE
                    </span>
                ) : (
                    <span className="px-3 py-1 bg-gray-800 text-gray-400 border border-gray-700 rounded-full font-bold text-sm">
                        INACTIVE
                    </span>
                )}
            </div>

            <div className="space-y-4 flex-1">
                {isActive ? (
                    <>
                        <div className="p-3 bg-black/30 border border-red-900/50 rounded-lg">
                            <div className="text-xs text-red-400/70 font-mono mb-1 uppercase tracking-wider">Trigger Source</div>
                            <div className="font-bold text-red-100 flex items-center gap-2">
                                <AlertTriangle size={14} className="text-red-500" />
                                {triggerInfo?.userId} / {triggerInfo?.ip}
                            </div>
                        </div>

                        <div className="p-3 bg-black/30 border border-red-900/50 rounded-lg">
                            <div className="text-xs text-red-400/70 font-mono mb-1 uppercase tracking-wider">Threat Level</div>
                            <div className="font-bold text-red-500 tracking-wider">HIGH</div>
                        </div>

                        <div className="p-3 bg-red-950/50 border border-red-500/30 rounded-lg flex justify-between items-center">
                            <div>
                                <div className="text-xs text-red-400/70 font-mono mb-1 uppercase tracking-wider flex items-center gap-1">
                                    <Timer size={12} /> Time Remaining
                                </div>
                                <div className="text-2xl font-mono font-black text-white">{formatTime(timeLeft)}</div>
                            </div>
                            <div className="w-12 h-12 rounded-full border-4 border-red-500/20 border-t-red-500 animate-spin"></div>
                        </div>

                        <div className="text-xs font-mono text-gray-500 pt-2 border-t border-gray-800/50">
                            Protection started: {startTime}
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-600 space-y-3">
                        <ShieldCheck size={48} className="opacity-20" />
                        <p className="font-mono text-sm text-center">Awaiting Threat Triggers.<br />System remains on standby.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProtectionStatusPanel;

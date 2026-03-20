import React, { useRef, useEffect } from 'react';
import { Terminal } from 'lucide-react';

const SystemLogPanel = ({ logs }) => {
    const endOfLogRef = useRef(null);

    // Auto-scroll to the bottom of the logs without scrolling the whole window
    useEffect(() => {
        endOfLogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, [logs]);

    const getLogColor = (type) => {
        switch (type) {
            case 'INFO':
                return 'text-blue-400';
            case 'WARNING':
                return 'text-yellow-400';
            case 'CRITICAL':
                return 'text-red-500 font-bold';
            case 'SUCCESS':
                return 'text-green-400';
            default:
                return 'text-gray-300';
        }
    };

    return (
        <div className="bg-black/60 border-2 border-gray-800 rounded-xl p-4 h-full flex flex-col backdrop-blur-md shadow-inner">
            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-800">
                <Terminal className="text-gray-400" size={18} />
                <h2 className="text-sm font-mono font-bold text-gray-400 tracking-widest uppercase">
                    System Execution Log
                </h2>
            </div>

            <div className="flex-1 overflow-y-auto space-y-1 font-mono text-xs md:text-sm custom-scrollbar pr-2 pb-2">
                {logs.map((log) => (
                    <div key={log.id} className="flex items-start break-words border-b border-gray-900/50 py-1 hover:bg-white/5 transition-colors">
                        <span className="text-gray-500 mr-2 whitespace-nowrap opacity-75">
                            {log.time}
                        </span>
                        <span className={`${getLogColor(log.type)} mr-2 whitespace-nowrap font-bold`}>
                            [{log.type}]
                        </span>
                        <span className={`${log.type === 'CRITICAL' ? 'text-red-300' : 'text-gray-300'}`}>
                            {log.message}
                        </span>
                    </div>
                ))}
                <div ref={endOfLogRef} />
            </div>

            <div className="mt-2 pt-2 border-t border-gray-800 font-mono text-xs text-green-500/70 flex items-center gap-2">
                <span className="animate-pulse w-2 h-2 bg-green-500 rounded-full inline-block"></span>
                <span>Awaiting input... _</span>
            </div>
        </div>
    );
};

export default SystemLogPanel;

import React from 'react';
import { Shield, Lock, Ban, Activity } from 'lucide-react';

const getActionIcon = (action) => {
    if (action.includes('Blocked')) return <Ban size={16} className="text-red-500" />;
    if (action.includes('Locked')) return <Lock size={16} className="text-orange-500" />;
    if (action.includes('Restricted')) return <Shield size={16} className="text-yellow-500" />;
    return <Activity size={16} className="text-blue-500" />;
};

const DefenseActionsPanel = ({ actions }) => {
    return (
        <div className="bg-black/50 border border-gray-800 rounded-xl p-4 h-full flex flex-col backdrop-blur-md">
            <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-2">
                <h2 className="text-lg font-bold text-gray-300 uppercase tracking-widest flex items-center gap-2">
                    <Shield className="text-blue-500" size={20} />
                    Automated Defense Actions
                </h2>
                <span className="text-xs font-mono text-gray-500 bg-gray-900 px-2 py-1 rounded">
                    {actions.length} ACTIONS
                </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
                {actions.length === 0 ? (
                    <div className="text-gray-500 flex flex-col items-center justify-center h-full">
                        <Shield size={32} className="mb-2 opacity-20" />
                        <p className="text-sm font-mono">No recent defense actions triggered.</p>
                    </div>
                ) : (
                    actions.map((item) => (
                        <div key={item.id} className="p-3 bg-gray-900/50 border-l-2 border-blue-500/50 rounded-r-lg hover:border-blue-400 transition-colors">
                            <div className="flex justify-between items-start mb-1">
                                <div className="flex items-center gap-2 font-bold text-gray-200 text-sm">
                                    {getActionIcon(item.action)}
                                    <span>{item.action}</span>
                                </div>
                                <span className="text-xs opacity-50 font-mono text-gray-400">{item.time}</span>
                            </div>
                            <div className="text-xs space-y-1 font-mono text-gray-400 mt-2 pl-6">
                                <p>Target: <span className="text-gray-300">{item.target}</span></p>
                                <p>Reason: <span className="text-gray-300">{item.reason}</span></p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default DefenseActionsPanel;

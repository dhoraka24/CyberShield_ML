import React from 'react';
import { History, Shield, AlertTriangle } from 'lucide-react';

const ProtectionHistoryLog = ({ history }) => {
    return (
        <div className="bg-black/50 border border-gray-800 rounded-xl p-4 h-full flex flex-col backdrop-blur-md overflow-x-auto">
            <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-2">
                <h2 className="text-lg font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <History className="text-gray-400" size={20} />
                    Protection History
                </h2>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 min-w-[700px]">
                <table className="w-full text-left font-mono text-xs">
                    <thead className="text-gray-500 border-b border-gray-800 sticky top-0 bg-black/90">
                        <tr>
                            <th className="py-3 px-2">Threat ID</th>
                            <th className="py-3 px-2">User / IP</th>
                            <th className="py-3 px-2">Score</th>
                            <th className="py-3 px-2">Duration</th>
                            <th className="py-3 px-2 text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/50">
                        {history.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center py-8 text-gray-600">No protection events in history log.</td>
                            </tr>
                        ) : (
                            history.map((record) => (
                                <tr key={record.id} className="hover:bg-white/5 transition-colors">
                                    <td className="py-3 px-2 text-gray-300">#{record.id}</td>
                                    <td className="py-3 px-2">
                                        <span className="text-red-400 font-bold block">{record.user}</span>
                                        <span className="text-gray-500">{record.ip}</span>
                                    </td>
                                    <td className="py-3 px-2">
                                        <span className="text-red-500 font-bold">{record.score}/100</span>
                                    </td>
                                    <td className="py-3 px-2 text-gray-400">
                                        <div className="block">{record.startTime}</div>
                                        <div className="text-gray-600">to {record.endTime}</div>
                                    </td>
                                    <td className="py-3 px-2 text-right">
                                        {record.status === 'Resolved' ? (
                                            <span className="bg-green-900/40 text-green-500 border border-green-500/30 px-2 py-1 rounded inline-flex items-center gap-1">
                                                <Shield size={12} /> Resolved
                                            </span>
                                        ) : (
                                            <span className="bg-yellow-900/40 text-yellow-500 border border-yellow-500/30 px-2 py-1 rounded inline-flex items-center gap-1">
                                                <AlertTriangle size={12} /> Active
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProtectionHistoryLog;

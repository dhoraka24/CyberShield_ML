import React, { useState, useEffect } from 'react';
import { History, Shield, AlertTriangle, ShieldCheck } from 'lucide-react';
import axios from 'axios';

const ProtectionHistoryPage = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/threats');
            // Sort by time descending
            const sorted = response.data.sort((a, b) => new Date(b.timeDetected) - new Date(a.timeDetected));
            setHistory(sorted);
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch protection history", error);
            setLoading(false);
        }
    };

    // Auto-refresh polling every 5 seconds
    useEffect(() => {
        fetchHistory(); // Initial fetch
        const interval = setInterval(() => {
            fetchHistory();
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const getThreatLevelStyle = (level) => {
        if (!level) return 'bg-gray-800 text-gray-400';
        switch (level.toUpperCase()) {
            case 'CRITICAL':
            case 'HIGH': return 'bg-red-900/40 text-red-500 border-red-500/50';
            case 'MEDIUM': return 'bg-orange-900/40 text-orange-500 border-orange-500/50';
            case 'LOW': return 'bg-yellow-900/40 text-yellow-500 border-yellow-500/50';
            default: return 'bg-gray-800 text-gray-400';
        }
    };

    return (
        <div className="p-6 md:p-10 w-full h-full text-white font-sans overflow-y-auto">
            {/* Header */}
            <header className="flex items-center gap-4 mb-8 border-b border-gray-800 pb-6">
                <div className="p-4 bg-blue-900/30 rounded-xl border border-blue-800">
                    <History size={36} className="text-blue-500" />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-gray-100 uppercase tracking-widest">
                        Protection History Log
                    </h1>
                    <p className="text-gray-400 font-mono text-sm tracking-widest mt-1">
                        Persistent Database Records of Automated Defense Actions
                    </p>
                </div>
            </header>

            {/* Main Log Table */}
            <div className="bg-black/50 border border-gray-800 rounded-xl p-4 md:p-8 backdrop-blur-md shadow-2xl relative min-h-[500px]">

                {/* Auto Refresh Indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-2 text-xs font-mono text-green-500 bg-green-950/30 px-3 py-1 rounded-full border border-green-500/30">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Live Sync Active
                </div>

                {loading && history.length === 0 ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 font-mono space-y-4">
                        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        <p>Retrieving classified records from database...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto mt-6">
                        <table className="w-full text-left font-mono text-sm">
                            <thead className="text-gray-400 border-b-2 border-gray-800 bg-gray-900/50">
                                <tr>
                                    <th className="py-4 px-4 font-semibold uppercase tracking-wider">Threat ID</th>
                                    <th className="py-4 px-4 font-semibold uppercase tracking-wider">IP Address</th>
                                    <th className="py-4 px-4 font-semibold uppercase tracking-wider text-center">Severity</th>
                                    <th className="py-4 px-4 font-semibold uppercase tracking-wider">Action Taken</th>
                                    <th className="py-4 px-4 font-semibold uppercase tracking-wider">Time Detected</th>
                                    <th className="py-4 px-4 font-semibold uppercase tracking-wider text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/50">
                                {history.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-12 text-gray-500">
                                            <ShieldCheck size={48} className="mx-auto mb-4 opacity-20" />
                                            [ NO PROTECTION EVENTS FOUND IN DATABASE RECORD ]
                                        </td>
                                    </tr>
                                ) : (
                                    history.map((record) => (
                                        <tr key={record.id} className="hover:bg-white/5 transition-colors group">
                                            <td className="py-4 px-4 text-gray-300 font-bold group-hover:text-blue-400">
                                                THT-{String(record.id).padStart(5, '0')}
                                            </td>
                                            <td className="py-4 px-4">
                                                <span className="text-red-400 font-bold block">{record.sourceIp}</span>
                                                <span className="text-gray-500 text-xs">{record.threatType}</span>
                                            </td>
                                            <td className="py-4 px-4 text-center">
                                                <div className="flex flex-col items-center justify-center gap-1">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold border ${getThreatLevelStyle(record.severity)}`}>
                                                        {record.severity?.toUpperCase()}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-4 font-bold text-gray-300">
                                                {record.actionTaken}
                                            </td>
                                            <td className="py-4 px-4 text-gray-400">
                                                <div className="block">{new Date(record.timeDetected).toLocaleString('en-US', { hour12: false })}</div>
                                            </td>
                                            <td className="py-4 px-4 text-right">
                                                {record.actionTaken === 'Blocked' ? (
                                                    <span className="bg-red-900/40 text-red-500 border border-red-500/30 px-3 py-1 rounded inline-flex items-center gap-2 font-bold">
                                                        <Shield size={14} /> IP BLOCKED
                                                    </span>
                                                ) : (
                                                    <span className="bg-green-900/40 text-green-500 border border-green-500/30 px-3 py-1 rounded inline-flex items-center gap-2 font-bold">
                                                        <ShieldCheck size={14} /> ACTIVE MITIGATION
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProtectionHistoryPage;

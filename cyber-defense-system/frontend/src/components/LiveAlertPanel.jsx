import React, { useState } from 'react';
import { AlertCircle, ShieldAlert, XCircle, Search, Ban } from 'lucide-react';
import axios from 'axios';

const alertIcons = {
    LOW: Search,
    MEDIUM: AlertCircle,
    HIGH: ShieldAlert,
    CRITICAL: ShieldAlert,
};

const getAlertColors = (level) => {
    switch (level) {
        case 'HIGH':
            return 'bg-red-950/40 border-red-500/50 text-red-400 animate-pulse';
        case 'MEDIUM':
            return 'bg-yellow-950/40 border-yellow-500/50 text-yellow-400';
        default:
            return 'bg-blue-950/40 border-blue-500/50 text-blue-400';
    }
};

const LiveAlertPanel = ({ alerts }) => {
    const [blockingIps, setBlockingIps] = useState(new Set());
    const [blockedIps, setBlockedIps] = useState(new Set());

    const handleBlockIp = async (ip) => {
        setBlockingIps(prev => new Set(prev).add(ip));
        try {
            await axios.post('http://localhost:8080/api/block-ip', { ipAddress: ip });
            setBlockedIps(prev => new Set(prev).add(ip));
        } catch (error) {
            console.error('Failed to block IP:', error);
        } finally {
            setBlockingIps(prev => {
                const next = new Set(prev);
                next.delete(ip);
                return next;
            });
        }
    };

    return (
        <div className="bg-black/40 border border-gray-800 rounded-xl p-4 h-full flex flex-col backdrop-blur-md">
            <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-2">
                <h2 className="text-xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent flex items-center gap-2">
                    🚨 Live Threat Alerts
                </h2>
                <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
                {alerts.length === 0 ? (
                    <div className="text-gray-500 flex flex-col items-center justify-center h-full">
                        <ShieldAlert size={48} className="mb-2 opacity-20" />
                        <p>System Monitoring Active.</p>
                        <p className="text-sm">No recent alerts.</p>
                    </div>
                ) : (
                    alerts.map((alert) => {
                        const Icon = alertIcons[alert.level] || ShieldAlert;
                        const colors = getAlertColors(alert.level);
                        const isBlocked = blockedIps.has(alert.ip) || alert.action === 'Blocked';
                        const isBlocking = blockingIps.has(alert.ip);

                        return (
                            <div key={alert.id} className={`p-3 rounded-lg border backdrop-blur-sm ${colors} transition-all duration-300 transform hover:scale-[1.02] flex flex-col`}>
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2 font-bold w-3/4">
                                        <Icon size={16} className="shrink-0" />
                                        <span className="truncate">{alert.level} THREAT</span>
                                    </div>
                                    <span className="text-xs opacity-75 font-mono shrink-0">{alert.time}</span>
                                </div>

                                <div className="text-sm space-y-1 mb-3 font-mono">
                                    <p><span className="opacity-70">IP:</span> {alert.ip}</p>
                                    <p className="text-white"><span className="opacity-70 text-current">Type:</span> {alert.type}</p>
                                </div>

                                <div className="mt-auto pt-2 border-t border-current/20 flex items-center justify-between text-xs font-bold uppercase">
                                    <div className="flex items-center gap-1">
                                        <XCircle size={12} /> Status: {isBlocked ? 'Blocked' : alert.action}
                                    </div>

                                    {!isBlocked && (
                                        <button
                                            onClick={() => handleBlockIp(alert.ip)}
                                            disabled={isBlocking}
                                            className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white rounded border border-red-400 flex items-center gap-1 transition-colors"
                                        >
                                            <Ban size={12} />
                                            {isBlocking ? 'Blocking...' : 'Block IP'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default LiveAlertPanel;

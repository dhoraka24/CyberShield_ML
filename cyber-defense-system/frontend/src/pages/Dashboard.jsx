import React, { useState, useEffect } from 'react';
import { ShieldCheck, Crosshair, Users, Activity, ShieldAlert, Fingerprint, Power, LayoutDashboard, BrainCircuit, TerminalSquare, X, Target } from 'lucide-react';
import axios from 'axios';
import { Client } from '@stomp/stompjs';
import StatCard from '../components/StatCard';
import LiveAlertPanel from '../components/LiveAlertPanel';
import AttackerProfile from '../components/AttackerProfile';
import ThreatChart from '../components/ThreatChart';
import NetworkHeatmap from '../components/NetworkHeatmap';
import SystemLogPanel from '../components/SystemLogPanel';
import ProtectionStatusPanel from '../components/ProtectionStatusPanel';
import DefenseActionsPanel from '../components/DefenseActionsPanel';
import HackerSimulator from '../components/HackerSimulator';
import DataVault from '../components/DataVault';
import ModelComparisonPanel from '../components/ModelComparisonPanel';

// Helper generating fake timestamps
const getTimestamp = () => new Date().toLocaleTimeString('en-US', { hour12: false });

function Dashboard() {
    const [stats, setStats] = useState({
        totalThreats: 0,
        activeAttackers: 0,
        blockedUsers: 0,
        status: 'SECURE'
    });

    const [alerts, setAlerts] = useState([]);
    const [profiles, setProfiles] = useState([]);
    const [logs, setLogs] = useState([]);
    const [defenseActions, setDefenseActions] = useState([]);
    const [activeNodes, setActiveNodes] = useState([]);
    const [chartData, setChartData] = useState([]);

    // --- NEW TAB & POPUP & DEFENSE SYSTEM STATE ---
    const [activeTab, setActiveTab] = useState('mission');
    const [autoDefenseEnabled, setAutoDefenseEnabled] = useState(true);
    const [highThreatPopup, setHighThreatPopup] = useState(null);
    const [dismissedAlerts, setDismissedAlerts] = useState(new Set());

    // --- AUTOMATED PROTECTION LAYER STATE ---
    const [isProtectionActive, setIsProtectionActive] = useState(false);
    const [protectionTrigger, setProtectionTrigger] = useState(null);

    // Global WebSocket Engine to fetch Intelligence Data
    useEffect(() => {
        // Fetch initial historical data first (optional) but we can just rely on streams for real-time feel
        // Set up STOMP Client
        const client = new Client({
            brokerURL: 'ws://localhost:8080/ws-defense',
            reconnectDelay: 5000,
            onConnect: () => {
                console.log('Connected to Defense Command STOMP');

                // Subscribe to real-time traffic
                client.subscribe('/topic/traffic', (message) => {
                    if (message.body) {
                        const trafficLog = JSON.parse(message.body);

                        setChartData(prev => {
                            const newData = [...prev, trafficLog];
                            if (newData.length > 50) newData.shift();
                            return newData;
                        });

                        setActiveNodes(prev => {
                            const newData = [...prev, trafficLog];
                            if (newData.length > 20) newData.shift();
                            return newData;
                        });

                        setLogs(prev => {
                            const newLogs = [{
                                id: trafficLog.id || Date.now(),
                                time: trafficLog.timestamp.split('T')[1].replace('Z', ''),
                                type: 'INFO',
                                message: `Packet received from ${trafficLog.sourceIp} -> ${trafficLog.destinationIp} (${trafficLog.protocol})`
                            }, ...prev];
                            return newLogs.slice(0, 15);
                        });
                    }
                });

                // Subscribe to critical alerts & threats
                client.subscribe('/topic/alerts', (message) => {
                    if (message.body) {
                        const threat = JSON.parse(message.body);

                        setAlerts(prev => {
                            const newAlerts = [{
                                id: threat.id || Date.now(),
                                level: threat.severity.toUpperCase(),
                                userId: 'Unknown',
                                ip: threat.sourceIp,
                                type: threat.threatType,
                                time: threat.timeDetected.split('T')[1].replace('Z', ''),
                                action: threat.actionTaken
                            }, ...prev];
                            return newAlerts.slice(0, 10);
                        });

                        setStats(prev => ({
                            ...prev,
                            totalThreats: prev.totalThreats + 1,
                            status: 'CRITICAL THREAT'
                        }));

                        setDefenseActions(prev => {
                            const actions = [{
                                id: threat.id || Date.now(),
                                action: 'Auto-Detect',
                                target: threat.sourceIp,
                                reason: `Threat Level: ${threat.severity.toUpperCase()}`,
                                time: threat.timeDetected.split('T')[1].replace('Z', '')
                            }, ...prev];
                            return actions.slice(0, 10);
                        });

                        // Trigger Popup & Protection Banner for non-dismissed High/Critical alerts
                        if (threat.severity === 'Critical' || threat.severity === 'High') {
                            const mappedAlert = {
                                id: threat.id || Date.now(),
                                userId: 'Unknown',
                                ip: threat.sourceIp,
                                attackType: threat.threatType,
                                newTime: getTimestamp()
                            };

                            setHighThreatPopup(prev => {
                                if (prev && prev.ip === mappedAlert.ip) return prev;
                                return mappedAlert;
                            });

                            if (!isProtectionActive) { // Using standard React functional approach for the toggle states is tricky without exhaustive dependencies, using a wrapper check
                                setIsProtectionActive(true);
                                setProtectionTrigger({
                                    userId: mappedAlert.userId,
                                    ip: mappedAlert.ip,
                                    time: getTimestamp()
                                });
                            }
                        }
                    }
                });
            }
        });

        client.activate();

        return () => {
            client.deactivate();
        };
    }, []);

    const handleTimerEnd = () => {
        setIsProtectionActive(false);
        setProtectionTrigger(null);
    };

    const handleSimulateTargetedAttack = async (type) => {
        const ip = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.1.${Math.floor(Math.random() * 255)}`;

        try {
            let endpoint = '';
            switch (type) {
                case 'SQL Injection':
                    endpoint = 'sql-injection';
                    break;
                case 'DDoS':
                    endpoint = 'ddos';
                    break;
                case 'Data Exfiltration':
                    endpoint = 'data-exfiltration';
                    break;
                case 'Brute Force':
                    endpoint = 'brute-force';
                    break;
                default:
                    endpoint = 'normal-traffic';
            }

            await axios.post(`http://localhost:9090/api/simulate/${endpoint}?targetIp=${ip}`);

            // Randomly update chart graph for visuals
            setChartData(prev => {
                const newData = [...prev.slice(1), { time: getTimestamp(), count: Math.floor(Math.random() * 50) + 20 }];
                return newData;
            });
            setActiveNodes(prev => [...prev.slice(-4), Math.floor(Math.random() * 80)]);

        } catch (error) {
            console.error("Failed to send simulation data to intelligence engine:", error);
        }
    };

    const handleDismissPopup = (e) => {
        if (e) e.stopPropagation();
        if (highThreatPopup?.id) {
            setDismissedAlerts(prev => new Set(prev).add(highThreatPopup.id));
        }
        setHighThreatPopup(null);
    };

    const handleViewThreat = (e) => {
        if (e) e.stopPropagation();
        setActiveTab('threats');
        handleDismissPopup();
    };

    return (
        <div className="w-full h-full relative flex flex-col p-4 md:p-6 overflow-hidden">

            {/* --- AUTOMATED DEFENSE WARNING BANNER --- */}
            {isProtectionActive && (
                <div className="w-full bg-red-600 font-bold tracking-widest text-center py-2 z-50 text-white uppercase animate-pulse border-b-4 border-red-900 shadow-[0_4px_20px_rgba(239,68,68,0.8)] flex items-center justify-center gap-3 relative shrink-0 mb-4 rounded-xl">
                    <ShieldAlert size={20} />
                    ⚠ AUTOMATED DEFENSE SYSTEM ACTIVATED ⚠
                    <ShieldAlert size={20} />
                </div>
            )}

            <div className={`w-full flex-1 flex flex-col transition-all duration-700 min-h-0`}>

                {/* Header */}
                <header className="flex flex-col md:flex-row justify-between items-center mb-4 shrink-0">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${isProtectionActive ? 'bg-red-900/50 animate-pulse border border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)]' : 'bg-gray-900/30 border border-gray-800'}`}>
                            <ShieldCheck size={36} className={`${isProtectionActive ? 'text-red-500' : 'text-blue-500'}`} />
                        </div>
                        <div>
                            <h1 className={`text-2xl md:text-3xl font-black bg-gradient-to-r bg-clip-text text-transparent uppercase tracking-wider ${isProtectionActive ? 'from-red-500 via-orange-400 to-yellow-500' : 'from-blue-400 via-cyan-400 to-blue-600'}`}>
                                Defense Command Center
                            </h1>
                            <p className="text-gray-400 font-mono text-sm tracking-widest uppercase flex items-center gap-2 mt-1">
                                <Activity size={12} className={`${isProtectionActive ? 'text-red-500' : 'text-green-500'} animate-pulse`} />
                                SOC Operations Active
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 md:mt-0">
                        {/* Auto-Defense Toggle */}
                        <div className="flex items-center gap-3 bg-gray-950 border border-gray-800 px-4 py-2 rounded-lg shadow-inner">
                            <span className={`text-xs font-bold tracking-widest uppercase ${autoDefenseEnabled ? 'text-green-400' : 'text-gray-500'}`}>
                                Auto-Defense
                            </span>
                            <button
                                onClick={() => {
                                    const newState = !autoDefenseEnabled;
                                    setAutoDefenseEnabled(newState);
                                    // Instantly clear protection layers if turned off
                                    if (!newState) {
                                        setIsProtectionActive(false);
                                        setProtectionTrigger(null);
                                    }
                                }}
                                className={`relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none flex-shrink-0 ${autoDefenseEnabled ? 'bg-green-500/30 border border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]' : 'bg-gray-800 border border-gray-700'}`}
                            >
                                <div className={`absolute left-1 top-1 w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300 ${autoDefenseEnabled ? 'translate-x-7 bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]' : 'translate-x-0 bg-gray-500'}`}>
                                    <Power size={12} className={autoDefenseEnabled ? 'text-green-950' : 'text-gray-900'} />
                                </div>
                            </button>
                        </div>

                        {/* Hidden button as we now use HackerSimulator tab, but keeping logic just in case */}
                    </div>
                </header>

                {/* --- Top Stats --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 shrink-0">
                    <StatCard
                        title="Total Threats"
                        value={stats.totalThreats.toString().padStart(4, '0')}
                        icon={ShieldAlert}
                        colorClass="text-red-500 border-red-500/20 bg-red-950/10"
                    />
                    <StatCard
                        title="Active Attackers"
                        value={stats.activeAttackers}
                        icon={Users}
                        colorClass="text-orange-500 border-orange-500/20 bg-orange-950/10"
                    />
                    <StatCard
                        title="Blocked IPs"
                        value={stats.blockedUsers}
                        icon={Fingerprint}
                        colorClass="text-blue-500 border-blue-500/20 bg-blue-950/10"
                    />
                    <StatCard
                        title="System Status"
                        value={stats.status}
                        icon={ShieldCheck}
                        colorClass={stats.status === 'SECURE' ? "text-green-500 border-green-500/20 bg-green-950/10" : "text-red-500 border-red-500/50 bg-red-950/30 animate-pulse"}
                    />
                </div>

                {/* --- Tab Navigation --- */}
                <div className="flex gap-2 mb-4 shrink-0 border-b border-gray-800 pb-2 overflow-x-auto custom-scrollbar">
                    {[
                        { id: 'mission', icon: Target, label: 'Mission Briefing' },
                        { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
                        { id: 'simulator', icon: Crosshair, label: 'Hacker Simulator (Interactive)' },
                        { id: 'models', icon: Activity, label: 'ML Model Performance' },
                        { id: 'threats', icon: ShieldAlert, label: 'Live Threats & Alerts' },
                        { id: 'intelligence', icon: BrainCircuit, label: 'Attacker Intelligence' },
                        { id: 'logs', icon: TerminalSquare, label: 'System Logs' },
                    ].map(tab => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-bold tracking-wider uppercase text-sm transition-all duration-300 whitespace-nowrap ${isActive
                                    ? 'bg-blue-900/30 text-blue-400 border-b-2 border-blue-500 shadow-[0_-10px_15px_-5px_rgba(59,130,246,0.1)]'
                                    : 'text-gray-500 hover:text-gray-300 hover:bg-gray-900/50'
                                    }`}
                            >
                                <Icon size={16} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* --- Main Dashboard Content Area --- */}
                <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pb-2 pr-2">

                    {activeTab === 'mission' && (
                        <div className="h-full flex flex-col gap-6 p-2 md:p-6 text-gray-200">
                            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 md:p-10 shadow-2xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.1),transparent_50%)] pointer-events-none"></div>

                                <h2 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-200 uppercase tracking-widest mb-2">
                                    Cyber Threat Detection System for Defense Networks
                                </h2>
                                <h3 className="text-xl text-blue-500 font-bold uppercase tracking-wider mb-8 flex items-center gap-3">
                                    <Target className="animate-pulse" />
                                    Mission Objectives
                                </h3>

                                <div className="space-y-8">
                                    <div>
                                        <h4 className="text-sm font-mono text-gray-500 uppercase tracking-widest border-b border-gray-800 pb-2 mb-4">Problem Statement</h4>
                                        <p className="text-lg leading-relaxed text-gray-300 font-medium border-l-4 border-blue-500 pl-4 bg-gray-950/30 p-4 rounded-r-lg">
                                            Develop a cybersecurity monitoring system that detects abnormal network behavior and potential cyber intrusions in secure defense communication networks using data analytics and ML models.
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-mono text-gray-500 uppercase tracking-widest border-b border-gray-800 pb-2 mb-4">Buildable Scope</h4>
                                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {[
                                                'Network traffic analysis',
                                                'Anomaly detection models',
                                                'Threat visualization',
                                                'Incident response dashboard'
                                            ].map((item, i) => (
                                                <li key={i} className="flex items-center gap-3 text-gray-300 font-medium bg-gray-950/50 p-4 rounded-lg border border-gray-800/50 hover:border-blue-500/30 transition-colors">
                                                    <span className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-gray-800">
                                        <p className="text-xs font-mono text-gray-600 uppercase tracking-widest text-center flex items-center justify-center gap-2">
                                            <ShieldCheck size={14} className="text-green-500" />
                                            System deployed and fully operational.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'overview' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
                            <div className="lg:col-span-2 flex flex-col gap-4 h-[800px] lg:h-full">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[50%]">
                                    <NetworkHeatmap activeNodes={activeNodes} />
                                    <ThreatChart data={chartData} />
                                </div>
                                <div className="h-[50%]">
                                    <DefenseActionsPanel actions={defenseActions} />
                                </div>
                            </div>
                            <div className="lg:col-span-1 h-[500px] lg:h-full">
                                <ProtectionStatusPanel
                                    isActive={isProtectionActive}
                                    triggerInfo={protectionTrigger}
                                    startTime={protectionTrigger?.time}
                                    onTimerEnd={handleTimerEnd}
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'simulator' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[800px] lg:h-full">
                            <div className="h-full">
                                <HackerSimulator
                                    onLaunchAttack={handleSimulateTargetedAttack}
                                    isDefending={isProtectionActive}
                                />
                            </div>
                            <div className="h-full">
                                <DataVault
                                    isUnderAttack={isProtectionActive}
                                    onAttackCleared={() => {
                                        // The DataVault handles its own visual clearing, 
                                        // but we keep this hook for future logic
                                    }}
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'models' && (
                        <div className="h-[800px] lg:h-full">
                            <ModelComparisonPanel alerts={alerts} />
                        </div>
                    )}

                    {activeTab === 'threats' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[800px] lg:h-full">
                            <div className="h-full">
                                <LiveAlertPanel alerts={alerts} />
                            </div>
                            <div className="h-full">
                                <DefenseActionsPanel actions={defenseActions} />
                            </div>
                        </div>
                    )}

                    {activeTab === 'intelligence' && (
                        <div className="h-[800px] lg:h-full flex flex-col min-h-0">
                            <h2 className="text-lg font-bold text-gray-400 mb-2 border-b border-gray-800 pb-2 uppercase tracking-wider shrink-0">
                                Primary Targets Intelligence
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-2 pb-2">
                                {profiles.length > 0 ? (
                                    profiles.map(profile => (
                                        <AttackerProfile key={profile.id} profile={profile} />
                                    ))
                                ) : (
                                    <div className="col-span-1 md:col-span-2 lg:col-span-3 h-full flex items-center justify-center text-gray-600 font-mono text-sm border border-gray-800/50 rounded-lg border-dashed">
                                        [ NO INTELLIGENCE DATA AVAILABLE ]
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'logs' && (
                        <div className="h-[800px] lg:h-full w-full max-w-5xl mx-auto">
                            <SystemLogPanel logs={logs} />
                        </div>
                    )}
                </div>

            </div>

            {/* --- HIGH THREAT POPUP MODAL (DISABLED BY USER REQUEST) --- */}
            {/* highThreatPopup && (
            <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
                <div className="bg-gray-950 border border-red-500 rounded-2xl p-6 md:p-8 shadow-[0_0_50px_rgba(239,68,68,0.4)] max-w-xl w-full animate-in zoom-in-95 duration-300">
                    <div className="flex justify-between items-start mb-6 border-b border-red-500/30 pb-4">
                        <div className="flex items-center gap-4 text-red-500">
                            <div className="bg-red-950 p-3 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                                <ShieldAlert size={36} className="animate-pulse" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black uppercase tracking-widest text-white">Critical Threat Detected</h3>
                                <p className="text-red-400 font-mono text-sm uppercase tracking-widest">Immediate Attention Required</p>
                            </div>
                        </div>
                        <button
                            onClick={handleDismissPopup}
                            className="text-gray-500 hover:text-white transition-colors bg-gray-900 border border-gray-800 rounded-lg p-2"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="bg-red-950/20 border border-red-500/20 rounded-xl p-5 mb-8 font-mono text-gray-300 space-y-3">
                        <div className="flex justify-between items-center border-b border-red-500/10 pb-2">
                            <span className="text-red-400/70 font-bold uppercase text-xs">Target User</span>
                            <span className="text-white font-bold">{highThreatPopup.userId}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-red-500/10 pb-2">
                            <span className="text-red-400/70 font-bold uppercase text-xs">Source Origin</span>
                            <span className="text-blue-400">{highThreatPopup.ip}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-red-500/10 pb-2">
                            <span className="text-red-400/70 font-bold uppercase text-xs">Attack Vector</span>
                            <span className="text-orange-400 font-bold">{highThreatPopup.attackType || highThreatPopup.type}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-red-500/10 pb-2">
                            <span className="text-red-400/70 font-bold uppercase text-xs">Time Detected</span>
                            <span>{highThreatPopup.newTime || new Date().toLocaleTimeString('en-US')}</span>
                        </div>

                        <div className={`mt-4 pt-4 flex items-center gap-3 text-sm font-bold uppercase tracking-widest rounded px-3 py-2 ${autoDefenseEnabled ? 'text-green-400 bg-green-950/30' : 'text-red-400 bg-red-950/50 blink'}`}>
                            <Activity size={18} />
                            {autoDefenseEnabled
                                ? "Automated Counter-Measures Initiated."
                                : "Auto-Defense OFF. Manual Intervention Required!"}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={handleViewThreat}
                            className="flex-1 bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-bold py-4 rounded-xl border border-red-400/50 uppercase tracking-widest transition-all shadow-lg shadow-red-500/20 hover:scale-[1.02]"
                        >
                            View Threat Analysis
                        </button>
                        <button
                            onClick={handleDismissPopup}
                            className="sm:flex-none px-6 bg-gray-900 border border-gray-700 hover:bg-gray-800 text-gray-300 font-bold py-4 rounded-xl uppercase tracking-widest transition-colors hover:text-white"
                        >
                            Dismiss
                    </div>
                </div>
            )} */}
        </div>
    );
}

export default Dashboard;

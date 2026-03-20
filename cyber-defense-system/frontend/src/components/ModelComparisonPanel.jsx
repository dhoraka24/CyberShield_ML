import React, { useState } from 'react';
import { Target, ShieldCheck, Cpu, Network, Activity, TrendingUp, CheckCircle, AlertTriangle, Radio } from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const emptyModel = {
    id: 'placeholder',
    name: 'Loading Model Data...',
    accuracy: 0,
    isBest: false,
    icon: Network,
    desc: 'Loading',
    color: 'gray',
    report: {
        precision: { normal: 0, anomaly: 0 },
        recall: { normal: 0, anomaly: 0 },
        f1: { normal: 0, anomaly: 0 }
    },
    confusionMatrix: {
        tn: 0, fp: 0,
        fn: 0, tp: 0
    }
};

const ModelComparisonPanel = ({ alerts = [] }) => {
    const [modelData, setModelData] = useState([emptyModel]);
    const [selectedModel, setSelectedModel] = useState(emptyModel);
    const [isLoading, setIsLoading] = useState(true);

    React.useEffect(() => {
        const fetchMetrics = async () => {
            try {
                const response = await fetch('http://127.0.0.1:8000/api/models/metrics');
                if (response.ok) {
                    const data = await response.json();

                    // Map string icon names to real Lucide components
                    const iconMap = {
                        'Network': Network,
                        'Target': Target,
                        'Cpu': Cpu
                    };

                    const processedData = data.map(m => ({
                        ...m,
                        icon: iconMap[m.iconName] || Network
                    }));

                    setModelData(processedData);

                    // Auto-select the best model
                    const best = processedData.find(m => m.isBest) || processedData[0];
                    setSelectedModel(best);
                    setIsLoading(false);
                }
            } catch (error) {
                console.error("Failed to fetch ML metrics:", error);
                setIsLoading(false);
            }
        };

        fetchMetrics();
    }, []);

    // Bar Chart Data
    const chartData = {
        labels: modelData.map(m => m.name),
        datasets: [
            {
                label: 'Accuracy (%)',
                data: modelData.map(m => m.accuracy),
                backgroundColor: modelData.map(m => m.isBest ? 'rgba(16, 185, 129, 0.8)' : 'rgba(59, 130, 246, 0.4)'),
                borderColor: modelData.map(m => m.isBest ? 'rgb(16, 185, 129)' : 'rgb(59, 130, 246)'),
                borderWidth: 2,
                borderRadius: 4,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: function (context) { return context.parsed.y + '%'; }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { color: 'rgba(255, 255, 255, 0.5)' }
            },
            x: {
                grid: { display: false },
                ticks: { color: 'rgba(255, 255, 255, 0.7)', font: { size: 10 } }
            }
        }
    };

    return (
        <div className="bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 h-full flex flex-col relative overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800 relative z-10 shrink-0">
                <h2 className="text-xl font-black uppercase tracking-widest text-blue-400 flex items-center gap-3">
                    <TrendingUp /> AI Engine Performance Matrix
                </h2>
                <div className="px-3 py-1 bg-blue-950/50 border border-blue-800 text-blue-400 text-xs font-mono rounded">
                    ML.MODELS.STATUS: ONLINE
                </div>
            </div>

            <div className="flex flex-col gap-6 flex-1 min-h-0 relative z-10 overflow-y-auto custom-scrollbar pr-2">

                {/* Top Section: Table and Bar Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Explicit Comparison Table */}
                    <div className="bg-gray-900/40 border border-gray-800 rounded-xl overflow-hidden shadow-inner flex flex-col">
                        <div className="p-4 border-b border-gray-800 bg-black/40">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <Activity size={16} className="text-blue-500" /> Advanced Metrics Comparison
                            </h4>
                        </div>
                        <div className="flex-1 overflow-x-auto">
                            <table className="w-full text-left text-sm font-mono text-gray-300">
                                <thead className="bg-gray-950 text-gray-500 text-xs uppercase">
                                    <tr>
                                        <th className="px-4 py-3 border-b border-gray-800">Model Name</th>
                                        <th className="px-4 py-3 border-b border-gray-800 text-center">Accuracy</th>
                                        <th className="px-4 py-3 border-b border-gray-800 text-center">Precision</th>
                                        <th className="px-4 py-3 border-b border-gray-800 text-center">Recall</th>
                                        <th className="px-4 py-3 border-b border-gray-800 text-center">F1 Score</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan="5" className="text-center py-8 text-gray-600 animate-pulse">
                                                Fetching Advanced Analytics...
                                            </td>
                                        </tr>
                                    ) : (
                                        modelData.map((model) => (
                                            <tr key={model.id}
                                                className={`border-b border-gray-800/50 transition-colors cursor-pointer
                                                    ${selectedModel.id === model.id ? `bg-${model.color}-900/20` : 'hover:bg-gray-900/60'}
                                                    ${model.isBest ? 'border-l-4 border-l-emerald-500 bg-emerald-950/10' : 'border-l-4 border-l-transparent'}
                                                `}
                                                onClick={() => setSelectedModel(model)}
                                            >
                                                <td className="px-4 py-3 flex items-center gap-2 font-bold whitespace-nowrap">
                                                    <model.icon size={16} className={`text-${model.color}-400`} />
                                                    <span className={model.isBest ? 'text-emerald-400' : 'text-gray-200'}>{model.name}</span>
                                                    {model.isBest && (
                                                        <span className="ml-2 text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/50 uppercase tracking-wider">
                                                            Best
                                                        </span>
                                                    )}
                                                </td>
                                                <td className={`px-4 py-3 text-center font-black ${model.isBest ? 'text-emerald-400' : 'text-blue-400'}`}>
                                                    {model.accuracy}%
                                                </td>
                                                {/* Average the normal/anomaly scores for the high-level table view */}
                                                <td className="px-4 py-3 text-center text-gray-400">
                                                    {((model.report.precision.normal + model.report.precision.anomaly) / 2).toFixed(2)}
                                                </td>
                                                <td className="px-4 py-3 text-center text-gray-400">
                                                    {((model.report.recall.normal + model.report.recall.anomaly) / 2).toFixed(2)}
                                                </td>
                                                <td className="px-4 py-3 text-center text-gray-400">
                                                    {((model.report.f1.normal + model.report.f1.anomaly) / 2).toFixed(2)}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Bar Chart Section */}
                    <div className="bg-gray-900/40 border border-gray-800 rounded-xl p-4 shadow-inner flex flex-col">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center justify-between">
                            Accuracy Visualization
                            {modelData.find(m => m.isBest) && (
                                <span className="text-[10px] text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900">
                                    {modelData.find(m => m.isBest).name} Leads
                                </span>
                            )}
                        </h4>
                        <div className="flex-1 relative min-h-[220px]">
                            {isLoading && (
                                <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 z-10">
                                    <span className="text-gray-400 text-xs animate-pulse">Loading AI Metrics...</span>
                                </div>
                            )}
                            <Bar data={chartData} options={{ ...chartOptions, maintainAspectRatio: false }} />
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Deep Dive into Selected Model */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Confusion Matrix Focus */}
                    <div className="bg-gray-900/40 border border-gray-800 rounded-xl p-5 shadow-inner flex flex-col">
                        <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-2">
                            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                                Confusion Matrix: <span className={`text-${selectedModel.color}-400`}>{selectedModel.name}</span>
                            </h4>
                            {selectedModel.isBest && (
                                <span className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold font-mono tracking-widest border border-emerald-500/30 bg-emerald-950/40 px-2 py-0.5 rounded-full">
                                    <ShieldCheck size={12} /> ACTIVE
                                </span>
                            )}
                        </div>

                        <div className="flex-1 flex flex-col items-center justify-center py-4">
                            {/* Matrix Grid */}
                            <div className="grid grid-cols-[auto_1fr] gap-3 w-full max-w-[320px]">
                                {/* Y Axis Label */}
                                <div className="flex items-center justify-center -rotate-90 text-[10px] font-bold text-gray-500 uppercase tracking-widest h-full w-8">
                                    Actual
                                </div>

                                <div className="flex flex-col gap-2">
                                    {/* X Axis Label */}
                                    <div className="text-center text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
                                        Predicted
                                    </div>

                                    {/* Labels */}
                                    <div className="grid grid-cols-2 gap-2 text-center text-[10px] text-gray-400 font-mono mb-1">
                                        <span>Normal (0)</span>
                                        <span>Anomaly (1)</span>
                                    </div>

                                    {/* Boxes */}
                                    <div className="grid grid-cols-2 gap-3">
                                        {/* True Negative */}
                                        <div className="aspect-square bg-blue-950/60 border border-blue-900 rounded-lg flex flex-col items-center justify-center relative group">
                                            <span className="text-3xl font-black text-blue-400">{selectedModel.confusionMatrix.tn}</span>
                                            <span className="text-[10px] text-blue-500/70 font-mono uppercase absolute bottom-2">True Neg</span>
                                        </div>

                                        {/* False Positive */}
                                        <div className="aspect-square bg-red-950/20 border border-red-900/50 rounded-lg flex flex-col items-center justify-center relative transition-colors duration-300 hover:bg-red-950/40 hover:border-red-500">
                                            <span className="text-3xl font-black text-gray-400 group-hover:text-red-400 transition-colors">{selectedModel.confusionMatrix.fp}</span>
                                            <span className="text-[10px] text-gray-600 font-mono uppercase absolute bottom-2 flex items-center gap-1"><AlertTriangle size={10} className="text-red-500" /> False Pos</span>
                                        </div>

                                        {/* False Negative */}
                                        <div className="aspect-square bg-red-950/20 border border-red-900/50 rounded-lg flex flex-col items-center justify-center relative transition-colors duration-300 hover:bg-red-950/40 hover:border-red-500">
                                            <span className="text-3xl font-black text-gray-400 group-hover:text-red-400 transition-colors">{selectedModel.confusionMatrix.fn}</span>
                                            <span className="text-[10px] text-gray-600 font-mono uppercase absolute bottom-2 flex items-center gap-1"><AlertTriangle size={10} className="text-red-500" /> False Neg</span>
                                        </div>

                                        {/* True Positive */}
                                        <div className="aspect-square bg-red-950/60 border border-red-900 rounded-lg flex flex-col items-center justify-center relative shadow-[inset_0_0_15px_rgba(239,68,68,0.2)]">
                                            <span className="text-3xl font-black text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">{selectedModel.confusionMatrix.tp}</span>
                                            <span className="text-[10px] text-red-500/70 font-mono uppercase absolute bottom-2">True Pos</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Live ML Prediction Feed */}
                    <div className="h-full bg-gray-900/40 border border-gray-800 rounded-xl p-5 shadow-inner flex flex-col font-mono relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600"></div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2 border-b border-gray-800 pb-2">
                            <Radio size={14} className="text-blue-500 animate-pulse" /> Live Prediction Feed
                        </h4>

                        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-2 min-h-[200px]">
                            {alerts.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-gray-600 text-[10px] uppercase gap-2">
                                    <Target size={24} className="opacity-20" />
                                    Waiting for network events...
                                </div>
                            ) : (
                                alerts.map((alert) => (
                                    <div key={alert.id} className="p-3 bg-black/60 border border-gray-800 rounded flex flex-col text-[10px] hover:border-gray-500 transition-colors">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-gray-500">{alert.time}</span>
                                            <span className={`font-bold uppercase ${alert.level === 'HIGH' || alert.level === 'CRITICAL' ? 'text-red-400' : alert.level === 'MEDIUM' ? 'text-yellow-400' : 'text-blue-400'}`}>
                                                [{alert.level}]
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1 mb-2 border-l-2 border-gray-700 pl-2">
                                            <span className="text-gray-600">Target IP:</span>
                                            <span className="text-gray-300">{alert.ip}</span>
                                            <span className="text-gray-600">Predicted Type:</span>
                                            <span className="text-gray-300">{alert.type}</span>
                                        </div>
                                        <div className="flex justify-between items-center pt-2 border-t border-gray-800/50">
                                            <span className="text-gray-500">Defense Action:</span>
                                            <span className="text-emerald-500 font-bold">{alert.action}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModelComparisonPanel;

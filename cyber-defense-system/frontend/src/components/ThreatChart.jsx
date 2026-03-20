import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const ThreatChart = ({ trafficData = [], threatData = [] }) => {

    // --- Line Chart: Network Traffic Over Time ---
    const lineChartData = {
        labels: trafficData.map(d => {
            const date = new Date(d.timestamp);
            return `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
        }).slice(-15),
        datasets: [
            {
                label: 'Packets/sec',
                data: trafficData.map(d => d.packetSize).slice(-15),
                borderColor: 'rgba(59, 130, 246, 1)',
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                tension: 0.4,
                fill: true,
                pointRadius: 2,
            }
        ]
    };

    const lineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
        },
        scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#9ca3af' } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#9ca3af' } },
        }
    };

    // --- Doughnut Chart: Attack Type Distribution ---
    // Count threat types
    const threatCounts = {};
    threatData.forEach(t => {
        threatCounts[t.threatType] = (threatCounts[t.threatType] || 0) + 1;
    });

    const doughnutData = {
        labels: Object.keys(threatCounts),
        datasets: [{
            data: Object.values(threatCounts),
            backgroundColor: [
                'rgba(239, 68, 68, 0.8)', // red
                'rgba(249, 115, 22, 0.8)', // orange
                'rgba(234, 179, 8, 0.8)', // yellow
                'rgba(168, 85, 247, 0.8)', // purple
                'rgba(59, 130, 246, 0.8)', // blue
            ],
            borderColor: '#111827',
            borderWidth: 2,
        }]
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'right', labels: { color: '#d1d5db', font: { size: 10 } } }
        },
        cutout: '70%'
    };

    return (
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 shadow-2xl h-full flex flex-col">
            <h3 className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-4 border-b border-gray-800 pb-2">
                Telemetric Analysis
            </h3>

            <div className="flex-1 min-h-0 flex flex-col gap-4">

                {/* Traffic Line Chart */}
                <div className="h-1/2 relative bg-black/30 rounded-lg p-2 border border-gray-800/50">
                    <h4 className="text-xs text-gray-500 uppercase font-bold absolute top-2 left-2 z-10">Real-Time Packets</h4>
                    <Line data={lineChartData} options={lineOptions} />
                </div>

                {/* Threat Type Doughnut */}
                <div className="h-1/2 relative bg-black/30 rounded-lg p-2 border border-gray-800/50 flex items-center justify-center">
                    <h4 className="text-xs text-gray-500 uppercase font-bold absolute top-2 left-2 z-10">Threat Distribution</h4>
                    {Object.keys(threatCounts).length > 0 ? (
                        <Doughnut data={doughnutData} options={doughnutOptions} />
                    ) : (
                        <div className="text-gray-600 font-mono text-xs text-center w-full mt-4">NO ACTIVE THREATS DETECTED</div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default ThreatChart;

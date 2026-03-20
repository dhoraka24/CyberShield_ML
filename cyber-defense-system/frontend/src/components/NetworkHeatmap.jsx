import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet icon not loading in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// A simple hash function to map IP address to Lat/Lng
const ipToGeo = (ip) => {
    if (!ip) return [20, 0];
    const parts = ip.split('.');
    if (parts.length !== 4) return [20, 0];

    // Hash to latitude between -60 and 60
    const lat = (parseInt(parts[0]) + parseInt(parts[1])) % 120 - 60;
    // Hash to longitude between -180 and 180
    const lng = (parseInt(parts[2]) + parseInt(parts[3])) % 360 - 180;

    return [lat, lng];
};

const NetworkHeatmap = ({ activeNodes = [], threats = [] }) => {
    return (
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 shadow-2xl h-full flex flex-col relative overflow-hidden group">
            <h3 className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                Global Attack Vectors
            </h3>
            <div className="flex-1 bg-black/50 rounded-lg relative overflow-hidden border border-gray-800">
                <MapContainer center={[20, 0]} zoom={2} style={{ height: '100%', width: '100%', background: '#0a0a0a' }} attributionControl={false}>
                    <TileLayer
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                    />

                    {/* Render active traffic nodes */}
                    {activeNodes.slice(-20).map((node, i) => {
                        const pos = ipToGeo(node.sourceIp);
                        return (
                            <CircleMarker
                                key={`node-${i}`}
                                center={pos}
                                radius={4}
                                fillColor="#3b82f6"
                                color="#1d4ed8"
                                weight={1}
                                fillOpacity={0.6}
                            >
                                <Popup className="bg-gray-900 text-white border-blue-500">
                                    <div className="font-mono text-xs">
                                        <div className="text-blue-400 font-bold">NODE: {node.sourceIp}</div>
                                        <div>Packets: {node.packetSize} bytes</div>
                                    </div>
                                </Popup>
                            </CircleMarker>
                        )
                    })}

                    {/* Render threats */}
                    {threats.map((threat, i) => {
                        const pos = ipToGeo(threat.sourceIp);
                        return (
                            <CircleMarker
                                key={`threat-${threat.id || i}`}
                                center={pos}
                                radius={8}
                                fillColor="#ef4444"
                                color="#991b1b"
                                weight={2}
                                fillOpacity={0.8}
                                className="animate-pulse"
                            >
                                <Popup>
                                    <div className="font-mono text-xs bg-gray-900 text-gray-200">
                                        <div className="text-red-500 font-bold">{threat.threatType}</div>
                                        <div>IP: {threat.sourceIp}</div>
                                        <div>Severity: {threat.severity}</div>
                                    </div>
                                </Popup>
                            </CircleMarker>
                        )
                    })}
                </MapContainer>

                {/* Scanner beam effect */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(59,130,246,0.1)_50%,transparent_100%)] h-full w-full animate-scan pointer-events-none"></div>
            </div>
        </div>
    );
};

export default NetworkHeatmap;

import React from 'react';
import { User, Shield, Target, Activity } from 'lucide-react';

const AttackerProfile = ({ profile }) => {
    const getStatusStyle = (status) => {
        switch (status) {
            case 'Blocked':
                return 'bg-red-900/40 text-red-500 border border-red-500/50';
            case 'Monitoring':
                return 'bg-yellow-900/40 text-yellow-500 border border-yellow-500/50';
            default:
                return 'bg-gray-800 text-gray-400';
        }
    };

    return (
        <div className="bg-black/50 p-4 rounded-xl border border-gray-800 hover:border-blue-500/50 transition-colors backdrop-blur-sm shadow-xl">
            <div className="flex justify-between items-start mb-4 border-b border-gray-800 pb-3">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-900/30 rounded-full text-blue-400">
                        <User size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-200">ID: {profile.userId}</h3>
                        <p className="text-sm font-mono text-gray-500">{profile.ip}</p>
                    </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${getStatusStyle(profile.status)}`}>
                    {profile.status}
                </span>
            </div>

            <div className="space-y-3 font-mono text-sm">
                <div className="flex items-center gap-2 text-gray-300">
                    <Target size={16} className="text-blue-500" />
                    <span className="opacity-70">Location:</span>
                    <span>{profile.location}</span>
                </div>
                <div className="flex items-start gap-2 text-gray-300">
                    <Activity size={16} className="text-orange-500 mt-1" />
                    <span className="opacity-70">Activity:</span>
                    <span className="text-orange-400 break-words">{profile.suspiciousActivity}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                    <Shield size={16} className={profile.threatScore > 50 ? 'text-red-500' : 'text-green-500'} />
                    <span className="opacity-70">Threat Score:</span>
                    <span className={`font-bold text-lg ${profile.threatScore > 50 ? 'text-red-500' : 'text-green-500'}`}>
                        {profile.threatScore}/100
                    </span>
                </div>
            </div>
        </div>
    );
};

export default AttackerProfile;

import React from 'react';

const StatCard = ({ title, value, colorClass, icon: Icon }) => {
    return (
        <div className={`p-4 rounded-xl border border-opacity-30 backdrop-blur-md bg-black bg-opacity-40 flex items-center justify-between ${colorClass}`}>
            <div>
                <h3 className="text-gray-400 text-sm font-semibold tracking-wider mb-1 uppercase">{title}</h3>
                <p className="text-3xl font-bold tracking-tight">{value}</p>
            </div>
            <div className="p-3 bg-opacity-20 rounded-lg">
                <Icon size={32} className="opacity-90" />
            </div>
        </div>
    );
};

export default StatCard;

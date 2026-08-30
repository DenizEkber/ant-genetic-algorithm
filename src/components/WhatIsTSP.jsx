import React from 'react';
import { Target, Shuffle, TrendingUp } from 'lucide-react';

const WhatIsTSP = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-around text-gray-800 p-6 space-y-8 lg:space-y-0 lg:space-x-8">
      
      {/* Sol tərəf: Qeyri-optimal yol */}
      <div className="flex-1 flex flex-col items-center p-6 bg-red-50 border-2 border-red-200 rounded-lg shadow-lg">
        <h3 className="text-2xl font-bold text-red-700 mb-4 flex items-center">
          <Shuffle size={28} className="mr-2" /> Qeyri-Optimal Yol
        </h3>
        <p className="text-center mb-4 text-gray-700">Təsadüfi bir marşrut (məsələn, A → C → B → E...) çox uzundur və xətlər bir-birini kəsir.</p>
        
        {/* Sadələşdirilmiş TSP Qrafı */}
        <svg width="250" height="200" viewBox="0 0 100 100">
          <circle cx="20" cy="20" r="5" fill="#3B82F6" />
          <text x="18" y="15" fontSize="5">A</text>
          <circle cx="80" cy="30" r="5" fill="#3B82F6" />
          <text x="78" y="25" fontSize="5">B</text>
          <circle cx="70" cy="80" r="5" fill="#3B82F6" />
          <text x="68" y="75" fontSize="5">C</text>
          <circle cx="30" cy="70" r="5" fill="#3B82F6" />
          <text x="28" y="65" fontSize="5">D</text>
          
          {/* Qeyri-optimal yol */}
          <path d="M 20 20 L 70 80 L 80 30 L 30 70 L 20 20" stroke="#EF4444" strokeWidth="2" fill="none" strokeDasharray="4" />
        </svg>
        <div className="text-xl font-semibold text-red-600 mt-4">Məsafə: 215 (Təxmini)</div>
      </div>

      {/* Sağ tərəf: Optimal yol */}
      <div className="flex-1 flex flex-col items-center p-6 bg-green-50 border-2 border-green-200 rounded-lg shadow-lg">
        <h3 className="text-2xl font-bold text-green-700 mb-4 flex items-center">
          <TrendingUp size={28} className="mr-2" /> Optimal Yol
        </h3>
        <p className="text-center mb-4 text-gray-700">Məqsəd ən qısa yolu tapmaqdır (A → B → C → D → A). Xətlər kəsişmir, məsafə minimaldır.</p>
        
        <svg width="250" height="200" viewBox="0 0 100 100">
          <circle cx="20" cy="20" r="5" fill="#3B82F6" />
          <text x="18" y="15" fontSize="5">A</text>
          <circle cx="80" cy="30" r="5" fill="#3B82F6" />
          <text x="78" y="25" fontSize="5">B</text>
          <circle cx="70" cy="80" r="5" fill="#3B82F6" />
          <text x="68" y="75" fontSize="5">C</text>
          <circle cx="30" cy="70" r="5" fill="#3B82F6" />
          <text x="28" y="65" fontSize="5">D</text>
          
          {/* Optimal yol */}
          <path d="M 20 20 L 80 30 L 70 80 L 30 70 L 20 20" stroke="#10B981" strokeWidth="2.5" fill="none" />
        </svg>
        <div className="text-xl font-semibold text-green-600 mt-4">Məsafə: 155 (Minimal)</div>
      </div>
    </div>
  );
};

export default WhatIsTSP;
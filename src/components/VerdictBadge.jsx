import React from 'react';
import { BadgeCheck, AlertTriangle } from 'lucide-react';

const VerdictBadge = ({ prediction }) => {
  const isAI = prediction === 'AI-Generated';
  
  return (
    <div className="flex flex-col items-center animate-in zoom-in fade-in duration-500 ease-out">
      <div 
        className={`px-8 py-4 rounded-2xl border-2 flex items-center gap-3 shadow-lg ${
          isAI 
            ? 'bg-[#ef4444]/10 border-[#ef4444] text-[#ef4444] shadow-[#ef4444]/20' 
            : 'bg-[#22c55e]/10 border-[#22c55e] text-[#22c55e] shadow-[#22c55e]/20'
        }`}
      >
        {isAI ? (
          <AlertTriangle className="w-8 h-8" />
        ) : (
          <BadgeCheck className="w-8 h-8" />
        )}
        <h2 className="text-3xl font-bold tracking-tight uppercase">
          {prediction}
        </h2>
      </div>
    </div>
  );
};

export default VerdictBadge;

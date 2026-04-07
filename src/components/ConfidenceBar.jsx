import React, { useEffect, useState } from 'react';

const ConfidenceBar = ({ probability, isAI }) => {
  const [fillWidth, setFillWidth] = useState(0);
  const percentage = Math.round(probability * 100);

  // Animate width on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setFillWidth(percentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  const colorClass = isAI ? 'bg-[#ef4444]' : 'bg-[#22c55e]';

  return (
    <div className="w-full mt-6 flex flex-col gap-2">
      <div className="flex justify-between items-end">
        <span className="text-[#a3a3a3] font-medium text-sm tracking-wide uppercase">
          Confidence
        </span>
        <span className="text-2xl font-bold font-mono text-[#f5f5f5]">
          {percentage}%
        </span>
      </div>
      
      <div className="h-4 w-full bg-[#1a1a1a] rounded-full border border-[#2a2a2a] overflow-hidden">
        <div 
          className={`h-full ${colorClass} transition-all duration-1000 ease-out`}
          style={{ width: `${fillWidth}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ConfidenceBar;

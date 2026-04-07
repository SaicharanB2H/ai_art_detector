import React from 'react';
import NeighbourGrid from './NeighbourGrid';
import { Sparkles, Library } from 'lucide-react';

const ExplanationPanel = ({ explanation, neighbours }) => {
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 sm:p-8 flex flex-col gap-8 shadow-xl h-full">
      <div className="flex flex-col gap-4">
        <h3 className="flex items-center gap-2 text-xl font-bold text-[#f5f5f5]">
          <Sparkles className="w-5 h-5 text-[#7c3aed]" />
          Why this prediction?
        </h3>
        
        <div className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl p-5 text-sm sm:text-base text-[#d4d4d4] leading-relaxed relative">
          <div className="absolute top-0 left-0 w-1 h-full bg-[#7c3aed] rounded-l-xl"></div>
          {/* Explanation text could have multiple lines/paragraphs */}
          {explanation.split('\n').map((paragraph, idx) => (
            <p key={idx} className={idx > 0 ? "mt-3" : ""}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 mt-auto">
        <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-2">
          <h3 className="flex items-center gap-2 text-lg font-bold text-[#f5f5f5]">
            <Library className="w-5 h-5 text-[#a3a3a3]" />
            Retrieved Neighbours
          </h3>
          <span className="text-xs text-[#a3a3a3] bg-[#0f0f0f] px-2 py-1 rounded-md border border-[#2a2a2a] font-mono">
            K={neighbours ? neighbours.length : 0}
          </span>
        </div>
        
        <p className="text-[#a3a3a3] text-sm">
          Images visually similar to your upload from our index:
        </p>

        <NeighbourGrid neighbours={neighbours} />
      </div>
    </div>
  );
};

export default ExplanationPanel;

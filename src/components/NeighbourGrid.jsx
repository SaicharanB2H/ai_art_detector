import React from 'react';
import { API_BASE_URL } from '../services/api';

const NeighbourGrid = ({ neighbours }) => {
  if (!neighbours || neighbours.length === 0) return null;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
      {neighbours.map((neighbour, index) => {
        const isAI = neighbour.label === 'AI-Generated';
        const borderColor = isAI ? 'border-[#ef4444]' : 'border-[#22c55e]';
        const labelColor = isAI ? 'text-[#ef4444]' : 'text-[#22c55e]';
        // Convert similarity to percentage
        const similarityScore = Math.round(neighbour.similarity * 100);
        
        // Calculate animation delay for stagger effect
        const animationDelay = `${index * 100}ms`;
        
        // Construct image url
        const imageUrl = `${API_BASE_URL}${neighbour.url}`;

        return (
          <div 
            key={index} 
            className={`group relative flex flex-col bg-[#0f0f0f] rounded-lg border-2 ${borderColor} overflow-hidden transition-transform hover:scale-105 animate-[fade-in_0.5s_ease-out_forwards]`}
            style={{ animationDelay }}
          >
            {/* Image Thumbnail */}
            <div className={`w-full aspect-square flex items-center justify-center bg-black relative`}>
              <img 
                src={imageUrl} 
                alt={neighbour.filename}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="absolute inset-0 hidden items-center justify-center p-2 bg-[#1a1a1a]">
                <span className="text-[#a3a3a3] text-xs text-center border-b border-dashed border-[#a3a3a3]/50 pb-1 w-full truncate px-1">
                  {neighbour.filename}
                </span>
              </div>
            </div>
            
            {/* Label */}
            <div className="py-2 px-1 text-center bg-[#1a1a1a] border-t border-[#2a2a2a]">
              <span className={`text-[10px] font-bold uppercase tracking-wider ${labelColor}`}>
                {isAI ? 'AI' : 'REAL'}
              </span>
            </div>

            {/* Hover Tooltip for Similarity */}
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
              <div className="text-center">
                <p className="text-[#f5f5f5] text-sm font-bold font-mono">
                  {similarityScore}%
                </p>
                <p className="text-[10px] text-[#a3a3a3] uppercase tracking-wider">
                  Similarity
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NeighbourGrid;

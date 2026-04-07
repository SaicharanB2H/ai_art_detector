import React, { useState, useEffect } from 'react';

const LoadingOverlay = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = [
    "Extracting visual features...",
    "Searching vector database...",
    "Analysing neighbours...",
    "Generating explanation..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2000); // Change message every 2 seconds

    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <div className="fixed inset-0 z-50 bg-[#0f0f0f]/80 backdrop-blur-sm flex flex-col items-center justify-center transition-opacity duration-300">
      <div className="p-8 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl flex flex-col items-center gap-6 shadow-2xl max-w-sm w-full mx-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-[#2a2a2a] rounded-full"></div>
          <div className="absolute inset-0 border-4 border-[#7c3aed] rounded-full border-t-transparent animate-spin"></div>
        </div>
        <div className="text-center h-8 flex items-center justify-center">
          <p className="text-[#f5f5f5] font-medium text-lg animate-pulse transition-all duration-300 flex-1">
            {messages[messageIndex]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;

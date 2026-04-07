import React from 'react';
import { ArrowRight, Database, Image as ImageIcon, Box, Cpu, FileCheck } from 'lucide-react';

const steps = [
  { id: 1, label: 'Image Upload', icon: <ImageIcon className="w-6 h-6" /> },
  { id: 2, label: 'ViT Encoder', icon: <Cpu className="w-6 h-6" /> },
  { id: 3, label: 'Chroma DB', icon: <Database className="w-6 h-6" /> },
  { id: 4, label: 'Top-K Retrieval', icon: <Box className="w-6 h-6" /> },
  { id: 5, label: 'Majority Vote', icon: <FileCheck className="w-6 h-6" /> },
  { id: 6, label: 'Model Reasoning', icon: <SparklesIcon className="w-6 h-6" /> },
  { id: 7, label: 'Final Result', icon: <ArrowRight className="w-6 h-6" /> },
];

function SparklesIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}

const PipelineDiagram = () => {
  return (
    <div className="w-full overflow-x-auto py-8">
      <div className="flex items-center min-w-max px-4">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-[#1a1a1a] border-2 border-[#2a2a2a] flex items-center justify-center text-[#7c3aed] shadow-lg relative z-10 transition-transform hover:scale-110 hover:border-[#7c3aed]">
                {step.icon}
              </div>
              <span className="text-sm font-bold text-[#f5f5f5] whitespace-nowrap">
                {step.label}
              </span>
            </div>
            
            {index < steps.length - 1 && (
              <div className="flex-1 w-12 sm:w-20 mx-2 flex items-center relative -mt-8">
                <div className="h-1 w-full bg-[#2a2a2a]"></div>
                <ArrowRight className="w-5 h-5 text-[#2a2a2a] absolute right-0 -translate-x-1" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default PipelineDiagram;

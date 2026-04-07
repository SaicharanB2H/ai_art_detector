import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import VerdictBadge from '../components/VerdictBadge';
import ConfidenceBar from '../components/ConfidenceBar';
import ExplanationPanel from '../components/ExplanationPanel';
import { RefreshCw, Activity } from 'lucide-react';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  // Protect route if accessed directly without state
  useEffect(() => {
    if (!state) {
      navigate('/', { replace: true });
    }
  }, [state, navigate]);

  if (!state) return null;

  const { imagePreview, prediction, probability, explanation, neighbours, freq_figure } = state;
  const isAI = prediction === 'AI-Generated';

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black tracking-tight text-[#f5f5f5]">
          Analysis Results
        </h1>
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#2a2a2a] hover:border-[#7c3aed] text-[#f5f5f5] rounded-lg transition-all text-sm font-medium"
        >
          <RefreshCw className="w-4 h-4" />
          Try Another Image
        </button>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Column - Image & Verdict */}
        <div className="flex flex-col gap-6">
          <div className="w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-[#2a2a2a] bg-[#1a1a1a] shadow-xl relative group">
            <img
              src={imagePreview}
              alt="Analyzed subject"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col items-center p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl shadow-xl">
            <VerdictBadge prediction={prediction} />
            <div className="w-full max-w-md mt-6">
              <ConfidenceBar probability={probability} isAI={isAI} />
            </div>
            <p className="mt-6 text-center text-[#a3a3a3] font-medium text-lg leading-relaxed max-w-sm">
              Our system is <span className="text-[#f5f5f5] font-bold">{Math.round(probability * 100)}%</span> confident that this image is {prediction}.
            </p>
          </div>
        </div>

        {/* Right Column - Explanation Panel */}
        <div className="flex flex-col h-full">
          <ExplanationPanel
            explanation={explanation}
            neighbours={neighbours}
          />
        </div>
      </div>

      {/* Frequency Analysis */}
      {freq_figure && (
        <div className="w-full mt-8 lg:mt-12 animate-in slide-in-from-bottom flex justify-center">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-xl w-full">
            <div className="w-full border-b border-[#2a2a2a] pb-4">
              <h3 className="flex items-center gap-2 text-xl font-bold text-[#f5f5f5]">
                <Activity className="w-5 h-5 text-[#3b82f6]" />
                Frequency Domain Analysis
              </h3>
              <p className="text-[#a3a3a3] text-sm mt-2">
                This visualization breaks down the high and low-frequency components of the image. AI generators often leave distinct artificial artifacts in the frequency domain that help determine authenticity.
              </p>
            </div>

            <div className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl overflow-hidden p-4 sm:p-6 flex justify-center items-center">
              <img
                src={`data:image/png;base64,${freq_figure}`}
                alt="Frequency Analysis Data Diagram"
                className="max-w-full rounded-lg h-auto max-h-[800px] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;

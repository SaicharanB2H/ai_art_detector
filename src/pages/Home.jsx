import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UploadZone from '../components/UploadZone';
import LoadingOverlay from '../components/LoadingOverlay';
import { analyzeImage } from '../services/api';
import { Image as ImageIcon, Sparkles, HelpCircle } from 'lucide-react';

// Helper to create dummy files for examples
const createExampleFile = async (name, color) => {
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 400, 400);

  // Add some text or pattern just so it's not totally blank
  ctx.fillStyle = '#ffffff';
  ctx.font = '30px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(name, 200, 200);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      const file = new File([blob], name, { type: 'image/jpeg' });
      resolve(file);
    }, 'image/jpeg', 0.9);
  });
};

const exampleCards = [
  {
    id: 1,
    title: 'Known AI',
    filename: "AI-Image",
    color: '#ef4444',
    icon: <Sparkles className="w-5 h-5 text-[#ef4444]" />
  },
  {
    id: 2,
    title: 'Known Real',
    filename: 'real_painting_01.jpg',
    color: '#22c55e',
    icon: <ImageIcon className="w-5 h-5 text-[#22c55e]" />
  },
  {
    id: 3,
    title: 'Unknown',
    filename: 'mystery_art.jpg',
    color: '#7c3aed',
    icon: <HelpCircle className="w-5 h-5 text-[#7c3aed]" />
  }
];

const Home = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Cleanup object URL
  useEffect(() => {
    return () => {
      if (filePreview) URL.revokeObjectURL(filePreview);
    };
  }, [filePreview]);

  const handleFileSelect = (file) => {
    setError(null);
    setSelectedFile(file);
    if (filePreview) URL.revokeObjectURL(filePreview);
    setFilePreview(URL.createObjectURL(file));
  };

  const handleClear = () => {
    setSelectedFile(null);
    if (filePreview) URL.revokeObjectURL(filePreview);
    setFilePreview(null);
    setError(null);
  };

  const loadExample = async (example) => {
    setIsLoading(true); // show a tiny loading state if it takes time
    try {
      const file = await createExampleFile(example.filename, example.color);
      handleFileSelect(file);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsLoading(true);
    setError(null);

    try {
      // Make backend request
      const result = await analyzeImage(selectedFile);

      // Navigate to results page with data
      navigate('/results', {
        state: {
          imagePreview: filePreview,
          prediction: result.prediction,
          probability: result.probability,
          explanation: result.explanation,
          neighbours: result.neighbours,
          freq_figure: result.freq_figure
        }
      });
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 w-full max-w-6xl mx-auto px-4 py-12 flex flex-col items-center">
      {isLoading && <LoadingOverlay />}

      {/* Hero Section */}
      <div className="text-center max-w-3xl mb-12">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 bg-gradient-to-r from-[#7c3aed] to-[#d8b4fe] text-transparent bg-clip-text">
          AI vs Real Art Detector
        </h1>
        <p className="text-lg sm:text-xl text-[#a3a3a3] leading-relaxed">
          Upload an image to instantly verify its authenticity. Our system uses advanced
          <span className="text-[#f5f5f5] font-semibold mx-1">Vision Transformers</span> and
          <span className="text-[#f5f5f5] font-semibold mx-1">RAG (Retrieval-Augmented Generation)</span>
          to analyze visual features against a massive vector database.
        </p>
      </div>

      {/* Upload Area */}
      <div className="w-full mb-16">
        {error && (
          <div className="w-full max-w-2xl mx-auto mb-6 p-4 bg-[#ef4444]/10 border border-[#ef4444] rounded-lg text-[#ef4444] text-center font-medium">
            {error}
          </div>
        )}
        <UploadZone
          file={selectedFile}
          filePreview={filePreview}
          onFileSelect={handleFileSelect}
          onClear={handleClear}
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
        />
      </div>

      {/* Examples Section */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-[1px] flex-1 bg-[#2a2a2a]"></div>
          <p className="text-[#a3a3a3] text-sm uppercase tracking-widest font-bold">Or try an example</p>
          <div className="h-[1px] flex-1 bg-[#2a2a2a]"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {exampleCards.map((example) => (
            <button
              key={example.id}
              onClick={() => loadExample(example)}
              className="bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#7c3aed] rounded-xl p-6 flex flex-col items-center gap-4 group transition-all hover:bg-[#1a1a1a]/80"
            >
              <div
                className="w-full aspect-video rounded-lg flex items-center justify-center border border-[#2a2a2a] group-hover:scale-[1.02] transition-transform"
                style={{ backgroundColor: `${example.color}20` }}
              >
                {example.icon}
              </div>
              <div className="text-center">
                <h3 className="text-[#f5f5f5] font-bold text-lg">{example.title}</h3>
                <p className="font-mono text-xs text-[#a3a3a3] mt-1">{example.filename}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

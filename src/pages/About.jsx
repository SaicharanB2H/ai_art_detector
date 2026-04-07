import React from 'react';
import PipelineDiagram from '../components/PipelineDiagram';

const Section = ({ title, children }) => (
  <section className="mb-12">
    <h2 className="text-2xl font-bold text-[#f5f5f5] mb-6 flex items-center gap-3">
      <div className="w-2 h-8 bg-[#7c3aed] rounded-full"></div>
      {title}
    </h2>
    <div className="text-[#a3a3a3] leading-relaxed space-y-4">
      {children}
    </div>
  </section>
);

const TechCard = ({ name, iconUrl }) => (
  <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4 flex items-center gap-4 hover:border-[#7c3aed] transition-colors">
    <div className="w-10 h-10 rounded bg-[#0f0f0f] border border-[#2a2a2a] flex items-center justify-center p-2">
      <img src={iconUrl} alt={name} className="w-full h-full object-contain" />
    </div>
    <span className="font-bold text-[#f5f5f5]">{name}</span>
  </div>
);

const About = () => {
  const techStack = [
    { name: 'Python', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'PyTorch', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
    { name: 'React', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'FastAPI', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
  ];

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4 text-[#f5f5f5]">
          How It Works
        </h1>
        <p className="text-lg text-[#a3a3a3] max-w-2xl mx-auto">
          Understanding the pipeline behind the AI vs Real Art Detector.
        </p>
      </div>

      <Section title="The Pipeline">
        <p>
          Our detection system utilizes a combination of advanced Machine Learning techniques
          to determine the authenticity of an artwork. Instead of relying solely on a simple classifier,
          we use a <strong>Retrieval-Augmented Generation (RAG)</strong> approach.
        </p>
        
        <div className="my-10 p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl shadow-xl overflow-hidden">
          <PipelineDiagram />
        </div>

        <p>
          When you upload an image, it is passed through a <strong>Vision Transformer (ViT)</strong> encoder 
          to extract distinct visual features. These features are mapped into a high-dimensional vector space.
        </p>
        <p>
          We then query a <strong>ChromaDB</strong> vector database containing thousands of embeddings from known 
          AI-generated and real artworks. The system retrieves the Top-K nearest neighbours (the most visually similar images).
        </p>
        <p>
          Finally, a majority vote determines the most likely prediction, and a Language Model (Gemini)
          synthesizes the distances and labels to explain <em>why</em> the image received its classification.
        </p>
      </Section>

      <Section title="Tech Stack">
        <p className="mb-6">
          Built with cutting-edge tools across the stack.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {techStack.map(tech => (
            <TechCard key={tech.name} name={tech.name} iconUrl={tech.url} />
          ))}
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4 flex items-center gap-4 hover:border-[#7c3aed] transition-colors">
            <div className="w-10 h-10 rounded bg-[#0f0f0f] border border-[#2a2a2a] flex items-center justify-center font-bold text-[#7c3aed] text-xl">
              ViT
            </div>
            <span className="font-bold text-[#f5f5f5]">ViT</span>
          </div>
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4 flex items-center gap-4 hover:border-[#7c3aed] transition-colors">
            <div className="w-10 h-10 rounded bg-[#0f0f0f] border border-[#2a2a2a] flex items-center justify-center font-bold text-[#7c3aed] text-xs">
              DB
            </div>
            <span className="font-bold text-[#f5f5f5]">ChromaDB</span>
          </div>
          {/* <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4 flex items-center gap-4 hover:border-[#7c3aed] transition-colors"> */}
            {/* <div className="w-10 h-10 rounded bg-[#0f0f0f] border border-[#2a2a2a] flex items-center justify-center font-bold text-[#7c3aed] text-lg">
              ✨
            </div>
            <span className="font-bold text-[#f5f5f5]">Gemini</span> */}
          {/* </div> */}
        </div>
      </Section>
    </div>
  );
};

export default About;

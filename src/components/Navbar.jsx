import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ScanSearch } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const getLinkClasses = (path) => {
    const isActive = location.pathname === path;
    return `text-lg font-medium transition-colors duration-200 ${
      isActive ? 'text-[#7c3aed] border-b-2 border-[#7c3aed]' : 'text-[#a3a3a3] hover:text-[#f5f5f5]'
    }`;
  };

  return (
    <nav className="border-b border-[#2a2a2a] bg-[#0f0f0f] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 text-white hover:text-[#7c3aed] transition-colors">
          <ScanSearch className="w-7 h-7" />
          <span className="font-bold text-xl tracking-tight hidden sm:block">AI vs Real Art Detector</span>
          <span className="font-bold text-xl tracking-tight sm:hidden">Detector</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/" className={getLinkClasses('/')}>
            Home
          </Link>
          <Link to="/about" className={getLinkClasses('/about')}>
            About
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

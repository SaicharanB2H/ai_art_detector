import React, { useCallback, useState } from 'react';
import { UploadCloud, FileImage, X, Loader2 } from 'lucide-react';

const UploadZone = ({ file, filePreview, onFileSelect, onClear, onAnalyze, isLoading }) => {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const droppedFile = e.dataTransfer.files[0];
        validateAndSelectFile(droppedFile);
        e.dataTransfer.clearData();
      }
    },
    [onFileSelect]
  );

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSelectFile(e.target.files[0]);
    }
  };

  const validateAndSelectFile = (file) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      alert('Only JPG, PNG, and WEBP formats are supported.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds the 10MB limit.');
      return;
    }
    onFileSelect(file);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-6">
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all min-h-[300px] ${
          isDragActive
            ? 'border-[#7c3aed] bg-[#7c3aed]/10 animate-pulse'
            : file
            ? 'border-[#2a2a2a] bg-[#1a1a1a]'
            : 'border-[#2a2a2a] bg-[#1a1a1a] hover:border-[#7c3aed]/50 hover:bg-[#1a1a1a]/80'
        }`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {file ? (
          <div className="w-full flex flex-col items-center gap-4 animate-in fade-in duration-300">
            <button
              onClick={onClear}
              disabled={isLoading}
              className="absolute top-4 right-4 p-2 bg-[#0f0f0f] rounded-full text-[#a3a3a3] hover:text-white transition-colors border border-[#2a2a2a] hover:border-[#7c3aed] disabled:opacity-50"
              aria-label="Clear file"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative w-full max-w-[240px] aspect-square rounded-lg overflow-hidden border border-[#2a2a2a] bg-[#0f0f0f] flex items-center justify-center">
              {filePreview ? (
                <img
                  src={filePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <FileImage className="w-16 h-16 text-[#a3a3a3]" />
              )}
            </div>
            <div className="text-center">
              <p className="font-mono text-sm text-[#f5f5f5] truncate max-w-[280px]">
                {file.name}
              </p>
              <p className="text-xs text-[#a3a3a3] mt-1">{formatFileSize(file.size)}</p>
            </div>
          </div>
        ) : (
          <>
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={handleFileInput}
            />
            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center cursor-pointer w-full h-full"
            >
              <div className="w-16 h-16 bg-[#0f0f0f] rounded-full flex items-center justify-center border border-[#2a2a2a] mb-4">
                <UploadCloud className="w-8 h-8 text-[#7c3aed]" />
              </div>
              <h3 className="text-xl font-bold text-[#f5f5f5] mb-2">
                Click to browse or drag and drop
              </h3>
              <p className="text-sm text-[#a3a3a3]">Accepts JPG, PNG, WEBP (max 10MB)</p>
            </label>
          </>
        )}
      </div>

      <button
        onClick={onAnalyze}
        disabled={!file || isLoading}
        className="w-full py-4 px-6 rounded-lg font-bold text-lg text-white bg-[#7c3aed] hover:bg-[#6d28d9] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-row items-center justify-center gap-3 border border-[#7c3aed] hover:border-[#6d28d9]"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-6 h-6 animate-spin" />
            Processing Image...
          </>
        ) : (
          'Analyse Image'
        )}
      </button>
    </div>
  );
};

export default UploadZone;

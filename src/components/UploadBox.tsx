import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, X, Video } from 'lucide-react';

interface UploadBoxProps {
  onFileSelect: (base64Data: string, mediaType: 'image' | 'video') => void;
  selectedPreview: string | null;
  selectedType: 'image' | 'video' | null;
  onClear: () => void;
}

export const UploadBox: React.FC<UploadBoxProps> = ({
  onFileSelect,
  selectedPreview,
  selectedType,
  onClear
}) => {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');
    
    if (!isImage && !isVideo) {
      alert('Unsupported file format. Please upload an image or video.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onFileSelect(e.target.result as string, isImage ? 'image' : 'video');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      {selectedPreview ? (
        <div className="relative border border-slate-200 rounded-xl overflow-hidden shadow-sm max-w-md mx-auto">
          {selectedType === 'image' ? (
            <img
              src={selectedPreview}
              alt="Media upload preview"
              className="w-full h-56 object-cover"
            />
          ) : (
            <video
              src={selectedPreview}
              controls
              className="w-full h-56 object-cover"
            />
          )}
          <button
            onClick={onClear}
            className="absolute top-3 right-3 bg-slate-900/80 hover:bg-slate-900 text-white rounded-full p-1.5 transition shadow-md"
            title="Remove Media"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="p-2.5 bg-slate-900/60 backdrop-blur-xs text-white text-[11px] font-bold uppercase absolute bottom-0 left-0 right-0 flex items-center gap-1.5 px-4">
            {selectedType === 'image' ? <ImageIcon className="w-3.5 h-3.5" /> : <Video className="w-3.5 h-3.5" />}
            <span>Attachment Preview Enabled</span>
          </div>
        </div>
      ) : (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={onButtonClick}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition flex flex-col items-center justify-center min-h-[180px] ${
            dragActive
              ? 'border-[#09A1A1] bg-[#E9FFFF]/40'
              : 'border-slate-300 hover:border-[#09A1A1] hover:bg-slate-50/50'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="image/*,video/*"
            onChange={handleChange}
          />
          <div className="p-3 bg-[#E9FFFF] text-[#09A1A1] rounded-full mb-3 shadow-xs">
            <Upload className="w-6 h-6" />
          </div>
          <p className="text-sm font-bold text-slate-800">
            Drag & Drop or <span className="text-[#09A1A1] hover:underline font-extrabold">browse files</span>
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Supports JPEG, PNG, MP4, and WebM (Max 50MB)
          </p>
        </div>
      )}
    </div>
  );
};

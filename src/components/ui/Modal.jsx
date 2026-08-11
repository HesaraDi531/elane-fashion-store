import React from 'react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#FAF9F6] max-w-lg w-full p-8 shadow-2xl z-10 border border-[#E8E5DD]">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#1A1A1A]">
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>
  );
}
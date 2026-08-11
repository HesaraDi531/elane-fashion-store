import React from 'react';
import { X } from 'lucide-react';

export default function Drawer({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-[#FAF9F6] h-full p-6 z-10 shadow-2xl overflow-y-auto">
        <div className="flex justify-between items-center pb-4 border-b border-[#E8E5DD] mb-6">
          <h3 className="font-serif text-lg tracking-widest">{title}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}
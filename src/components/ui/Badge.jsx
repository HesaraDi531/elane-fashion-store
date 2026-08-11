import React from 'react';

export default function Badge({ children, type = 'default' }) {
  const styles = {
    default: "bg-[#1A1A1A] text-[#FAF9F6]",
    sale: "bg-[#A83232] text-[#FAF9F6]",
    neutral: "bg-[#E8E5DD] text-[#1A1A1A]"
  };

  return (
    <span className={`inline-block px-2.5 py-1 text-[9px] uppercase tracking-widest font-medium ${styles[type] || styles.default}`}>
      {children}
    </span>
  );
}
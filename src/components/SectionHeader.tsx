import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-5xl font-extrabold text-white mb-3 tracking-tight leading-tight">
        {title}
      </h2>
      <p className="text-xl text-blue-300 font-light italic">
        {subtitle}
      </p>
      <div className="w-24 h-1 bg-blue-500 mx-auto mt-6 rounded-full"></div>
    </div>
  );
}
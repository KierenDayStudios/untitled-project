import React from 'react';
import { Linkedin, Bird, Gamepad2, Youtube } from 'lucide-react';

interface SocialLinksProps {
  linkedin: string;
  bluesky: string;
  itchio: string;
  youtube: string;
}

export default function SocialLinks({ linkedin, bluesky, itchio, youtube }: SocialLinksProps) {
  return (
    <div className="flex flex-wrap justify-center gap-6 mt-4">
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center px-6 py-3 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-colors text-lg font-semibold shadow-md"
      >
        <Linkedin className="mr-3" size={24} /> LinkedIn
      </a>
      <a
        href={bluesky}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors text-lg font-semibold shadow-md"
      >
        <Bird className="mr-3" size={24} /> Bluesky
      </a>
      <a
        href={itchio}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center px-6 py-3 bg-red-700 text-white rounded-full hover:bg-red-800 transition-colors text-lg font-semibold shadow-md"
      >
        <Gamepad2 className="mr-3" size={24} /> itch.io
      </a>
      <a
        href={youtube}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors text-lg font-semibold shadow-md"
      >
        <Youtube className="mr-3" size={24} /> YouTube
      </a>
    </div>
  );
}
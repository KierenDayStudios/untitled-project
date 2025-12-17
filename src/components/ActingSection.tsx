import React from 'react';
import { Film, Mic } from 'lucide-react';

export default function ActingSection() {
  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl max-w-4xl mx-auto">
      <h3 className="text-3xl font-semibold text-white mb-6 flex items-center">
        <Film className="mr-3 text-red-400" size={30} /> My Acting Career & Skills
      </h3>
      <div className="text-gray-300 leading-relaxed text-lg space-y-4">
        <p>
          I began my acting career when I first started college. I took an acting class as an elective and once I began I loved it. I was an extremely shy person before I began acting. It opened up a new world to me where I could be many people, not just myself.
        </p>
        <p>
          I learned a great deal about how to feel real emotion and conveying that emotion without “acting” the emotion. I’ve been in a dozen stage plays, at least one commercial, and several short films in which I was the lead in two of them. I have also written, directed and produced.
        </p>
      </div>
      <div className="mt-8">
        <h4 className="text-2xl font-semibold text-white mb-4 flex items-center">
          <Mic className="mr-3 text-purple-400" size={24} /> Key Skills
        </h4>
        <ul className="list-disc list-inside text-gray-300 text-lg space-y-2">
          <li>Method Acting & Emotional Recall</li>
          <li>Stage Combat & Movement</li>
          <li>Character Development & Analysis</li>
          <li>Improvisation</li>
          <li>Writing, Directing, & Producing</li>
          <li>Voice Acting (Basic)</li>
        </ul>
      </div>
    </div>
  );
}
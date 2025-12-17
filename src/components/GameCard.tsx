import React from 'react';
import { ExternalLink, Loader } from 'lucide-react';

interface GameCardProps {
  title: string;
  description: string;
  link: string | null;
  status: string;
}

export const GameCard: React.FC<GameCardProps> = ({ title, description, link, status }) => {
  const statusColor = status === 'Play Now' ? 'bg-green-600' : 'bg-yellow-600';
  const statusIcon = status === 'Play Now' ? <ExternalLink size={16} /> : <Loader size={16} />;

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-700 transition-transform duration-300 hover:scale-105 hover:shadow-2xl flex flex-col h-full">
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
          <p className="text-gray-300 mb-4 text-base leading-relaxed">{description}</p>
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className={`px-3 py-1 text-sm font-semibold rounded-full flex items-center gap-2 ${statusColor} text-white`}>
            {statusIcon} {status}
          </span>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-base"
            >
              Visit Game <ExternalLink className="ml-2" size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
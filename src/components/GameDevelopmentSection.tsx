import React from 'react';
import { GameCard } from './GameCard';

interface GameDevelopmentSectionProps {
  games: Array<{
    title: string;
    description: string;
    link: string | null;
    status: string;
  }>;
}

export default function GameDevelopmentSection({ games }: GameDevelopmentSectionProps) {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {games.map((game, index) => (
          <GameCard key={index} {...game} />
        ))}
      </div>
    </div>
  );
}
import React from 'react';
import { Sparkles, Controller } from 'lucide-react';

export default function AboutSection() {
  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl max-w-4xl mx-auto">
      <div className="mb-8 border-b border-gray-700 pb-6">
        <h3 className="text-3xl font-semibold text-white mb-4 flex items-center">
          <Sparkles className="mr-3 text-blue-400" size={30} /> My Creative Core
        </h3>
        <p className="text-gray-300 leading-relaxed text-lg">
          I am someone who has always had a vivid imagination plus the desire to create. I have utilized both of these in the arts such as performing art and visual arts. My two biggest passions in life are acting and game development. I enjoy being immersed in a career where I can bring the most beautiful things to life.
        </p>
      </div>

      <div>
        <h3 className="text-3xl font-semibold text-white mb-4 flex items-center">
          <Controller className="mr-3 text-green-400" size={30} /> My Game Development Journey
        </h3>
        <p className="text-gray-300 leading-relaxed text-lg">
          I’ve wanted to be a game designer since I was a kid. One of the first games I saw that fueled me was Prince of Persia. Since then, I had become incredibly fascinated with game development. What motivates me is my drive to recreate video games similar to the ones I played as a kid such as The Legend of Zelda, Doom, Super Mario, etc. My hope is to bring back key elements and features to gaming that truly not only gives a nostalgic feeling but a drive to be a gamer.
        </p>
      </div>
    </div>
  );
}
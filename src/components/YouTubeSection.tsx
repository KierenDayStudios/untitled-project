import React from 'react';
import { Youtube } from 'lucide-react';

interface YouTubeSectionProps {
  channelLink: string;
}

export default function YouTubeSection({ channelLink }: YouTubeSectionProps) {
  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl max-w-4xl mx-auto text-center">
      <h3 className="text-3xl font-semibold text-white mb-6 flex items-center justify-center">
        <Youtube className="mr-3 text-red-600" size={36} /> CryoRealm Entertainment on YouTube
      </h3>
      <div className="text-gray-300 leading-relaxed text-lg mb-8 space-y-4">
        <p>
          This channel initially focused solely on any film related content. But I decided to add more than just film related content. I have uploaded short story content as well as a couple of dev log videos.
        </p>
        <p>
          I hope to add more content in the future such as more story telling, more dev logs and even walkthroughs of my own developed video games.
        </p>
      </div>
      <a
        href={channelLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-8 py-4 bg-red-600 text-white text-xl font-semibold rounded-full hover:bg-red-700 transition-colors shadow-lg"
      >
        Visit My Channel <Youtube className="ml-3" size={28} />
      </a>
      {/* You could add embedded videos here with more complex state/data, e.g.: */}
      {/* <div className="mt-10 grid md:grid-cols-2 gap-6">
        <iframe
          width="100%"
          height="315"
          src="https://www.youtube.com/embed/YOUR_VIDEO_ID_1"
          title="YouTube video player 1"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg shadow-md"
        ></iframe>
        <iframe
          width="100%"
          height="315"
          src="https://www.youtube.com/embed/YOUR_VIDEO_ID_2"
          title="YouTube video player 2"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg shadow-md"
        ></iframe>
      </div> */}
    </div>
  );
}
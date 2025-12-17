import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import GameDevelopmentSection from './components/GameDevelopmentSection';
import ActingSection from './components/ActingSection';
import YouTubeSection from './components/YouTubeSection';
import SocialLinks from './components/SocialLinks';
import SectionHeader from './components/SectionHeader';

export default function App() {
  const games = [
    {
      title: "Imp Land",
      description: "An Arcade/endless runner where you and a group of survivors must flee the city by helicopter to avoid the flying demons without crashing.",
      link: "https://cryorealment.itch.io/imp-land",
      status: "Play Now"
    },
    {
      title: "Luna is Lost",
      description: "A flappy bird style arcade video game where Luna, a flying cat, must traverse through an icy cave to find her way back to her magical human.",
      link: "https://cryorealment.itch.io/luna-is-lost",
      status: "Play Now"
    },
    {
      title: "Smash Air",
      description: "Inspired by Pong, this is an arcade simulation of Air Hockey, where the player squares off against the CPU/AI in three separate modes: First to Five, First to Eleven, and First to Twenty-one.",
      link: null,
      status: "Coming Soon"
    }
  ];

  const socialLinks = {
    linkedin: "https://www.linkedin.com/in/mrshaheed06?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    bluesky: "https://bsky.app/profile/cryorealment.bsky.social",
    itchio: "https://cryorealment.itch.io/",
    youtube: "https://youtube.com/@cryorealment?si=SLNxkRPpdp83L0EG"
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-50 scroll-smooth">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Hero />

        <section id="about" className="py-16 md:py-24">
          <SectionHeader title="About Me" subtitle="A Creator's Journey" />
          <AboutSection />
        </section>

        <section id="gamedev" className="py-16 md:py-24">
          <SectionHeader title="Game Development" subtitle="Bringing Worlds to Life" />
          <GameDevelopmentSection games={games} />
        </section>

        <section id="acting" className="py-16 md:py-24">
          <SectionHeader title="Acting & Performance" subtitle="The Art of Storytelling" />
          <ActingSection />
        </section>

        <section id="youtube" className="py-16 md:py-24">
          <SectionHeader title="YouTube Channel" subtitle="Explore My Creative Content" />
          <YouTubeSection channelLink={socialLinks.youtube} />
        </section>

        <section id="contact" className="py-16 md:py-24">
          <SectionHeader title="Connect With Me" subtitle="Find Me Across the Web" />
          <div className="flex justify-center mt-8">
            <SocialLinks {...socialLinks} />
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-center py-8 mt-16 text-gray-400">
        <p>&copy; {new Date().getFullYear()} Hassan Shaheed II | CryoRealm Entertainment. All rights reserved.</p>
      </footer>
    </div>
  );
}
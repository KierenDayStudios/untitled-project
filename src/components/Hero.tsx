import React from 'react';

export default function Hero() {
  return (
    <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center bg-gradient-to-r from-blue-700 to-indigo-900 shadow-xl rounded-lg overflow-hidden my-8">
      <div className="absolute inset-0 bg-hero-pattern opacity-10"></div> {/* Optional background pattern */}
      <div className="relative z-10 p-6 max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4 drop-shadow-lg">
          Hassan Shaheed II
        </h1>
        <p className="text-2xl md:text-3xl text-blue-100 font-light italic mb-6">
          A Creator's Realm: Actor & Game Developer
        </p>
        <p className="text-lg md:text-xl text-blue-200">
          Welcome to the world of <span className="font-semibold text-white">CryoRealm Entertainment</span> – where imagination takes form in captivating games and compelling performances.
        </p>
      </div>
    </section>
  );
}
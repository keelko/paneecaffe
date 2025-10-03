import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-64 md:h-80 w-full overflow-hidden shadow-lg">
      <div
        className="absolute inset-0 bg-cover bg-center animate-ken-burns"
        style={{ backgroundImage: "url('https://i.imgur.com/BZHzydY.png')" }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative h-full flex flex-col justify-center items-center text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">Pane & Caffè</h1>
        <p className="mt-4 text-lg md:text-xl font-semibold bg-amber-500 text-gray-900 px-4 py-2 rounded-md shadow-xl">
          Il gusto che stavi cercando, a casa tua.
        </p>
      </div>
    </div>
  );
};

export default Hero;
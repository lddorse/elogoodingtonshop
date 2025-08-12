import React, { useState } from 'react';

const sections = {
  Home: <p>Welcome to Elo Goodington — artist, printmaker, and storyteller.</p>,
  Gallery: <p>Explore past work and exhibits.</p>,
  Shop: <p>Buy prints, posters, and clothing.</p>,
  About: <p>Learn more about Elo and the journey behind the art.</p>,
  Contact: <p>Reach out via email or social media.</p>,
};

export default function App() {
  const [active, setActive] = useState('Home');

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <div className="w-56 p-6 border-r border-gray-800 sticky top-0 h-screen">
        <img
          src="/elo-face-logo.png"
          alt="Elo Goodington Logo"
          className="w-16 mb-6 hover:invert transition duration-300 cursor-pointer"
          onClick={() => setActive('Home')}
        />
        <h1 className="text-xl font-bold mb-10">Elo Goodington</h1>
        <nav className="flex flex-col gap-4 text-sm">
          {Object.keys(sections).map((key) => (
            <button
              key={key}
              className={`text-left hover:text-red-500 transition ${active === key ? 'text-red-500' : ''}`}
              onClick={() => setActive(key)}
            >
              {key}
            </button>
          ))}
        </nav>
      </div>

      {/* Content Frame */}
      <div className="w-full flex justify-center items-start p-12">
      <div className="bg-white text-black p-10 shadow-2xl rounded-md border border-gray-200 w-full max-w-[595px] min-h-[842px]">
          <h2 className="text-2xl font-bold mb-6 border-b border-gray-300 pb-2">{active}</h2>
          {sections[active]}
        </div>
      </div>
    </div>
  );
}

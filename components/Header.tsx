
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm shadow-indigo-500/10 shadow-lg border-b border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                Car Sketch Volumizer AI
            </span>
        </h1>
      </div>
    </header>
  );
};

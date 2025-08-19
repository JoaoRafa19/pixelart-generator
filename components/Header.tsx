import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full p-4 border-4 border-pixel-border bg-black/30 shadow-pixel-hard text-center">
      <h1 className="text-2xl sm:text-3xl md:text-4xl text-pixel-accent animate-pulse">
        Pixel Art AI Generator
      </h1>
      <p className="text-xs sm:text-sm text-pixel-text mt-2">
        Powered by Google Imagen 3
      </p>
    </header>
  );
};

export default Header;

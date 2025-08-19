import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 text-pixel-accent">
      <div className="w-16 h-16 relative">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 bg-pixel-accent absolute animate-pulse"
            style={{
              animationDelay: `${i * 0.1}s`,
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) rotate(${i * 90}deg) translate(24px)`,
            }}
          ></div>
        ))}
      </div>
      <p className="text-lg mt-4">Generating Pixels...</p>
    </div>
  );
};

export default LoadingSpinner;

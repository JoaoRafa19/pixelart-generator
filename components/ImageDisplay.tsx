import React from 'react';
import LoadingSpinner from './LoadingSpinner';

interface ImageDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const Placeholder: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-center p-8">
     <div className="text-6xl">🎨</div>
    <h3 className="text-xl text-pixel-text">Your masterpiece awaits</h3>
    <p className="text-sm text-pixel-border">Enter a prompt and click generate to create pixel art.</p>
  </div>
);

const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageUrl, isLoading, error }) => {
  return (
    <div className="w-full aspect-square bg-black/30 border-4 border-pixel-border flex items-center justify-center p-2 shadow-pixel-inset">
      {isLoading && <LoadingSpinner />}
      {error && !isLoading && (
        <div className="text-center p-4 text-pixel-error">
          <p className="text-xl">ERROR</p>
          <p className="text-sm mt-2">{error}</p>
        </div>
      )}
      {!isLoading && !error && imageUrl && (
        <img
          src={imageUrl}
          alt="Generated pixel art"
          className="w-full h-full object-contain"
          style={{ imageRendering: 'pixelated' }}
        />
      )}
      {!isLoading && !error && !imageUrl && <Placeholder />}
    </div>
  );
};

export default ImageDisplay;

import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import ImageDisplay from './components/ImageDisplay';
import Footer from './components/Footer';
import { generatePixelArt } from './services/geminiService';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('A majestic castle on a floating island, surrounded by clouds');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt || isLoading) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const base64Image = await generatePixelArt(prompt);
      const imageUrl = `data:image/png;base64,${base64Image}`;
      setGeneratedImage(imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading]);

  return (
    <div className="bg-pixel-bg min-h-screen font-pixel text-pixel-text flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl flex flex-col gap-8">
        <Header />
        <main className="w-full flex flex-col gap-8">
          <PromptInput
            prompt={prompt}
            setPrompt={setPrompt}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />
          <ImageDisplay
            imageUrl={generatedImage}
            isLoading={isLoading}
            error={error}
          />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;

import React from 'react';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, onSubmit, isLoading }) => {
  return (
    <div className="w-full flex flex-col gap-4">
      <label htmlFor="prompt-input" className="text-lg text-pixel-text">
        Enter Your Vision:
      </label>
      <textarea
        id="prompt-input"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="e.g., A knight fighting a dragon in a volcano"
        className="w-full h-28 p-4 bg-black/50 border-4 border-pixel-border focus:border-pixel-accent focus:outline-none resize-none shadow-pixel-inset"
        disabled={isLoading}
      />
      <button
        onClick={onSubmit}
        disabled={isLoading || !prompt}
        className="w-full sm:w-auto sm:self-end px-8 py-4 bg-pixel-accent text-black border-4 border-pixel-border shadow-pixel-hard-sm hover:bg-pixel-accent-hover disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
      >
        {isLoading ? 'PIXELATING...' : 'GENERATE'}
      </button>
    </div>
  );
};

export default PromptInput;

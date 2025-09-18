
import React, { useState, useCallback } from 'react';
import { generateBanner } from './services/geminiService';
import { AspectRatio, ASPECT_RATIO_OPTIONS } from './constants';
import AspectRatioSelector from './components/AspectRatioSelector';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';
import ImagePlaceholder from './components/ImagePlaceholder';
import GeneratorButton from './components/GeneratorButton';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const examplePrompts = [
    "A festive e-commerce banner with Diwali theme, showing golden lamps and jewelry discount text, modern design",
    "A Christmas sale poster with snowflakes and red gift boxes, clean vector style",
    "A futuristic banner showcasing a luxury smartwatch on glowing neon background",
    "Minimalist ad for an organic skincare product, with green leaves and water droplets on a pastel background",
    "Cyber Monday tech sale banner, dark theme with neon blue circuit board patterns and glowing gadgets"
  ];

  const handleGenerateClick = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt to generate a banner.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageDataUrl = await generateBanner(prompt, aspectRatio);
      setGeneratedImage(imageDataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, aspectRatio]);
  
  const handlePromptSuggestionClick = (suggestion: string) => {
    setPrompt(suggestion);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            AI Marketing Banner Generator
          </h1>
          <p className="text-gray-400 mt-2 text-lg">
            Create stunning marketing visuals in seconds. Just describe your vision.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 shadow-2xl shadow-purple-500/10">
            <div className="space-y-6">
              <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
                  1. Enter Your Prompt
                </label>
                <textarea
                  id="prompt"
                  rows={5}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., A modern banner for red sneakers on a futuristic background"
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 resize-none"
                />
              </div>
              <div>
                 <h3 className="text-sm font-medium text-gray-300 mb-2">Or try an example:</h3>
                 <div className="flex flex-wrap gap-2">
                    {examplePrompts.map((p) => (
                        <button 
                            key={p} 
                            onClick={() => handlePromptSuggestionClick(p)}
                            className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-full px-3 py-1 transition-colors"
                        >
                            {p.split(' ')[2]}...
                        </button>
                    ))}
                 </div>
              </div>
              <div>
                <label htmlFor="aspectRatio" className="block text-sm font-medium text-gray-300 mb-2">
                  2. Choose Aspect Ratio
                </label>
                <AspectRatioSelector
                  value={aspectRatio}
                  onChange={setAspectRatio}
                  options={ASPECT_RATIO_OPTIONS}
                />
              </div>
              <div className="pt-2">
                <GeneratorButton
                    onClick={handleGenerateClick}
                    isLoading={isLoading}
                    disabled={isLoading || !prompt.trim()}
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 flex items-center justify-center min-h-[300px] lg:min-h-0">
            {isLoading && <LoadingSpinner />}
            {error && !isLoading && <ErrorDisplay message={error} />}
            {!isLoading && !error && !generatedImage && <ImagePlaceholder />}
            {generatedImage && (
              <div className="w-full h-full">
                <img
                  src={generatedImage}
                  alt="Generated marketing banner"
                  className="w-full h-full object-contain rounded-lg animate-fade-in"
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;

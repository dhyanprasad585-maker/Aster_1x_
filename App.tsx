
import React, { useState, useCallback } from 'react';
import { ChocolateBase, ChocolateDesign, ChocolateResult, Ingredient } from './types';
import { BASES, INGREDIENTS, TEXTURES } from './constants';
import { generateChocolateDetails, generateChocolateImage } from './services/geminiService';

const App: React.FC = () => {
  const [design, setDesign] = useState<ChocolateDesign>({
    base: 'Dark',
    ingredients: [],
    texture: 'Smooth'
  });
  const [result, setResult] = useState<ChocolateResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleIngredient = (ingredient: Ingredient) => {
    setDesign(prev => {
      const exists = prev.ingredients.find(i => i.id === ingredient.id);
      if (exists) {
        return { ...prev, ingredients: prev.ingredients.filter(i => i.id !== ingredient.id) };
      }
      if (prev.ingredients.length >= 3) return prev; // Limit to 3 ingredients for "perfect balance"
      return { ...prev, ingredients: [...prev.ingredients, ingredient] };
    });
  };

  const handleCraft = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const details = await generateChocolateDetails(design);
      const imageUrl = await generateChocolateImage(design, details.name);
      setResult({ ...details, imageUrl });
    } catch (err) {
      setError("The alchemist encountered an error while tempering the cocoa. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen chocolate-gradient selection:bg-yellow-700/30">
      {/* Header */}
      <header className="py-12 px-6 text-center border-b border-white/5">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
          ChocoCraft Alchemist
        </h1>
        <p className="text-amber-100/60 text-lg max-w-2xl mx-auto italic">
          Forge the unimaginable. Design your signature chocolate bar and let the spirits of artisan confectioners bring it to life.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left: Design Studio */}
        <section className="space-y-12">
          <div>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-sm border border-amber-500/30">1</span>
              Select Your Base
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {BASES.map(base => (
                <button
                  key={base}
                  onClick={() => setDesign(prev => ({ ...prev, base }))}
                  className={`px-4 py-3 rounded-xl border transition-all duration-300 ${
                    design.base === base 
                    ? 'bg-amber-500/10 border-amber-400 text-amber-200 shadow-lg gold-glow' 
                    : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
                  }`}
                >
                  {base}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-sm border border-amber-500/30">2</span>
              Infuse Ingredients
            </h2>
            <p className="text-sm text-white/40 mb-6 italic">Select up to 3 for the perfect artisanal balance</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {INGREDIENTS.map(ing => {
                const isSelected = design.ingredients.some(i => i.id === ing.id);
                return (
                  <button
                    key={ing.id}
                    onClick={() => toggleIngredient(ing)}
                    className={`px-3 py-4 rounded-xl border text-sm transition-all duration-300 text-left relative overflow-hidden group ${
                      isSelected 
                      ? 'bg-amber-500/10 border-amber-400 text-amber-200 shadow-md' 
                      : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
                    }`}
                  >
                    <span className="relative z-10">{ing.name}</span>
                    <span className="absolute right-2 bottom-1 text-[10px] uppercase tracking-widest opacity-30 group-hover:opacity-60 transition-opacity">
                      {ing.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-sm border border-amber-500/30">3</span>
              Choose Texture
            </h2>
            <div className="flex flex-wrap gap-3">
              {TEXTURES.map(text => (
                <button
                  key={text}
                  onClick={() => setDesign(prev => ({ ...prev, texture: text as any }))}
                  className={`px-6 py-2 rounded-full border transition-all duration-300 ${
                    design.texture === text 
                    ? 'bg-amber-500/10 border-amber-400 text-amber-200' 
                    : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
                  }`}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleCraft}
            disabled={loading}
            className={`w-full py-5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xl transition-all transform active:scale-[0.98] shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed gold-glow flex items-center justify-center gap-3 ${loading ? 'animate-pulse' : ''}`}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Tempering Cocoa...
              </>
            ) : 'Craft My Creation'}
          </button>
          
          {error && <p className="text-red-400 text-center animate-bounce">{error}</p>}
        </section>

        {/* Right: The Reveal */}
        <section className="relative">
          <div className={`sticky top-12 transition-all duration-700 ${result ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-8 blur-sm'}`}>
            {!result && !loading && (
              <div className="border-2 border-dashed border-white/10 rounded-3xl h-[600px] flex flex-col items-center justify-center text-center p-12">
                <div className="w-24 h-24 mb-6 opacity-20">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full text-amber-200">
                        <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M15,10.5C15,11.3 14.3,12 13.5,12C12.7,12 12,11.3 12,10.5C12,9.7 12.7,9 13.5,9C14.3,9 15,9.7 15,10.5M12,16C9.5,16 7.4,14.4 6.6,12.2L7.5,11.9C8.1,13.7 9.9,15 12,15C14.1,15 15.9,13.7 16.5,11.9L17.4,12.2C16.6,14.4 14.5,16 12,16Z" />
                    </svg>
                </div>
                <h3 className="text-3xl font-bold text-amber-200/40 mb-2">The Alchemist Awaits</h3>
                <p className="text-white/30">Your masterpiece will appear here once the design is complete.</p>
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center h-[600px] space-y-8">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full border-4 border-amber-500/10 border-b-amber-500 animate-spin-slow"></div>
                  </div>
                </div>
                <div className="text-center animate-pulse">
                   <p className="text-xl font-serif italic text-amber-200">Crystallizing fat molecules...</p>
                   <p className="text-sm text-white/40 mt-2">Harmonizing flavor profiles across the spectrum.</p>
                </div>
              </div>
            )}

            {result && (
              <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                {result.imageUrl && (
                  <div className="w-full h-[400px] overflow-hidden">
                    <img src={result.imageUrl} alt={result.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" />
                  </div>
                )}
                <div className="p-8 space-y-6">
                  <div>
                    <h3 className="text-4xl font-bold text-amber-200 mb-2">{result.name}</h3>
                    <p className="text-lg text-amber-50/80 leading-relaxed italic">{result.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {result.tastingNotes.map((note, idx) => (
                      <div key={idx} className="bg-amber-900/20 border border-amber-500/10 p-3 rounded-lg text-sm text-amber-100/70 text-center">
                        {note}
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <h4 className="text-xl font-bold text-amber-200 mb-4 flex items-center gap-2">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                       Alchemy Scrolls (Recipe)
                    </h4>
                    <div className="text-white/60 text-sm whitespace-pre-wrap leading-relaxed max-h-[300px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-amber-900">
                      {result.recipe}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-white/20 text-sm">
        <p>© {new Date().getFullYear()} ChocoCraft Alchemist. All virtual cocoa beans are sustainably sourced from neural networks.</p>
      </footer>

      <style>{`
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        ::-webkit-scrollbar {
          width: 4px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        ::-webkit-scrollbar-thumb {
          background: #78350f;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default App;

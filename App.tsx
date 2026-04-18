
import React, { useState, useEffect, useCallback } from 'react';
import { AppMode, PrompterSettings, DEFAULT_SETTINGS } from './types';
import { improveScript } from './services/geminiService';
import PrompterView from './components/PrompterView';
import SettingsOverlay from './components/SettingsOverlay';
import { SparklesIcon, SettingsIcon, PlayIcon } from './components/Icons';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.EDITOR);
  const [script, setScript] = useState<string>(() => {
    return localStorage.getItem('lumina-script') || "Welcome to Lumina Prompter.\n\nThis is a professional teleprompter designed for smoothness and clarity.\n\nYou can adjust the font size, scroll speed, and mirror the text for a physical prompter setup.\n\nType your script here, or use the AI Sparkle to refine your message.\n\nHappy recording!";
  });
  const [settings, setSettings] = useState<PrompterSettings>(() => {
    const saved = localStorage.getItem('lumina-settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });
  const [showSettings, setShowSettings] = useState(false);
  const [isImproving, setIsImproving] = useState(false);

  useEffect(() => {
    localStorage.setItem('lumina-script', script);
  }, [script]);

  useEffect(() => {
    localStorage.setItem('lumina-settings', JSON.stringify(settings));
  }, [settings]);

  // Keyboard controls
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (mode === AppMode.PROMPTER) {
      if (e.code === 'Space') {
        e.preventDefault();
        setSettings(s => ({ ...s, isScrolling: !s.isScrolling }));
      } else if (e.code === 'ArrowUp') {
        setSettings(s => ({ ...s, scrollSpeed: Math.max(1, s.scrollSpeed - 0.5) }));
      } else if (e.code === 'ArrowDown') {
        setSettings(s => ({ ...s, scrollSpeed: Math.min(20, s.scrollSpeed + 0.5) }));
      } else if (e.code === 'Escape') {
        setMode(AppMode.EDITOR);
      }
    }
  }, [mode]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleImprove = async () => {
    if (!script.trim() || isImproving) return;
    setIsImproving(true);
    const improved = await improveScript(script);
    setScript(improved);
    setIsImproving(false);
  };

  const toggleMode = () => {
    setMode(mode === AppMode.EDITOR ? AppMode.PROMPTER : AppMode.EDITOR);
  };

  if (mode === AppMode.PROMPTER) {
    return (
      <>
        <PrompterView 
          text={script} 
          settings={settings} 
          setSettings={setSettings}
          onExit={() => setMode(AppMode.EDITOR)}
          openSettings={() => setShowSettings(true)}
        />
        {showSettings && (
          <SettingsOverlay 
            settings={settings} 
            updateSettings={(s) => setSettings(prev => ({ ...prev, ...s }))}
            onClose={() => setShowSettings(false)}
          />
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden">
      {/* Background Gradient */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-800 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-5xl flex flex-col h-[85vh] z-10 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white mb-1">Lumina</h1>
            <p className="text-zinc-500 font-medium">Professional Script Editor</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowSettings(true)}
              className="p-4 glass rounded-2xl hover:bg-white/10 transition-all text-white/80 hover:text-white"
            >
              <SettingsIcon />
            </button>
            <button 
              onClick={toggleMode}
              className="flex items-center gap-2 bg-white text-black px-6 py-4 rounded-2xl font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-white/10"
            >
              <PlayIcon className="w-5 h-5" />
              <span>Start Prompter</span>
            </button>
          </div>
        </div>

        {/* Editor Container */}
        <div className="relative flex-1 glass rounded-[2.5rem] p-8 shadow-2xl flex flex-col overflow-hidden border border-white/5">
          <textarea
            value={script}
            onChange={(e) => setScript(e.target.value)}
            className="flex-1 w-full bg-transparent border-none outline-none text-xl md:text-2xl font-medium text-white placeholder-zinc-700 resize-none leading-relaxed no-scrollbar"
            placeholder="Start typing your script here..."
          />
          
          {/* Action Bar */}
          <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center">
            <div className="flex gap-4">
               <div className="flex flex-col">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Word Count</span>
                  <span className="text-sm text-white font-semibold">{script.trim().split(/\s+/).length} words</span>
               </div>
               <div className="flex flex-col">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Estimated Time</span>
                  <span className="text-sm text-white font-semibold">{Math.ceil(script.split(/\s+/).length / 150)} min</span>
               </div>
            </div>

            <button 
              onClick={handleImprove}
              disabled={isImproving}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all group ${
                isImproving 
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                : 'bg-white/5 text-blue-400 hover:bg-blue-500/10 hover:text-blue-300'
              }`}
            >
              <SparklesIcon className={`w-5 h-5 ${isImproving ? 'animate-pulse' : 'group-hover:scale-110'}`} />
              <span>{isImproving ? 'Refining Script...' : 'AI Refine'}</span>
            </button>
          </div>
        </div>
      </div>

      {showSettings && (
        <SettingsOverlay 
          settings={settings} 
          updateSettings={(s) => setSettings(prev => ({ ...prev, ...s }))}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
};

export default App;

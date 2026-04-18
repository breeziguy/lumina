
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { PrompterSettings, FlipMode } from '../types';
import { PlayIcon, PauseIcon, RefreshIcon, SettingsIcon, CloseIcon } from './Icons';

interface PrompterViewProps {
  text: string;
  settings: PrompterSettings;
  setSettings: React.Dispatch<React.SetStateAction<PrompterSettings>>;
  onExit: () => void;
  openSettings: () => void;
}

const PrompterView: React.FC<PrompterViewProps> = ({ text, settings, setSettings, onExit, openSettings }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<number>(0);
  const requestRef = useRef<number>();
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<number>();

  const animate = useCallback(() => {
    if (settings.isScrolling && containerRef.current) {
      // Speed multiplier
      scrollRef.current += settings.scrollSpeed * 0.5;
      containerRef.current.scrollTop = scrollRef.current;
      
      // Infinite scroll check (looping if desired, but here just stop at end)
      if (containerRef.current.scrollTop >= containerRef.current.scrollHeight - containerRef.current.clientHeight) {
        setSettings(prev => ({ ...prev, isScrolling: false }));
      }
    }
    requestRef.current = requestAnimationFrame(animate);
  }, [settings.isScrolling, settings.scrollSpeed, setSettings]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate]);

  const handleToggleScroll = () => {
    setSettings(prev => ({ ...prev, isScrolling: !prev.isScrolling }));
  };

  const handleReset = () => {
    scrollRef.current = 0;
    if (containerRef.current) containerRef.current.scrollTop = 0;
    setSettings(prev => ({ ...prev, isScrolling: false }));
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) window.clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = window.setTimeout(() => setShowControls(false), 3000);
  };

  const flipClass = () => {
    switch (settings.flipMode) {
      case FlipMode.HORIZONTAL: return 'flipped';
      case FlipMode.VERTICAL: return 'flipped-y';
      case FlipMode.BOTH: return 'flipped-both';
      default: return '';
    }
  };

  return (
    <div 
      className="relative h-screen w-screen overflow-hidden cursor-none"
      style={{ backgroundColor: settings.backgroundColor }}
      onMouseMove={handleMouseMove}
      onClick={handleToggleScroll}
    >
      {/* Visual Guide (Eye Line) */}
      {settings.showGuide && (
        <div className="absolute top-1/2 left-0 w-full z-10 pointer-events-none flex items-center px-4 md:px-8 -translate-y-1/2">
           <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
           </svg>
        </div>
      )}

      {/* Text Layer */}
      <div 
        ref={containerRef}
        className={`h-full w-full overflow-y-auto no-scrollbar pt-[50vh] pb-[50vh] transition-all duration-300 ${flipClass()}`}
        style={{
          paddingLeft: `${settings.marginWidth}%`,
          paddingRight: `${settings.marginWidth}%`,
          textAlign: settings.textAlign,
        }}
      >
        <div 
          style={{ 
            fontSize: `${settings.fontSize}px`, 
            lineHeight: settings.lineHeight,
            color: settings.textColor,
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            fontWeight: 500
          }}
        >
          {text || "Enter your script in the editor..."}
        </div>
      </div>

      {/* Floating Controls Overlay */}
      <div 
        className={`fixed bottom-12 left-1/2 -translate-x-1/2 transition-all duration-500 z-50 ${
          showControls ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95 pointer-events-none'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glass flex items-center gap-2 p-2 rounded-full shadow-2xl border border-white/10">
          <button 
            onClick={onExit}
            className="p-4 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white"
            title="Exit Prompter"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
          
          <div className="w-px h-8 bg-white/10 mx-1" />

          <button 
            onClick={handleReset}
            className="p-4 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white"
            title="Reset to Start"
          >
            <RefreshIcon className="w-5 h-5" />
          </button>

          <button 
            onClick={handleToggleScroll}
            className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg"
          >
            {settings.isScrolling ? <PauseIcon className="w-8 h-8" /> : <PlayIcon className="w-8 h-8 ml-1" />}
          </button>

          <button 
            onClick={openSettings}
            className="p-4 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white"
            title="Settings"
          >
            <SettingsIcon className="w-6 h-6" />
          </button>

          <div className="w-px h-8 bg-white/10 mx-1" />

          <div className="px-4 flex flex-col items-center">
             <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Speed</span>
             <span className="text-sm font-semibold tabular-nums text-blue-400">{settings.scrollSpeed}x</span>
          </div>
        </div>
      </div>
      
      {/* Keyboard hints */}
      <div className={`fixed top-8 left-1/2 -translate-x-1/2 text-white/20 text-xs font-medium tracking-widest uppercase transition-opacity duration-1000 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        Space to Play/Pause • Esc to Exit
      </div>
    </div>
  );
};

export default PrompterView;

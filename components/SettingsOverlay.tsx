
import React from 'react';
import { PrompterSettings, FlipMode } from '../types';
import { CloseIcon } from './Icons';

interface SettingsOverlayProps {
  settings: PrompterSettings;
  updateSettings: (newSettings: Partial<PrompterSettings>) => void;
  onClose: () => void;
}

const SettingsOverlay: React.FC<SettingsOverlayProps> = ({ settings, updateSettings, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass w-full max-w-md rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold tracking-tight">Prompter Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-8">
          {/* Font Size */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-zinc-400">Font Size</label>
              <span className="text-sm font-semibold">{settings.fontSize}px</span>
            </div>
            <input
              type="range"
              min="24"
              max="120"
              value={settings.fontSize}
              onChange={(e) => updateSettings({ fontSize: parseInt(e.target.value) })}
              className="apple-slider w-full"
            />
          </div>

          {/* Scroll Speed */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-zinc-400">Scroll Speed</label>
              <span className="text-sm font-semibold">{settings.scrollSpeed}</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="0.5"
              value={settings.scrollSpeed}
              onChange={(e) => updateSettings({ scrollSpeed: parseFloat(e.target.value) })}
              className="apple-slider w-full"
            />
          </div>

          {/* Margin Width */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-zinc-400">Side Margin</label>
              <span className="text-sm font-semibold">{settings.marginWidth}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={settings.marginWidth}
              onChange={(e) => updateSettings({ marginWidth: parseInt(e.target.value) })}
              className="apple-slider w-full"
            />
          </div>

          {/* Alignment & Flip */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider block mb-2">Alignment</label>
              <div className="flex gap-1 bg-white/5 p-1 rounded-xl">
                {(['left', 'center', 'right'] as const).map((align) => (
                  <button
                    key={align}
                    onClick={() => updateSettings({ textAlign: align })}
                    className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
                      settings.textAlign === align ? 'bg-white text-black shadow-sm' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {align.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider block mb-2">Flip Mode</label>
              <select
                value={settings.flipMode}
                onChange={(e) => updateSettings({ flipMode: e.target.value as FlipMode })}
                className="w-full bg-white/5 border-none rounded-xl py-2 px-3 text-sm focus:ring-0"
              >
                <option value={FlipMode.NONE}>Normal</option>
                <option value={FlipMode.HORIZONTAL}>Mirror H</option>
                <option value={FlipMode.VERTICAL}>Mirror V</option>
                <option value={FlipMode.BOTH}>Mirror Both</option>
              </select>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex items-center justify-between py-2 border-t border-white/10">
            <span className="text-sm font-medium text-zinc-300">Reading Guide</span>
            <button
              onClick={() => updateSettings({ showGuide: !settings.showGuide })}
              className={`w-12 h-6 rounded-full transition-colors duration-200 relative ${
                settings.showGuide ? 'bg-blue-500' : 'bg-zinc-700'
              }`}
            >
              <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                settings.showGuide ? 'translate-x-6' : 'translate-x-0'
              }`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsOverlay;

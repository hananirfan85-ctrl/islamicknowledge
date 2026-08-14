import React, { useState } from 'react';
import { Volume2, VolumeX, Eye, Type, Sparkles, Moon, Sun, SlidersHorizontal, Check } from 'lucide-react';
import { ThemeMode } from '../types';

interface AccessibilityToolbarProps {
  fontSizeLevel: 'normal' | 'large' | 'xlarge';
  setFontSizeLevel: (size: 'normal' | 'large' | 'xlarge') => void;
  themeMode: ThemeMode;
  setThemeMode: (theme: ThemeMode) => void;
  isVoiceOverEnabled: boolean;
  setIsVoiceOverEnabled: (val: boolean) => void;
  onSpeakText?: (text: string) => void;
}

export const AccessibilityToolbar: React.FC<AccessibilityToolbarProps> = ({
  fontSizeLevel,
  setFontSizeLevel,
  themeMode,
  setThemeMode,
  isVoiceOverEnabled,
  setIsVoiceOverEnabled,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        id="accessibility-options-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/90 hover:bg-slate-700/90 border border-emerald-500/30 text-xs font-medium text-slate-200 transition backdrop-blur-md shadow-md"
        title="Accessibility & Typography Settings"
      >
        <Eye className="w-3.5 h-3.5 text-emerald-400" />
        <span className="hidden sm:inline">Accessibility</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-slate-900/95 border border-emerald-500/40 rounded-2xl shadow-2xl backdrop-blur-2xl p-4 z-50 text-xs text-slate-200 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <span className="font-bold text-emerald-400 flex items-center gap-1.5 text-sm">
              <Eye className="w-4 h-4" /> Universal Usability
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              ✕
            </button>
          </div>

          {/* Font Size Adjuster */}
          <div className="mb-3.5">
            <label className="block text-slate-300 font-semibold mb-1.5 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-amber-400" /> Arabic & Text Scale
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(['normal', 'large', 'xlarge'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setFontSizeLevel(size)}
                  className={`py-1.5 px-2 rounded-xl text-center capitalize transition font-medium ${
                    fontSizeLevel === size
                      ? 'bg-emerald-600 text-white font-bold shadow-md'
                      : 'bg-slate-800 hover:bg-slate-750 text-slate-300'
                  }`}
                >
                  {size === 'normal' ? 'Standard' : size === 'large' ? 'Large (+25%)' : 'XL (+50%)'}
                </button>
              ))}
            </div>
          </div>

          {/* High Contrast & Visual Themes */}
          <div className="mb-3.5">
            <label className="block text-slate-300 font-semibold mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Contrast & Theme
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'dark-emerald', label: 'Dark Emerald' },
                { id: 'cream-gold', label: 'Cream Gold' },
                { id: 'midnight-blue', label: 'Deep Midnight' },
                { id: 'high-contrast', label: 'High Contrast' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setThemeMode(t.id as ThemeMode)}
                  className={`py-1.5 px-2 rounded-xl text-left transition text-[11px] font-medium flex items-center justify-between ${
                    themeMode === t.id
                      ? 'bg-emerald-950 border border-emerald-400 text-emerald-300 font-semibold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-750'
                  }`}
                >
                  <span>{t.label}</span>
                  {themeMode === t.id && <Check className="w-3 h-3 text-emerald-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Voice-Over Speech Engine Toggle */}
          <div className="pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-slate-200 flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5 text-amber-400" /> Voice-Over Reader
                </div>
                <div className="text-[10px] text-slate-400">Narrate English & Urdu translations</div>
              </div>
              <button
                id="toggle-voice-over-btn"
                onClick={() => setIsVoiceOverEnabled(!isVoiceOverEnabled)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                  isVoiceOverEnabled
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {isVoiceOverEnabled ? 'Active' : 'Off'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

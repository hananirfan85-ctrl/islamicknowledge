import React, { useState, useEffect } from 'react';
import { RotateCcw, Volume2, VolumeX, Smartphone, Trophy, Sparkles, Check, Flame, Award, ChevronRight } from 'lucide-react';
import { TASBIH_PRESETS } from '../data/tasbihData';
import { TasbihPreset } from '../types';

interface TasbihWidgetProps {
  compact?: boolean;
}

export const TasbihWidget: React.FC<TasbihWidgetProps> = ({ compact = false }) => {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrateEnabled, setVibrateEnabled] = useState(true);
  const [totalLifetimeCount, setTotalLifetimeCount] = useState<number>(() => {
    const saved = localStorage.getItem('islamic_tasbih_lifetime');
    return saved ? parseInt(saved, 10) : 1240;
  });
  const [cyclesCompleted, setCyclesCompleted] = useState(0);
  const [isPressing, setIsPressing] = useState(false);
  const [showVirtue, setShowVirtue] = useState(true);

  const activePreset: TasbihPreset = TASBIH_PRESETS[selectedPresetIndex] || TASBIH_PRESETS[0];

  useEffect(() => {
    setTarget(activePreset.target);
    setCount(0);
  }, [selectedPresetIndex]);

  // Audio click synthesizer using Web Audio API
  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(850, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // Audio context might be restricted before interaction
    }
  };

  const handleIncrement = () => {
    playClickSound();
    
    if (vibrateEnabled && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(35);
    }

    setIsPressing(true);
    setTimeout(() => setIsPressing(false), 120);

    const nextCount = count + 1;
    const nextLifetime = totalLifetimeCount + 1;
    setTotalLifetimeCount(nextLifetime);
    localStorage.setItem('islamic_tasbih_lifetime', nextLifetime.toString());

    if (nextCount >= target) {
      setCyclesCompleted(prev => prev + 1);
      setCount(0);
      
      // Target completed vibration fanfare
      if (vibrateEnabled && typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate([60, 40, 100]);
      }
    } else {
      setCount(nextCount);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const progressPercent = Math.min(100, Math.round((count / target) * 100));

  // Quick Preset Selection Buttons
  const topThreePresets = TASBIH_PRESETS.slice(0, 5);

  return (
    <div 
      id="tasbih-interactive-widget"
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-950/95 to-slate-900/90 border border-emerald-500/30 backdrop-blur-xl shadow-2xl ${
        compact ? 'p-4 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      {/* Decorative Gold & Emerald Ambient Corner Glows */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-amber-400 font-bold shadow-inner">
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>Digital Tasbih & Dhikr</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-normal">
                Authentic Sunnah
              </span>
            </h3>
            <p className="text-xs text-slate-400">Remember Allah in every heartbeat</p>
          </div>
        </div>

        {/* Toggles */}
        <div className="flex items-center gap-2">
          <button
            id="tasbih-sound-toggle"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-xl text-xs transition border ${
              soundEnabled 
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400' 
                : 'bg-slate-800/80 border-slate-700 text-slate-400'
            }`}
            title={soundEnabled ? 'Click sound enabled' : 'Click sound muted'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            id="tasbih-vibrate-toggle"
            onClick={() => setVibrateEnabled(!vibrateEnabled)}
            className={`p-2 rounded-xl text-xs transition border ${
              vibrateEnabled 
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400' 
                : 'bg-slate-800/80 border-slate-700 text-slate-400'
            }`}
            title={vibrateEnabled ? 'Haptic feedback on' : 'Haptic feedback off'}
          >
            <Smartphone className="w-4 h-4" />
          </button>

          <button
            id="tasbih-reset-btn"
            onClick={handleReset}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white transition"
            title="Reset current counter"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Preset Dhikr Selector Tabs */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-6">
        {topThreePresets.map((preset, idx) => {
          const isSelected = selectedPresetIndex === idx;
          return (
            <button
              key={preset.id}
              onClick={() => setSelectedPresetIndex(idx)}
              className={`p-2.5 rounded-2xl text-left transition relative border ${
                isSelected
                  ? 'bg-gradient-to-br from-emerald-900/70 to-slate-900 border-emerald-400/60 shadow-lg shadow-emerald-900/30'
                  : 'bg-slate-900/60 hover:bg-slate-800/60 border-slate-800 text-slate-300'
              }`}
            >
              <div className="font-arabic text-sm sm:text-base font-bold text-amber-300 truncate">
                {preset.arabic}
              </div>
              <div className="text-xs font-semibold text-slate-200 truncate mt-0.5">
                {preset.transliteration}
              </div>
              <div className="text-[10px] text-emerald-400 font-mono">
                Target: {preset.target}
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Main Counter Display */}
      <div className="relative z-10 flex flex-col items-center justify-center my-4">
        
        {/* Arabic Calligraphy Banner */}
        <div className="text-center mb-4 max-w-md px-2">
          <div className="font-arabic text-3xl sm:text-4xl text-amber-300 font-bold mb-2 leading-relaxed drop-shadow-sm">
            {activePreset.arabic}
          </div>
          <div className="text-sm font-semibold text-emerald-300 tracking-wide">
            {activePreset.transliteration}
          </div>
          <div className="text-xs text-slate-300 mt-1 italic font-serif">
            "{activePreset.english}"
          </div>
        </div>

        {/* Circular Tap Counter Button */}
        <div className="relative my-4 flex items-center justify-center">
          {/* Progress Ring SVG */}
          <svg className="w-56 h-56 sm:w-64 sm:h-64 transform -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="44%"
              className="text-slate-800/80 stroke-current"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="50%"
              cy="50%"
              r="44%"
              className="text-emerald-500 stroke-current transition-all duration-200"
              strokeWidth="10"
              strokeDasharray={2 * Math.PI * 105}
              strokeDashoffset={2 * Math.PI * 105 * (1 - progressPercent / 100)}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          {/* Touchable Center Disc */}
          <button
            id="tasbih-main-tap-button"
            onClick={handleIncrement}
            className={`absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 border-2 border-emerald-400/50 shadow-2xl flex flex-col items-center justify-center select-none active:scale-95 transition-transform duration-100 group ${
              isPressing ? 'scale-90 border-amber-400 shadow-emerald-400/40' : ''
            }`}
          >
            <span className="text-[11px] font-semibold text-emerald-400 tracking-wider uppercase mb-0.5">
              Tap Anywhere
            </span>
            <span className="text-5xl sm:text-6xl font-extrabold text-white font-mono tracking-tight group-hover:text-amber-300 transition-colors">
              {count}
            </span>
            <span className="text-xs text-slate-400 mt-1 font-medium">
              Goal: <strong className="text-amber-400">{target}</strong>
            </span>
            <div className="mt-2 text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-900/60 border border-emerald-500/40 text-emerald-300">
              {progressPercent}% Complete
            </div>
          </button>
        </div>

        {/* Target Goals Selector & Stats */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
          {[33, 99, 100, 500, 1000].map(goal => (
            <button
              key={goal}
              onClick={() => setTarget(goal)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition border ${
                target === goal
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                  : 'bg-slate-800/70 hover:bg-slate-700/70 border-slate-700 text-slate-300'
              }`}
            >
              {goal} Target
            </button>
          ))}
        </div>

      </div>

      {/* Footer Stats & Hadith Virtue Banner */}
      <div className="relative z-10 mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Completed Sets: <strong className="text-white">{cyclesCompleted}</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-300">
            <Flame className="w-4 h-4 text-orange-400" />
            <span>Lifetime Dhikr: <strong className="text-amber-300 font-mono">{totalLifetimeCount.toLocaleString()}</strong></span>
          </div>
        </div>

        {activePreset.virtue && (
          <div className="text-right text-[11px] text-slate-300 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-emerald-500/20 max-w-md">
            <span className="text-amber-400 font-semibold">Spiritual Virtue: </span>
            {activePreset.virtue}
          </div>
        )}
      </div>
    </div>
  );
};

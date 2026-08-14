import React from 'react';
import { Sparkles, Clock, ShieldCheck, Trophy, Award, Flame, Heart } from 'lucide-react';
import { TasbihWidget } from '../components/TasbihWidget';
import { TASBIH_PRESETS } from '../data/tasbihData';

export const TasbihPage: React.FC = () => {
  return (
    <div className="space-y-16">
      
      {/* Top Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <Clock className="w-3.5 h-3.5 text-amber-400" /> Continuous Remembrance of Allah
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Digital Tasbih & Dhikr Portal
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Immerse yourself in authentic Prophetic Dhikr with responsive tactile feedback, sound synthesis, custom target goals, and documented Hadith virtues.
        </p>
      </div>

      {/* Main Interactive Tasbih Counter */}
      <div className="max-w-4xl mx-auto">
        <TasbihWidget compact={false} />
      </div>

      {/* Grid of Dhikr Presets & Documented Hadith Virtues */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Spiritual Virtues of Prescribed Adhkar
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Statements that are light on the tongue but immensely heavy on the divine scales of the Day of Judgment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TASBIH_PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="rounded-3xl bg-slate-900/80 border border-slate-800/80 hover:border-emerald-500/40 p-5 backdrop-blur-xl transition space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="font-arabic text-xl font-bold text-amber-300 text-right">
                  {preset.arabic}
                </div>
                <h3 className="font-bold text-sm text-slate-100">{preset.transliteration}</h3>
                <p className="text-xs text-slate-400 italic">"{preset.english}"</p>
                <div className="text-xs text-emerald-300 bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-500/20">
                  {preset.virtue}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 font-medium">
                Target: <strong className="text-amber-400">{preset.target}x</strong> • {preset.reference}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* The 4 Beloved Phrases to Allah Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-950/80 via-slate-900 to-slate-950 border border-emerald-500/30 p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
          <Award className="w-4 h-4" /> Sahih Muslim Reference (2137)
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          "The dearest words to Allah are four: Subhan Allah, Alhamdulillah, La ilaha illallah, and Allahu Akbar."
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The Messenger of Allah (peace be upon him) said: <em>"It does not matter which of them you begin with when remembering your Creator."</em> Cultivate continuous Dhikr while walking, working, resting, and preparing for sleep.
        </p>
      </div>

    </div>
  );
};

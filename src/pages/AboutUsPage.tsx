import React from 'react';
import { 
  BookOpen, ShieldCheck, Heart, Users, Globe, Award, Sparkles, 
  CheckCircle2, Compass, Eye, Download, Check, ChevronRight, ArrowRight 
} from 'lucide-react';
import { PageView } from '../types';

interface AboutUsPageProps {
  onNavigatePage?: (page: PageView) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ onNavigatePage }) => {
  return (
    <div className="space-y-16">
      
      {/* SEO Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-1.5 flex-wrap">
        <button 
          onClick={() => onNavigatePage && onNavigatePage('home')} 
          className="hover:text-emerald-400 transition"
        >
          Islamic Knowledge
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-amber-400 font-semibold">About Islamic Knowledge</span>
      </nav>

      {/* SECTION 1: Mission Hero */}
      <header className="text-center max-w-4xl mx-auto space-y-4 pt-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5 text-amber-400" /> Sacred Purpose & Educational Mission
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          About Islamic Knowledge — Authentic Online Islamic Educational Platform
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          <strong>Islamic Knowledge</strong> is an authentic, accessible, and comprehensive digital platform designed to provide Muslims and seekers of truth worldwide with verified Quranic recitations, Sahih Hadith, Ayat Noor classical Tafseer, Islamic Fazail, and essential Masnoon Duas.
        </p>
      </header>

      {/* SECTION 2: Our Three Foundational Pillars */}
      <section aria-label="Foundational Pillars" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-slate-900/80 border border-emerald-500/30 p-7 backdrop-blur-xl space-y-3 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-amber-400 font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">Authentic Islamic Knowledge</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Every Quranic verse, translation, and Hadith on the Islamic Knowledge platform is meticulously verified against established canonical sources, including Sahih al-Bukhari, Sahih Muslim, and classical Tafseer texts.
          </p>
        </div>

        <div className="rounded-3xl bg-slate-900/80 border border-emerald-500/30 p-7 backdrop-blur-xl space-y-3 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-amber-400 font-bold">
            <Eye className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">Universal Accessibility</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            We prioritize inclusive Islamic education: High-contrast reading modes, customizable Uthmani Arabic typography, voice-over narrations for the visually impaired, and mobile-first responsiveness.
          </p>
        </div>

        <div className="rounded-3xl bg-slate-900/80 border border-emerald-500/30 p-7 backdrop-blur-xl space-y-3 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-amber-400 font-bold">
            <Download className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">Seamless Offline Access</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Learn Islam online and offline. Download full Surah MP3 recitations and save authentic Duas directly to your device for spiritual reflection anywhere in the world without requiring internet connectivity.
          </p>
        </div>
      </section>

      {/* SECTION 3: Scholarly Methodology & Editorial Standards */}
      <section aria-label="Methodology" className="rounded-3xl bg-slate-900/90 border border-slate-800 p-8 sm:p-10 backdrop-blur-2xl space-y-6 shadow-2xl">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
            <Award className="w-4 h-4" /> Editorial Integrity
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Editorial Rigor & Scholarly Verification Methodology
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            How we ensure every piece of Islamic information and Quranic text adheres to the highest standards of Islamic scholarship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <h3 className="font-bold text-emerald-400 text-sm sm:text-base">Quranic Text Standardization</h3>
              <p className="text-xs text-slate-300">
                All Quranic scripts follow the authentic King Fahd Glorious Quran Printing Complex (Uthmanic Mushaf) and the renowned Hafs an Asim recitation style, accompanied by certified translations in English and Urdu.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <h3 className="font-bold text-emerald-400 text-sm sm:text-base">Rigorous Hadith Grading</h3>
              <p className="text-xs text-slate-300">
                We strictly reject fabricated (Mawdoo) or unverified narrations. All virtues (Fazail) and Duas are classified with their respective scholarly grades (Sahih, Muttafaq Alayh, Hasan) and classical book references.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <h3 className="font-bold text-emerald-400 text-sm sm:text-base">Non-Sectarian & Universal Guidance</h3>
              <p className="text-xs text-slate-300">
                The Islamic Knowledge website serves the global Muslim Ummah and sincere spiritual seekers worldwide with absolute neutrality, focusing purely upon the Holy Quran and authentic Prophetic Sunnah.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <h3 className="font-bold text-emerald-400 text-sm sm:text-base">Free & Open Islamic Resources</h3>
              <p className="text-xs text-slate-300">
                Disseminating authentic Islamic teachings is a sacred trust (Amanah). Our platform contains no paywalls, subscriptions, or intrusive ads, ensuring unhindered access for every student of knowledge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Explore the Islamic Knowledge Ecosystem */}
      <section aria-label="Ecosystem Hubs" className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center">
          Explore the Islamic Knowledge Hubs
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            onClick={() => onNavigatePage && onNavigatePage('quran')}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition space-y-2 group"
          >
            <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider flex items-center justify-between">
              <span>Quran Hub</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
            <h3 className="font-bold text-white text-base">Islamic Knowledge Quran</h3>
            <p className="text-xs text-slate-300">
              Listen to 114 Surahs with 7 Qaris and read verse-by-verse Urdu/English translations.
            </p>
          </div>

          <div 
            onClick={() => onNavigatePage && onNavigatePage('ayat-noor')}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 cursor-pointer transition space-y-2 group"
          >
            <div className="text-xs text-amber-400 font-bold uppercase tracking-wider flex items-center justify-between">
              <span>Ayat Noor Hub</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
            <h3 className="font-bold text-white text-base">Ayat Noor Study</h3>
            <p className="text-xs text-slate-300">
              In-depth analysis of Surah An-Nur 24:35 with calligraphy, transliteration, and Tafseer.
            </p>
          </div>

          <div 
            onClick={() => onNavigatePage && onNavigatePage('fazail')}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition space-y-2 group"
          >
            <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider flex items-center justify-between">
              <span>Fazail Hub</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
            <h3 className="font-bold text-white text-base">Islamic Knowledge Fazail</h3>
            <p className="text-xs text-slate-300">
              Virtues of Quran recitation, daily Salah, Prophetic Sunnah, and seeking sacred knowledge.
            </p>
          </div>

          <div 
            onClick={() => onNavigatePage && onNavigatePage('duain')}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-teal-500/50 cursor-pointer transition space-y-2 group"
          >
            <div className="text-xs text-teal-400 font-bold uppercase tracking-wider flex items-center justify-between">
              <span>Duain Hub</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
            <h3 className="font-bold text-white text-base">Islamic Knowledge Duas</h3>
            <p className="text-xs text-slate-300">
              Authentic Masnoon supplications: Safar ki Dua, Nazar ki Dua, Ghusl ki Dua, and Qurbani ki Dua.
            </p>
          </div>
        </div>
      </section>

      {/* Internal SEO Footer */}
      <footer className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 text-center space-y-3">
        <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
          Islamic Knowledge Hub Directory
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300">
          <button onClick={() => onNavigatePage && onNavigatePage('home')} className="hover:text-amber-300 transition">Islamic Knowledge Home</button>
          <span>•</span>
          <button onClick={() => onNavigatePage && onNavigatePage('quran')} className="hover:text-amber-300 transition">Surahs of Quran</button>
          <span>•</span>
          <button onClick={() => onNavigatePage && onNavigatePage('ayat-noor')} className="hover:text-amber-300 transition">Ayat Noor</button>
          <span>•</span>
          <button onClick={() => onNavigatePage && onNavigatePage('fazail')} className="hover:text-amber-300 transition">Islamic Fazail</button>
          <span>•</span>
          <button onClick={() => onNavigatePage && onNavigatePage('duain')} className="hover:text-amber-300 transition">Authentic Duain</button>
        </div>
      </footer>

    </div>
  );
};

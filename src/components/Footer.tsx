import React from 'react';
import { BookOpen, Heart, Sparkles, ShieldCheck, Mail, Globe, ArrowUp, Award } from 'lucide-react';
import { PageView } from '../types';

interface FooterProps {
  setCurrentPage: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (p: PageView) => {
    setCurrentPage(p);
    scrollToTop();
  };

  return (
    <footer className="relative bg-slate-950 border-t border-emerald-500/20 text-slate-400 text-xs mt-20 pt-16 pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 5 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Col 1: Brand & Sacred Purpose */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#061214] border border-amber-400/40 flex items-center justify-center p-1 shadow-lg shrink-0">
                <img src="/logo.svg" alt="Islamic Knowledge" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-lg text-white font-sans">
                Islamic <span className="text-amber-400 font-serif">Knowledge</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Your authentic digital sanctuary for Islamic knowledge, Quran audio recitation by world-renowned Qaris, verified Hadith library, Ayat Noor classical Tafseer, verified Fazail virtues, and authentic Masnoon Duas.
            </p>
            <div className="pt-2 text-[11px] text-emerald-400/90 font-medium">
              Authentic Hafs an Asim text • Sahih Hadith standards • Free and Open
            </div>
          </div>

          {/* Col 2: Quran & High-Priority Surahs */}
          <div className="space-y-3">
            <h4 className="text-slate-200 font-bold text-sm tracking-wide uppercase">
              Surahs of Quran
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => handleNav('quran')} className="hover:text-emerald-400 transition">
                  All 114 Quran Surahs
                </button>
              </li>
              <li>
                <a href="#surah-yaseen" onClick={() => handleNav('quran')} className="hover:text-amber-300 transition">
                  Surah Yaseen (36)
                </a>
              </li>
              <li>
                <a href="#surah-mulk" onClick={() => handleNav('quran')} className="hover:text-amber-300 transition">
                  Surah Mulk (67)
                </a>
              </li>
              <li>
                <a href="#surah-waqiah" onClick={() => handleNav('quran')} className="hover:text-amber-300 transition">
                  Surah Waqiah (56)
                </a>
              </li>
              <li>
                <a href="#surah-rahman" onClick={() => handleNav('quran')} className="hover:text-amber-300 transition">
                  Surah Rahman (55)
                </a>
              </li>
              <li>
                <a href="#surah-kahf" onClick={() => handleNav('quran')} className="hover:text-amber-300 transition">
                  Surah Kahf (18)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Ayat Noor & Fazail */}
          <div className="space-y-3">
            <h4 className="text-slate-200 font-bold text-sm tracking-wide uppercase">
              Ayat Noor & Fazail
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => handleNav('hadees')} className="hover:text-amber-400 font-semibold transition">
                  300+ Authentic Hadees (احادیث)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('ayat-noor')} className="hover:text-amber-400 font-semibold transition">
                  Ayat Noor (Surah 24:35)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('fazail')} className="hover:text-emerald-400 transition">
                  Quran Fazail & Rewards
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('fazail')} className="hover:text-emerald-400 transition">
                  Salah & Tahajjud Fazail
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('fazail')} className="hover:text-emerald-400 transition">
                  Sunnah & Character Fazail
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('fazail')} className="hover:text-emerald-400 transition">
                  Seeking Knowledge Fazail
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Duas & Adhkar */}
          <div className="space-y-3">
            <h4 className="text-slate-200 font-bold text-sm tracking-wide uppercase">
              Duain & Adhkar
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#safar-ki-dua" onClick={() => handleNav('duain')} className="hover:text-amber-300 transition">
                  Safar Ki Dua (Travel)
                </a>
              </li>
              <li>
                <a href="#nazar-ki-dua" onClick={() => handleNav('duain')} className="hover:text-amber-300 transition">
                  Nazar Ki Dua (Evil Eye)
                </a>
              </li>
              <li>
                <a href="#ghusl-ki-dua" onClick={() => handleNav('duain')} className="hover:text-amber-300 transition">
                  Ghusl Ki Dua (Purity)
                </a>
              </li>
              <li>
                <a href="#qurbani-ki-dua" onClick={() => handleNav('duain')} className="hover:text-amber-300 transition">
                  Qurbani Ki Dua (Sacrifice)
                </a>
              </li>
              <li>
                <button onClick={() => handleNav('tasbih')} className="hover:text-emerald-400 transition">
                  Digital Tasbih Counter
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-emerald-400 transition">
                  About Islamic Knowledge
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with Copyright, Legal & Back to Top */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-slate-400 text-center sm:text-left">
            <p>© {new Date().getFullYear()} <strong className="text-slate-200">Islamic Knowledge</strong>. Dedicated to authentic Islamic guidance & education.</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Non-profit, free resource. May Allah accept this humble endeavor from us and benefit the Ummah.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNav('terms')}
              className="text-slate-400 hover:text-slate-200 text-xs transition"
            >
              Terms of Service & Privacy Policy
            </button>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-amber-400 text-xs transition"
              title="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

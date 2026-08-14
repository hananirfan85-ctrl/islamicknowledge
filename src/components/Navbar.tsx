import React, { useState } from 'react';
import { 
  BookOpen, BookMarked, Sparkles, Heart, Clock, Info, ShieldCheck, Search, Menu, X, 
  Download, Volume2, Moon, Sun, ArrowRight, Play, Disc3, Award
} from 'lucide-react';
import { PageView, ThemeMode, Surah } from '../types';
import { AccessibilityToolbar } from './AccessibilityToolbar';
import { ALL_SURAHS } from '../data/surahsData';

interface NavbarProps {
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  themeMode: ThemeMode;
  setThemeMode: (theme: ThemeMode) => void;
  fontSizeLevel: 'normal' | 'large' | 'xlarge';
  setFontSizeLevel: (size: 'normal' | 'large' | 'xlarge') => void;
  isVoiceOverEnabled: boolean;
  setIsVoiceOverEnabled: (val: boolean) => void;
  onOpenSurahModal: (surah: Surah) => void;
  downloadedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  themeMode,
  setThemeMode,
  fontSizeLevel,
  setFontSizeLevel,
  isVoiceOverEnabled,
  setIsVoiceOverEnabled,
  onOpenSurahModal,
  downloadedCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  const navLinks = [
    { id: 'quran', label: 'Surahs', icon: BookOpen, badge: '114' },
    { id: 'hadees', label: 'Hadees', icon: BookMarked, badge: '36k+' },
    { id: 'fazail', label: 'Fazail', icon: Award },
    { id: 'duain', label: 'Duain', icon: Heart, badge: '126' },
    { id: 'about', label: 'About Us', icon: Info },
  ];

  const searchResults = globalSearchQuery.trim() === '' ? [] : ALL_SURAHS.filter(s => {
    if (!s) return false;
    const q = (globalSearchQuery || '').trim().toLowerCase();
    return (
      (s.nameEnglish || '').toLowerCase().includes(q) ||
      (s.englishTranslation || '').toLowerCase().includes(q) ||
      (s.nameArabic || '').includes(globalSearchQuery.trim()) ||
      (s.number?.toString() === globalSearchQuery.trim())
    );
  }).slice(0, 8);

  const handleNavClick = (page: PageView) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-xl border-b border-emerald-500/20 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            
            {/* Logo & Brand Identity */}
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#061214] flex items-center justify-center shadow-lg shadow-emerald-950/60 border border-amber-400/40 group-hover:scale-105 transition overflow-hidden p-1 shrink-0">
                <img src="/logo.svg" alt="Islamic Knowledge" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base sm:text-xl tracking-tight text-white group-hover:text-emerald-400 transition font-sans">
                    Islamic <span className="text-amber-400 font-serif">Knowledge</span>
                  </span>
                </div>
                <p className="text-[10px] sm:text-xs text-emerald-400/90 font-medium">
                  Authentic Quran, Hadees, Fazail & Duain
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links (Strict 5 items: Home, Surahs, Fazail, Duain, About Us) */}
            <nav className="hidden md:flex items-center gap-1.5 bg-emerald-950/40 p-1.5 rounded-2xl border border-emerald-500/20 backdrop-blur-md">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    onClick={() => handleNavClick(link.id as PageView)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-amber-200 shadow-md shadow-emerald-900/40 border border-amber-400/30'
                        : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                        isActive ? 'bg-amber-400/20 text-amber-200' : 'bg-emerald-500/20 text-emerald-300'
                      }`}>
                        {link.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Tools: Global Search, Offline Downloads, Accessibility, Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Quick Surah Search Trigger */}
              <button
                id="global-search-btn"
                onClick={() => setSearchModalOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800/90 border border-emerald-500/30 text-xs text-slate-300 transition shadow-inner"
                title="Quick search Surahs by name or number"
              >
                <Search className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden lg:inline text-slate-400 text-[11px]">Search Surahs...</span>
                <kbd className="hidden xl:inline text-[9px] bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-slate-400 font-mono">
                  ⌘K
                </kbd>
              </button>

              {/* Offline Audio Badge Counter */}
              {downloadedCount > 0 && (
                <button
                  onClick={() => handleNavClick('quran')}
                  className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-semibold"
                  title={`${downloadedCount} Surahs saved for offline access`}
                >
                  <Download className="w-3 h-3 text-emerald-400" />
                  <span>{downloadedCount} Offline</span>
                </button>
              )}

              {/* Accessibility Options Component */}
              <AccessibilityToolbar
                fontSizeLevel={fontSizeLevel}
                setFontSizeLevel={setFontSizeLevel}
                themeMode={themeMode}
                setThemeMode={setThemeMode}
                isVoiceOverEnabled={isVoiceOverEnabled}
                setIsVoiceOverEnabled={setIsVoiceOverEnabled}
              />

              {/* Mobile Hamburger Menu Button */}
              <button
                id="mobile-nav-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                title="Open mobile navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

            </div>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950 border-b border-emerald-500/30 px-4 pt-2 pb-6 space-y-1.5 animate-in slide-in-from-top-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id as PageView)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition ${
                    isActive
                      ? 'bg-emerald-950 border border-emerald-500/40 text-emerald-300'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                  </div>
                  {link.badge && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Global Surah Quick Search Modal */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-in fade-in">
          <div className="relative w-full max-w-xl bg-slate-900 border border-emerald-500/40 rounded-3xl shadow-2xl p-4 sm:p-6 overflow-hidden">
            
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Search className="w-4 h-4 text-amber-400" />
                <span>Search Holy Quran (114 Surahs)</span>
              </div>
              <button
                onClick={() => setSearchModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              autoFocus
              placeholder="Type Surah name (e.g. Yaseen, Mulk, Baqarah) or number (1-114)..."
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-emerald-500/40 rounded-2xl px-4 py-3 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 mb-4"
            />

            <div className="max-h-72 overflow-y-auto space-y-2">
              {globalSearchQuery.trim() === '' ? (
                <div className="text-center py-6 text-xs text-slate-500">
                  Try searching "Yaseen", "Mulk", "Kahf", "Rahman", or "112"
                </div>
              ) : searchResults.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-400">
                  No Surah found for "{globalSearchQuery}"
                </div>
              ) : (
                searchResults.map((s) => (
                  <div
                    key={s.number}
                    onClick={() => {
                      onOpenSurahModal(s);
                      setSearchModalOpen(false);
                    }}
                    className="p-3 rounded-xl bg-slate-950/70 hover:bg-emerald-950/60 border border-slate-800 hover:border-emerald-500/40 flex items-center justify-between cursor-pointer transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-900/60 text-amber-300 font-mono text-xs font-bold flex items-center justify-center">
                        {s.number}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-200">Surah {s.nameEnglish}</div>
                        <div className="text-[11px] text-slate-400">{s.englishTranslation} • {s.numberOfAyahs} Ayahs</div>
                      </div>
                    </div>
                    <div className="font-arabic text-base text-amber-300 font-bold">
                      {s.nameArabic}
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
};

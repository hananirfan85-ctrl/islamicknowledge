import React, { useState } from 'react';
import { ShieldCheck, Lock, BookOpen, Heart, Eye, Download, CheckCircle2, FileText } from 'lucide-react';

export const TermsPrivacyPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy' | 'accessibility'>('terms');

  return (
    <div className="space-y-12">
      
      {/* Top Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Digital Ethics & Governance
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Terms & Privacy Policy
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Clear, ethical guidelines safeguarding user privacy, Islamic intellectual reverence, and open public domain data integrity.
        </p>

        {/* Tab Switcher */}
        <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800 gap-1 mt-4">
          {[
            { id: 'terms', label: 'Terms of Service', icon: FileText },
            { id: 'privacy', label: 'Privacy & Offline Policy', icon: Lock },
            { id: 'accessibility', label: 'Accessibility Standards', icon: Eye },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'terms' | 'privacy' | 'accessibility')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                  isSelected
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Container */}
      <div className="max-w-4xl mx-auto bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-10 backdrop-blur-xl space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed shadow-2xl">
        
        {activeTab === 'terms' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">Terms of Service & Islamic Reverence</h2>
              <p className="text-xs text-slate-400">Effective as of August 2026</p>
            </div>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">1. Acceptance of Terms & Sacred Purpose</h3>
              <p>
                By accessing and using the Islamic Knowledge portal, you acknowledge and agree to respect the sacred nature of the Holy Quran, Prophetic Sunnah, and Islamic scholarly materials provided. This platform is designed solely for educational, spiritual, and non-commercial community enrichment.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">2. Ethical Digital Conduct</h3>
              <p>
                Users agree not to misuse, deface, or alter the textual representation of Quranic verses or translations. While users are encouraged to copy and share verses and Duain for Da'wah and educational purposes, no commercial exploitation or paid syndication of this sacred content is permitted.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">3. Audio Recitation Rights & Attributions</h3>
              <p>
                All Quranic audio files are provided for spiritual enrichment and personal offline listening under open Islamic broadcast licensing. We honor the legendary reciters (Mishary Alafasy, Abdul Basit Abdul Samad, Maher Al-Muaiqly, Saad Al-Ghamdi, Mahmoud Khalil Al-Husary) who have dedicated their voices for the Muslim Ummah.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">4. Scholarly Reference Verification</h3>
              <p>
                We exercise meticulous care to present verified Hadith and classical Islamic references. However, this platform is an educational index and should not replace personalized Fatwas or legal decrees from certified Islamic jurists (Muftis).
              </p>
            </section>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">Privacy Policy & Client-Side Privacy</h2>
              <p className="text-xs text-slate-400">Zero Server-Side Tracking • 100% Client-Side Private Storage</p>
            </div>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">1. Zero Personal Data Collection</h3>
              <p>
                The Islamic Knowledge portal does not require registration, login, email submission, or user tracking. We do not maintain user accounts, sell personal information, or utilize invasive advertising cookies.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">2. Local Storage & Offline Audio Cache</h3>
              <p>
                All user activity—including your digital Tasbih counts, saved Dua bookmarks, download history, and font size preferences—is stored strictly inside your own browser’s local storage and cache (Client-Side). You may clear this data at any time by clearing your browser cache.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">3. Network Requests & Quran CDNs</h3>
              <p>
                When streaming or downloading audio, standard HTTPS requests are made to public Quran CDNs (EveryAyah and Islamic Network APIs) to fetch verified MP3 audio. No personal identifiers are attached to these media streams.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">4. Cross-Platform Offline Capability</h3>
              <p>
                The application operates gracefully offline once assets and audio are downloaded, ensuring uninterrupted access in areas with intermittent internet access or during travel.
              </p>
            </section>
          </div>
        )}

        {activeTab === 'accessibility' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">Universal Accessibility Statement</h2>
              <p className="text-xs text-slate-400">WCAG 2.1 AA Compliance • Universal Usability Initiative</p>
            </div>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">1. High-Contrast & Visual Readability</h3>
              <p>
                We provide high-contrast text options with enhanced luminosity ratios exceeding WCAG AA standards (4.5:1 for body text and 7:1 for headers), enabling effortless reading for visually impaired and elderly users.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">2. Web Speech Synthesis (Voice-Over)</h3>
              <p>
                Integrated text-to-speech capabilities allow translations of verses, Duain, and Fazail to be read aloud with standard screen-reader synthesis, enabling universal auditory access.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">3. Scalable Arabic Typography</h3>
              <p>
                Arabic text utilizes authentic Amiri Quran and Scheherazade New typography, with user-controlled magnification (up to +50%) for clear vowel marks (Harakat) and diacritics.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-bold text-base text-emerald-400">4. Tactile & Screen-Reader Navigation</h3>
              <p>
                Interactive components like the digital Tasbih support haptic vibration pulses and distinct semantic ARIA tags for keyboard-only and assistive technology users.
              </p>
            </section>
          </div>
        )}

      </div>
    </div>
  );
};

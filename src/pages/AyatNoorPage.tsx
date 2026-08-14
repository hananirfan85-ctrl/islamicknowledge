import React, { useState } from 'react';
import { 
  Sparkles, BookOpen, Volume2, Copy, Check, Download, Share2, 
  ArrowRight, Shield, Heart, Star, Compass, Info, CheckCircle2, ChevronRight, Play, Pause
} from 'lucide-react';
import { Surah, Qari } from '../types';

interface AyatNoorPageProps {
  fontSizeLevel: 'normal' | 'large' | 'xlarge';
  isVoiceOverEnabled: boolean;
  onSpeakText: (text: string) => void;
  onNavigatePage: (page: string, targetId?: string | number) => void;
  onPlayAyatAudio?: () => void;
  isPlayingAudio?: boolean;
}

export const AyatNoorPage: React.FC<AyatNoorPageProps> = ({
  fontSizeLevel,
  isVoiceOverEnabled,
  onSpeakText,
  onNavigatePage,
  onPlayAyatAudio,
  isPlayingAudio = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'tafseer' | 'parable' | 'virtues' | 'hadith'>('tafseer');

  const arabicVerse = `۞ اللَّهُ نُورُ السَّمَاوَاتِ وَالأَرْضِ ۚ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ ۖ الْمِصْبَاحُ فِي زُجَاجَةٍ ۖ الزُّجَاجَةُ كَأَنَّهَا كَوْكَبٌ دُرِّيٌّ يُوقَدُ مِنْ شَجَرَةٍ مُبَارَكَةٍ زَيْتُونَةٍ لَا شَرْقِيَّةٍ وَلَا غَرْبِيَّةٍ يَكَادُ زَيْتُهَا يُضِيءُ وَلَوْ لَمْ تَمْسَسْهُ نَارٌ ۚ نُورٌ عَلَىٰ نُورٍ ۗ يَهْدِي اللَّهُ لِنُورِهِ مَنْ يَشَاءُ ۚ وَيَضْرِبُ اللَّهُ الْأَمْثَالَ لِلنَّاسِ ۗ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ`;

  const transliteration = `Allahu noorus-samawati wal-ard; mathalu noorihee kamishkatin feeha misbah; al-misbahu fee zujajah; az-zujajatu ka'annaha kawkabun durriyyuy-yooqadu min shajaratim-mubarakatin zaytoonatil-la sharqiyyatin wa la gharbiyyah; yakadu zaytuha yudee'u wa law lam tamsas-hu nar; noorun 'ala noor; yahdillahu li-noorihee may-yasha'; wa yadribullahul-amthala lin-nas; wallahu bikulli shay'in 'Aleem.`;

  const englishTranslation = `Allah is the Light of the heavens and the earth. The example of His light is like a niche within which is a lamp, the lamp is within glass, the glass as if it were a pearly white star lit from a blessed olive tree, neither of the east nor of the west, whose oil would almost glow even if untouched by fire. Light upon light. Allah guides to His light whom He wills. And Allah presents examples for the people, and Allah is Knowing of all things.`;

  const urduTranslation = `اللہ آسمانوں اور زمین کا نور ہے۔ اس کے نور کی مثال ایسی ہے جیسے ایک طاق میں چراغ ہو، چراغ شیشے کی قندیل میں ہے، قندیل گویا چمکتا ہوا موتی جیسا ستارہ ہے، وہ زیتون کے مبارک درخت کے تیل سے جلایا جاتا ہے جو نہ مشرقی ہے نہ مغربی، اس کا تیل آپ ہی آپ بھڑکا پڑتا ہے چاہے آگ اسے نہ بھی چھوئے، نور پر نور ہے، اللہ اپنے نور کی طرف جس کو چاہتا ہے رہنمائی فرماتا ہے، اور اللہ لوگوں کے سمجھانے کے لیے مثالیں بیان فرماتا ہے، اور اللہ ہر چیز سے خوب باخبر ہے۔`;

  const handleCopy = () => {
    const text = `Ayat Noor (Surah An-Nur 24:35)\n\n${arabicVerse}\n\nTransliteration:\n${transliteration}\n\nEnglish Translation:\n"${englishTranslation}"\n\nUrdu Translation:\n${urduTranslation}\n\nSource: Islamic Knowledge (https://islamicknowledge.com)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getArabicFontSize = () => {
    if (fontSizeLevel === 'large') return 'text-3xl sm:text-4xl leading-[3.2rem]';
    if (fontSizeLevel === 'xlarge') return 'text-4xl sm:text-5xl leading-[4rem]';
    return 'text-2xl sm:text-3xl leading-[2.8rem]';
  };

  return (
    <div className="space-y-12">

      {/* SEO Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-1.5 flex-wrap">
        <button onClick={() => onNavigatePage('home')} className="hover:text-emerald-400 transition">
          Islamic Knowledge
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <button onClick={() => onNavigatePage('quran')} className="hover:text-emerald-400 transition">
          Surahs of Quran
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <button onClick={() => onNavigatePage('quran', 24)} className="hover:text-emerald-400 transition">
          Surah An-Nur
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-amber-400 font-semibold">Ayat Noor (24:35)</span>
      </nav>

      {/* Hero Header Section */}
      <header className="text-center max-w-4xl mx-auto space-y-4 pt-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" /> The Verse of Divine Light • Surah An-Nur 24:35
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Ayat Noor (Surah An-Nur 24:35)
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Complete Arabic text, pronunciation transliteration, English & Urdu translations, classical Tafseer explanation, and spiritual virtues of the Divine Parable of Light.
        </p>
      </header>

      {/* Quick Action Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-3xl bg-slate-900/80 border border-emerald-500/30 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
            Surah 24 : Verse 35
          </span>
          <span className="text-xs text-slate-400">
            Juz 18 • Madani Revelation
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onPlayAyatAudio && (
            <button
              onClick={onPlayAyatAudio}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-bold transition shadow-sm"
              title="Listen to Ayat Noor Audio Recitation"
            >
              {isPlayingAudio ? <Pause className="w-4 h-4 fill-slate-950" /> : <Play className="w-4 h-4 fill-slate-950" />}
              <span>{isPlayingAudio ? 'Pause Recitation' : 'Play Ayat Noor Audio'}</span>
            </button>
          )}

          <button
            onClick={() => onSpeakText(`Ayat Noor. ${englishTranslation}`)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-300 transition text-xs"
            title="Read aloud translation"
          >
            <Volume2 className="w-4 h-4" />
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
            title="Copy Arabic & Translations"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Ayat</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Core Display Card: Arabic, Transliteration, English, Urdu */}
      <article className="rounded-3xl bg-slate-900/90 border border-emerald-500/40 p-6 sm:p-10 shadow-2xl space-y-8 backdrop-blur-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* 1. Arabic Calligraphy Display */}
        <section aria-label="Arabic Quran Verse" className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> Arabic Text (الآية الكريمة)
            </span>
            <span className="text-xs text-slate-400 font-arabic">
              سُورَةُ النُّورِ • الآيَة ٣٥
            </span>
          </div>

          <div
            dir="rtl"
            className={`font-arabic text-right text-amber-200 font-bold tracking-wide select-text py-4 drop-shadow-sm leading-relaxed ${getArabicFontSize()}`}
          >
            {arabicVerse}
          </div>
        </section>

        {/* 2. Transliteration (Pronunciation Guide) */}
        <section aria-label="Transliteration" className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
          <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
            Transliteration (Pronunciation for Non-Arabic Readers):
          </div>
          <p className="text-xs sm:text-sm text-slate-300 font-sans italic leading-relaxed">
            {transliteration}
          </p>
        </section>

        {/* 3. English Translation */}
        <section aria-label="English Translation" className="space-y-2">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            English Translation (Sahih International):
          </div>
          <blockquote className="text-base sm:text-lg text-slate-100 font-serif leading-relaxed pl-4 border-l-2 border-emerald-500/50">
            "{englishTranslation}"
          </blockquote>
        </section>

        {/* 4. Urdu Translation */}
        <section aria-label="Urdu Translation" dir="rtl" className="text-right space-y-2 border-t border-slate-800/80 pt-6">
          <div className="text-xs font-arabic font-bold text-amber-400 block">
            اردو ترجمہ و مفہوم (مولانا فتح محمد جالندھری):
          </div>
          <blockquote className="font-arabic text-lg sm:text-xl text-emerald-200 leading-loose">
            {urduTranslation}
          </blockquote>
        </section>
      </article>

      {/* Interactive Tabs: Tafseer, Meaning & Parable, Virtues & Hadith */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 max-w-2xl">
          <button
            onClick={() => setActiveTab('tafseer')}
            className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'tafseer'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Classical Tafseer
          </button>
          <button
            onClick={() => setActiveTab('parable')}
            className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'parable'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            The Divine Parable
          </button>
          <button
            onClick={() => setActiveTab('virtues')}
            className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'virtues'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Spiritual Virtues (Fazail)
          </button>
          <button
            onClick={() => setActiveTab('hadith')}
            className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-semibold transition ${
              activeTab === 'hadith'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Hadith & Context
          </button>
        </div>

        {/* Tab 1: Classical Tafseer */}
        {activeTab === 'tafseer' && (
          <article className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" /> Tafseer & Explanation of Ayat Noor (Surah An-Nur 24:35)
            </h2>
            
            <p>
              In this monumental verse, Allah describes Himself as <em>"An-Noor"</em>—the Illuminator and Sustainer of all physical and spiritual existence across the heavens and the earth. Without His light, the cosmos remains in absolute nothingness and hearts dwell in spiritual blindness.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <h3 className="font-bold text-emerald-400 text-sm">Tafsir Ibn Kathir (ابن كثير)</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Ibn Abbas (RA) explained: <em>"Allah is the Guide of the inhabitants of the heavens and the earth."</em> The parable represents the light of Iman (faith) and the Holy Quran settled in the pristine chest of the true believer.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <h3 className="font-bold text-amber-400 text-sm">Imam Al-Ghazali (مشكاة الأنوار)</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  In his masterwork <em>Mishkat al-Anwar (The Niche for Lights)</em>, Imam Ghazali explains that physical sight is dependent on physical light, but spiritual intellect and divine revelation are the supreme light illuminating realities beyond space and time.
                </p>
              </div>
            </div>

            <p>
              The phrase <strong>"Noorun 'ala Noor" (Light upon light)</strong> refers to the synergy between the innate natural disposition of human purity (Fitrah) and the descent of divine revelation (Quran). When divine revelation meets the pure heart, it blazes with supreme certainty and radiant goodness.
            </p>
          </article>
        )}

        {/* Tab 2: The Divine Parable */}
        {activeTab === 'parable' && (
          <article className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6 text-slate-300 text-sm sm:text-base">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-400" /> Breakdown of the Divine Metaphor in Ayat Noor
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-emerald-500/30 space-y-2">
                <div className="text-xs font-bold text-emerald-400">1. Al-Mishkat (The Niche)</div>
                <div className="text-base font-bold text-slate-100 font-arabic">كَمِشْكَاةٍ</div>
                <p className="text-xs text-slate-300">
                  A wall alcove that concentrates and focuses radiant rays, symbolizing the chest and ribs enclosing the heart of the believer.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/70 border border-emerald-500/30 space-y-2">
                <div className="text-xs font-bold text-emerald-400">2. Az-Zujajah (The Pure Glass)</div>
                <div className="text-base font-bold text-slate-100 font-arabic">فِي زُجَاجَةٍ</div>
                <p className="text-xs text-slate-300">
                  Crystal-clear like a pearly celestial star, representing a heart purified from envy, arrogance, and doubt.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/70 border border-emerald-500/30 space-y-2">
                <div className="text-xs font-bold text-emerald-400">3. Al-Misbah (The Lamp)</div>
                <div className="text-base font-bold text-slate-100 font-arabic">فِيهَا مِصْبَاحٌ</div>
                <p className="text-xs text-slate-300">
                  The burning wick representing the vibrant light of Tawheed and spiritual knowledge gifted by Allah.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/70 border border-emerald-500/30 space-y-2">
                <div className="text-xs font-bold text-emerald-400">4. The Blessed Olive Oil</div>
                <div className="text-base font-bold text-slate-100 font-arabic">شَجَرَةٍ مُبَارَكَةٍ</div>
                <p className="text-xs text-slate-300">
                  From a tree situated on an open hill receiving sunlight from sunrise to sunset, yielding oil so pure it glows spontaneously.
                </p>
              </div>
            </div>
          </article>
        )}

        {/* Tab 3: Spiritual Virtues */}
        {activeTab === 'virtues' && (
          <article className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6 text-slate-300">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400" /> Spiritual Virtues & Benefits (Fazail) of Ayat Noor
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-100 text-sm">Spiritual Clarity & Guidance</h4>
                  <p className="text-xs text-slate-300">
                    Dispels spiritual lethargy, removes cognitive confusion, and grants insight (Baseerah) to perceive truth from falsehood.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-100 text-sm">Protection from Inner Darkness</h4>
                  <p className="text-xs text-slate-300">
                    Reciting Ayat Noor during Tahajjud and morning Adhkar protects against dark whispers (Waswas) and despair.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-100 text-sm">Memorization & Intellect Strength</h4>
                  <p className="text-xs text-slate-300">
                    Pious scholars frequently recommended repeating Ayat Noor alongside Dua for knowledge (Rabbi Zidni \'Ilma) to strengthen memory.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-100 text-sm">Serenity in the Home</h4>
                  <p className="text-xs text-slate-300">
                    Reciting Surah An-Nur and its central Verse of Light brings modesty, marital harmony, and peace into family households.
                  </p>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Tab 4: Hadith & Supplications */}
        {activeTab === 'hadith' && (
          <article className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6 text-slate-300">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-400" /> Prophetic Duas for Divine Light (Dua an-Noor)
            </h2>

            <p className="text-sm">
              The Prophet Muhammad (peace be upon him) used to make this profound supplication when walking to the mosque for Fajr prayer:
            </p>

            <div className="p-6 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-4">
              <div dir="rtl" className="font-arabic text-right text-amber-300 text-xl leading-loose">
                اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي بَصَرِي نُورًا، وَفِي سَمْعِي نُورًا، وَعَنْ يَمِينِي نُورًا، وَعَنْ يَسَارِي نُورًا، وَفَوْقِي نُورًا، وَتَحْتِي نُورًا، وَأَمَامِي نُورًا، وَخَلْفِي نُورًا، وَاجْعَلْ لِي نُورًا
              </div>

              <div className="text-xs sm:text-sm text-slate-200 font-serif">
                "O Allah, place light in my heart, light in my sight, light in my hearing, light on my right, light on my left, light above me, light below me, light before me, light behind me, and grant me light."
              </div>

              <div className="text-xs text-emerald-400 font-semibold">
                Reference: Sahih al-Bukhari (6316), Sahih Muslim (763)
              </div>
            </div>
          </article>
        )}
      </section>

      {/* Related Verses & Connected Quran Surahs */}
      <section className="space-y-6 pt-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-400" /> Related Quranic Verses & Surahs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            onClick={() => onNavigatePage('quran', 24)}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition space-y-2 group"
          >
            <div className="flex items-center justify-between text-xs text-amber-400 font-semibold">
              <span>Surah 24</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
            <h3 className="font-bold text-white text-base">Surah An-Nur (The Light)</h3>
            <p className="text-xs text-slate-300">
              Read the complete 64 verses of Surah An-Nur with Urdu & English translations and full audio recitation.
            </p>
          </div>

          <div 
            onClick={() => onNavigatePage('fazail')}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 cursor-pointer transition space-y-2 group"
          >
            <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold">
              <span>Islamic Fazail</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
            <h3 className="font-bold text-white text-base">Ayat-ul-Kursi (2:255)</h3>
            <p className="text-xs text-slate-300">
              Discover the virtues, Hadith evidence, and protection benefits of the greatest verse in the Holy Quran.
            </p>
          </div>

          <div 
            onClick={() => onNavigatePage('duain')}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition space-y-2 group"
          >
            <div className="flex items-center justify-between text-xs text-teal-400 font-semibold">
              <span>Authentic Duas</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
            <h3 className="font-bold text-white text-base">Daily Protection Duas</h3>
            <p className="text-xs text-slate-300">
              Explore morning and evening supplications, evil eye protection (Nazar ki Dua), and travel blessings.
            </p>
          </div>
        </div>
      </section>

      {/* Internal SEO Hub Links */}
      <footer className="p-6 rounded-3xl bg-emerald-950/30 border border-emerald-500/20 text-center space-y-3">
        <h3 className="text-sm font-bold text-emerald-300 uppercase tracking-wider">
          Islamic Knowledge Hub Directory
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300">
          <button onClick={() => onNavigatePage('home')} className="hover:text-amber-300 transition">Islamic Knowledge Home</button>
          <span>•</span>
          <button onClick={() => onNavigatePage('quran')} className="hover:text-amber-300 transition">Surahs of Quran</button>
          <span>•</span>
          <button onClick={() => onNavigatePage('fazail')} className="hover:text-amber-300 transition">Islamic Fazail</button>
          <span>•</span>
          <button onClick={() => onNavigatePage('duain')} className="hover:text-amber-300 transition">Islamic Duain</button>
          <span>•</span>
          <button onClick={() => onNavigatePage('about')} className="hover:text-amber-300 transition">About Islamic Knowledge</button>
        </div>
      </footer>

    </div>
  );
};

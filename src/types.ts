export type PageView = 'home' | 'quran' | 'hadees' | 'fazail' | 'ayat-noor' | 'duain' | 'tasbih' | 'about' | 'terms';

export type ThemeMode = 'dark-emerald' | 'cream-gold' | 'midnight-blue' | 'high-contrast';

export interface Qari {
  id: string;
  name: string;
  arabicName: string;
  country: string;
  serverCode: string;
  description: string;
  bitrate: string;
}

export interface HadithCollection {
  key: string;
  name: string;
  arabic_name: string;
  author: string;
  reliability: string;
  total_hadiths: number;
}

export interface HadithItem {
  id: string;
  hadithNumber: number;
  collectionKey?: string;
  collectionName?: string;
  book: string;
  category: string;
  chapter?: string;
  narrator: string;
  arabicText: string;
  englishTranslation: string;
  urduTranslation?: string;
  reference: string;
  grade: string;
  lessons?: string[];
}

export interface Ayah {
  number: number;
  numberInSurah: number;
  juz: number;
  textArabic: string;
  translationEnglish: string;
  translationUrdu?: string;
  audioUrl?: string;
}

export interface Surah {
  number: number;
  nameArabic: string;
  nameEnglish: string;
  englishTranslation: string;
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
  juzStart: number;
  description: string;
  keyThemes: string[];
  audioOverrides?: Record<string, string>;
  sampleAyahs?: Ayah[];
}

export interface AyatNoorItem {
  id: string;
  title: string;
  arabicTitle: string;
  surahReference: string;
  surahNumber: number;
  ayahRange: string;
  category: 'Light & Guidance' | 'Protection & Ruqyah' | 'Sustenance & Barakah' | 'Healing & Shifa' | 'Forgiveness' | 'Iman & Tauheed';
  arabicText: string;
  transliteration: string;
  englishTranslation: string;
  urduTranslation: string;
  fazailVirtues: string[];
  hadithReference: string;
  hadithGrade: 'Sahih' | 'Hasan' | 'Muttafaq Alayh' | 'Hasan Sahih';
  recommendedTimes: string;
  audioUrl?: string;
}

export interface DuaCategory {
  id: string;
  name: string;
  description: string;
  count: number;
}

export interface DuaItem {
  id: string | number;
  category: string;
  title: string;
  arabicText: string;
  transliteration: string;
  translationEnglish: string;
  translationUrdu?: string;
  reference: string;
  recommendedRepetitions: number;
  benefits?: string[];
  arabicTitle?: string;
  audioUrl?: string;
}

export interface TasbihPreset {
  id: string;
  arabic: string;
  transliteration: string;
  english: string;
  target: number;
  virtue: string;
  reference: string;
}

export interface AudioPlaybackState {
  currentSurah: Surah | null;
  currentQari: Qari;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playbackRate: number;
  isMuted: boolean;
  isLooping: boolean;
  isLoading: boolean;
}

export interface DailyReflection {
  day: string;
  hijriDate: string;
  verseArabic: string;
  verseRef: string;
  verseTranslation: string;
  hadithText: string;
  hadithRef: string;
  practicalAction: string;
}

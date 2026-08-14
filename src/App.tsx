import React, { useState, useEffect, useRef } from 'react';
import { PageView, ThemeMode, Surah, Qari, AudioPlaybackState } from './types';
import { REPUTABLE_QARIS, getSurahAudioUrl, getSurahAudioCandidateUrls } from './data/qarisData';
import { ALL_SURAHS } from './data/surahsData';
import { AYAAT_NOOR_FAZAIL } from './data/fazailData';
import { downloadAudioFile } from './utils/audioDownloader';
import { stopArabicRecitation } from './utils/arabicVoice';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { VideoBackground } from './components/VideoBackground';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { BackgroundSoundController } from './components/BackgroundSoundController';
import { SurahModal } from './components/SurahModal';
import { HomePage } from './pages/HomePage';
import { QuranPlayerPage } from './pages/QuranPlayerPage';
import { AyatNoorPage } from './pages/AyatNoorPage';
import { FazailPage } from './pages/FazailPage';
import { DuainPage } from './pages/DuainPage';
import { HadeesPage } from './pages/HadeesPage';
import { TasbihPage } from './pages/TasbihPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { TermsPrivacyPage } from './pages/TermsPrivacyPage';

export function App() {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [initialDuaFocusId, setInitialDuaFocusId] = useState<string | null>(null);
  
  // Theme & Accessibility State
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark-emerald');
  const [fontSizeLevel, setFontSizeLevel] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [isVoiceOverEnabled, setIsVoiceOverEnabled] = useState(false);
  const [isVideoBgActive, setIsVideoBgActive] = useState(true);

  // Quran Audio & Reciter State
  const [currentQari, setCurrentQari] = useState<Qari>(REPUTABLE_QARIS[0]);
  const [currentSurah, setCurrentSurah] = useState<Surah | null>(ALL_SURAHS[0]);
  const [currentCandidateIndex, setCurrentCandidateIndex] = useState(0);
  const [downloadToast, setDownloadToast] = useState<{ message: string; type: 'info' | 'success' | 'warning' } | null>(null);

  const [playbackState, setPlaybackState] = useState<AudioPlaybackState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    playbackRate: 1.0,
    volume: 1.0,
    isMuted: false,
    isLooping: false,
    isLoading: false,
  });

  // Modal State for Reading Surahs
  const [activeReadingSurah, setActiveReadingSurah] = useState<Surah | null>(null);

  // Bookmarked Duas Tracking
  const [bookmarkedDuaIds, setBookmarkedDuaIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('islamic_bookmarked_duas');
      return saved ? JSON.parse(saved) : ['safar-ki-dua', 'nazar-ki-dua', 'dua-morning-protection'];
    } catch {
      return ['safar-ki-dua', 'nazar-ki-dua'];
    }
  });

  // Offline Downloaded Surah IDs Tracking
  const [downloadedSurahIds, setDownloadedSurahIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('islamic_downloaded_surahs');
      return saved ? JSON.parse(saved) : [1, 112, 113, 114];
    } catch {
      return [1, 112, 113, 114];
    }
  });

  // Master Single HTML Audio Element Reference (NEVER duplicate or re-instantiate on state updates)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentSurahRef = useRef<Surah | null>(ALL_SURAHS[0]);
  const currentQariRef = useRef<Qari>(REPUTABLE_QARIS[0]);
  const currentCandidateIndexRef = useRef<number>(0);
  const playbackStateRef = useRef<AudioPlaybackState>(playbackState);

  // Keep refs synchronized
  useEffect(() => {
    currentSurahRef.current = currentSurah;
  }, [currentSurah]);

  useEffect(() => {
    currentQariRef.current = currentQari;
  }, [currentQari]);

  useEffect(() => {
    currentCandidateIndexRef.current = currentCandidateIndex;
  }, [currentCandidateIndex]);

  useEffect(() => {
    playbackStateRef.current = playbackState;
  }, [playbackState]);

  // Handle URL Hash & Direct Pathname Navigation on Mount & Changes
  useEffect(() => {
    const handleRouteChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      const path = window.location.pathname.replace(/^\//, '').toLowerCase();
      const target = hash || path;
      if (!target) return;

      if (target === 'home' || target === '') setCurrentPage('home');
      else if (target === 'quran' || target === 'surahs') setCurrentPage('quran');
      else if (target === 'hadees' || target === 'hadith') setCurrentPage('hadees');
      else if (target === 'ayat-noor' || target === 'ayat-e-noor' || target === 'ayat-un-noor') setCurrentPage('ayat-noor');
      else if (target === 'fazail' || target === 'fazail-e-quran' || target === 'virtues') setCurrentPage('fazail');
      else if (target === 'duain' || target === 'duas') setCurrentPage('duain');
      else if (target === 'tasbih') setCurrentPage('tasbih');
      else if (target === 'about' || target === 'about-us') setCurrentPage('about');
      else if (target === 'terms' || target === 'privacy') setCurrentPage('terms');
      else if (target === 'surah-yaseen' || target === 'yaseen') {
        setCurrentPage('quran');
        const s = ALL_SURAHS.find(x => x.number === 36);
        if (s) setActiveReadingSurah(s);
      } else if (target === 'surah-mulk' || target === 'mulk') {
        setCurrentPage('quran');
        const s = ALL_SURAHS.find(x => x.number === 67);
        if (s) setActiveReadingSurah(s);
      } else if (target === 'surah-waqiah' || target === 'waqiah') {
        setCurrentPage('quran');
        const s = ALL_SURAHS.find(x => x.number === 56);
        if (s) setActiveReadingSurah(s);
      } else if (target === 'surah-rahman' || target === 'rahman') {
        setCurrentPage('quran');
        const s = ALL_SURAHS.find(x => x.number === 55);
        if (s) setActiveReadingSurah(s);
      } else if (target === 'surah-kahf' || target === 'kahf') {
        setCurrentPage('quran');
        const s = ALL_SURAHS.find(x => x.number === 18);
        if (s) setActiveReadingSurah(s);
      } else if (target === 'safar-ki-dua' || target === 'nazar-ki-dua' || target === 'ghusl-ki-dua' || target === 'qurbani-ki-dua') {
        setCurrentPage('duain');
        setInitialDuaFocusId(target);
      }
    };

    handleRouteChange();
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Update Dynamic SEO Title & Meta Descriptions per Page
  useEffect(() => {
    let title = 'Islamic Knowledge — Authentic Quran, Sunnah & Islamic Guidance';
    let description = 'Explore authentic Islamic knowledge, 114 Quran Surahs audio recitation by renowned Qaris, Urdu & English translations, Ayat Noor Tafseer, Fazail virtues, and Masnoon Duas.';

    switch (currentPage) {
      case 'home':
        title = 'Islamic Knowledge — Authentic Quran, 300+ Hadith & 300+ Masnoon Duain';
        description = 'Discover authentic Islamic resources: 114 Quran Surahs with 7 Qari recitations, 300+ Sahih Hadiths, 300+ Masnoon Duas, and spiritual virtues.';
        window.history.replaceState(null, '', '#home');
        break;
      case 'quran':
        title = 'Surahs of Quran — 114 Surahs Audio Recitation, Urdu & English Translation';
        description = 'Read and listen to the Holy Quran with high-quality MP3 recitation by Mishary Alafasy, Abdul Basit, Sudais, Shuraim, Al-Ghamdi, Husary, and Minshawi.';
        window.history.replaceState(null, '', '#quran');
        break;
      case 'hadees':
        title = '300+ Authentic Hadees (احادیثِ مبارکہ) — Sahih Bukhari, Muslim with Arabic Audio & Urdu/English';
        description = 'Explore 320+ verified Sahih Hadiths covering Iman, Salah, Roza, Fasting, Manners, Family, and Sunnah with Arabic audio recitation and scholarly citations.';
        window.history.replaceState(null, '', '#hadees');
        break;
      case 'ayat-noor':
        title = 'Ayat Noor (Surah An-Nur 24:35) — Arabic Text, Tafseer, Virtues & Audio';
        description = 'The Verse of Divine Light (24:35) with word-by-word pronunciation, authentic English & Urdu translations, classical Tafseer, and spiritual blessings.';
        window.history.replaceState(null, '', '#ayat-noor');
        break;
      case 'fazail':
        title = 'Islamic Fazail — Virtues of Quran, Salah, Durood & Good Deeds';
        description = 'Comprehensive scholarly compilation of Fazail-e-Quran, Fazail-e-Namaz, Fazail-e-Dhikr, and the tremendous spiritual rewards of Prophetic Sunnah.';
        window.history.replaceState(null, '', '#fazail');
        break;
      case 'duain':
        title = '300+ Masnoon Duain (مسنون دعائیں) — Safar, Nazar, Ghusl & Daily Prayers with Audio';
        description = 'Comprehensive collection of 320+ authentic Masnoon Duas with Arabic text, Urdu translation, English meaning, audio pronunciation, and one-click bookmarking.';
        window.history.replaceState(null, '', '#duain');
        break;
      case 'tasbih':
        title = 'Digital Tasbih Counter — Daily Islamic Adhkar & Zikr';
        description = 'Interactive Tasbih counter with SubhanAllah, Alhamdulillah, Allahu Akbar, Astaghfirullah, and Durood counters.';
        window.history.replaceState(null, '', '#tasbih');
        break;
      case 'about':
        title = 'About Islamic Knowledge — Authentic Online Islamic Educational Platform';
        description = 'Learn about the mission, scholarly verification methodology, and educational goals of the Islamic Knowledge platform.';
        window.history.replaceState(null, '', '#about');
        break;
      case 'terms':
        title = 'Terms of Service & Privacy Policy — Islamic Knowledge';
        description = 'Read the terms of service, editorial policies, and privacy guidelines for Islamic Knowledge.';
        window.history.replaceState(null, '', '#terms');
        break;
    }

    document.title = title;

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);
  }, [currentPage]);

  // Initialize Master Audio Element ONCE on mount
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setPlaybackState(prev => ({
        ...prev,
        currentTime: audio.currentTime,
        duration: audio.duration || prev.duration,
      }));
    };

    const handleEnded = () => {
      const surah = currentSurahRef.current;
      const qari = currentQariRef.current;
      // Auto-advance to next Surah if not looping
      if (!audio.loop && surah) {
        const nextIndex = ALL_SURAHS.findIndex(s => s.number === surah.number) + 1;
        if (nextIndex < ALL_SURAHS.length) {
          handlePlaySurah(ALL_SURAHS[nextIndex], qari);
        } else {
          setPlaybackState(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
        }
      }
    };

    const handleLoadedMetadata = () => {
      setPlaybackState(prev => ({
        ...prev,
        duration: audio.duration,
        isLoading: false,
      }));
    };

    const handleWaiting = () => {
      setPlaybackState(prev => ({ ...prev, isLoading: true }));
    };

    const handleCanPlay = () => {
      setPlaybackState(prev => ({ ...prev, isLoading: false }));
    };

    const handlePlay = () => {
      setPlaybackState(prev => ({ ...prev, isPlaying: true, isLoading: false }));
    };

    const handlePause = () => {
      setPlaybackState(prev => ({ ...prev, isPlaying: false }));
    };

    const handleError = () => {
      console.warn("Audio stream load error, attempting next candidate mirror");
      const surah = currentSurahRef.current;
      const qari = currentQariRef.current;
      const currIdx = currentCandidateIndexRef.current;
      if (surah && qari) {
        const candidateUrls = getSurahAudioCandidateUrls(qari.id, surah.number);
        const nextIdx = currIdx + 1;
        if (nextIdx < candidateUrls.length && audioRef.current) {
          setCurrentCandidateIndex(nextIdx);
          currentCandidateIndexRef.current = nextIdx;
          audioRef.current.src = candidateUrls[nextIdx];
          audioRef.current.play().catch(e => console.warn("Fallback mirror error:", e));
        } else {
          setPlaybackState(prev => ({ ...prev, isPlaying: false, isLoading: false }));
        }
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
    };
  }, []);

  // Update Audio source cleanly without creating multiple instances
  const handlePlaySurah = (surah: Surah, qari: Qari, candidateIdx = 0) => {
    if (!audioRef.current) return;
    const audio = audioRef.current;

    // 1. Immediately silence any active speech synthesis (Hadees/Duain voice)
    stopArabicRecitation();

    const candidateUrls = getSurahAudioCandidateUrls(qari.id, surah.number);
    const safeIdx = candidateIdx < candidateUrls.length ? candidateIdx : 0;
    const url = candidateUrls[safeIdx];

    // If clicking the same Surah and same Qari, toggle play/pause
    if (
      currentSurah?.number === surah.number &&
      currentQari.id === qari.id &&
      safeIdx === currentCandidateIndex &&
      audio.src &&
      !audio.ended
    ) {
      if (playbackState.isPlaying) {
        audio.pause();
      } else {
        audio.play().catch(e => console.error("Playback error:", e));
      }
      return;
    }

    // Silence any currently playing stream on the master element immediately
    try {
      audio.pause();
    } catch (e) {
      console.warn("Pause error:", e);
    }

    // Switch to new Surah or new Qari
    setCurrentSurah(surah);
    setCurrentQari(qari);
    setCurrentCandidateIndex(safeIdx);
    currentSurahRef.current = surah;
    currentQariRef.current = qari;
    currentCandidateIndexRef.current = safeIdx;

    setPlaybackState(prev => ({ ...prev, isLoading: true, isPlaying: true }));

    audio.src = url;
    audio.playbackRate = playbackState.playbackRate;
    audio.volume = playbackState.isMuted ? 0 : playbackState.volume;
    audio.loop = playbackState.isLooping;

    audio.play().catch(e => {
      console.warn("Primary audio stream attempt error:", e);
      // Try next mirror if available
      if (safeIdx + 1 < candidateUrls.length) {
        const nextIdx = safeIdx + 1;
        setCurrentCandidateIndex(nextIdx);
        currentCandidateIndexRef.current = nextIdx;
        audio.src = candidateUrls[nextIdx];
        audio.play().catch(err => {
          console.warn("Mirror attempt failed:", err);
          setPlaybackState(prev => ({ ...prev, isPlaying: false, isLoading: false }));
        });
      } else {
        setPlaybackState(prev => ({ ...prev, isPlaying: false, isLoading: false }));
      }
    });
  };

  // Dedicated Handler when changing Qari voice
  const handleSelectQari = (qari: Qari) => {
    setCurrentQari(qari);
    currentQariRef.current = qari;

    if (currentSurah) {
      // If currently playing, smoothly transition to the new voice on the SAME audio element
      if (playbackState.isPlaying) {
        handlePlaySurah(currentSurah, qari);
      } else if (audioRef.current) {
        // If paused, prepare the new audio source ready for play
        const candidateUrls = getSurahAudioCandidateUrls(qari.id, currentSurah.number);
        audioRef.current.src = candidateUrls[0] || '';
        setCurrentCandidateIndex(0);
        currentCandidateIndexRef.current = 0;
      }
    }
  };

  // Toggle master Play / Pause
  const handleTogglePlay = () => {
    if (!audioRef.current || !currentSurah) return;
    const audio = audioRef.current;

    // Silence any active speech synthesis first
    stopArabicRecitation();

    if (!audio.src) {
      handlePlaySurah(currentSurah, currentQari);
      return;
    }

    if (playbackState.isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(e => console.error("Playback error:", e));
    }
  };

  // Stop all audio completely
  const handleStopAllAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopArabicRecitation();
    setPlaybackState(prev => ({ ...prev, isPlaying: false, isLoading: false }));
  };

  const handleSeek = (time: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = time;
    setPlaybackState(prev => ({ ...prev, currentTime: time }));
  };

  const handleVolumeChange = (volume: number) => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
    setPlaybackState(prev => ({ ...prev, volume, isMuted: volume === 0 }));
  };

  const handleToggleMute = () => {
    if (!audioRef.current) return;
    const newMuted = !playbackState.isMuted;
    audioRef.current.volume = newMuted ? 0 : playbackState.volume;
    setPlaybackState(prev => ({ ...prev, isMuted: newMuted }));
  };

  const handleRateChange = (rate: number) => {
    if (!audioRef.current) return;
    audioRef.current.playbackRate = rate;
    setPlaybackState(prev => ({ ...prev, playbackRate: rate }));
  };

  const handleToggleLoop = () => {
    if (!audioRef.current) return;
    const newLoop = !playbackState.isLooping;
    audioRef.current.loop = newLoop;
    setPlaybackState(prev => ({ ...prev, isLooping: newLoop }));
  };

  const handlePreviousSurah = () => {
    if (!currentSurah) return;
    const prevIndex = ALL_SURAHS.findIndex(s => s.number === currentSurah.number) - 1;
    if (prevIndex >= 0) {
      handlePlaySurah(ALL_SURAHS[prevIndex], currentQari);
    }
  };

  const handleNextSurah = () => {
    if (!currentSurah) return;
    const nextIndex = ALL_SURAHS.findIndex(s => s.number === currentSurah.number) + 1;
    if (nextIndex < ALL_SURAHS.length) {
      handlePlaySurah(ALL_SURAHS[nextIndex], currentQari);
    }
  };

  // Download Audio Surah file for offline usage
  const handleDownloadSurah = async (surah: Surah, qari: Qari) => {
    const candidateUrls = getSurahAudioCandidateUrls(qari.id, surah.number);
    const primaryUrl = candidateUrls[0];
    const filename = `Surah_${String(surah.number).padStart(3, '0')}_${surah.nameEnglish.replace(/\s+/g, '_')}_${qari.id}.mp3`;
    
    setDownloadToast({
      message: `Downloading Surah ${surah.nameEnglish} (${qari.name})...`,
      type: 'info'
    });

    const res = await downloadAudioFile(primaryUrl, filename, (status) => {
      setDownloadToast({ message: status, type: 'info' });
    });

    if (res.success) {
      setDownloadToast({
        message: `Surah ${surah.nameEnglish} downloaded successfully! Saved for offline listening.`,
        type: 'success'
      });
      setDownloadedSurahIds(prev => {
        if (!prev.includes(surah.number)) {
          const next = [...prev, surah.number];
          try {
            localStorage.setItem('islamic_downloaded_surahs', JSON.stringify(next));
          } catch (e) {
            console.error(e);
          }
          return next;
        }
        return prev;
      });
    } else {
      setDownloadToast({
        message: `Download triggered via browser stream. You can also save directly.`,
        type: 'warning'
      });
    }

    setTimeout(() => {
      setDownloadToast(null);
    }, 4500);
  };

  // Toggle Bookmark for Duas
  const handleToggleBookmarkDua = (id: string) => {
    setBookmarkedDuaIds(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try {
        localStorage.setItem('islamic_bookmarked_duas', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  // Text-To-Speech (Voice-over) helper for accessibility
  const handleSpeakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopArabicRecitation();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  // Navigation Helper with optional target
  const handleNavigatePage = (page: string, targetId?: string | number) => {
    const p = page as PageView;
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (page === 'quran' && typeof targetId === 'number') {
      const s = ALL_SURAHS.find(x => x.number === targetId);
      if (s) setActiveReadingSurah(s);
    } else if (page === 'duain' && typeof targetId === 'string') {
      setInitialDuaFocusId(targetId);
    }
  };

  // Cancel Quran audio playback completely
  const handleCancelQuranPlayer = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlaybackState(prev => ({
      ...prev,
      isPlaying: false,
      currentTime: 0,
      isLoading: false,
    }));
  };

  // Theme Class Names
  const getThemeWrapperClass = () => {
    if (themeMode === 'high-contrast') {
      return 'bg-black text-white selection:bg-amber-400 selection:text-black';
    }
    if (themeMode === 'cream-gold') {
      return 'bg-stone-950 text-amber-50 selection:bg-amber-500 selection:text-stone-950';
    }
    if (themeMode === 'midnight-blue') {
      return 'bg-slate-950 text-blue-50 selection:bg-cyan-500 selection:text-slate-950';
    }
    // Default dark-emerald
    return 'bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-slate-950';
  };

  return (
    <div id="islamic-knowledge-app" className={`min-h-screen relative flex flex-col font-sans transition-colors duration-300 ${getThemeWrapperClass()}`}>
      
      {/* Dynamic Atmospheric Video / Particle Background */}
      {isVideoBgActive && (
        <VideoBackground
          isActive={isVideoBgActive}
          onToggleVideo={() => setIsVideoBgActive(!isVideoBgActive)}
        />
      )}

      {/* Global Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        fontSizeLevel={fontSizeLevel}
        setFontSizeLevel={setFontSizeLevel}
        isVoiceOverEnabled={isVoiceOverEnabled}
        setIsVoiceOverEnabled={setIsVoiceOverEnabled}
        onOpenSurahModal={(surah) => setActiveReadingSurah(surah)}
        downloadedCount={(downloadedSurahIds || []).length}
      />

      {/* Main Page Body Routing */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-28 relative z-10">
        
        {currentPage === 'home' && (
          <HomePage
            setCurrentPage={setCurrentPage}
            onPlaySurah={handlePlaySurah}
            currentQari={currentQari}
            onOpenSurahModal={(surah) => setActiveReadingSurah(surah)}
            downloadedSurahIds={downloadedSurahIds}
            onDownloadSurah={handleDownloadSurah}
            isVoiceOverEnabled={isVoiceOverEnabled}
            onSpeakText={handleSpeakText}
          />
        )}

        {currentPage === 'quran' && (
          <QuranPlayerPage
            currentSurah={currentSurah}
            currentQari={currentQari}
            onSelectQari={handleSelectQari}
            onPlaySurah={handlePlaySurah}
            onOpenSurahModal={(surah) => setActiveReadingSurah(surah)}
            playbackState={playbackState}
            downloadedSurahIds={downloadedSurahIds}
            onDownloadSurah={handleDownloadSurah}
            onNavigatePage={handleNavigatePage}
          />
        )}

        {currentPage === 'ayat-noor' && (
          <AyatNoorPage
            fontSizeLevel={fontSizeLevel}
            isVoiceOverEnabled={isVoiceOverEnabled}
            onSpeakText={handleSpeakText}
            onNavigatePage={handleNavigatePage}
            onPlayAyatAudio={() => {
              const surahNoor = ALL_SURAHS.find(s => s.number === 24);
              if (surahNoor) handlePlaySurah(surahNoor, currentQari);
            }}
            isPlayingAudio={playbackState.isPlaying && currentSurah?.number === 24}
          />
        )}

        {currentPage === 'fazail' && (
          <FazailPage
            fontSizeLevel={fontSizeLevel}
            isVoiceOverEnabled={isVoiceOverEnabled}
            onSpeakText={handleSpeakText}
            onNavigatePage={handleNavigatePage}
          />
        )}

        {currentPage === 'hadees' && (
          <HadeesPage 
            onNavigateHome={() => setCurrentPage('home')} 
            onPauseQuranAudio={() => {
              if (audioRef.current) audioRef.current.pause();
            }}
          />
        )}

        {currentPage === 'duain' && (
          <DuainPage
            fontSizeLevel={fontSizeLevel}
            isVoiceOverEnabled={isVoiceOverEnabled}
            onSpeakText={handleSpeakText}
            onNavigatePage={handleNavigatePage}
            bookmarkedDuaIds={bookmarkedDuaIds}
            onToggleBookmarkDua={handleToggleBookmarkDua}
            initialDuaFocusId={initialDuaFocusId}
            onPauseQuranAudio={() => {
              if (audioRef.current) audioRef.current.pause();
            }}
          />
        )}

        {currentPage === 'tasbih' && (
          <TasbihPage />
        )}

        {currentPage === 'about' && (
          <AboutUsPage onNavigatePage={handleNavigatePage} />
        )}

        {currentPage === 'terms' && (
          <TermsPrivacyPage />
        )}

      </main>

      {/* Download Notification Toast Banner */}
      {downloadToast && (
        <div className="fixed bottom-28 right-4 sm:right-8 z-50 max-w-sm w-full p-4 rounded-2xl bg-slate-900/95 border border-emerald-500/40 text-slate-100 shadow-2xl backdrop-blur-md transition-all animate-bounce">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
            <p className="text-xs sm:text-sm font-medium">{downloadToast.message}</p>
          </div>
        </div>
      )}

      {/* Persistent Clean Sticky Bottom Audio Player Bar */}
      <AudioPlayerBar
        currentSurah={currentSurah}
        currentQari={currentQari}
        onSelectQari={handleSelectQari}
        playbackState={playbackState}
        onTogglePlay={handleTogglePlay}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onToggleMute={handleToggleMute}
        onRateChange={handleRateChange}
        onToggleLoop={handleToggleLoop}
        onPrevious={handlePreviousSurah}
        onNext={handleNextSurah}
        onCancelPlayer={handleCancelQuranPlayer}
        onDownloadSurah={() => {
          if (currentSurah) handleDownloadSurah(currentSurah, currentQari);
        }}
        onOpenSurahModal={() => {
          if (currentSurah) setActiveReadingSurah(currentSurah);
        }}
        downloadedSurahIds={downloadedSurahIds || []}
        isDownloaded={currentSurah ? (downloadedSurahIds || []).includes(currentSurah.number) : false}
      />

      {/* Floating Bottom-Right Background Sound Controller (Default muted / volume 0) */}
      <BackgroundSoundController />

      {/* Surah Modal Reader with Full Arabic & Urdu/English Translations */}
      {activeReadingSurah && (
        <SurahModal
          surah={activeReadingSurah}
          onClose={() => setActiveReadingSurah(null)}
          onPlaySurah={(s, q) => handlePlaySurah(s, q)}
          currentQari={currentQari}
          onSelectQari={(q) => handleSelectQari(q)}
          fontSizeLevel={fontSizeLevel}
          onDownloadSurah={handleDownloadSurah}
          isDownloaded={(downloadedSurahIds || []).includes(activeReadingSurah.number)}
          isVoiceOverEnabled={isVoiceOverEnabled}
          onSpeakText={handleSpeakText}
        />
      )}

      {/* Global 5-Column Footer */}
      <Footer setCurrentPage={setCurrentPage} />

    </div>
  );
}

export default App;

/**
 * High-Reliability Islamic Audio & Speech Synthesis Engine
 * Provides authentic Arabic recitation, Urdu translation recitation, and English audio.
 * Prevents voice overlap and handles browser speech engine nuances.
 */

// Retain active utterance globally to prevent V8/Blink garbage collection bug during playback
let globalUtterances: SpeechSynthesisUtterance[] = [];
let cachedVoices: SpeechSynthesisVoice[] = [];

// Initialize voices eagerly and on voice changes
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadVoices = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
  loadVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

export const getVoicesList = (): SpeechSynthesisVoice[] => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  if (cachedVoices.length > 0) return cachedVoices;
  cachedVoices = window.speechSynthesis.getVoices();
  return cachedVoices;
};

export const getArabicVoice = (): SpeechSynthesisVoice | null => {
  const voices = getVoicesList();
  if (voices.length === 0) return null;

  // 1. Prefer Saudi Arabic (ar-SA)
  const saudiVoice = voices.find(v => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    return lang === 'ar-sa' || lang.startsWith('ar-sa');
  });
  if (saudiVoice) return saudiVoice;

  // 2. Prefer any Arabic voice (ar-EG, ar-AE, ar-KW, etc.)
  const anyArabic = voices.find(v => v.lang.toLowerCase().startsWith('ar'));
  if (anyArabic) return anyArabic;

  return null;
};

export const getUrduVoice = (): SpeechSynthesisVoice | null => {
  const voices = getVoicesList();
  if (voices.length === 0) return null;

  // Prefer Urdu (ur-PK, ur-IN, ur)
  const urduVoice = voices.find(v => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    return lang.startsWith('ur') || lang.startsWith('hi');
  });
  return urduVoice || null;
};

export const getEnglishVoice = (): SpeechSynthesisVoice | null => {
  const voices = getVoicesList();
  if (voices.length === 0) return null;

  // Prefer natural English voices
  const naturalEn = voices.find(v => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    return lang.startsWith('en') && (name.includes('natural') || name.includes('online') || name.includes('google'));
  });
  if (naturalEn) return naturalEn;

  return voices.find(v => v.lang.toLowerCase().startsWith('en')) || null;
};

/**
 * Stop any currently playing speech synthesis audio immediately
 */
export const stopArabicRecitation = () => {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      console.warn('Error cancelling speech synthesis:', e);
    }
    globalUtterances = [];
  }
};

/**
 * Recite Arabic text with authentic Arabic vocalization
 */
export const reciteArabicText = (
  arabicText: string,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: () => void
): boolean => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis not available in this environment');
    if (onError) onError();
    return false;
  }

  // Clean the Arabic text of verse numbers and bracket annotations
  const cleanArabic = arabicText
    .replace(/[0-9٠-٩]+[:\.\-]/g, '')
    .replace(/[\(\)\[\]\{\}«»"]/g, '')
    .trim();

  if (!cleanArabic) {
    if (onError) onError();
    return false;
  }

  // Cancel any prior speech
  stopArabicRecitation();

  // Resume synthesis if browser put it in paused state
  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch (e) {
    console.warn('Failed to resume speechSynthesis:', e);
  }

  const utterance = new SpeechSynthesisUtterance(cleanArabic);
  utterance.lang = 'ar-SA';
  utterance.rate = 0.85; // Dignified, calm recitation tempo
  utterance.pitch = 1.0;

  const arabicVoice = getArabicVoice();
  if (arabicVoice) {
    utterance.voice = arabicVoice;
  }

  utterance.onstart = () => {
    if (onStart) onStart();
  };

  utterance.onend = () => {
    globalUtterances = globalUtterances.filter(u => u !== utterance);
    if (onEnd) onEnd();
  };

  utterance.onerror = (e) => {
    console.warn('Arabic Speech synthesis error/interruption:', e);
    globalUtterances = globalUtterances.filter(u => u !== utterance);
    if (onError) onError();
  };

  globalUtterances.push(utterance);

  // Small delay to ensure browser engine finishes previous cancellation
  setTimeout(() => {
    try {
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('Speech synthesis speak call failed:', e);
      if (onError) onError();
    }
  }, 50);

  return true;
};

/**
 * Recite Urdu translation text
 */
export const reciteUrduText = (
  urduText: string,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: () => void
): boolean => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onError) onError();
    return false;
  }

  const cleanUrdu = urduText.trim();
  if (!cleanUrdu) {
    if (onError) onError();
    return false;
  }

  stopArabicRecitation();

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch (e) {
    console.warn(e);
  }

  const utterance = new SpeechSynthesisUtterance(cleanUrdu);
  utterance.lang = 'ur-PK';
  utterance.rate = 0.9;
  utterance.pitch = 1.0;

  const urduVoice = getUrduVoice();
  if (urduVoice) {
    utterance.voice = urduVoice;
  }

  utterance.onstart = () => {
    if (onStart) onStart();
  };

  utterance.onend = () => {
    globalUtterances = globalUtterances.filter(u => u !== utterance);
    if (onEnd) onEnd();
  };

  utterance.onerror = (e) => {
    globalUtterances = globalUtterances.filter(u => u !== utterance);
    if (onError) onError();
  };

  globalUtterances.push(utterance);

  setTimeout(() => {
    try {
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      if (onError) onError();
    }
  }, 50);

  return true;
};

/**
 * Recite English translation text
 */
export const reciteEnglishText = (
  englishText: string,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: () => void
): boolean => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onError) onError();
    return false;
  }

  const cleanText = englishText.trim();
  if (!cleanText) {
    if (onError) onError();
    return false;
  }

  stopArabicRecitation();

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch (e) {
    console.warn(e);
  }

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'en-US';
  utterance.rate = 0.95;
  utterance.pitch = 1.0;

  const enVoice = getEnglishVoice();
  if (enVoice) {
    utterance.voice = enVoice;
  }

  utterance.onstart = () => {
    if (onStart) onStart();
  };

  utterance.onend = () => {
    globalUtterances = globalUtterances.filter(u => u !== utterance);
    if (onEnd) onEnd();
  };

  utterance.onerror = () => {
    globalUtterances = globalUtterances.filter(u => u !== utterance);
    if (onError) onError();
  };

  globalUtterances.push(utterance);

  setTimeout(() => {
    try {
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      if (onError) onError();
    }
  }, 50);

  return true;
};

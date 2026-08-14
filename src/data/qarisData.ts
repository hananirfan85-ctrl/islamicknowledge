import { Qari } from '../types';

export const REPUTABLE_QARIS: Qari[] = [
  {
    id: 'alafasy',
    name: 'Mishary Rashid Alafasy',
    arabicName: 'مشاري بن راشد العفاسي',
    country: 'Kuwait',
    serverCode: 'ar.alafasy',
    description: 'Renowned for his melodic, crystal-clear recitation in Hafs an Asim style.',
    bitrate: '128 kbps HD',
  },
  {
    id: 'abdulbasit',
    name: 'Abdul Basit Abdul Samad',
    arabicName: 'عبد الباسط عبد الصمد',
    country: 'Egypt',
    serverCode: 'ar.abdulbasitmurattal',
    description: 'Legendary Egyptian Qari revered globally for his unmatched breath control and maqam mastery.',
    bitrate: '192 kbps Studio',
  },
  {
    id: 'ghamidi',
    name: 'Saad Al-Ghamdi',
    arabicName: 'سعد الغامدي',
    country: 'Saudi Arabia',
    serverCode: 'ar.alghamidi',
    description: 'Emotionally resonant and soothing recitation, beloved across the Muslim world.',
    bitrate: '128 kbps',
  },
  {
    id: 'muaiqly',
    name: 'Maher Al-Muaiqly',
    arabicName: 'ماهر المعيقلي',
    country: 'Saudi Arabia (Imam of Masjid al-Haram)',
    serverCode: 'ar.mahermuaiqly',
    description: 'Heart-touching and deeply spiritual recitation from the Grand Mosque of Makkah.',
    bitrate: '128 kbps',
  },
  {
    id: 'husary',
    name: 'Mahmoud Khalil Al-Husary',
    arabicName: 'محمود خليل الحصري',
    country: 'Egypt',
    serverCode: 'ar.husary',
    description: 'The standard of authentic Tajweed precision and pristine phonetics.',
    bitrate: '128 kbps',
  },
  {
    id: 'shatri',
    name: 'Abu Bakr Al-Shatri',
    arabicName: 'أبو بكر الشاطري',
    country: 'Saudi Arabia',
    serverCode: 'ar.shaatree',
    description: 'Calm, meditative, and distinct modern recitation favored for focused reflection.',
    bitrate: '128 kbps',
  },
  {
    id: 'shuraim',
    name: 'Saud Al-Shuraim',
    arabicName: 'سعود الشريم',
    country: 'Saudi Arabia (Former Imam of Masjid al-Haram)',
    serverCode: 'ar.saoodshuraym',
    description: 'Dynamic, powerful, and rhythmic Taraweeh recitation beloved worldwide.',
    bitrate: '128 kbps',
  },
];

export function getSurahAudioCandidateUrls(qariIdOrCode: string | number, surahNumInput: number | string): string[] {
  let surahNum = 1;
  let qariId = 'alafasy';

  if (typeof qariIdOrCode === 'number') {
    surahNum = qariIdOrCode;
    qariId = String(surahNumInput);
  } else {
    qariId = String(qariIdOrCode);
    surahNum = Number(surahNumInput) || 1;
  }

  const matched = REPUTABLE_QARIS.find(q => q.id === qariId || q.serverCode === qariId);
  const qId = matched ? matched.id : qariId;
  const qServer = matched ? matched.serverCode : 'ar.alafasy';
  const padded = String(surahNum).padStart(3, '0');

  const mirrors: Record<string, string[]> = {
    alafasy: [
      `https://server8.mp3quran.net/afs/${padded}.mp3`,
      `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/${padded}.mp3`,
      `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surahNum}.mp3`,
      `https://everyayah.com/data/Alafasy_128kbps/${padded}001.mp3`,
    ],
    abdulbasit: [
      `https://server7.mp3quran.net/basit/${padded}.mp3`,
      `https://download.quranicaudio.com/quran/abdulbaset_mujawwad/${padded}.mp3`,
      `https://cdn.islamic.network/quran/audio-surah/128/ar.abdulbasitmurattal/${surahNum}.mp3`,
    ],
    ghamidi: [
      `https://server7.mp3quran.net/s_gmd/${padded}.mp3`,
      `https://download.quranicaudio.com/quran/sa3d_al-ghaamidi/complete/${padded}.mp3`,
      `https://cdn.islamic.network/quran/audio-surah/128/ar.alghamidi/${surahNum}.mp3`,
    ],
    muaiqly: [
      `https://server12.mp3quran.net/maher/${padded}.mp3`,
      `https://download.quranicaudio.com/quran/maher_256/${padded}.mp3`,
      `https://cdn.islamic.network/quran/audio-surah/128/ar.mahermuaiqly/${surahNum}.mp3`,
    ],
    husary: [
      `https://server13.mp3quran.net/husr/${padded}.mp3`,
      `https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree_duri/${padded}.mp3`,
      `https://cdn.islamic.network/quran/audio-surah/128/ar.husary/${surahNum}.mp3`,
    ],
    shatri: [
      `https://server11.mp3quran.net/shatri/${padded}.mp3`,
      `https://download.quranicaudio.com/quran/abu_bakr_ash-shaatree/${padded}.mp3`,
      `https://cdn.islamic.network/quran/audio-surah/128/ar.shaatree/${surahNum}.mp3`,
    ],
    shuraim: [
      `https://server7.mp3quran.net/shur/${padded}.mp3`,
      `https://download.quranicaudio.com/quran/sa3ood_ash-shuraym/${padded}.mp3`,
      `https://cdn.islamic.network/quran/audio-surah/128/ar.saoodshuraym/${surahNum}.mp3`,
    ],
  };

  const list = mirrors[qId] || [
    `https://server8.mp3quran.net/afs/${padded}.mp3`,
    `https://cdn.islamic.network/quran/audio-surah/128/${qServer}/${surahNum}.mp3`,
  ];

  return list;
}

export function getSurahAudioUrl(arg1: number | string, arg2: number | string): string {
  const urls = getSurahAudioCandidateUrls(arg1, arg2);
  return urls[0] || `https://server8.mp3quran.net/afs/${String(arg2).padStart(3, '0')}.mp3`;
}

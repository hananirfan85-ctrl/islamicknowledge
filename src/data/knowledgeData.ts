export interface Pillar {
  number: number;
  arabicName: string;
  name: string;
  transliteration: string;
  meaning: string;
  description: string;
  evidence: string;
  dailyApplication: string;
}

export const FIVE_PILLARS: Pillar[] = [
  {
    number: 1,
    arabicName: 'الشَّهَادَة',
    name: 'Shahadah',
    transliteration: 'Ash-Shahadah',
    meaning: 'Declaration of Faith',
    description: 'Testifying that there is no god worthy of worship except Allah and that Muhammad (peace be upon him) is His Messenger.',
    evidence: 'Quran 3:18 — "Allah witnesses that there is no deity except Him, and [so do] the angels and those of knowledge."',
    dailyApplication: 'Consciously renewing the intention and living in alignment with Tawheed throughout daily choices.'
  },
  {
    number: 2,
    arabicName: 'الصَّلَاة',
    name: 'Salah',
    transliteration: 'As-Salah',
    meaning: 'Five Daily Prayers',
    description: 'Establishing the five obligatory prayers (Fajr, Dhuhr, Asr, Maghrib, Isha) maintaining continuous spiritual communion with Allah.',
    evidence: 'Quran 29:45 — "Indeed, prayer prohibits immorality and wrongdoing, and the remembrance of Allah is greater."',
    dailyApplication: 'Punctuality in congregational prayer with presence of heart (Khushoo) and purification of intention.'
  },
  {
    number: 3,
    arabicName: 'الزَّكَاة',
    name: 'Zakat',
    transliteration: 'Az-Zakat',
    meaning: 'Obligatory Purifying Alms',
    description: 'Giving 2.5% of annual qualifying surplus wealth to cleanse one’s property and uplift the vulnerable and needy in society.',
    evidence: 'Quran 9:60 — Categories of Zakat recipients for social justice and compassion.',
    dailyApplication: 'Regularly auditing financial wealth, avoiding interest (Riba), and cultivating generous philanthropic empathy.'
  },
  {
    number: 4,
    arabicName: 'الصَّوْم',
    name: 'Sawm',
    transliteration: 'As-Sawm',
    meaning: 'Fasting in Ramadan',
    description: 'Abstaining from food, drink, and intimacy from dawn to sunset during Ramadan to achieve self-discipline and Taqwa (God-consciousness).',
    evidence: 'Quran 2:183 — "O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous."',
    dailyApplication: 'Cultivating patience, guarding tongue and eyes from evil, and empathizing with the impoverished.'
  },
  {
    number: 5,
    arabicName: 'الحَجّ',
    name: 'Hajj',
    transliteration: 'Al-Hajj',
    meaning: 'Pilgrimage to Makkah',
    description: 'The sacred once-in-a-lifetime pilgrimage to the Holy Ka\'bah in Makkah for those who are physically and financially able.',
    evidence: 'Quran 3:97 — "And [due] to Allah from the people is a pilgrimage to the House - for whoever is able to find thereto a way."',
    dailyApplication: 'Embodying universal equality before Allah, shedding worldly status, and striving for spiritual rebirth.'
  }
];

export const DAILY_REFLECTIONS = [
  {
    day: 'Friday (Jumu\'ah)',
    hijriDate: 'Sayyid al-Ayyam',
    verseArabic: 'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا',
    verseRef: 'Surah Al-Ahzab (33:56)',
    verseTranslation: 'Indeed, Allah confers blessing upon the Prophet, and His angels [ask Him to do so]. O you who have believed, ask [Allah to confer] blessing upon him and ask [Allah to grant him] peace.',
    hadithText: 'The Prophet (pbuh) said: "The best of your days is Friday. On it Adam was created and on it he died... So increase your supplications for blessings upon me on it, for your blessings are presented to me."',
    hadithRef: 'Sunan Abi Dawood (1047), Sunan an-Nasa\'i (1374)',
    practicalAction: 'Send at least 100 Salawat upon the Prophet (pbuh), recite Surah Al-Kahf, and make dua during the final hour before Maghrib.'
  },
  {
    day: 'Daily Reflection',
    hijriDate: 'Nur al-Qalb',
    verseArabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    verseRef: 'Surah Ar-Ra\'d (13:28)',
    verseTranslation: 'Unquestionably, by the remembrance of Allah hearts are assured.',
    hadithText: 'The Prophet (pbuh) said: "The example of the one who remembers his Lord and the one who does not remember his Lord is like that of the living and the dead."',
    hadithRef: 'Sahih al-Bukhari (6407), Sahih Muslim (779)',
    practicalAction: 'Take 5 mindful minutes away from screens to engage in reflective Dhikr (SubhanAllah, Alhamdulillah, Allahu Akbar).'
  }
];

export const TILAWAT_ETIQUETTES = [
  {
    title: 'Physical & Ritual Purity (Taharah & Wudu)',
    description: 'Ensure ritual cleanliness of body, clothes, and place of recitation. It is Sunnah to perform Wudu and use Miswak/brush before reciting.'
  },
  {
    title: 'Isti\'adhah & Basmalah',
    description: 'Begin by seeking refuge from Satan with "A\'oodhu billahi minash-shaytanir-rajeem" (Quran 16:98) followed by Bismillah.'
  },
  {
    title: 'Measured Recitation with Tajweed (Tarteel)',
    description: 'Recite slowly and distinctly with proper articulation points (Makharij) and rhythm, reflecting deeply upon meanings.'
  },
  {
    title: 'Tadabbur (Contemplation & Humility)',
    description: 'Engage the heart with the verses of mercy by asking Allah for His bounty, and pause at verses of warning to seek refuge.'
  },
  {
    title: 'Prostration of Recitation (Sajdah at-Tilawah)',
    description: 'Perform Sujood when reciting or hearing any of the 14/15 specific Sajdah verses in the Quran.'
  }
];

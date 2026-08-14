import { AyatNoorItem } from '../types';

export interface FazailArticle {
  id: string;
  category: 'Quran Fazail' | 'Salah Fazail' | 'Sunnah Fazail' | 'Islamic Knowledge Fazail' | 'Good Deeds Fazail';
  title: string;
  arabicTitle: string;
  summary: string;
  hadithText: string;
  hadithArabic?: string;
  hadithReference: string;
  hadithGrade: string;
  benefitsList: string[];
  keyActions: string[];
}

export const FAZAIL_ARTICLES: FazailArticle[] = [
  // 1. QURAN FAZAIL
  {
    id: 'virtues-of-quran-recitation',
    category: 'Quran Fazail',
    title: 'Virtues & Rewards of Quran Recitation (Fazail-e-Quran)',
    arabicTitle: 'فَضَائِلُ تِلَاوَةِ القُرْآنِ الكَرِيمِ',
    summary: 'The Holy Quran is the uncreated speech of Allah, a healing for the hearts, and an illuminated light for both worldly life and the grave.',
    hadithText: 'The Prophet (peace be upon him) said: "The best among you are those who learn the Quran and teach it." In another narration: "Whoever recites a single letter from the Book of Allah will receive one good deed, and that good deed is multiplied tenfold."',
    hadithArabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ ۞ مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ، وَالحَسَنَةُ بِعَشْرِ أَمْثَالِهَا',
    hadithReference: 'Sahih al-Bukhari (5027), Jami` at-Tirmidhi (2910)',
    hadithGrade: 'Muttafaq Alayh',
    benefitsList: [
      'Every single letter recited yields 10 rewards in the Divine balance.',
      'The Quran will come as an intercessor (Shafee\') on the Day of Judgment for its companions.',
      'Reciters who struggle with pronunciation receive a double reward for their sincere effort.',
      'The reciter ascends ranks in Jannah up to the last verse they used to recite in this life.'
    ],
    keyActions: [
      'Maintain a daily Quran recitation habit (Tilawat) of at least 1-2 Ruku/pages.',
      'Reflect deeply upon meanings (Tadabbur) with Urdu/English translations.',
      'Listen attentively to authentic Qari recitations.'
    ]
  },
  {
    id: 'rewards-of-hifz-memorization',
    category: 'Quran Fazail',
    title: 'Benefits of Memorizing the Quran (Hifz al-Quran)',
    arabicTitle: 'فَضْلُ حِفْظِ القُرْآنِ وَحَمَلَتِهِ',
    summary: 'Preserving the Quran in the chest grants divine honor in this life and the highest crown of dignity in the Hereafter.',
    hadithText: 'The Prophet (pbuh) said: "Whoever reads the Quran, memorizes it, and acts upon it, on the Day of Resurrection his parents will be crowned with a crown whose light is brighter than the light of the sun."',
    hadithReference: 'Sunan Abi Dawood (1453), Mustadrak al-Hakim (1/568)',
    hadithGrade: 'Hasan',
    benefitsList: [
      'Parents of the Hafiz are honored with celestial crowns of radiant light.',
      'The Hafiz carries the highest social and spiritual dignity in the Muslim Ummah.',
      'The memorized Quran protects the heart from spiritual apathy and dark temptations.'
    ],
    keyActions: [
      'Encourage children and oneself to memorize short Surahs and Ayahs consistently.',
      'Revise previously memorized verses during daily Sunnah and Tahajjud prayers.'
    ]
  },

  // 2. SALAH FAZAIL
  {
    id: 'virtues-of-salah-prayer',
    category: 'Salah Fazail',
    title: 'Virtues & Immense Rewards of Salah (Fazail-e-Namaz)',
    arabicTitle: 'فَضَائِلُ إِقَامَةِ الصَّلَاةِ وَالمُحَافَظَةِ عَلَيْهَا',
    summary: 'Salah is the second pillar of Islam, the spiritual ascension (Mi\'raj) of the believer, and the ultimate criterion of faith and divine remembrance.',
    hadithText: 'The Prophet (pbuh) said: "The five daily prayers and Friday prayer to the next Friday prayer expiate whatever sins occurred between them, so long as major sins are avoided." He also said: "The coolness of my eyes has been made in prayer."',
    hadithArabic: 'الصَّلَوَاتُ الخَمْسُ، وَالجُمُعَةُ إِلَى الجُمُعَةِ، كَفَّارَاتٌ لِمَا بَيْنَهُنَّ مَا لَمْ تُغْشَ الكَبَائِرُ',
    hadithReference: 'Sahih Muslim (233), Sunan an-Nasa\'i (3940)',
    hadithGrade: 'Sahih',
    benefitsList: [
      'Continuous purification of minor sins five times throughout the day, like bathing in a flowing river.',
      'Guards against vulgarity, immorality, and spiritual anxiety (Quran 29:45).',
      'The very first matter about which the servant will be questioned on the Day of Reckoning.',
      'Direct spiritual communion and intimacy with the Creator.'
    ],
    keyActions: [
      'Offer all five obligatory prayers punctually in their designated time windows.',
      'Strive for Khushoo (presence of heart, focus, and stillness) during recitation and Sujood.',
      'Men should endeavor to pray in congregation (Jama\'ah) at the mosque whenever possible.'
    ]
  },
  {
    id: 'tahajjud-night-prayer-virtues',
    category: 'Salah Fazail',
    title: 'Virtues of Tahajjud (The Night Vigil Prayer)',
    arabicTitle: 'فَضْلُ قِيَامِ اللَّيْلِ وَصَلَاةِ التَّهَجُّدِ',
    summary: 'Tahajjud is the practice of the righteous, an honor of the believer, and the hour when divine mercy descends to answer every heartfelt prayer.',
    hadithText: 'The Prophet (pbuh) said: "Hold fast to the night prayer, for it was the custom of the righteous before you, a means of drawing close to your Lord, an expiation for evil deeds, and a shield against sin."',
    hadithReference: 'Jami` at-Tirmidhi (3549), Mustadrak al-Hakim (1/308)',
    hadithGrade: 'Hasan Sahih',
    benefitsList: [
      'Recited during the final third of the night when Allah asks: "Who is calling upon Me that I may answer him?"',
      'Illuminates the countenance with serene light and tranquility.',
      'Removes deep emotional distress, despair, and unlocks breakthroughs in life.'
    ],
    keyActions: [
      'Sleep with Wudu and set an alarm 15-20 minutes before Fajr adhan.',
      'Pray 2 to 8 units with calm reflection, pouring out heartfelt supplications in Sujood.'
    ]
  },

  // 3. SUNNAH FAZAIL
  {
    id: 'virtues-of-sunnah-revival',
    category: 'Sunnah Fazail',
    title: 'Importance & Virtues of Following the Sunnah (Fazail-e-Sunnat)',
    arabicTitle: 'فَضْلُ اتِّبَاعِ السُّنَّةِ النَّبَوِيَّةِ الشَّرِيفَةِ',
    summary: 'The Sunnah of Prophet Muhammad (pbuh) is the practical embodiment of the Quran and the only guaranteed path to divine love and salvation.',
    hadithText: 'Allah says in the Quran: "Say, [O Muhammad], If you love Allah, then follow me, [so] Allah will love you and forgive you your sins." (3:31) The Prophet (pbuh) said: "Whoever revives my Sunnah when my Ummah is corrupted shall have the reward of a martyr."',
    hadithArabic: 'قُلْ إِن كُنتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ',
    hadithReference: 'Surah Ali \'Imran (3:31), Sunan at-Tirmidhi (2678), Tabarani',
    hadithGrade: 'Sahih / Hasan',
    benefitsList: [
      'Guarantees Allah\'s personal love and complete forgiveness of sins.',
      'Protects from religious innovations (Bid\'ah) and intellectual deviations.',
      'Transforms every routine worldly action (eating, sleeping, hygiene, smiling) into continuous rewarded worship.',
      'Companionship with the Messenger of Allah (pbuh) in the highest gardens of Firdaws.'
    ],
    keyActions: [
      'Adopt daily Sunnahs: eating with the right hand, saying Bismillah, smiling, maintaining cleanliness.',
      'Regularly study the Shamail (character) and Seerah of the Holy Prophet (pbuh).'
    ]
  },

  // 4. ISLAMIC KNOWLEDGE FAZAIL
  {
    id: 'importance-of-islamic-knowledge',
    category: 'Islamic Knowledge Fazail',
    title: 'Importance & Virtues of Seeking Islamic Knowledge (Fazail-e-Ilm)',
    arabicTitle: 'فَضِيلَةُ طَلَبِ العِلْمِ الشَّرْعِيِّ وَنَشْرِهِ',
    summary: 'Seeking sacred Islamic knowledge is an obligatory duty that elevates human consciousness, refines morality, and lights the path to Jannah.',
    hadithText: 'The Prophet (pbuh) said: "Whoever travels a path in search of knowledge, Allah will make easy for him a path to Paradise. And the angels lower their wings in pleased satisfaction for the seeker of knowledge."',
    hadithArabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الجَنَّةِ',
    hadithReference: 'Sahih Muslim (2699), Sunan Abi Dawood (3641), Jami` at-Tirmidhi (2682)',
    hadithGrade: 'Sahih',
    benefitsList: [
      'Allah paves a smooth highway directly to Jannah for the sincere student of knowledge.',
      'All creation, even the fish in the deep ocean and birds in the sky, pray for the forgiveness of the teacher of good.',
      'Scholars and seekers of knowledge are the spiritual heirs of the Prophets (Waratbatul-Anbiya).',
      'Knowledge is Sadaqah Jariyah (continuous charity) that benefits the soul after death.'
    ],
    keyActions: [
      'Dedicate daily time to learn authentic Quranic interpretations, Hadith, and Fiqh of worship.',
      'Share authentic Islamic resources with family, youth, and the global community.'
    ]
  }
];

export const AYAAT_NOOR_FAZAIL: AyatNoorItem[] = [
  {
    id: 'ayat-al-noor',
    title: 'Ayat-un-Noor (The Verse of Divine Light)',
    arabicTitle: 'آيَةُ النُّورِ',
    surahReference: 'Surah An-Nur',
    surahNumber: 24,
    ayahRange: 'Ayah 35',
    category: 'Light & Guidance',
    arabicText: '۞ اللَّهُ نُورُ السَّمَاوَاتِ وَالأَرْضِ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ الْمِصْبَاحُ فِي زُجَاجَةٍ الزُّجَاجَةُ كَأَنَّهَا كَوْكَبٌ دُرِّيٌّ يُوقَدُ مِنْ شَجَرَةٍ مُبَارَكَةٍ زَيْتُونَةٍ لا شَرْقِيَّةٍ وَلا غَرْبِيَّةٍ يَكَادُ زَيْتُهَا يُضِيءُ وَلَوْ لَمْ تَمْسَسْهُ نَارٌ نُورٌ عَلَى نُورٍ يَهْدِي اللَّهُ لِنُورِهِ مَنْ يَشَاءُ وَيَضْرِبُ اللَّهُ الأَمْثَالَ لِلنَّاسِ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ',
    transliteration: 'Allahu noorus-samawati wal-ard; mathalu noorihee kamishkatin feeha misbah; al-misbahu fee zujajah; az-zujajatu ka\'annaha kawkabun durriyyuy-yooqadu min shajaratim-mubarakatin zaytoonatil-la sharqiyyatin wa la gharbiyyah; yakadu zaytuha yudee\'u wa law lam tamsas-hu nar; noorun \'ala noor; yahdillahu li-noorihee may-yasha\'; wa yadribullahul-amthala lin-nas; wallahu bikulli shay\'in \'Aleem.',
    englishTranslation: 'Allah is the Light of the heavens and the earth. The example of His light is like a niche within which is a lamp, the lamp is within glass, the glass as if it were a pearly white star lit from a blessed olive tree, neither of the east nor of the west, whose oil would almost glow even if untouched by fire. Light upon light. Allah guides to His light whom He wills. And Allah presents examples for the people, and Allah is Knowing of all things.',
    urduTranslation: 'اللہ آسمانوں اور زمین کا نور ہے۔ اس کے نور کی مثال ایسی ہے جیسے ایک طاق میں چراغ ہو، چراغ شیشے کی قندیل میں ہے، قندیل گویا چمکتا ہوا موتی جیسا ستارہ ہے، وہ زیتون کے مبارک درخت کے تیل سے جلایا جاتا ہے جو نہ مشرقی ہے نہ مغربی، اس کا تیل آپ ہی آپ بھڑکا پڑتا ہے چاہے آگ اسے نہ بھی چھوئے، نور پر نور ہے، اللہ اپنے نور کی طرف جس کو چاہتا ہے رہنمائی فرماتا ہے، اور اللہ لوگوں کے سمجھانے کے لیے مثالیں بیان فرماتا ہے، اور اللہ ہر چیز سے خوب باخبر ہے۔',
    fazailVirtues: [
      'Illuminates the heart, mind, and soul with spiritual clarity (Baseerah).',
      'Protects against spiritual confusion, doubt, and inner darkness.',
      'Imparts tranquillity and deep divine love in times of distress.',
      'Frequently recited by the pious predecessors for spiritual opening and memorization strength.'
    ],
    hadithReference: 'Tafsir Ibn Kathir; Musnad Ahmad — "The heart of the believer is illuminated like a radiant lamp when filled with the remembrance of Allah."',
    hadithGrade: 'Sahih',
    recommendedTimes: 'Recited after Fajr and Isha, or during night tahajjud for spiritual illumination.'
  },
  {
    id: 'ayat-al-kursi',
    title: 'Ayat-ul-Kursi (The Throne Verse)',
    arabicTitle: 'آيَةُ الكُرْسِيّ',
    surahReference: 'Surah Al-Baqarah',
    surahNumber: 2,
    ayahRange: 'Ayah 255',
    category: 'Protection & Ruqyah',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    transliteration: 'Allahu laaa ilaaha illaa Huwal-Hayyul-Qayyoom; laa ta\'khuzuhuu sinatunw-wa laa nawm; lahu maa fis-samaawaati wa maa fil-ard; man zal-lazee yashfa\'u \'indahooo illaa bi-iznih; ya\'lamu maa bayna aydeehim wa maa khalfahum; wa laa yuheetoona bi-shay\'im-min \'ilmiheee illaa bimaa shaaa\'; wasi\'a Kursiyyuhus-samaawaati wal-arda wa laa ya\'ooduhoo hifzuhumaa; wa Huwal-\'Aliyyul-\'Azeem.',
    englishTranslation: 'Allah! There is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.',
    urduTranslation: 'اللہ وہ ہے جس کے سوا کوئی معبود نہیں، وہ زندہ جاوید اور سب کا تھامنے والا ہے۔ نہ اسے اونگھ آتی ہے نہ نیند۔ جو کچھ آسمانوں میں ہے اور جو کچھ زمین میں ہے سب اسی کا ہے۔ کون ہے جو اس کے حضور اس کی اجازت کے بغیر سفارش کر سکے؟ وہ جانتا ہے جو کچھ بندوں کے سامنے ہے اور جو کچھ ان کے پیچھے ہے، اور وہ اس کے علم میں سے کسی چیز کا احاطہ نہیں کر سکتے مگر جتنا وہ چاہے۔ اس کی کرسی تمام آسمانوں اور زمین پر چھائی ہوئی ہے، اور ان دونوں کی حفاظت اس پر گراں نہیں گزرتی، اور وہ بہت بلند اور عظمت والا ہے۔',
    fazailVirtues: [
      'The greatest single verse in the entire Holy Quran (Sayyidatu Ayil-Quran).',
      'Whoever recites it after every prescribed prayer, nothing stands between him and entering Paradise except death.',
      'Whoever recites it before sleeping is safeguarded by an angel guardian sent by Allah, and Satan cannot approach until morning.',
      'Dispels evil eye, dark energies, fear, and protects home and belongings.'
    ],
    hadithReference: 'Sahih Bukhari (2311), Sahih Muslim (810), Sunan an-Nasa\'i (Al-Kubra 9928)',
    hadithGrade: 'Muttafaq Alayh',
    recommendedTimes: 'After every Fardh Salah, before sleeping, and during morning/evening protection adhkar.'
  },
  {
    id: 'last-two-ayahs-baqarah',
    title: 'Amanar-Rasul (Last Two Verses of Surah Al-Baqarah)',
    arabicTitle: 'خَوَاتِيمُ سُورَةِ البَقَرَة (آمَنَ الرَّسُولُ)',
    surahReference: 'Surah Al-Baqarah',
    surahNumber: 2,
    ayahRange: 'Ayah 285-286',
    category: 'Protection & Ruqyah',
    arabicText: 'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۞ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    transliteration: 'Aamanar-Rasoolu bimaaa unzila ilayhi mir-Rabbihee wal-mu\'minoon; kullun aamana billaahi wa malaaa\'ikatihee wa Kutubihee wa Rusulih; laa nufarriqu bayna ahadim-mir-Rusulih; wa qaaloo sami\'naa wa ata\'naa ghufraanaka Rabbanaa wa ilaykal-maseer. Laa yukallifullaahu nafsan illaa wus\'ahaa; lahaa maa kasabat wa \'alayhaa maktasabat; Rabbanaa laa tu\'aakhiznaaa in naseenaaa aw akhta\'naa; Rabbanaa wa laa tahmil \'alaynaaa isran kamaa hamaltahoo \'alallazeena min qablinaa; Rabbanaa wa laa tuhammilnaa maa laa taaqata lanaa bih; wa\'fu \'annaa waghfir lanaa warhamnaaa; Anta Mawlaanaa fansurnaa \'alal-qawmil-kaafireen.',
    englishTranslation: 'The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers... Allah does not charge a soul except [with that within] its capacity...',
    urduTranslation: 'رسول اس کتاب پر ایمان لائے جو ان کے رب کی طرف سے ان پر اتری ہے اور مومن بھی... اللہ کسی جان کو اس کی طاقت سے زیادہ تکلیف نہیں دیتا...',
    fazailVirtues: [
      'The Prophet (pbuh) said: "Whoever recites the last two verses of Surah Al-Baqarah at night, they will suffice him (protecting from every evil and harm)."',
      'Given to Prophet Muhammad (pbuh) directly from the treasures beneath the Throne of Allah during Al-Isra wal-Mi\'raj.',
      'Satan does not enter a house for three nights in which these verses are recited.'
    ],
    hadithReference: 'Sahih Bukhari (5009), Sahih Muslim (807), Sunan at-Tirmidhi (2882)',
    hadithGrade: 'Muttafaq Alayh',
    recommendedTimes: 'Every night before going to sleep.'
  },
  {
    id: 'surah-al-mulk-fazail',
    title: 'Surah Al-Mulk (The Shield from Grave Torment)',
    arabicTitle: 'فَضَائِلُ سُورَةِ المُلْكِ (المَانِعَةُ وَالمُنْجِيَة)',
    surahReference: 'Surah Al-Mulk',
    surahNumber: 67,
    ayahRange: 'Full Surah (30 Ayahs)',
    category: 'Protection & Ruqyah',
    arabicText: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ۞ الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ',
    transliteration: 'Tabaarakal-lazee biyadihil-mulku wa Huwa \'alaa kulli shay\'in Qadeer. Allazee khalaqal-mawta wal-hayaata liyabluwakum ayyukum ahsanu \'amalaa; wa Huwal-\'Azeezul-Ghafoor.',
    englishTranslation: 'Blessed is He in whose hand is dominion, and He is over all things competent - [He] who created death and life to test you [as to] which of you is best in deed...',
    urduTranslation: 'بڑی بابرکت ہے وہ ذات جس کے ہاتھ میں ساری بادشاہی ہے اور وہ ہر چیز پر قادر ہے۔ جس نے موت اور زندگی کو پیدا کیا تاکہ تمہیں آزمائے کہ تم میں سے کون عمل کے اعتبار سے زیادہ اچھا ہے...',
    fazailVirtues: [
      'Known as Al-Mani\'ah (The Preventer) and Al-Munjiyah (The Rescuer) as it shields from punishment in the grave.',
      'The Prophet (pbuh) said: "There is a Surah of thirty verses in the Quran which will intercede for its companion until he is forgiven: Tabarakalladhi Biyadihil Mulk."',
      'The Prophet (pbuh) never went to sleep until he recited Surah Al-Mulk and Surah As-Sajdah.'
    ],
    hadithReference: 'Jami` at-Tirmidhi (2891), Sunan Abu Dawood (1400), Musnad Ahmad (2/299)',
    hadithGrade: 'Hasan Sahih',
    recommendedTimes: 'Every single night after Isha before sleeping.'
  },
  {
    id: 'surah-al-waqiah-fazail',
    title: 'Surah Al-Waqi\'ah (The Surah of Sustenance & Barakah)',
    arabicTitle: 'فَضِيلَةُ سُورَةِ الوَاقِعَةِ (سُورَةُ الغِنَى)',
    surahReference: 'Surah Al-Waqi\'ah',
    surahNumber: 56,
    ayahRange: 'Full Surah (96 Ayahs)',
    category: 'Sustenance & Barakah',
    arabicText: 'إِذَا وَقَعَتِ الْوَاقِعَةُ ۞ لَيْسَ لِوَقْعَتِهَا كَاذِبَةٌ ۞ خَافِضَةٌ رَّافِعَةٌ',
    transliteration: 'Izaa waqa\'atil-waaqi\'ah. Laysa liwaq\'atihaa kaazibah. Khafidatur-raafi\'ah.',
    englishTranslation: 'When the Inevitable Event occurs, there is no denying its occurrence. It will bring down [some] and elevate [others].',
    urduTranslation: 'جب واقع ہونے والی (قیامت) واقع ہو جائے گی، اس کے واقع ہونے میں کوئی جھوٹ نہیں، وہ نیچا کرنے والی اور اونچا کرنے والی ہوگی۔',
    fazailVirtues: [
      'Ibn Mas\'ud (RA) narrated: The Prophet (pbuh) said: "Whoever recites Surah Al-Waqi\'ah every night will never be afflicted by poverty."',
      'Instills contentment, opens avenues of Halal sustenance (Rizq), and reminds of the eternal stations in Jannah.'
    ],
    hadithReference: 'Shu\'ab al-Iman by Al-Bayhaqi (2497), Tafsir Ibn Kathir',
    hadithGrade: 'Hasan',
    recommendedTimes: 'Every night after Maghrib or Isha prayer.'
  },
  {
    id: 'surah-yaseen-fazail',
    title: 'Surah Yaseen (The Heart of the Quran)',
    arabicTitle: 'فَضِيلَةُ سُورَةِ يس (قَلْبُ القُرْآنِ)',
    surahReference: 'Surah Yaseen',
    surahNumber: 36,
    ayahRange: 'Full Surah (83 Ayahs)',
    category: 'Light & Guidance',
    arabicText: 'يس ۞ وَالْقُرْآنِ الْحَكِيمِ ۞ إِنَّكَ لَمِنَ الْمُرْسَلِينَ ۞ عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ',
    transliteration: 'Yaa-Seeen. Wal-Qur\'aanil-Hakeem. Innaka laminal-mursaleen. \'Alaa Siraatim-Mustaqeem.',
    englishTranslation: 'Ya, Seen. By the wise Quran. Indeed you, [O Muhammad], are from among the messengers, On a straight path.',
    urduTranslation: 'یسٓ۔ حکمت والے قرآن کی قسم۔ بے شک آپ رسولوں میں سے ہیں۔ سیدھے راستے پر۔',
    fazailVirtues: [
      'The Prophet (pbuh) said: "Everything has a heart, and the heart of the Quran is Yaseen."',
      'Whoever recites Surah Yaseen in the morning or night for the sake of Allah, his sins are forgiven and his needs are fulfilled (Qada al-Hajat).'
    ],
    hadithReference: 'Jami` at-Tirmidhi (2887), Sunan ad-Darimi (3418)',
    hadithGrade: 'Hasan',
    recommendedTimes: 'Every morning after Fajr and during moments of grief or difficulty.'
  },
  {
    id: 'surah-al-kahf-fazail',
    title: 'Surah Al-Kahf (The Light of Jumu\'ah & Shield from Dajjal)',
    arabicTitle: 'فَضَائِلُ سُورَةِ الكَهْفِ يَوْمَ الجُمُعَةِ',
    surahReference: 'Surah Al-Kahf',
    surahNumber: 18,
    ayahRange: 'First 10 & Last 10 Ayahs / Full Surah',
    category: 'Protection & Ruqyah',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَل لَّهُ عِوَجًا',
    transliteration: 'Alhamdu lillaahil-lazeee anzala \'alaa \'abdihil-Kitaaba wa lam yaj\'al lahoo \'iwajaa.',
    englishTranslation: '[All] praise is [due] to Allah, who has sent down upon His Servant the Book and has not made therein any deviance.',
    urduTranslation: 'سب تعریفیں اللہ ہی کے لیے ہیں جس نے اپنے بندے پر کتاب نازل فرمائی اور اس میں کوئی کجی نہیں رکھی۔',
    fazailVirtues: [
      'The Prophet (pbuh) said: "Whoever recites Surah Al-Kahf on Friday, a light will shine for him between the two Fridays."',
      'Whoever memorizes the first ten verses of Surah Al-Kahf will be protected from the trial of the False Messiah (Dajjal).'
    ],
    hadithReference: 'Sahih Muslim (809), Sunan an-Nasa\'i (Al-Kubra 10790)',
    hadithGrade: 'Sahih',
    recommendedTimes: 'Every Friday (Jumu\'ah) between Thursday sunset and Friday sunset.'
  }
];

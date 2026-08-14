import React from 'react';

interface CalligraphyBoxProps {
  arabic: string;
  english: string;
  translation?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CalligraphyBox: React.FC<CalligraphyBoxProps> = ({
  arabic,
  english,
  translation,
  className = '',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: {
      card: 'px-4 py-2.5 rounded-2xl',
      arabic: 'text-xl sm:text-2xl',
      english: 'text-xs sm:text-sm -mt-0.5',
      translation: 'text-[11px] mt-1',
    },
    md: {
      card: 'px-6 py-4 rounded-3xl',
      arabic: 'text-2xl sm:text-4xl',
      english: 'text-sm sm:text-base -mt-1',
      translation: 'text-xs sm:text-sm mt-1.5',
    },
    lg: {
      card: 'px-8 py-6 rounded-3xl',
      arabic: 'text-3xl sm:text-5xl',
      english: 'text-base sm:text-lg -mt-1',
      translation: 'text-sm mt-2',
    },
  }[size];

  return (
    <div
      className={`inline-flex flex-col items-center justify-center bg-[#061214]/90 border border-emerald-500/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md text-center transition-all duration-300 hover:border-amber-400/50 ${sizeClasses.card} ${className}`}
    >
      {/* Arabic Calligraphy in Vibrant Gold */}
      <div
        className={`font-arabic font-bold text-amber-400 tracking-wide select-text leading-tight ${sizeClasses.arabic}`}
        dir="rtl"
        style={{
          textShadow: '0 2px 14px rgba(251, 191, 36, 0.35)',
        }}
      >
        {arabic}
      </div>

      {/* English Transliteration / Name in Styled Cyan/Teal */}
      <div
        className={`font-serif italic font-medium text-teal-300 tracking-wider select-text ${sizeClasses.english}`}
        style={{
          fontFamily: "'Cinzel', 'Playfair Display', Georgia, serif",
          textShadow: '0 1px 8px rgba(45, 212, 191, 0.3)',
        }}
      >
        {english}
      </div>

      {/* Optional meaning/translation */}
      {translation && (
        <div className={`text-slate-300 max-w-lg select-text font-sans ${sizeClasses.translation}`}>
          &quot;{translation}&quot;
        </div>
      )}
    </div>
  );
};

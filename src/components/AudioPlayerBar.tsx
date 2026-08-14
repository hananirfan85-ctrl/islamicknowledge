import React, { useState } from 'react';
import { 
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Download, 
  Repeat, CheckCircle2, User, ChevronUp, BookOpen, X 
} from 'lucide-react';
import { Surah, Qari, AudioPlaybackState } from '../types';
import { REPUTABLE_QARIS } from '../data/qarisData';

export interface AudioPlayerBarProps {
  currentSurah: Surah | null;
  currentQari: Qari;
  onSelectQari: (qari: Qari) => void;
  playbackState: AudioPlaybackState;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
  onRateChange: (rate: number) => void;
  onToggleLoop: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onDownloadSurah: () => void;
  onOpenSurahModal: () => void;
  onCancelPlayer?: () => void;
  downloadedSurahIds?: number[];
  isDownloaded?: boolean;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  currentSurah,
  currentQari,
  onSelectQari,
  playbackState,
  onTogglePlay,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onRateChange,
  onToggleLoop,
  onPrevious,
  onNext,
  onDownloadSurah,
  onOpenSurahModal,
  onCancelPlayer,
  downloadedSurahIds = [],
  isDownloaded: propIsDownloaded,
}) => {
  const [showQariDropdown, setShowQariDropdown] = useState(false);

  if (!currentSurah) {
    return null;
  }

  const isDownloaded = typeof propIsDownloaded === 'boolean' 
    ? propIsDownloaded 
    : (downloadedSurahIds || []).includes(currentSurah.number);

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = parseFloat(e.target.value);
    onSeek(targetTime);
  };

  return (
    <div 
      id="persistent-audio-player"
      className="fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 shadow-[0_-10px_30px_rgba(0,0,0,0.6)]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 pb-2 pt-1">
        <div className="bg-slate-900/95 backdrop-blur-2xl border border-emerald-500/30 rounded-2xl p-3 sm:p-4 text-white shadow-2xl">
          
          {/* Main Controls Row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            
            {/* Surah & Qari Info */}
            <div className="flex items-center gap-3 w-full md:w-1/3 min-w-0">
              <div 
                onClick={onOpenSurahModal}
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center font-bold text-amber-300 text-lg shadow-md border border-emerald-400/30 cursor-pointer hover:scale-105 transition shrink-0 group relative"
                title="Click to view full Surah text and translation"
              >
                <span>{currentSurah.number}</span>
                <span className="absolute -bottom-1 text-[9px] bg-slate-950/80 px-1 rounded text-slate-300">
                  {currentSurah.revelationType === 'Meccan' ? 'Makki' : 'Madani'}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h4 
                    onClick={onOpenSurahModal}
                    className="font-bold text-slate-100 text-sm sm:text-base truncate hover:text-emerald-400 cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Surah {currentSurah.nameEnglish}</span>
                    <span className="text-amber-400 text-xs font-normal">({currentSurah.englishTranslation})</span>
                  </h4>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                  <span className="font-arabic text-emerald-400 text-sm font-semibold">{currentSurah.nameArabic}</span>
                  <span>•</span>
                  <span>{currentSurah.numberOfAyahs} Verses</span>
                  <span>•</span>
                  <span className="text-amber-300/90 truncate">{currentQari.name}</span>
                </div>
              </div>

              {/* View Full Surah Button */}
              <button
                onClick={onOpenSurahModal}
                className="hidden lg:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/30 text-emerald-300 text-xs font-medium transition shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" /> Read
              </button>
            </div>

            {/* Central Controls & Scrubber */}
            <div className="flex flex-col items-center w-full md:w-5/12 gap-1.5">
              
              {/* Playback Action Buttons */}
              <div className="flex items-center gap-3 sm:gap-4">
                
                {/* Loop / Repeat Button */}
                <button
                  id="audio-player-repeat-btn"
                  onClick={onToggleLoop}
                  className={`p-1.5 rounded-full transition text-xs ${
                    playbackState.isLooping 
                      ? 'text-amber-400 bg-amber-950/50 border border-amber-500/40' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  title={playbackState.isLooping ? 'Repeat Current Surah: On' : 'Repeat: Off'}
                >
                  <Repeat className="w-4 h-4" />
                </button>

                {/* Prev Surah */}
                <button
                  id="audio-player-prev-btn"
                  onClick={onPrevious}
                  className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-slate-800 transition"
                  title="Previous Surah"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                {/* Primary Play / Pause Button */}
                <button
                  id="audio-player-toggle-btn"
                  onClick={onTogglePlay}
                  className="w-11 h-11 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 transition"
                  title={playbackState.isPlaying ? 'Pause Recitation' : 'Play Recitation'}
                >
                  {playbackState.isPlaying ? (
                    <Pause className="w-5 h-5 fill-slate-950" />
                  ) : (
                    <Play className="w-5 h-5 fill-slate-950 translate-x-0.5" />
                  )}
                </button>

                {/* Next Surah */}
                <button
                  id="audio-player-next-btn"
                  onClick={onNext}
                  className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-slate-800 transition"
                  title="Next Surah"
                >
                  <SkipForward className="w-5 h-5" />
                </button>

                {/* Speed Selector */}
                <button
                  id="audio-player-speed-btn"
                  onClick={() => {
                    const speeds = [0.75, 1.0, 1.25, 1.5];
                    const nextIdx = (speeds.indexOf(playbackState.playbackRate) + 1) % speeds.length;
                    onRateChange(speeds[nextIdx]);
                  }}
                  className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/30 transition"
                  title="Recitation Playback Speed"
                >
                  {playbackState.playbackRate}x
                </button>
              </div>

              {/* Progress Slider Bar */}
              <div className="w-full flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                <span className="w-10 text-right">{formatTime(playbackState.currentTime)}</span>
                <div className="relative flex-1 flex items-center">
                  <input
                    id="audio-player-time-slider"
                    type="range"
                    min="0"
                    max={playbackState.duration || 100}
                    value={playbackState.currentTime}
                    onChange={handleSliderChange}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400 hover:accent-emerald-300 focus:outline-none"
                  />
                </div>
                <span className="w-10">{formatTime(playbackState.duration)}</span>
              </div>
            </div>

            {/* Right Controls: Reciter Voice, Volume & Offline Download */}
            <div className="flex items-center justify-end gap-2.5 w-full md:w-1/3">
              
              {/* Reciter Voice Selector Button & Dropdown */}
              <div className="relative">
                <button
                  id="qari-selector-btn"
                  onClick={() => setShowQariDropdown(!showQariDropdown)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-emerald-500/30 text-xs text-slate-200 font-medium transition"
                  title="Switch Qari Voice"
                >
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span className="truncate max-w-[100px] sm:max-w-[120px]">{currentQari.name.split(' ')[0]} {currentQari.name.split(' ')[1] || ''}</span>
                  <ChevronUp className="w-3 h-3 text-slate-400" />
                </button>

                {showQariDropdown && (
                  <div className="absolute bottom-full right-0 mb-2 w-64 bg-slate-900/95 border border-emerald-500/40 rounded-2xl shadow-2xl backdrop-blur-xl p-2 z-50 max-h-72 overflow-y-auto">
                    <div className="px-2 py-1 text-[11px] font-semibold text-emerald-400 uppercase tracking-wider border-b border-slate-800 mb-1">
                      Choose Qari Recitation
                    </div>
                    {REPUTABLE_QARIS.map(qari => (
                      <button
                        key={qari.id}
                        onClick={() => {
                          onSelectQari(qari);
                          setShowQariDropdown(false);
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between transition ${
                          qari.id === currentQari.id 
                            ? 'bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-semibold' 
                            : 'hover:bg-slate-800 text-slate-300'
                        }`}
                      >
                        <div>
                          <div className="font-medium text-slate-100">{qari.name}</div>
                          <div className="text-[10px] text-slate-400 font-arabic">{qari.arabicName}</div>
                        </div>
                        {qari.id === currentQari.id && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Volume Slider */}
              <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
                <button
                  id="audio-player-mute-btn"
                  onClick={onToggleMute}
                  className="p-1 hover:text-slate-200 transition"
                  title={playbackState.isMuted ? 'Unmute' : 'Mute'}
                >
                  {playbackState.isMuted || playbackState.volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-red-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={playbackState.isMuted ? 0 : playbackState.volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  className="w-16 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
              </div>

              {/* Download for Offline Access Feature */}
              <button
                id="audio-player-download-btn"
                onClick={onDownloadSurah}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition shadow-sm ${
                  isDownloaded 
                    ? 'bg-emerald-950 border border-emerald-400 text-emerald-300' 
                    : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold'
                }`}
                title={isDownloaded ? 'Downloaded for offline reading & listening' : `Download Surah ${currentSurah.nameEnglish} MP3 for offline listening`}
              >
                {isDownloaded ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="hidden sm:inline">Offline Ready</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 text-slate-950" />
                    <span className="font-bold">Download</span>
                  </>
                )}
              </button>

              {/* Cancel / Close Player Button */}
              {onCancelPlayer && (
                <button
                  id="audio-player-cancel-btn"
                  onClick={onCancelPlayer}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800/80 hover:bg-red-950/80 border border-slate-700 hover:border-red-500/40 text-slate-400 hover:text-red-300 text-xs font-semibold transition"
                  title="Cancel & Close Audio Player"
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">Cancel</span>
                </button>
              )}

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Sparkles } from 'lucide-react';

interface BackgroundSoundControllerProps {
  onPauseOtherAudio?: () => void;
}

export const BackgroundSoundController: React.FC<BackgroundSoundControllerProps> = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState<number>(0); // By default volume is OFF / 0 as requested
  const [isMuted, setIsMuted] = useState(true);
  const [showVolumePopup, setShowVolumePopup] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Soothing Islamic ambient sound track (royalty free spiritual ambient nasheed drone)
  const soundTracks = [
    'https://cdn.pixabay.com/download/audio/2022/05/16/audio_c8965a3d76.mp3?filename=islamic-background-music-111818.mp3',
    'https://cdn.pixabay.com/download/audio/2022/03/15/audio_73e7f4c51e.mp3?filename=ramadan-background-music-10777.mp3',
  ];
  const [trackIndex] = useState(0);

  useEffect(() => {
    const audio = new Audio(soundTracks[trackIndex]);
    audio.loop = true;
    audio.volume = 0;
    audio.muted = true;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [trackIndex]);

  const handleTogglePlaySound = () => {
    if (!audioRef.current) return;

    if (isPlaying && !isMuted && volume > 0) {
      // Turn off
      setIsMuted(true);
      audioRef.current.muted = true;
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      // Turn on
      const newVol = volume === 0 ? 0.35 : volume;
      setVolume(newVol);
      setIsMuted(false);
      audioRef.current.muted = false;
      audioRef.current.volume = newVol;
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn('Audio play request:', err);
      });
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    if (!audioRef.current) return;

    if (newVol === 0) {
      setIsMuted(true);
      audioRef.current.muted = true;
      audioRef.current.volume = 0;
      setIsPlaying(false);
    } else {
      setIsMuted(false);
      audioRef.current.muted = false;
      audioRef.current.volume = newVol;
      if (!isPlaying) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  return (
    <div className="fixed bottom-24 right-5 z-40 flex flex-col items-end gap-2 select-none">
      
      {/* Volume Adjustment Popup */}
      {showVolumePopup && (
        <div className="p-3.5 rounded-2xl bg-slate-900/95 border border-emerald-500/40 shadow-2xl backdrop-blur-xl w-60 space-y-3 animate-in fade-in slide-in-from-bottom-2 text-white">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Music className="w-3.5 h-3.5 text-emerald-400" />
              <span>Background Sound</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
              {isMuted || volume === 0 ? 'Muted' : `${Math.round(volume * 100)}%`}
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Volume</span>
              <button
                onClick={() => handleVolumeChange(isMuted || volume === 0 ? 0.35 : 0)}
                className="text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                {isMuted || volume === 0 ? 'Unmute' : 'Mute'}
              </button>
            </div>
            <input
              id="bg-sound-volume-slider"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
            />
          </div>

          <p className="text-[10px] text-slate-400 leading-tight">
            Relaxing Islamic ambient sound playing softly in the background. Default is muted.
          </p>
        </div>
      )}

      {/* Floating Bottom-Right Sound Button */}
      <div className="flex items-center gap-2">
        <button
          id="bg-sound-floating-btn"
          onClick={() => {
            handleTogglePlaySound();
            setShowVolumePopup(true);
          }}
          onMouseEnter={() => setShowVolumePopup(true)}
          className={`p-3 rounded-full border shadow-xl backdrop-blur-xl transition-all duration-300 flex items-center justify-center group relative ${
            isPlaying && !isMuted && volume > 0
              ? 'bg-emerald-600 border-amber-400 text-amber-200 shadow-emerald-600/30 scale-105'
              : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
          }`}
          title={isPlaying && !isMuted && volume > 0 ? 'Background Sound: Playing (Click to mute)' : 'Background Sound: Off (Click to play)'}
        >
          {isPlaying && !isMuted && volume > 0 ? (
            <>
              <Volume2 className="w-5 h-5 animate-pulse text-amber-300" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping" />
            </>
          ) : (
            <VolumeX className="w-5 h-5 text-slate-400 group-hover:text-slate-200" />
          )}
        </button>
      </div>

    </div>
  );
};

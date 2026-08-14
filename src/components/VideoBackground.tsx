import React, { useState, useEffect, useRef } from 'react';
import { Video, Eye, VolumeX, Volume2, Sparkles, Moon } from 'lucide-react';

interface VideoBackgroundProps {
  opacity?: number;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({ opacity = 0.35 }) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [blurAmount, setBlurAmount] = useState<number>(0);
  const [overlayDarkness, setOverlayDarkness] = useState<number>(opacity);
  const [showControls, setShowControls] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Reliable, high quality ambient video of Quran pages & sacred calligraphy
  // Uses direct CDN mp4 / royalty-free high quality stream with canvas particle fallback
  const videoSource = 'https://assets.mixkit.co/videos/preview/mixkit-holy-quran-book-with-pages-turning-in-the-mosque-48588-large.mp4';
  const fallbackVideoSource = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

  useEffect(() => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.play().catch(() => {
          // Autoplay blocked without user interaction or video load
          setIsVideoPlaying(false);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isVideoPlaying]);

  // Ambient Islamic Geometric and Star particles canvas fallback/overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Particle {
      x: number;
      y: number;
      radius: number;
      speedY: number;
      speedX: number;
      opacity: number;
      pulse: number;
    }

    const particles: Particle[] = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.8,
      speedY: -(Math.random() * 0.4 + 0.1),
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * 0.02 + 0.01,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += Math.sin(Date.now() * p.pulse) * 0.005;

        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${Math.max(0.1, Math.min(0.8, p.opacity))})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(234, 179, 8, 0.6)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
      {/* Video Stream Element */}
      {!videoError ? (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          onError={() => setVideoError(true)}
          style={{
            filter: `blur(${blurAmount}px) brightness(${0.9 - overlayDarkness * 0.5}) saturate(1.15)`,
          }}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 opacity-60"
        >
          <source src={videoSource} type="video/mp4" />
          <source src={fallbackVideoSource} type="video/mp4" />
        </video>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/80 via-slate-950 to-black" />
      )}

      {/* Ambient Canvas with Gold Light Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      {/* Atmospheric Gradients */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/75 to-slate-950" 
        style={{ opacity: overlayDarkness + 0.35 }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(2,6,23,0.85)_100%)]" />

      {/* Subtle Islamic Geometric Watermark Overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Floating Compact Video Background Controller (Interactive) */}
      <div className="absolute top-20 right-4 z-20 pointer-events-auto flex items-center gap-2">
        <button
          id="toggle-video-controls-btn"
          onClick={() => setShowControls(!showControls)}
          className="px-2.5 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800/90 border border-emerald-500/30 text-emerald-400 text-xs font-medium backdrop-blur-md transition-all shadow-lg flex items-center gap-1.5"
          title="Background Atmosphere Controls"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="hidden sm:inline">Atmosphere</span>
        </button>

        {showControls && (
          <div className="bg-slate-900/95 border border-emerald-600/30 backdrop-blur-xl p-3 rounded-2xl shadow-2xl flex flex-col gap-2.5 text-xs text-slate-200 w-56 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-semibold text-emerald-400 flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5" /> Quran Background
              </span>
              <button
                onClick={() => setShowControls(false)}
                className="text-slate-400 hover:text-white text-xs px-1"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-300">Video Motion</span>
              <button
                onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition ${
                  isVideoPlaying ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {isVideoPlaying ? 'Playing' : 'Paused'}
              </button>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>Overlay Dimming</span>
                <span>{Math.round(overlayDarkness * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={overlayDarkness}
                onChange={(e) => setOverlayDarkness(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>Soft Blur</span>
                <span>{blurAmount}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                step="1"
                value={blurAmount}
                onChange={(e) => setBlurAmount(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

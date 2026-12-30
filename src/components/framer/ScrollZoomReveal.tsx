import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { assetUrl } from '../../utils/assetUrl';

interface ScrollZoomRevealProps {
  videoUrl?: string;
  posterImage?: string;
  leftText?: string;
  rightText?: string;
  buttonText?: string;
}

export const ScrollZoomReveal: React.FC<ScrollZoomRevealProps> = ({
  videoUrl = assetUrl('videos/showreel.mp4'),
  posterImage = assetUrl('images/editorial-drop.jpg'),
  leftText = '©2026',
  rightText = 'Showreel',
  buttonText = 'Play film',
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const width = useTransform(scrollYProgress, [0, 0.85], ['24vw', '100vw']);
  const height = useTransform(scrollYProgress, [0, 0.85], ['14vh', '100vh']);
  const rawRadius = useTransform(scrollYProgress, [0, 0.85], [64, 0]);
  const borderRadius = useSpring(rawRadius, { stiffness: 90, damping: 24, mass: 0.6 });

  const sideTextOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const sideTextShiftLeft = useTransform(scrollYProgress, [0, 0.45], ['0px', '-80px']);
  const sideTextShiftRight = useTransform(scrollYProgress, [0, 0.45], ['0px', '80px']);

  const overlayOpacity = useTransform(scrollYProgress, [0.45, 0.72], [0, 1]);
  const overlayY = useTransform(scrollYProgress, [0.45, 0.72], [36, 0]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="KOVA Campaign Showreel"
      className="relative h-[220vh] w-full"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-4">
        <div className="flex w-full items-center justify-center gap-4 sm:gap-8">
          <motion.div
            style={{ opacity: sideTextOpacity, x: sideTextShiftLeft, color: 'var(--ink)' }}
            className="font-display pointer-events-none hidden shrink-0 text-right text-3xl font-extrabold tracking-tight sm:block md:text-5xl lg:text-6xl"
          >
            {leftText}
          </motion.div>

          <motion.div
            style={{ width, height, borderRadius }}
            className="relative shrink-0 overflow-hidden bg-black shadow-2xl"
          >
            <video
              ref={videoRef}
              src={videoUrl}
              poster={posterImage}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25" />

            {/* Reveal Label & Video Controls */}
            <motion.div
              style={{ opacity: overlayOpacity, y: overlayY }}
              className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
            >
              <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
                Season 04 · Campaign Film
              </span>
              <h3 className="font-display mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Designed in motion.
              </h3>

              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-xs font-bold text-zinc-950 shadow-xl transition-transform hover:scale-105 active:scale-95 sm:text-sm"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                  {isPlaying ? 'Pause Film' : buttonText}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-md transition-transform hover:scale-105"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ opacity: sideTextOpacity, x: sideTextShiftRight, color: 'var(--ink)' }}
            className="font-display pointer-events-none hidden shrink-0 text-left text-3xl font-extrabold tracking-tight sm:block md:text-5xl lg:text-6xl"
          >
            {rightText}
          </motion.div>
        </div>

        <motion.div
          style={{ opacity: sideTextOpacity, color: 'var(--ink-muted)' }}
          className="font-mono-label pointer-events-none absolute bottom-8 text-[11px] uppercase tracking-[0.2em]"
        >
          Scroll to expand showreel ↓
        </motion.div>
      </div>
    </section>
  );
};

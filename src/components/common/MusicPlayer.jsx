import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

/**
 * The music lives at frontend/public/audio/ambient.mp3.
 * Drop any royalty-free loop there (or change `src` below) and it plays.
 * If the file is missing the player degrades to "no track yet" instead of
 * breaking the sidebar — nothing in the app depends on it working.
 */
const TRACK = {
  title: 'a quiet song',
  src: '/audio/ambient.mp3',
};

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const onLoaded = () => {
      setDuration(audio.duration || 0);
      setHasError(false);
      setIsLoading(false);
    };
    const onTime = () => setCurrentTime(audio.currentTime);
    const onError = () => {
      setHasError(true);
      setIsPlaying(false);
      setIsLoading(false);
    };
    const onWaiting = () => setIsLoading(true);
    const onPlaying = () => setIsLoading(false);

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('error', onError);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('playing', onPlaying);

    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('playing', onPlaying);
    };
  }, []);

  const togglePlay = async () => {
    setHasInteracted(true);
    const audio = audioRef.current;
    if (!audio) return;

    if (hasError) {
      setHasError(false);
      audio.load();
      return;
    }

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        setIsLoading(true);
        await audio.play();
        setIsPlaying(true);
      }
    } catch {
      setIsPlaying(false);
      setIsLoading(false);
      setHasError(true);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const seekTo = (clientX, rect) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const pct = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    audio.currentTime = pct * duration;
    setCurrentTime(audio.currentTime);
  };

  const handleSeekClick = (event) => {
    seekTo(event.clientX, event.currentTarget.getBoundingClientRect());
  };

  const handleSeekKey = (event) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (event.key === 'ArrowRight') {
      audio.currentTime = Math.min(audio.currentTime + 5, duration || 0);
      setCurrentTime(audio.currentTime);
    } else if (event.key === 'ArrowLeft') {
      audio.currentTime = Math.max(audio.currentTime - 5, 0);
      setCurrentTime(audio.currentTime);
    } else if (event.key === 'Home') {
      audio.currentTime = 0;
      setCurrentTime(0);
    } else if (event.key === 'End') {
      audio.currentTime = duration || 0;
      setCurrentTime(duration || 0);
    }
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;
  const showError = hasError && hasInteracted;

  return (
    <div className="relative">
      <audio
        ref={audioRef}
        src={TRACK.src}
        preload="metadata"
        loop
        style={{ display: 'none' }}
      />

      <p className="font-['Poppins'] mb-2 px-3 text-[9px] uppercase tracking-[0.3em] text-[#a68b6c]">
        now playing
      </p>

      <div className="rounded-2xl border border-[#e6d8bd]/60 bg-[#fdf8ee]/60 px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            onClick={togglePlay}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5d4037] text-[#fbf6ec] shadow-[0_4px_10px_rgba(93,64,55,0.3)] transition-colors hover:bg-[#6f4e37]"
          >
            {isLoading ? (
              <motion.span
                className="h-3.5 w-3.5 rounded-full border-2 border-[#fbf6ec]/40 border-t-[#fbf6ec]"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
              />
            ) : isPlaying ? (
              <Pause size={14} fill="currentColor" strokeWidth={0} />
            ) : (
              <Play size={14} fill="currentColor" strokeWidth={0} className="ml-0.5" />
            )}
          </motion.button>

          <div className="min-w-0 flex-1">
            <p className="truncate font-['Dancing_Script'] text-sm leading-tight text-[#5d4037]">
              {showError ? 'no track yet' : TRACK.title}
            </p>
            <p className="truncate font-['Poppins'] text-[9px] uppercase tracking-[0.18em] text-[#a68b6c]">
              {showError ? 'add a song to /public/audio/' : formatTime(currentTime)}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
            className="shrink-0 rounded-full p-1.5 text-[#a68b6c] transition-colors hover:bg-[#f2e7d2]/60 hover:text-[#5d4037]"
          >
            {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
          </button>
        </div>

        <div
          role="slider"
          tabIndex={0}
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={Math.floor(duration)}
          aria-valuenow={Math.floor(currentTime)}
          onClick={handleSeekClick}
          onKeyDown={handleSeekKey}
          className="group mt-2 cursor-pointer py-1 focus:outline-none"
        >
          <div className="relative h-1 overflow-hidden rounded-full bg-[#e6d8bd]/70 transition-colors group-focus-visible:bg-[#d8c6a6]">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#a68b6c] transition-colors group-hover:bg-[#5d4037] group-focus-visible:bg-[#5d4037]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
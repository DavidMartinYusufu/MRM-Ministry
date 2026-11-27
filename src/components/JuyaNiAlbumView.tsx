import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Download,
  Share2,
  Disc,
  Heart,
  Check,
} from 'lucide-react';
import { JUYA_NI_ALBUM } from '../data/ministryData';

interface JuyaNiAlbumViewProps {
  onOpenSupport: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const JuyaNiAlbumView: React.FC<JuyaNiAlbumViewProps> = ({
  onOpenSupport,
}) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [copied, setCopied] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = JUYA_NI_ALBUM.tracks[currentTrackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = (index?: number) => {
    if (index !== undefined && index !== currentTrackIndex) {
      setCurrentTrackIndex(index);
      setCurrentTime(0);
      setDurationSeconds(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % JUYA_NI_ALBUM.tracks.length);
    setCurrentTime(0);
    setDurationSeconds(0);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex(
      (prev) => (prev - 1 + JUYA_NI_ALBUM.tracks.length) % JUYA_NI_ALBUM.tracks.length
    );
    setCurrentTime(0);
    setDurationSeconds(0);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
    setCurrentTime(nextTime);
  };

  const copyShareLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const progressMax = durationSeconds > 0 ? durationSeconds : 1;

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#18161B] pb-20">
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        preload="metadata"
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
            setDurationSeconds(audioRef.current.duration);
          }
        }}
        onEnded={nextTrack}
      />

      {/* Album Header */}
      <section className="bg-gradient-to-br from-[#171247] via-[#231C64] to-[#140F3E] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#322A84]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-7 sm:gap-8">
          <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-2xl bg-[#171247] p-5 flex flex-col items-center justify-center gap-3 shadow-2xl border border-[#E89619]/40 relative overflow-hidden shrink-0">
            <div className="w-16 h-16 rounded-full bg-white p-1.5 border border-[#E89619]/50 shadow-md overflow-hidden">
              <img
                src="/assets/aistudio/logo_02c8cec2.jpeg"
                alt="Majalisan Ruhu Maitsarki Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-center">
              <div className="font-serif-title text-xl font-extrabold text-white tracking-wider leading-none">
                {JUYA_NI_ALBUM.title}
              </div>
              <div className="text-[11px] text-[#FBBF24] mt-1 font-medium">
                {JUYA_NI_ALBUM.tracks.length} Tracks
              </div>
            </div>
          </div>

          <div className="flex-1 text-center sm:text-left space-y-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-serif-title font-bold text-white tracking-tight">
                {JUYA_NI_ALBUM.title}
              </h1>
              <p className="text-sm text-stone-300 mt-1">
                {JUYA_NI_ALBUM.artist}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <button
                onClick={() => togglePlay()}
                className="px-5 py-2.5 bg-[#E89619] hover:bg-[#D1830E] text-white font-semibold text-xs rounded-lg transition-colors inline-flex items-center gap-2 shadow-sm cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                onClick={copyShareLink}
                className="px-4 py-2.5 bg-[#231C64] hover:bg-[#171247] text-stone-200 text-xs font-medium rounded-lg border border-[#322A84] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                <span>{copied ? 'Copied' : 'Share'}</span>
              </button>

              <button
                onClick={onOpenSupport}
                className="px-4 py-2.5 bg-[#231C64] hover:bg-[#171247] text-stone-200 text-xs font-medium rounded-lg border border-[#322A84] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Heart className="w-4 h-4 text-[#EA580C]" />
                <span>Support</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Player & Tracklist */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {/* Active Player Bar */}
        <div className="bg-white rounded-2xl border border-[#E7E3DA] p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <button
                onClick={() => togglePlay()}
                aria-label={isPlaying ? 'Pause current track' : 'Play current track'}
                className="w-11 h-11 rounded-full bg-[#E89619] hover:bg-[#D1830E] text-white flex items-center justify-center shrink-0 shadow transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>
              <div className="min-w-0">
                <div className="text-[11px] text-[#666170] font-mono">
                  Track {currentTrack.trackNumber} of {JUYA_NI_ALBUM.tracks.length}
                </div>
                <h2 className="font-serif-title text-lg font-bold text-[#171247] truncate">
                  {currentTrack.title}
                </h2>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
              <div className="flex items-center gap-1">
                <button
                  onClick={prevTrack}
                  className="p-2 text-[#44403C] hover:text-[#171247] rounded-lg hover:bg-stone-100 cursor-pointer"
                  aria-label="Previous track"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  onClick={nextTrack}
                  className="p-2 text-[#44403C] hover:text-[#171247] rounded-lg hover:bg-stone-100 cursor-pointer"
                  aria-label="Next track"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <span className="text-xs font-mono text-[#666170] tabular-nums">
                {formatTime(currentTime)} / {durationSeconds > 0 ? formatTime(durationSeconds) : currentTrack.duration}
              </span>

              <a
                href={currentTrack.audioUrl}
                download={currentTrack.fileName}
                aria-label={`Download ${currentTrack.title}`}
                className="px-3 py-1.5 rounded-lg bg-[#231C64] hover:bg-[#171247] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={progressMax}
            value={Math.min(currentTime, progressMax)}
            onChange={handleSeek}
            aria-label="Track progress"
            className="w-full h-1.5 bg-[#E7E3DA] rounded-lg appearance-none cursor-pointer accent-[#E89619]"
          />
        </div>

        {/* 13-Track List */}
        <div className="bg-white rounded-2xl border border-[#E7E3DA] overflow-hidden shadow-2xs">
          <div className="px-5 py-3.5 bg-[#F4F1EA] border-b border-[#E7E3DA] flex items-center justify-between text-xs font-bold text-[#666170]">
            <div className="flex items-center gap-4">
              <span className="w-6 text-center">#</span>
              <span>Title</span>
            </div>
            <div className="flex items-center gap-5 sm:gap-8">
              <span>Duration</span>
              <span className="w-20 sm:w-24 text-right">Download</span>
            </div>
          </div>

          <div className="divide-y divide-[#E7E3DA]">
            {JUYA_NI_ALBUM.tracks.map((track, idx) => {
              const isSelected = idx === currentTrackIndex;

              return (
                <div
                  key={track.trackNumber}
                  onClick={() => togglePlay(idx)}
                  className={`px-5 py-3.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#EEECF8] text-[#231C64]'
                      : 'hover:bg-stone-50 text-[#18161B]'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <span className="w-6 text-center text-stone-500 font-mono text-xs shrink-0 flex items-center justify-center">
                      {isSelected && isPlaying ? (
                        <Disc className="w-4 h-4 text-[#E89619] animate-spin" />
                      ) : isSelected ? (
                        <Play className="w-3.5 h-3.5 text-[#E89619] fill-current" />
                      ) : (
                        track.trackNumber
                      )}
                    </span>

                    <span className="font-serif-title text-sm font-semibold text-[#171247] truncate">
                      {track.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-8 shrink-0">
                    <span className="font-mono text-[#666170] tabular-nums text-xs">
                      {track.duration}
                    </span>

                    <a
                      href={track.audioUrl}
                      download={track.fileName}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Download ${track.title}`}
                      className="px-3 py-1.5 rounded-lg bg-[#F4F1EA] hover:bg-[#E89619] text-[#171247] hover:text-white border border-[#E7E3DA] hover:border-[#E89619] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span className="hidden sm:inline">Download</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

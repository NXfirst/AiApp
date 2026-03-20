import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronDown, Heart, Share2, MoreHorizontal,
  SkipBack, Play, Pause, SkipForward,
  Shuffle, Repeat, Repeat1, ListMusic, MessageSquareText,
} from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import { usePlayer } from "@/hooks/usePlayer";
import { lyrics } from "@/data/mockData";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { hotSongs } from "@/data/mockData";

/* ─── Progress Bar ─── */
function ProgressBar({
  progress,
  currentTime,
  duration,
  onSeek,
}: {
  progress: number;
  currentTime: string;
  duration: string;
  onSeek: (pct: number) => void;
}) {
  const barRef = useRef<HTMLDivElement>(null);

  const handleSeek = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (!barRef.current) return;
      const rect = barRef.current.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
      onSeek(pct);
    },
    [onSeek]
  );

  return (
    <div className="w-full px-8 mt-6">
      <div
        ref={barRef}
        className="relative h-[3px] rounded-full cursor-pointer"
        style={{ background: "rgba(255,255,255,0.2)" }}
        onClick={handleSeek}
        onTouchMove={handleSeek}
      >
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `${progress}%`,
            background: "#FFFFFF",
          }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full"
          style={{
            left: `${progress}%`,
            transform: `translate(-50%, -50%)`,
            background: "#FFFFFF",
            boxShadow: "0 0 8px rgba(255,255,255,0.5)",
          }}
        />
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.6)" }}>{currentTime}</span>
        <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.6)" }}>{duration}</span>
      </div>
    </div>
  );
}

/* ─── Playback Controls ─── */
function PlaybackControls({
  isPlaying,
  shuffle,
  repeatMode,
  onTogglePlay,
  onPrev,
  onNext,
  onToggleShuffle,
  onCycleRepeat,
}: {
  isPlaying: boolean;
  shuffle: boolean;
  repeatMode: "off" | "all" | "one";
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleShuffle: () => void;
  onCycleRepeat: () => void;
}) {
  const RepeatIcon = repeatMode === "one" ? Repeat1 : Repeat;

  return (
    <div className="flex items-center justify-center gap-6 mt-4">
      <button
        onClick={onToggleShuffle}
        className="w-10 h-10 flex items-center justify-center transition-all duration-200 active:scale-90"
      >
        <Shuffle
          size={18}
          style={{ color: shuffle ? "#E8734A" : "rgba(255,255,255,0.5)" }}
        />
      </button>

      <button
        onClick={onPrev}
        className="w-12 h-12 flex items-center justify-center transition-all duration-200 active:scale-90"
      >
        <SkipBack size={24} fill="white" className="text-white" />
      </button>

      <button
        onClick={onTogglePlay}
        className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90"
        style={{
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(10px)",
          border: "2px solid rgba(255,255,255,0.3)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
        }}
      >
        {isPlaying ? (
          <Pause size={28} fill="white" className="text-white" />
        ) : (
          <Play size={28} fill="white" className="text-white ml-1" />
        )}
      </button>

      <button
        onClick={onNext}
        className="w-12 h-12 flex items-center justify-center transition-all duration-200 active:scale-90"
      >
        <SkipForward size={24} fill="white" className="text-white" />
      </button>

      <button
        onClick={onCycleRepeat}
        className="w-10 h-10 flex items-center justify-center transition-all duration-200 active:scale-90"
      >
        <RepeatIcon
          size={18}
          style={{ color: repeatMode !== "off" ? "#E8734A" : "rgba(255,255,255,0.5)" }}
        />
      </button>
    </div>
  );
}

/* ─── Lyrics Panel ─── */
function LyricsPanel() {
  const [currentLine] = useState(3);

  return (
    <div className="px-8 mt-6 max-h-[180px] overflow-y-auto scrollbar-hide">
      <div className="flex flex-col gap-3 py-2">
        {lyrics.map((line, idx) => (
          <p
            key={idx}
            className="text-center transition-all duration-300"
            style={{
              fontSize: idx === currentLine ? "16px" : "13px",
              fontWeight: idx === currentLine ? 600 : 400,
              color: idx === currentLine ? "#FFFFFF" : "rgba(255,255,255,0.35)",
              transform: idx === currentLine ? "scale(1.02)" : "scale(1)",
            }}
          >
            {line.text || "\u00A0"}
          </p>
        ))}
      </div>
    </div>
  );
}

/* ─── Queue Sheet ─── */
function QueueSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="w-10 h-10 flex items-center justify-center transition-all duration-200 active:scale-90">
          <ListMusic size={20} style={{ color: "rgba(255,255,255,0.7)" }} />
        </button>
      </SheetTrigger>
      <SheetContent side="bottom" className="rounded-t-2xl max-h-[60vh] border-0 p-0"
        style={{ background: "#1A2333" }}
      >
        <div className="p-4 pb-2">
          <h3 className="text-[16px] font-bold text-white">Up Next</h3>
          <p className="text-[12px] mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>
            {hotSongs.length} songs in queue
          </p>
        </div>
        <div className="overflow-y-auto max-h-[45vh] pb-8">
          {hotSongs.map((song, idx) => (
            <button
              key={song.id}
              className="w-full flex items-center gap-3 px-4 py-2.5 transition-colors duration-150 active:bg-white/5"
            >
              <span className="w-5 text-center text-[12px]" style={{ color: "rgba(255,255,255,0.4)" }}>
                {idx + 1}
              </span>
              <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                <img src={song.cover} alt={`${song.title} cover`} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-[13px] font-medium truncate text-white">{song.title}</p>
                <p className="text-[11px] truncate" style={{ color: "rgba(255,255,255,0.5)" }}>{song.artist}</p>
              </div>
              <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.3)" }}>{song.duration}</span>
            </button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}

/* ─── Main Player Page ─── */
export default function Player() {
  const navigate = useNavigate();
  const {
    isPlaying, current, progress, currentTime, isLiked,
    shuffle, repeatMode,
    togglePlay, toggleLike, toggleShuffle, cycleRepeat,
    nextTrack, prevTrack, seekTo,
  } = usePlayer();
  const [showLyrics, setShowLyrics] = useState(false);

  return (
    <div
      className="min-h-screen relative flex flex-col"
      style={{
        background: "linear-gradient(180deg, #3D5F8F 0%, #5B7DB1 40%, #7B9ACE 100%)",
      }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-20 -left-20 w-60 h-60 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(232,115,74,0.15) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-20 -right-20 w-80 h-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(123,154,206,0.2) 0%, transparent 70%)" }}
        />
      </div>

      {/* Header */}
      <FadeIn className="relative z-10 flex items-center justify-between px-4 pt-3 pb-2">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-200 active:scale-90"
          style={{ background: "rgba(255,255,255,0.1)" }}
        >
          <ChevronDown size={20} className="text-white" />
        </button>
        <div className="text-center">
          <p className="text-[11px] font-medium" style={{ color: "rgba(255,255,255,0.6)" }}>
            NOW PLAYING
          </p>
          <p className="text-[12px] font-semibold text-white">{current.album}</p>
        </div>
        <button className="w-9 h-9 flex items-center justify-center rounded-full"
          style={{ background: "rgba(255,255,255,0.1)" }}
        >
          <MoreHorizontal size={18} className="text-white" />
        </button>
      </FadeIn>

      {/* Album Art */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8">
        {!showLyrics ? (
          <FadeIn className="relative">
            {/* Vinyl disc */}
            <div className="relative w-[260px] h-[260px]">
              <div
                className={`absolute inset-0 rounded-full ${isPlaying ? "animate-vinyl-spin" : "animate-vinyl-spin-paused"}`}
                style={{
                  background: `conic-gradient(from 0deg, #1a1a2e, #2d2d44, #1a1a2e, #2d2d44, #1a1a2e)`,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 0 30px rgba(0,0,0,0.2)",
                }}
              >
                {/* Grooves */}
                {[75, 85, 95, 105, 115].map((r) => (
                  <div
                    key={r}
                    className="absolute rounded-full"
                    style={{
                      width: `${r}%`,
                      height: `${r}%`,
                      top: `${(100 - r) / 2}%`,
                      left: `${(100 - r) / 2}%`,
                      border: "0.5px solid rgba(255,255,255,0.04)",
                    }}
                  />
                ))}
                {/* Center cover */}
                <div
                  className="absolute top-1/2 left-1/2 w-[55%] h-[55%] rounded-full overflow-hidden"
                  style={{
                    transform: "translate(-50%, -50%)",
                    boxShadow: "0 0 20px rgba(0,0,0,0.3)",
                    border: "3px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <img
                    src={current.cover}
                    alt={`${current.title} by ${current.artist} album artwork`}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Center dot */}
                <div
                  className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full"
                  style={{
                    transform: "translate(-50%, -50%)",
                    background: "#1a1a2e",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                />
              </div>
            </div>
          </FadeIn>
        ) : (
          <LyricsPanel />
        )}
      </div>

      {/* Song Info */}
      <div className="relative z-10 px-8 mt-2">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h2 className="text-[20px] font-bold text-white truncate">{current.title}</h2>
            <p className="text-[14px] mt-0.5" style={{ color: "rgba(255,255,255,0.65)" }}>
              {current.artist}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-3">
            <button
              onClick={toggleLike}
              className="w-9 h-9 flex items-center justify-center transition-all duration-200 active:scale-90"
            >
              <Heart
                size={20}
                fill={isLiked ? "#E8734A" : "transparent"}
                style={{ color: isLiked ? "#E8734A" : "rgba(255,255,255,0.6)" }}
              />
            </button>
            <button className="w-9 h-9 flex items-center justify-center transition-all duration-200 active:scale-90">
              <Share2 size={18} style={{ color: "rgba(255,255,255,0.6)" }} />
            </button>
          </div>
        </div>
      </div>

      {/* Progress */}
      <ProgressBar
        progress={progress}
        currentTime={currentTime}
        duration={current.duration}
        onSeek={seekTo}
      />

      {/* Controls */}
      <div className="relative z-10 mt-2">
        <PlaybackControls
          isPlaying={isPlaying}
          shuffle={shuffle}
          repeatMode={repeatMode}
          onTogglePlay={togglePlay}
          onPrev={prevTrack}
          onNext={nextTrack}
          onToggleShuffle={toggleShuffle}
          onCycleRepeat={cycleRepeat}
        />
      </div>

      {/* Bottom actions */}
      <div className="relative z-10 flex items-center justify-center gap-8 mt-6 pb-10">
        <button
          onClick={() => setShowLyrics(!showLyrics)}
          className="w-10 h-10 flex items-center justify-center transition-all duration-200 active:scale-90"
        >
          <MessageSquareText
            size={20}
            style={{ color: showLyrics ? "#E8734A" : "rgba(255,255,255,0.5)" }}
          />
        </button>
        <QueueSheet />
      </div>
    </div>
  );
}

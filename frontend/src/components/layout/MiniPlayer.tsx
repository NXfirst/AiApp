import { Link, useLocation } from "react-router-dom";
import { Play, Pause, SkipForward } from "lucide-react";
import { usePlayer } from "@/hooks/usePlayer";

export function MiniPlayer() {
  const location = useLocation();
  const { current, isPlaying, togglePlay, nextTrack, progress } = usePlayer();

  // Hide on player page
  if (location.pathname === "/player") return null;

  return (
    <div
      className="fixed left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30"
      style={{ bottom: "56px" }}
    >
      {/* Progress line */}
      <div className="h-[2px] w-full" style={{ background: "#E8ECF1" }}>
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, #5B7DB1 0%, #7B9ACE 100%)",
          }}
        />
      </div>

      <Link
        to="/player"
        className="flex items-center gap-3 px-4 py-2.5"
        style={{
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        {/* Album art */}
        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0"
          style={{ boxShadow: "0 2px 8px rgba(91, 125, 177, 0.15)" }}
        >
          <img
            src={current.cover}
            alt={`${current.title} album cover`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Song info */}
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-semibold truncate" style={{ color: "#1A2333" }}>
            {current.title}
          </p>
          <p className="text-[11px] truncate" style={{ color: "#6B7B8F" }}>
            {current.artist}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); togglePlay(); }}
            className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-200 active:scale-90"
            style={{ color: "#5B7DB1" }}
          >
            {isPlaying ? <Pause size={20} fill="#5B7DB1" /> : <Play size={20} fill="#5B7DB1" />}
          </button>
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); nextTrack(); }}
            className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-200 active:scale-90"
            style={{ color: "#9EAAB8" }}
          >
            <SkipForward size={18} />
          </button>
        </div>
      </Link>
    </div>
  );
}

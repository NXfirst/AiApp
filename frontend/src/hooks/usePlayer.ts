import { useState, useCallback } from "react";
import { currentSong, hotSongs, type Song } from "@/data/mockData";

export function usePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [current, setCurrent] = useState<Song>(currentSong);
  const [progress, setProgress] = useState(35);
  const [currentTime, setCurrentTime] = useState("1:32");
  const [isLiked, setIsLiked] = useState(current.liked);
  const [shuffle, setShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState<"off" | "all" | "one">("off");

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const toggleLike = useCallback(() => {
    setIsLiked((prev) => !prev);
  }, []);

  const toggleShuffle = useCallback(() => {
    setShuffle((prev) => !prev);
  }, []);

  const cycleRepeat = useCallback(() => {
    setRepeatMode((prev) => {
      if (prev === "off") return "all";
      if (prev === "all") return "one";
      return "off";
    });
  }, []);

  const nextTrack = useCallback(() => {
    const idx = hotSongs.findIndex((s) => s.id === current.id);
    const next = hotSongs[(idx + 1) % hotSongs.length];
    setCurrent(next);
    setIsLiked(next.liked);
    setProgress(0);
    setCurrentTime("0:00");
  }, [current.id]);

  const prevTrack = useCallback(() => {
    const idx = hotSongs.findIndex((s) => s.id === current.id);
    const prev = hotSongs[(idx - 1 + hotSongs.length) % hotSongs.length];
    setCurrent(prev);
    setIsLiked(prev.liked);
    setProgress(0);
    setCurrentTime("0:00");
  }, [current.id]);

  const seekTo = useCallback((pct: number) => {
    setProgress(pct);
    const totalSeconds = 263; // 4:23
    const sec = Math.floor((pct / 100) * totalSeconds);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    setCurrentTime(`${m}:${s.toString().padStart(2, "0")}`);
  }, []);

  return {
    isPlaying,
    current,
    progress,
    currentTime,
    isLiked,
    shuffle,
    repeatMode,
    togglePlay,
    toggleLike,
    toggleShuffle,
    cycleRepeat,
    nextTrack,
    prevTrack,
    seekTo,
  };
}

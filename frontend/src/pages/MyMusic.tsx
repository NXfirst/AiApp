import { Heart, Download, Clock, Plus, ChevronRight, Settings, Music2 } from "lucide-react";
import { FadeIn, Stagger, HoverLift, fadeUp, motion } from "@/components/MotionPrimitives";
import { userPlaylists, recentlyPlayed } from "@/data/mockData";

/* ─── Profile Card ─── */
function ProfileCard() {
  return (
    <FadeIn className="mx-4 mt-3">
      <div
        className="flex items-center gap-4 p-4 rounded-2xl"
        style={{
          background: "linear-gradient(135deg, #5B7DB1 0%, #7B9ACE 100%)",
          boxShadow: "0 8px 24px rgba(91, 125, 177, 0.25)",
        }}
      >
        <div
          className="w-14 h-14 rounded-full overflow-hidden shrink-0"
          style={{ border: "2px solid rgba(255,255,255,0.5)" }}
        >
          <img
            src="https://picsum.photos/seed/avatar/200/200"
            alt="User profile avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-[16px] font-bold text-white truncate">Alex Chen</h2>
          <p className="text-[12px] mt-0.5" style={{ color: "rgba(255,255,255,0.7)" }}>
            Music enthusiast
          </p>
        </div>
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.2)" }}
        >
          <Settings size={16} className="text-white" />
        </button>
      </div>
    </FadeIn>
  );
}

/* ─── Stats Row ─── */
function StatsRow() {
  const stats = [
    { label: "Favorites", value: "328" },
    { label: "Playlists", value: "12" },
    { label: "Following", value: "86" },
  ];

  return (
    <Stagger className="flex gap-3 px-4 mt-4" stagger={0.08}>
      {stats.map((s) => (
        <motion.div key={s.label} variants={fadeUp} className="flex-1">
          <div
            className="flex flex-col items-center py-3 rounded-xl"
            style={{
              background: "#FFFFFF",
              boxShadow: "0 2px 8px rgba(91, 125, 177, 0.08), 0 1px 3px rgba(0,0,0,0.04)",
            }}
          >
            <span className="text-[18px] font-bold" style={{ color: "#5B7DB1" }}>{s.value}</span>
            <span className="text-[11px] mt-0.5" style={{ color: "#6B7B8F" }}>{s.label}</span>
          </div>
        </motion.div>
      ))}
    </Stagger>
  );
}

/* ─── Quick Access ─── */
function QuickAccess() {
  const items = [
    { icon: Heart, label: "Liked Songs", count: "328", color: "#E8734A" },
    { icon: Download, label: "Downloads", count: "42", color: "#5B7DB1" },
    { icon: Clock, label: "Recent", count: "156", color: "#4CAF7D" },
  ];

  return (
    <div>
      <FadeIn className="px-4 mt-6 mb-3">
        <h3 className="text-[16px] font-bold" style={{ color: "#1A2333" }}>Library</h3>
      </FadeIn>
      <Stagger className="px-4 flex flex-col gap-2" stagger={0.06}>
        {items.map((item) => (
          <motion.div key={item.label} variants={fadeUp}>
            <button
              className="w-full flex items-center gap-3.5 p-3 rounded-xl transition-all duration-200 active:scale-[0.98]"
              style={{
                background: "#FFFFFF",
                boxShadow: "0 1px 4px rgba(91, 125, 177, 0.06)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: `${item.color}12` }}
              >
                <item.icon size={18} style={{ color: item.color }} />
              </div>
              <div className="flex-1 text-left">
                <p className="text-[14px] font-medium" style={{ color: "#1A2333" }}>{item.label}</p>
              </div>
              <span className="text-[12px] font-medium mr-1" style={{ color: "#9EAAB8" }}>{item.count}</span>
              <ChevronRight size={16} style={{ color: "#9EAAB8" }} />
            </button>
          </motion.div>
        ))}
      </Stagger>
    </div>
  );
}

/* ─── My Playlists ─── */
function MyPlaylists() {
  return (
    <div>
      <FadeIn className="flex items-center justify-between px-4 mt-6 mb-3">
        <h3 className="text-[16px] font-bold" style={{ color: "#1A2333" }}>My Playlists</h3>
        <button
          className="flex items-center gap-1 text-[12px] font-medium"
          style={{ color: "#5B7DB1" }}
        >
          <Plus size={14} /> Create
        </button>
      </FadeIn>
      <Stagger className="px-4 flex flex-col gap-2" stagger={0.06}>
        {userPlaylists.map((pl) => (
          <motion.div key={pl.id} variants={fadeUp}>
            <HoverLift>
              <button
                className="w-full flex items-center gap-3 p-2.5 rounded-xl transition-all duration-200 active:scale-[0.98]"
                style={{
                  background: "#FFFFFF",
                  boxShadow: "0 1px 4px rgba(91, 125, 177, 0.06)",
                }}
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0"
                  style={{ boxShadow: "0 2px 6px rgba(0,0,0,0.08)" }}
                >
                  <img src={pl.cover} alt={`${pl.title} playlist cover`} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-[13px] font-semibold truncate" style={{ color: "#1A2333" }}>{pl.title}</p>
                  <p className="text-[11px] mt-0.5" style={{ color: "#6B7B8F" }}>
                    {pl.songCount} songs
                  </p>
                </div>
                <ChevronRight size={16} style={{ color: "#9EAAB8" }} />
              </button>
            </HoverLift>
          </motion.div>
        ))}
      </Stagger>
    </div>
  );
}

/* ─── Recent Plays ─── */
function RecentPlays() {
  return (
    <div className="mb-32">
      <FadeIn className="flex items-center justify-between px-4 mt-6 mb-3">
        <h3 className="text-[16px] font-bold" style={{ color: "#1A2333" }}>Recently Played</h3>
        <button className="flex items-center gap-0.5 text-[12px] font-medium" style={{ color: "#5B7DB1" }}>
          All <ChevronRight size={14} />
        </button>
      </FadeIn>
      <Stagger className="px-4 flex flex-col gap-2" stagger={0.05}>
        {recentlyPlayed.slice(0, 4).map((song) => (
          <motion.div key={song.id} variants={fadeUp}>
            <button
              className="w-full flex items-center gap-3 p-2.5 rounded-xl transition-all duration-200 active:scale-[0.98]"
              style={{
                background: "#FFFFFF",
                boxShadow: "0 1px 4px rgba(91, 125, 177, 0.06)",
              }}
            >
              <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0">
                <img src={song.cover} alt={`${song.title} cover`} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-[13px] font-semibold truncate" style={{ color: "#1A2333" }}>{song.title}</p>
                <p className="text-[11px] truncate" style={{ color: "#6B7B8F" }}>{song.artist}</p>
              </div>
              <Music2 size={14} style={{ color: "#9EAAB8" }} />
            </button>
          </motion.div>
        ))}
      </Stagger>
    </div>
  );
}

export default function MyMusic() {
  return (
    <div className="min-h-screen" style={{ background: "#FAFBFD" }}>
      <FadeIn className="px-4 pt-3 pb-1">
        <h1 className="text-[20px] font-bold tracking-tight" style={{ color: "#1A2333" }}>My Music</h1>
      </FadeIn>
      <ProfileCard />
      <StatsRow />
      <QuickAccess />
      <MyPlaylists />
      <RecentPlays />
    </div>
  );
}

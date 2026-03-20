import { ChevronRight, Play, Headphones, TrendingUp, Radio } from "lucide-react";
import { FadeIn, Stagger, HoverLift, fadeUp, motion } from "@/components/MotionPrimitives";
import { hotSongs, recommendedPlaylists, recentlyPlayed } from "@/data/mockData";

/* ─── Banner Carousel ─── */
function HeroBanner() {
  return (
    <FadeIn>
      <div
        className="mx-4 mt-2 rounded-2xl overflow-hidden relative"
        style={{
          background: "linear-gradient(135deg, #5B7DB1 0%, #7B9ACE 60%, #E8734A 100%)",
          boxShadow: "0 8px 24px rgba(91, 125, 177, 0.2)",
        }}
      >
        <div className="absolute inset-0 opacity-20"
          style={{
            background: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.4) 0%, transparent 50%)",
          }}
        />
        <div className="relative p-5 pb-6">
          <span className="text-[11px] font-medium tracking-wide uppercase" style={{ color: "rgba(255,255,255,0.75)" }}>
            Daily Mix
          </span>
          <h2 className="text-xl font-bold text-white mt-1 leading-tight">
            Your Personal
            <br />
            Soundtrack
          </h2>
          <p className="text-[12px] mt-2 leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
            Curated just for you based on your taste
          </p>
          <button
            className="mt-4 flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 active:scale-95"
            style={{
              background: "rgba(255,255,255,0.95)",
              color: "#5B7DB1",
              boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
            }}
          >
            <Play size={14} fill="#5B7DB1" /> Play Now
          </button>
        </div>
      </div>
    </FadeIn>
  );
}

/* ─── Quick Actions ─── */
function QuickActions() {
  const actions = [
    { icon: Headphones, label: "Daily", color: "#E8734A" },
    { icon: Radio, label: "Radio", color: "#5B7DB1" },
    { icon: TrendingUp, label: "Charts", color: "#4CAF7D" },
  ];

  return (
    <Stagger className="flex gap-3 px-4 mt-5">
      {actions.map((a) => (
        <motion.div key={a.label} variants={fadeUp} className="flex-1">
          <button
            className="w-full flex items-center gap-2.5 px-3.5 py-3 rounded-xl transition-all duration-200 active:scale-95"
            style={{
              background: "#FFFFFF",
              boxShadow: "0 2px 8px rgba(91, 125, 177, 0.08), 0 1px 3px rgba(0,0,0,0.04)",
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: `${a.color}15` }}
            >
              <a.icon size={16} style={{ color: a.color }} />
            </div>
            <span className="text-[13px] font-medium" style={{ color: "#1A2333" }}>
              {a.label}
            </span>
          </button>
        </motion.div>
      ))}
    </Stagger>
  );
}

/* ─── Section Header ─── */
function SectionHeader({ title }: { title: string }) {
  return (
    <FadeIn className="flex items-center justify-between px-4 mt-6 mb-3">
      <h3 className="text-[16px] font-bold" style={{ color: "#1A2333" }}>{title}</h3>
      <button className="flex items-center gap-0.5 text-[12px] font-medium" style={{ color: "#5B7DB1" }}>
        More <ChevronRight size={14} />
      </button>
    </FadeIn>
  );
}

/* ─── Recommended Playlists ─── */
function RecommendedSection() {
  return (
    <div>
      <SectionHeader title="Recommended" />
      <div className="px-4 overflow-x-auto scrollbar-hide">
        <Stagger className="flex gap-3" stagger={0.06}>
          {recommendedPlaylists.slice(0, 4).map((pl) => (
            <motion.div key={pl.id} variants={fadeUp} className="shrink-0 w-[130px]">
              <HoverLift>
                <div className="relative rounded-xl overflow-hidden"
                  style={{ boxShadow: "0 2px 8px rgba(91, 125, 177, 0.1)" }}
                >
                  <img
                    src={pl.cover}
                    alt={`${pl.title} playlist cover`}
                    className="w-[130px] h-[130px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-2"
                    style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.5))" }}
                  >
                    <div className="flex items-center gap-1">
                      <Play size={10} fill="white" className="text-white" />
                      <span className="text-[10px] text-white font-medium">{pl.playCount}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-[12px] font-medium leading-tight line-clamp-2" style={{ color: "#1A2333" }}>
                  {pl.title}
                </p>
              </HoverLift>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </div>
  );
}

/* ─── Hot Songs ─── */
function HotSongsSection() {
  return (
    <div>
      <SectionHeader title="Hot Songs" />
      <Stagger className="px-4 flex flex-col gap-2" stagger={0.05}>
        {hotSongs.slice(0, 5).map((song, idx) => (
          <motion.div key={song.id} variants={fadeUp}>
            <button
              className="w-full flex items-center gap-3 p-2.5 rounded-xl transition-all duration-200 active:scale-[0.98]"
              style={{
                background: idx === 0 ? "rgba(91, 125, 177, 0.06)" : "#FFFFFF",
                boxShadow: "0 1px 4px rgba(91, 125, 177, 0.06)",
              }}
            >
              {/* Rank */}
              <span
                className="w-5 text-center text-[14px] font-bold shrink-0"
                style={{ color: idx < 3 ? "#E8734A" : "#9EAAB8" }}
              >
                {idx + 1}
              </span>
              {/* Cover */}
              <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0"
                style={{ boxShadow: "0 2px 6px rgba(0,0,0,0.08)" }}
              >
                <img src={song.cover} alt={`${song.title} cover`} className="w-full h-full object-cover" />
              </div>
              {/* Info */}
              <div className="flex-1 min-w-0 text-left">
                <p className="text-[13px] font-semibold truncate" style={{ color: "#1A2333" }}>{song.title}</p>
                <p className="text-[11px] truncate" style={{ color: "#6B7B8F" }}>{song.artist}</p>
              </div>
              {/* Duration */}
              <span className="text-[11px] shrink-0" style={{ color: "#9EAAB8" }}>{song.duration}</span>
            </button>
          </motion.div>
        ))}
      </Stagger>
    </div>
  );
}

/* ─── Recently Played ─── */
function RecentlyPlayedSection() {
  return (
    <div className="mb-32">
      <SectionHeader title="Recently Played" />
      <div className="px-4 overflow-x-auto scrollbar-hide">
        <Stagger className="flex gap-3" stagger={0.06}>
          {recentlyPlayed.map((song) => (
            <motion.div key={song.id} variants={fadeUp} className="shrink-0 w-[100px]">
              <div className="w-[100px] h-[100px] rounded-full overflow-hidden mx-auto"
                style={{ boxShadow: "0 4px 12px rgba(91, 125, 177, 0.12)" }}
              >
                <img src={song.cover} alt={`${song.title} cover`} className="w-full h-full object-cover" />
              </div>
              <p className="mt-2 text-[11px] font-medium text-center truncate" style={{ color: "#1A2333" }}>
                {song.title}
              </p>
              <p className="text-[10px] text-center truncate" style={{ color: "#9EAAB8" }}>
                {song.artist}
              </p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </div>
  );
}

/* ─── Page Header ─── */
function HomeHeader() {
  return (
    <FadeIn className="flex items-center justify-between px-4 pt-3 pb-1">
      <div>
        <p className="text-[11px] font-medium" style={{ color: "#6B7B8F" }}>Good Evening</p>
        <h1 className="text-[20px] font-bold tracking-tight" style={{ color: "#1A2333" }}>
          MelodyFlow
        </h1>
      </div>
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, #5B7DB1 0%, #7B9ACE 100%)",
          boxShadow: "0 2px 8px rgba(91, 125, 177, 0.25)",
        }}
      >
        <span className="text-white text-[13px] font-bold">M</span>
      </div>
    </FadeIn>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "#FAFBFD" }}>
      <HomeHeader />
      <HeroBanner />
      <QuickActions />
      <RecommendedSection />
      <HotSongsSection />
      <RecentlyPlayedSection />
    </div>
  );
}

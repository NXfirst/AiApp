import { useState } from "react";
import { Search, Play, ChevronRight, Flame, Disc3, Sparkles } from "lucide-react";
import { FadeIn, Stagger, HoverLift, fadeUp, motion } from "@/components/MotionPrimitives";
import { genres, trendingCharts, newReleases, recommendedPlaylists } from "@/data/mockData";

/* ─── Search Bar ─── */
function SearchBar() {
  return (
    <FadeIn className="px-4 mt-3">
      <div
        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl"
        style={{
          background: "#F0F3F7",
          border: "1px solid transparent",
        }}
      >
        <Search size={16} style={{ color: "#9EAAB8" }} />
        <input
          type="text"
          placeholder="Search songs, artists, albums..."
          className="flex-1 text-[13px] bg-transparent outline-none placeholder:text-[#9EAAB8]"
          style={{ color: "#1A2333" }}
        />
      </div>
    </FadeIn>
  );
}

/* ─── Genre Tags ─── */
function GenreTags() {
  const [active, setActive] = useState("g1");

  return (
    <FadeIn className="mt-4">
      <div className="px-4 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2">
          {genres.map((g) => (
            <button
              key={g.id}
              onClick={() => setActive(g.id)}
              className="shrink-0 px-4 py-1.5 rounded-full text-[12px] font-medium transition-all duration-200 active:scale-95"
              style={{
                background: active === g.id ? g.color : "#F0F3F7",
                color: active === g.id ? "#FFFFFF" : "#6B7B8F",
                boxShadow: active === g.id ? `0 2px 8px ${g.color}40` : "none",
              }}
            >
              {g.name}
            </button>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}

/* ─── Trending Charts ─── */
function TrendingSection() {
  const icons = [Flame, Sparkles, Disc3];
  return (
    <div>
      <FadeIn className="flex items-center justify-between px-4 mt-6 mb-3">
        <h3 className="text-[16px] font-bold" style={{ color: "#1A2333" }}>Trending Charts</h3>
        <button className="flex items-center gap-0.5 text-[12px] font-medium" style={{ color: "#5B7DB1" }}>
          All <ChevronRight size={14} />
        </button>
      </FadeIn>
      <Stagger className="px-4 flex flex-col gap-3" stagger={0.08}>
        {trendingCharts.map((chart, idx) => {
          const Icon = icons[idx] || Flame;
          const colors = ["#E8734A", "#5B7DB1", "#4CAF7D"];
          return (
            <motion.div key={chart.id} variants={fadeUp}>
              <HoverLift>
                <button
                  className="w-full flex items-center gap-3.5 p-3 rounded-xl transition-all duration-200 active:scale-[0.98]"
                  style={{
                    background: "#FFFFFF",
                    boxShadow: "0 2px 8px rgba(91, 125, 177, 0.08), 0 1px 3px rgba(0,0,0,0.04)",
                  }}
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 relative"
                    style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                  >
                    <img src={chart.cover} alt={`${chart.title} chart cover`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center"
                      style={{ background: "rgba(0,0,0,0.2)" }}
                    >
                      <Play size={18} fill="white" className="text-white" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex items-center gap-1.5">
                      <Icon size={14} style={{ color: colors[idx] }} />
                      <p className="text-[14px] font-semibold" style={{ color: "#1A2333" }}>{chart.title}</p>
                    </div>
                    <p className="text-[11px] mt-0.5" style={{ color: "#6B7B8F" }}>{chart.description}</p>
                  </div>
                  <ChevronRight size={16} style={{ color: "#9EAAB8" }} />
                </button>
              </HoverLift>
            </motion.div>
          );
        })}
      </Stagger>
    </div>
  );
}

/* ─── New Releases ─── */
function NewReleasesSection() {
  return (
    <div>
      <FadeIn className="flex items-center justify-between px-4 mt-6 mb-3">
        <h3 className="text-[16px] font-bold" style={{ color: "#1A2333" }}>New Releases</h3>
        <button className="flex items-center gap-0.5 text-[12px] font-medium" style={{ color: "#5B7DB1" }}>
          More <ChevronRight size={14} />
        </button>
      </FadeIn>
      <Stagger className="px-4 grid grid-cols-2 gap-3" stagger={0.06}>
        {newReleases.map((album) => (
          <motion.div key={album.id} variants={fadeUp}>
            <HoverLift>
              <div
                className="rounded-xl overflow-hidden"
                style={{
                  background: "#FFFFFF",
                  boxShadow: "0 2px 8px rgba(91, 125, 177, 0.08), 0 1px 3px rgba(0,0,0,0.04)",
                }}
              >
                <div className="relative">
                  <img src={album.cover} alt={`${album.title} album artwork`} className="w-full aspect-square object-cover" />
                  <button
                    className="absolute bottom-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90"
                    style={{
                      background: "linear-gradient(135deg, #E8734A 0%, #FF8E6B 100%)",
                      boxShadow: "0 2px 8px rgba(232, 115, 74, 0.35)",
                    }}
                  >
                    <Play size={14} fill="white" className="text-white ml-0.5" />
                  </button>
                </div>
                <div className="p-2.5">
                  <p className="text-[13px] font-semibold truncate" style={{ color: "#1A2333" }}>{album.title}</p>
                  <p className="text-[11px]" style={{ color: "#6B7B8F" }}>{album.songCount} songs</p>
                </div>
              </div>
            </HoverLift>
          </motion.div>
        ))}
      </Stagger>
    </div>
  );
}

/* ─── Mood Playlists ─── */
function MoodSection() {
  return (
    <div className="mb-32">
      <FadeIn className="flex items-center justify-between px-4 mt-6 mb-3">
        <h3 className="text-[16px] font-bold" style={{ color: "#1A2333" }}>For Your Mood</h3>
      </FadeIn>
      <div className="px-4 overflow-x-auto scrollbar-hide">
        <Stagger className="flex gap-3" stagger={0.06}>
          {recommendedPlaylists.slice(0, 4).map((pl) => (
            <motion.div key={pl.id} variants={fadeUp} className="shrink-0 w-[140px]">
              <HoverLift>
                <div className="relative rounded-xl overflow-hidden"
                  style={{ boxShadow: "0 2px 8px rgba(91, 125, 177, 0.1)" }}
                >
                  <img src={pl.cover} alt={`${pl.title} mood playlist`} className="w-[140px] h-[100px] object-cover" />
                  <div className="absolute inset-0 flex items-end p-2.5"
                    style={{ background: "linear-gradient(transparent 30%, rgba(0,0,0,0.6))" }}
                  >
                    <p className="text-[12px] font-semibold text-white leading-tight">{pl.title}</p>
                  </div>
                </div>
              </HoverLift>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </div>
  );
}

export default function Discover() {
  return (
    <div className="min-h-screen" style={{ background: "#FAFBFD" }}>
      <FadeIn className="px-4 pt-3 pb-1">
        <h1 className="text-[20px] font-bold tracking-tight" style={{ color: "#1A2333" }}>Discover</h1>
      </FadeIn>
      <SearchBar />
      <GenreTags />
      <TrendingSection />
      <NewReleasesSection />
      <MoodSection />
    </div>
  );
}

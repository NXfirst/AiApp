export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  duration: string;
  liked: boolean;
}

export interface Playlist {
  id: string;
  title: string;
  cover: string;
  playCount: string;
  songCount: number;
  description?: string;
}

export interface Artist {
  id: string;
  name: string;
  avatar: string;
  followers: string;
}

export const currentSong: Song = {
  id: "s1",
  title: "Starlight Serenade",
  artist: "Luna Echo",
  album: "Midnight Waves",
  cover: "https://picsum.photos/seed/album1/400/400",
  duration: "4:23",
  liked: true,
};

export const hotSongs: Song[] = [
  { id: "s1", title: "Starlight Serenade", artist: "Luna Echo", album: "Midnight Waves", cover: "https://picsum.photos/seed/album1/400/400", duration: "4:23", liked: true },
  { id: "s2", title: "Ocean Breeze", artist: "Calm Waters", album: "Seascapes", cover: "https://picsum.photos/seed/album2/400/400", duration: "3:47", liked: false },
  { id: "s3", title: "Golden Hour", artist: "Sunset Trio", album: "Amber Skies", cover: "https://picsum.photos/seed/album3/400/400", duration: "5:12", liked: true },
  { id: "s4", title: "Urban Drift", artist: "Neon Pulse", album: "City Lights", cover: "https://picsum.photos/seed/album4/400/400", duration: "3:58", liked: false },
  { id: "s5", title: "Morning Dew", artist: "Forest Hymn", album: "Woodland Tales", cover: "https://picsum.photos/seed/album5/400/400", duration: "4:35", liked: false },
  { id: "s6", title: "Velvet Night", artist: "Jazz Quartet", album: "Blue Notes", cover: "https://picsum.photos/seed/album6/400/400", duration: "6:01", liked: true },
  { id: "s7", title: "Paper Planes", artist: "Indie Folk", album: "Simple Days", cover: "https://picsum.photos/seed/album7/400/400", duration: "3:22", liked: false },
  { id: "s8", title: "Electric Dreams", artist: "Synth Wave", album: "Retro Future", cover: "https://picsum.photos/seed/album8/400/400", duration: "4:09", liked: false },
];

export const recommendedPlaylists: Playlist[] = [
  { id: "p1", title: "Chill Afternoon", cover: "https://picsum.photos/seed/pl1/300/300", playCount: "12.5K", songCount: 30, description: "Relaxing tunes for a lazy afternoon" },
  { id: "p2", title: "Focus & Flow", cover: "https://picsum.photos/seed/pl2/300/300", playCount: "8.3K", songCount: 25, description: "Deep focus music for productivity" },
  { id: "p3", title: "Weekend Vibes", cover: "https://picsum.photos/seed/pl3/300/300", playCount: "23.1K", songCount: 45, description: "Perfect weekend soundtrack" },
  { id: "p4", title: "Late Night Jazz", cover: "https://picsum.photos/seed/pl4/300/300", playCount: "6.7K", songCount: 20, description: "Smooth jazz for the night" },
  { id: "p5", title: "Morning Energy", cover: "https://picsum.photos/seed/pl5/300/300", playCount: "15.2K", songCount: 35, description: "Start your day right" },
  { id: "p6", title: "Indie Discoveries", cover: "https://picsum.photos/seed/pl6/300/300", playCount: "9.8K", songCount: 28, description: "Hidden indie gems" },
];

export const newReleases: Playlist[] = [
  { id: "n1", title: "Midnight Waves", cover: "https://picsum.photos/seed/new1/300/300", playCount: "5.2K", songCount: 12 },
  { id: "n2", title: "Amber Skies", cover: "https://picsum.photos/seed/new2/300/300", playCount: "3.8K", songCount: 10 },
  { id: "n3", title: "City Lights", cover: "https://picsum.photos/seed/new3/300/300", playCount: "7.1K", songCount: 14 },
  { id: "n4", title: "Woodland Tales", cover: "https://picsum.photos/seed/new4/300/300", playCount: "2.9K", songCount: 8 },
];

export const genres = [
  { id: "g1", name: "Pop", color: "#E8734A" },
  { id: "g2", name: "R&B", color: "#5B7DB1" },
  { id: "g3", name: "Hip-Hop", color: "#4CAF7D" },
  { id: "g4", name: "Electronic", color: "#7B9ACE" },
  { id: "g5", name: "Rock", color: "#E05252" },
  { id: "g6", name: "Jazz", color: "#E8A94A" },
  { id: "g7", name: "Classical", color: "#3D5F8F" },
  { id: "g8", name: "Indie", color: "#9EAAB8" },
  { id: "g9", name: "Lo-Fi", color: "#6B7B8F" },
  { id: "g10", name: "Acoustic", color: "#7B9ACE" },
];

export const trendingCharts = [
  { id: "c1", title: "Top 50 Global", cover: "https://picsum.photos/seed/chart1/300/300", description: "Most played worldwide" },
  { id: "c2", title: "Viral Hits", cover: "https://picsum.photos/seed/chart2/300/300", description: "Trending on social media" },
  { id: "c3", title: "New Music Friday", cover: "https://picsum.photos/seed/chart3/300/300", description: "Fresh releases this week" },
];

export const userPlaylists: Playlist[] = [
  { id: "up1", title: "My Favorites", cover: "https://picsum.photos/seed/mypl1/300/300", playCount: "328", songCount: 86 },
  { id: "up2", title: "Workout Mix", cover: "https://picsum.photos/seed/mypl2/300/300", playCount: "142", songCount: 42 },
  { id: "up3", title: "Road Trip", cover: "https://picsum.photos/seed/mypl3/300/300", playCount: "95", songCount: 33 },
];

export const recentlyPlayed: Song[] = hotSongs.slice(0, 5);

export const lyrics = [
  { time: 0, text: "Standing in the starlight" },
  { time: 8, text: "Feeling the breeze so right" },
  { time: 16, text: "Every note takes flight" },
  { time: 24, text: "Dancing through the night" },
  { time: 32, text: "" },
  { time: 36, text: "Melodies paint the sky" },
  { time: 44, text: "As the world goes by" },
  { time: 52, text: "Lost in the sound" },
  { time: 60, text: "Where peace is found" },
  { time: 68, text: "" },
  { time: 72, text: "Starlight serenade" },
  { time: 80, text: "A song that never fades" },
  { time: 88, text: "In this moment we stay" },
  { time: 96, text: "Forever and a day" },
];

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  artwork?: string;
  duration?: number;
}

// Mock MP3 files - In real app, replace URLs with local file paths
export const MUSIC_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Chill Vibes',
    artist: 'Relaxing Artist',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    artwork: 'https://via.placeholder.com/300x300.png?text=Chill+Vibes',
    duration: 180,
  },
  {
    id: '2',
    title: 'Electronic Dreams',
    artist: 'Synth Master',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    artwork: 'https://via.placeholder.com/300x300.png?text=Electronic+Dreams',
    duration: 210,
  },
  {
    id: '3',
    title: 'Acoustic Journey',
    artist: 'Guitar Hero',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    artwork: 'https://via.placeholder.com/300x300.png?text=Acoustic+Journey',
    duration: 195,
  },
  {
    id: '4',
    title: 'Jazz Fusion',
    artist: 'Smooth Operator',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    artwork: 'https://via.placeholder.com/300x300.png?text=Jazz+Fusion',
    duration: 240,
  },
  {
    id: '5',
    title: 'Rock Anthem',
    artist: 'Power Band',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    artwork: 'https://via.placeholder.com/300x300.png?text=Rock+Anthem',
    duration: 220,
  },
  {
    id: '6',
    title: 'Indie Pop',
    artist: 'Alternative Sound',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    artwork: 'https://via.placeholder.com/300x300.png?text=Indie+Pop',
    duration: 175,
  },
  {
    id: '7',
    title: 'Hip Hop Beat',
    artist: 'Rap Master',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    artwork: 'https://via.placeholder.com/300x300.png?text=Hip+Hop+Beat',
    duration: 200,
  },
  {
    id: '8',
    title: 'Classical Symphony',
    artist: 'Orchestra',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    artwork: 'https://via.placeholder.com/300x300.png?text=Classical+Symphony',
    duration: 300,
  },
];

// Function to get 5 random tracks
export const getRandomTracks = (count: number = 5): Track[] => {
  const shuffled = [...MUSIC_TRACKS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

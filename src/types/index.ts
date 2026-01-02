import {Track} from '../data/musicData';

export type {Track};

export interface PlayerState {
  isPlaying: boolean;
  currentTrack: Track | null;
  position: number;
  duration: number;
  isLoading: boolean;
}

export interface PlaybackControls {
  play: () => Promise<void>;
  pause: () => Promise<void>;
  stop: () => Promise<void>;
  next: () => Promise<void>;
  previous: () => Promise<void>;
  seekTo: (position: number) => Promise<void>;
  setQueue: (tracks: Track[]) => Promise<void>;
  playTrack: (track: Track) => Promise<void>;
}

import TrackPlayer, {
  Capability,
  RepeatMode,
  State,
} from 'react-native-track-player';
import {Track} from '../types';

class MusicPlayerService {
  private static instance: MusicPlayerService;
  private isInitialized = false;

  public static getInstance(): MusicPlayerService {
    if (!MusicPlayerService.instance) {
      MusicPlayerService.instance = new MusicPlayerService();
    }
    return MusicPlayerService.instance;
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) {
      return;
    }

    try {
      await TrackPlayer.setupPlayer({});

      await TrackPlayer.updateOptions({
        capabilities: [
          Capability.Play,
          Capability.Pause,
          Capability.SkipToNext,
          Capability.SkipToPrevious,
          Capability.Stop,
          Capability.SeekTo,
        ],
        compactCapabilities: [
          Capability.Play,
          Capability.Pause,
          Capability.SkipToNext,
          Capability.SkipToPrevious,
        ],
        progressUpdateEventInterval: 2,
      });

      await TrackPlayer.setRepeatMode(RepeatMode.Off);
      this.isInitialized = true;
    } catch (error) {
      console.error('Failed to initialize TrackPlayer:', error);
    }
  }

  async addTracks(tracks: Track[]): Promise<void> {
    try {
      await TrackPlayer.reset();
      await TrackPlayer.add(tracks);
    } catch (error) {
      console.error('Failed to add tracks:', error);
    }
  }

  async play(): Promise<void> {
    try {
      await TrackPlayer.play();
    } catch (error) {
      console.error('Failed to play:', error);
    }
  }

  async pause(): Promise<void> {
    try {
      await TrackPlayer.pause();
    } catch (error) {
      console.error('Failed to pause:', error);
    }
  }

  async stop(): Promise<void> {
    try {
      await TrackPlayer.stop();
    } catch (error) {
      console.error('Failed to stop:', error);
    }
  }

  async skipToNext(): Promise<void> {
    try {
      await TrackPlayer.skipToNext();
    } catch (error) {
      console.error('Failed to skip to next:', error);
    }
  }

  async skipToPrevious(): Promise<void> {
    try {
      await TrackPlayer.skipToPrevious();
    } catch (error) {
      console.error('Failed to skip to previous:', error);
    }
  }

  async seekTo(position: number): Promise<void> {
    try {
      await TrackPlayer.seekTo(position);
    } catch (error) {
      console.error('Failed to seek:', error);
    }
  }

  async getPosition(): Promise<number> {
    try {
      return await TrackPlayer.getPosition();
    } catch (error) {
      console.error('Failed to get position:', error);
      return 0;
    }
  }

  async getDuration(): Promise<number> {
    try {
      return await TrackPlayer.getDuration();
    } catch (error) {
      console.error('Failed to get duration:', error);
      return 0;
    }
  }

  async getState(): Promise<State> {
    try {
      return await TrackPlayer.getState();
    } catch (error) {
      console.error('Failed to get state:', error);
      return State.None;
    }
  }

  async getCurrentTrack(): Promise<number | null> {
    try {
      return await TrackPlayer.getCurrentTrack();
    } catch (error) {
      console.error('Failed to get current track:', error);
      return null;
    }
  }

  async getTrack(index: number): Promise<Track | null> {
    try {
      const track = await TrackPlayer.getTrack(index);
      return track as Track;
    } catch (error) {
      console.error('Failed to get track:', error);
      return null;
    }
  }

  async skipToTrack(trackIndex: number): Promise<void> {
    try {
      await TrackPlayer.skip(trackIndex);
      await TrackPlayer.play();
    } catch (error) {
      console.error('Failed to skip to track:', error);
    }
  }
}

export default MusicPlayerService.getInstance();

import {useState, useEffect, useCallback} from 'react';
import TrackPlayer, {
  State,
  Event,
  useTrackPlayerEvents,
} from 'react-native-track-player';
import {Track, PlayerState, PlaybackControls} from '../types';
import MusicPlayerService from '../services/MusicPlayerService';

const useMusicPlayer = (): PlayerState & PlaybackControls => {
  const [playerState, setPlayerState] = useState<PlayerState>({
    isPlaying: false,
    currentTrack: null,
    position: 0,
    duration: 0,
    isLoading: false,
  });

  const [currentQueue, setCurrentQueue] = useState<Track[]>([]);

  // Listen to track player events
  useTrackPlayerEvents(
    [Event.PlaybackState, Event.PlaybackTrackChanged],
    async event => {
      if (event.type === Event.PlaybackState) {
        const state = await MusicPlayerService.getState();
        setPlayerState(prev => ({
          ...prev,
          isPlaying: state === State.Playing,
          isLoading: state === State.Buffering || state === State.Loading,
        }));
      }

      if (event.type === Event.PlaybackTrackChanged) {
        const trackIndex = await MusicPlayerService.getCurrentTrack();
        if (trackIndex !== null) {
          const track = await MusicPlayerService.getTrack(trackIndex);
          const duration = await MusicPlayerService.getDuration();
          setPlayerState(prev => ({
            ...prev,
            currentTrack: track,
            duration,
            position: 0,
          }));
        }
      }
    },
  );

  // Update position every second when playing
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (playerState.isPlaying) {
      interval = setInterval(async () => {
        const position = await MusicPlayerService.getPosition();
        setPlayerState(prev => ({...prev, position}));
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [playerState.isPlaying]);

  const play = useCallback(async () => {
    await MusicPlayerService.play();
  }, []);

  const pause = useCallback(async () => {
    await MusicPlayerService.pause();
  }, []);

  const stop = useCallback(async () => {
    await MusicPlayerService.stop();
  }, []);

  const next = useCallback(async () => {
    await MusicPlayerService.skipToNext();
  }, []);

  const previous = useCallback(async () => {
    await MusicPlayerService.skipToPrevious();
  }, []);

  const seekTo = useCallback(async (position: number) => {
    await MusicPlayerService.seekTo(position);
    setPlayerState(prev => ({...prev, position}));
  }, []);

  const setQueue = useCallback(async (tracks: Track[]) => {
    await MusicPlayerService.addTracks(tracks);
    setCurrentQueue(tracks);
  }, []);

  const playTrack = useCallback(
    async (track: Track) => {
      const trackIndex = currentQueue.findIndex(t => t.id === track.id);
      if (trackIndex !== -1) {
        await MusicPlayerService.skipToTrack(trackIndex);
      } else {
        // If track is not in current queue, create a new queue with this track
        await setQueue([track]);
        await play();
      }
    },
    [currentQueue, play, setQueue],
  );

  return {
    ...playerState,
    play,
    pause,
    stop,
    next,
    previous,
    seekTo,
    setQueue,
    playTrack,
  };
};

export default useMusicPlayer;

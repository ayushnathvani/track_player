import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {Track} from '../types';
import {getRandomTracks} from '../data/musicData';
import TrackItem from '../components/TrackItem';
import NowPlaying from '../components/NowPlaying';
import PlayerControls from '../components/PlayerControls';
import useMusicPlayer from '../hooks/useMusicPlayer';

const HomeScreen: React.FC = () => {
  const [randomTracks, setRandomTracks] = useState<Track[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showNowPlaying, setShowNowPlaying] = useState(false);

  const {
    currentTrack,
    isPlaying,
    position,
    duration,
    isLoading,
    play,
    pause,
    next,
    previous,
    seekTo,
    setQueue,
    playTrack,
  } = useMusicPlayer();

  useEffect(() => {
    loadRandomTracks();
  }, []);

  useEffect(() => {
    // Show now playing screen when a track is playing
    setShowNowPlaying(!!currentTrack);
  }, [currentTrack]);

  const loadRandomTracks = async () => {
    setRefreshing(true);
    try {
      const tracks = getRandomTracks(5);
      setRandomTracks(tracks);
      await setQueue(tracks);
    } catch (error) {
      console.error('Failed to load tracks:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleTrackPress = async (track: Track) => {
    await playTrack(track);
  };

  const handleRefresh = () => {
    loadRandomTracks();
  };

  const renderTrackItem = ({item}: {item: Track}) => (
    <TrackItem
      track={item}
      onPress={handleTrackPress}
      isPlaying={currentTrack?.id === item.id && isPlaying}
    />
  );

  if (showNowPlaying && currentTrack) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => setShowNowPlaying(false)}
            style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Now Playing</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.nowPlayingContainer}>
          <NowPlaying
            track={currentTrack}
            position={position}
            duration={duration}
            onSeek={seekTo}
          />

          <PlayerControls
            isPlaying={isPlaying}
            onPlay={play}
            onPause={pause}
            onNext={next}
            onPrevious={previous}
            disabled={isLoading}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Music</Text>
        <TouchableOpacity onPress={handleRefresh} style={styles.refreshButton}>
          <Text style={styles.refreshButtonText}>🔄</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>5 Random Tracks</Text>

      <FlatList
        data={randomTracks}
        renderItem={renderTrackItem}
        keyExtractor={item => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />

      {/* Mini Player */}
      {currentTrack && !showNowPlaying && (
        <TouchableOpacity
          style={styles.miniPlayer}
          onPress={() => setShowNowPlaying(true)}>
          <View style={styles.miniPlayerContent}>
            <View style={styles.miniPlayerInfo}>
              <Text style={styles.miniPlayerTitle} numberOfLines={1}>
                {currentTrack.title}
              </Text>
              <Text style={styles.miniPlayerArtist} numberOfLines={1}>
                {currentTrack.artist}
              </Text>
            </View>
            <TouchableOpacity
              onPress={e => {
                e.stopPropagation();
                isPlaying ? pause() : play();
              }}
              style={styles.miniPlayerButton}>
              <Text style={styles.miniPlayerButtonText}>
                {isPlaying ? '⏸' : '▶️'}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  refreshButton: {
    padding: 8,
  },
  refreshButtonText: {
    fontSize: 20,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    color: '#2196f3',
  },
  placeholder: {
    width: 40,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginHorizontal: 20,
    marginVertical: 16,
  },
  listContainer: {
    paddingBottom: 100,
  },
  nowPlayingContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  miniPlayer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  miniPlayerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  miniPlayerInfo: {
    flex: 1,
    marginRight: 12,
  },
  miniPlayerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  miniPlayerArtist: {
    fontSize: 14,
    color: '#666',
  },
  miniPlayerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2196f3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  miniPlayerButtonText: {
    fontSize: 16,
    color: '#fff',
  },
});

export default HomeScreen;

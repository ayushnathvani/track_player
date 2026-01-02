import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {Track} from '../types';

interface TrackItemProps {
  track: Track;
  onPress: (track: Track) => void;
  isPlaying?: boolean;
}

const {width} = Dimensions.get('window');

const TrackItem: React.FC<TrackItemProps> = ({
  track,
  onPress,
  isPlaying = false,
}) => {
  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <TouchableOpacity
      style={[styles.container, isPlaying && styles.playingContainer]}
      onPress={() => onPress(track)}>
      <Image source={{uri: track.artwork}} style={styles.artwork} />
      <View style={styles.info}>
        <Text
          style={[styles.title, isPlaying && styles.playingText]}
          numberOfLines={1}>
          {track.title}
        </Text>
        <Text
          style={[styles.artist, isPlaying && styles.playingArtist]}
          numberOfLines={1}>
          {track.artist}
        </Text>
      </View>
      <View style={styles.duration}>
        <Text style={[styles.durationText, isPlaying && styles.playingText]}>
          {track.duration ? formatDuration(track.duration) : '--:--'}
        </Text>
        {isPlaying && (
          <View style={styles.playingIndicator}>
            <View style={styles.playingBar} />
            <View style={styles.playingBar} />
            <View style={styles.playingBar} />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  playingContainer: {
    backgroundColor: '#e3f2fd',
    borderColor: '#2196f3',
    borderWidth: 1,
  },
  artwork: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  info: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  artist: {
    fontSize: 14,
    color: '#666',
  },
  playingText: {
    color: '#2196f3',
  },
  playingArtist: {
    color: '#1976d2',
  },
  duration: {
    alignItems: 'center',
  },
  durationText: {
    fontSize: 12,
    color: '#999',
  },
  playingIndicator: {
    flexDirection: 'row',
    marginTop: 4,
  },
  playingBar: {
    width: 3,
    height: 12,
    backgroundColor: '#2196f3',
    marginHorizontal: 1,
    borderRadius: 1,
  },
});

export default TrackItem;

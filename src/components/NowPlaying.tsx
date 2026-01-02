import React from 'react';
import {View, Text, Image, StyleSheet, Dimensions} from 'react-native';
import Slider from '@react-native-community/slider';
import {Track} from '../types';

interface NowPlayingProps {
  track: Track | null;
  position: number;
  duration: number;
  onSeek: (value: number) => void;
}

const {width} = Dimensions.get('window');

const NowPlaying: React.FC<NowPlayingProps> = ({
  track,
  position,
  duration,
  onSeek,
}) => {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!track) {
    return (
      <View style={styles.container}>
        <View style={styles.placeholderArtwork}>
          <Text style={styles.placeholderText}>🎵</Text>
        </View>
        <Text style={styles.placeholderTitle}>No track selected</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={{uri: track.artwork}} style={styles.artwork} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {track.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {track.artist}
        </Text>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{formatTime(position)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={duration}
          value={position}
          onValueChange={onSeek}
          minimumTrackTintColor="#2196f3"
          maximumTrackTintColor="#e0e0e0"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  artwork: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  placeholderArtwork: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  placeholderText: {
    fontSize: 48,
    color: '#ccc',
  },
  info: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  placeholderTitle: {
    fontSize: 18,
    color: '#999',
    textAlign: 'center',
  },
  artist: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
  },
  progressContainer: {
    width: '100%',
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  timeText: {
    fontSize: 14,
    color: '#666',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderThumb: {
    backgroundColor: '#2196f3',
    width: 20,
    height: 20,
  },
});

export default NowPlaying;

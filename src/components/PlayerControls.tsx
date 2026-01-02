import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Animated} from 'react-native';

interface PlayerControlsProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  disabled?: boolean;
}

const PlayerControls: React.FC<PlayerControlsProps> = ({
  isPlaying,
  onPlay,
  onPause,
  onNext,
  onPrevious,
  disabled = false,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          styles.secondaryButton,
          disabled && styles.disabled,
        ]}
        onPress={onPrevious}
        disabled={disabled}>
        <Text style={[styles.buttonText, styles.secondaryButtonText]}>⏮</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          styles.primaryButton,
          disabled && styles.disabled,
        ]}
        onPress={isPlaying ? onPause : onPlay}
        disabled={disabled}>
        <Text style={styles.primaryButtonText}>{isPlaying ? '⏸' : '▶️'}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          styles.secondaryButton,
          disabled && styles.disabled,
        ]}
        onPress={onNext}
        disabled={disabled}>
        <Text style={[styles.buttonText, styles.secondaryButtonText]}>⏭</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  primaryButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2196f3',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  secondaryButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f5f5f5',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  primaryButtonText: {
    fontSize: 24,
    color: '#fff',
  },
  secondaryButtonText: {
    color: '#333',
  },
  disabled: {
    opacity: 0.5,
  },
});

export default PlayerControls;

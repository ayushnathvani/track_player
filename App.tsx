import React, {useEffect} from 'react';
import {SafeAreaView, StatusBar} from 'react-native';
import MusicPlayerService from './src/services/MusicPlayerService';
import HomeScreen from './src/screens/HomeScreen';

function App(): React.JSX.Element {
  useEffect(() => {
    // Initialize the music player service when the app starts
    const initializePlayer = async () => {
      try {
        await MusicPlayerService.initialize();
      } catch (error) {
        console.error('Failed to initialize music player:', error);
      }
    };

    initializePlayer();

    // Cleanup when app unmounts
    return () => {
      // TrackPlayer cleanup if needed
    };
  }, []);

  return (
    <SafeAreaView style={{flex: 1}}>
      <StatusBar barStyle="dark-content" />
      <HomeScreen />
    </SafeAreaView>
  );
}

export default App;

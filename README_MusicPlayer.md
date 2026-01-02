# Music Player App

A React Native music player app with background playback support, built using `react-native-track-player`. The app features a Spotify-like interface with notification controls and background music playback.

## Features

- 🎵 **Home Page with Random Tracks**: Displays 5 random MP3 tracks on the home page
- 🎮 **Intuitive Music Controls**: Play, pause, next, previous, and seek functionality
- 🎨 **Beautiful UI**: Clean, modern interface with track artwork and progress bars
- 🔄 **Background Playback**: Music continues playing when the app is minimized
- 📱 **Notification Controls**: Control music from the notification panel (like Spotify)
- ⚡ **Atomic Architecture**: Well-organized folder structure for maintainability
- 🔀 **Random Track Selection**: Refresh to get 5 new random tracks

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Install iOS Dependencies** (iOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Install Additional Required Packages**
   ```bash
   npm install @react-native-community/slider
   # or
   yarn add @react-native-community/slider
   ```

## Running the App

### Android
```bash
npx react-native run-android
```

### iOS
```bash
npx react-native run-ios
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── TrackItem.tsx   # Individual track display component
│   ├── PlayerControls.tsx # Music playback controls
│   └── NowPlaying.tsx  # Full-screen now playing view
├── screens/            # App screens
│   └── HomeScreen.tsx  # Main home screen
├── services/           # Business logic and external services
│   ├── MusicPlayerService.ts # TrackPlayer wrapper service
│   └── playbackService.ts   # Background playback service
├── hooks/              # Custom React hooks
│   └── useMusicPlayer.ts    # Music player state management
├── types/              # TypeScript type definitions
│   └── index.ts        # App-wide type definitions
└── data/               # Static data and mock files
    └── musicData.ts    # Sample music tracks data
```

## Key Components

### HomeScreen
- Displays 5 random tracks from the music library
- Features pull-to-refresh for new random selection
- Includes mini player at the bottom when music is playing
- Tap mini player to open full-screen now playing view

### TrackItem Component
- Shows track artwork, title, artist, and duration
- Visual indicator when track is currently playing
- Tap to play the selected track

### NowPlaying Component
- Full-screen music player interface
- Large album artwork display
- Progress bar with seek functionality
- Track information display

### PlayerControls Component
- Previous, play/pause, and next buttons
- Responsive design with visual feedback
- Disabled state when loading

## Usage Instructions

1. **Launch the App**: The home screen displays 5 random tracks
2. **Play Music**: Tap any track to start playing
3. **Control Playback**: Use the mini player or full-screen controls
4. **Background Mode**: Minimize the app - music continues playing
5. **Notification Controls**: Control music from your phone's notification panel
6. **Refresh Tracks**: Pull down on the home screen to get 5 new random tracks

## Background Playback Setup

The app is configured for background playback with:

### Android Configuration
- `WAKE_LOCK` permission for keeping music playing
- `FOREGROUND_SERVICE` permission for background service
- Music service registration in `AndroidManifest.xml`

### iOS Configuration
- `audio` background mode enabled
- `background-processing` capability
- Music usage description in `Info.plist`

## Dependencies

- **react-native**: ^0.76.0
- **react-native-track-player**: ^4.1.2
- **@react-native-community/slider**: ^4.4.2

## Troubleshooting

### Common Issues

1. **Music not playing**: Ensure you have internet connection for streaming sample tracks
2. **Background playback not working**: Check that background modes are properly configured
3. **iOS build issues**: Run `pod install` in the ios directory
4. **Metro bundler issues**: Clear cache with `npx react-native start --reset-cache`

## Development Commands

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS  
npm run ios

# Clear cache
npx react-native start --reset-cache
```

This music player app demonstrates a complete implementation of background audio playback in React Native with a modern, user-friendly interface similar to popular music streaming apps.
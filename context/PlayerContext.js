// Spotify Clone - Player Context
// Manages global audio player state using Expo AV

import React, { createContext, useState, useContext, useCallback, useRef } from 'react';
import { Audio } from 'expo-av';

// Create Player Context
const PlayerContext = createContext();

// Player Provider Component
export function PlayerProvider({ children }) {
  // Audio object reference
  const soundObject = useRef(null);
  
  // Player state
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1.0);
  const [queue, setQueue] = useState([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [isShuffleOn, setIsShuffleOn] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // 'off', 'all', 'one'
  const [isLoading, setIsLoading] = useState(false);
  const [showFullPlayer, setShowFullPlayer] = useState(false);

  // Initialize audio session
  const initAudioSession = async () => {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
    } catch (error) {
      console.error('Audio session init error:', error);
    }
  };

  // Play a track
  const playTrack = useCallback(async (track, trackQueue = null) => {
    try {
      setIsLoading(true);
      
      // Initialize audio session on first play
      await initAudioSession();
      
      // Unload previous sound if exists
      if (soundObject.current) {
        await soundObject.current.unloadAsync();
      }
      
      // Create new sound object
      const { sound } = await Audio.Sound.createAsync(
        { uri: track.audioUrl || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
        { shouldPlay: true, volume: volume },
        onPlaybackStatusUpdate
      );
      
      soundObject.current = sound;
      setCurrentTrack(track);
      setIsPlaying(true);
      
      // Set queue if provided
      if (trackQueue) {
        setQueue(trackQueue);
        const index = trackQueue.findIndex(t => t.id === track.id);
        setQueueIndex(index >= 0 ? index : 0);
      }
      
      setIsLoading(false);
      return { success: true };
    } catch (error) {
      console.error('Play track error:', error);
      setIsLoading(false);
      return { success: false, error: 'Failed to play track.' };
    }
  }, [volume]);

  // Playback status update handler
  const onPlaybackStatusUpdate = useCallback((status) => {
    if (status.isLoaded) {
      setPosition(status.positionMillis);
      setDuration(status.durationMillis || 0);
      setIsPlaying(status.isPlaying);
      
      // Track finished playing
      if (status.didJustFinish) {
        handleTrackFinished();
      }
    }
  }, []);

  // Handle track finished
  const handleTrackFinished = async () => {
    if (repeatMode === 'one') {
      // Repeat current track
      await seekTo(0);
      await resume();
    } else if (queueIndex < queue.length - 1 || repeatMode === 'all') {
      // Play next track
      await next();
    } else {
      // Stop playback
      setIsPlaying(false);
      setPosition(0);
    }
  };

  // Pause playback
  const pause = useCallback(async () => {
    try {
      if (soundObject.current) {
        await soundObject.current.pauseAsync();
        setIsPlaying(false);
      }
    } catch (error) {
      console.error('Pause error:', error);
    }
  }, []);

  // Resume playback
  const resume = useCallback(async () => {
    try {
      if (soundObject.current) {
        await soundObject.current.playAsync();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Resume error:', error);
    }
  }, []);

  // Toggle play/pause
  const togglePlayPause = useCallback(async () => {
    if (isPlaying) {
      await pause();
    } else {
      await resume();
    }
  }, [isPlaying, pause, resume]);

  // Play next track
  const next = useCallback(async () => {
    if (queue.length === 0) return;
    
    let nextIndex;
    if (isShuffleOn) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else {
      nextIndex = queueIndex + 1;
      if (nextIndex >= queue.length) {
        if (repeatMode === 'all') {
          nextIndex = 0;
        } else {
          return;
        }
      }
    }
    
    const nextTrack = queue[nextIndex];
    if (nextTrack) {
      await playTrack(nextTrack, queue);
      setQueueIndex(nextIndex);
    }
  }, [queue, queueIndex, isShuffleOn, repeatMode, playTrack]);

  // Play previous track
  const previous = useCallback(async () => {
    if (queue.length === 0) return;
    
    // If more than 3 seconds into track, restart it
    if (position > 3000) {
      await seekTo(0);
      return;
    }
    
    let prevIndex = queueIndex - 1;
    if (prevIndex < 0) {
      if (repeatMode === 'all') {
        prevIndex = queue.length - 1;
      } else {
        return;
      }
    }
    
    const prevTrack = queue[prevIndex];
    if (prevTrack) {
      await playTrack(prevTrack, queue);
      setQueueIndex(prevIndex);
    }
  }, [queue, queueIndex, position, repeatMode, playTrack]);

  // Seek to position
  const seekTo = useCallback(async (positionMs) => {
    try {
      if (soundObject.current) {
        await soundObject.current.setPositionAsync(positionMs);
        setPosition(positionMs);
      }
    } catch (error) {
      console.error('Seek error:', error);
    }
  }, []);

  // Set volume
  const setVolumeLevel = useCallback(async (newVolume) => {
    try {
      const clampedVolume = Math.max(0, Math.min(1, newVolume));
      if (soundObject.current) {
        await soundObject.current.setVolumeAsync(clampedVolume);
      }
      setVolume(clampedVolume);
    } catch (error) {
      console.error('Volume error:', error);
    }
  }, []);

  // Toggle shuffle
  const toggleShuffle = useCallback(() => {
    setIsShuffleOn(prev => !prev);
  }, []);

  // Toggle repeat mode
  const toggleRepeat = useCallback(() => {
    setRepeatMode(prev => {
      if (prev === 'off') return 'all';
      if (prev === 'all') return 'one';
      return 'off';
    });
  }, []);

  // Set queue
  const setTrackQueue = useCallback((newQueue, startIndex = 0) => {
    setQueue(newQueue);
    setQueueIndex(startIndex);
  }, []);

  // Add to queue
  const addToQueue = useCallback((track) => {
    setQueue(prev => [...prev, track]);
  }, []);

  // Remove from queue
  const removeFromQueue = useCallback((index) => {
    setQueue(prev => {
      const newQueue = [...prev];
      newQueue.splice(index, 1);
      return newQueue;
    });
    
    // Adjust queue index if needed
    if (index < queueIndex) {
      setQueueIndex(prev => prev - 1);
    }
  }, [queueIndex]);

  // Clear queue
  const clearQueue = useCallback(() => {
    setQueue([]);
    setQueueIndex(0);
  }, []);

  // Toggle full player visibility
  const toggleFullPlayer = useCallback(() => {
    setShowFullPlayer(prev => !prev);
  }, []);

  // Open full player
  const openFullPlayer = useCallback(() => {
    setShowFullPlayer(true);
  }, []);

  // Close full player
  const closeFullPlayer = useCallback(() => {
    setShowFullPlayer(false);
  }, []);

  // Format duration (ms to mm:ss)
  const formatDuration = (ms) => {
    if (!ms) return '0:00';
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Context value
  const value = {
    // State
    currentTrack,
    isPlaying,
    position,
    duration,
    volume,
    queue,
    queueIndex,
    isShuffleOn,
    repeatMode,
    isLoading,
    showFullPlayer,
    
    // Actions
    playTrack,
    pause,
    resume,
    togglePlayPause,
    next,
    previous,
    seekTo,
    setVolume: setVolumeLevel,
    toggleShuffle,
    toggleRepeat,
    setTrackQueue,
    addToQueue,
    removeFromQueue,
    clearQueue,
    toggleFullPlayer,
    openFullPlayer,
    closeFullPlayer,
    
    // Helpers
    formatDuration,
    progress: duration > 0 ? position / duration : 0,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
}

// Custom hook to use player context
export function usePlayer() {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}

export default PlayerContext;

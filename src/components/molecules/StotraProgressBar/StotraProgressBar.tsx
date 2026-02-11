import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  Pressable,
  GestureResponderEvent,
  Dimensions,
} from 'react-native';

const VadirajaIcon = require('../../../../assets/vadiraja_8bit.png');
const KrishnaIcon = require('../../../../assets/krishna_8bit.png');

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PROGRESS_BAR_WIDTH = SCREEN_WIDTH - 80; // Account for padding and icons
const ICON_SIZE = 36;

interface StotraProgressBarProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

export const StotraProgressBar: React.FC<StotraProgressBarProps> = ({
  currentTime,
  duration,
  onSeek,
}) => {
  const progress = duration > 0 ? currentTime / duration : 0;
  const vadirajaPosition = progress * (PROGRESS_BAR_WIDTH - ICON_SIZE);

  const handlePress = (event: GestureResponderEvent) => {
    const { locationX } = event.nativeEvent;
    const trackWidth = PROGRESS_BAR_WIDTH;
    const seekProgress = Math.max(0, Math.min(1, locationX / trackWidth));
    onSeek(seekProgress * duration);
  };

  return (
    <View style={styles.container}>
      {/* Progress Track */}
      <Pressable onPress={handlePress} style={styles.trackContainer}>
        {/* Background Track */}
        <View style={styles.track}>
          {/* Filled Track */}
          <View style={[styles.trackFilled, { width: `${progress * 100}%` }]} />
        </View>

        {/* Vadiraja Icon (moving) */}
        <Image
          source={VadirajaIcon}
          style={[
            styles.vadirajaIcon,
            { left: vadirajaPosition },
          ]}
          resizeMode="contain"
        />

        {/* Krishna Icon (at end) */}
        <Image
          source={KrishnaIcon}
          style={styles.krishnaIcon}
          resizeMode="contain"
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  trackContainer: {
    height: 48,
    justifyContent: 'center',
    position: 'relative',
  },
  track: {
    height: 8,
    backgroundColor: '#E8D48A',
    borderRadius: 4,
    overflow: 'hidden',
    marginHorizontal: ICON_SIZE / 2,
    position: 'relative',
  },
  trackFilled: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 4,
  },
  vadirajaIcon: {
    position: 'absolute',
    width: ICON_SIZE,
    height: ICON_SIZE,
    top: (48 - ICON_SIZE) / 2,
    zIndex: 10,
    // Add subtle shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  krishnaIcon: {
    position: 'absolute',
    right: 0,
    width: ICON_SIZE,
    height: ICON_SIZE,
    top: (48 - ICON_SIZE) / 2,
    zIndex: 5,
    opacity: 0.9,
  },
});

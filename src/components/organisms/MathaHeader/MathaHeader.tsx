import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

// Import images using relative paths from this file location
const logo = require('../../../../assets/logo.png');
const vishwottamaTeertharu = require('../../../../assets/Vishwothama_teertharu.png');
const vishwavallabhaTeertharu = require('../../../../assets/vishwavallabha_teertharu.jpg');

interface MathaHeaderProps {
  compact?: boolean;
}

export const MathaHeader: React.FC<MathaHeaderProps> = ({ compact = false }) => {
  const imageSize = compact ? 48 : 60;
  const logoSize = compact ? 56 : 68;

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        {/* Vishwothama Teertharu - Left */}
        <View style={styles.imageContainer}>
          <View style={[styles.imageCircle, { width: imageSize + 8, height: imageSize + 8 }]}>
            <Image
              source={vishwottamaTeertharu}
              style={[styles.swamiji, { width: imageSize, height: imageSize }]}
              resizeMode="cover"
            />
          </View>
        </View>
        
        {/* Logo - Center */}
        <View style={styles.logoContainer}>
          <Image
            source={logo}
            style={[styles.logo, { width: logoSize, height: logoSize }]}
            resizeMode="contain"
          />
        </View>
        
        {/* Vishwavallabha Teertharu - Right */}
        <View style={styles.imageContainer}>
          <View style={[styles.imageCircle, { width: imageSize + 8, height: imageSize + 8 }]}>
            <Image
              source={vishwavallabhaTeertharu}
              style={[styles.swamiji, { width: imageSize, height: imageSize }]}
              resizeMode="cover"
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFEF7',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imageContainer: {
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    flex: 1,
  },
  imageCircle: {
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#D4AF37',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF9E8',
  },
  logo: {
    borderRadius: 8,
  },
  swamiji: {
    borderRadius: 100,
  },
});

export default MathaHeader;

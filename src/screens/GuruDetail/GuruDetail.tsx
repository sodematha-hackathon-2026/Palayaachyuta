import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, Pressable, Text, StatusBar } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { GuruCardSlider } from '@/components/organisms/GuruCardSlider';
import type { Guru } from '@/data/paramparaData';

type GuruDetailRouteParams = {
  GuruDetail: {
    guru: Guru;
  };
};

export const GuruDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<GuruDetailRouteParams, 'GuruDetail'>>();
  const { guru: initialGuru } = route.params;
  const [currentGuru, setCurrentGuru] = useState(initialGuru);

  const handleGuruChange = (guru: Guru) => {
    setCurrentGuru(guru);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFEF7" />
      
      {/* Minimal Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={22} color="#3A2A1E" />
        </Pressable>
        
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {currentGuru.name}
          </Text>
          {currentGuru.nameKannada && (
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              {currentGuru.nameKannada}
            </Text>
          )}
        </View>
      </View>

      {/* Card Slider */}
      <GuruCardSlider 
        initialGuru={initialGuru} 
        onGuruChange={handleGuruChange} 
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFEF7',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E0D0',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5EFE0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6B5344',
    marginTop: 1,
  },
});

export default GuruDetailScreen;

import type { RootStackParamList } from '@/navigation/types';

import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useAuth } from '@/context/AuthContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { Paths } from '@/navigation/paths';
import { useTheme } from '@/theme';
import DrawerContent from '@/navigation/DrawerContent';

import { 
  Example, 
  Login, 
  Register,
  Splash,
  Startup,
  GuruDetailScreen,
  GalleryScreen,
  AlbumDetailScreen,
  ArtefactsScreen,
  ArtefactDetailScreen,
  RoomBookingScreen,
  SevasScreen,
  DevoteeFormScreen,
  BranchDirectoryScreen,
  YouthQuizScreen,
  QuizPlayScreen,
  DevoteeRegistrationScreen,
  ContactUsScreen,
  NewsListScreen,
  NewsDetailScreen,
  LibraryScreen,
  JapaCounterScreen,
  YatraPhotosScreen,
  TravelRoutesScreen,
  AkhyanaMandiraScreen,
  AppModeScreen,
  VidwatScreen,
  PontiffSancharaScreen,
} from '@/screens';
import { BottomTabNavigator } from '@/navigation/BottomTabNavigator';

const Stack = createStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator();

// Loading screen while checking auth state
function LoadingScreen() {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#D4AF37" />
    </View>
  );
}

// Main App Navigator with Drawer
function MainAppNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          width: '80%',
        },
      }}
    >
      <Drawer.Screen name="MainTabs" component={BottomTabNavigator} />
      <Drawer.Screen name="GuruDetail" component={GuruDetailScreen} />
      <Drawer.Screen name="Gallery" component={GalleryScreen} />
      <Drawer.Screen name="AlbumDetail" component={AlbumDetailScreen} />
      <Drawer.Screen name="Artefacts" component={ArtefactsScreen} />
      <Drawer.Screen name="ArtefactDetail" component={ArtefactDetailScreen} />
      <Drawer.Screen name="RoomBooking" component={RoomBookingScreen} />
      <Drawer.Screen name="Sevas" component={SevasScreen} />
      <Drawer.Screen name="DevoteeForm" component={DevoteeFormScreen} />
      <Drawer.Screen name="BranchDirectory" component={BranchDirectoryScreen} />
      <Drawer.Screen name="YouthQuiz" component={YouthQuizScreen} />
      <Drawer.Screen name="QuizPlay" component={QuizPlayScreen} />
      <Drawer.Screen name="DevoteeRegistration" component={DevoteeRegistrationScreen} />
      <Drawer.Screen name="ContactUs" component={ContactUsScreen} />
      <Drawer.Screen name="NewsList" component={NewsListScreen} />
      <Drawer.Screen name="NewsDetail" component={NewsDetailScreen} />
      <Drawer.Screen name="Library" component={LibraryScreen} />
      <Drawer.Screen name="JapaCounter" component={JapaCounterScreen} />
      <Drawer.Screen name="YatraPhotos" component={YatraPhotosScreen} />
      <Drawer.Screen name="TravelRoutes" component={TravelRoutesScreen} />
      <Drawer.Screen name="AkhyanaMandira" component={AkhyanaMandiraScreen} />
      <Drawer.Screen name="AppMode" component={AppModeScreen} />
      <Drawer.Screen name="Vidwat" component={VidwatScreen} />
      <Drawer.Screen name="PontiffSanchara" component={PontiffSancharaScreen} />
      <Drawer.Screen name={Paths.Example} component={Example} />
    </Drawer.Navigator>
  );
}

function ApplicationNavigator() {
  const { navigationTheme, variant } = useTheme();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [splashComplete, setSplashComplete] = useState(false);

  // Handle splash completion callback
  const handleSplashComplete = () => {
    setSplashComplete(true);
  };

  // Show loading while auth is being checked (after splash)
  if (splashComplete && authLoading) {
    return (
      <SafeAreaProvider>
        <LoadingScreen />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <NavigationContainer theme={navigationTheme}>
          <Stack.Navigator key={variant} screenOptions={{ headerShown: false }}>
            {!splashComplete ? (
              // Always show splash first
              <Stack.Screen name={Paths.Splash}>
                {(props) => <Splash {...props} onAnimationComplete={handleSplashComplete} />}
              </Stack.Screen>
            ) : isAuthenticated ? (
              // Authenticated - show main app with drawer
              <Stack.Screen name="App" component={MainAppNavigator} />
            ) : (
              // Not authenticated - show login and register
              <>
                <Stack.Screen component={Login} name={Paths.Login} />
                <Stack.Screen component={Register} name={Paths.Register} />
              </>
            )}
          </Stack.Navigator>
        </NavigationContainer>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
  },
});

export default ApplicationNavigator;

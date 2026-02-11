import React from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { Home, Panchanga, HistoryScreen, ProfileScreen } from '@/screens';
import { StotraListScreen, StotraDetailScreen, StotraPlayerScreen } from '@/screens/Stotra';
import { 
  LibraryScreen, 
  PublicationDetailScreen, 
  PravachanaPlayerScreen,
  PravachanaListScreen,
  PublicationsListScreen,
  ReferenceListScreen,
} from '@/screens/Library';

// Library Stack Navigator (includes Stotras)
const LibraryStack = createStackNavigator();

const LibraryStackNavigator = () => {
  return (
    <LibraryStack.Navigator screenOptions={{ headerShown: false }}>
      <LibraryStack.Screen name="LibraryMain" component={LibraryScreen} />
      <LibraryStack.Screen name="StotraList" component={StotraListScreen} />
      <LibraryStack.Screen name="StotraDetail" component={StotraDetailScreen} />
      <LibraryStack.Screen name="StotraPlayer" component={StotraPlayerScreen} />
      <LibraryStack.Screen name="PravachanaList" component={PravachanaListScreen} />
      <LibraryStack.Screen name="PravachanaPlayer" component={PravachanaPlayerScreen} />
      <LibraryStack.Screen name="PublicationsList" component={PublicationsListScreen} />
      <LibraryStack.Screen name="ReferenceList" component={ReferenceListScreen} />
      <LibraryStack.Screen name="PublicationDetail" component={PublicationDetailScreen} />
    </LibraryStack.Navigator>
  );
};

type TabParamList = {
  HomeTab: undefined;
  PanchangaTab: undefined;
  LibraryTab: undefined;
  HistoryTab: undefined;
  ProfileTab: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS: Record<string, string> = {
  HomeTab: 'home',
  PanchangaTab: 'calendar-month',
  LibraryTab: 'book-open-blank-variant',
  HistoryTab: 'book-open-page-variant',
  ProfileTab: 'account',
};

const renderTabIcon = (routeName: string, focused: boolean) => (
  <Icon 
    name={TAB_ICONS[routeName] || 'circle'} 
    size={24} 
    color={focused ? '#D4AF37' : '#8B7355'} 
  />
);

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => renderTabIcon(route.name, focused),
        tabBarActiveTintColor: '#D4AF37',
        tabBarInactiveTintColor: '#8B7355',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
      })}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={Home} 
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen 
        name="PanchangaTab" 
        component={Panchanga}
        options={{ tabBarLabel: 'Panchanga' }}
      />
      <Tab.Screen 
        name="LibraryTab" 
        component={LibraryStackNavigator}
        options={{ tabBarLabel: 'Library' }}
      />
      <Tab.Screen 
        name="HistoryTab" 
        component={HistoryScreen}
        options={{ tabBarLabel: 'History' }}
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFF9E8',
    borderTopWidth: 1,
    borderTopColor: '#E8D48A',
    paddingTop: 6,
    paddingBottom: 8,
    height: 60,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8B7355',
  },
});

export default BottomTabNavigator;

import React from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { Home, Panchanga, HistoryScreen, ProfileScreen } from '@/screens';
import { StotraListScreen, StotraDetailScreen } from '@/screens/Stotra';

// Stotra Stack Navigator
const StotraStack = createStackNavigator();

const StotraStackNavigator = () => {
  return (
    <StotraStack.Navigator screenOptions={{ headerShown: false }}>
      <StotraStack.Screen name="StotraList" component={StotraListScreen} />
      <StotraStack.Screen name="StotraDetail" component={StotraDetailScreen} />
    </StotraStack.Navigator>
  );
};

type TabParamList = {
  HomeTab: undefined;
  PanchangaTab: undefined;
  StotraTab: undefined;
  HistoryTab: undefined;
  ProfileTab: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS: Record<string, string> = {
  HomeTab: 'home',
  PanchangaTab: 'calendar-month',
  StotraTab: 'script-text',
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
        name="StotraTab" 
        component={StotraStackNavigator}
        options={{ tabBarLabel: 'Stotras' }}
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

import React, { useEffect } from 'react';
import { StatusBar, Linking, StyleSheet, View, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { GameProvider } from './src/context/GameContext';
import { navigationRef, replace } from './navigationRef';

import PreviewScreen from './src/screens/PreviewScreen';
import HomeScreen from './src/screens/HomeScreen';
import CreateScreen from './src/screens/CreateScreen';
import CategoryScreen from './src/screens/CategoryScreen';
import StudyScreen from './src/screens/StudyScreen';
import SelectCategoryScreen from './src/screens/SelectCategoryScreen';
import CongratsScreen from './src/screens/CongratsScreen';
import CardsScreen from './src/screens/CardsScreen';
import CardDetailsScreen from './src/screens/CardDetailsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AboutScreen from './src/screens/AboutScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const info = require("./assets/tab/info.png");
const home = require("./assets/tab/home.png");
const settings = require("./assets/tab/settings.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconTintColor = focused ? "#1241A2" : "#3471aeff";

          if (route.name === "HomeTab") {
            icon = home;
          } else if (route.name === "Settings") {
            icon = settings;
          } else if (route.name === "About") {
            icon = info;
          } 
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { tintColor: iconTintColor }]} />
            </View>
          );
        },
        tabBarStyle: {
          height: 80,
          backgroundColor: 'transparent', 
          position: 'absolute',           
          borderTopWidth: 0,              
          elevation: 0,                   
          shadowOpacity: 0,          
        },
      })}
    >
      <Tab.Screen name="About" component={AboutScreen} options={{ headerShown: false, tabBarLabel: 'About' }} />
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false, tabBarLabel: 'Home' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false, tabBarLabel: 'Settings' }} />
    </Tab.Navigator>
  );
};

export default function App() {
  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;
      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };

    Linking.getInitialURL().then(handleDeepLink);
    const subscription = Linking.addEventListener('url', ({ url }) => handleDeepLink(url));
    return () => subscription.remove();
  }, []);

  return (
    <GameProvider>
      <NavigationContainer ref={navigationRef}>
        <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Preview" component={PreviewScreen} />
          <Stack.Screen name="Home" component={TabNavigator} />
          <Stack.Screen name="Create" component={CreateScreen} />
          <Stack.Screen name="Category" component={CategoryScreen} />
          <Stack.Screen name="Study" component={StudyScreen} />
          <Stack.Screen name="SelectCategory" component={SelectCategoryScreen} />
          <Stack.Screen name="Congrats" component={CongratsScreen} />
          <Stack.Screen name="Cards" component={CardsScreen} />
          <Stack.Screen name="CardDetails" component={CardDetailsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GameProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 80,
    backgroundColor: '#ffffffff',
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 24,
    height: 24,
  },
});

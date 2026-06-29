import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import RootTabsNavigator from './src/navigation/RootTabsNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <RootTabsNavigator />
    </NavigationContainer>
  );
}

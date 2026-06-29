import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import CitasScreen from '../screens/CitasScreen';
import ProfileScreen from '../screens/ProfileScreen';
import PacientesStackNavigator from './PacientesStackNavigator';
import type { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function RootTabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#E8F7F4' },
        headerTintColor: '#0F4C5C',
        headerTitleStyle: { fontWeight: '800' },
        tabBarActiveTintColor: '#0F4C5C',
        tabBarInactiveTintColor: '#6B7C80',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#DDEBE8'
        }
      }}
    >
      <Tab.Screen name="Inicio" component={HomeScreen} options={{ title: 'Inicio' }} />
      <Tab.Screen
        name="Pacientes"
        component={PacientesStackNavigator}
        options={{ headerShown: false, title: 'Pacientes' }}
      />
      <Tab.Screen name="Citas" component={CitasScreen} options={{ title: 'Citas' }} />
      <Tab.Screen name="Perfil" component={ProfileScreen} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
}

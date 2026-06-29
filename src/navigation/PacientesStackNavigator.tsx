import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PacientesListScreen from '../screens/PacientesListScreen';
import PacienteDetailScreen from '../screens/PacienteDetailScreen';
import type { PacientesStackParamList } from './types';

const Stack = createNativeStackNavigator<PacientesStackParamList>();

export default function PacientesStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#E8F7F4' },
        headerTintColor: '#0F4C5C',
        headerTitleStyle: { fontWeight: '800' },
        headerBackTitle: 'Regresar'
      }}
    >
      <Stack.Screen
        name="ListaPacientes"
        component={PacientesListScreen}
        options={{ title: 'Pacientes' }}
      />
      <Stack.Screen
        name="DetallePaciente"
        component={PacienteDetailScreen}
        options={({ route }) => ({
          title: route.params.paciente.nombre
        })}
      />
    </Stack.Navigator>
  );
}

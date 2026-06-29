import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Card from '../components/Card';
import { pacientes } from '../data/pacientes';
import type { PacientesStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<PacientesStackParamList, 'ListaPacientes'>;

export default function PacientesListScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de pacientes</Text>
      <Text style={styles.subtitle}>Selecciona un paciente para ver su detalle.</Text>

      <FlatList
        data={pacientes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('DetallePaciente', { paciente: item })}
            accessibilityRole="button"
          >
            <Card>
              <View style={styles.row}>
                <View>
                  <Text style={styles.name}>{item.nombre}</Text>
                  <Text style={styles.text}>ID: {item.id}</Text>
                  <Text style={styles.text}>Tratamiento: {item.tratamiento}</Text>
                </View>
                <Text style={styles.status}>{item.estado}</Text>
              </View>
            </Card>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4FBF9',
    padding: 20
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F4C5C'
  },
  subtitle: {
    fontSize: 15,
    color: '#38656D',
    marginTop: 4,
    marginBottom: 14
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F4C5C',
    marginBottom: 4
  },
  text: {
    fontSize: 14,
    color: '#344A4F',
    lineHeight: 21
  },
  status: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F4C5C',
    backgroundColor: '#D7F3EE',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    alignSelf: 'flex-start'
  }
});

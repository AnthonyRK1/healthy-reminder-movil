import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Card from '../components/Card';
import type { PacientesStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<PacientesStackParamList, 'DetallePaciente'>;

export default function PacienteDetailScreen({ route }: Props) {
  const { paciente } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{paciente.nombre}</Text>
      <Text style={styles.subtitle}>Parámetro recibido desde la lista: ID {paciente.id}</Text>

      <Card>
        <Text style={styles.cardTitle}>Datos generales</Text>
        <Text style={styles.text}>Edad: {paciente.edad} años</Text>
        <Text style={styles.text}>Teléfono: {paciente.telefono}</Text>
        <Text style={styles.text}>Estado: {paciente.estado}</Text>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Tratamiento</Text>
        <Text style={styles.text}>{paciente.tratamiento}</Text>
        <Text style={styles.text}>Última cita: {paciente.ultimaCita}</Text>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Nota clínica</Text>
        <Text style={styles.text}>{paciente.notaClinica}</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F4FBF9',
    flexGrow: 1
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F4C5C',
    marginBottom: 4
  },
  subtitle: {
    fontSize: 15,
    color: '#38656D',
    marginBottom: 16
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F4C5C',
    marginBottom: 8
  },
  text: {
    fontSize: 15,
    color: '#344A4F',
    lineHeight: 24
  }
});

import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Card from '../components/Card';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Healthy Reminder</Text>
      <Text style={styles.subtitle}>Sistema de gestión para consultorios odontológicos</Text>

      <Card>
        <Text style={styles.cardTitle}>Objetivo</Text>
        <Text style={styles.text}>
          Organizar pacientes, citas, historiales clínicos, tratamientos y pagos en una sola app.
        </Text>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Flujo de esta actividad</Text>
        <Text style={styles.text}>1. Entrar a la pestaña Pacientes.</Text>
        <Text style={styles.text}>2. Seleccionar un paciente de la lista.</Text>
        <Text style={styles.text}>3. Ver el detalle con el parámetro enviado.</Text>
        <Text style={styles.text}>4. Regresar con el botón del encabezado.</Text>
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
    fontSize: 28,
    fontWeight: '800',
    color: '#0F4C5C',
    marginBottom: 6
  },
  subtitle: {
    fontSize: 16,
    color: '#38656D',
    marginBottom: 18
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
    lineHeight: 22
  }
});

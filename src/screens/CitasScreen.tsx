import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import Card from '../components/Card';

export default function CitasScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Citas</Text>
      <Card>
        <Text style={styles.cardTitle}>Agenda del día</Text>
        <Text style={styles.text}>09:00 - Mariana López / Limpieza dental</Text>
        <Text style={styles.text}>11:30 - Carlos Hernández / Ortodoncia</Text>
        <Text style={styles.text}>15:00 - Ana Torres / Revisión de endodoncia</Text>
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

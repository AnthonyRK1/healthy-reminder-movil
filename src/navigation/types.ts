import type { NavigatorScreenParams } from '@react-navigation/native';

export type Paciente = {
  id: number;
  nombre: string;
  edad: number;
  telefono: string;
  tratamiento: string;
  ultimaCita: string;
  estado: 'Activo' | 'Pendiente' | 'Finalizado';
  notaClinica: string;
};

export type PacientesStackParamList = {
  ListaPacientes: undefined;
  DetallePaciente: {
    paciente: Paciente;
  };
};

export type RootTabParamList = {
  Inicio: undefined;
  Pacientes: NavigatorScreenParams<PacientesStackParamList>;
  Citas: undefined;
  Perfil: undefined;
};

import type { Paciente } from '../navigation/types';

export const pacientes: Paciente[] = [
  {
    id: 1,
    nombre: 'Mariana López',
    edad: 26,
    telefono: '442 100 2001',
    tratamiento: 'Limpieza dental',
    ultimaCita: '2026-06-10',
    estado: 'Activo',
    notaClinica: 'Paciente con seguimiento preventivo y control de higiene.'
  },
  {
    id: 2,
    nombre: 'Carlos Hernández',
    edad: 34,
    telefono: '442 100 2002',
    tratamiento: 'Ortodoncia',
    ultimaCita: '2026-06-14',
    estado: 'Pendiente',
    notaClinica: 'Requiere revisión de brackets y ajuste mensual.'
  },
  {
    id: 3,
    nombre: 'Ana Torres',
    edad: 41,
    telefono: '442 100 2003',
    tratamiento: 'Endodoncia',
    ultimaCita: '2026-06-18',
    estado: 'Activo',
    notaClinica: 'Tratamiento en curso, revisar evolución del dolor.'
  },
  {
    id: 4,
    nombre: 'Diego Martínez',
    edad: 19,
    telefono: '442 100 2004',
    tratamiento: 'Extracción dental',
    ultimaCita: '2026-06-20',
    estado: 'Finalizado',
    notaClinica: 'Procedimiento completado, mantener control posterior.'
  }
];

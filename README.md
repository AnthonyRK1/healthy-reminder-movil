# Healthy Reminder Movil

Aplicacion movil hecha con Expo y React Native para mostrar una navegacion anidada.

La app tiene pestanas principales y, dentro de la pestana Pacientes, una navegacion de lista a detalle.

## Como ejecutar

```bash
npm install
npx expo start
```

Para abrirla en navegador:

```bash
npx expo start --web
```

## Diagrama de navegacion

```text
App
|
+-- Inicio
+-- Pacientes
|   |
|   +-- Lista de pacientes
|   |
|   +-- Detalle del paciente
|
+-- Citas
+-- Perfil
```

Flujo principal:

```text
Pacientes -> Lista de pacientes -> Detalle del paciente -> Regresar
```

## Reflexion sobre conflicto de versiones

El conflicto fue que algunas dependencias necesarias para Expo no estaban instaladas o no estaban en la version esperada. Por eso el proyecto no podia compilar correctamente al inicio.

Lo resolvimos instalando las dependencias faltantes con Expo y ajustando las versiones para que fueran compatibles con Expo SDK 54. Despues revisamos que todo estuviera bien ejecutando la revision de TypeScript, la comprobacion de dependencias y el arranque del proyecto.

## Validacion

Se verifico que el proyecto:

- Instala sus dependencias correctamente.
- Pasa la revision de TypeScript.
- Compila para web.
- Arranca con Expo.

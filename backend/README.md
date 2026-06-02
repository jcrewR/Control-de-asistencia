# Backend de Control de Asistencia

Este backend usa Express y SQLite para almacenar áreas y colaboradores.

## Instalación

1. Abrir terminal en la carpeta `backend`.
2. Ejecutar `npm install`.
3. Ejecutar `npm start` o `npm run dev`.

## Endpoints

- `GET /api/areas`
- `GET /api/areas-with-colaboradores`
- `GET /api/colaboradores`
- `POST /api/areas`
- `POST /api/colaboradores`
- `PUT /api/areas/:id`
- `PUT /api/colaboradores/:id`
- `DELETE /api/areas/:id`
- `DELETE /api/colaboradores/:id`

## Base de datos

Se usa SQLite en el archivo `backend/control-asistencia.db`.
Los datos se guardan en las tablas `areas` y `colaboradores`.

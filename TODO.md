# TODO - Módulo Novedades

## Plan aprobado para implementar

- [x] 1) Backend: crear tabla `novedades` con estados (pendiente/aprobada/rechazada) y campo `justificacionRechazo`.

- [x] 1) Backend: agregar tabla `novedades` con estados (pendiente/aprobada/rechazada) y campo `justificacionRechazo`.

- [x] 2) Backend: agregar endpoints



  - [x] GET `/api/novedades?estado=`
  - [x] POST `/api/novedades`
  - [x] PUT `/api/novedades/:id/aprobar`
  - [x] PUT `/api/novedades/:id/rechazar` (requiere justificación)

- [x] 3) Frontend: reemplazar `src/componentes/Novedades/Novedades.js` con UI completa:

  - [ ] Form para agregar novedades
  - [ ] Listado de novedades con filtro por estado
  - [ ] Botones para aprobar/rechazar (rechazar abre modal con justificación)
- [ ] 4) Frontend: extender `src/componentes/Novedades/Novedades.css` con estilos de tabla, botones, modal y formulario.
- [ ] 5) Verificación manual:
  - [ ] Crear novedad => aparece como pendiente
  - [ ] Aprobar => estado cambia a aprobada
  - [ ] Rechazar => requiere justificación y estado cambia a rechazada


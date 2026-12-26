# Revisión y mejoras propuestas

Revisión del 26-12-2026 sobre el proyecto original de [NicoCMW](https://github.com/NicoCMW/sistema-novedades).

Comprobado: 16 de 16 pruebas pasan, sin errores de tipos, 0 vulnerabilidades en `npm audit`. Los puntos siguientes salen de leer el código.

## Lo que está bien

- Pequeño, legible y con pocas dependencias.
- Solo guarda huellas de los tokens, usa PKCE y escapa el HTML.
- El Claude que filtra no tiene herramientas, lo que limita la inyección de prompts.

## Fiabilidad (primero)

- [x] Recuperar la rutina al arrancar si el servidor estaba apagado a su hora.
- [x] Incluir en el aviso las fuentes que han fallado.
- [x] Guardar los veredictos válidos de un lote y dejar pendientes los que falten.
- [x] Que los enlaces guardados a mano pasen siempre el filtro.

## Endurecimiento

- [ ] Límite de intentos de acceso por IP en lugar de global.
- [ ] Limitar el registro de clientes OAuth y purgar los antiguos.
- [ ] Al leer URLs, bloquear direcciones internas y limitar el tamaño de descarga.

## Producto

- [ ] Botones de valoración para afinar los criterios.
- [ ] Puntuación de 0 a 10 en lugar de pasa o no pasa.
- [ ] Agrupar la misma noticia cuando llega por varias fuentes.
- [ ] Sacar `config/` de Git para que actualizar no choque con los cambios propios.

## Notas

- En Canarias, poner `ZONA_HORARIA=Atlantic/Canary`.
- No se ha visto archivo de licencia: pedir permiso al autor antes de vender o redistribuir.

# Calculadora de Propinas y Consumos

Aplicación web creada con React, TypeScript y Vite que simula el flujo de un restaurante: puedes añadir artículos desde un menú predefinido, revisar el consumo en tiempo real, aplicar un porcentaje de propina y guardar la orden. Su estado global se administra con un reducer propio que controla altas, bajas, propinas y reseteo de la orden.

## Funcionalidades principales

1. **Menú interactivo:** Despliega productos de una base local (menuItems) y permite agregarlos con un click, incrementando cantidades si el artículo ya existe en la orden.
2. **Gestión del pedido:** Muestra cada ítem con precio, cantidad y total parcial, con opción de eliminarlo mediante acciones del reducer.
3. **Cálculo de propinas:** Formulario para introducir porcentajes; se convierten a decimales y actualizan el estado global para recalcular subtotal, propina y total.
4. **Resumen y guardado:** Totales calculados con useMemo, formateados en moneda y botón para “guardar” (limpia estado) cuando existe consumo.

_**Stack:** React + TypeScript + Vite, TailwindCSS para estilos utilitarios y estado controlado con useReducer._

### URL del Ptoyecto:

https://bright-belekoy-e6ab27.netlify.app

# Sales Pulse — Dashboard B2B SaaS

Reporte ejecutivo de métricas de ventas para un Jefe de Ventas.


## Ejecucion del programa 
```
npm install && npm run dev
```

---

## Decisiones técnicas

**Vite + React + TypeScript** — sin sorpresas: build rápido, HMR instantáneo, tipos en toda la capa de datos.

**Tailwind CSS v4** — usé el plugin nativo de Vite (`@tailwindcss/vite`) en vez de PostCSS. Sin `tailwind.config.js`, cero configuración. El modo oscuro/claro se maneja con `@variant dark` y CSS custom properties que cambian con la clase `.dark` en `<html>`.

**Sin librería de estado global** — el estado es exactamente dos valores (`datasetId`, `range`). `useState` en el componente padre es suficiente. Zustand o Redux hubieran sido over-engineering.

**JSON importado en el bundle** — `import data from './data/metrics.json'` en vez de `fetch`. Cero latencia al abrir el dashboard, sin estados de carga.

**Cálculos en `utils/calculations.ts`, no en componentes** — toda la lógica (win rate, funnel, alertas, series) vive en funciones puras. Los componentes solo renderizan. Fácil de testear y de modificar sin tocar JSX.

**Alertas auto-generadas** — el dashboard no muestra números y le deja al usuario sacar conclusiones. Cada alerta detecta un patrón (pipeline obstruido, tiempo de respuesta deteriorándose, win rate acelerando) y dice qué hacer. Es la diferencia entre un reporte y una herramienta de decisión.

**Win rate acumulada en el gráfico** — cada punto muestra `ganados / (ganados + perdidos)` desde el día 1 del período hasta ese día. El último punto siempre coincide con el KPI card. Sin ventanas externas al rango seleccionado, sin conceptos que explicar al usuario.

**`IBM Plex Sans` + `IBM Plex Mono`** — tipografía diseñada para interfaces técnicas y datos financieros. Los números en mono dan precisión visual. Evité fuentes genéricas de SaaS (Inter, Roboto).

---

## Mejoras futuras

**Tests** — no hay ni uno. Prioridad 1 para producción: tests unitarios sobre `calculations.ts` (win rate, alertas, null handling) y tests de integración sobre los 4 datasets. El riesgo más alto es un cálculo silenciosamente incorrecto.

**Targets configurables** — ahora las alertas comparan período contra período anterior. Sería más útil comparar contra una meta real (ej: win rate objetivo 45%). Requiere un archivo de configuración o un formulario simple.

**Persistencia de preferencias** — el dataset y el rango seleccionados se resetean al recargar. Con `localStorage` se guardan en una línea. Lo dejé afuera porque no agrega valor al demo.

**Gráfico de win rate en rangos cortos** — con 7 días, los primeros puntos son inestables (1-2 deals dominan el porcentaje). Una solución mejor sería mostrar barras semanales en vez de puntos diarios cuando el rango es menor a 14 días.

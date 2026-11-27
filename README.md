# PunoRuta 3.0 — calles, provincias, distritos y tarifas

Prototipo académico para COINSI 2026 (Vibe Coding). [Lee la guía para principiantes](GUIA_PASO_A_PASO.md).

## Novedades

- Mapa de carreteras y calles con **OpenStreetMap** y geometría real obtenida de **OSRM**, cuando hay internet y el servidor demo responde.
- Trazado de conducción sobre la red vial para los puntos de referencia elegidos por Dijkstra, con geometría GeoJSON y vía de varias etapas cuando hace falta.
- Conservar **modo esquema** cuando no está disponible la red.
- Precio **simulado** en soles: estimación por tipo de viaje y duración hipotética del grafo, con rango inferior y superior.
- Para determinados recorridos con origen o destino Puno, una tarifa periodística publicada el **21 de septiembre de 2026**; no es tarifa actual garantizada ni pertenece a una empresa concreta.
- Se conservan las **13 provincias**, **110 distritos**, **136 nodos de referencia**, **175 conexiones del grafo hipotético** y directorio de **76 registros / menciones** con sus fuentes. NO significa que las 76 empresas estén operativas ni que tengamos sus itinerarios autorizados.
- Bloqueos simulados que obligan a recalcular Dijkstra. La geometría vial se recalcula según la nueva secuencia de puntos, pero la API no conoce cierres de carreteras reales.

## Dependencias y ejecución

Necesitas Node.js compatible con Vite 7 y una conexión a internet para instalar dependencias.

```bash
npm install
npm run dev
npm test
npm run build
```

También puedes ejecutar `node server-local.mjs` y abrir `http://localhost:8788/demo-offline.html` para usar la versión demostrativa sin instalar React; los mapas externos sí requieren internet.

## Modelo de cálculo

- Dijkstra calcula el recorrido de menor costo en un **grafo ficticio** construido para competir, **no** en una red verificada de transporte público.
- Las etiquetas de ubicación representan la capital del distrito o sectores didácticos; los puntos libres se aproximan al nodo más cercano.
- OSRM (modo conducción) devuelve geometría de calles para los puntos calculados. Duración y distancia vial de OSRM se muestran por separado de los minutos del grafo.
- El precio simulado se define en `src/algorithms/fares.ts`, usando una tarifa base + una tasa por minuto simulado. Para evitar multiplicar artificialmente un pasaje, el cálculo se aplica al itinerario completo en lugar de cobrar por cada arista del grafo.
- Una referencia de precio publicada en prensa no se combina ni se presenta como precio oficial vigente.

## Datos de tarifas (fuentes)

La Decana, 21/09/2026: https://www.ladecana.pe/public/noticias/regionales/puno-nuevo-tarifario-de-transporte-interprovincial-fija-el-pasaje-de-juli-en-8-50-soles

- Puno–Juliaca: S/ 6,60
- Puno–Ilave: S/ 6,60
- Puno–Juli: S/ 8,50
- Puno–Yunguyo: S/ 13,50
- Puno–Desaguadero: S/ 15,30

**Solo como documento histórico fechado:** precios, empresas, terminales y rutas deben comprobarse antes de viajar.

## Fuentes y uso responsable

- OpenStreetMap tiles: https://operations.osmfoundation.org/policies/tiles/ — requiere atribución, caché del navegador y no permite descargar zonas masivamente para acceso offline.
- OSRM demo: https://project-osrm.org/docs/v26.5.0/http — servicio de demostración, uso moderado, no apto para producción sin un proveedor o servidor propio.
- Geografía y empresas: fuentes enlazadas en `src/data/districts.ts` y `src/data/operators.ts`, además de los CSV en `datos/`.

Para despliegue comercial real necesitarás un proveedor de mapas, infraestructura de enrutamiento y fuentes oficiales de empresas, rutas, paraderos, frecuencias y tarifas. No afirmamos tener esos datos en este MVP.

## Pruebas y estado

- 21 pruebas Node aprobadas: caminos, bloqueos, provincias, distritos, empresas, tarifas y simulación de GeoJSON vial.
- Archivos nuevos TypeScript/TSX pasan revisión de sintaxis y lógica auxiliar TypeScript de las funciones de calle y precio.
- Demostración HTML: apertura y controles probados en navegador embebiendo el HTML; el acceso directo `file://` está bloqueado por las políticas del navegador de este entorno, por lo que no se pudo reproducir aquí su apertura local como archivo en Chrome.
- **No se certifica `npm run build` completo**: no había caché de dependencias y la instalación por npm no estaba disponible en este contenedor. Verifícalo en la computadora del equipo.

## Sobre las reglas de competencia

Consulta `GUIA_ENTREGA_CONCURSO.md` y `DOCUMENTACION_IA.md`. Las reglas finales del concurso señalan horario de **13:45 a 16:15**, permiten IA generativa, pero prohíben presentar código previo al evento. No se deben inventar fechas de creación, prompts, pruebas, ni usar material no permitido.

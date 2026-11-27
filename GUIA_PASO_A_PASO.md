# PunoRuta 3.0 — guía para alguien que recién empieza

## Qué es este proyecto
Es una aplicación web para **explorar** la movilidad de la región Puno. Conserva las 13 provincias, los 110 distritos, el directorio parcial de empresas, rutas simuladas con **Dijkstra** e incidencias. Esta versión añade visualización de **calles/carreteras** con OpenStreetMap y OSRM, y **precios orientativos simulados**.

**Muy importante:** el mapa de calles muestra un trazado vial de automóvil por coordenadas aproximadas de las localidades. **NO es una línea de transporte público autorizada** ni se garantiza que haya un vehículo para tomarla. OSRM no sabe qué empresas operan, qué calles están realmente cerradas, ni cuánto cuesta un pasaje.

## Opción A: probar la demostración de forma sencilla (Windows)

1. Descarga el `.zip` y haz clic derecho → **Extraer todo**.
2. Entra a la carpeta `punoruta-mapas-calles-2026`.
3. Instala [Node.js LTS](https://nodejs.org/) si no está instalado.
4. Haz doble clic en **`ABRIR_MAPA_DE_CALLES.bat`**. Verás una ventana de comandos que debe permanecer abierta.
5. Chrome abrirá `http://localhost:8788/demo-offline.html`.
6. Haz clic en **«Mapa de calles»**. Con internet verás OpenStreetMap y, si el servidor OSRM está disponible, el recorrido sobre carreteras.
7. Puedes volver a **«Esquema sin internet»** cuando quieras.

**Si solo abres `demo-offline.html` con doble clic:** el esquema sigue funcionando, pero el mapa de calles pide un servidor local para que el navegador pueda enviar las solicitudes correctamente.

**Si el botón no abre la página:** abre manualmente http://localhost:8788/demo-offline.html en Chrome. Si el puerto está ocupado, cierra otras ventanas del servidor y vuelve a intentarlo.

## Opción B: usar la aplicación completa en VS Code

1. Abre [Visual Studio Code](https://code.visualstudio.com/).
2. Ve a **Archivo → Abrir carpeta** y selecciona la carpeta del proyecto.
3. Abre **Terminal → Nueva terminal**.
4. Escribe `node -v`. Si no aparece una versión, instala Node.js LTS.
5. Ejecuta los siguientes comandos, uno por uno:

```bash
npm install
npm run dev
```

6. Abre en Chrome la dirección mostrada (normalmente `http://localhost:5173`).
7. Selecciona origen (provincia, distrito, sector) y destino.
8. Revisa el mapa, el tiempo simulado, la tarifa estimada y el resultado de Dijkstra.
9. En «Centro de incidencias», bloquea un tramo del itinerario y observa el recálculo.
10. Si no hay internet o si OSRM falla, pulsa **«Esquema»** para seguir probando el algoritmo.

### Cómo comprobar que no hay errores
En otra terminal, dentro de la misma carpeta:

```bash
npm test
npm run build
```

`npm test` ejecuta pruebas del motor. `npm run build` comprueba TypeScript y prepara los archivos para publicarlos. Si sale un error, copia el texto de la terminal; no asumas que todo compiló bien.

## ¿Qué significan las cifras que aparecen?

| En pantalla | ¿Qué significa? |
|---|---|
| Minutos simulados | Peso de las conexiones del grafo, no tiempo de un bus real |
| Kilómetros / minutos OSRM | Distancia y tiempo estimado de conducción por carreteras, distinto del grafo |
| S/ estimado | Fórmula didáctica basada en los minutos del grafo, no pasaje de una empresa |
| Pasaje publicado | Mención de un tarifario periodístico del 21/09/2026, que pudo cambiar |
| Directorio de empresas | Registros parciales; no indica necesariamente sus rutas activas |

El proyecto **no ofrece tránsito en vivo**, horarios de transporte ni reservas. Un cierre simulado modifica el grafo de Dijkstra, pero no garantiza que el servidor OSRM evite ese tramo físico de carretera.

## Entrega en GitHub para el concurso

El PDF final de reglas exige código creado durante el horario oficial **13:45 a 16:15 del 27/11/2026**, commits dentro de ese horario, IA utilizada, Skills e historial de prompts en un archivo `.md`. No reutilices código escrito antes del inicio ni cambies fechas. **Ya tienes la base y los documentos**, pero es tu responsabilidad comprobar que las horas y el historial del equipo sean auténticos.

1. Revisa `DOCUMENTACION_IA.md` y agrega todos los prompts completos realmente utilizados.
2. Crea un repositorio en https://github.com/new.
3. Usa GitHub Desktop o Git desde VS Code para subir los archivos del proyecto, no solamente el ZIP.
4. Comprueba que los commits estén dentro de las horas del documento final y que el código también se haya escrito durante ellas.
5. Muestra el repositorio y explica cómo funciona Dijkstra, las simulaciones, el mapa de carreteras y los datos de tarifas.

**No se pudo ejecutar `npm run build` en el entorno de generación porque faltan paquetes React/Vite en el caché local.** Sí se ejecutaron las pruebas de Node de algoritmos y los análisis de sintaxis. Debes completar esa verificación en tu laptop.

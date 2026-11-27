# Guía de entrega · COINSI 2026 · PunoRuta

**Fuente:** Reglas Concurso de Vibe Coding_final.pdf proporcionado por el participante.
**Horario válido de commits:** viernes 27 de noviembre de 2026, **13:45–16:15 (hora Perú)**.
**Temática:** transporte en la región Puno.

## Paso 1. Comprobar que el código es elegible
- Verificar que *todo* el código fuente que se presenta fue desarrollado durante el horario oficial.
- No reutilizar código o soluciones desarrolladas antes del inicio. No cambiar ni falsificar fechas.
- El repositorio y los prompts deben reflejar acciones realmente realizadas.

## Paso 2. Probar la aplicación localmente
Abrir el directorio que contiene `package.json` en VS Code. En terminal:

```bash
node -v
npm install
npm run dev
```

Probar el origen/destino, mapa, bloqueo de conexión, recálculo y búsqueda de empresas. En otra terminal:

```bash
npm test
npm run typecheck:algorithm
npm run build
```

No afirmar que el build pasó si no se probó. Si React falla y urge mostrar el comportamiento, abrir `demo-offline.html` e indicar que es una demo auxiliar.

## Paso 3. Documentar correctamente la IA
Editar `DOCUMENTACION_IA.md`:
- IAs efectivamente utilizadas y para qué.
- Skills (herramientas especializadas) realmente utilizadas o "ninguno".
- **Cada prompt real, completo, en el orden usado**, sin recortes o inventos; hora aproximada y resultado si se conoce.
- Corregir las transcripciones de trabajo con el texto literal del chat antes de entregar.

## Paso 4. Crear el repositorio en GitHub y subir commits auténticos
Crear un repositorio vacío de GitHub (por ejemplo `punoruta-coinsi-2026`), **sin inicializar README**. Dentro de la carpeta local:

```bash
git init
git add .
git status
git commit -m "feat: implementacion de PunoRuta desarrollada en competencia"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/punoruta-coinsi-2026.git
git push -u origin main
```

Reemplazar `TU-USUARIO`. Verificar que `.gitignore` excluye `node_modules`, `dist` y `.env*`. Hacer commits adicionales para cambios reales (pruebas, documentación, correcciones) antes de 16:15. **Nunca retrofechar commits.** Un commit dentro del horario no acredita por sí solo la fecha en que se escribió el código; guardar el historial real de creación e indicaciones de IA.

## Paso 5. Comprobar GitHub
- En GitHub están los archivos fuente, no solo el ZIP ni capturas.
- `DOCUMENTACION_IA.md` incluye los tres campos que exigen las reglas.
- El historial `Commits` muestra las fechas reales dentro del horario permitido.
- Abrir al menos una fuente del proyecto y las pruebas para estar listo para sustentar la autoría.

## Paso 6. Presentación al jurado
1. Explicar problema: información limitada de desplazamientos en la región Puno.
2. Mostrar cobertura: 13 provincias y 110 distritos.
3. Seleccionar origen/destino, mostrar cálculo y explicar Dijkstra.
4. Bloquear una conexión simulada y demostrar recálculo.
5. Mostrar directorio de operadores con fuentes y advertir que no es un padrón exhaustivo ni rutas verificadas.
6. Explicar qué es dato verificado y qué es simulación; mostrar pruebas y GitHub.

**Recordatorio:** la hoja de reglas no establece criterios numéricos de calificación, URL de entrega ni un tiempo fijo de sustentación. Confirmar esas instrucciones con la organización, si las solicita.

## Revisión 3.0 — mapa de calles y precios

Además de los pasos anteriores, en la demostración conviene enseñar el botón **«Mapa»** / **«Esquema»**, los kilómetros y minutos OSRM diferenciados de los minutos del grafo, y el rango de **precio simulado**. Si aparece la referencia de tarifa de La Decana, explicar que proviene de una noticia del 21/09/2026, no una tarifa actual garantizada. Para arrancar la demo sin instalar React en Windows, usar `ABRIR_MAPA_DE_CALLES.bat` tras instalar Node.js LTS.

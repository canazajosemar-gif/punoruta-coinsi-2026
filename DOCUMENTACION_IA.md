# Documentación del uso de inteligencia artificial · PunoRuta

> Documento inicial para el equipo. Revisar, completar y subir al repositorio dentro del horario autorizado. No inventar prompts, herramientas ni commits.

## 1. Inteligencia artificial utilizada

- **Herramienta:** ChatGPT (OpenAI).
- **Modelo:** GPT-6.
- **Uso real:** generación del proyecto inicial, diseño de componentes, algoritmo de Dijkstra, pruebas y documentación a partir de instrucciones del participante.
- **Desarrollo fuera de ChatGPT:** pendiente de registrar por el equipo.

## 2. Skills utilizados

- **Skills especializados conectados:** ninguno para generar el código inicial.
- **Conocimientos de ingeniería aplicados:** React, TypeScript, grafos, Dijkstra, diseño responsivo y pruebas de software. Estos no son una herramienta Skills instalada.
- Si se usan herramientas o Skills adicionales, agregar el nombre, descripción y función específica antes de entregar.

## 3. Historial de prompts

### Prompt 1 · Transcripción de trabajo (verificar contra el chat original)

Esta es una transcripción de trabajo y puede tener pequeñas omisiones. **Antes de la entrega, copiar el mensaje completo y literal del chat original sin resumir:**

```text
Actúa como un ingeniero de software senior especializado en React, TypeScript, algoritmos de grafos, sistemas de transporte y diseño UX/UI empresarial.

Estoy participando en el concurso de Vibe Coding del COINSI 2026 de la Universidad Nacional del Altiplano. La temática oficial es el transporte en la región Puno.

Quiero desarrollar desde cero una aplicación web funcional llamada **PunoRuta**, dentro del horario oficial de la competencia.

## Objetivo

Construir una plataforma que permita calcular rutas de transporte, visualizar recorridos, registrar incidencias y recalcular automáticamente la mejor alternativa utilizando el algoritmo de Dijkstra.

## Tecnologías

- React + Vite + TypeScript.
- Tailwind CSS.
- Leaflet + React Leaflet.
- Lucide React.
- Datos locales en TypeScript/JSON.
- Algoritmo de Dijkstra.
- Sin backend ni autenticación en el MVP.

## Interfaz

Diseña una aplicación de nivel profesional, corporativa, moderna y responsive.

Quiero una interfaz premium, pero no una plantilla genérica.

Distribución:

- Encabezado superior con el logo PunoRuta.
- Panel lateral izquierdo para seleccionar origen, destino y buscar rutas.
- Mapa interactivo como área principal.
- Tarjeta de resultados con el recorrido y el tiempo estimado.
- Panel de incidencias con opción para bloquear y restablecer conexiones.
- Indicadores del estado de la ruta.

Usa una paleta sobria con azul marino, blanco y verde azulado. Prioriza la legibilidad, la jerarquía visual y la facilidad de uso.

## Funcionalidades obligatorias

1. Registrar seis puntos de referencia de Juliaca.
2. Agregar conexiones con tiempos simulados.
3. Seleccionar origen y destino.
4. Calcular el camino de menor tiempo mediante Dijkstra.
5. Dibujar visualmente el camino calculado.
6. Mostrar los puntos por los que pasa el recorrido.
7. Mostrar el tiempo total.
8. Simular el bloqueo de una conexión.
9. Recalcular automáticamente la ruta evitando las conexiones bloqueadas.
10. Mostrar un mensaje cuando no exista una ruta disponible.

## Requisitos técnicos

- Implementa Dijkstra con reconstrucción del camino mediante predecesores.
- Usa listas de adyacencia.
- No escribas rutas ganadoras como resultados fijos.
- El cálculo debe producir resultados dinámicos.
- Separa componentes, datos, tipos y algoritmos.
- El mapa no debe bloquear la carga inicial de la aplicación.
- Indica claramente que las conexiones y tiempos iniciales son simulados.
- Si se muestran líneas rectas entre puntos, identifícalas como conexiones conceptuales, no como trazados reales sobre calles.
- Incluye validaciones para origen igual a destino y ausencia de ruta.

## Desarrollo por etapas

Primero crea la estructura del proyecto, el diseño básico y los datos simulados.

Después implementa y prueba el algoritmo.

Finalmente conecta el algoritmo al mapa y al módulo de incidencias.

No agregues autenticación, pagos, chatbots, dashboards estadísticos complejos ni funcionalidades que no sean necesarias para el MVP.

## Verificación

Comprueba que:

- La aplicación inicia sin errores.
- Los controles funcionan.
- El algoritmo devuelve la distancia y el camino correctos.
- Un bloqueo cambia el recorrido cuando existe una alternativa.
- Se muestra un estado apropiado cuando no hay conexión.
- No hay errores en la consola ni en TypeScript.
- El comando `npm run build` termina correctamente.

Trabaja sobre los archivos reales del proyecto. Explica qué archivos creaste o modificaste y cómo comprobar cada funcionalidad.

No afirmes que una función ha sido probada si no ejecutaste la prueba. No inventes datos del transporte público de Puno.

Todo el código debe generarse durante el horario permitido por el concurso.
```

**Resultado de este prompt:** se generó la estructura React/TypeScript, el motor de rutas, los componentes visuales, datos del modelo, pruebas y documentación. El build completo sigue pendiente de ejecutar en un entorno con acceso a npm.

### Prompt 2 · Ampliación territorial solicitada por el participante

Mensaje literal del participante, recibido durante el concurso:

```text
que no se netamnete asi me gustaria que implementes secturos de puno osea las ciudades como puno juliaca desaguadero bueno distritosn especificos porque si tu le pones como plaza de armas acso siempre voy a ir a ese lugar ??
```

**Resultado:** se revisó la estructura de lugares, se crearon selectores encadenados provincia/distrito/sector, un mecanismo de selección de punto libre por clic en el mapa con aproximación al nodo más cercano, una red didáctica regional de 26 nodos y 40 enlaces, y una nueva demostración HTML independiente. No se atribuye a datos oficiales la malla de conexiones ni los minutos.

### Prompts posteriores

Por registrar por el equipo si los hay: texto **literal**, herramienta, hora y resultado de cada prompt realmente utilizado.

## 4. Evidencia técnica real de la revisión regional

- **Pruebas automatizadas del algoritmo, datos regionales y punto libre:** **11/11** aprobadas mediante Node.js.
- **Comprobación estática de TypeScript del motor, datos y tipos:** aprobada mediante `tsc`.
- **Demostración HTML sin dependencias:** el JavaScript pasó `node --check` y fue ejecutado en Chromium automatizado; se validaron renderizado inicial, selector de provincia/distrito, cambio de ruta, selección de un punto libre sobre el esquema, bloqueo y ausencia de errores de ejecución de JavaScript.
- **Build React/Vite:** NO verificado aquí porque las dependencias no pudieron descargarse. Ejecutar `npm install && npm run build` en el equipo de la competencia.
- **Commits:** No realizados por ChatGPT; debe realizarlos el equipo en GitHub dentro del horario autorizado.

## 5. Confirmación de reglas

- [ ] Repositorio creado dentro del horario oficial.
- [ ] Todos los commits corresponden al horario 1:45–4:15 p. m.
- [ ] No se incorporó código creado antes del concurso.
- [ ] Se conservaron todos los prompts reales en este archivo.
- [ ] Se registraron las IA y Skills utilizados.
- [ ] El proyecto React se compiló en el equipo y se demostró.

### Prompt 3 · Cobertura territorial y empresas (resumen: sustituir por texto literal)

Resumen de la solicitud. **No es un registro literal completo; reemplazar por el mensaje íntegro del chat original antes de presentar:**

```text
quiero de todss las provinicias y distritos de puno porque esta muy  tamnien me gustarias que implementes todass las empresas de la ciudad de puno que vayan a tal lugar a tales lugares y lo implementas a la aplicacion porque el alcace esta muy limitado N.º Provincia Capital: 1 Puno/Puno; 2 Azángaro/Azángaro; 3 Carabaya/Macusani; 4 Chucuito/Juli; 5 El Collao/Ilave; 6 Huancané/Huancané; 7 Lampa/Lampa; 8 Melgar/Ayaviri; 9 Moho/Moho; 10 San Antonio de Putina/Putina; 11 San Román/Juliaca; 12 Sandia/Sandia; 13 Yunguyo/Yunguyo.
```

**Nota sobre literalidad:** se transcribieron las palabras textuales al inicio y se abreviaron los saltos de línea del cuadro de provincias para legibilidad; el historial completo y literal está en el chat original y debe conservarse si el jurado exige copia exacta.

**Resultado documentado:** integración de 13 provincias y 110 distritos con UBIGEO y coordenadas de referencia, 136 nodos, 175 conexiones hipotéticas, panel de empresas con 67 fichas con RUC domiciliadas en Puno y 9 menciones documentales, importación local de CSV, nuevas pruebas. **No se ha verificado un padrón exhaustivo de empresas ni las rutas de todos los prestadores.**

## 6. Evidencia de la ampliación integral

- **16/16** pruebas Node superadas: 11 previas + 5 nuevas sobre cobertura territorial, catálogos y exclusión de conexiones terrestres hacia islas.
- `npm run typecheck:algorithm`: correcto.
- `demo-offline.html`: `node --check` correcto.
- **No fue posible validar interacciones en navegador mediante Chromium en esta revisión** debido a política de bloqueo del entorno. Verificar en el equipo del concurso.
- **React/Vite build no confirmado**: ejecutar `npm install` y `npm run build`.
- **GitHub:** no se ha realizado ningún commit remoto desde esta conversación.

> El historial de prompts debe conservar las entradas **literales** del chat original, no reconstrucciones parciales; cualquier texto abreviado en este borrador debe reemplazarse por la copia completa antes de presentar el repositorio al jurado.


## 6. Corrección por PDF final del concurso (27/11/2026)

El documento **Reglas Concurso de Vibe Coding_final.pdf**, presentado después del primer aviso, establece el horario válido de commits entre **13:45 y 16:15 hora Perú**, no entre 13:30 y 16:00. Las referencias anteriores al horario fueron corregidas. El equipo debe verificar autoría y fecha real de desarrollo de cada archivo y registrar los prompts completos. No modificar fechas de commits.

## Actualización PunoRuta 3.0 (mapas de calles y precios)

**Instrucción del participante de esta iteración (transcripción aproximada; reemplazar por texto literal del chat antes de presentar):**

> Quiero que hagas todo de nuevo porque quiero agregar a la aplicación el gráfico de las calles porque solo hay puntos y no es tan estable, algo similar a Google Maps, y me envíes lo mismo que me enviaste para que lo ponga paso a paso y que se vea más atractivo. Si puedes, agrega precios. Está bien la aplicación; solo quiero que agregues eso.

**Tecnologías empleadas en esta revisión:** React, TypeScript, Leaflet, OpenStreetMap, OSRM (API pública para demostraciones), Node.js para pruebas, un servidor local simple para la demo y HTML/CSS/JavaScript. La herramienta de IA fue ChatGPT (GPT-6); no se usaron Skills especializados para crear el código de este módulo.

**Qué se generó:** geometría vial por OSRM cuando hay internet, mensajes de estado y error, caché y consultas por tramos; cálculo hipotético de tarifa en soles; una tarjeta separada para tarifas publicadas por un medio con fecha y enlace; versión HTML demostrativa y guía de ejecución paso a paso.

**Verificación real de esta revisión:** pruebas automáticas Node del motor y los datos; revisión de sintaxis TypeScript y JS; la demo HTML se probó con un navegador a partir de contenido embebido. No se completó `npm run build` de React/Vite debido a la ausencia de dependencias npm accesibles desde este entorno. No se probaron rutas reales sobre OSRM en vivo dentro del contenedor.

**Pendiente del equipo:** añadir en este archivo el prompt literal, y los prompts intermedios de la conversación en el orden real, incluyendo fechas si se tienen. Documentar cualquier IA o Skill que se haya usado fuera de esta conversación. Conservar el registro genuino de commits y comprobar elegibilidad temporal.

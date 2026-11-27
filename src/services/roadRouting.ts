import type { RouteResult, Stop } from '../types/transport.ts'

export interface RoadRoute {
  coordinates: [number, number][] // coordenadas Leaflet: [lat, lng]
  distanceKm: number
  roadDrivingMinutes: number
  streets: string[]
  viaCount: number
}

const cache = new Map<string, RoadRoute>()
const HOST = 'https://router.project-osrm.org/route/v1/driving/'
/** Servidor DEMO de OSRM: pocas consultas, bajo demanda, con caché en sesión. */
export function clearRoadCache(): void { cache.clear() }

export async function roadGeometry(
  route: RouteResult,
  stops: ReadonlyArray<Stop>,
  signal?: AbortSignal,
): Promise<RoadRoute> {
  if (route.path.length < 2) {
    const location = stops.find(s => s.id === route.path[0])
    return { coordinates: location ? [[location.lat,location.lng]] : [], distanceKm: 0, roadDrivingMinutes: 0, streets: [], viaCount: 1 }
  }
  const lookup = new Map(stops.map(stop => [stop.id, stop]))
  const waypoints = route.path.map(id => {
    const stop = lookup.get(id)
    if (!stop) throw new Error(`Falta el punto ${id}`)
    return stop
  })
  const key = route.path.join('|')
  const hit = cache.get(key)
  if (hit) return hit

  // 10 puntos por consulta como máximo; fragmentos con 1 punto de solapamiento.
  const output: [number, number][] = []
  const streetNames = new Set<string>()
  let distance = 0, duration = 0
  for (let from = 0; from < waypoints.length - 1; from += 9) {
    if (signal?.aborted) throw new DOMException('Consulta cancelada', 'AbortError')
    const part = waypoints.slice(from, from + 10)
    const coords = part.map(stop => `${stop.lng.toFixed(6)},${stop.lat.toFixed(6)}`).join(';')
    const url = `${HOST}${coords}?overview=full&geometries=geojson&steps=true`
    const response = await fetch(url, { signal, headers: { Accept: 'application/json' } })
    if (!response.ok) throw new Error(`El servicio de calles no respondió (HTTP ${response.status})`)
    const body: unknown = await response.json()
    if (!body || typeof body !== 'object') throw new Error('Respuesta vial inválida')
    const data = body as { code?:string; routes?:Array<{distance?:number;duration?:number;geometry?:{coordinates?:unknown};legs?:Array<{steps?:Array<{name?:string}>}>}> }
    const first = data.routes?.[0]
    if (data.code !== 'Ok' || !first || !Array.isArray(first.geometry?.coordinates)) throw new Error('No se encontró un recorrido vial para este trayecto')
    const points = first.geometry.coordinates as unknown[]
    for (let i=0;i<points.length;i++) {
      const point = points[i]
      if (!Array.isArray(point) || point.length < 2 || !Number.isFinite(Number(point[0])) || !Number.isFinite(Number(point[1]))) throw new Error('Coordenadas viales inválidas')
      if (output.length && i===0) continue
      output.push([Number(point[1]),Number(point[0])])
    }
    distance += first.distance ?? 0
    duration += first.duration ?? 0
    for (const leg of first.legs ?? []) for (const step of leg.steps ?? []) if(step.name?.trim()) streetNames.add(step.name.trim())
  }
  if (output.length < 2) throw new Error('La red vial no pudo generar una ruta representable')
  const result = {
    coordinates: output,
    distanceKm: Math.round(distance / 100) / 10,
    roadDrivingMinutes: Math.round(duration / 60),
    streets: [...streetNames].slice(0, 12),
    viaCount: waypoints.length,
  }
  cache.set(key, result)
  return result
}

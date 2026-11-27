import type { Connection, RouteResult } from '../types/transport.ts'

/** Modelo de precios del prototipo: NO son pasajes reales ni cotizaciones. */
export const MODEL_FARE = {
  Urbano: { base: 1.50, perMinute: 0.040 },
  Interdistrital: { base: 2.00, perMinute: 0.055 },
  Regional: { base: 2.50, perMinute: 0.065 },
} as const

export interface FareEstimate { low: number; typical: number; high: number; currency: 'PEN'; method: string }
const half = (value: number) => Math.round(value * 2) / 2

export function estimateFare(route: RouteResult | null, connections: ReadonlyArray<Connection>): FareEstimate | null {
  if (!route) return null
  if (!route.edgeIds.length) return { low: 0, typical: 0, high: 0, currency: 'PEN', method: 'Origen y destino coinciden' }
  const byId = new Map(connections.map(edge => [edge.id, edge]))
  // Se estima UN trayecto completo; los tramos del grafo no equivalen a
  // boletos independientes. Es un modelo arbitrario para probar la UI.
  const categories = route.edgeIds.map(id => {
    const edge=byId.get(id)
    if (!edge) throw new Error(`Tramo no encontrado al estimar tarifa: ${id}`)
    return edge.mode
  })
  const dominant = categories.includes('Regional') ? 'Regional' : categories.includes('Interdistrital') ? 'Interdistrital' : 'Urbano'
  const rule = MODEL_FARE[dominant]
  const sum = rule.base + route.totalMinutes * rule.perMinute
  const typical = half(sum)
  return {
    low: half(sum * 0.78),
    typical,
    high: half(sum * 1.25),
    currency: 'PEN',
    method: 'Estimación hipotética según tipo y duración simulada de cada tramo. No refleja pasajes de empresas ni transbordos reales.',
  }
}

/** Tarifas mencionadas en una nota periodística fechada; NO son precios actuales garantizados. */
export const PUBLISHED_FARES = [
  { origin: 'Puno', destination: 'Juliaca', soles: 6.60 },
  { origin: 'Puno', destination: 'Juli', soles: 8.50 },
  { origin: 'Puno', destination: 'Ilave', soles: 6.60 },
  { origin: 'Puno', destination: 'Yunguyo', soles: 13.50 },
  { origin: 'Puno', destination: 'Desaguadero', soles: 15.30 },
] as const
export const FARE_SOURCE_URL = 'https://www.ladecana.pe/public/noticias/regionales/puno-nuevo-tarifario-de-transporte-interprovincial-fija-el-pasaje-de-juli-en-8-50-soles'
export const FARE_SOURCE_DATE = '21/09/2026'
export function publishedFare(origin: string, destination: string): (typeof PUBLISHED_FARES)[number] | undefined {
  return PUBLISHED_FARES.find(f => (f.origin === origin && f.destination === destination) || (f.origin === destination && f.destination === origin))
}

export interface Stop {
  id: string
  name: string
  shortName: string
  province: string
  district: string
  sector: string
  lat: number
  lng: number
  category: 'sector' | 'distrito'
}

export interface Connection {
  id: string
  from: string
  to: string
  minutes: number
  mode: 'Urbano' | 'Regional' | 'Interdistrital'
}

export interface RouteResult {
  path: string[]
  edgeIds: string[]
  totalMinutes: number
}

export interface AdjacencyEdge {
  to: string
  minutes: number
  edgeId: string
}

export interface CustomPoint {
  lat: number
  lng: number
  nearestId: string
  accessKm: number
}

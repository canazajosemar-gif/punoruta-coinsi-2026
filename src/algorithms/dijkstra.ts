import type { AdjacencyEdge, Connection, RouteResult, Stop } from '../types/transport.ts'

interface QueueItem { id: string; distance: number }

/** Montículo mínimo para Dijkstra en O((V+E) log V). */
class MinHeap {
  private data: QueueItem[] = []

  get size(): number { return this.data.length }

  push(value: QueueItem): void {
    this.data.push(value)
    let i = this.data.length - 1
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      if (this.data[parent].distance <= this.data[i].distance) break
      ;[this.data[parent], this.data[i]] = [this.data[i], this.data[parent]]
      i = parent
    }
  }

  pop(): QueueItem | undefined {
    if (this.data.length === 0) return undefined
    const first = this.data[0]
    const last = this.data.pop()!
    if (this.data.length === 0) return first
    this.data[0] = last
    let i = 0
    for (;;) {
      const left = 2 * i + 1
      const right = left + 1
      let smallest = i
      if (left < this.data.length && this.data[left].distance < this.data[smallest].distance) smallest = left
      if (right < this.data.length && this.data[right].distance < this.data[smallest].distance) smallest = right
      if (smallest === i) break
      ;[this.data[smallest], this.data[i]] = [this.data[i], this.data[smallest]]
      i = smallest
    }
    return first
  }
}

export function buildAdjacency(
  stops: ReadonlyArray<Stop>,
  connections: ReadonlyArray<Connection>,
  blocked: ReadonlySet<string> = new Set<string>()
): Map<string, AdjacencyEdge[]> {
  const adjacency = new Map<string, AdjacencyEdge[]>(stops.map(stop => [stop.id, []]))
  if (adjacency.size !== stops.length) throw new Error('Existen identificadores de puntos duplicados.')

  for (const connection of connections) {
    if (!Number.isFinite(connection.minutes) || connection.minutes < 0) {
      throw new Error(`El tramo ${connection.id} tiene un tiempo inválido.`)
    }
    const from = adjacency.get(connection.from)
    const to = adjacency.get(connection.to)
    if (!from || !to) throw new Error(`El tramo ${connection.id} apunta a un punto inexistente.`)
    if (blocked.has(connection.id)) continue
    from.push({ to: connection.to, minutes: connection.minutes, edgeId: connection.id })
    to.push({ to: connection.from, minutes: connection.minutes, edgeId: connection.id })
  }
  return adjacency
}

export function shortestPath(
  stops: ReadonlyArray<Stop>,
  connections: ReadonlyArray<Connection>,
  origin: string,
  destination: string,
  blocked: ReadonlySet<string> = new Set<string>()
): RouteResult | null {
  const adjacency = buildAdjacency(stops, connections, blocked)
  if (!adjacency.has(origin) || !adjacency.has(destination)) {
    throw new Error('Origen o destino no existe en la red.')
  }
  if (origin === destination) return { path: [origin], edgeIds: [], totalMinutes: 0 }

  const dist = new Map<string, number>(stops.map(s => [s.id, Infinity]))
  const previous = new Map<string, { from: string; edgeId: string }>()
  const heap = new MinHeap()
  dist.set(origin, 0)
  heap.push({ id: origin, distance: 0 })

  while (heap.size > 0) {
    const current = heap.pop()!
    if (current.distance !== dist.get(current.id)) continue // Entrada obsoleta.
    if (current.id === destination) break
    for (const edge of adjacency.get(current.id)!) {
      const candidate = current.distance + edge.minutes
      if (candidate < dist.get(edge.to)!) {
        dist.set(edge.to, candidate)
        previous.set(edge.to, { from: current.id, edgeId: edge.edgeId })
        heap.push({ id: edge.to, distance: candidate })
      }
    }
  }

  const totalMinutes = dist.get(destination)!
  if (!Number.isFinite(totalMinutes)) return null
  const path: string[] = []
  const edgeIds: string[] = []
  let node = destination
  while (node !== origin) {
    path.push(node)
    const step = previous.get(node)
    if (!step) throw new Error('No se pudo reconstruir el recorrido.')
    edgeIds.push(step.edgeId)
    node = step.from
  }
  path.push(origin)
  path.reverse()
  edgeIds.reverse()
  return { path, edgeIds, totalMinutes }
}

/** Alternativa sin repetir exactamente la misma secuencia de aristas.
 * Para cada arista del camino óptimo calcula un camino evitando esa arista.
 * Es una alternativa simple, no un algoritmo general de k caminos mínimos.
 */
export function findAlternativeRoute(
  stops: ReadonlyArray<Stop>,
  connections: ReadonlyArray<Connection>,
  origin: string,
  destination: string,
  blocked: ReadonlySet<string> = new Set<string>()
): RouteResult | null {
  const best = shortestPath(stops, connections, origin, destination, blocked)
  if (!best || best.edgeIds.length === 0) return null
  let alternative: RouteResult | null = null
  for (const edgeId of best.edgeIds) {
    const bans = new Set([...blocked, edgeId])
    const candidate = shortestPath(stops, connections, origin, destination, bans)
    if (candidate && candidate.edgeIds.join('|') !== best.edgeIds.join('|')) {
      if (!alternative || candidate.totalMinutes < alternative.totalMinutes) alternative = candidate
    }
  }
  return alternative
}

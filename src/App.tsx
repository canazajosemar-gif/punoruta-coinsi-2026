import { lazy, Suspense, useCallback, useMemo, useState } from 'react'
import {
  AlertTriangle, ArrowDownUp, ArrowRight, Ban, BusFront, Check,
  ChevronRight, Clock3, GitBranch, Info, Layers3, LocateFixed, Map,
  MapPin, Navigation2, Network, RotateCcw, Route as RouteIcon,
  ShieldCheck, Sparkles, MousePointerClick, X, Wallet, ExternalLink,
} from 'lucide-react'
import { findAlternativeRoute, shortestPath } from './algorithms/dijkstra.ts'
import SchematicMap from './components/SchematicMap.tsx'
import OperatorsPanel from './components/OperatorsPanel.tsx'
import { DISTRICTS } from './data/districts.ts'
import { CONNECTIONS, STOPS, STOPS_BY_ID, PROVINCES, districtsFor, sectorsFor, nearestStop } from './data/transport.ts'
import type { RouteResult, CustomPoint } from './types/transport.ts'
import { estimateFare, publishedFare, FARE_SOURCE_DATE, FARE_SOURCE_URL } from './algorithms/fares.ts'
import type { RoadRoute } from './services/roadRouting.ts'

const RouteMap = lazy(() => import('./components/RouteMap.tsx'))
type ViewMode = 'map' | 'diagram'

function RouteSummary({ route, variant }: { route: RouteResult | null; variant: 'main' | 'alternative' }) {
  if (!route) return null
  const isMain = variant === 'main'
  return <div className={`route-summary ${isMain ? 'main-route' : 'secondary-route'}`}>
    <div className="route-summary-header">
      <span className={`route-dot ${isMain ? '' : 'alt'}`} />
      <span>{isMain ? 'RUTA MÁS RÁPIDA' : 'RUTA ALTERNATIVA'}</span>
      {isMain && <span className="route-pill">Recomendada</span>}
    </div>
    <div className="route-summary-body">
      <div className="route-stats">
        <div className="route-time">{route.totalMinutes}<span> min</span></div>
        <div className="route-metric">{route.path.length} puntos de referencia</div>
      </div>
      <div className="route-nodes">
        {route.path.map((id, i) => <span key={`${id}-${i}`} className="route-node"><span>{STOPS_BY_ID[id].shortName}</span>{i < route.path.length - 1 && <ChevronRight size={13}/>}</span>)}
      </div>
    </div>
  </div>
}

function PathTimeline({ route }: { route: RouteResult }) {
  return <div className="path-timeline">
    {route.path.map((id, index) => {
      const first = index === 0
      const last = index === route.path.length - 1
      const stop = STOPS_BY_ID[id]
      const connection = index > 0 ? CONNECTIONS.find(c => c.id === route.edgeIds[index - 1]) : null
      return <div className="timeline-item" key={id}>
        <div className="timeline-trail"><span className={`timeline-pin ${first || last ? 'endpoint' : ''}`}>{first ? 'A' : last ? 'B' : ''}</span>{!last && <span className="timeline-line" />}</div>
        <div className="timeline-content">
          <div className="timeline-label">{stop.name}</div>
          <div className="timeline-desc">{first ? 'Punto de partida' : last ? 'Destino' : `+ ${connection?.minutes ?? 0} min del tramo previo`}</div>
        </div>
      </div>
    })}
  </div>
}

function RegionalSelector({ id, label, value, onChange, custom }: {
  id: string; label: string; value: string; onChange: (value: string) => void; custom: CustomPoint | null
}) {
  const point = STOPS_BY_ID[value]
  const districts = districtsFor(point.province)
  const places = sectorsFor(point.province, point.district)
  return <div className="regional-fieldset">
    <span className="field-label">{label}</span>
    <div className="regional-two-col">
      <label className="mini-label" htmlFor={`${id}-province`}>Provincia
        <select id={`${id}-province`} value={point.province} onChange={e => {
          const province=e.target.value; const district=districtsFor(province)[0]
          onChange(sectorsFor(province,district)[0].id)
        }}>{PROVINCES.map(province => <option key={province} value={province}>{province}</option>)}</select>
      </label>
      <label className="mini-label" htmlFor={`${id}-district`}>Distrito
        <select id={`${id}-district`} value={point.district} onChange={e => {
          onChange(sectorsFor(point.province,e.target.value)[0].id)
        }}>{districts.map(d => <option key={d} value={d}>{d}</option>)}</select>
      </label>
    </div>
    <label className="mini-label" htmlFor={`${id}-sector`}>Sector o referencia
      <select id={`${id}-sector`} value={value} onChange={e => onChange(e.target.value)}>
        {places.map(place => <option key={place.id} value={place.id}>{place.sector}</option>)}
      </select>
    </label>
    {custom && <div className="chosen-coordinate"><MapPin size={12}/> Punto marcado · a {custom.accessKm.toFixed(1)} km de {STOPS_BY_ID[custom.nearestId].shortName} (distancia aérea)</div>}
  </div>
}

function App() {
  const [origin, setOrigin] = useState('jul-centro')
  const [destination, setDestination] = useState('san-miguel')
  const [activeSearch, setActiveSearch] = useState({ origin: 'jul-centro', destination: 'san-miguel' })
  const [blocked, setBlocked] = useState<Set<string>>(() => new Set())
  const [mode, setMode] = useState<ViewMode>('map')
  const [showAllEdges, setShowAllEdges] = useState(false)
  const [pickMode, setPickMode] = useState<'origin' | 'destination' | null>(null)
  const [originPin, setOriginPin] = useState<CustomPoint | null>(null)
  const [destinationPin, setDestinationPin] = useState<CustomPoint | null>(null)
  const [pickMessage, setPickMessage] = useState('')
  const [roadStatus, setRoadStatus] = useState<'loading'|'ready'|'error'|'idle'>('idle')
  const [roadDetails, setRoadDetails] = useState<RoadRoute|null>(null)
  const [roadMessage, setRoadMessage] = useState('')
  const roadStateChanged = useCallback((status:'loading'|'ready'|'error'|'idle', details:RoadRoute|null, message='') => { setRoadStatus(status); setRoadDetails(details); setRoadMessage(message) }, [])

  const route = useMemo(() => shortestPath(STOPS, CONNECTIONS, activeSearch.origin, activeSearch.destination, blocked), [activeSearch, blocked])
  const alternative = useMemo(() => findAlternativeRoute(STOPS, CONNECTIONS, activeSearch.origin, activeSearch.destination, blocked), [activeSearch, blocked])
  const incidents = CONNECTIONS.filter(c => blocked.has(c.id))
  const fare = useMemo(() => estimateFare(route, CONNECTIONS), [route])
  const otherFare = useMemo(() => estimateFare(alternative, CONNECTIONS), [alternative])
  const documentaryFare = publishedFare(STOPS_BY_ID[activeSearch.origin].district,STOPS_BY_ID[activeSearch.destination].district)
  const highlightedIds = new Set([...(route?.edgeIds ?? []), ...(alternative?.edgeIds ?? [])])
  const visibleConnections = showAllEdges ? CONNECTIONS : CONNECTIONS.filter(c => highlightedIds.has(c.id)).slice(0,10)
  const hasSameEnds = origin === destination

  function toggleBlock(id: string) {
    setBlocked(current => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function restoreAll() { setBlocked(new Set()) }
  function selectOrigin(value: string) { setOrigin(value); setOriginPin(null); setPickMessage('') }
  function selectDestination(value: string) { setDestination(value); setDestinationPin(null); setPickMessage('') }
  function chooseOnMap(lat: number, lng: number) {
    if (!pickMode) return
    const { stop, km } = nearestStop(lat, lng)
    if (km > 30) { setPickMessage('El punto está a más de 30 km del nodo más cercano. Selecciona un lugar cubierto por el modelo.'); return }
    const selection = { lat, lng, nearestId: stop.id, accessKm: km }
    if (pickMode === 'origin') { setOrigin(stop.id); setOriginPin(selection); setActiveSearch(old=>({...old,origin:stop.id})) }
    else { setDestination(stop.id); setDestinationPin(selection); setActiveSearch(old=>({...old,destination:stop.id})) }
    setPickMessage(`Punto marcado. El cálculo parte del nodo más próximo: ${stop.name}; el acceso hasta él no está incluido.`)
    setPickMode(null)
  }
  function submitSearch() { setActiveSearch({ origin, destination }) }
  function swapStops() {
    setOrigin(destination)
    setDestination(origin)
    setOriginPin(destinationPin)
    setDestinationPin(originPin)
    setActiveSearch({ origin: destination, destination: origin })
  }

  return <div className="app-shell">
    <header className="app-header">
      <div className="brand-block">
        <div className="brand-mark"><Navigation2 size={23} strokeWidth={2.5}/></div>
        <div><div className="brand-name">Puno<span>Ruta</span><span className="brand-beta">BETA</span></div><div className="brand-tagline">Explorador regional de transporte · Demo</div></div>
      </div>
      <div className="header-separator" />
      <div className="header-location"><MapPin size={16}/><span>Región Puno · 13 provincias y 110 distritos</span></div>
      <div className="header-spacer" />
      <span className="header-demo-tag"><span className="pulse-dot"/> ENTORNO DE SIMULACIÓN</span>
      <span className="header-project">COINSI 2026 <span>·</span> Copa Sistemas</span>
    </header>

    <div className="app-grid">
      <aside className="sidebar">
        <div className="sidebar-head"><span className="eyebrow">PLANIFICADOR DE MOVILIDAD</span><h1>Tu próximo destino,<br/><span>una mejor ruta.</span></h1><p>Elige provincia, distrito y sector. Simula viajes urbanos e interprovinciales y evalúa incidencias.</p></div>
        <div className="section-divider" />
        <div className="section-title"><div className="section-number">01</div><h2>Planifica tu recorrido</h2></div>
        <div className="form-block">
          <RegionalSelector id="origin" label="ORIGEN" value={origin} onChange={selectOrigin} custom={originPin} />
          <button type="button" className="swap-btn" onClick={swapStops} aria-label="Intercambiar origen y destino" title="Intercambiar origen y destino"><ArrowDownUp size={17}/></button>
          <RegionalSelector id="destination" label="DESTINO" value={destination} onChange={selectDestination} custom={destinationPin} />
          <div className="pick-controls">
            <button type="button" className={pickMode==='origin'?'active':''} onClick={()=>{setMode('map');setPickMode(pickMode==='origin'?null:'origin');setPickMessage('')}}><MousePointerClick size={14}/> Marcar origen en mapa</button>
            <button type="button" className={pickMode==='destination'?'active':''} onClick={()=>{setMode('map');setPickMode(pickMode==='destination'?null:'destination');setPickMessage('')}}><MousePointerClick size={14}/> Marcar destino en mapa</button>
          </div>
          {pickMode && <div className="pick-prompt"><MapPin size={13}/> Haz clic en el mapa para colocar tu {pickMode==='origin'?'origen':'destino'} aproximado.</div>}
          {pickMessage && <div className="field-help"><Info size={14}/>{pickMessage}</div>}
          {hasSameEnds && <div className="field-help"><Info size={14}/> Origen y destino están asociados al mismo nodo del modelo.</div>}
          <button className="calculate-btn" onClick={submitSearch}><Navigation2 size={18}/> Calcular mejor ruta <ArrowRight size={17}/></button>
        </div>
        <div className="section-divider" />
        <div className="section-title"><div className="section-number">02</div><h2>Resultado del algoritmo</h2><span className="small-algo-tag">Dijkstra</span></div>
        {route ? <div className="results">
          <RouteSummary route={route} variant="main" />
          {alternative ? <RouteSummary route={alternative} variant="alternative" /> : <div className="no-alternative"><Info size={15}/> No hay otra ruta distinta disponible.</div>}
        </div> : <div className="empty-route"><Ban size={24}/><strong>No existe un camino disponible</strong><p>Restablece una conexión o elige otros puntos.</p></div>}
        {fare && <section className="fare-panel" aria-label="Precio estimado"><div className="fare-panel-label"><Wallet size={15}/> ESTIMACIÓN DE PASAJE</div><div className="fare-panel-value">S/ {fare.low.toFixed(2)} <span>– S/ {fare.high.toFixed(2)}</span></div><p>Rango completamente <strong>simulado</strong> con los tiempos del grafo. No es una tarifa de empresa ni incluye información de pasajes en tiempo real.</p>{otherFare && <div className="fare-alternative">Alternativa: S/ {otherFare.low.toFixed(2)}–{otherFare.high.toFixed(2)} (demo)</div>}{documentaryFare && <div className="fare-published"><strong>Referencia periodística: S/ {documentaryFare.soles.toFixed(2)}</strong><span>Tarifario citado el {FARE_SOURCE_DATE}. Puede haber cambiado.</span><a href={FARE_SOURCE_URL} target="_blank" rel="noreferrer">Consultar fuente <ExternalLink size={12}/></a></div>}</section>}
        <div className="sidebar-bottom"><ShieldCheck size={17}/><span>13 provincias · 110 distritos; las rutas del algoritmo son simuladas, no servicios reales.</span></div>
      </aside>

      <main className="main-panel">
        <div className="workspace-header">
          <div><span className="eyebrow">CENTRO DE OPERACIONES</span><h2>Explorador de rutas <span className="heading-light">/ Región Puno</span></h2><p>Visualización interactiva de la red y respuesta ante incidencias.</p></div>
          <div className="workspace-actions"><span className="live-badge"><span className="live-dot"/> Simulación activa</span></div>
        </div>

        <div className="stats-row">
          <div className="stat-item"><div className="stat-icon teal"><RouteIcon size={20}/></div><div><span>Tiempo estimado</span><strong>{route ? `${route.totalMinutes} min` : '—'}</strong></div></div>
          <div className="stat-item"><div className="stat-icon blue"><MapPin size={20}/></div><div><span>Distritos registrados</span><strong>{DISTRICTS.length} <small>de 13 provincias</small></strong></div></div>
          <div className="stat-item"><div className="stat-icon amber"><AlertTriangle size={20}/></div><div><span>Incidencias activas</span><strong>{incidents.length} <small>bloqueos</small></strong></div></div>
          <div className="stat-item last-stat"><div className="stat-icon violet"><Wallet size={20}/></div><div><span>Tarifa orientativa (demo)</span><strong>{fare?`S/ ${fare.typical.toFixed(2)}`:'—'} <small>no oficial</small></strong></div></div>
        </div>

        <div className="map-card">
          <div className="map-card-head"><div className="map-card-heading"><span className="map-symbol"><Layers3 size={19}/></span><div><h3>Explora las calles de Puno</h3><span>Calles y carreteras vía OpenStreetMap + OSRM · Modo esquema disponible</span></div></div>
            <div className="mode-switch" role="group" aria-label="Modo de visualización"><button className={mode === 'map' ? 'selected' : ''} onClick={() => setMode('map')}><Map size={15}/> Mapa</button><button className={mode === 'diagram' ? 'selected' : ''} onClick={() => setMode('diagram')}><Network size={15}/> Esquema</button></div>
          </div>
          <div className="map-visual">
            {mode === 'map' ? <Suspense fallback={<div className="map-loading"><span className="spinner"/> Preparando mapa...</div>}><RouteMap stops={STOPS} connections={CONNECTIONS} blocked={blocked} route={route} alternative={alternative} onPick={chooseOnMap} pickMode={pickMode} originPin={originPin} destinationPin={destinationPin} onRoadState={roadStateChanged}/></Suspense> : <SchematicMap stops={STOPS} connections={CONNECTIONS} blocked={blocked} route={route} alternative={alternative} />}
            <div className="map-float-chip"><span className="map-float-icon"><Navigation2 size={14}/></span> REGIÓN PUNO · 110 DISTRITOS</div>
            <div className="legend-box"><span><i className="legend-line green"/> {mode==='map'?'Trazado de carretera':'Ruta del grafo'}</span>{mode==='diagram'&&<><span><i className="legend-line yellow"/> Alternativa</span><span><i className="legend-line red"/> Bloqueo</span></>}</div>
          </div>
          <div className="map-footer"><Info size={15}/> <span>{mode==='map' ? 'La línea verde sigue vías calculadas por OSRM para puntos de referencia del modelo. Es geometría vial de conducción, NO una línea de bus ni garantía de evitar bloqueos reales.' : 'El esquema representa conexiones hipotéticas de Dijkstra; las líneas no son vías reales.'} Los minutos y los precios de PunoRuta son simulados. El mapa de calles necesita internet.</span></div>
          {mode==='map' && <div className="road-info-bar"><span className="road-info-main">{roadStatus==='ready'&&roadDetails ? `Red vial: ${roadDetails.distanceKm.toFixed(1)} km · ${roadDetails.roadDrivingMinutes} min de conducción aproximada (OSRM)` : roadStatus==='loading'?'Consultando calles y carreteras…':roadStatus==='error'?`Calles no disponibles: ${roadMessage}`:'Selecciona una ruta para visualizar sus calles'}</span><span>{roadDetails?.streets.length ? `Vías: ${roadDetails.streets.slice(0,4).join(' · ')}` : 'Trazado por carretera independiente de los minutos simulados del grafo'}</span></div>}
        </div>

        <OperatorsPanel origin={STOPS_BY_ID[activeSearch.origin].district} destination={STOPS_BY_ID[activeSearch.destination].district} />

        <div className="bottom-grid">
          <section className="panel-card incident-card">
            <div className="card-head"><div className="card-title-line"><span className="card-icon warning"><AlertTriangle size={20}/></span><div><h3>Centro de incidencias</h3><p>Prueba cómo cambia la ruta ante un bloqueo.</p></div></div><span className="counter-badge">{blocked.size} activas</span></div>
            <div className="incident-toolbar"><span>CONEXIONES DEL MODELO</span><div><button className="subtle-btn" onClick={() => setShowAllEdges(v => !v)}>{showAllEdges ? 'Ver rutas relevantes' : `Ver ${CONNECTIONS.length} tramos`} <ChevronRight size={13}/></button></div></div>
            <div className="connections-list">
              {visibleConnections.map(edge => {
                const isBlocked = blocked.has(edge.id)
                return <div className="connection-row" key={edge.id}>
                  <div className={`connection-status ${isBlocked ? 'blocked' : ''}`}>{isBlocked ? <X size={15}/> : <Check size={15}/>}</div>
                  <div className="connection-meta"><strong>{STOPS_BY_ID[edge.from].shortName} <ArrowRight size={12}/> {STOPS_BY_ID[edge.to].shortName}</strong><span>{edge.minutes} min simulados · {edge.mode}</span></div>
                  <button aria-label={`${isBlocked ? 'Restablecer' : 'Bloquear'} tramo ${edge.id}`} className={`incident-toggle ${isBlocked ? 'is-blocked' : ''}`} aria-pressed={isBlocked} onClick={() => toggleBlock(edge.id)}><span /></button>
                </div>
              })}
            </div>
            <div className="incident-card-foot"><span><span className="tiny-live-dot"/> El recálculo es automático</span><button onClick={restoreAll} disabled={!blocked.size} className="reset-btn"><RotateCcw size={15}/> Restablecer todas</button></div>
          </section>

          <section className="panel-card route-detail-card">
            <div className="card-head"><div className="card-title-line"><span className="card-icon route"><BusFront size={20}/></span><div><h3>Detalle del recorrido</h3><p>Secuencia calculada por Dijkstra; mapa vial de apoyo.</p></div></div><span className="small-algo-tag">O(V+E) log V</span></div>
            {route ? <><div className="detail-feature"><span className="detail-status"><Sparkles size={14}/> RECORRIDO OPTIMIZADO</span><div className="detail-feature-stats"><strong>{route.totalMinutes} <small>min</small></strong><span>{route.edgeIds.length} tramos</span></div></div><PathTimeline route={route}/></> : <div className="empty-detail"><Ban size={24}/><strong>Ruta no disponible</strong><span>Modifica las incidencias para restaurar conectividad.</span></div>}
            <div className="route-card-foot"><Clock3 size={15}/> Minutos simulados; el trazado vial OSRM puede tener otra duración. No son itinerarios de buses autorizados.</div>
          </section>
        </div>
        <footer className="workspace-footer"><span><span className="footer-strong">PunoRuta</span> · Prototipo para COINSI 2026</span><span>Diseñado para probar algoritmos de grafos · Datos de demostración</span></footer>
      </main>
    </div>
  </div>
}

export default App

import type { Connection, RouteResult, Stop } from '../types/transport.ts'

interface Props { stops:Stop[];connections:Connection[];blocked:ReadonlySet<string>;route:RouteResult|null;alternative:RouteResult|null }

export default function SchematicMap({stops,connections,blocked,route,alternative}:Props){
  const byId=new Map(stops.map(s=>[s.id,s]))
  const xs=stops.map(s=>s.lng),ys=stops.map(s=>s.lat)
  const minX=Math.min(...xs)-.03,maxX=Math.max(...xs)+.03
  const minY=Math.min(...ys)-.04,maxY=Math.max(...ys)+.04
  const coords=(id:string)=>{
    const s=byId.get(id)!
    return {x:48+(s.lng-minX)/(maxX-minX)*864,y:34+(maxY-s.lat)/(maxY-minY)*462}
  }
  const points=(ids:string[])=>ids.map(id=>{const p=coords(id);return `${p.x},${p.y}`}).join(' ')
  return <div className="schematic-container">
    <svg viewBox="0 0 960 535" role="img" aria-label="Grafo conceptual de ciudades, distritos y sectores de la región Puno" className="schematic-svg">
      <defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#d7e5e9"/></pattern></defs>
      <rect width="960" height="535" fill="url(#dots)"/>
      {connections.map(edge=>{
        const a=coords(edge.from),b=coords(edge.to),ban=blocked.has(edge.id)
        return <g key={edge.id}>
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={ban?'#e04f58':'#a9bbc5'} strokeWidth={ban?3:1.7} strokeDasharray={ban?'6 6':undefined}/>
        </g>
      })}
      {alternative&&<polyline points={points(alternative.path)} fill="none" stroke="#e5ab3f" strokeWidth="7" strokeDasharray="7 10" strokeLinejoin="round"/>}
      {route&&<polyline points={points(route.path)} fill="none" stroke="#069b89" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round"/>}
      {stops.map(s=>{
        const p=coords(s.id),isOn=route?.path.includes(s.id)??false
        const keyPoint=isOn||['jul-centro','puno-centro','des-centro','ilave-centro'].includes(s.id)||['ubigeo-210101','ubigeo-211101','ubigeo-210301','ubigeo-210401','ubigeo-210501','ubigeo-210801','ubigeo-211301'].includes(s.id)
        return <g key={s.id}>
          <circle cx={p.x} cy={p.y} r={isOn?9:6} fill={isOn?'#098f82':'#203f58'} stroke="#fff" strokeWidth="2"/>
          {keyPoint && <text x={p.x+9} y={p.y-9} fontSize="10" fontWeight="750" fill="#27465b" stroke="#f0f7f9" strokeWidth="2.5" paintOrder="stroke">{s.shortName}</text>}
        </g>
      })}
    </svg>
    <div className="schematic-note">Grafo regional conceptual. Nodos, tramos y minutos de demostración; no rutas reales de buses.</div>
  </div>
}

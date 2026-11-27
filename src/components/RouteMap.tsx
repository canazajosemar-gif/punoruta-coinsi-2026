import { useEffect, useMemo, useState } from 'react'
import {
  CircleMarker, MapContainer, Polyline, Popup, TileLayer, Tooltip, useMap, useMapEvents,
} from 'react-leaflet'
import { latLngBounds } from 'leaflet'
import type { LatLngExpression } from 'leaflet'
import type { Connection, CustomPoint, RouteResult, Stop } from '../types/transport.ts'
import { roadGeometry } from '../services/roadRouting.ts'
import type { RoadRoute } from '../services/roadRouting.ts'

interface Props {
  stops: Stop[]
  connections: Connection[]
  blocked: ReadonlySet<string>
  route: RouteResult | null
  alternative: RouteResult | null
  onPick: (lat:number,lng:number) => void
  pickMode: 'origin' | 'destination' | null
  originPin:CustomPoint|null
  destinationPin:CustomPoint|null
  onRoadState?: (status:'loading'|'ready'|'error'|'idle', details:RoadRoute|null, message?:string) => void
}

function FitRoad({ path, points }: {path: string; points:[number,number][]}) {
  const map=useMap()
  useEffect(()=>{
    if (points.length===0) return
    const bounds=latLngBounds(points)
    const t=window.setTimeout(()=>{
      map.invalidateSize()
      if(bounds.isValid()) map.fitBounds(bounds.pad(0.22), { maxZoom:14, animate:false })
    },120)
    return ()=>window.clearTimeout(t)
  },[map,path,points])
  return null
}
function PointPicker({enabled,onPick}:{enabled:boolean,onPick:(lat:number,lng:number)=>void}){
  useMapEvents({click(e){if(enabled)onPick(e.latlng.lat,e.latlng.lng)}})
  return null
}
export default function RouteMap({stops,route,onPick,pickMode,originPin,destinationPin,onRoadState}:Props){
  const byId=useMemo(()=>new Map(stops.map(s=>[s.id,s])),[stops])
  const [road,setRoad]=useState<RoadRoute|null>(null)
  const [status,setStatus]=useState<'loading'|'ready'|'error'|'idle'>('idle')
  const [roadError,setRoadError]=useState('')
  const key=route?.path.join('|')??''
  useEffect(()=>{
    if(!route||route.path.length<2){setRoad(null);setStatus('idle');onRoadState?.('idle',null);return}
    const controller=new AbortController()
    const timer=window.setTimeout(()=>controller.abort(),18000)
    setRoad(null);setRoadError('');setStatus('loading');onRoadState?.('loading',null)
    roadGeometry(route,stops,controller.signal).then(data=>{
      if(controller.signal.aborted)return
      setRoad(data);setStatus('ready');onRoadState?.('ready',data)
    }).catch((error:unknown)=>{
      if(controller.signal.aborted){setRoadError('La consulta tardó demasiado. Prueba otra vez.');setStatus('error');onRoadState?.('error',null,'La consulta tardó demasiado.');return}
      const message=error instanceof Error?error.message:'No se pudieron cargar las calles'
      setRoadError(message);setStatus('error');onRoadState?.('error',null,message)
    }).finally(()=>window.clearTimeout(timer))
    return ()=>{controller.abort();window.clearTimeout(timer)}
  },[key,route,stops,onRoadState])
  const origin=route?.path[0] ? byId.get(route.path[0]) : undefined
  const destination=route?.path.at(-1) ? byId.get(route.path.at(-1)!) : undefined
  const visible = road?.coordinates ?? (origin && destination ? [[origin.lat,origin.lng],[destination.lat,destination.lng]] as [number,number][] : [])
  // Ninguna línea recta se etiqueta como carretera. Solo se trazan coordenadas verificadas por OSRM.
  return <div className="street-map-layer">
    <MapContainer className="leaflet-main" center={[-15.9,-69.8]} zoom={9} scrollWheelZoom={true} preferCanvas={true}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors · Rutas: <a href="https://project-osrm.org" target="_blank" rel="noreferrer">OSRM</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maxZoom={19}/>
      <FitRoad path={key} points={visible}/>
      <PointPicker enabled={Boolean(pickMode)} onPick={onPick}/>
      {road && <Polyline positions={road.coordinates as LatLngExpression[]} pathOptions={{color:'#fff',weight:10,opacity:.85}}/>}
      {road && <Polyline positions={road.coordinates as LatLngExpression[]} pathOptions={{color:'#0b9d89',weight:6,opacity:1}}/>}
      {route && route.path.map((id,index)=>{
        const stop=byId.get(id)!
        const first=index===0,last=index===route.path.length-1
        const important=first||last||index%4===0
        if(!important)return null
        return <CircleMarker key={id+index} center={[stop.lat,stop.lng]} radius={first||last?10:5} pathOptions={{color:'#fff',weight:3,fillColor:first?'#009e88':last?'#2563eb':'#1e3a5f',fillOpacity:1}}>
          <Tooltip direction="top">{first?'Origen: ':last?'Destino: ':''}{stop.name}</Tooltip>
          <Popup><strong>{stop.name}</strong><div>{stop.province} / {stop.district}</div><small>Ubicación de referencia, no paradero oficial.</small></Popup>
        </CircleMarker>
      })}
      {([['Origen',originPin,'#0f9b84'],['Destino',destinationPin,'#3469b1']] as const).map(([name,point,color])=>point&&<CircleMarker key={name} center={[point.lat,point.lng]} radius={9} pathOptions={{color:'#fff',weight:3,fillColor:color,fillOpacity:1}}><Tooltip direction="top" permanent>{name} libre</Tooltip></CircleMarker>)}
    </MapContainer>
    <div className="street-status" role="status">
      {status==='loading'&&<><span className="street-spinner"/> Buscando calles y carreteras…</>}
      {status==='ready'&&road&&<><span className="street-ok"/> Vías reales en el mapa · {road.distanceKm.toFixed(1)} km</>}
      {status==='error'&&<><span className="street-warning"/> {roadError}. Utiliza el modo «Esquema» si no hay internet.</>}
      {status==='idle'&&<>Selecciona dos lugares para ver su recorrido.</>}
    </div>
  </div>
}

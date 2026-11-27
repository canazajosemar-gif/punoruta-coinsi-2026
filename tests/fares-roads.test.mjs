import test from 'node:test'
import assert from 'node:assert/strict'
import { estimateFare, publishedFare } from '../src/algorithms/fares.ts'
import { roadGeometry, clearRoadCache } from '../src/services/roadRouting.ts'
import { STOPS, CONNECTIONS } from '../src/data/transport.ts'
import { shortestPath } from '../src/algorithms/dijkstra.ts'

test('Precio didáctico se calcula sobre los tramos y es diferente de una tarifa real',()=>{
  const route = shortestPath(STOPS,CONNECTIONS,'jul-centro','jul-este')
  const fare = estimateFare(route,CONNECTIONS)
  assert.ok(fare && fare.typical>0)
  assert.ok(fare.low<=fare.typical && fare.high>=fare.typical)
  assert.match(fare.method,/hipotética/i)
})
test('No hay un precio si no existe camino y el viaje de cero tramos es gratis',()=>{
  assert.equal(estimateFare(null,CONNECTIONS),null)
  assert.equal(estimateFare(shortestPath(STOPS,CONNECTIONS,'jul-centro','jul-centro'),CONNECTIONS)?.typical,0)
})
test('Tarifa publicada tiene origen, destino y referencia sin atribuirla a una empresa',()=>{
  assert.equal(publishedFare('Puno','Juliaca')?.soles,6.6)
  assert.equal(publishedFare('Desaguadero','Puno')?.soles,15.3)
  assert.equal(publishedFare('Juliaca','Macusani'),undefined)
})
test('Servicio vial convierte correctamente GeoJSON a coordenadas Leaflet y usa caché',async()=>{
  clearRoadCache()
  const original=globalThis.fetch
  let count=0
  globalThis.fetch=async()=>{count++;return {ok:true,json:async()=>({code:'Ok',routes:[{distance:12000,duration:900,geometry:{coordinates:[[-70.136,-15.494],[-70.132,-15.482],[-70.119,-15.469]]},legs:[{steps:[{name:'Avenida de ejemplo'}]}]}]})}}
  try{
    const route=shortestPath(STOPS,CONNECTIONS,'jul-centro','san-miguel')
    assert.ok(route)
    const data=await roadGeometry(route,STOPS)
    assert.deepEqual(data.coordinates[0],[-15.494,-70.136])
    assert.equal(data.distanceKm,12)
    assert.equal(data.roadDrivingMinutes,15)
    assert.ok(data.streets.includes('Avenida de ejemplo'))
    const second=await roadGeometry(route,STOPS)
    assert.equal(second,data)
    assert.equal(count,1)
  } finally {globalThis.fetch=original;clearRoadCache()}
})
test('Sin vía en el servicio OSRM devuelve error y no inventa una línea recta',async()=>{
  clearRoadCache();const original=globalThis.fetch
  globalThis.fetch=async()=>({ok:true,json:async()=>({code:'NoRoute',routes:[]})})
  try{const route=shortestPath(STOPS,CONNECTIONS,'jul-centro','jul-este');await assert.rejects(roadGeometry(route,STOPS),/No se encontró un recorrido vial/)} finally{globalThis.fetch=original;clearRoadCache()}
})

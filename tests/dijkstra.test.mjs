import test from 'node:test'
import assert from 'node:assert/strict'
import { STOPS, CONNECTIONS, PROVINCES, districtsFor, sectorsFor, nearestStop } from '../src/data/transport.ts'
import { shortestPath, findAlternativeRoute, buildAdjacency } from '../src/algorithms/dijkstra.ts'

test('Distritos reales organizados por provincia',()=>{
 assert.ok(PROVINCES.includes('San Román'))
 assert.ok(districtsFor('San Román').includes('Juliaca'))
 assert.ok(districtsFor('Chucuito').includes('Desaguadero'))
 assert.ok(districtsFor('Puno').includes('Acora'))
 assert.ok(sectorsFor('San Román','Juliaca').length>=4)
})
test('Dijkstra: trayecto directo entre sectores de Juliaca',()=>{
 const r=shortestPath(STOPS,CONNECTIONS,'jul-centro','jul-este')
 assert.deepEqual(r.path,['jul-centro','jul-este']);assert.equal(r.totalMinutes,6)
})
test('El bloqueo de una conexión obliga al recálculo dinámico',()=>{
 const direct=CONNECTIONS.find(e=>e.from==='jul-centro'&&e.to==='jul-este')
 assert.ok(direct)
 const r=shortestPath(STOPS,CONNECTIONS,'jul-centro','jul-este',new Set([direct.id]))
 assert.ok(r);assert.ok(r.totalMinutes>6);assert.ok(!r.edgeIds.includes(direct.id))
})
test('Ruta entre ciudades Juliaca y Desaguadero sin atajos inventados de interfaz',()=>{
 const r=shortestPath(STOPS,CONNECTIONS,'jul-norte','des-frontera')
 assert.ok(r); assert.equal(r.path[0],'jul-norte');assert.equal(r.path.at(-1),'des-frontera')
 assert.ok(r.path.includes('puno-centro') || r.path.includes('puno-norte'))
})
test('Alternativa no es idéntica a ruta ganadora',()=>{
 const primary=shortestPath(STOPS,CONNECTIONS,'puno-centro','des-centro')
 const secondary=findAlternativeRoute(STOPS,CONNECTIONS,'puno-centro','des-centro')
 assert.ok(primary&&secondary);assert.notDeepEqual(primary.edgeIds,secondary.edgeIds)
})
test('Origen igual a destino produce 0 minutos',()=>{
 assert.deepEqual(shortestPath(STOPS,CONNECTIONS,'des-centro','des-centro'),{path:['des-centro'],edgeIds:[],totalMinutes:0})
})
test('Todas las conexiones bloqueadas producen ruta nula',()=>{
 const blocked=new Set(CONNECTIONS.map(c=>c.id))
 assert.equal(shortestPath(STOPS,CONNECTIONS,'jul-centro','des-centro',blocked),null)
})
test('Grafo bidireccional: mismos minutos de ida y vuelta',()=>{
 const a=shortestPath(STOPS,CONNECTIONS,'jul-centro','des-centro')
 const b=shortestPath(STOPS,CONNECTIONS,'des-centro','jul-centro')
 assert.equal(a.totalMinutes,b.totalMinutes)
})
test('Selección de punto libre encuentra referencia próxima',()=>{
 const p=nearestStop(-15.494,-70.136)
 assert.equal(p.stop.id,'jul-centro');assert.ok(p.km<0.1)
})
test('Coordenada alejada se distingue de un lugar cercano',()=>{
 const p=nearestStop(-12,-77)
 assert.ok(p.km>100)
})
test('Validación de pesos y destinos inexistentes',()=>{
 assert.throws(()=>buildAdjacency(STOPS,[{id:'bad',from:'jul-centro',to:'jul-norte',minutes:-10,mode:'Urbano'}]),/inválido/)
 assert.throws(()=>shortestPath(STOPS,CONNECTIONS,'fantasma','jul-centro'),/no existe/)
})

test('Cobertura de las 13 provincias y 110 distritos con UBIGEO únicos',async()=>{
 const { DISTRICTS, ALL_PROVINCES }=await import('../src/data/districts.ts')
 assert.equal(ALL_PROVINCES.length,13)
 assert.equal(DISTRICTS.length,110)
 assert.equal(new Set(DISTRICTS.map(d=>d.ubigeo)).size,110)
 assert.equal(new Set(DISTRICTS.map(d=>`${d.province}/${d.district}`)).size,110)
 for(const province of ALL_PROVINCES){assert.ok(DISTRICTS.some(d=>d.province===province))}
})

test('Cada distrito figura en el selector y el grafo, sin nodos duplicados',async()=>{
 const { DISTRICTS }=await import('../src/data/districts.ts')
 assert.equal(new Set(STOPS.map(s=>s.id)).size,STOPS.length)
 for(const d of DISTRICTS){
  assert.ok(districtsFor(d.province).includes(d.district))
  assert.ok(sectorsFor(d.province,d.district).some(s=>s.id===`ubigeo-${d.ubigeo}`))
 }
})

test('Se pueden calcular recorridos didácticos entre capitales de diferentes provincias',()=>{
 const journeys=[['puno-centro','ubigeo-210301'],['puno-centro','ubigeo-211201'],['jul-centro','ubigeo-210901'],['puno-centro','ubigeo-211301']]
 for(const [a,b] of journeys){const r=shortestPath(STOPS,CONNECTIONS,a,b);assert.ok(r,`${a} -> ${b}`);assert.ok(r.totalMinutes>0);assert.equal(r.path[0],a);assert.equal(r.path.at(-1),b)}
})

test('Los dos distritos insulares no tienen vías terrestres inventadas',()=>{
 assert.equal(shortestPath(STOPS,CONNECTIONS,'puno-centro','ubigeo-210103'),null)
 assert.equal(shortestPath(STOPS,CONNECTIONS,'puno-centro','ubigeo-211302'),null)
})

test('Catálogo empresarial identifica fuentes y distingue empresa de itinerario documentado',async()=>{
 const {OPERATORS,REGISTERED_OPERATORS,REPORTED_OPERATORS}=await import('../src/data/operators.ts')
 assert.equal(REGISTERED_OPERATORS.length,67)
 assert.equal(REPORTED_OPERATORS.length,9)
 assert.equal(OPERATORS.length,76)
 for(const op of OPERATORS){assert.ok(op.name);assert.ok(op.source.startsWith('https://'))}
 assert.ok(REPORTED_OPERATORS.some(op=>op.routeClaims?.some(claim=>claim.from==='Puno'&&claim.to==='Juliaca')))
 assert.ok(REGISTERED_OPERATORS.some(op=>!op.routeClaims))
})

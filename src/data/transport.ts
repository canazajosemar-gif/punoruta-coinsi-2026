import type { Connection, Stop } from '../types/transport.ts'
import { ALL_PROVINCES, DISTRICTS, PROVINCIAL_CAPITALS } from './districts.ts'

/**
 * Los nombres de provincias/distritos corresponden a divisiones reales de Puno.
 * Cada ubicación es un PUNTO DE REFERENCIA APROXIMADO para un sector de demostración,
 * no una dirección, un paradero, un terminal ni un lugar de subida oficial.
 * Los sectores genéricos ('norte', 'sur', 'este', 'centro') y sus coordenadas son
 * discretizaciones didácticas, NO delimitaciones administrativas oficiales.
 * TODAS las conexiones y duraciones son simuladas; no implican servicios operativos.
 * Fuentes territoriales: Gobierno Regional de Puno y MTC, ver README.
 */
const PILOT_STOPS: Stop[] = [
  { id:'jul-centro', name:'Juliaca · sector centro',shortName:'Juliaca centro',province:'San Román',district:'Juliaca',sector:'Centro (demo)',lat:-15.494,lng:-70.136,category:'sector'},
  { id:'jul-norte', name:'Juliaca · sector norte',shortName:'Juliaca norte',province:'San Román',district:'Juliaca',sector:'Norte (demo)',lat:-15.460,lng:-70.148,category:'sector'},
  { id:'jul-sur', name:'Juliaca · sector sur',shortName:'Juliaca sur',province:'San Román',district:'Juliaca',sector:'Sur (demo)',lat:-15.528,lng:-70.130,category:'sector'},
  { id:'jul-este', name:'Juliaca · sector este',shortName:'Juliaca este',province:'San Román',district:'Juliaca',sector:'Este (demo)',lat:-15.495,lng:-70.109,category:'sector'},
  { id:'san-miguel', name:'San Miguel · referencia distrital',shortName:'San Miguel',province:'San Román',district:'San Miguel',sector:'Referencia distrital',lat:-15.469,lng:-70.119,category:'distrito'},
  { id:'caracoto', name:'Caracoto · referencia distrital',shortName:'Caracoto',province:'San Román',district:'Caracoto',sector:'Referencia distrital',lat:-15.575,lng:-70.109,category:'distrito'},
  { id:'cabana', name:'Cabana · referencia distrital',shortName:'Cabana',province:'San Román',district:'Cabana',sector:'Referencia distrital',lat:-15.650,lng:-70.318,category:'distrito'},
  { id:'cabanillas', name:'Cabanillas · referencia distrital',shortName:'Cabanillas',province:'San Román',district:'Cabanillas',sector:'Referencia distrital',lat:-15.641,lng:-70.349,category:'distrito'},

  { id:'puno-centro', name:'Puno · sector centro',shortName:'Puno centro',province:'Puno',district:'Puno',sector:'Centro (demo)',lat:-15.842,lng:-70.022,category:'sector'},
  { id:'puno-norte', name:'Puno · sector norte',shortName:'Puno norte',province:'Puno',district:'Puno',sector:'Norte (demo)',lat:-15.807,lng:-70.017,category:'sector'},
  { id:'puno-sur', name:'Puno · sector sur',shortName:'Puno sur',province:'Puno',district:'Puno',sector:'Sur (demo)',lat:-15.866,lng:-69.993,category:'sector'},
  { id:'chucuito-d', name:'Chucuito · referencia distrital',shortName:'Chucuito',province:'Puno',district:'Chucuito',sector:'Referencia distrital',lat:-15.894,lng:-69.891,category:'distrito'},
  { id:'plateria', name:'Platería · referencia distrital',shortName:'Platería',province:'Puno',district:'Platería',sector:'Referencia distrital',lat:-15.948,lng:-69.833,category:'distrito'},
  { id:'acora', name:'Acora · referencia distrital',shortName:'Acora',province:'Puno',district:'Acora',sector:'Referencia distrital',lat:-15.973,lng:-69.797,category:'distrito'},

  { id:'des-centro', name:'Desaguadero · sector centro',shortName:'Desaguadero centro',province:'Chucuito',district:'Desaguadero',sector:'Centro (demo)',lat:-16.565,lng:-69.041,category:'sector'},
  { id:'des-frontera', name:'Desaguadero · zona fronteriza',shortName:'Desaguadero frontera',province:'Chucuito',district:'Desaguadero',sector:'Frontera (demo)',lat:-16.568,lng:-69.033,category:'sector'},
  { id:'des-sur', name:'Desaguadero · sector sur',shortName:'Desaguadero sur',province:'Chucuito',district:'Desaguadero',sector:'Sur (demo)',lat:-16.581,lng:-69.050,category:'sector'},
  { id:'juli', name:'Juli · referencia distrital',shortName:'Juli',province:'Chucuito',district:'Juli',sector:'Referencia distrital',lat:-16.212,lng:-69.459,category:'distrito'},
  { id:'pomata', name:'Pomata · referencia distrital',shortName:'Pomata',province:'Chucuito',district:'Pomata',sector:'Referencia distrital',lat:-16.266,lng:-69.295,category:'distrito'},
  { id:'zepita', name:'Zepita · referencia distrital',shortName:'Zepita',province:'Chucuito',district:'Zepita',sector:'Referencia distrital',lat:-16.498,lng:-69.105,category:'distrito'},

  { id:'ilave-centro', name:'Ilave · sector centro',shortName:'Ilave centro',province:'El Collao',district:'Ilave',sector:'Centro (demo)',lat:-16.087,lng:-69.637,category:'sector'},
  { id:'ilave-sur', name:'Ilave · sector sur',shortName:'Ilave sur',province:'El Collao',district:'Ilave',sector:'Sur (demo)',lat:-16.106,lng:-69.631,category:'sector'},
  { id:'pilcuyo', name:'Pilcuyo · referencia distrital',shortName:'Pilcuyo',province:'El Collao',district:'Pilcuyo',sector:'Referencia distrital',lat:-16.110,lng:-69.556,category:'distrito'},

  { id:'azangaro', name:'Azángaro · referencia distrital',shortName:'Azángaro',province:'Azángaro',district:'Azángaro',sector:'Referencia distrital',lat:-14.908,lng:-70.196,category:'distrito'},
  { id:'huancane', name:'Huancané · referencia distrital',shortName:'Huancané',province:'Huancané',district:'Huancané',sector:'Referencia distrital',lat:-15.201,lng:-69.762,category:'distrito'},
  { id:'ayaviri', name:'Ayaviri · referencia distrital',shortName:'Ayaviri',province:'Melgar',district:'Ayaviri',sector:'Referencia distrital',lat:-14.882,lng:-70.587,category:'distrito'},
]

/** Nodos adicionales para los 110 distritos, geolocalizados en su capital legal (no en el centro geométrico del distrito). */
const DISTRICT_STOPS: Stop[] = DISTRICTS.map(d=>({
 id:`ubigeo-${d.ubigeo}`, name:`${d.district} · capital distrital`, shortName:d.district,
 province:d.province,district:d.district, sector:`Capital distrital · UBIGEO ${d.ubigeo}`,
 lat:d.lat,lng:d.lng,category:'distrito',
}))
export const STOPS: Stop[] = [...PILOT_STOPS,...DISTRICT_STOPS]

/** Cada enlace es conceptual y BIDIRECCIONAL; los tiempos son didácticos inventados. */
const LINKS: [string,string,number,Connection['mode']][] = [
 ['jul-centro','jul-norte',7,'Urbano'], ['jul-centro','jul-sur',8,'Urbano'],['jul-centro','jul-este',6,'Urbano'],
 ['jul-este','san-miguel',5,'Interdistrital'], ['jul-norte','san-miguel',6,'Interdistrital'],
 ['jul-sur','caracoto',15,'Interdistrital'],['jul-centro','caracoto',19,'Interdistrital'],
 ['caracoto','puno-norte',38,'Regional'],['jul-sur','puno-norte',43,'Regional'],
 ['puno-norte','puno-centro',9,'Urbano'],['puno-centro','puno-sur',8,'Urbano'],
 ['puno-centro','chucuito-d',23,'Interdistrital'],['puno-sur','chucuito-d',19,'Interdistrital'],
 ['chucuito-d','plateria',16,'Interdistrital'],['plateria','acora',18,'Interdistrital'],
 ['acora','ilave-centro',23,'Regional'],['puno-sur','ilave-centro',50,'Regional'],
 ['ilave-centro','ilave-sur',8,'Urbano'],['ilave-sur','pilcuyo',17,'Interdistrital'],
 ['ilave-centro','juli',29,'Regional'],['pilcuyo','juli',25,'Interdistrital'],
 ['juli','pomata',27,'Regional'],['pomata','zepita',24,'Regional'],
 ['zepita','des-centro',22,'Interdistrital'],['des-centro','des-frontera',8,'Urbano'],
 ['des-centro','des-sur',9,'Urbano'],['des-frontera','des-sur',16,'Urbano'],
 ['cabana','jul-sur',27,'Interdistrital'],['cabanillas','cabana',14,'Interdistrital'],
 ['cabanillas','puno-norte',37,'Regional'],['jul-norte','azangaro',55,'Regional'],
 ['azangaro','huancane',44,'Regional'],['jul-este','huancane',53,'Regional'],
 ['jul-norte','ayaviri',65,'Regional'],['cabanillas','ayaviri',72,'Regional'],
 ['jul-centro','san-miguel',10,'Interdistrital'],['puno-centro','plateria',30,'Interdistrital'],
 ['juli','des-sur',56,'Regional'],['ilave-centro','des-centro',96,'Regional'],
 ['chucuito-d','ilave-centro',46,'Regional'],
]

/** ENLACES ENTERAMENTE FICTICIOS: se calculan a partir de la distancia en línea recta,
 * no corresponden a vías, servicios, horarios ni a la velocidad real de viaje.
 * Una demo de conectividad conceptual no equivale a un planificador listo para el público. */
const capitalId=(province:string)=>`ubigeo-${DISTRICTS.find(d=>d.province===province&&d.district===PROVINCIAL_CAPITALS[province])!.ubigeo}`
const districtId=(province:string,district:string)=>`ubigeo-${DISTRICTS.find(d=>d.province===province&&d.district===district)!.ubigeo}`
const byDistrict=new Map(DISTRICT_STOPS.map(d=>[d.id,d]))
function mockMinutes(a:string,b:string):number {
 const p=byDistrict.get(a)??PILOT_STOPS.find(s=>s.id===a)!
 const q=byDistrict.get(b)??PILOT_STOPS.find(s=>s.id===b)!
 return Math.max(2,Math.ceil(haversineKm(p,q)*1.55/32*60))
}
const extendedLinks: [string,string,number,Connection['mode']][] = []
const NO_LAND_LINKS = new Set(['210103','211302']) // Amantaní y Anapia: no crear aristas terrestres imaginarias
for(const d of DISTRICTS){
 if (NO_LAND_LINKS.has(d.ubigeo)) continue
 const id=`ubigeo-${d.ubigeo}`,hub=capitalId(d.province)
 if(id!==hub) extendedLinks.push([id,hub,mockMinutes(id,hub),'Interdistrital'])
}
const REGIONAL_DEMO_LINKS: [string,string][] = [
 ['Puno','San Román'],['San Román','Lampa'],['San Román','Azángaro'],['San Román','Huancané'],
 ['Lampa','Melgar'],['Melgar','Carabaya'],['Azángaro','Carabaya'],['Azángaro','San Antonio de Putina'],
 ['San Antonio de Putina','Sandia'],['Huancané','Moho'],['Huancané','San Antonio de Putina'],
 ['Puno','El Collao'],['El Collao','Chucuito'],['Chucuito','Yunguyo'],
]
for(const [a,b] of REGIONAL_DEMO_LINKS){const from=capitalId(a),to=capitalId(b);extendedLinks.push([from,to,mockMinutes(from,to),'Regional'])}
// Vínculos de demostración entre sectores del piloto y su capital distrital; no son trayectos oficiales.
for(const stop of PILOT_STOPS){
 const to=districtId(stop.province,stop.district)
 extendedLinks.push([stop.id,to,Math.max(1,Math.ceil(haversineKm(stop,byDistrict.get(to)!)*1.5/18*60)),'Urbano'])
}
export const CONNECTIONS: Connection[] = [...LINKS,...extendedLinks].map(([from,to,minutes,mode],index)=>({
 id:`r${String(index+1).padStart(3,'0')}`,from,to,minutes,mode,
}))

export const STOPS_BY_ID: Record<string,Stop> = Object.fromEntries(STOPS.map(s => [s.id,s]))
export const PROVINCES = ALL_PROVINCES
export function districtsFor(province:string):string[]{return DISTRICTS.filter(s=>s.province===province).map(s=>s.district)}
export function sectorsFor(province:string,district:string):Stop[]{return [ ...DISTRICT_STOPS.filter(s=>s.province===province&&s.district===district), ...PILOT_STOPS.filter(s=>s.province===province&&s.district===district)]}

/** Distancia ortodrómica al punto de referencia (no distancia real de viaje). */
export function haversineKm(a:{lat:number,lng:number},b:{lat:number,lng:number}):number {
 const rad=Math.PI/180
 const dLat=(b.lat-a.lat)*rad,dLng=(b.lng-a.lng)*rad
 const v=Math.sin(dLat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dLng/2)**2
 return 6371*2*Math.atan2(Math.sqrt(v),Math.sqrt(Math.max(0,1-v)))
}
export function nearestStop(lat:number,lng:number):{stop:Stop,km:number}{
 let best=STOPS[0],km=Infinity
 for(const candidate of STOPS){const d=haversineKm({lat,lng},candidate);if(d<km){best=candidate;km=d}}
 return {stop:best,km}
}

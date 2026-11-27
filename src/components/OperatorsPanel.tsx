import { useMemo, useState } from 'react'
import { Building2, ExternalLink, FileUp, Info, Search, ShieldAlert, BusFront, MapPin, X } from 'lucide-react'
import { DOCUMENTED_CORRIDORS, OPERATORS } from '../data/operators.ts'
import type { Operator } from '../data/operators.ts'
interface ExtraRoute {id:string;name:string;from:string;to:string;source:string}
function key(s:string){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function pairMatches(a:string,b:string,from:string,to:string){return (key(a)===key(from)&&key(b)===key(to))||(key(a)===key(to)&&key(b)===key(from))}
function claimFor(op:Operator,from:string,to:string){return op.routeClaims?.find(c=>pairMatches(c.from,c.to,from,to))}
export default function OperatorsPanel({origin,destination}:{origin:string;destination:string}){
 const [query,setQuery]=useState('')
 const [filter,setFilter]=useState<'all'|'route'|'registry'>('all')
 const [showAll,setShowAll]=useState(false)
 const [extra,setExtra]=useState<ExtraRoute[]>([])
 const known=useMemo(()=>OPERATORS.filter(op=>claimFor(op,origin,destination)),[origin,destination])
 const corridor=DOCUMENTED_CORRIDORS.find(c=>pairMatches(c.from,c.to,origin,destination))
 const added=extra.filter(r=>pairMatches(r.from,r.to,origin,destination))
 const filtered=useMemo(()=>OPERATORS.filter(op=>{
  const matches=key(`${op.name} ${op.ruc??''}`).includes(key(query))
  return matches&&(filter==='all'||(filter==='route'&&Boolean(claimFor(op,origin,destination)))||(filter==='registry'&&Boolean(op.ruc)))
 }),[query,filter,origin,destination])
 async function importCSV(file:File|null){
  if(!file)return
  const text=await file.text()
  const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/)
  const header=lines.shift()?.split(';').map(s=>key(s))??[]
  const wanted=['empresa','origen','destino','fuente']
  if(!wanted.every(c=>header.includes(c))){window.alert('Formato esperado: empresa;origen;destino;fuente');return}
  const rows:ExtraRoute[]=[]
  for(const [i,line] of lines.entries()){
   if(!line.trim())continue
   const parts=line.split(';')
   const values=Object.fromEntries(wanted.map(c=>[c,parts[header.indexOf(c)]?.trim()??'']))
   if(!values.empresa||!values.origen||!values.destino)continue
   rows.push({id:`local-${Date.now()}-${i}`,name:values.empresa,from:values.origen,to:values.destino,source:values.fuente})
  }
  setExtra(old=>[...old,...rows]);window.alert(`${rows.length} registros locales agregados (no verificados).`)
 }
 return <section className="panel-card operators-card" id="empresas">
  <div className="card-head"><div className="card-title-line"><span className="card-icon route"><Building2 size={20}/></span><div><h3>Empresas y corredores de transporte</h3><p>Registros con fuente · rutas documentadas por fecha · sin disponibilidad en vivo</p></div></div><span className="counter-badge">{OPERATORS.length} registros</span></div>
  <div className="operators-body">
   <div className="operator-context"><MapPin size={16}/><span>Consulta seleccionada: <strong>{origin}</strong> → <strong>{destination}</strong></span></div>
   {corridor&&<div className="operator-corridor"><BusFront size={17}/><div><strong>Corredor mencionado en fuentes públicas</strong><p>Referencia de embarque: {corridor.terminal}. Confirma funcionamiento antes de viajar.</p><a href={corridor.source} target="_blank" rel="noreferrer">Ver noticia fuente <ExternalLink size={12}/></a></div></div>}
   <div className="operator-status-grid">
    <div className="operator-summary verified"><strong>{known.length}</strong><span>empresas citadas para esta conexión (histórico)</span></div>
    <div className="operator-summary"><strong>{OPERATORS.filter(o=>Boolean(o.ruc)).length}</strong><span>fichas con RUC en el directorio</span></div>
    <div className="operator-summary"><strong>{added.length}</strong><span>filas importadas localmente (no verificadas)</span></div>
   </div>
   <div className="operator-warning"><ShieldAlert size={15}/><span>El registro de una empresa NO prueba que opere tu trayecto. Ninguna ruta u horario se declara disponible en tiempo real. Esta base es parcial y está sujeta a actualización.</span></div>
   {known.length>0&&<div className="operator-matched"><h4>Referencias históricas relacionadas con tu trayecto</h4>{known.map(op=>{const claim=claimFor(op,origin,destination)!;return <div key={op.id} className="operator-row"><div><strong>{op.name}</strong><p>{claim.note}</p></div><a target="_blank" rel="noreferrer" href={claim.source}>Fuente <ExternalLink size={13}/></a></div>})}</div>}
   {added.length>0&&<div className="operator-matched"><h4>Registros importados por el usuario — sin verificación</h4>{added.map(r=><div key={r.id} className="operator-row"><div><strong>{r.name}</strong><p>{r.from} – {r.to}</p></div>{r.source.startsWith('https://')&&<a href={r.source} rel="noreferrer" target="_blank">Fuente <ExternalLink size={13}/></a>}</div>)}</div>}
   <div className="operator-headline"><div><h4>Directorio inicial de empresas</h4><p>Incluye operadores registrados en Puno y nombres citados por prensa; la ruta de cada empresa puede ser desconocida.</p></div></div>
   <div className="operator-toolbar"><label className="operator-search"><Search size={16}/><input placeholder="Buscar por empresa o RUC..." value={query} onChange={e=>{setQuery(e.target.value);setShowAll(false)}} aria-label="Buscar empresas"/>{query&&<button aria-label="Limpiar búsqueda" onClick={()=>setQuery('')}><X size={13}/></button>}</label><select value={filter} onChange={e=>{setFilter(e.target.value as typeof filter);setShowAll(false)}} aria-label="Filtrar directorio"><option value="all">Todos los registros</option><option value="route">Ruta documentada</option><option value="registry">Con RUC identificado</option></select></div>
   <div className="operator-list">{filtered.slice(0,showAll?filtered.length:14).map(op=>{const claim=claimFor(op,origin,destination);return <div className="operator-directory-row" key={op.id}><div className="operator-monogram">{op.name.slice(0,2)}</div><div className="operator-directory-name"><strong>{op.name}</strong><span>{op.ruc?`RUC ${op.ruc} · `:''}{op.serviceType} · {op.home==='Puno'?'domicilio Puno':'localidad no determinada'}</span></div><span className={`operator-route-tag ${claim?'has-route':''}`}>{claim?'Ruta histórica':'Ruta no verificada'}</span><a href={op.source} rel="noreferrer" target="_blank" title="Abrir fuente"><ExternalLink size={15}/></a></div>})}
    {!filtered.length&&<div className="operator-no-results"><Info size={16}/> No encontramos coincidencias en los registros cargados. Esto no demuestra que no haya empresas.</div>}
   </div>
   {filtered.length>14&&!showAll&&<button className="show-all-operators" onClick={()=>setShowAll(true)}>Mostrar los {filtered.length} registros encontrados</button>}
   <div className="operator-import"><div><strong><FileUp size={16}/> Ampliar el catálogo con un CSV</strong><p>Importa datos propios con formato <code>empresa;origen;destino;fuente</code>. Se mostrarán como datos locales no verificados y no se enviarán a un servidor.</p></div><label className="import-btn">Seleccionar CSV<input type="file" accept=".csv,text/csv" onChange={e=>{void importCSV(e.target.files?.[0]??null);e.target.value=''}} hidden/></label></div>
  </div>
 </section>
}

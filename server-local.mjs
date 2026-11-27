/** Servidor local mínimo: muestra la demo HTML sin npm install.
 * Ejecutar: node server-local.mjs
 * Abrir: http://localhost:8788/demo-offline.html
 */
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, relative, sep, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = resolve(fileURLToPath(new URL('.', import.meta.url)))
const allowed = new Map([['.html','text/html; charset=utf-8'],['.js','text/javascript; charset=utf-8'],['.css','text/css; charset=utf-8'],['.svg','image/svg+xml'],['.json','application/json; charset=utf-8'],['.png','image/png']])
const port = Number(process.env.PUNORUTA_PORT) || 8788
createServer(async (req,res)=>{
  try{
    const url = new URL(req.url || '/',`http://localhost:${port}`)
    const normalized = decodeURIComponent(url.pathname === '/' ? '/demo-offline.html' : url.pathname)
    const file = resolve(root,`.${normalized}`)
    const path = relative(root,file)
    if(path.startsWith('..'+sep)||path==='..'||path.startsWith(sep)){res.writeHead(403).end('Acceso denegado');return}
    const extension=extname(file).toLowerCase()
    if(!allowed.has(extension)){res.writeHead(403).end('Tipo de archivo no servido');return}
    const info=await stat(file)
    if(!info.isFile()){res.writeHead(404).end('No encontrado');return}
    const data=await readFile(file)
    res.writeHead(200,{'Content-Type':allowed.get(extension),'Content-Length':data.length,'Cache-Control':'no-cache'})
    res.end(data)
  }catch{res.writeHead(404).end('No encontrado')}
}).listen(port,'127.0.0.1',()=>console.log(`PunoRuta 3.0: http://localhost:${port}/demo-offline.html`))

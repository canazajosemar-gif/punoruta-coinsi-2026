/** Directorio inicial de operadores con domicilio en distrito de Puno,
 * más empresas citadas por prensa en el corredor Puno–Juliaca.
 * El padrón de vehículos MTC NO certifica servicios/destinos por empresa.
 * La existencia de un nombre tampoco significa salidas disponibles hoy.
 * NO ES UN CENSO EXHAUSTIVO DE EMPRESAS ni una consulta en vivo.
 */
export interface Operator {
 id:string; name:string; ruc?:string; serviceType:'Transporte terrestre'|'Turístico'|'Empresa mencionada en terminal';
 home:'Puno'|'No determinado'; source:string; sourceDate?:string;
 routeClaims?:{from:string;to:string;note:string;source:string;observedAt:string}[]
}
const DATA_SOURCE='https://datacloud.pe/registros/transporte-de-pasajeros/puno'
const RAW = `
20603792115|AGENCIA DE VIAJES Y TRANSPORTE TURISTICO JJ PERU E.I.R.L.|Turístico
20600075994|AGENCIA DE VIAJES Y TURISMO ALAXPACHA ADVENTURES E.I.R.L.|Turístico
20406344526|AGENCIA DE VIAJES Y TURISMO CUSI EXPEDITIONS|Turístico
20115186214|AGENCIA DE VIAJES Y TURISMO KONTIKI TOURS E.I.R.L.|Turístico
20604454523|AGENCIA DE VIAJES Y TURISMO PTC E.I.R.L.|Turístico
20609589362|AGENCIA DE VIAJES Y TURISMO WAYRA TRAVEL TITICACA S.R.L.|Turístico
20405372950|AMARU TOURS E.I.R.L.|Turístico
20610697403|ANDEAN AYNI TRAVEL E.I.R.L.|Turístico
20602300871|ANDEAN WAYS E.I.R.L.|Turístico
20602392172|AVT TITICACA ANDEAN EXP E.I.R.L.|Turístico
20447792002|BLUE TOURS S.R.L.|Turístico
20448346006|CORPORACION R & R HNOS. S.R.L.|Transporte terrestre
20602339590|CORPORACION TRANSANDES S.A.C.|Transporte terrestre
20601105404|E.T.C. TOUR OPERADOR S.R.L.|Turístico
20117078150|EMP TRANSP VIRGEN DE COPACABANA S.R.LTDA|Transporte terrestre
20405275911|EMPR. TRANSP. TURISMO MER S.R.L.|Transporte terrestre
20448378897|EMPRESA DE TRANSPORTE TURISTICO COLECTIVO TURISMO SUR S.A.C.|Turístico
20447661838|EMPRESA DE TRANSPORTE TURISTICO FLASHCAR|Turístico
20600308671|EMPRESA DE TRANSPORTE TURISTICO MAYDE TOURS S.A.C.|Turístico
20363460861|EMPRESA DE TRANSPORTE TURISTICO ROSY TOURS E.I.R.L.|Turístico
20406432654|EMPRESA DE TRANSPORTE TURISTICO SAMENI S.R.L.|Turístico
20447673411|EMPRESA DE TRANSPORTE TURISTICO TERRESTRE PERU TRAVEL E.I.R.L.|Turístico
20614096340|EMPRESA DE TRANSPORTE Y MULTISERVICIOS CONSAV S.A.C.|Transporte terrestre
20610841865|EMPRESA DE TRANSPORTES GAMERS TURS E.I.R.L.|Transporte terrestre
20600850947|EMPRESA DE TRANSPORTES GOYA TOURS S.A.C.|Transporte terrestre
20601685877|EMPRESA DE TRANSPORTES LATIN AMERICA S.A.C.|Transporte terrestre
20601028523|EMPRESA DE TRANSPORTES TURISMO MASALA TRAVEL S.A.C.|Turístico
20223415611|EMPRESA DE TRANSPORTES TURISTICO EL VIAJERO S.R.L.|Turístico
20447744024|EMPRESA DE TRANSPORTES TURISTICO PLANETA TOURS E.I.R.L.|Turístico
20604443084|EMPRESA DE TRANSPORTES TURISTICOS LLAJTAYMANTA TATA E.I.R.L.|Turístico
20607085260|EMPRESA DE TRANSPORTES Y SERVICIOS MULTIPLES PARAMOUNT EXPRESS S.A.C.|Transporte terrestre
20406007953|EMPRESA DE TRANSPORTES Y TURISMO GATURS PUNO E.I.R.L.|Turístico
20448759181|EMPRESA DE TRANSPORTES Y TURISMO NEKO TOURS E.I.R.L.|Turístico
20447798388|EMPRESA DE TRANSPORTES Y TURISMO OPTOMAS TOURS E.I.R.L.|Turístico
20447641489|EMPRESA DE TRANSPORTES Y TURISMO VAN TOURS E.I.R.L.|Turístico
20602634575|EXPRESO INTERNACIONAL SUR ORIENTE E.I.R.L.|Transporte terrestre
20606679204|GHIBOR S.A.C.|Transporte terrestre
20447998476|INTIKILLA ENCOUNTER TOUR OPERATOR S.R.L.|Turístico
20614046041|JCM ADVENTURE TOURS S.A.C.|Turístico
20608877381|JGJ BUSS S.A.C.|Transporte terrestre
20217131716|KOLLA TOUR REPRESENTACIONES TURISTICAS E.I.R.L.|Turístico
20448508855|KOLLASUYO TRAVEL E.I.R.L.|Turístico
20613990730|KYLLA SUYAWAY TOURS S.A.C.|Turístico
20614062593|MARAVILLAS DEL TITIKAKA E.I.R.L.|Turístico
20610259988|MAVIC COMPANY E.I.R.L.|Transporte terrestre
20613219189|NIYIMA EJK E.I.R.L.|Transporte terrestre
20447601771|PIRAMIDE TOURS S.A.C.|Turístico
20448476473|PLANET ADVENTURE GROUP E.I.R.L.|Turístico
20609819228|PUNO TOURS INVERSIONES TURISTICAS E.I.R.L.|Turístico
20448294286|PURIKUY TURISMO EXPRESS S.R.L.|Transporte terrestre
20607891941|QHAPAQ ADVENTURES E.I.R.L.|Turístico
20406468331|SACRED LAKE SERVICIOS TURISTICOS EN EL TITIKAKA S.R.L.|Turístico
20447981581|SERVICIOS TURISTICOS ALL WAYS TRAVEL TITICACA PERU S.A.C.|Turístico
20600152638|SERVICIOS TURISTICOS CORTEZ DEL TITIKAKA E.I.R.L.|Turístico
20612442798|SERVICIOS TURISTICOS MANU'S GROUP E.I.R.L.|Turístico
20448802532|SERVICIOS TURISTICOS TITIKAKA TRAVEL E.I.R.L.|Turístico
20610439625|SERVICIOS TURISTICOS Y MULTIPLES SANDER E.I.R.L.|Turístico
20448403751|SOUTHERN PERU TOURS S.A.C.|Turístico
20448730523|TITIKAKA ANDEAN EXPLORER S.A.C.|Turístico
20542743604|TOUR RUTAS DEL SUR E.I.R.L.|Turístico
20231035673|TRANSP TURISTICOS IMPERIO DEL SOL E.I.R.L.|Turístico
20611910178|TRANSPORTE PARDO E.I.R.L.|Transporte terrestre
20406501486|TRANSPORTE TURISTICO BESTRAVEL S.R.L.|Turístico
20448151680|TRANSPORTE TURISTICO WONDER TOUR E.I.R.L.|Turístico
20406440754|TRANSPORTE TURISTICO LOS PORTALES PERU E.I.R.L.|Turístico
20447966515|TRANSPORTES & SERVICIOS TURISTICOS AMAUTA E.I.R.L.|Turístico
20229913884|TTAV UNIVERSO TOURS S.R.L.|Turístico
`.trim()
export const REGISTERED_OPERATORS: Operator[]=RAW.split('\n').map(line=>{
 const [ruc,name,serviceType]=line.split('|')
 return {id:ruc,name,ruc,serviceType:serviceType as Operator['serviceType'],home:'Puno',source:`https://datacloud.pe/empresa/${ruc}`,sourceDate:'Directorio consultado 27/11/2026'}
})

const JULIACA_SOURCE='https://revelacion.pe/regional/2026/09/22/terminal-reabre-pero-transportistas-mantienen-puntos-de-embarque-fuera-138721'
const MANCO_SOURCE='https://pachamamaradio.org/vicedecano-propone-pasaje-de-4-soles-y-transportistas-se-molestan/'
const SUR_SOURCE='https://pachamamaradio.org/puno-terminal-zonal-norte-sigue-vacio-y-transportistas-operan-en-paraderos-informales/'
const CLAIM=(name:string,source:string,observedAt:string):Operator => ({
 id:`report-${name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`, name,home:'No determinado',
 serviceType:'Empresa mencionada en terminal',source,sourceDate:observedAt,
 routeClaims:[{from:'Puno',to:'Juliaca',note:`Ruta citada en reportaje de ${observedAt}; servicio actual NO comprobado`,source,observedAt}],
})
export const REPORTED_OPERATORS:Operator[]=[
 CLAIM('Brisas del Lago',JULIACA_SOURCE,'22/09/2026'),
 CLAIM('Wayna Roque',JULIACA_SOURCE,'22/09/2026'),
 CLAIM('Virgen de Copacabana',JULIACA_SOURCE,'22/09/2026'),
 CLAIM('Buenavista',JULIACA_SOURCE,'22/09/2026'),
 CLAIM('Sur Oriente',JULIACA_SOURCE,'22/09/2026'),
 CLAIM('4 de Noviembre',JULIACA_SOURCE,'22/09/2026'),
 CLAIM('Manco Cápac',MANCO_SOURCE,'07/2026'),
 CLAIM('Sur Andino',SUR_SOURCE,'20/10/2026'),
 {id:'capitano',name:'CAPITANO SERVICIOS GENERALES E.I.R.L.',ruc:'20448259707',home:'No determinado',serviceType:'Transporte terrestre',source:'https://www.gob.pe/institucion/mtc/normas-legales/7180168-4915-2025-mtc-17-02',sourceDate:'Resolución 2025',routeClaims:[{from:'Desaguadero',to:'Puno',note:'Ruta autorizada Desaguadero–Arequipa, con escala comercial en Puno. No implica salida inmediata.',source:'https://www.gob.pe/institucion/mtc/normas-legales/7180168-4915-2025-mtc-17-02',observedAt:'2025'}]},
]
export const OPERATORS:Operator[]=[...REGISTERED_OPERATORS,...REPORTED_OPERATORS]
export const DOCUMENTED_CORRIDORS = [
 {from:'Puno',to:'Juliaca',terminal:'Terminal Zonal Norte (referencia, comprobar operación)',source:'https://radioondaazul.com/empresas-de-transporte-acuerdan-distribuir-sus-rutas-entre-los-terminales-zonales-de-puno/'},
 ...['Ilave','Juli','Desaguadero','Yunguyo'].map(to=>({from:'Puno',to,terminal:'Terminal Zonal Sur (referencia)',source:'https://radioondaazul.com/empresas-de-transporte-acuerdan-distribuir-sus-rutas-entre-los-terminales-zonales-de-puno/'})),
]

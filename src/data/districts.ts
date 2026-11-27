/** Capitales legales de los distritos, código UBIGEO y ubicación referencial.
 * Transcripción del dataset municipalidades_centros_poblados_2025.csv
 * https://github.com/MichaelSuarez0/ubigeos_peru/blob/main/databases/municipalidades_centros_poblados_2025.csv
 * Control de 13 provincias / 110 distritos: PCM y Gobierno Regional de Puno.
 * No son paraderos ni estaciones de empresas. Ubicación de capital legal, NO centroide distrital.
 */
export interface District {province:string; district:string; ubigeo:string; lat:number; lng:number}
const RAW = `
Puno|Puno|210101|-15.84027778|-70.02805556
Puno|Acora|210102|-15.97361111|-69.79777778
Puno|Amantani|210103|-15.65722222|-69.71833333
Puno|Atuncolla|210104|-15.68833333|-70.14388889
Puno|Capachica|210105|-15.64166667|-69.83083333
Puno|Chucuito|210106|-15.89472222|-69.88944444
Puno|Coata|210107|-15.57138889|-69.95055556
Puno|Huata|210108|-15.615|-69.97138889
Puno|Mañazo|210109|-15.80111111|-70.34333333
Puno|Paucarcolla|210110|-15.74555556|-70.05611111
Puno|Pichacani|210111|-16.15|-70.06333333
Puno|Platería|210112|-15.94833333|-69.83333333
Puno|San Antonio|210113|-16.14055556|-70.34388889
Puno|Tiquillaca|210114|-15.79694444|-70.18666667
Puno|Vilque|210115|-15.76666667|-70.25888889
Azángaro|Azángaro|210201|-14.90805556|-70.19555556
Azángaro|Achaya|210202|-15.28472222|-70.16111111
Azángaro|Arapa|210203|-15.13888889|-70.11
Azángaro|Asillo|210204|-14.78638889|-70.35361111
Azángaro|Caminaca|210205|-15.32472222|-70.07277778
Azángaro|Chupa|210206|-15.10583333|-69.98722222
Azángaro|José Domingo Choquehuanca|210207|-15.03388889|-70.33805556
Azángaro|Muñani|210208|-14.77083333|-69.95555556
Azángaro|Potoni|210209|-14.39|-70.105
Azángaro|Saman|210210|-15.29194444|-70.01722222
Azángaro|San Antón|210211|-14.58388889|-70.31722222
Azángaro|San José|210212|-14.68027778|-70.16
Azángaro|San Juan de Salinas|210213|-14.99138889|-70.10611111
Azángaro|Santiago de Pupuja|210214|-15.05277778|-70.27805556
Azángaro|Tirapata|210215|-14.955|-70.40277778
Carabaya|Macusani|210301|-14.06861111|-70.43111111
Carabaya|Ajoyani|210302|-14.22944444|-70.22361111
Carabaya|Ayapata|210303|-13.77666667|-70.32277778
Carabaya|Coasa|210304|-13.98916667|-70.01583333
Carabaya|Corani|210305|-13.86861111|-70.60444444
Carabaya|Crucero|210306|-14.36166667|-70.02361111
Carabaya|Ituata|210307|-13.87638889|-70.21388889
Carabaya|Ollachea|210308|-13.79388889|-70.4725
Carabaya|San Gabán|210309|-13.43833333|-70.40277778
Carabaya|Usicayos|210310|-14.12527778|-69.9675
Chucuito|Juli|210401|-16.21277778|-69.45944444
Chucuito|Desaguadero|210402|-16.56444444|-69.03944444
Chucuito|Huacullani|210403|-16.63055556|-69.32194444
Chucuito|Kelluyo|210404|-16.72694444|-69.25027778
Chucuito|Pisacoma|210405|-16.90861111|-69.37138889
Chucuito|Pomata|210406|-16.27361111|-69.29277778
Chucuito|Zepita|210407|-16.49694444|-69.10333333
El Collao|Ilave|210501|-16.08694444|-69.63805556
El Collao|Capazo|210502|-17.18388889|-69.74444444
El Collao|Pilcuyo|210503|-16.11083333|-69.55416667
El Collao|Santa Rosa|210504|-16.74222222|-69.71666667
El Collao|Conduriri|210505|-16.62194444|-69.70861111
Huancané|Huancané|210601|-15.20083333|-69.76777778
Huancané|Cojata|210602|-15.01527778|-69.36555556
Huancané|Huatasani|210603|-15.05944444|-69.80194444
Huancané|Inchupalla|210604|-15.00972222|-69.68277778
Huancané|Pusi|210605|-15.44194444|-69.92972222
Huancané|Rosaspata|210606|-15.23472222|-69.5275
Huancané|Taraco|210607|-15.29722222|-69.97833333
Huancané|Vilque Chico|210608|-15.21388889|-69.68916667
Lampa|Lampa|210701|-15.36472222|-70.36777778
Lampa|Cabanilla|210702|-15.62027778|-70.34555556
Lampa|Calapuja|210703|-15.31055556|-70.22166667
Lampa|Nicasio|210704|-15.23555556|-70.26111111
Lampa|Ocuviri|210705|-15.11388889|-70.90916667
Lampa|Palca|210706|-15.23694444|-70.59805556
Lampa|Paratia|210707|-15.45416667|-70.59972222
Lampa|Pucará|210708|-15.04166667|-70.36777778
Lampa|Santa Lucía|210709|-15.69944444|-70.60638889
Lampa|Vilavila|210710|-15.18833333|-70.66
Melgar|Ayaviri|210801|-14.88166667|-70.58944444
Melgar|Antauta|210802|-14.29972222|-70.29222222
Melgar|Cupi|210803|-14.905|-70.86666667
Melgar|Llalli|210804|-14.94805556|-70.88055556
Melgar|Macari|210805|-14.77166667|-70.90333333
Melgar|Nuñoa|210806|-14.47611111|-70.63638889
Melgar|Orurillo|210807|-14.72777778|-70.51222222
Melgar|Santa Rosa|210808|-14.6075|-70.78777778
Melgar|Umachiri|210809|-14.85388889|-70.75388889
Moho|Moho|210901|-15.36027778|-69.49972222
Moho|Conima|210902|-15.45777778|-69.43777778
Moho|Huayrapata|210903|-15.32138889|-69.34111111
Moho|Tilali|210904|-15.515|-69.34805556
San Antonio de Putina|Putina|211001|-14.91416667|-69.86888889
San Antonio de Putina|Ananea|211002|-14.67861111|-69.535
San Antonio de Putina|Pedro Vilca Apaza|211003|-15.06361111|-69.88166667
San Antonio de Putina|Quilcapuncu|211004|-14.89361111|-69.73027778
San Antonio de Putina|Sina|211005|-14.49666667|-69.28027778
San Román|Juliaca|211101|-15.48388889|-70.13333333
San Román|Cabana|211102|-15.64916667|-70.32194444
San Román|Cabanillas|211103|-15.64444444|-70.35388889
San Román|Caracoto|211104|-15.5675|-70.1025
San Román|San Miguel|211105|-15.46027778|-70.12694444
Sandia|Sandia|211201|-14.32222222|-69.46638889
Sandia|Cuyocuyo|211202|-14.47027778|-69.53722222
Sandia|Limbani|211203|-14.14972222|-69.69055556
Sandia|Patambuco|211204|-14.36166667|-69.61944444
Sandia|Phara|211205|-14.15194444|-69.66527778
Sandia|Quiaca|211206|-14.42222222|-69.345
Sandia|San Juan del Oro|211207|-14.22083333|-69.15361111
Sandia|Yanahuaya|211208|-14.25861111|-69.16944444
Sandia|Alto Inambari|211209|-14.09|-69.24333333
Sandia|San Pedro de Putina Punco|211210|-14.1125|-69.04777778
Yunguyo|Yunguyo|211301|-16.22666667|-69.09555556
Yunguyo|Anapia|211302|-16.31388889|-68.85277778
Yunguyo|Copani|211303|-16.4|-69.04027778
Yunguyo|Cuturapi|211304|-16.27055556|-69.17694444
Yunguyo|Ollaraya|211305|-16.21972222|-68.99111111
Yunguyo|Tinicachi|211306|-16.19861111|-68.96166667
Yunguyo|Unicachi|211307|-16.22361111|-68.98111111
`.trim()
export const DISTRICTS: District[] = RAW.split('\n').map(row => {
 const [province,district,ubigeo,latitude,longitude] = row.split('|')
 return {province,district,ubigeo,lat:Number(latitude),lng:Number(longitude)}
})
export const PROVINCIAL_CAPITALS: Record<string,string> = {
 'Puno':'Puno','Azángaro':'Azángaro','Carabaya':'Macusani','Chucuito':'Juli',
 'El Collao':'Ilave','Huancané':'Huancané','Lampa':'Lampa','Melgar':'Ayaviri',
 'Moho':'Moho','San Antonio de Putina':'Putina','San Román':'Juliaca',
 'Sandia':'Sandia','Yunguyo':'Yunguyo',
}
export const ALL_PROVINCES = Object.keys(PROVINCIAL_CAPITALS)
export function allDistrictsFor(province:string): District[]{return DISTRICTS.filter(d=>d.province===province)}

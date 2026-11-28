import type { BuiltInMapSourceId } from './appSettings';

export interface BuiltInMapSource {id:BuiltInMapSourceId;name:string;category:'Navegación'|'Ortofotografía'|'Cartografía';provider:string;attribution:string;url:string}

export const BUILT_IN_MAP_SOURCES:BuiltInMapSource[]=[
  {id:'osm',name:'OpenStreetMap',category:'Navegación',provider:'OpenStreetMap',attribution:'© OpenStreetMap contributors · ODbL 1.0 · https://www.openstreetmap.org/copyright',url:'https://www.openstreetmap.org/copyright'},
  {id:'opentopomap',name:'OpenTopoMap',category:'Cartografía',provider:'OpenTopoMap',attribution:'Map data: © OpenStreetMap contributors, SRTM · Map style: © OpenTopoMap (CC-BY-SA) · https://www.openstreetmap.org/copyright · https://opentopomap.org/about',url:'https://opentopomap.org/about'},
  {id:'ign-topographic',name:'Topográfico IGN',category:'Navegación',provider:'IGN/CNIG',attribution:'© Instituto Geográfico Nacional de España · CC BY 4.0',url:'https://www.ign.es/wmts/mapa-raster'},
  {id:'pnoa',name:'PNOA · España',category:'Ortofotografía',provider:'IGN/CNIG',attribution:'© Instituto Geográfico Nacional de España · PNOA · CC BY 4.0',url:'https://www.ign.es/wmts/pnoa-ma'},
  {id:'copernicus-vhr-2021',name:'Copernicus VHR 2021 · Europa · 2 m',category:'Ortofotografía',provider:'Copernicus/EEA',attribution:"Generated using European Union's Copernicus Land Monitoring Service information · VHR 2021 · Composición cartográfica ViaSpania · https://land.copernicus.eu/en/data-policy",url:'https://land.copernicus.eu/en/products/european-image-mosaic'},
  {id:'eox-s2cloudless-2016',name:'Sentinel‑2 cloudless · EOX · 2016 · 10 m',category:'Ortofotografía',provider:'EOX IT Services · Copernicus Sentinel',attribution:'Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016) · CC BY 4.0',url:'https://cloudless.eox.at/documentation/license'},
  {id:'esri-world-imagery',name:'World Imagery · Esri',category:'Ortofotografía',provider:'Esri · Maxar · Earthstar Geographics · GIS User Community',attribution:'Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community · https://www.esri.com/en-us/legal/terms/full-master-agreement',url:'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'},
  {id:'ign-lidar',name:'Mapa LiDAR · IGN',category:'Cartografía',provider:'IGN/CNIG · Sistema Cartográfico Nacional',attribution:'© IGN/CNIG · Sistema Cartográfico Nacional · PNOA-LiDAR · CC BY 4.0 · https://www.scne.es/#Mapa-LiDAR',url:'https://wms-mapa-lidar.idee.es/lidar'},
  {id:'MTN50',name:'Primera edición MTN50',category:'Cartografía',provider:'IGN/CNIG',attribution:'© Instituto Geográfico Nacional de España · CC BY 4.0',url:'https://www.ign.es/wms/primera-edicion-mtn'},
  {id:'MTN25',name:'Primera edición MTN25',category:'Cartografía',provider:'IGN/CNIG',attribution:'© Instituto Geográfico Nacional de España · CC BY 4.0',url:'https://www.ign.es/wms/primera-edicion-mtn'},
  {id:'catastrones',name:'Minutas MTN50',category:'Cartografía',provider:'IGN/CNIG',attribution:'© Instituto Geográfico Nacional de España · CC BY 4.0',url:'https://www.ign.es/wms/primera-edicion-mtn'},
  {id:'Minutas',name:'Planimetrías 1870–1950',category:'Cartografía',provider:'IGN/CNIG',attribution:'© Instituto Geográfico Nacional de España · CC BY 4.0',url:'https://www.ign.es/wms/minutas-cartograficas'},
  {id:'AMS_1956-1957',name:'Vuelo americano 1956–1957',category:'Ortofotografía',provider:'IGN/CNIG',attribution:'© Instituto Geográfico Nacional de España · PNOA histórico · CC BY 4.0',url:'https://www.ign.es/wms/pnoa-historico'},
  {id:'Interministerial_1973-1986',name:'Vuelo interministerial 1973–1986',category:'Ortofotografía',provider:'IGN/CNIG',attribution:'© Instituto Geográfico Nacional de España · PNOA histórico · CC BY 4.0',url:'https://www.ign.es/wms/pnoa-historico'},
];

export function builtInMapAttribution(id:BuiltInMapSourceId){return BUILT_IN_MAP_SOURCES.find(source=>source.id===id)?.attribution??''}

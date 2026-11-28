import {createLidarMapSource} from './lidarMap';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import TileWMS from 'ol/source/TileWMS';
import WMTS from 'ol/source/WMTS';
import WMTSTileGrid from 'ol/tilegrid/WMTS';
import { COPERNICUS_VHR_2021_LAYER, COPERNICUS_VHR_2021_WMS } from './ogc';
import {createExternalMapSource} from './externalMapLayers';
import type {ExternalMapLayer} from '../core/externalMapLayers';
import type {AppSettings} from '../core/appSettings';
import {BUILT_IN_MAP_SOURCES} from '../core/mapSources';
import {builtInMapAttribution} from '../core/mapSources';
import XYZ from 'ol/source/XYZ';

export type TerrainTextureId='ign-lidar'|'pnoa'|'copernicus-vhr-2021'|'esri-world-imagery'|'osm'|'opentopomap'|'topographic'|'mtn50'|'mtn25'|'catastrones'|'minutas'|'american'|'interministerial';
export const TERRAIN_TEXTURE_SOURCE:Record<TerrainTextureId,import('../core/appSettings').BuiltInMapSourceId>={'ign-lidar':'ign-lidar',pnoa:'pnoa','copernicus-vhr-2021':'copernicus-vhr-2021','esri-world-imagery':'esri-world-imagery',osm:'osm',opentopomap:'opentopomap',topographic:'ign-topographic',mtn50:'MTN50',mtn25:'MTN25',catastrones:'catastrones',minutas:'Minutas',american:'AMS_1956-1957',interministerial:'Interministerial_1973-1986'};
export const TERRAIN_TEXTURES:Record<TerrainTextureId,string>=Object.fromEntries(Object.entries(TERRAIN_TEXTURE_SOURCE).map(([id,sourceId])=>[id,BUILT_IN_MAP_SOURCES.find(source=>source.id===sourceId)?.name??id])) as Record<TerrainTextureId,string>;
export function terrainTextureOptions(enabledMapSources:AppSettings['enabledMapSources'],externalLayers:readonly ExternalMapLayer[]){return[...Object.entries(TERRAIN_TEXTURES).filter(([id])=>enabledMapSources[TERRAIN_TEXTURE_SOURCE[id as TerrainTextureId]]).map(([id,name])=>({id,name})),...externalLayers.map(layer=>({id:`external:${layer.id}`,name:`${layer.name} · externa`}))]}
export function terrainTextureLayerPlan(id:'none'|TerrainTextureId,externalLayers:readonly ExternalMapLayer[]){return[...(id==='none'?[]:[{id:`built-in:${id}`,opacity:1,external:null}]),...externalLayers.map(layer=>({id:layer.id,opacity:layer.opacity??1,external:layer}))]}

const resolutions=Array.from({length:20},(_,zoom)=>156543.03392804097/2**zoom),matrixIds=resolutions.map((_,zoom)=>String(zoom));
function wmts(url:string,layer:string){return new WMTS({url,layer,matrixSet:'GoogleMapsCompatible',format:'image/jpeg',projection:'EPSG:3857',style:'default',crossOrigin:'anonymous',tileGrid:new WMTSTileGrid({origin:[-20037508.342789244,20037508.342789244],resolutions,matrixIds})})}
function source(id:TerrainTextureId){if(id==='ign-lidar')return createLidarMapSource();if(id==='osm')return new OSM({crossOrigin:'anonymous'});if(id==='opentopomap')return new XYZ({url:'https://a.tile.opentopomap.org/{z}/{x}/{y}.png',crossOrigin:'anonymous',attributions:builtInMapAttribution('opentopomap')});if(id==='pnoa')return wmts('https://www.ign.es/wmts/pnoa-ma','OI.OrthoimageCoverage');if(id==='esri-world-imagery')return new XYZ({url:'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',crossOrigin:'anonymous',attributions:builtInMapAttribution('esri-world-imagery')});if(id==='copernicus-vhr-2021')return new TileWMS({url:COPERNICUS_VHR_2021_WMS,params:{LAYERS:COPERNICUS_VHR_2021_LAYER,TILED:true,FORMAT:'image/jpeg',TRANSPARENT:false},projection:'EPSG:4326',crossOrigin:'anonymous'});if(id==='topographic')return wmts('https://www.ign.es/wmts/mapa-raster','MTN');const aerial=id==='american'||id==='interministerial',plan=id==='minutas';return new TileWMS({url:aerial?'https://www.ign.es/wms/pnoa-historico':plan?'https://www.ign.es/wms/minutas-cartograficas':'https://www.ign.es/wms/primera-edicion-mtn',params:{LAYERS:id==='mtn50'?'MTN50':id==='mtn25'?'MTN25':id==='catastrones'?'catastrones':id==='minutas'?'Minutas':id==='american'?'AMS_1956-1957':'Interministerial_1973-1986',TILED:true,FORMAT:aerial?'image/jpeg':'image/png',TRANSPARENT:false},projection:'EPSG:3857',crossOrigin:'anonymous'})}

function capture(target:HTMLElement){const output=document.createElement('canvas'),context=output.getContext('2d');if(!context)throw new Error('No se pudo crear la textura cartográfica');output.width=target.clientWidth;output.height=target.clientHeight;context.fillStyle='#d8ddd9';context.fillRect(0,0,output.width,output.height);for(const canvas of target.querySelectorAll('canvas')){if(!canvas.width)continue;const opacity=Number(canvas.parentElement?.style.opacity||canvas.style.opacity||'1'),transform=canvas.style.transform,match=transform.match(/^matrix\(([^)]+)\)$/);context.save();context.globalAlpha=Number.isFinite(opacity)?opacity:1;if(match){const matrix=match[1].split(',').map(Number);context.setTransform(matrix[0],matrix[1],matrix[2],matrix[3],matrix[4],matrix[5])}context.drawImage(canvas,0,0);context.restore()}return output.toDataURL('image/png')}

/** Use real source detail, with a bounded 64 MiB RGBA texture before mipmaps. */
export function terrainTextureSize(extent:readonly number[],maxDimension=4096){
  const dx=extent[2]-extent[0],dy=extent[3]-extent[1];
  if(!Number.isFinite(dx)||!Number.isFinite(dy)||dx<=0||dy<=0)throw new Error('La extensión de la textura 3D no es válida.');
  const scale=maxDimension/Math.max(dx,dy);
  return {width:Math.max(1,Math.round(dx*scale)),height:Math.max(1,Math.round(dy*scale))};
}

export async function createTerrainTexture(id:'none'|TerrainTextureId,projectedExtent3857:[number,number,number,number],externalLayers:readonly ExternalMapLayer[]=[],maxDimension=4096){
  // The terrain mesh already supplies EPSG:3857 bounds. Reprojecting those metre
  // coordinates as if they were longitude/latitude collapses/clamps the extent.
  const projected=projectedExtent3857,{width,height}=terrainTextureSize(projected,maxDimension);
  const target=document.createElement('div');target.style.cssText=`position:fixed;left:-12000px;top:0;width:${width}px;height:${height}px`;document.body.appendChild(target);
  const plan=terrainTextureLayerPlan(id,externalLayers),layers:TileLayer[]=plan.map(item=>new TileLayer({source:item.external?createExternalMapSource(item.external):source(id as TerrainTextureId),opacity:item.opacity}));if(!layers.length)throw new Error('Seleccione al menos una capa cartográfica para preparar la textura 3D.');
  const map=new Map({target,layers,pixelRatio:1,view:new View({center:[0,0],zoom:2}),controls:[]});
  map.getView().fit(projected,{size:[width,height],padding:[0,0,0,0]});
  try{return await new Promise<string>((resolve,reject)=>{const timeout=window.setTimeout(()=>reject(new Error('El mapa tardó demasiado en preparar la textura 3D')),60000);map.once('rendercomplete',()=>{window.clearTimeout(timeout);try{resolve(capture(target))}catch(error){reject(error)}});map.renderSync()})}finally{map.setTarget(undefined);target.remove()}
}

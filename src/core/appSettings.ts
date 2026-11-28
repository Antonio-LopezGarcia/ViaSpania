import {MAX_ELEVATION_CELLS} from './elevationLimits';
import type { ReportOptions } from '../services/report';
import type { NotificationSound } from './notificationSounds';
import type { ExternalMapLayer } from './externalMapLayers';
import { ELEVATION_SOURCES, type ElevationSourceId } from './elevationSources';

export type BuiltInMapSourceId='osm'|'opentopomap'|'ign-topographic'|'pnoa'|'ign-lidar'|'copernicus-vhr-2021'|'eox-s2cloudless-2016'|'esri-world-imagery'|'MTN50'|'MTN25'|'catastrones'|'Minutas'|'AMS_1956-1957'|'Interministerial_1973-1986';
export type PaletteId='grayscale'|'terrain'|'hypsometric'|'viridis'|'alpine';

export interface AppSettings {
  language?:'es'|'en'|'it';
  firstRunCompleted?:boolean;
  checkUpdatesOnStartup?:boolean;
  tutorialEnabled:boolean;
  showPointLabels:boolean;
  labelTextSizePx?:9|11|13|15|18;
  label3dOffsetM?:number;
  label3dLeaderLine?:boolean;
  showMunicipalBoundaries:boolean;
  showUrbanNames:boolean;
  showCrosshairs:boolean;
  showScales:boolean;
  showSelectionCoordinates:boolean;
  showMdtCursorInfo:boolean;
  showSelectionMarker:boolean;
  startupProject:'last'|'new'|'disabled';
  reportDefaults:ReportOptions;
  defaultPalette:PaletteId;
  defaultTerrain3dPalette:PaletteId;
  defaultHistoricalLayer:'osm'|'opentopomap'|'ign-topographic'|'ign-lidar'|'MTN50'|'MTN25'|'catastrones'|'Minutas'|'AMS_1956-1957'|'Interministerial_1973-1986';
  defaultNavigationLayer:'osm'|'opentopomap'|'ign-topographic';
  defaultSelectionOrthophoto:'pnoa'|'ign-lidar'|'copernicus-vhr-2021'|'eox-s2cloudless-2016'|'esri-world-imagery';
  defaultTerrain3dExaggeration:1|1.5|2|2.5|3|3.5|4;
  defaultTerrain3dHighestPoint:boolean;
  defaultTerrain3dShowScale:boolean;
  terrain3dDetached?:boolean;
  processingCellLimit:5_000_000|16_000_000|32_000_000|typeof MAX_ELEVATION_CELLS;
  notificationSounds:boolean;
  notificationSound:NotificationSound;
  autoSaveEnabled:boolean;
  autoSaveIntervalMinutes:3|5|10;
  preserveOpenedProjectBackup:boolean;
  externalMapLayers:ExternalMapLayer[];
  defaultElevationSourceId:ElevationSourceId;
  enabledElevationModels:Record<ElevationSourceId,boolean>;
  enabledMapSources:Record<BuiltInMapSourceId,boolean>;
}

export const DEFAULT_APP_SETTINGS:AppSettings={tutorialEnabled:true,checkUpdatesOnStartup:false,showPointLabels:true,showMunicipalBoundaries:false,showUrbanNames:false,showCrosshairs:true,showScales:true,showSelectionCoordinates:true,showMdtCursorInfo:false,showSelectionMarker:true,startupProject:'disabled',reportDefaults:{navigation:true,pnoaOverview:true,individualRoutePages:false,terrain3d:true,historical:true,pointList:true,barrierList:true,pageSize:'a4',pageOrientation:'landscape'},defaultPalette:'terrain',defaultTerrain3dPalette:'terrain',defaultHistoricalLayer:'opentopomap',defaultNavigationLayer:'osm',defaultSelectionOrthophoto:'esri-world-imagery',defaultTerrain3dExaggeration:2,defaultTerrain3dHighestPoint:false,defaultTerrain3dShowScale:true,processingCellLimit:5_000_000,notificationSounds:true,notificationSound:'chime',autoSaveEnabled:false,autoSaveIntervalMinutes:3,preserveOpenedProjectBackup:false,externalMapLayers:[],defaultElevationSourceId:'mdt5',enabledElevationModels:{mdt5:true,mdt25:true,mdt200:true,mds05:true,copernicus30:true},enabledMapSources:{osm:true,opentopomap:true,'ign-topographic':true,pnoa:true,'ign-lidar':true,'copernicus-vhr-2021':true,'eox-s2cloudless-2016':true,'esri-world-imagery':true,MTN50:true,MTN25:true,catastrones:true,Minutas:true,'AMS_1956-1957':true,'Interministerial_1973-1986':true}};

export function recommendedCellLimit(totalMemoryBytes?:number|null):AppSettings['processingCellLimit']{if(!totalMemoryBytes)return 5_000_000;const gib=totalMemoryBytes/1073741824;if(gib<=8)return 5_000_000;if(gib<=16)return 32_000_000;return MAX_ELEVATION_CELLS}

export function normalizePointName(value:string){return Array.from(value.trimStart()).slice(0,20).join('')}
export function loadAppSettings():AppSettings{try{const stored=localStorage.getItem('viaspania.settings.v1');if(!stored)return DEFAULT_APP_SETTINGS;const parsed=JSON.parse(stored) as Partial<AppSettings>&{enabledSurfaceModels?:Partial<Record<'mds05'|'copernicus30',boolean>>};const oldSurfaces=parsed.enabledSurfaceModels;const savedExaggeration=parsed.defaultTerrain3dExaggeration;const defaultTerrain3dExaggeration=(typeof savedExaggeration==='number'&&savedExaggeration>=1&&savedExaggeration<=4?savedExaggeration:DEFAULT_APP_SETTINGS.defaultTerrain3dExaggeration) as AppSettings['defaultTerrain3dExaggeration'];const processingCellLimit=(parsed.processingCellLimit??DEFAULT_APP_SETTINGS.processingCellLimit)<5_000_000?5_000_000:parsed.processingCellLimit??DEFAULT_APP_SETTINGS.processingCellLimit;const enabledMapSources={...DEFAULT_APP_SETTINGS.enabledMapSources,...parsed.enabledMapSources};delete (enabledMapSources as Record<string,boolean>).openaerialmap;delete (enabledMapSources as Record<string,boolean>)['nasa-hls-sentinel2'];delete (enabledMapSources as Record<string,boolean>)['nasa-modis-terra'];const savedOrthophoto=(parsed as {defaultSelectionOrthophoto?:string}).defaultSelectionOrthophoto;const defaultSelectionOrthophoto=((savedOrthophoto==='openaerialmap'||savedOrthophoto==='nasa-hls-sentinel2'||savedOrthophoto==='nasa-modis-terra')?'pnoa':savedOrthophoto??DEFAULT_APP_SETTINGS.defaultSelectionOrthophoto) as AppSettings['defaultSelectionOrthophoto'];const enabledElevationModels={...DEFAULT_APP_SETTINGS.enabledElevationModels,...parsed.enabledElevationModels,mds05:parsed.enabledElevationModels?.mds05??oldSurfaces?.mds05??false,copernicus30:parsed.enabledElevationModels?.copernicus30??oldSurfaces?.copernicus30??false};const preferredElevation=parsed.defaultElevationSourceId;const defaultElevationSourceId=preferredElevation&&preferredElevation in ELEVATION_SOURCES&&enabledElevationModels[preferredElevation]?preferredElevation:(Object.keys(enabledElevationModels) as ElevationSourceId[]).find(id=>enabledElevationModels[id])??DEFAULT_APP_SETTINGS.defaultElevationSourceId;return{...DEFAULT_APP_SETTINGS,...parsed,processingCellLimit,defaultSelectionOrthophoto,defaultElevationSourceId,defaultTerrain3dExaggeration,defaultTerrain3dPalette:parsed.defaultPalette??DEFAULT_APP_SETTINGS.defaultPalette,reportDefaults:{...DEFAULT_APP_SETTINGS.reportDefaults,...parsed.reportDefaults},enabledElevationModels,enabledMapSources}}catch{return DEFAULT_APP_SETTINGS}}
export function saveAppSettings(settings:AppSettings){localStorage.setItem('viaspania.settings.v1',JSON.stringify({...settings,defaultTerrain3dPalette:settings.defaultPalette}))}
const LAST_PROJECT_KEY='viaspania.last-saved-project.v1';
export function saveLastProject(project:string){localStorage.setItem(LAST_PROJECT_KEY,project)}
export function loadLastProject(){return localStorage.getItem(LAST_PROJECT_KEY)}

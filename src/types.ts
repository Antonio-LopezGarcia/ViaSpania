import type {DataProvenance} from './core/resultProvenance';
export type PointRole = 'inicio' | 'final' | 'multipunto';
export interface PlaceProvenance {source:string;sourceId:string;displayName:string;original:[number,number];originalCrs:'EPSG:4326';projected:{crs:string;coordinate:[number,number]}}
export interface GeoPoint { provenance?:PlaceProvenance; id: number; name: string; comments: string; lon: number; lat: number; crs: 'EPSG:4326'; role: PointRole }
export interface SelectionStats { areaKm2: number; widthM: number; heightM: number; rows: number; columns: number; cells: number; diskMb: number; memoryMb: number }
export type ModelId = 'tobler' | 'tobler-off' | 'marquez-perez' | 'kondo-seino' | 'rees' | 'gkrs' | 'tripcevich' | 'alberti' | 'pandolf' | 'pandolf-corrected' | 'minetti' | 'herzog' | 'ardigo' | 'wheeled' | 'eastman' | 'irmischer-clarke' | 'uriarte-gonzalez' | 'marin-arroyo' | 'llobera-sluckin';
export type IrmischerSex='male'|'female';
export type IrmischerContext='paths'|'off-path';
export type Connectivity = 4 | 8 | 16;
export type BarrierKind = 'absolute' | 'penalty';
export interface Barrier { name?:string;coordinates: [number,number][];additionalParts?:[number,number][][];generatedBy?:'magic-ocean'; kind: BarrierKind; value: number }
export interface PreferredCorridor { id:string; name:string; coordinates:readonly [number,number][]; widthM:number; costMultiplier:number }
export type EnabledCrossingKind = 'bridge' | 'ford' | 'tunnel';
export interface EnabledCrossing { id:string; name:string; coordinates:readonly [number,number][]; kind:EnabledCrossingKind; crossingCostMultiplier:number; required?:boolean; barrierId?:string }
export type PointOfInterestMode = 'influence' | 'single-visit' | 'waypoint';
export interface PointOfInterest { id:string; name:string; category:string; coordinate:readonly [number,number]; influenceRadiusM:number; attraction:number; mode:PointOfInterestMode }
export interface RouteResult { dataProvenance?:DataProvenance; requiredWaypoints?:{id:string;name:string;coordinate:[number,number]}[]; model: ModelId; direction: string; path: number[]; coordinates?: [number,number][]; elevationsM?: number[]; slopesPercent?: number[]; cost: number; unit: string; distanceM: number; ascentM: number; descentM: number; rank?:number; costIncreasePercent?:number; sharedCellsPercent?:number; source?: string; surfaceReused?: boolean; settings?: { connectivity: Connectivity; criticalSlopePercent?: number; ardigoSpeedMs?: number; terrainMultiplier?:number; irmischerSex?:IrmischerSex; irmischerContext?:IrmischerContext } }
export interface RankedRouteResult { rank:number; result:RouteResult; costIncreasePercent:number; sharedCellsPercent:number }
export interface RankedMultirouteResult { rank:number; connections:{fromId:number;toId:number;result:RouteResult}[]; cost:number; unit:string; costIncreasePercent:number; sharedCellsPercent:number }
export interface IsochroneLine { level:number; coordinates:[number,number][] }
export interface IsochroneResult { dataProvenance?:DataProvenance; model:ModelId; icSex?:IrmischerSex|null; icContext?:IrmischerContext|null; unit:string; interval:number; maxCost:number; reachableCells:number; lines:IsochroneLine[]; surfaceWidth:number; surfaceHeight:number; surfaceValues:number[]; surfaceReused:boolean; source:string }
export interface LcpCorridorResult { dataProvenance?:DataProvenance; model:ModelId; icSex?:IrmischerSex|null; icContext?:IrmischerContext|null; unit:string; optimalCost:number; thresholdPercent:number; corridorCells:number; surfaceWidth:number; surfaceHeight:number; surfaceValues:number[]; surfaceReused:boolean; source:string }
export interface ContourResult { dataProvenance?:DataProvenance; intervalM:number; lines:IsochroneLine[]; minElevationM:number; maxElevationM:number; rasterCrs:string; resolutionM:number; nodataCells:number; source:string }
export interface ViewshedObserverResult { observerId:string; observerName:string; coordinate:[number,number]; groundElevationM:number; observerHeightM:number; surfaceWidth:number; surfaceHeight:number; surfaceValues:number[]; visibleCells:number; validCells:number }
export interface ViewshedResult { dataProvenance?:DataProvenance; observers:ViewshedObserverResult[]; rasterCrs:string; resolutionM:number; source:string; limitation:string }

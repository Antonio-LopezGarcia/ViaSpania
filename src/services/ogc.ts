export const PNOA_CAPABILITIES='https://www.ign.es/wmts/pnoa-ma?service=WMTS&request=GetCapabilities';
export const MDT_CAPABILITIES='https://servicios.idee.es/wcs-inspire/mdt?service=WCS&request=GetCapabilities&version=2.0.1';
export const MDS_CAPABILITIES='https://wcs-mds.idee.es/mds?service=WCS&request=GetCapabilities&version=2.0.1';
export const MDS_WCS='https://wcs-mds.idee.es/mds';
export const COPERNICUS_VHR_2021_WMS='https://copernicus.discomap.eea.europa.eu/arcgis/services/GioLand/VHR_2021_LAEA/ImageServer/WMSServer';
// The WMS capabilities document publishes the layer name as "0"; VHR_2021_LAEA is its title.
export const COPERNICUS_VHR_2021_LAYER='0';
export const EOX_S2CLOUDLESS_2016_XYZ='https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg';
export function parseCoverageIds(xml:string){const doc=new DOMParser().parseFromString(xml,'application/xml');if(doc.querySelector('parsererror'))throw new Error('Capabilities XML no válido');const namespaced=[...doc.getElementsByTagNameNS('*','CoverageId')];const fallback=[...doc.getElementsByTagName('wcs:CoverageId'),...doc.getElementsByTagName('CoverageId')];return [...new Set([...namespaced,...fallback].map(x=>x.textContent?.trim()).filter((value):value is string=>Boolean(value)))];}

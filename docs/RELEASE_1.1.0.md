# ViaSpania 1.1.0

## Español

Esta versión incorpora mejoras funcionales importantes en cartografía, análisis, exportación y uso de la aplicación.

### Novedades y correcciones

- **Cartografía:** se amplían las fuentes disponibles en los visores, incluidas imágenes de satélite de Esri y Sentinel-2 Cloudless 2016. Se corrige la identificación WMS de Copernicus VHR 2021.
- **Visores:** rutas, isócronas y ubicación se actualizan sin reconstruir el mapa. Se corrige el cambio de fondo y la actualización de capas en los visores comparativos.
- **Cálculos e isócronas:** se añade el multiplicador de dificultad del terreno a los perfiles compatibles y a las isócronas. Se excluyen los perfiles donde ese factor no corresponde.
- **Itinerarios:** los puntos de interés se asignan al tramo asociado a la parada más cercana; para la última parada se usa el tramo de llegada.
- **Informes y exportaciones:** se mejora la distribución de los parámetros técnicos, se incluyen los datos del multiplicador cuando se aplica y se ajustan elementos cartográficos y de exportación.
- **Interfaz y ayuda:** se incorporan ayudas contextuales, se actualiza el manual y se realizan ajustes visuales y de ubicación de controles en los modos de cálculo.
- **Idiomas:** se corrigen traducciones y textos en español, inglés e italiano.
- **Preferencias iniciales:** los visores usan por defecto la paleta de terreno y muestran el marcador de selección. Las instalaciones nuevas habilitan MDS05 y Copernicus DEM GLO-30.

---

## English

This release brings substantial improvements to mapping, analysis, exports and usability.

### Features and fixes

- **Mapping:** adds map sources to the viewers, including Esri imagery and Sentinel-2 Cloudless 2016, and corrects the WMS identifier for Copernicus VHR 2021.
- **Viewers:** routes, isochrones and location update without rebuilding the map. Background changes and layer updates in comparison viewers are fixed.
- **Calculations and isochrones:** adds a terrain difficulty multiplier to supported profiles and isochrones, excluding profiles where the factor does not apply.
- **Itineraries:** points of interest are assigned to the leg associated with the nearest stop; the final stop uses the incoming leg.
- **Reports and exports:** improves technical parameter layout, includes the multiplier when applied, and adjusts map and export elements.
- **Interface and help:** adds contextual help, updates the user manual, and refines the appearance and placement of controls in calculation modes.
- **Languages:** fixes Spanish, English and Italian translations and text.
- **Initial preferences:** viewers use the terrain palette and show the selection marker by default. New installations enable MDS05 and Copernicus DEM GLO-30.

# Empaquetado Snap

ViaSpania usa confinamiento `strict` y la extensión `gnome` en sus Snaps ARM64
con base `core24`. Los manifiestos de producción y diagnóstico deben mantener
explícita la conexión `network-status` en `apps.viaspania.plugs` y configurar
`GIO_USE_PROXY_RESOLVER: gnome` en el entorno de esa app.

## Mapas en blanco en Ubuntu 26.04 ARM

Se diagnosticó un caso en el que la interfaz arrancaba, pero los mapas quedaban
en blanco. GLib seleccionaba `GProxyResolverPortal` y las solicitudes fallaban
con `org.freedesktop.portal.Error.NotAllowed` al resolver direcciones. En el Snap
instalado tampoco aparecía la conexión `network-status`. Al iniciar la misma app
con `GIO_USE_PROXY_RESOLVER=gnome`, OpenStreetMap y OpenTopoMap devolvieron HTTP
200 y sus teselas se vieron correctamente.

Por eso los dos manifiestos fijan `GIO_USE_PROXY_RESOLVER=gnome`, y ambos flujos
de construcción inspeccionan `meta/snap.yaml` dentro del artefacto con
`scripts/verify-snap-runtime.sh`. La verificación falla si el enchufe no está
conectado a `apps.viaspania` o falta la variable. Se ejecuta en CI en los builds
de producción y diagnóstico.

El problema de cierre de WebKit al abrir DevTools es independiente y no forma
parte de esta corrección. Tampoco hay evidencia que atribuya el mapa en blanco a
Mesa; Wayland y el renderizado por software no resolvieron el diagnóstico.

## Verificación en el sistema objetivo

La inspección de `meta/snap.yaml` prueba el contenido del paquete, pero no
sustituye una prueba instalada. Antes de declarar resuelto el incidente en un
artefacto publicado, instalar el Snap ARM64 en Ubuntu 26.04, comprobar la
conexión `network-status`, confirmar en los registros que se usa el resolvedor
GNOME y verificar respuestas HTTP 200 y teselas visibles para OpenStreetMap y
OpenTopoMap. Ese ensayo requiere Linux/ARM64 con Snap; el cierre de DevTools se
debe registrar como incidencia separada.

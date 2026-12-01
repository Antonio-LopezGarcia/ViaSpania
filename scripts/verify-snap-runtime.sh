#!/usr/bin/env bash
set -euo pipefail

snap_file="${1:?Uso: verify-snap-runtime.sh <archivo.snap>}"
command -v unsquashfs >/dev/null || { echo "Falta unsquashfs para inspeccionar $snap_file" >&2; exit 2; }
test -f "$snap_file" || { echo "No existe el Snap: $snap_file" >&2; exit 2; }

temporary_dir="$(mktemp -d)"
trap 'rm -rf "$temporary_dir"' EXIT
unsquashfs -quiet -d "$temporary_dir/root" "$snap_file" meta/snap.yaml >/dev/null
manifest="$temporary_dir/root/meta/snap.yaml"
test -f "$manifest" || { echo "El artefacto no contiene meta/snap.yaml" >&2; exit 1; }

python3 - "$manifest" <<'PY'
from pathlib import Path
import re
import sys

text = Path(sys.argv[1]).read_text(encoding="utf-8")
apps = re.search(r"(?ms)^apps:\s*\n(.*?)(?=^[^ \t#][^\n]*:\s*(?:$|\s*#)|\Z)", text)
if not apps:
    raise SystemExit("No se encontró la sección apps en meta/snap.yaml")
app = re.search(r"(?ms)^  viaspania:\s*\n(.*?)(?=^  [^ \t][^\n]*:\s*(?:$|\s*#)|\Z)", apps.group(1))
if not app:
    raise SystemExit("No se encontró apps.viaspania en meta/snap.yaml")
body = app.group(1)
plugs = re.search(r"(?ms)^    plugs:\s*\n(.*?)(?=^    [^ \t][^\n]*:\s*(?:$|\s*#)|\Z)", body)
if not plugs or not re.search(r"(?m)^\s*(?:-\s*)?network-status(?:\s*:\s*.*)?\s*(?:#.*)?$", plugs.group(1)):
    raise SystemExit("El Snap generado no conecta network-status a apps.viaspania")
environment = re.search(r"(?ms)^    environment:\s*\n(.*?)(?=^    [^ \t][^\n]*:\s*(?:$|\s*#)|\Z)", body)
if not environment or not re.search(r"(?m)^      GIO_USE_PROXY_RESOLVER:\s*['\"]?gnome['\"]?\s*(?:#.*)?$", environment.group(1)):
    raise SystemExit("El Snap generado no configura GIO_USE_PROXY_RESOLVER=gnome")
print("Snap verificado: apps.viaspania incluye network-status y GIO_USE_PROXY_RESOLVER=gnome")
PY

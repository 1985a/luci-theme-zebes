#!/bin/sh
#
# Regenera la hoja de estilos única del tema (files/www/luci-static/zebes/cascade.css)
# a partir de src/base.css (Bootstrap) y src/zebes.css (capa Zebes).
#
# Minifica con rcssmin si está disponible (pip install rcssmin); si no, solo concatena
# (funciona igual, pero ocupa unos 20 KB más).
#
#   ./build.sh                 usa python3
#   PYTHON=/ruta/python ./build.sh

set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
PY="${PYTHON:-python3}"
OUT="$DIR/files/www/luci-static/zebes/cascade.css"

cat "$DIR/src/base.css" "$DIR/src/zebes.css" > "$OUT.tmp"
if "$PY" -c 'import rcssmin' 2>/dev/null; then
	"$PY" -c 'import rcssmin,sys; sys.stdout.write(rcssmin.cssmin(open(sys.argv[1]).read(), keep_bang_comments=True))' "$OUT.tmp" > "$OUT"
	rm -f "$OUT.tmp"
else
	echo "AVISO: rcssmin no está instalado; la hoja queda sin minificar." >&2
	mv "$OUT.tmp" "$OUT"
fi
echo "Generado: $OUT ($(wc -c < "$OUT") bytes)"

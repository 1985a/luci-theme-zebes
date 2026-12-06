#!/bin/sh
#
# Instalador del tema Zebes para LuCI (OpenWrt 25.12). Se ejecuta EN el router, como root.
#
#   sh install.sh                 instala y activa el tema
#   sh install.sh --no-activate   instala sin cambiar el tema activo
#
# Directamente desde GitHub (descarga la última versión publicada):
#   wget -qO- https://raw.githubusercontent.com/1985a/luci-theme-zebes/main/install.sh | sh
#
# Es seguro ejecutarlo varias veces (por ejemplo, para actualizar).

set -eu

REPO="1985a/luci-theme-zebes"
ASSET="luci-theme-zebes.tar.gz"
URL="https://github.com/$REPO/releases/latest/download/$ASSET"

TPL=/usr/share/ucode/luci/template/themes/zebes
MEDIA=/www/luci-static/zebes
MENUJS=/www/luci-static/resources/menu-zebes.js
DEFAULTS=/etc/uci-defaults/30_luci-theme-zebes

ACTIVATE=1
for arg in "$@"; do
	case "$arg" in
		--no-activate) ACTIVATE=0 ;;
		-h|--help) sed -n '3,12p' "$0" 2>/dev/null; exit 0 ;;
		*) echo "Opción desconocida: $arg" >&2; exit 1 ;;
	esac
done

die() { echo "ERROR: $*" >&2; exit 1; }

[ "$(id -u)" = 0 ] || die "hay que ejecutarlo como root, en el router."
[ -d /usr/share/ucode/luci/template/themes ] || die "no encuentro las plantillas ucode de LuCI; este tema es para OpenWrt 25.12."

if command -v apk >/dev/null 2>&1 && apk info -e luci-theme-zebes >/dev/null 2>&1; then
	die "el tema está instalado como paquete; actualízalo con apk (ver README)."
fi

# Versión de OpenWrt: solo está probado en 25.12
. /etc/openwrt_release 2>/dev/null || true
case "${DISTRIB_RELEASE:-}" in
	25.12*) ;;
	*) echo "AVISO: el tema solo está probado en OpenWrt 25.12 (este equipo: ${DISTRIB_RELEASE:-desconocida}). Se instala igualmente." ;;
esac

# Archivos: los de esta copia del repositorio o, si no están, la última versión publicada
DIR="$(cd "$(dirname "$0")" 2>/dev/null && pwd || echo /)"
WORK=""
cleanup() { if [ -n "$WORK" ]; then rm -rf "$WORK"; fi; }
trap cleanup EXIT INT TERM
if [ ! -f "$DIR/files$MEDIA/cascade.css" ]; then
	WORK="$(mktemp -d /tmp/zebes.XXXXXX)"
	echo "==> Descargando $URL"
	wget -qO "$WORK/$ASSET" "$URL" || die "no se pudo descargar el tema (¿hay Internet en el router?)."
	if wget -qO "$WORK/$ASSET.sha256" "$URL.sha256" 2>/dev/null; then
		(cd "$WORK" && sha256sum -c "$ASSET.sha256" >/dev/null) || die "la suma sha256 no coincide; descarga dañada."
	fi
	tar -C "$WORK" -xzf "$WORK/$ASSET" || die "no se pudo descomprimir el tema."
	DIR="$WORK/luci-theme-zebes"
fi
SRC="$DIR/files"

# Espacio libre en la flash (el tema ocupa unos 230 KB)
FREE_KB=$(df -k /overlay 2>/dev/null | awk 'NR==2 {print $4}')
if [ -n "$FREE_KB" ] && [ "$FREE_KB" -lt 400 ]; then
	die "solo quedan ${FREE_KB} KB libres en la flash; el tema necesita unos 300 KB."
fi

echo "==> Instalando el tema Zebes en $(uci -q get system.@system[0].hostname || hostname)"

# Copiar (se borra antes la versión anterior: sin restos de versiones viejas)
rm -rf "$MEDIA"
mkdir -p "$TPL" "$MEDIA/fonts" "$MEDIA/icons" /www/luci-static/resources
cp "$SRC$TPL/"*.ut "$TPL/"
cp "$SRC$MEDIA/cascade.css" "$SRC$MEDIA/logo.svg" "$MEDIA/"
cp "$SRC$MEDIA/fonts/"* "$MEDIA/fonts/"
cp "$SRC$MEDIA/icons/"*.svg "$MEDIA/icons/"
cp "$SRC$MENUJS" "$MENUJS"
find "$TPL" "$MEDIA" "$MENUJS" -type f -exec chmod 644 {} +

# Registrar el tema en LuCI
ZEBES_NO_ACTIVATE=1 sh "$SRC$DEFAULTS"

if [ "$ACTIVATE" = 1 ]; then
	PREV="$(uci -q get luci.main.mediaurlbase || echo /luci-static/bootstrap)"
	if [ "$PREV" != /luci-static/zebes ]; then
		uci set luci.main.zebes_prev="$PREV"
		echo "    Tema activado (el anterior era $PREV)."
	else
		echo "    Tema actualizado."
	fi
	uci set luci.main.mediaurlbase=/luci-static/zebes
	uci commit luci
fi

# Conservar los archivos tras un sysupgrade
touch /etc/sysupgrade.conf
for f in "$TPL/" "$MEDIA/" "$MENUJS"; do
	grep -qxF "$f" /etc/sysupgrade.conf || echo "$f" >> /etc/sysupgrade.conf
done

rm -f /tmp/luci-indexcache* 2>/dev/null || true
rm -rf /tmp/luci-modulecache/ 2>/dev/null || true

echo "==> Listo. Recarga LuCI en el navegador (Ctrl+Shift+R)."

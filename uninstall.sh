#!/bin/sh
#
# Desinstala el tema Zebes instalado con install.sh. Se ejecuta EN el router, como root.
# Vuelve al tema que había antes (o a Bootstrap) y borra los archivos del tema.
#
#   wget -qO- https://raw.githubusercontent.com/1985a/luci-theme-zebes/main/uninstall.sh | sh
#
# Si lo instalaste como paquete, usa en su lugar: apk del luci-theme-zebes

TPL=/usr/share/ucode/luci/template/themes/zebes
MEDIA=/www/luci-static/zebes
MENUJS=/www/luci-static/resources/menu-zebes.js

if command -v apk >/dev/null 2>&1 && apk info -e luci-theme-zebes >/dev/null 2>&1; then
	echo "El tema está instalado como paquete: apk del luci-theme-zebes" >&2
	exit 1
fi

if [ "$(uci -q get luci.main.mediaurlbase)" = /luci-static/zebes ]; then
	PREV="$(uci -q get luci.main.zebes_prev || echo /luci-static/bootstrap)"
	[ -d "/www$PREV" ] || PREV=/luci-static/bootstrap
	uci set luci.main.mediaurlbase="$PREV"
	echo "Tema restaurado: $PREV"
fi
uci -q delete luci.main.zebes_prev
uci -q delete luci.main.zebes_hue
uci -q delete luci.themes.Zebes
uci commit luci

rm -rf "$TPL" "$MEDIA"
rm -f "$MENUJS" /etc/uci-defaults/30_luci-theme-zebes

if [ -f /etc/sysupgrade.conf ]; then
	for f in "$TPL/" "$MEDIA/" "$MENUJS"; do
		sed -i "\|^$f\$|d" /etc/sysupgrade.conf
	done
fi

rm -f /tmp/luci-indexcache* 2>/dev/null
rm -rf /tmp/luci-modulecache/ 2>/dev/null
echo "Tema Zebes eliminado. Recarga LuCI en el navegador."

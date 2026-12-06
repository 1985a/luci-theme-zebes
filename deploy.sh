#!/bin/sh
#
# Instala el tema en uno o varios routers desde tu PC, por SSH (root@equipo).
# Envía los archivos dentro de la propia sesión SSH (no necesita scp ni sftp).
#
#   ./deploy.sh 192.168.1.1 192.168.1.2              instala y activa
#   ./deploy.sh --no-activate 192.168.1.1            instala sin activar
#   ./deploy.sh --uninstall 192.168.1.1              desinstala
#
# Para otro puerto o usuario, usa un alias de ~/.ssh/config como nombre del equipo.

set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
ACTION="install.sh"
ARG=""

case "${1:-}" in
	--uninstall)   ACTION="uninstall.sh"; shift ;;
	--no-activate) ARG="--no-activate"; shift ;;
esac

if [ $# -eq 0 ]; then
	echo "Uso: $0 [--no-activate|--uninstall] EQUIPO [EQUIPO ...]"
	exit 1
fi

FAILED=""
for HOST in "$@"; do
	echo
	echo "################ $HOST ################"
	case "$HOST" in *@*) TARGET="$HOST" ;; *) TARGET="root@$HOST" ;; esac
	if tar -C "$DIR" --owner=0 --group=0 -cf - files install.sh uninstall.sh | \
		ssh -o ConnectTimeout=8 "$TARGET" \
		"rm -rf /tmp/zebes-theme && mkdir -p /tmp/zebes-theme && tar -C /tmp/zebes-theme -xf - && sh /tmp/zebes-theme/$ACTION $ARG; r=\$?; rm -rf /tmp/zebes-theme; exit \$r"
	then
		echo "OK: $HOST"
	else
		echo "FALLÓ: $HOST"
		FAILED="$FAILED $HOST"
	fi
done

echo
[ -z "$FAILED" ] || { echo "Terminado con errores en:$FAILED"; exit 1; }
echo "Terminado."

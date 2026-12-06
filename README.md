# Zebes — tema moderno para LuCI (OpenWrt 25.12)

Tema para la interfaz web de OpenWrt (LuCI), pensado sobre todo para el **escritorio**:
menú lateral con iconos, buscador de páginas, modo claro y oscuro, y tarjetas limpias
en todas las páginas.

![Estado del equipo](docs/overview.png)

### Estado de los puertos

En la pantalla principal, cada puerto es una tarjeta que se lee de un vistazo, como las luces
de un switch: el icono y la velocidad cambian de color según el enlace (**verde** 1 Gb o más,
**ámbar** 100 Mb, **rojo** 10 Mb; gris si no hay cable). Debajo, una barra por cada red
(LAN, invitados, IoT…) con el color de su zona del cortafuegos, y el tráfico enviado (▲) y
recibido (▼). Un puerto que negocia a menos velocidad de la esperada salta a la vista.

![Estado de los puertos, modo claro](docs/ports.png)
![Estado de los puertos, modo oscuro](docs/ports-dark.png)

| Interfaces | Wi-Fi |
|---|---|
| ![Interfaces](docs/interfaces.png) | ![Wi-Fi](docs/wireless.png) |

| Modo oscuro | Inicio de sesión |
|---|---|
| ![Modo oscuro](docs/overview-dark.png) | ![Inicio de sesión](docs/login.png) |

![Vista en el móvil: estado, interfaces y Wi-Fi](docs/mobile.png)

Las capturas usan datos de ejemplo: direcciones, MAC y nombres no son reales.

## Qué trae

- **Menú lateral** con un icono en cada sección y subpágina. Se puede plegar para dejar solo los iconos.
- **Barra superior** con la ruta de la página, un **buscador de páginas** (tecla `/`) y el
  selector de modo **automático, claro u oscuro**. La elección se guarda en el navegador.
- **Color por router**: el nombre del equipo aparece en una píldora con un punto de color,
  y ese tono tiñe el menú. Así se distingue de un vistazo en qué router estás si tienes varios
  (ver [Color de cada router](#color-de-cada-router)).
- **Secciones como tarjetas**, pestañas tipo píldora, tablas limpias y botones con iconos
  (añadir, editar, borrar, guardar, aplicar…). La barra «Guardar y aplicar» queda fija al pie.
- **Iconos nuevos** para Wi-Fi, señal, puertos, puentes, VLAN, WireGuard y demás tipos de
  interfaz, y **estado de los puertos en color**: verde 1 Gb o más, ámbar 100 Mb, rojo 10 Mb,
  también en la tabla de VLAN de los puentes (ver [Estado de los puertos](#estado-de-los-puertos)).
- **Pantalla de inicio de sesión** propia.
- **Ligero**: unos 230 KB en el router, una sola hoja de estilos minificada, fuentes
  IBM Plex incluidas (no necesita Internet) y sin efectos costosos. Respeta la opción
  «reducir movimiento» del sistema.

## Compatibilidad y limitaciones

- **Probado solo en OpenWrt 25.12** (25.12.6, LuCI 26.330) en routers Qualcomm (ipq807x)
  y MediaTek (mt7622). En otras versiones el instalador avisa y continúa, pero **no está
  probado**: LuCI cambia sus plantillas entre versiones y algo podría verse mal.
  No funciona en versiones con LuCI en Lua (OpenWrt 23.05 y anteriores).
- **Está hecho para el escritorio.** En el **móvil** se puede usar, con algunas limitaciones:
  - Interfaces y Wi-Fi se muestran como tarjetas con botones de icono (reiniciar ↻, apagar ⏻,
    editar ✎, borrar 🗑, buscar redes 🔍, añadir +). Si mantienes pulsado un botón ves su nombre.
  - Las demás tablas anchas (cortafuegos, DHCP, procesos…) no se reorganizan: se
    desplazan de lado dentro de su tarjeta.
  - Algunas páginas de paquetes de terceros pueden traer estilos propios que no se adaptan.
- Se apoya en la hoja de estilos del tema oficial **Bootstrap**, así que las páginas de
  paquetes que funcionan con Bootstrap deberían verse bien.

## Instalar

Hay tres formas; elige una.

### 1. En una línea, desde el router

Entra por SSH al router como `root` y ejecuta:

```sh
wget -qO- https://raw.githubusercontent.com/1985a/luci-theme-zebes/main/install.sh | sh
```

Descarga la última versión publicada, comprueba su suma sha256, copia los archivos,
activa el tema y guarda el que tenías antes para poder volver. Después recarga LuCI en
el navegador con **Ctrl+Shift+R**.

Para instalarlo sin activarlo (lo eliges luego en **Sistema › Sistema › Idioma y estilo**):

```sh
wget -qO /tmp/install.sh https://raw.githubusercontent.com/1985a/luci-theme-zebes/main/install.sh
sh /tmp/install.sh --no-activate
```

Con este método los archivos se añaden a `/etc/sysupgrade.conf`, así que se conservan al
actualizar el firmware con sysupgrade conservando la configuración.

### 2. Como paquete `.apk`

Descarga `luci-theme-zebes-<versión>.apk` de la [última versión](https://github.com/1985a/luci-theme-zebes/releases/latest),
cópialo al router y:

```sh
apk add --allow-untrusted /tmp/luci-theme-zebes-*.apk
```

`--allow-untrusted` hace falta porque el paquete no está firmado con la clave de OpenWrt.
La primera vez se activa solo. Para quitarlo: `apk del luci-theme-zebes` (vuelve al tema anterior).

### 3. Desde tu PC a varios routers

Con una copia del repositorio y acceso SSH como `root`:

```sh
git clone https://github.com/1985a/luci-theme-zebes.git
cd luci-theme-zebes
./deploy.sh 192.168.1.1 192.168.1.2 192.168.1.3
```

Envía los archivos dentro de la propia sesión SSH (no necesita `scp` ni `sftp`) y ejecuta
`install.sh` en cada router. También admite `--no-activate` y `--uninstall`. Para otro
puerto o usuario, usa un alias de `~/.ssh/config` como nombre del equipo.

## Idioma

Los textos de LuCI salen en el idioma que tengas instalado. Para verlos en español:

```sh
apk update && apk add luci-i18n-base-es
```

## Color de cada router

Por defecto, cada router recibe un color estable calculado a partir de su nombre.
Para elegirlo tú, indica un tono de 0 a 359 (rueda de color HSL: 0 rojo, 35 ámbar,
150 verde, 222 azul, 280 morado):

```sh
uci set luci.main.zebes_hue=150 && uci commit luci
```

Para volver al color automático: `uci delete luci.main.zebes_hue && uci commit luci`.

## Desinstalar

Si lo instalaste con `install.sh` o `deploy.sh`:

```sh
wget -qO- https://raw.githubusercontent.com/1985a/luci-theme-zebes/main/uninstall.sh | sh
```

Vuelve al tema que tenías antes (o a Bootstrap) y borra los archivos.
Si lo instalaste como paquete: `apk del luci-theme-zebes`.

### Si LuCI no carga

Entra por SSH y vuelve a Bootstrap:

```sh
uci set luci.main.mediaurlbase=/luci-static/bootstrap && uci commit luci
```

## Archivos que instala

```
/usr/share/ucode/luci/template/themes/zebes/{header,footer,sysauth}.ut
/www/luci-static/zebes/{cascade.css,logo.svg,fonts/,icons/}
/www/luci-static/resources/menu-zebes.js
/etc/uci-defaults/30_luci-theme-zebes      (registra el tema; se borra tras ejecutarse)
```

Opciones en `/etc/config/luci`: `luci.themes.Zebes`, `luci.main.zebes_prev` (tema anterior)
y, si la pones tú, `luci.main.zebes_hue`.

## Modificar el estilo

El CSS fuente está en `src/`: `base.css` (del tema Bootstrap) y `zebes.css` (la capa del tema).
Tras editarlo, regenera la hoja única y vuelve a instalar:

```sh
pip install rcssmin      # opcional, para minificar
./build.sh
./deploy.sh 192.168.1.1
```

El paquete `.apk` se construye con el SDK de OpenWrt 25.12 en GitHub Actions
(`.github/workflows/release.yml`); el `Makefile` sirve también para compilarlo con tu propio SDK
copiando el repositorio a `package/luci-theme-zebes`.

## Licencias

- Código del tema: [Apache License 2.0](LICENSE). `base.css` y la estructura de plantillas y
  menú derivan de [luci-theme-bootstrap](https://github.com/openwrt/luci/tree/master/themes/luci-theme-bootstrap)
  (Apache License 2.0).
- Fuentes IBM Plex: SIL Open Font License 1.1
  ([`OFL-IBM-Plex.txt`](files/www/luci-static/zebes/fonts/OFL-IBM-Plex.txt)).

Tema independiente; no es un proyecto oficial de OpenWrt.

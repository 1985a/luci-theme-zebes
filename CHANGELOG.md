# Cambios

## 1.0.1

- `install.sh` terminaba con código 1 aunque la instalación fuera bien (al instalar desde
  una copia local o con `deploy.sh`, que entonces la daba por fallida).

## 1.0.0

Primera versión publicada. Probada en OpenWrt 25.12.6 (LuCI 26.330).

- Menú lateral con iconos (plegable), buscador de páginas (`/`), modo automático, claro u oscuro.
- Color por router: automático a partir del nombre o fijo con `luci.main.zebes_hue`.
- Secciones como tarjetas, botones con iconos, barra «Guardar y aplicar» fija al pie.
- Iconos nuevos de interfaces, señal y puertos; velocidad de los puertos en color.
- Pantalla de inicio de sesión propia; fuentes IBM Plex incluidas.
- Vista móvil (hasta 720 px): Interfaces y Wi-Fi como tarjetas con botones de icono,
  barra superior en una línea, estado de puertos sin solaparse, botones que bajan de línea
  en vez de salirse.
- Instalador de una línea (`install.sh`), desinstalador, despliegue a varios routers por SSH
  (`deploy.sh`) y paquete `.apk` construido con el SDK de OpenWrt.

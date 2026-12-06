# Paquete de OpenWrt para luci-theme-zebes.
# Se construye con el SDK de OpenWrt copiando este repositorio a package/luci-theme-zebes
# (lo hace .github/workflows/release.yml).

include $(TOPDIR)/rules.mk

PKG_NAME:=luci-theme-zebes
PKG_VERSION:=1.0.0
PKG_RELEASE:=1

PKG_LICENSE:=Apache-2.0 OFL-1.1
PKG_LICENSE_FILES:=LICENSE files/www/luci-static/zebes/fonts/OFL-IBM-Plex.txt

include $(INCLUDE_DIR)/package.mk

define Package/luci-theme-zebes
  SECTION:=luci
  CATEGORY:=LuCI
  SUBMENU:=4. Themes
  TITLE:=Zebes theme for LuCI
  URL:=https://github.com/1985a/luci-theme-zebes
  DEPENDS:=+luci-base
  PKGARCH:=all
endef

define Package/luci-theme-zebes/description
  Modern theme for LuCI: side menu with icons, page search, light/dark mode,
  per-router accent colour and modern interface icons. Desktop-first; usable
  on phones with some limitations. Tested on OpenWrt 25.12.
endef

define Build/Compile
endef

define Package/luci-theme-zebes/install
	$(CP) ./files/* $(1)/
	$(INSTALL_DIR) $(1)/usr/share/doc/luci-theme-zebes
	$(INSTALL_DATA) ./LICENSE $(1)/usr/share/doc/luci-theme-zebes/
endef

define Package/luci-theme-zebes/prerm
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] && exit 0
if [ "$$(uci -q get luci.main.mediaurlbase)" = /luci-static/zebes ]; then
	prev="$$(uci -q get luci.main.zebes_prev || echo /luci-static/bootstrap)"
	[ -d "/www$$prev" ] || prev=/luci-static/bootstrap
	uci set luci.main.mediaurlbase="$$prev"
fi
uci -q delete luci.main.zebes_prev
uci -q delete luci.themes.Zebes
uci commit luci
rm -f /tmp/luci-indexcache* 2>/dev/null
rm -rf /tmp/luci-modulecache/ 2>/dev/null
exit 0
endef

$(eval $(call BuildPackage,luci-theme-zebes))

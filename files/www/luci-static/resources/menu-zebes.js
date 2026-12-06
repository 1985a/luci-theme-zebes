'use strict';
'require baseclass';
'require ui';

/*
 * luci-theme-zebes — menú lateral con iconos, ruta, buscador de páginas,
 * selector de tema (auto/claro/oscuro) y menú plegable.
 * Basado en menu-bootstrap.js (Apache License 2.0).
 */

const P = {
	/* secciones principales */
	status:     'M12 14l4-4M3.5 17a9 9 0 1 1 17 0',
	system:     'M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM9.5 9.5h5v5h-5z',
	services:   'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5',
	network:    'M10 3h4v4h-4zM3 17h4v4H3zM17 17h4v4h-4zM12 7v5M5 17v-3h14v3',
	vpn:        'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9.5 12.5l2 2 3.5-4',
	nas:        'M4 5h16v6H4zM4 13h16v6H4zM8 8h.01M8 16h.01',
	statistics: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
	docker:     'M3 12h18c0 4.5-3.5 8-9 8s-9-3.5-9-8zM6 9h3v3H6zM9 9h3v3H9zM12 9h3v3h-3zM9 6h3v3H9z',
	logout:     'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3',

	/* subpáginas habituales */
	overview:   'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z',
	routes:     'M6 3v12a3 3 0 0 0 3 3h9M15 15l3 3-3 3M6 3a2 2 0 1 0 0 .01',
	firewall:   'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
	nftables:   'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
	iptables:   'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
	syslog:     'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',
	logs:       'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',
	dmesg:      'M4 5h16v14H4zM7 9l3 3-3 3M12 15h5',
	processes:  'M4 6h16M4 12h10M4 18h6M18 12l2 2-2 2M16 18h4',
	realtime:   'M3 12h4l3-8 4 16 3-8h4',
	channel_analysis: 'M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01M3 20h18',
	wireguard:  'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
	nlbw:       'M4 20V10M10 20V4M16 20v-7M22 20H2',

	admin:      'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
	'package-manager': 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5',
	opkg:       'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5',
	startup:    'M12 3v8M6.3 7.3a8 8 0 1 0 11.4 0',
	crontab:    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
	mounts:     'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
	leds:       'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z',
	flash:      'M12 3v12M7 10l5 5 5-5M4 19h16',
	reboot:     'M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6',
	attendedsysupgrade: 'M12 21V9M7 14l5-5 5 5M4 5h16',
	commands:   'M4 5h16v14H4zM7 9l3 3-3 3M12 15h5',
	ttyd:       'M4 5h16v14H4zM7 9l3 3-3 3M12 15h5',

	interfaces: 'M4 6h16v12H4zM8 18v-3M12 18v-3M16 18v-3M9 6v3h6V6',
	wireless:   'M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0M12 19.5h.01',
	dhcp:       'M5 5h14v10H5zM2 19h20M9 10h6',
	hosts:      'M5 5h14v10H5zM2 19h20',
	dns:        'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z',
	switch:     'M3 8h18v8H3zM7 12h.01M11 12h.01M15 12h.01M7 16v3M17 16v3',
	routesj:    'M6 3v12a3 3 0 0 0 3 3h9M15 15l3 3-3 3M6 3a2 2 0 1 0 0 .01',
	connections:'M3 12h4l3-8 4 16 3-8h4',
	load:       'M3 12h4l3-8 4 16 3-8h4',
	bandwidth:  'M4 20V10M10 20V4M16 20v-7M22 20H2',
	password:   'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
	dropbear:   'M4 5h16v14H4zM7 9l3 3-3 3M12 15h5',
	sshkeys:    'M15 7a4 4 0 1 1-3.9 5H3v3h3v3h3v-3h2.1A4 4 0 0 1 15 7z',
	repokeys:   'M15 7a4 4 0 1 1-3.9 5H3v3h3v3h3v-3h2.1A4 4 0 0 1 15 7z',
	uhttpd:     'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18',
	diagnostics:'M3 12h4l3-8 4 16 3-8h4',
	usteer:     'M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01M16 3l3 3-3 3M8 3L5 6l3 3',
	'usteer-moderno': 'M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01M16 3l3 3-3 3M8 3L5 6l3 3',
	sqm:        'M4 20V10M10 20V4M16 20v-7M22 20H2',
	ddns:       'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z',
	upnp:       'M7 17l10-10M9 7h8v8',
	wol:        'M12 3v8M6.3 7.3a8 8 0 1 0 11.4 0',
	adblock:    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.6 5.6l12.8 12.8',

	_default:   'M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0'
};

/* Algunas rutas comparten nombre de nodo con significado distinto según la sección */
const ALIAS = {
	'network/network': 'interfaces',
	'system/system': 'system',
	'status/overview': 'overview'
};

/* E() de LuCI crea elementos HTML; los SVG se crean a partir de marcado
 * para que tengan el espacio de nombres correcto. Las rutas son constantes. */
function svg(cls, d) {
	return E('<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>');
}

function icon(name, parentName) {
	const key = ALIAS[parentName + '/' + name] || name;
	return svg('zb-ico', P.hasOwnProperty(key) ? P[key] : P._default);
}

/* Los iconos de LuCI ya llegan redirigidos al tema desde footer.ut (sin doble descarga).
 * Aquí solo se cubren las imágenes que no pasan por L.resource() y se colorea
 * la velocidad de los puertos. */
const THEME_ICON_RE = /^((alias|bridge|ethernet|switch|tunnel|vlan|vrf|wifi|wireguard)(_disabled)?|port_(up|down|pse_up|pse_down)(_100|_10)?|signal-(none|000-000|000-025|025-050|050-075|075-100)|loading)$/;
const ICON_RE = /\/luci-static\/(resources|zebes)\/icons\/([A-Za-z0-9_-]+)\.svg(?:\?.*)?$/;

/* Velocidad del enlace leída del texto junto al icono: "1 GbE", "100 M", "1000FD", "10HD"… */
function linkSpeed(box) {
	const m = (box.textContent || '').match(/(\d+(?:[.,]\d+)?)\s*(GbE|Gb|G|FD|HD|Mb|M)\b/i);
	if (!m) return null;
	let n = parseFloat(m[1].replace(',', '.'));
	if (/^g/i.test(m[2])) n *= 1000;
	return n;
}

/* Color tipo LED: verde ≥ 1G, ámbar 100M, rojo 10M */
function speedClass(mbps) {
	if (mbps == null) return null;
	if (mbps >= 1000) return '1g';
	if (mbps >= 100) return '100m';
	return '10m';
}

function fixIcon(img) {
	const src = img.getAttribute('src');
	if (!src || src.indexOf('/icons/') < 0) return;
	const m = src.match(ICON_RE);
	if (!m) return;

	let name = m[2];
	if (!THEME_ICON_RE.test(name)) return;

	if (name === 'port_up' || name === 'port_pse_up') {
		const box = img.closest('.ifacebadge, .ifacebox-body');
		const cls = box ? speedClass(linkSpeed(box)) : null;
		if (cls === '100m') name += '_100';
		else if (cls === '10m') name += '_10';
		if (box && cls && !box.classList.contains('zb-speed-' + cls)) {
			box.classList.remove('zb-speed-1g', 'zb-speed-100m', 'zb-speed-10m');
			box.classList.add('zb-speed-' + cls);
		}
	}

	const want = L.env.media + '/icons/' + name + '.svg?v=8';
	if (src !== want) img.setAttribute('src', want);
	if (!img.classList.contains('zb-icon')) img.classList.add('zb-icon');
}

/* Las ventanas que contienen tablas se ensanchan (sustituye a :has(), más barato) */
function fixModal(node) {
	const modal = node.closest ? node.closest('.modal') : null;
	if (modal) modal.classList.toggle('zb-modal-wide', !!modal.querySelector('table, .table, .cbi-tabmenu'));
}

/* Ajuste de celdas de tabla según su contenido (independiente del idioma):
 *  - MAC, IP, tiempos y "-": nunca se parten
 *  - "nombre (nombre.dominio)": nombre arriba y dominio debajo, en pequeño
 *  - cadenas largas sin espacios (DUID…): pueden partirse, en letra pequeña */
const RE_MAC = /^([0-9a-f]{2}[:-]){5}[0-9a-f]{2}$/i;
const RE_IP4 = /^\d{1,3}(\.\d{1,3}){3}(\/\d{1,2})?(:\d+)?$/;
const RE_IP6 = /^[0-9a-f:]{2,39}(\/\d{1,3})?$/i;
const RE_TIME = /^(\d+\s?[dhms]\s*)+$/;
const RE_HOST = /^([^()]+?) \(([^()\s]+\.[^()\s]+)\)$/;

const SKIP_CELL = 'input, select, textarea, button, .btn, .cbi-button, .cbi-dropdown, .cbi-dynlist, img, table, .table, .ifacebadge, .zonebadge, .zb-h1';
const RE_HEX = /^[0-9a-f:.\-]{16,}$/i;

function tuneCell(td) {
	if (td.querySelector(SKIP_CELL))
		return;

	const t = td.textContent.trim();
	if (!t) return;

	if (t === '-' || t.length < 4 || RE_MAC.test(t) || RE_IP4.test(t) || RE_TIME.test(t) || (t.indexOf(':') > -1 && RE_IP6.test(t))) {
		td.classList.add('zb-nw');
		return;
	}

	const m = (td.childNodes.length === 1 && td.firstChild.nodeType === 3) ? t.match(RE_HOST) : null;
	if (m) {
		td.textContent = '';
		td.appendChild(E('span', { 'class': 'zb-h1' }, m[1]));
		/* el dominio solo se parte después de un punto */
		const parts = m[2].split('.');
		const h2 = E('span', { 'class': 'zb-h2' });
		parts.forEach((p, i) => {
			h2.appendChild(document.createTextNode(i < parts.length - 1 ? p + '.' : p));
			if (i < parts.length - 1) h2.appendChild(document.createElement('wbr'));
		});
		td.appendChild(h2);
		return;
	}

	/* identificadores largos (DUID…) en letra monoespaciada; el resto de palabras largas, en la letra normal */
	if (t.indexOf(' ') < 0 && RE_HEX.test(t))
		td.classList.add('zb-ba');
	else if (t.length >= 16 && t.indexOf(' ') < 0)
		td.classList.add('zb-bw');
}

/* Marca por qué lado hay más tabla oculta (para el degradado indicador). */
function updateMore(t) {
	const scrollable = t.classList.contains('zb-tscroll');
	const l = scrollable && t.scrollLeft > 2;
	const r = scrollable && t.scrollLeft + t.clientWidth < t.scrollWidth - 2;
	t.classList.toggle('zb-more-l', l);
	t.classList.toggle('zb-more-r', r);
}

/* Último recurso: una tabla que no cabe en su tarjeta se desplaza dentro de ella. */
function fitTable(t) {
	fitTableInner(t);
	if (t.classList.contains('zb-tscroll') && !t._zbScroll) {
		t._zbScroll = true;
		t.addEventListener('scroll', () => updateMore(t), { passive: true });
	}
	t.classList.toggle('zb-sticky-act', t.classList.contains('zb-tscroll') && !!t.querySelector('.td.cbi-section-actions'));
	updateMore(t);
}

function overflows(t, box) {
	/* borde derecho de la tabla frente al borde interior de su contenedor (sin el relleno) */
	const cs = getComputedStyle(box), br = box.getBoundingClientRect();
	const limit = br.right - (parseFloat(cs.borderRightWidth) || 0) - (parseFloat(cs.paddingRight) || 0);
	return t.getBoundingClientRect().right > limit + 1;
}

function fitTableInner(t) {
	if (!t.isConnected || t.closest('.cbi-dropdown')) return;
	const box = t.parentElement;
	if (!box) return;
	if (t.classList.contains('zb-tscroll')) {
		/* ¿ya cabría sin desplazamiento? (la ventana se agrandó) */
		t.classList.remove('zb-tscroll');
		if (overflows(t, box)) t.classList.add('zb-tscroll');
		return;
	}
	if (t.offsetWidth && overflows(t, box))
		t.classList.add('zb-tscroll');
}

function fitTables(root) {
	const list = (root.matches && root.matches('.table, table')) ? [ root ] : (root.querySelectorAll ? root.querySelectorAll('.table, table') : []);
	for (let i = 0; i < list.length && i < 200; i++) fitTable(list[i]);
}

function tuneCells(root) {
	const cells = root.matches && root.matches('.td, td') ? [ root ] : root.querySelectorAll('.table .td, table td');
	for (let i = 0; i < cells.length && i < 2000; i++)
		tuneCell(cells[i]);
}

function watchIcons() {
	const imgs = document.body.getElementsByTagName('img');
	for (let i = 0; i < imgs.length; i++) fixIcon(imgs[i]);
	tuneCells(document.body);

	let pending = [];
	let scheduled = false;
	const flush = () => {
		scheduled = false;
		const list = pending;
		pending = [];
		for (const n of list) {
			if (n.tagName === 'IMG') fixIcon(n);
			else {
				const sub = n.getElementsByTagName('img');
				for (let i = 0; i < sub.length; i++) fixIcon(sub[i]);
			}
			fixModal(n);
			if (n.matches('.tr, tr, .td, td, .table, table') || n.querySelector('.td, td')) {
				tuneCells(n);
				const t = n.closest ? n.closest('.table, table') : null;
				fitTables(t || n);
			}
		}
	};

	/* al cambiar el tamaño de la ventana o abrir pestañas, se recomprueban las tablas visibles */
	let rt = null;
	const refit = () => { rt = null; fitTables(document.getElementById('maincontent') || document.body); document.querySelectorAll('.modal').forEach(fitTables); };
	window.addEventListener('resize', () => { if (rt) clearTimeout(rt); rt = setTimeout(refit, 150); });
	document.addEventListener('click', (ev) => {
		if (ev.target.closest && ev.target.closest('.cbi-tabmenu, .tabs')) setTimeout(refit, 60);
	});
	setTimeout(refit, 0);

	new MutationObserver((records) => {
		for (const r of records) {
			if (r.type === 'attributes') {
				if (r.target.tagName === 'IMG') pending.push(r.target);
				continue;
			}
			for (const n of r.addedNodes)
				if (n.nodeType === 1) pending.push(n);
		}
		/* se agrupan los cambios de cada refresco en una sola pasada */
		if (pending.length && !scheduled) {
			scheduled = true;
			window.requestAnimationFrame(flush);
		}
	}).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: [ 'src' ] });
}

function storage(k, v) {
	try {
		if (arguments.length > 1) {
			if (v == null) localStorage.removeItem(k);
			else localStorage.setItem(k, v);
		}
		return localStorage.getItem(k);
	}
	catch (e) { return null; }
}

return baseclass.extend({
	__init__() {
		this.pages = [];
		watchIcons();
		this.bindChrome();
		ui.menu.load().then((tree) => this.render(tree));
	},

	/* --- controles de la interfaz --- */

	bindChrome() {
		const root = document.documentElement;
		const themeBtn = document.getElementById('zb-theme-btn');
		const collapse = document.getElementById('zb-collapse');
		const menuBtn = document.getElementById('zb-menu-btn');
		const scrim = document.getElementById('zb-scrim');

		const labels = { auto: 'automático', light: 'claro', dark: 'oscuro' };
		const syncTheme = () => {
			const p = root.getAttribute('data-zb-pref') || 'auto';
			if (themeBtn) {
				themeBtn.title = 'Tema: ' + labels[p] + ' (clic para cambiar)';
				themeBtn.setAttribute('aria-label', themeBtn.title);
			}
		};

		if (themeBtn) {
			themeBtn.addEventListener('click', () => {
				const order = [ 'auto', 'light', 'dark' ];
				const cur = root.getAttribute('data-zb-pref') || 'auto';
				const next = order[(order.indexOf(cur) + 1) % order.length];
				storage('zebes-theme', next === 'auto' ? null : next);
				if (window.zebesApplyTheme) window.zebesApplyTheme();
				syncTheme();
			});
			syncTheme();
		}

		if (collapse) {
			collapse.addEventListener('click', () => {
				const on = root.getAttribute('data-zb-collapsed') !== 'true';
				root.setAttribute('data-zb-collapsed', on ? 'true' : 'false');
				storage('zebes-sidebar', on ? 'collapsed' : null);
				collapse.setAttribute('aria-label', on ? 'Expandir menú' : 'Contraer menú');
				collapse.title = collapse.getAttribute('aria-label');
			});
		}

		const closeNav = () => {
			document.body.classList.remove('zb-nav-open');
			if (scrim) scrim.hidden = true;
		};

		if (menuBtn) {
			menuBtn.addEventListener('click', () => {
				const open = !document.body.classList.contains('zb-nav-open');
				document.body.classList.toggle('zb-nav-open', open);
				if (scrim) scrim.hidden = !open;
			});
		}
		if (scrim) scrim.addEventListener('click', closeNav);

		document.addEventListener('keydown', (ev) => {
			if (ev.key === 'Escape') closeNav();
		});
	},

	/* --- menú --- */

	render(tree) {
		let node = tree;
		let url = '';

		this.renderModeMenu(tree);

		if (L.env.dispatchpath.length >= 3) {
			for (let i = 0; i < 3 && node; i++) {
				node = node.children[L.env.dispatchpath[i]];
				url = url + (url ? '/' : '') + L.env.dispatchpath[i];
			}

			if (node)
				this.renderTabMenu(node, url);
		}

		this.renderCrumb(tree);
		this.bindSearch();
	},

	renderTabMenu(tree, url, level) {
		const container = document.querySelector('#tabmenu');
		const ul = E('ul', { 'class': 'tabs' });
		const children = ui.menu.getChildren(tree);
		let activeNode = null;

		children.forEach(child => {
			const isActive = (L.env.dispatchpath[3 + (level || 0)] == child.name);
			const className = 'tabmenu-item-%s %s'.format(child.name, isActive ? ' active' : '');

			ul.appendChild(E('li', { 'class': className }, [
				E('a', { 'href': L.url(url, child.name) }, [ _(child.title) ])
			]));

			if (isActive)
				activeNode = child;
		});

		if (ul.children.length == 0)
			return E([]);

		container.appendChild(ul);
		container.style.display = '';

		if (activeNode)
			this.renderTabMenu(activeNode, url + '/' + activeNode.name, (level || 0) + 1);

		return ul;
	},

	renderMainMenu(tree, url) {
		const ul = document.querySelector('#topmenu');
		const children = ui.menu.getChildren(tree);
		const activeTop = L.env.dispatchpath[1];
		const activeSub = L.env.dispatchpath[2];
		const bottom = [];

		children.forEach(child => {
			const subs = ui.menu.getChildren(child);
			const topUrl = url + '/' + child.name;
			const isActive = child.name === activeTop;
			const title = _(child.title);

			if (!subs.length) {
				const li = E('li', { 'class': 'zb-top zb-leaf' + (isActive ? ' active' : '') }, [
					E('a', { 'class': 'zb-top-link', 'href': L.url(topUrl), 'title': title }, [
						icon(child.name, ''), E('span', { 'class': 'zb-label' }, title)
					])
				]);
				this.pages.push({ title: title, path: title, url: L.url(topUrl) });
				if (child.name === 'logout') bottom.push(li); else ul.appendChild(li);
				return;
			}

			const sub = E('ul', { 'class': 'zb-sub', 'id': 'zb-sub-' + child.name });
			subs.forEach(s => {
				const st = _(s.title);
				const subActive = isActive && s.name === activeSub;
				sub.appendChild(E('li', { 'class': subActive ? 'active' : '' }, [
					E('a', { 'href': L.url(topUrl, s.name), 'title': st, 'aria-current': subActive ? 'page' : null }, [
						icon(s.name, child.name), E('span', { 'class': 'zb-label' }, st)
					])
				]));
				this.pages.push({ title: st, path: title + ' › ' + st, url: L.url(topUrl, s.name) });

				ui.menu.getChildren(s).forEach(t => {
					const tt = _(t.title);
					this.pages.push({ title: tt, path: title + ' › ' + st + ' › ' + tt, url: L.url(topUrl, s.name, t.name) });
				});
			});

			const btn = E('button', {
				'type': 'button',
				'class': 'zb-top-link',
				'aria-expanded': isActive ? 'true' : 'false',
				'aria-controls': 'zb-sub-' + child.name,
				'title': title
			}, [
				icon(child.name, ''),
				E('span', { 'class': 'zb-label' }, title),
				svg('zb-caret', 'M6 9l6 6 6-6')
			]);

			const li = E('li', { 'class': 'zb-top' + (isActive ? ' active open' : '') }, [ btn, sub ]);

			btn.addEventListener('click', () => {
				/* con el menú contraído, el clic lleva a la primera subpágina */
				if (document.documentElement.getAttribute('data-zb-collapsed') === 'true' &&
				    window.matchMedia('(min-width: 900px)').matches) {
					location.href = L.url(topUrl, subs[0].name);
					return;
				}
				const open = !li.classList.contains('open');
				li.classList.toggle('open', open);
				btn.setAttribute('aria-expanded', open ? 'true' : 'false');
			});

			ul.appendChild(li);
		});

		bottom.forEach(li => {
			li.classList.add('zb-bottom');
			ul.appendChild(li);
		});

		ul.style.display = '';
		return ul;
	},

	renderModeMenu(tree) {
		const ul = document.querySelector('#modemenu');
		const children = ui.menu.getChildren(tree);

		children.forEach((child, index) => {
			const isActive = L.env.requestpath.length
				? child.name === L.env.requestpath[0]
				: index === 0;

			ul.appendChild(E('li', { 'class': isActive ? 'active' : '' }, [
				E('a', { 'href': L.url(child.name) }, [ _(child.title) ])
			]));

			if (isActive)
				this.renderMainMenu(child, child.name);
		});

		if (ul.children.length > 1)
			ul.style.display = '';
	},

	/* --- ruta (migas de pan) --- */

	renderCrumb(tree) {
		const crumb = document.getElementById('zb-crumb');
		if (!crumb) return;

		const parts = [];
		let node = tree;
		let url = '';
		const path = L.env.dispatchpath || [];

		for (let i = 0; i < path.length && node && node.children; i++) {
			node = node.children[path[i]];
			url += (url ? '/' : '') + path[i];
			if (i === 0 || !node || !node.title) continue;
			parts.push({ title: _(node.title), url: L.url(url) });
		}

		const ol = E('ol');
		parts.forEach((p, i) => {
			const last = i === parts.length - 1;
			ol.appendChild(E('li', {}, last
				? E('span', { 'aria-current': 'page' }, p.title)
				: E('a', { 'href': p.url }, p.title)));
		});
		crumb.appendChild(ol);
	},

	/* --- buscador de páginas --- */

	bindSearch() {
		const input = document.getElementById('zb-search-input');
		const list = document.getElementById('zb-search-results');
		if (!input || !list) return;

		const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
		let hits = [];
		let sel = 0;

		const paint = () => {
			while (list.firstChild) list.removeChild(list.firstChild);
			if (!hits.length) {
				list.appendChild(E('li', { 'class': 'zb-empty' }, input.value ? 'Sin resultados' : ''));
				list.hidden = !input.value;
				return;
			}
			hits.forEach((h, i) => {
				list.appendChild(E('li', { 'class': i === sel ? 'sel' : '' }, [
					E('a', { 'href': h.url }, [ E('b', {}, h.title), E('span', {}, h.path) ])
				]));
			});
			list.hidden = false;
		};

		input.addEventListener('input', () => {
			const q = norm(input.value.trim());
			sel = 0;
			hits = q ? this.pages.filter(p => norm(p.path).indexOf(q) > -1).slice(0, 8) : [];
			paint();
		});

		input.addEventListener('keydown', (ev) => {
			if (ev.key === 'ArrowDown' && hits.length) { sel = (sel + 1) % hits.length; paint(); ev.preventDefault(); }
			else if (ev.key === 'ArrowUp' && hits.length) { sel = (sel - 1 + hits.length) % hits.length; paint(); ev.preventDefault(); }
			else if (ev.key === 'Enter' && hits[sel]) { location.href = hits[sel].url; ev.preventDefault(); }
			else if (ev.key === 'Escape') { input.value = ''; hits = []; paint(); input.blur(); }
		});

		input.addEventListener('blur', () => window.setTimeout(() => { list.hidden = true; }, 150));
		input.addEventListener('focus', () => { if (hits.length) list.hidden = false; });

		document.addEventListener('keydown', (ev) => {
			const t = ev.target;
			const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
			if (ev.key === '/' && !typing && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
				input.focus();
				ev.preventDefault();
			}
		});
	}
});

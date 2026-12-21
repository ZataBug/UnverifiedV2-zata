const __vite__mapDeps = (
	i,
	m = __vite__mapDeps,
	d = m.f ||
		(m.f = [
			"assets/spritesheet-BJkE2Y0t.js",
			"assets/rolldown-runtime-CJwrW9fl.js",
			"assets/GuiToast-DnUz_gU_.js",
			"assets/preload-helper-BB7qEClN.js",
			"assets/three-CZMfa80L.js",
			"assets/en-DSwDlhAo.js",
			"assets/decompress-CLvpFoG2.js",
			"assets/output-r7sBpCFS.js",
			"assets/MyReportsModal-Cf1BPHKj.js",
			"assets/Button-DN9OiQrD.js",
			"assets/Button-iZZE3x4q.css",
			"assets/ReportThread-DPPAB3Jq.js",
			"assets/PlanetsModal-CxteZNWr.js",
			"assets/CreatePlanet-Dg8wkr13.js",
			"assets/ArrowStepperRow-CLGbrYW1.js",
			"assets/index.esm-BAL-SiTf.js",
			"assets/communityInstall-Ct2gsoTk.js",
			"assets/CommunityMods-BnZ2D8b1.js",
			"assets/PlanetSettingsFields-BdDy-DuZ.js",
			"assets/ToggleSwitch-rk9E3twJ.js",
			"assets/SidebarNav-CxtUpscB.js",
			"assets/useVisitedTabs-BP94rc5v.js",
			"assets/PlanetSettingsModal-D4og7OJ-.js",
			"assets/SearchDropdown-DulxoXjb.js",
			"assets/LiveWorldPreview-BAzh8Bi-.js",
			"assets/newScriptTemplate-BukVA3-W.js",
			"assets/PlanetList-3ohl5OV3.js",
			"assets/SandboxPlanetModal-C3BAf5yz.js",
			"assets/AccountAvatarHead-D_-Njpyl.js",
			"assets/Leaderboards-CA9O3tfL.js",
			"assets/ReportsModal-Bl0YTxU8.js",
			"assets/ImageLightbox-CbBvYVLy.js",
			"assets/NewsModal-DXFHNScH.js",
			"assets/useAsync-Dwe_E2SL.js",
			"assets/MirrorsModal-DqZPNXpt.js",
			"assets/Account-BqHTu4Ng.js",
			"assets/CollapsibleSection-zqXOYK4_.js",
			"assets/TabBar-DLBZimqb.js",
			"assets/CosmeticPreviewAvatar-Cqjdle-_.js",
			"assets/NewcomerTrackModal-CMPllPPY.js",
			"assets/Shop-DRO-faZI.js",
			"assets/Friends-DOi--o_3.js",
			"assets/SettingsModal-DARCK3CC.js",
			"assets/AchievementsModal-DFMINYZS.js",
			"assets/ModShareModal-BqRS-pC7.js",
			"assets/GuiHud-zKa0lxgr.js",
			"assets/GuiItemStack-Coxg2r6r.js",
			"assets/movementScriptRuntime-DAcygSOK.js",
			"assets/ReferralInvite-D2iF0A59.js",
			"assets/EULA-B6UYGkji.js",
			"assets/Privacy-BN19Nznz.js",
			"assets/Rules-BDDygPEW.js",
			"assets/ScriptingDocs-CyUKAAiy.js",
			"assets/Tutorial-C9DFicx5.js",
			"assets/bootEngine-Cd0U2uSe.js",
			"assets/blockmodels-CYjRvMUy.js",
			"assets/recipes-rsdjtbly.js",
		]),
) => i.map((i) => d[i]);
(function () {
	try {
		var e =
			typeof window < `u`
				? window
				: typeof global < `u`
					? global
					: typeof globalThis < `u`
						? globalThis
						: typeof self < `u`
							? self
							: {};
		e.SENTRY_RELEASE = { id: `3.47.54` };
		var t = new e.Error().stack;
		t &&
			((e._sentryDebugIds = e._sentryDebugIds || {}),
			(e._sentryDebugIds[t] = `203eef52-f736-4bd1-9e2c-0ffae8907fdd`),
			(e._sentryDebugIdIdentifier = `sentry-dbid-203eef52-f736-4bd1-9e2c-0ffae8907fdd`));
	} catch {}
})();
import { a as e, i as t, n, r, t as i } from "./rolldown-runtime-CJwrW9fl.js";
import {
	$n as a,
	$r as o,
	A as s,
	An as c,
	Ar as l,
	At as u,
	Bn as d,
	Br as f,
	Cn as p,
	Cr as m,
	D as h,
	Dn as g,
	Dr as _,
	Dt as v,
	E as y,
	En as b,
	Er as ee,
	Et as te,
	Fr as ne,
	Ft as re,
	G as x,
	Gn as ie,
	Gt as ae,
	Hn as oe,
	Ht as se,
	In as ce,
	Ir as le,
	It as ue,
	J as de,
	Jn as fe,
	Jr as pe,
	Jt as me,
	K as he,
	Kn as ge,
	Kr as _e,
	Kt as ve,
	Lr as ye,
	Lt as be,
	M as xe,
	Mr as Se,
	Mt as Ce,
	N as we,
	Nt as Te,
	O as Ee,
	On as De,
	Or as Oe,
	Ot as ke,
	P as Ae,
	Pn as je,
	Pr as Me,
	Pt as Ne,
	Q as Pe,
	Qr as Fe,
	Qt as Ie,
	R as Le,
	Rr as Re,
	Rt as ze,
	S as Be,
	Sn as Ve,
	Sr as S,
	T as He,
	Tn as Ue,
	Tr as We,
	Tt as Ge,
	Un as C,
	Ur as Ke,
	Ut as qe,
	Vn as Je,
	Vr as Ye,
	W as Xe,
	Wn as Ze,
	Wr as Qe,
	Wt as $e,
	Xn as et,
	Xt as tt,
	Y as nt,
	Yn as rt,
	Yr as it,
	Zn as at,
	Zr as ot,
	_ as st,
	_n as ct,
	_r as lt,
	_t as ut,
	a as dt,
	an as ft,
	at as pt,
	b as mt,
	bn as ht,
	br as gt,
	bt as _t,
	c as vt,
	cn as yt,
	cr as bt,
	ct as xt,
	d as St,
	dn as Ct,
	dr as wt,
	dt as Tt,
	ei as Et,
	en as Dt,
	er as Ot,
	f as kt,
	fn as At,
	fr as jt,
	gn as eee,
	h as Mt,
	hn as Nt,
	i as Pt,
	ir as Ft,
	j as It,
	jr as Lt,
	jt as w,
	k as Rt,
	kr as zt,
	kt as Bt,
	l as Vt,
	ln as tee,
	lr as Ht,
	lt as Ut,
	mn as Wt,
	mr as Gt,
	mt as Kt,
	n as nee,
	nr as ree,
	nt as iee,
	o as aee,
	on as oee,
	or as qt,
	ot as see,
	p as T,
	pn as Jt,
	pr as Yt,
	q as Xt,
	qr as Zt,
	qt as Qt,
	r as $t,
	rn as cee,
	rr as lee,
	rt as uee,
	s as en,
	sn as dee,
	sr as tn,
	st as fee,
	t as nn,
	ti as rn,
	tr as pee,
	tt as an,
	u as mee,
	un as hee,
	ut as on,
	v as gee,
	vn as _ee,
	vr as vee,
	vt as sn,
	wn as cn,
	wr as yee,
	wt as ln,
	x as un,
	xn as dn,
	xr as bee,
	xt as fn,
	y as pn,
	yn as xee,
	yr as See,
	yt as mn,
	z as Cee,
	zn as hn,
	zr as gn,
	zt as wee,
} from "./GuiToast-DnUz_gU_.js";
import { n as _n, t as Tee } from "./gamedata-DkIVz72Z.js";
import {
	$ as vn,
	A as yn,
	B as bn,
	C as Eee,
	Ct as xn,
	D as Sn,
	Dt as Cn,
	E as wn,
	Et as Tn,
	F as En,
	G as Dn,
	H as Dee,
	I as Oee,
	J as On,
	K as kn,
	L as kee,
	M as An,
	N as jn,
	O as Mn,
	Ot as Nn,
	P as Pn,
	Q as Fn,
	R as Aee,
	S as In,
	St as Ln,
	T as Rn,
	Tt as E,
	U as zn,
	V as Bn,
	W as Vn,
	X as jee,
	Y as Hn,
	Z as Mee,
	_ as Un,
	_t as Nee,
	a as Pee,
	at as Wn,
	b as Gn,
	bt as Kn,
	c as qn,
	ct as Jn,
	d as Yn,
	dt as Xn,
	et as Zn,
	f as Fee,
	ft as Qn,
	g as $n,
	gt as Iee,
	h as er,
	ht as Lee,
	i as Ree,
	it as tr,
	j as nr,
	k as zee,
	kt as rr,
	l as ir,
	lt as ar,
	m as Bee,
	mt as or,
	n as Vee,
	nt as sr,
	o as cr,
	ot as lr,
	p as Hee,
	pt as ur,
	r as dr,
	rt as Uee,
	s as fr,
	st as pr,
	t as Wee,
	tt as mr,
	u as hr,
	ut as gr,
	v as _r,
	vt as vr,
	w as yr,
	wt as br,
	x as xr,
	xt as Gee,
	y as Sr,
	yt as Cr,
	z as Kee,
} from "./three-CZMfa80L.js";
import {
	A as wr,
	D as Tr,
	E as Er,
	F as Dr,
	I as Or,
	M as kr,
	N as qee,
	O as Ar,
	P as jr,
	S as Mr,
	T as Nr,
	_ as Pr,
	b as Fr,
	c as Jee,
	d as Ir,
	f as Yee,
	g as Lr,
	i as Rr,
	j as zr,
	k as Xee,
	l as Br,
	m as Vr,
	n as Hr,
	p as D,
	r as Ur,
	t as Wr,
	u as Zee,
	v as Gr,
	w as O,
	x as Kr,
	y as qr,
} from "./Button-DN9OiQrD.js";
import { t as Jr } from "./preload-helper-BB7qEClN.js";
(function () {
	let e = document.createElement(`link`).relList;
	if (e && e.supports && e.supports(`modulepreload`)) return;
	for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
	new MutationObserver((e) => {
		for (let t of e)
			if (t.type === `childList`)
				for (let e of t.addedNodes)
					e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
	}).observe(document, { childList: !0, subtree: !0 });
	function t(e) {
		let t = {};
		return (
			e.integrity && (t.integrity = e.integrity),
			e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
			e.crossOrigin === `use-credentials`
				? (t.credentials = `include`)
				: e.crossOrigin === `anonymous`
					? (t.credentials = `omit`)
					: (t.credentials = `same-origin`),
			t
		);
	}
	function n(e) {
		if (e.ep) return;
		e.ep = !0;
		let n = t(e);
		fetch(e.href, n);
	}
})();
var Yr = !1;
function Qee() {
	return { rangeMin: 127, rangeMax: 127, precision: 23 };
}
function Xr(e) {
	let t = e?.getShaderPrecisionFormat;
	if (!e || typeof t != `function` || t.__minibloxGuarded) return;
	let n = function (e, n) {
		return t.call(this, e, n) ?? Qee();
	};
	(n.__minibloxGuarded = !0), (e.getShaderPrecisionFormat = n);
}
function $ee() {
	Yr ||
		((Yr = !0),
		typeof WebGLRenderingContext < `u` && Xr(WebGLRenderingContext.prototype),
		typeof WebGL2RenderingContext < `u` &&
			Xr(WebGL2RenderingContext.prototype));
}
$ee();
var Zr = `rl_play_ms`,
	Qr = `rl_level`,
	$r = `rl_save_asked`,
	ei = `rl_save_last_at`,
	ti = `rl_install_dismissed`,
	ni = `rl_installed`;
function ri(e) {
	try {
		let t = Number(localStorage.getItem(e));
		return Number.isFinite(t) ? t : 0;
	} catch {
		return 0;
	}
}
function ii(e, t) {
	try {
		localStorage.setItem(e, t);
	} catch {}
}
var ai = null;
function ete(e = Date.now()) {
	ai = e;
}
function tte(e = Date.now()) {
	if (ai == null) return;
	let t = Math.max(0, e - ai);
	(ai = null), ii(Zr, String(ri(Zr) + t));
}
function oi() {
	return ri(Zr);
}
var si = null,
	ci = new Set();
function nte() {
	typeof window > `u` ||
		(window.addEventListener(`beforeinstallprompt`, (e) => {
			e.preventDefault(), (si = e), ci.forEach((e) => e());
		}),
		window.addEventListener(`appinstalled`, () => {
			(si = null), ii(ni, `1`), ci.forEach((e) => e());
		}));
}
function rte(e) {
	return ci.add(e), () => ci.delete(e);
}
function ite() {
	try {
		return window.matchMedia(
			`(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)`,
		).matches;
	} catch {
		return !1;
	}
}
function li() {
	try {
		let e = JSON.parse(localStorage.getItem(ti) ?? `{}`);
		return { count: Number(e.count) || 0, lastAt: Number(e.lastAt) || 0 };
	} catch {
		return { count: 0, lastAt: 0 };
	}
}
function ate(e, t) {
	return t.installed || t.playMs < 6e5 || t.dismissals >= 3
		? !1
		: t.dismissals === 0 || e - t.lastDismissedAt >= 12096e5;
}
function ote(e = Date.now()) {
	if (!si || ite()) return !1;
	let t = li();
	return ate(e, {
		playMs: oi(),
		installed: ri(ni) === 1,
		dismissals: t.count,
		lastDismissedAt: t.lastAt,
	});
}
function ui(e = Date.now()) {
	ii(ti, JSON.stringify({ count: li().count + 1, lastAt: e }));
}
async function ste() {
	let e = si;
	if (!e) return !1;
	si = null;
	try {
		if ((await e.prompt(), (await e.userChoice)?.outcome === `accepted`))
			return ii(ni, `1`), !0;
	} catch {}
	return ui(), !1;
}
function cte() {
	try {
		let e = JSON.parse(localStorage.getItem($r) ?? `[]`);
		return Array.isArray(e) ? e : [];
	} catch {
		return [];
	}
}
function lte(e, t) {
	if (t.playMs < 3e5 || (t.lastAskedAt > 0 && e - t.lastAskedAt < 864e5))
		return null;
	let n = (e) => !t.asked.includes(e);
	return n(`level`) &&
		t.level != null &&
		t.lastLevel != null &&
		t.level > t.lastLevel
		? `level`
		: n(`planet`) && t.playedPlanet
			? `planet`
			: n(`day2`) && t.daysSinceFirstSeen >= 1
				? `day2`
				: null;
}
function ute(e, t = Date.now()) {
	let n = null;
	try {
		let e = localStorage.getItem(Qr);
		n = e != null && Number.isFinite(Number(e)) ? Number(e) : null;
	} catch {
		return null;
	}
	e.level != null && ii(Qr, String(e.level));
	let r = cte(),
		i = lte(t, {
			...e,
			lastLevel: n,
			playMs: oi(),
			asked: r,
			lastAskedAt: ri(ei),
		});
	return i && (ii($r, JSON.stringify([...r, i])), ii(ei, String(t))), i;
}
var di = `rl_share_shown`;
function dte() {
	try {
		let e = JSON.parse(localStorage.getItem(di) ?? `{}`);
		return { count: Number(e.count) || 0, lastAt: Number(e.lastAt) || 0 };
	} catch {
		return { count: 0, lastAt: 0 };
	}
}
function fte(e, t) {
	return t.playMs < 12e5 || t.shows >= 3
		? !1
		: t.shows === 0 || e - t.lastShownAt >= 6048e5;
}
function pte(e = Date.now()) {
	let t = dte();
	return fte(e, { playMs: oi(), shows: t.count, lastShownAt: t.lastAt })
		? (ii(di, JSON.stringify({ count: t.count + 1, lastAt: e })), !0)
		: !1;
}
function mte(e, t) {
	let n = e.replace(/\/+$/, ``);
	return t && /^[A-Za-z0-9_]{1,20}$/.test(t) ? `${n}/?invite=${t}` : `${n}/`;
}
var fi = 1440 * 60 * 1e3,
	pi = Date.UTC(2026, 11, 1),
	mi = Date.UTC(2027, 0, 5);
function hte(e = Date.now()) {
	return e >= pi && e < mi;
}
function hi(e = Date.now()) {
	if (e < pi) return null;
	let t = Math.floor((e - pi) / fi) + 1;
	return t >= 1 && t <= 25 ? t : null;
}
function gte(e = Date.now()) {
	let t = hi(e);
	return e < pi ? pi - e : t == null || t >= 25 ? null : pi + t * fi - e;
}
var _te = 25,
	gi = (e) => ({ type: `cape`, id: e }),
	_i = (e) => ({ type: `skin`, id: e }),
	vi = [
		{ cosmetic: gi(`candy-stripe`) },
		{ lootchests: 2 },
		{ xpBoosterHours: 2, streakFreezes: 1 },
		{ cosmetic: _i(`snow-scout`) },
		{ lootchests: 3 },
		{ snowflakes: 75 },
		{ cosmetic: _i(`ice-skater`) },
		{ lootchests: 2 },
		{ xpBoosterHours: 4 },
		{ cosmetic: gi(`pine-forest`) },
		{ streakFreezes: 1, lootchests: 2 },
		{ cosmetic: _i(`cocoa-kid`) },
		{ lootchests: 3 },
		{ xpBoosterHours: 6 },
		{ cosmetic: _i(`mittens`) },
		{ lootchests: 3 },
		{ snowflakes: 100 },
		{ cosmetic: gi(`icicle`) },
		{ streakFreezes: 1, lootchests: 3 },
		{ cosmetic: _i(`pine-ranger`) },
		{ lootchests: 5 },
		{ xpBoosterHours: 8 },
		{ cosmetic: _i(`snowflake-dancer`) },
		{ lootchests: 5 },
		{
			snowflakes: 100,
			cosmetic: _i(`frostbound`),
			rankTrial: { rank: `immortal`, days: 3 },
		},
	];
function yi(e) {
	if (!Number.isInteger(e) || e < 1 || e > 25)
		throw Error(`no advent door ${e}`);
	let t = vi[e - 1];
	return {
		snowflakes: t.snowflakes ?? _te,
		lootchests: t.lootchests ?? 0,
		xpBoosterHours: t.xpBoosterHours ?? 0,
		streakFreezes: t.streakFreezes ?? 0,
		...(t.cosmetic ? { cosmetic: t.cosmetic } : {}),
		...(t.rankTrial ? { rankTrial: t.rankTrial } : {}),
	};
}
var bi = vi.flatMap((e) => (e.cosmetic ? [e.cosmetic] : []));
function vte(e, t) {
	let n = [];
	return (
		e.cosmetic && n.push(`${t(e.cosmetic)} ${e.cosmetic.type}`),
		e.rankTrial &&
			n.push(
				`${e.rankTrial.days} days of ${e.rankTrial.rank[0].toUpperCase()}${e.rankTrial.rank.slice(1)}`,
			),
		e.lootchests > 0 &&
			n.push(e.lootchests === 1 ? `a Lootbox` : `${e.lootchests} Lootboxes`),
		e.xpBoosterHours > 0 && n.push(`${e.xpBoosterHours}h XP booster`),
		e.streakFreezes > 0 &&
			n.push(
				e.streakFreezes === 1
					? `a streak freeze`
					: `${e.streakFreezes} streak freezes`,
			),
		n.push(`${e.snowflakes} snowflakes`),
		n
	);
}
var xi = [
	{ doors: 7, cape: `frost-trail` },
	{ doors: 14, cape: `snowglobe` },
	{ doors: 21, cape: `northern-lights` },
];
function Si(e, t) {
	return ((e >>> (t - 1)) & 1) == 1;
}
function yte(e) {
	let t = 0;
	for (let n = 1; n <= 25; n++) Si(e, n) && t++;
	return t;
}
var Ci = [
	{ type: `cape`, id: `gingerbread`, cost: 150 },
	{ type: `scarf`, id: `frost-scarf`, cost: 200 },
	{ type: `cape`, id: `holly-wreath`, cost: 200 },
	{ type: `cape`, id: `snowman`, cost: 250 },
	{ type: `scarf`, id: `candy-cane-scarf`, cost: 250 },
	{ type: `cape`, id: `frost-crystal`, cost: 300 },
	{ type: `cape`, id: `frozen-heart`, cost: 400 },
];
[
	...xi.map((e) => e.cape),
	...Ci.filter((e) => e.type === `cape`).map((e) => e.id),
	...bi.filter((e) => e.type === `cape`).map((e) => e.id),
],
	Ci.filter((e) => e.type === `scarf`).map((e) => e.id),
	bi.filter((e) => e.type === `skin`).map((e) => e.id);
var bte = `winter26`;
function wi(e, t) {
	let n = `${e}:${t}`,
		r = 2166136261;
	for (let e = 0; e < n.length; e++)
		(r ^= n.charCodeAt(e)), (r = Math.imul(r, 16777619));
	return (r >>> 0) % 100;
}
function Ti(e) {
	return e && wi(e, `winter26`) < 0 ? `holdout` : `event`;
}
var Ei = e(bee(), 1),
	Di = null;
function Oi() {
	let e = !1;
	try {
		e = window.self !== window.top;
	} catch {
		e = !0;
	}
	let t = window.location.ancestorOrigins;
	return {
		hostname: window.location.hostname,
		inIframe: e,
		referrer: document.referrer ?? ``,
		ancestorOrigins: t ? Array.from(t) : [],
		search: window.location.search,
	};
}
var xte = /(^|\.)crazygames\.com$/;
function ki(e) {
	try {
		return xte.test(new URL(e).hostname);
	} catch {
		return !1;
	}
}
function Ste(e) {
	return !!(
		e.hostname.includes(`crazygames`) ||
		e.hostname.includes(`127.0.0.1`) ||
		(e.inIframe &&
			(e.ancestorOrigins.some(ki) ||
				ki(e.referrer) ||
				/[?&]czy_/.test(e.search)))
	);
}
function Ai() {
	return Di === null && (Di = Ste(Oi())), Di;
}
var Cte = /(^|\.)(sites\.google\.com|googleusercontent\.com)$/;
function ji(e) {
	try {
		return Cte.test(new URL(e).hostname);
	} catch {
		return !1;
	}
}
function wte(e) {
	return e.inIframe
		? e.ancestorOrigins.length > 0
			? e.ancestorOrigins.some(ji)
			: ji(e.referrer)
		: !1;
}
function Tte() {
	return wte(Oi());
}
var Mi = (0, Ei.default)({ tablet: !0, featureDetect: !0 });
function Ni() {
	try {
		if (Ai()) return `crazygames`;
		let e = window.location.hostname;
		if (
			e.includes(`10.120.1.118`) ||
			e.includes(`bloxbattles.io`) ||
			e.includes(`discord`)
		)
			return `discord`;
		if (e.includes(`poki`) || e.includes(`miniblox.org`)) return `poki`;
		if (Et()) return `native`;
	} catch {}
	return `web`;
}
var Pi = new Set(),
	Fi = null;
function Ete(e) {
	Fi = e;
}
var Ii = !1,
	Li = null;
function Ri(e) {
	(Ii = !0),
		e && (Li == null || (!Li.ref && !Li.by && (e.ref || e.by))) && (Li = e),
		zi(`invite_opened`);
}
function Dte() {
	try {
		let e = Number(localStorage.getItem(`metrics_first_seen`));
		return !Number.isFinite(e) ||
			e < 0 ||
			localStorage.getItem(`metrics_first_seen`) == null
			? null
			: Math.max(0, Math.floor(Date.now() / 864e5) - e);
	} catch {
		return null;
	}
}
function Ote() {
	if (Li)
		try {
			let e = localStorage.getItem(`metrics_id`);
			if (!e) return;
			let t = Dte();
			We.publicRequest(`/referrals/arrival`, {
				metricsId: e,
				source: Li.source,
				...(Li.ref ? { ref: Li.ref } : {}),
				...(Li.by ? { by: Li.by } : {}),
				...(Li.code ? { code: Li.code } : {}),
				surface: Ni(),
				device: Mi ? `mobile` : `desktop`,
				...(t == null ? {} : { firstSeenDays: t }),
			}).catch(() => {});
		} catch (e) {
			S.warn(`funnelBeacon: failed to report invite arrival`, e);
		}
}
function zi(e) {
	if (!Pi.has(e)) {
		Pi.add(e), e === `world_joined` && Ii && (zi(`invite_joined`), Ote());
		try {
			We.publicRequest(`/funnel/beacon`, {
				step: e,
				surface: Ni(),
				device: Mi ? `mobile` : `desktop`,
				...(Fi ? { fp: Fi } : {}),
			}).catch(() => {});
		} catch (e) {
			S.warn(`funnelBeacon: failed to send`, e);
		}
	}
}
var Bi = `metrics_first_seen`,
	Vi = `ab_beacon_day`,
	kte = 1440 * 60 * 1e3,
	Hi = (e) => Math.floor(e / kte);
function Ate(e) {
	try {
		if (localStorage.getItem(Bi) != null) return;
		localStorage.setItem(Bi, e ? String(Hi(Date.now())) : `-1`);
	} catch {}
}
function Ui(e = Date.now()) {
	try {
		let t = Number(localStorage.getItem(Bi));
		return !Number.isFinite(t) || t < 0 ? -1 : Math.max(0, Hi(e) - t);
	} catch {
		return -1;
	}
}
function jte(e = []) {
	try {
		let t = String(Hi(Date.now()));
		if (localStorage.getItem(Vi) === t) return;
		localStorage.setItem(Vi, t);
		let n = [{ test: bte, arm: Ti(localStorage.getItem(`metrics_id`)) }, ...e],
			r = Ui();
		for (let { test: e, arm: t } of n)
			We.publicRequest(`/ab/beacon`, {
				test: e,
				arm: t,
				age: r,
				surface: Ni(),
				device: Mi ? `mobile` : `desktop`,
			}).catch(() => {});
	} catch (e) {
		S.warn(`abBeacon: failed to send`, e);
	}
}
var Mte = `creator`,
	Nte = [
		`kaspen`,
		`brianranger`,
		`smoothdude`,
		`notsenpai`,
		`starooo`,
		`notblitzx`,
		`comagg`,
		`macrolo`,
		`odyssey`,
		`gamemojo`,
		`techbytes`,
		`c1`,
		`c2`,
		`c3`,
		`c4`,
		`c5`,
		`c6`,
		`c7`,
		`c8`,
		`c9`,
		`c10`,
	];
function Wi(e) {
	return typeof e == `string` && Nte.includes(e);
}
var Gi = `creator_src`;
function Pte(e = window.location.search) {
	try {
		let t = localStorage.getItem(Gi);
		if (Wi(t)) return t;
		let n = new URLSearchParams(e).get(`c`)?.toLowerCase();
		return Wi(n) ? (localStorage.setItem(Gi, n), n) : null;
	} catch {
		return null;
	}
}
var Fte = `title26`,
	Ki = `ab_title26`,
	qi = `out`,
	Ji = null;
function Yi(e) {
	if (!Ji) {
		Ji = new Uint32Array(256);
		for (let e = 0; e < 256; e++) {
			let t = e;
			for (let e = 0; e < 8; e++) t = t & 1 ? 3988292384 ^ (t >>> 1) : t >>> 1;
			Ji[e] = t >>> 0;
		}
	}
	let t = 4294967295;
	for (let n of new TextEncoder().encode(e)) t = Ji[(t ^ n) & 255] ^ (t >>> 8);
	return (t ^ 4294967295) >>> 0;
}
function Xi(e) {
	return e === `features` || e === `control`;
}
function Zi() {
	try {
		let e = localStorage.getItem(Ki);
		return Xi(e) ? e : (e === qi || localStorage.setItem(Ki, qi), null);
	} catch {
		return null;
	}
}
function Ite() {
	try {
		let e = new URLSearchParams(window.location.search).get(`titleLayout`);
		if (Xi(e)) return e;
	} catch {}
	return Zi();
}
var Lte = `genres26`;
function Rte(e) {
	return Yi(`${e}:genres26`) % 2 == 0 ? `rows` : `control`;
}
function Qi() {
	try {
		let e = localStorage.getItem(`metrics_id`);
		return e ? Rte(e) : null;
	} catch {
		return null;
	}
}
function zte() {
	try {
		let e = new URLSearchParams(window.location.search).get(`genreRows`);
		if (e === `rows` || e === `control`) return e;
	} catch {}
	return Qi();
}
var Bte = `planetrank26`;
function Vte(e) {
	return Yi(`${e}:planetrank26`) % 2 == 0 ? `retention` : `trending`;
}
function $i() {
	try {
		let e = localStorage.getItem(`metrics_id`);
		return e ? Vte(e) : null;
	} catch {
		return null;
	}
}
function ea() {
	try {
		let e = new URLSearchParams(window.location.search).get(`planetRank`);
		if (e === `retention` || e === `trending`) return e;
	} catch {}
	return $i();
}
function ta(e, t) {
	return t !== `retention` || !e.some((e) => e.retentionRank != null)
		? e
		: e.map((e) =>
				e.retentionRank == null ? e : { ...e, popularityRank: e.retentionRank },
			);
}
var Hte = `firstplay26`,
	na = `ab_firstplay26`,
	ra = `out`,
	ia = !1;
function Ute(e) {
	return Yi(`${e}:firstplay26`) % 2 == 0 ? `instant` : `control`;
}
function Wte(e) {
	return e === `instant` || e === `control`;
}
function Gte() {
	try {
		let e = localStorage.getItem(na);
		if (Wte(e)) return e;
		if (e === ra) return null;
		let t = localStorage.getItem(`metrics_id`),
			n = t && Ni() === `web` && Ui() === 0 ? Ute(t) : null;
		return localStorage.setItem(na, n ?? ra), n && (ia = !0), n;
	} catch {
		return null;
	}
}
function Kte() {
	if (!ia) return null;
	try {
		let e = localStorage.getItem(na);
		return Wte(e) ? e : null;
	} catch {
		return null;
	}
}
function qte(e = window.location) {
	if (!/^\/([a-z]{2}(-[a-z]{2})?\/?)?$/i.test(e.pathname)) return !1;
	let t = new URLSearchParams(e.search);
	for (let e of [
		`join`,
		`connect`,
		`invite`,
		`friend`,
		`party`,
		`planet`,
		`player`,
		`mod`,
		`path`,
		`by`,
	])
		if (t.has(e)) return !1;
	return !0;
}
var aa = null,
	Jte = !1;
function Yte() {
	if (Jte) return !1;
	if (aa == null)
		try {
			aa =
				new URLSearchParams(window.location.search).get(`firstPlay`) ===
					`instant` ||
				(Kte() === `instant` && qte());
		} catch {
			aa = !1;
		}
	return aa;
}
function Xte() {
	Jte = !0;
}
var Zte = `front26`,
	Qte = `ab_front26`,
	$te = `out`,
	ene = [`skyblock`, `oneblock`, `superflat`, `eggwars`, `creative`],
	oa = new Set([
		`kitpvp`,
		`pvp`,
		`duels_bridge`,
		`spleef`,
		`murder`,
		`blockhunt`,
		`parkour`,
		`eggheist`,
		`safari`,
		`oitq`,
		`blitzbuild`,
	]);
function tne(e) {
	return Yi(`${e}:front26`) % 2 == 0 ? `planets` : `control`;
}
function nne(e) {
	return e === `planets` || e === `control`;
}
function rne() {
	try {
		let e = localStorage.getItem(Qte);
		if (nne(e)) return e;
		if (e === $te) return null;
		let t = localStorage.getItem(`metrics_id`),
			n = t && Ui() === 0 ? tne(t) : null;
		return localStorage.setItem(Qte, n ?? $te), n;
	} catch {
		return null;
	}
}
function ine(e = Date.now()) {
	try {
		let e = new URLSearchParams(window.location.search).get(`frontDoor`);
		if (nne(e)) return e === `planets`;
	} catch {}
	if (rne() !== `planets`) return !1;
	let t = Ui(e);
	return t >= 0 && t < 14;
}
var ane = 60 * 1e3,
	one = 60 * ane,
	sne = 24 * one,
	sa = 10 * ane,
	cne = 16 * one,
	ca = (e) => ({ type: `skin`, id: e }),
	la = (e) => ({ type: `cape`, id: e }),
	ua = [
		{
			day: 1,
			options: [ca(`jake`), ca(`diana`), ca(`holly`)],
			afterStep: null,
			waitMs: 0,
		},
		{
			day: 1,
			options: [{ type: `glasses`, id: `round-glasses` }],
			afterStep: 0,
			waitMs: sa,
		},
		{
			day: 2,
			options: [la(`grass-block`), la(`heart`), la(`cloud`)],
			afterStep: 0,
			waitMs: cne,
		},
		{
			day: 2,
			options: [{ type: `scarf`, id: `red-scarf` }],
			afterStep: 2,
			waitMs: sa,
		},
		{
			day: 3,
			options: [{ type: `hat`, id: `tophat` }],
			afterStep: 2,
			waitMs: cne,
		},
		{
			day: 3,
			options: [ca(`panda`), ca(`nova`), ca(`raven`)],
			afterStep: 4,
			waitMs: sa,
		},
	];
14 * sne;
var lne = `newcomer26`;
function une(e) {
	return e && wi(e, `newcomer26`) < 50 ? `holdout` : `track`;
}
var dne = {
		none: { id: `none`, name: `None`, tier: -1 },
		"round-glasses": {
			id: `round-glasses`,
			name: `Round Glasses`,
			tier: 1,
			glasses: {
				row: 3,
				front: [`.##..##.`, `#..##..#`, `.##..##.`],
				palette: { "#": `#2b2b2b` },
				temples: `#2b2b2b`,
			},
		},
		sunglasses: {
			id: `sunglasses`,
			name: `Sunglasses`,
			tier: 1,
			glasses: {
				row: 3,
				front: [`########`, `#DD##DD#`, `.DD..DD.`],
				palette: { "#": `#111111`, D: `#1f2a3a` },
				temples: `#111111`,
			},
		},
		"3d-glasses": {
			id: `3d-glasses`,
			name: `3D Glasses`,
			tier: 1,
			glasses: {
				row: 3,
				front: [`########`, `#RR##BB#`, `########`],
				palette: { "#": `#f4f4f4`, R: `#e2333a`, B: `#2fb7e8` },
				temples: `#f4f4f4`,
			},
		},
		"heart-glasses": {
			id: `heart-glasses`,
			name: `Heart Glasses`,
			tier: 2,
			glasses: {
				row: 2,
				front: [`#.#..#.#`, `#P####P#`, `.#....#.`],
				palette: { "#": `#ff4f9a`, P: `#ffb3d4` },
				temples: `#ff4f9a`,
			},
		},
		monocle: {
			id: `monocle`,
			name: `Monocle`,
			tier: 2,
			glasses: {
				row: 3,
				front: [`.....###`, `.....#.#`, `.....###`, `.......#`, `.......#`],
				palette: { "#": `#d9a52b` },
			},
		},
		"ski-goggles": {
			id: `ski-goggles`,
			name: `Ski Goggles`,
			tier: 2,
			glasses: {
				row: 2,
				front: [`########`, `#OOOOOO#`, `#OO##OO#`],
				palette: { "#": `#2b2b2b`, O: `#ff9a2e` },
				strap: `#2b2b2b`,
			},
		},
	},
	da =
		(e, t, n = 2) =>
		(r) =>
			Math.floor(r / n) % 2 == 0 ? e : t,
	fne = {
		none: { id: `none`, name: `None`, tier: -1 },
		"red-scarf": {
			id: `red-scarf`,
			name: `Red Scarf`,
			tier: 1,
			scarf: { colors: () => `#c8323a`, tail: !0 },
		},
		"blue-stripe-scarf": {
			id: `blue-stripe-scarf`,
			name: `Striped Scarf`,
			tier: 1,
			scarf: { colors: da(`#2f6fd6`, `#f4f4f4`), tail: !0 },
		},
		"plaid-scarf": {
			id: `plaid-scarf`,
			name: `Plaid Scarf`,
			tier: 1,
			scarf: {
				colors: (e, t) =>
					(e + t) % 3 == 0 ? `#1f1f1f` : e % 3 == 0 ? `#e2a23a` : `#b8322a`,
				tail: !0,
			},
		},
		"rainbow-scarf": {
			id: `rainbow-scarf`,
			name: `Rainbow Scarf`,
			tier: 2,
			scarf: {
				colors: (e) =>
					[`#e2333a`, `#ff9a2e`, `#ffd23a`, `#4fbf4f`, `#2f8fe8`, `#8a4fe8`][
						e % 6
					],
				tail: !0,
			},
		},
		"wool-scarf": {
			id: `wool-scarf`,
			name: `Forest Wool Scarf`,
			tier: 2,
			scarf: { colors: da(`#2f8a4c`, `#1f6b3a`, 1), tail: !0 },
		},
		"frost-scarf": {
			id: `frost-scarf`,
			name: `Frost Scarf`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
			scarf: {
				colors: (e, t) =>
					(e + t) % 4 == 0 ? `#ffffff` : t === 0 ? `#9fd8ff` : `#6fb7e8`,
				tail: !0,
			},
		},
		"candy-cane-scarf": {
			id: `candy-cane-scarf`,
			name: `Candy Cane Scarf`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
			scarf: {
				colors: (e, t) =>
					Math.floor((e + t) / 2) % 2 == 0 ? `#e2333a` : `#ffffff`,
				tail: !0,
			},
		},
	},
	fa = dne,
	pa = fne,
	ma = {
		none: { id: `none`, name: `None`, tier: -1 },
		bao: { id: `bao`, name: `Bao`, tier: 2 },
		cloud: { id: `cloud`, name: `Cloud`, tier: 2 },
		sushi: { id: `sushi`, name: `Sushi`, tier: 2 },
		salmon: { id: `salmon`, name: `Maki`, tier: 2 },
		"angry-pig": { id: `angry-pig`, name: `Angry Pig`, tier: 2 },
		"golden-apple": { id: `golden-apple`, name: `Golden Apple`, tier: 2 },
		"grass-block": { id: `grass-block`, name: `Grass Block`, tier: 2 },
		cow: { id: `cow`, name: `Cow`, tier: 2 },
		heart: { id: `heart`, name: `Heart`, tier: 2 },
		mushroom: { id: `mushroom`, name: `Mushroom`, tier: 2 },
		"crimson-voyager": {
			id: `crimson-voyager`,
			name: `Crimson Voyager`,
			tier: 3,
		},
		amethyst: { id: `amethyst`, name: `Amethyst`, tier: 3 },
		duck: { id: `duck`, name: `Duck`, tier: 3 },
		"yin-yang": { id: `yin-yang`, name: `Yin & Yang`, tier: 3 },
		galaxy: { id: `galaxy`, name: `Galaxy`, tier: 3 },
		skulk: { id: `skulk`, name: `Skulk`, tier: 3 },
		migration: { id: `migration`, name: `Migration`, tier: 3 },
		"shaded-green": { id: `shaded-green`, name: `Shaded Green`, tier: 3 },
		frie: { id: `frie`, name: `Frie`, tier: 3 },
		withered: { id: `withered`, name: `Withered`, tier: 3 },
		yellow: { id: `yellow`, name: `Yellow`, tier: 3 },
		cheeser: { id: `cheeser`, name: `Cheeser`, tier: 3 },
		"wooden-sword": {
			id: `wooden-sword`,
			name: `Wooden Sword`,
			tier: 0,
			level: 10,
		},
		"stone-sword": {
			id: `stone-sword`,
			name: `Stone Sword`,
			tier: 0,
			level: 20,
		},
		"iron-sword": { id: `iron-sword`, name: `Iron Sword`, tier: 0, level: 30 },
		"gold-sword": { id: `gold-sword`, name: `Gold Sword`, tier: 0, level: 40 },
		"diamond-sword": {
			id: `diamond-sword`,
			name: `Diamond Sword`,
			tier: 0,
			level: 50,
		},
		"emerald-sword": {
			id: `emerald-sword`,
			name: `Emerald Sword`,
			tier: 0,
			level: 60,
		},
		"frost-trail": {
			id: `frost-trail`,
			name: `Frost Trail`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		snowglobe: {
			id: `snowglobe`,
			name: `Snowglobe`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		"northern-lights": {
			id: `northern-lights`,
			name: `Northern Lights`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		"candy-stripe": {
			id: `candy-stripe`,
			name: `Candy Stripe`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		"pine-forest": {
			id: `pine-forest`,
			name: `Pine Forest`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		snowman: {
			id: `snowman`,
			name: `Snowman`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		icicle: {
			id: `icicle`,
			name: `Icicle`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		"frozen-heart": {
			id: `frozen-heart`,
			name: `Frozen Heart`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		gingerbread: {
			id: `gingerbread`,
			name: `Gingerbread`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		"holly-wreath": {
			id: `holly-wreath`,
			name: `Holly Wreath`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		"frost-crystal": {
			id: `frost-crystal`,
			name: `Frost Crystal`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		sparkler: {
			id: `sparkler`,
			name: `Sparkler`,
			tier: 0,
			purchasable: !1,
			eventOnly: `fireworks-2026`,
		},
		confetti: {
			id: `confetti`,
			name: `Confetti`,
			tier: 0,
			purchasable: !1,
			eventOnly: `fireworks-2026`,
		},
		"firework-burst": {
			id: `firework-burst`,
			name: `Firework Burst`,
			tier: 0,
			purchasable: !1,
			eventOnly: `fireworks-2026`,
		},
		"midnight-countdown": {
			id: `midnight-countdown`,
			name: `Midnight Countdown`,
			tier: 0,
			purchasable: !1,
			eventOnly: `fireworks-2026`,
		},
		"golden-rocket": {
			id: `golden-rocket`,
			name: `Golden Rocket`,
			tier: 0,
			purchasable: !1,
			eventOnly: `fireworks-2026`,
		},
		"new-dawn": {
			id: `new-dawn`,
			name: `New Dawn`,
			tier: 0,
			purchasable: !1,
			eventOnly: `fireworks-2026`,
		},
	},
	ha = {
		none: { id: `none`, name: `None`, tier: -1 },
		cap: { id: `cap`, name: `Cap`, tier: 0 },
		cowboy: { id: `cowboy`, name: `Cowboy`, tier: 0 },
		santa: { id: `santa`, name: `Santa Hat`, tier: 0 },
		tophat: { id: `tophat`, name: `Top Hat`, tier: 3 },
		snowglobe: { id: `snowglobe`, name: `Snow Globe`, tier: 3 },
		treasurechest: { id: `treasurechest`, name: `Treasure Chest`, tier: 3 },
		clownfish: { id: `clownfish`, name: `Clown Fish`, tier: 3 },
		jack_in_the_box: {
			id: `jack_in_the_box`,
			name: `Jack in the Box`,
			tier: 3,
		},
		globe: { id: `globe`, name: `Globe`, tier: 3 },
		pirate: { id: `pirate`, name: `Pirate`, tier: 3 },
	},
	ga = {
		bob: { id: `bob`, name: `Bob`, tier: 0 },
		alice: { id: `alice`, name: `Alice`, tier: 0 },
		techno: { id: `techno`, name: `Techno`, tier: 0, level: 5 },
		ganyu: { id: `ganyu`, name: `Ganyu`, tier: 1 },
		klee: { id: `klee`, name: `Klee`, tier: 1 },
		hutao: { id: `hutao`, name: `Hutao`, tier: 1 },
		kyoko: { id: `kyoko`, name: `Kyoko`, tier: 1 },
		georgenotfound: { id: `georgenotfound`, name: `George`, tier: 1 },
		thebiggelo: { id: `thebiggelo`, name: `BigGelo`, tier: 1 },
		jake: { id: `jake`, name: `Jake`, tier: 1 },
		diana: { id: `diana`, name: `Diana`, tier: 1 },
		holly: { id: `holly`, name: `Holly`, tier: 1 },
		endoskeleton: { id: `endoskeleton`, name: `Endoskeleton`, tier: 1 },
		strange: { id: `strange`, name: `Dr. Strange`, tier: 1 },
		corrupted: { id: `corrupted`, name: `Corrupted`, tier: 1 },
		james: { id: `james`, name: `James`, tier: 1 },
		levi: { id: `levi`, name: `Levi`, tier: 2 },
		deadpool: { id: `deadpool`, name: `Deadpool`, tier: 2 },
		vindicate: { id: `vindicate`, name: `Vindicate`, tier: 2 },
		galactus: { id: `galactus`, name: `Galactus`, tier: 2 },
		suit: { id: `suit`, name: `Joe`, tier: 2 },
		remus: { id: `remus`, name: `Remus`, tier: 2 },
		ironman: { id: `ironman`, name: `Ironman`, tier: 2 },
		transformer: { id: `transformer`, name: `Transformer`, tier: 2 },
		adele: { id: `adele`, name: `Adele`, tier: 2 },
		natalie: { id: `natalie`, name: `Natalie`, tier: 2 },
		heather: { id: `heather`, name: `Heather`, tier: 2 },
		lexi: { id: `lexi`, name: `Lexi`, tier: 2 },
		sara: { id: `sara`, name: `Sara`, tier: 2 },
		chris: { id: `chris`, name: `Chris`, tier: 2 },
		aurora: { id: `aurora`, name: `Aurora`, tier: 3 },
		zane: { id: `zane`, name: `Zane`, tier: 3 },
		hunter: { id: `hunter`, name: `Hunter`, tier: 3 },
		seraphina: { id: `seraphina`, name: `Seraphina`, tier: 3 },
		celeste: { id: `celeste`, name: `Celeste`, tier: 3 },
		ember: { id: `ember`, name: `Ember`, tier: 3 },
		finn: { id: `finn`, name: `Finn`, tier: 3 },
		adventure: { id: `adventure`, name: `Adventure Guy`, tier: 3 },
		raven: { id: `raven`, name: `Raven`, tier: 3 },
		nova: { id: `nova`, name: `Nova`, tier: 3 },
		panda: { id: `panda`, name: `Panda`, tier: 3 },
		glory: { id: `glory`, name: `Glory`, tier: 3 },
		cody: { id: `cody`, name: `Cody`, tier: 3 },
		aether: { id: `aether`, name: `Aether`, tier: 3 },
		apex: { id: `apex`, name: `Apex`, tier: 3 },
		katie: { id: `katie`, name: `Katie`, tier: 3 },
		vain: { id: `vain`, name: `Vain`, tier: 3 },
		ariel: { id: `ariel`, name: `Ariel`, tier: 3 },
		duck: { id: `duck`, name: `Duck`, tier: 100 },
		ethan: { id: `ethan`, name: `Maximus`, tier: 100 },
		cat: { id: `cat`, name: `Cat`, tier: 100 },
		tester: { id: `tester`, name: `Tester`, tier: 100 },
		remlin: { id: `remlin`, name: `Remlin`, tier: 100 },
		sushi: { id: `sushi`, name: `Sushi`, tier: 101 },
		qhyun: { id: `qhyun`, name: `qhyun`, tier: 101 },
		banana: { id: `banana`, name: `Banana`, tier: 101 },
		"snow-scout": {
			id: `snow-scout`,
			name: `Snow Scout`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		"ice-skater": {
			id: `ice-skater`,
			name: `Ice Skater`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		"cocoa-kid": {
			id: `cocoa-kid`,
			name: `Cocoa Kid`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		mittens: {
			id: `mittens`,
			name: `Mittens`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		"pine-ranger": {
			id: `pine-ranger`,
			name: `Pine Ranger`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		"snowflake-dancer": {
			id: `snowflake-dancer`,
			name: `Snowflake Dancer`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
		frostbound: {
			id: `frostbound`,
			name: `Frostbound`,
			tier: 0,
			purchasable: !1,
			eventOnly: `winter-2026`,
		},
	},
	pne = 20,
	mne = 5;
function _a() {
	let e, t;
	do
		(e = _[Math.floor(Math.random() * _.length)]),
			(t = Oe[Math.floor(Math.random() * Oe.length)]);
	while (e.length + t.length + mne > pne);
	let n = ``;
	for (let e = 0; e < 4; e++) {
		let e = `abcdefghijklmnopqrstuvwxyz`[Math.floor(Math.random() * 26)];
		n += Math.random() > 0.5 ? e.toUpperCase() : e;
	}
	return `${e}${t}.${n}`;
}
var hne = new Set(Oe);
function va(e) {
	if (typeof e != `string`) return !1;
	let t = /^([A-Za-z]+)\.[a-zA-Z]{4}$/.exec(e);
	if (!t) return !1;
	let n = t[1];
	for (let e of _) if (n.startsWith(e) && hne.has(n.slice(e.length))) return !0;
	return !1;
}
var gne = class e {
		constructor(e) {
			(this.metricsId = `00000000-0000-0000-0000-000000000000`),
				(this.verified = !1),
				(this.persistData = !1),
				(this.isGuest = !1),
				(this.cosmetics = {}),
				(this.effects = {}),
				(this.vanished = !1),
				(this.discordBoosting = !1),
				(this.topCreator = !1),
				(this.squadFriends = 0),
				(this.level = 0),
				(this.fake = !1),
				(this.replayPuppet = !1),
				(this.language = `en`),
				e &&
					((this.isGuest = e.isGuest ?? !1),
					(this.verified = !this.isGuest),
					(this.persistData = !0),
					e.username != null && this.setUsername(e.username),
					e.uuid != null && (this.uuid = e.uuid),
					(this.rank = e.rank ?? ``),
					(this.cosmetics.skin = e.skin),
					(this.cosmetics.color = e.color || void 0),
					(this.cosmetics.cape = e.cape),
					(this.cosmetics.hat = e.hat),
					(this.cosmetics.glasses = e.glasses),
					(this.cosmetics.scarf = e.scarf),
					(this.cosmetics.pet = e.pet),
					(this.cosmetics.emotes = e.emotes),
					e.level != null && (this.level = e.level),
					(this.discordBoosting = e.discordBoosting ?? !1),
					(this.topCreator = e.topCreator ?? !1),
					(this.squadFriends =
						typeof e.squadFriends == `number` && e.squadFriends > 0
							? Math.floor(e.squadFriends)
							: 0),
					(this.muteExpires = e.muteExpires),
					(this.muteReason = e.muteReason),
					typeof e.accountCreatedAt == `number` &&
						Number.isFinite(e.accountCreatedAt) &&
						(this.accountCreatedAt = e.accountCreatedAt),
					e.effects != null &&
						(this.effects = { trail: e.effects.trail, aura: e.effects.aura }));
		}
		setUsername(e) {
			(this.prevUsername = e), (this.username = e);
		}
		chatColor() {
			return this.persistData ? `white` : `grey`;
		}
		displayLevel() {
			return this.persistData ? this.level : void 0;
		}
		adoptWireCosmetics(e) {
			let { emotes: t, pet: n, shoes: r } = this.cosmetics;
			this.cosmetics = { ...(e || {}), emotes: t, pet: n, shoes: r };
		}
		copy() {
			let t = new e();
			return (
				(t.username = this.username),
				(t.uuid = this.uuid),
				(t.verified = this.verified),
				(t.persistData = this.persistData),
				(t.isGuest = this.isGuest),
				(t.cosmetics = { ...this.cosmetics }),
				(t.rank = this.rank),
				(t.effects = { ...this.effects }),
				(t.discordBoosting = this.discordBoosting),
				(t.topCreator = this.topCreator),
				(t.squadFriends = this.squadFriends),
				(t.muteExpires = this.muteExpires),
				(t.muteReason = this.muteReason),
				t
			);
		}
		toJSON() {
			let { ip: e, ...t } = this;
			return t;
		}
		createRandomUsername() {
			return `${_[Math.floor(Math.random() * _.length)]}${Oe[Math.floor(Math.random() * Oe.length)]}`;
		}
	},
	ya = `guest_username_v2_${Qe}`,
	ba = `miniblox:guest-promoted`;
function xa() {
	try {
		let e = localStorage.getItem(ya);
		return e || ((e = _a()), localStorage.setItem(ya, e)), e;
	} catch {
		return _a();
	}
}
var k = e(ee(), 1),
	Sa = 1440 * 60 * 1e3,
	_ne = `guest_play_ms`,
	Ca = 300 * 1e3,
	wa = null;
function Ta() {
	if (wa == null) {
		let e = null,
			t = null;
		try {
			(e = localStorage.getItem(`metrics_id`)),
				(t = new URLSearchParams(window.location.search).get(`wardrobe`));
		} catch {}
		wa = t === `1` ? `track` : t === `0` ? `holdout` : une(e);
	}
	return wa;
}
function vne() {
	let e = Ui();
	return e >= 0 && e * Sa < 12096e5 ? Ta() : null;
}
var Ea = { view: null, clockOffset: 0 },
	Da = null,
	Oa = new Set();
function ka(e) {
	(Ea = { view: e, clockOffset: e ? e.now - Date.now() : 0 }),
		Oa.forEach((e) => e(Ea));
}
function Aa() {
	return Ta() === `track`
		? Da ||
				((Da = We.userRequest(`/newcomer_track`, {})
					.then((e) => ka(e))
					.catch(() => {})
					.finally(() => {
						Da = null;
					})),
				Da)
		: Promise.resolve();
}
async function yne(e, t) {
	let n = await We.userRequest(`/newcomer_track/claim`, { step: e, id: t });
	return n.view && ka(n.view), n;
}
var ja = !1;
function bne() {
	ja || ((ja = !0), window.addEventListener(ba, () => void Aa()));
}
function xne() {
	try {
		let e = Number(localStorage.getItem(_ne));
		return Number.isFinite(e) && e > 0 ? e : 0;
	} catch {
		return 0;
	}
}
function Sne(e, t, n, r, i) {
	if (t !== `track`) return { kind: `hidden` };
	let a = e.view;
	if (!a)
		return n < 0 || n * Sa >= 12096e5 || r > 42e4
			? { kind: `hidden` }
			: { kind: `teaser`, playedMs: r, step: ua[0] };
	if (!a.eligible) return { kind: `hidden` };
	let o = a.claimed;
	if (o.length >= ua.length || a.nextOpensAt == null)
		return { kind: `done`, claimed: o };
	let s = o.length,
		c = ua[s],
		l = a.nextOpensAt - e.clockOffset;
	return i >= l
		? { kind: `ready`, index: s, step: c, claimed: o }
		: {
				kind: `waiting`,
				index: s,
				step: c,
				opensAt: l,
				msLeft: l - i,
				claimed: o,
			};
}
function Ma(e = 5e3) {
	let [t, n] = (0, k.useState)(Ea),
		[, r] = (0, k.useState)(0),
		i = Ta();
	return (
		(0, k.useEffect)(() => {
			if (i !== `track`) return;
			Oa.add(n), bne(), Aa();
			let t = setInterval(() => r((e) => e + 1), e);
			return () => {
				Oa.delete(n), clearInterval(t);
			};
		}, [i, e]),
		Sne(t, i, Ui(), xne(), Date.now())
	);
}
var Cne = { skin: ga, cape: ma, hat: ha, glasses: fa, scarf: pa };
function Na(e) {
	return Cne[e.type][e.id]?.name ?? e.id;
}
var wne = {
	skin: `skin`,
	cape: `cape`,
	hat: `hat`,
	glasses: `glasses`,
	scarf: `scarf`,
};
function Pa(e) {
	return e.options.length > 1
		? `Free ${wne[e.options[0].type]}`
		: Na(e.options[0]);
}
function Fa(e, t) {
	let n = new Date(e),
		r = n.toLocaleTimeString([], { hour: `numeric`, minute: `2-digit` }),
		i = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime(),
		a = Math.round((i(n) - i(new Date(t))) / Sa);
	return `${a <= 0 ? `today` : a === 1 ? `tomorrow` : `in ${a} days`} around ${r}`;
}
function Ia(e, t) {
	if (typeof e != `object` || !e) return e;
	let n = t.get(e);
	if (n !== void 0) return n;
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) return new RegExp(e.source, e.flags);
	if (e instanceof ArrayBuffer) return e.slice(0);
	if (ArrayBuffer.isView(e))
		return e instanceof DataView
			? new DataView(e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength))
			: e.slice();
	if (e instanceof Map) {
		let n = new Map();
		return t.set(e, n), e.forEach((e, r) => n.set(Ia(r, t), Ia(e, t))), n;
	}
	if (e instanceof Set) {
		let n = new Set();
		return t.set(e, n), e.forEach((e) => n.add(Ia(e, t))), n;
	}
	if (Array.isArray(e)) {
		let n = [];
		t.set(e, n);
		for (let r = 0; r < e.length; r++) n[r] = Ia(e[r], t);
		return n;
	}
	let r = {};
	t.set(e, r);
	for (let n of Object.keys(e)) r[n] = Ia(e[n], t);
	return r;
}
typeof globalThis.structuredClone != `function` &&
	(globalThis.structuredClone = (e) => Ia(e, new Map()));
var La = i((e) => {
		(e.byteLength = c), (e.toByteArray = u), (e.fromByteArray = p);
		for (
			var t = [],
				n = [],
				r = typeof Uint8Array < `u` ? Uint8Array : Array,
				i = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,
				a = 0,
				o = i.length;
			a < o;
			++a
		)
			(t[a] = i[a]), (n[i.charCodeAt(a)] = a);
		(n[45] = 62), (n[95] = 63);
		function s(e) {
			var t = e.length;
			if (t % 4 > 0)
				throw Error(`Invalid string. Length must be a multiple of 4`);
			var n = e.indexOf(`=`);
			n === -1 && (n = t);
			var r = n === t ? 0 : 4 - (n % 4);
			return [n, r];
		}
		function c(e) {
			var t = s(e),
				n = t[0],
				r = t[1];
			return ((n + r) * 3) / 4 - r;
		}
		function l(e, t, n) {
			return ((t + n) * 3) / 4 - n;
		}
		function u(e) {
			var t,
				i = s(e),
				a = i[0],
				o = i[1],
				c = new r(l(e, a, o)),
				u = 0,
				d = o > 0 ? a - 4 : a,
				f;
			for (f = 0; f < d; f += 4)
				(t =
					(n[e.charCodeAt(f)] << 18) |
					(n[e.charCodeAt(f + 1)] << 12) |
					(n[e.charCodeAt(f + 2)] << 6) |
					n[e.charCodeAt(f + 3)]),
					(c[u++] = (t >> 16) & 255),
					(c[u++] = (t >> 8) & 255),
					(c[u++] = t & 255);
			return (
				o === 2 &&
					((t = (n[e.charCodeAt(f)] << 2) | (n[e.charCodeAt(f + 1)] >> 4)),
					(c[u++] = t & 255)),
				o === 1 &&
					((t =
						(n[e.charCodeAt(f)] << 10) |
						(n[e.charCodeAt(f + 1)] << 4) |
						(n[e.charCodeAt(f + 2)] >> 2)),
					(c[u++] = (t >> 8) & 255),
					(c[u++] = t & 255)),
				c
			);
		}
		function d(e) {
			return (
				t[(e >> 18) & 63] + t[(e >> 12) & 63] + t[(e >> 6) & 63] + t[e & 63]
			);
		}
		function f(e, t, n) {
			for (var r, i = [], a = t; a < n; a += 3)
				(r =
					((e[a] << 16) & 16711680) +
					((e[a + 1] << 8) & 65280) +
					(e[a + 2] & 255)),
					i.push(d(r));
			return i.join(``);
		}
		function p(e) {
			for (
				var n, r = e.length, i = r % 3, a = [], o = 16383, s = 0, c = r - i;
				s < c;
				s += o
			)
				a.push(f(e, s, s + o > c ? c : s + o));
			return (
				i === 1
					? ((n = e[r - 1]), a.push(t[n >> 2] + t[(n << 4) & 63] + `==`))
					: i === 2 &&
						((n = (e[r - 2] << 8) + e[r - 1]),
						a.push(t[n >> 10] + t[(n >> 4) & 63] + t[(n << 2) & 63] + `=`)),
				a.join(``)
			);
		}
	}),
	Tne = i((e) => {
		(e.read = function (e, t, n, r, i) {
			var a,
				o,
				s = i * 8 - r - 1,
				c = (1 << s) - 1,
				l = c >> 1,
				u = -7,
				d = n ? i - 1 : 0,
				f = n ? -1 : 1,
				p = e[t + d];
			for (
				d += f, a = p & ((1 << -u) - 1), p >>= -u, u += s;
				u > 0;
				a = a * 256 + e[t + d], d += f, u -= 8
			);
			for (
				o = a & ((1 << -u) - 1), a >>= -u, u += r;
				u > 0;
				o = o * 256 + e[t + d], d += f, u -= 8
			);
			if (a === 0) a = 1 - l;
			else if (a === c) return o ? NaN : (p ? -1 : 1) * (1 / 0);
			else (o += 2 ** r), (a -= l);
			return (p ? -1 : 1) * o * 2 ** (a - r);
		}),
			(e.write = function (e, t, n, r, i, a) {
				var o,
					s,
					c,
					l = a * 8 - i - 1,
					u = (1 << l) - 1,
					d = u >> 1,
					f = i === 23 ? 2 ** -24 - 2 ** -77 : 0,
					p = r ? 0 : a - 1,
					m = r ? 1 : -1,
					h = +(t < 0 || (t === 0 && 1 / t < 0));
				for (
					t = Math.abs(t),
						isNaN(t) || t === 1 / 0
							? ((s = +!!isNaN(t)), (o = u))
							: ((o = Math.floor(Math.log(t) / Math.LN2)),
								t * (c = 2 ** -o) < 1 && (o--, (c *= 2)),
								o + d >= 1 ? (t += f / c) : (t += f * 2 ** (1 - d)),
								t * c >= 2 && (o++, (c /= 2)),
								o + d >= u
									? ((s = 0), (o = u))
									: o + d >= 1
										? ((s = (t * c - 1) * 2 ** i), (o += d))
										: ((s = t * 2 ** (d - 1) * 2 ** i), (o = 0)));
					i >= 8;
					e[n + p] = s & 255, p += m, s /= 256, i -= 8
				);
				for (
					o = (o << i) | s, l += i;
					l > 0;
					e[n + p] = o & 255, p += m, o /= 256, l -= 8
				);
				e[n + p - m] |= h * 128;
			});
	}),
	Ene = i((e) => {
		var t = La(),
			n = Tne(),
			r =
				typeof Symbol == `function` && typeof Symbol.for == `function`
					? Symbol.for(`nodejs.util.inspect.custom`)
					: null;
		(e.Buffer = s), (e.SlowBuffer = v), (e.INSPECT_MAX_BYTES = 50);
		var i = 2147483647;
		(e.kMaxLength = i),
			(s.TYPED_ARRAY_SUPPORT = a()),
			!s.TYPED_ARRAY_SUPPORT &&
				typeof console < `u` &&
				typeof console.error == `function` &&
				console.error(
					"This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.",
				);
		function a() {
			try {
				let e = new Uint8Array(1),
					t = {
						foo: function () {
							return 42;
						},
					};
				return (
					Object.setPrototypeOf(t, Uint8Array.prototype),
					Object.setPrototypeOf(e, t),
					e.foo() === 42
				);
			} catch {
				return !1;
			}
		}
		Object.defineProperty(s.prototype, "parent", {
			enumerable: !0,
			get: function () {
				if (s.isBuffer(this)) return this.buffer;
			},
		}),
			Object.defineProperty(s.prototype, "offset", {
				enumerable: !0,
				get: function () {
					if (s.isBuffer(this)) return this.byteOffset;
				},
			});
		function o(e) {
			if (e > i)
				throw RangeError(`The value "` + e + `" is invalid for option "size"`);
			let t = new Uint8Array(e);
			return Object.setPrototypeOf(t, s.prototype), t;
		}
		function s(e, t, n) {
			if (typeof e == `number`) {
				if (typeof t == `string`)
					throw TypeError(
						`The "string" argument must be of type string. Received type number`,
					);
				return d(e);
			}
			return c(e, t, n);
		}
		s.poolSize = 8192;
		function c(e, t, n) {
			if (typeof e == `string`) return f(e, t);
			if (ArrayBuffer.isView(e)) return m(e);
			if (e == null)
				throw TypeError(
					`The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type ` +
						typeof e,
				);
			if (
				Ie(e, ArrayBuffer) ||
				(e && Ie(e.buffer, ArrayBuffer)) ||
				(typeof SharedArrayBuffer < `u` &&
					(Ie(e, SharedArrayBuffer) || (e && Ie(e.buffer, SharedArrayBuffer))))
			)
				return h(e, t, n);
			if (typeof e == `number`)
				throw TypeError(
					`The "value" argument must not be of type number. Received type number`,
				);
			let r = e.valueOf && e.valueOf();
			if (r != null && r !== e) return s.from(r, t, n);
			let i = g(e);
			if (i) return i;
			if (
				typeof Symbol < `u` &&
				Symbol.toPrimitive != null &&
				typeof e[Symbol.toPrimitive] == `function`
			)
				return s.from(e[Symbol.toPrimitive](`string`), t, n);
			throw TypeError(
				`The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type ` +
					typeof e,
			);
		}
		(s.from = function (e, t, n) {
			return c(e, t, n);
		}),
			Object.setPrototypeOf(s.prototype, Uint8Array.prototype),
			Object.setPrototypeOf(s, Uint8Array);
		function l(e) {
			if (typeof e != `number`)
				throw TypeError(`"size" argument must be of type number`);
			if (e < 0)
				throw RangeError(`The value "` + e + `" is invalid for option "size"`);
		}
		function u(e, t, n) {
			return (
				l(e),
				e <= 0 || t === void 0
					? o(e)
					: typeof n == `string`
						? o(e).fill(t, n)
						: o(e).fill(t)
			);
		}
		s.alloc = function (e, t, n) {
			return u(e, t, n);
		};
		function d(e) {
			return l(e), o(e < 0 ? 0 : _(e) | 0);
		}
		(s.allocUnsafe = function (e) {
			return d(e);
		}),
			(s.allocUnsafeSlow = function (e) {
				return d(e);
			});
		function f(e, t) {
			if (
				((typeof t != `string` || t === ``) && (t = `utf8`), !s.isEncoding(t))
			)
				throw TypeError(`Unknown encoding: ` + t);
			let n = y(e, t) | 0,
				r = o(n),
				i = r.write(e, t);
			return i !== n && (r = r.slice(0, i)), r;
		}
		function p(e) {
			let t = e.length < 0 ? 0 : _(e.length) | 0,
				n = o(t);
			for (let r = 0; r < t; r += 1) n[r] = e[r] & 255;
			return n;
		}
		function m(e) {
			if (Ie(e, Uint8Array)) {
				let t = new Uint8Array(e);
				return h(t.buffer, t.byteOffset, t.byteLength);
			}
			return p(e);
		}
		function h(e, t, n) {
			if (t < 0 || e.byteLength < t)
				throw RangeError(`"offset" is outside of buffer bounds`);
			if (e.byteLength < t + (n || 0))
				throw RangeError(`"length" is outside of buffer bounds`);
			let r;
			return (
				(r =
					t === void 0 && n === void 0
						? new Uint8Array(e)
						: n === void 0
							? new Uint8Array(e, t)
							: new Uint8Array(e, t, n)),
				Object.setPrototypeOf(r, s.prototype),
				r
			);
		}
		function g(e) {
			if (s.isBuffer(e)) {
				let t = _(e.length) | 0,
					n = o(t);
				return n.length === 0 || e.copy(n, 0, 0, t), n;
			}
			if (e.length !== void 0)
				return typeof e.length != `number` || Le(e.length) ? o(0) : p(e);
			if (e.type === `Buffer` && Array.isArray(e.data)) return p(e.data);
		}
		function _(e) {
			if (e >= i)
				throw RangeError(
					`Attempt to allocate Buffer larger than maximum size: 0x` +
						i.toString(16) +
						` bytes`,
				);
			return e | 0;
		}
		function v(e) {
			return +e != e && (e = 0), s.alloc(+e);
		}
		(s.isBuffer = function (e) {
			return e != null && e._isBuffer === !0 && e !== s.prototype;
		}),
			(s.compare = function (e, t) {
				if (
					(Ie(e, Uint8Array) && (e = s.from(e, e.offset, e.byteLength)),
					Ie(t, Uint8Array) && (t = s.from(t, t.offset, t.byteLength)),
					!s.isBuffer(e) || !s.isBuffer(t))
				)
					throw TypeError(
						`The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array`,
					);
				if (e === t) return 0;
				let n = e.length,
					r = t.length;
				for (let i = 0, a = Math.min(n, r); i < a; ++i)
					if (e[i] !== t[i]) {
						(n = e[i]), (r = t[i]);
						break;
					}
				return n < r ? -1 : +(r < n);
			}),
			(s.isEncoding = function (e) {
				switch (String(e).toLowerCase()) {
					case `hex`:
					case `utf8`:
					case `utf-8`:
					case `ascii`:
					case `latin1`:
					case `binary`:
					case `base64`:
					case `ucs2`:
					case `ucs-2`:
					case `utf16le`:
					case `utf-16le`:
						return !0;
					default:
						return !1;
				}
			}),
			(s.concat = function (e, t) {
				if (!Array.isArray(e))
					throw TypeError(`"list" argument must be an Array of Buffers`);
				if (e.length === 0) return s.alloc(0);
				let n;
				if (t === void 0)
					for (t = 0, n = 0; n < e.length; ++n) t += e[n].length;
				let r = s.allocUnsafe(t),
					i = 0;
				for (n = 0; n < e.length; ++n) {
					let t = e[n];
					if (Ie(t, Uint8Array))
						i + t.length > r.length
							? (s.isBuffer(t) || (t = s.from(t)), t.copy(r, i))
							: Uint8Array.prototype.set.call(r, t, i);
					else if (s.isBuffer(t)) t.copy(r, i);
					else throw TypeError(`"list" argument must be an Array of Buffers`);
					i += t.length;
				}
				return r;
			});
		function y(e, t) {
			if (s.isBuffer(e)) return e.length;
			if (ArrayBuffer.isView(e) || Ie(e, ArrayBuffer)) return e.byteLength;
			if (typeof e != `string`)
				throw TypeError(
					`The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ` +
						typeof e,
				);
			let n = e.length,
				r = arguments.length > 2 && arguments[2] === !0;
			if (!r && n === 0) return 0;
			let i = !1;
			for (;;)
				switch (t) {
					case `ascii`:
					case `latin1`:
					case `binary`:
						return n;
					case `utf8`:
					case `utf-8`:
						return je(e).length;
					case `ucs2`:
					case `ucs-2`:
					case `utf16le`:
					case `utf-16le`:
						return n * 2;
					case `hex`:
						return n >>> 1;
					case `base64`:
						return Pe(e).length;
					default:
						if (i) return r ? -1 : je(e).length;
						(t = (`` + t).toLowerCase()), (i = !0);
				}
		}
		s.byteLength = y;
		function b(e, t, n) {
			let r = !1;
			if (
				((t === void 0 || t < 0) && (t = 0),
				t > this.length ||
					((n === void 0 || n > this.length) && (n = this.length), n <= 0) ||
					((n >>>= 0), (t >>>= 0), n <= t))
			)
				return ``;
			for (e ||= `utf8`; ; )
				switch (e) {
					case `hex`:
						return pe(this, t, n);
					case `utf8`:
					case `utf-8`:
						return ce(this, t, n);
					case `ascii`:
						return de(this, t, n);
					case `latin1`:
					case `binary`:
						return fe(this, t, n);
					case `base64`:
						return se(this, t, n);
					case `ucs2`:
					case `ucs-2`:
					case `utf16le`:
					case `utf-16le`:
						return me(this, t, n);
					default:
						if (r) throw TypeError(`Unknown encoding: ` + e);
						(e = (e + ``).toLowerCase()), (r = !0);
				}
		}
		s.prototype._isBuffer = !0;
		function ee(e, t, n) {
			let r = e[t];
			(e[t] = e[n]), (e[n] = r);
		}
		(s.prototype.swap16 = function () {
			let e = this.length;
			if (e % 2 != 0)
				throw RangeError(`Buffer size must be a multiple of 16-bits`);
			for (let t = 0; t < e; t += 2) ee(this, t, t + 1);
			return this;
		}),
			(s.prototype.swap32 = function () {
				let e = this.length;
				if (e % 4 != 0)
					throw RangeError(`Buffer size must be a multiple of 32-bits`);
				for (let t = 0; t < e; t += 4)
					ee(this, t, t + 3), ee(this, t + 1, t + 2);
				return this;
			}),
			(s.prototype.swap64 = function () {
				let e = this.length;
				if (e % 8 != 0)
					throw RangeError(`Buffer size must be a multiple of 64-bits`);
				for (let t = 0; t < e; t += 8)
					ee(this, t, t + 7),
						ee(this, t + 1, t + 6),
						ee(this, t + 2, t + 5),
						ee(this, t + 3, t + 4);
				return this;
			}),
			(s.prototype.toString = function () {
				let e = this.length;
				return e === 0
					? ``
					: arguments.length === 0
						? ce(this, 0, e)
						: b.apply(this, arguments);
			}),
			(s.prototype.toLocaleString = s.prototype.toString),
			(s.prototype.equals = function (e) {
				if (!s.isBuffer(e)) throw TypeError(`Argument must be a Buffer`);
				return this === e ? !0 : s.compare(this, e) === 0;
			}),
			(s.prototype.inspect = function () {
				let t = ``,
					n = e.INSPECT_MAX_BYTES;
				return (
					(t = this.toString(`hex`, 0, n)
						.replace(/(.{2})/g, `$1 `)
						.trim()),
					this.length > n && (t += ` ... `),
					`<Buffer ` + t + `>`
				);
			}),
			r && (s.prototype[r] = s.prototype.inspect),
			(s.prototype.compare = function (e, t, n, r, i) {
				if (
					(Ie(e, Uint8Array) && (e = s.from(e, e.offset, e.byteLength)),
					!s.isBuffer(e))
				)
					throw TypeError(
						`The "target" argument must be one of type Buffer or Uint8Array. Received type ` +
							typeof e,
					);
				if (
					(t === void 0 && (t = 0),
					n === void 0 && (n = e ? e.length : 0),
					r === void 0 && (r = 0),
					i === void 0 && (i = this.length),
					t < 0 || n > e.length || r < 0 || i > this.length)
				)
					throw RangeError(`out of range index`);
				if (r >= i && t >= n) return 0;
				if (r >= i) return -1;
				if (t >= n) return 1;
				if (((t >>>= 0), (n >>>= 0), (r >>>= 0), (i >>>= 0), this === e))
					return 0;
				let a = i - r,
					o = n - t,
					c = Math.min(a, o),
					l = this.slice(r, i),
					u = e.slice(t, n);
				for (let e = 0; e < c; ++e)
					if (l[e] !== u[e]) {
						(a = l[e]), (o = u[e]);
						break;
					}
				return a < o ? -1 : +(o < a);
			});
		function te(e, t, n, r, i) {
			if (e.length === 0) return -1;
			if (
				(typeof n == `string`
					? ((r = n), (n = 0))
					: n > 2147483647
						? (n = 2147483647)
						: n < -2147483648 && (n = -2147483648),
				(n = +n),
				Le(n) && (n = i ? 0 : e.length - 1),
				n < 0 && (n = e.length + n),
				n >= e.length)
			) {
				if (i) return -1;
				n = e.length - 1;
			} else if (n < 0)
				if (i) n = 0;
				else return -1;
			if ((typeof t == `string` && (t = s.from(t, r)), s.isBuffer(t)))
				return t.length === 0 ? -1 : ne(e, t, n, r, i);
			if (typeof t == `number`)
				return (
					(t &= 255),
					typeof Uint8Array.prototype.indexOf == `function`
						? i
							? Uint8Array.prototype.indexOf.call(e, t, n)
							: Uint8Array.prototype.lastIndexOf.call(e, t, n)
						: ne(e, [t], n, r, i)
				);
			throw TypeError(`val must be string, number or Buffer`);
		}
		function ne(e, t, n, r, i) {
			let a = 1,
				o = e.length,
				s = t.length;
			if (
				r !== void 0 &&
				((r = String(r).toLowerCase()),
				r === `ucs2` || r === `ucs-2` || r === `utf16le` || r === `utf-16le`)
			) {
				if (e.length < 2 || t.length < 2) return -1;
				(a = 2), (o /= 2), (s /= 2), (n /= 2);
			}
			function c(e, t) {
				return a === 1 ? e[t] : e.readUInt16BE(t * a);
			}
			let l;
			if (i) {
				let r = -1;
				for (l = n; l < o; l++)
					if (c(e, l) === c(t, r === -1 ? 0 : l - r)) {
						if ((r === -1 && (r = l), l - r + 1 === s)) return r * a;
					} else r !== -1 && (l -= l - r), (r = -1);
			} else
				for (n + s > o && (n = o - s), l = n; l >= 0; l--) {
					let n = !0;
					for (let r = 0; r < s; r++)
						if (c(e, l + r) !== c(t, r)) {
							n = !1;
							break;
						}
					if (n) return l;
				}
			return -1;
		}
		(s.prototype.includes = function (e, t, n) {
			return this.indexOf(e, t, n) !== -1;
		}),
			(s.prototype.indexOf = function (e, t, n) {
				return te(this, e, t, n, !0);
			}),
			(s.prototype.lastIndexOf = function (e, t, n) {
				return te(this, e, t, n, !1);
			});
		function re(e, t, n, r) {
			n = Number(n) || 0;
			let i = e.length - n;
			r ? ((r = Number(r)), r > i && (r = i)) : (r = i);
			let a = t.length;
			r > a / 2 && (r = a / 2);
			let o;
			for (o = 0; o < r; ++o) {
				let r = parseInt(t.substr(o * 2, 2), 16);
				if (Le(r)) return o;
				e[n + o] = r;
			}
			return o;
		}
		function x(e, t, n, r) {
			return Fe(je(t, e.length - n), e, n, r);
		}
		function ie(e, t, n, r) {
			return Fe(Me(t), e, n, r);
		}
		function ae(e, t, n, r) {
			return Fe(Pe(t), e, n, r);
		}
		function oe(e, t, n, r) {
			return Fe(Ne(t, e.length - n), e, n, r);
		}
		(s.prototype.write = function (e, t, n, r) {
			if (t === void 0) (r = `utf8`), (n = this.length), (t = 0);
			else if (n === void 0 && typeof t == `string`)
				(r = t), (n = this.length), (t = 0);
			else if (isFinite(t))
				(t >>>= 0),
					isFinite(n)
						? ((n >>>= 0), r === void 0 && (r = `utf8`))
						: ((r = n), (n = void 0));
			else
				throw Error(
					`Buffer.write(string, encoding, offset[, length]) is no longer supported`,
				);
			let i = this.length - t;
			if (
				((n === void 0 || n > i) && (n = i),
				(e.length > 0 && (n < 0 || t < 0)) || t > this.length)
			)
				throw RangeError(`Attempt to write outside buffer bounds`);
			r ||= `utf8`;
			let a = !1;
			for (;;)
				switch (r) {
					case `hex`:
						return re(this, e, t, n);
					case `utf8`:
					case `utf-8`:
						return x(this, e, t, n);
					case `ascii`:
					case `latin1`:
					case `binary`:
						return ie(this, e, t, n);
					case `base64`:
						return ae(this, e, t, n);
					case `ucs2`:
					case `ucs-2`:
					case `utf16le`:
					case `utf-16le`:
						return oe(this, e, t, n);
					default:
						if (a) throw TypeError(`Unknown encoding: ` + r);
						(r = (`` + r).toLowerCase()), (a = !0);
				}
		}),
			(s.prototype.toJSON = function () {
				return {
					type: `Buffer`,
					data: Array.prototype.slice.call(this._arr || this, 0),
				};
			});
		function se(e, n, r) {
			return n === 0 && r === e.length
				? t.fromByteArray(e)
				: t.fromByteArray(e.slice(n, r));
		}
		function ce(e, t, n) {
			n = Math.min(e.length, n);
			let r = [],
				i = t;
			for (; i < n; ) {
				let t = e[i],
					a = null,
					o = t > 239 ? 4 : t > 223 ? 3 : t > 191 ? 2 : 1;
				if (i + o <= n) {
					let n, r, s, c;
					switch (o) {
						case 1:
							t < 128 && (a = t);
							break;
						case 2:
							(n = e[i + 1]),
								(n & 192) == 128 &&
									((c = ((t & 31) << 6) | (n & 63)), c > 127 && (a = c));
							break;
						case 3:
							(n = e[i + 1]),
								(r = e[i + 2]),
								(n & 192) == 128 &&
									(r & 192) == 128 &&
									((c = ((t & 15) << 12) | ((n & 63) << 6) | (r & 63)),
									c > 2047 && (c < 55296 || c > 57343) && (a = c));
							break;
						case 4:
							(n = e[i + 1]),
								(r = e[i + 2]),
								(s = e[i + 3]),
								(n & 192) == 128 &&
									(r & 192) == 128 &&
									(s & 192) == 128 &&
									((c =
										((t & 15) << 18) |
										((n & 63) << 12) |
										((r & 63) << 6) |
										(s & 63)),
									c > 65535 && c < 1114112 && (a = c));
					}
				}
				a === null
					? ((a = 65533), (o = 1))
					: a > 65535 &&
						((a -= 65536),
						r.push(((a >>> 10) & 1023) | 55296),
						(a = 56320 | (a & 1023))),
					r.push(a),
					(i += o);
			}
			return ue(r);
		}
		var le = 4096;
		function ue(e) {
			let t = e.length;
			if (t <= le) return String.fromCharCode.apply(String, e);
			let n = ``,
				r = 0;
			for (; r < t; )
				n += String.fromCharCode.apply(String, e.slice(r, (r += le)));
			return n;
		}
		function de(e, t, n) {
			let r = ``;
			n = Math.min(e.length, n);
			for (let i = t; i < n; ++i) r += String.fromCharCode(e[i] & 127);
			return r;
		}
		function fe(e, t, n) {
			let r = ``;
			n = Math.min(e.length, n);
			for (let i = t; i < n; ++i) r += String.fromCharCode(e[i]);
			return r;
		}
		function pe(e, t, n) {
			let r = e.length;
			(!t || t < 0) && (t = 0), (!n || n < 0 || n > r) && (n = r);
			let i = ``;
			for (let r = t; r < n; ++r) i += Re[e[r]];
			return i;
		}
		function me(e, t, n) {
			let r = e.slice(t, n),
				i = ``;
			for (let e = 0; e < r.length - 1; e += 2)
				i += String.fromCharCode(r[e] + r[e + 1] * 256);
			return i;
		}
		s.prototype.slice = function (e, t) {
			let n = this.length;
			(e = ~~e),
				(t = t === void 0 ? n : ~~t),
				e < 0 ? ((e += n), e < 0 && (e = 0)) : e > n && (e = n),
				t < 0 ? ((t += n), t < 0 && (t = 0)) : t > n && (t = n),
				t < e && (t = e);
			let r = this.subarray(e, t);
			return Object.setPrototypeOf(r, s.prototype), r;
		};
		function he(e, t, n) {
			if (e % 1 != 0 || e < 0) throw RangeError(`offset is not uint`);
			if (e + t > n) throw RangeError(`Trying to access beyond buffer length`);
		}
		(s.prototype.readUintLE = s.prototype.readUIntLE =
			function (e, t, n) {
				(e >>>= 0), (t >>>= 0), n || he(e, t, this.length);
				let r = this[e],
					i = 1,
					a = 0;
				for (; ++a < t && (i *= 256); ) r += this[e + a] * i;
				return r;
			}),
			(s.prototype.readUintBE = s.prototype.readUIntBE =
				function (e, t, n) {
					(e >>>= 0), (t >>>= 0), n || he(e, t, this.length);
					let r = this[e + --t],
						i = 1;
					for (; t > 0 && (i *= 256); ) r += this[e + --t] * i;
					return r;
				}),
			(s.prototype.readUint8 = s.prototype.readUInt8 =
				function (e, t) {
					return (e >>>= 0), t || he(e, 1, this.length), this[e];
				}),
			(s.prototype.readUint16LE = s.prototype.readUInt16LE =
				function (e, t) {
					return (
						(e >>>= 0), t || he(e, 2, this.length), this[e] | (this[e + 1] << 8)
					);
				}),
			(s.prototype.readUint16BE = s.prototype.readUInt16BE =
				function (e, t) {
					return (
						(e >>>= 0), t || he(e, 2, this.length), (this[e] << 8) | this[e + 1]
					);
				}),
			(s.prototype.readUint32LE = s.prototype.readUInt32LE =
				function (e, t) {
					return (
						(e >>>= 0),
						t || he(e, 4, this.length),
						(this[e] | (this[e + 1] << 8) | (this[e + 2] << 16)) +
							this[e + 3] * 16777216
					);
				}),
			(s.prototype.readUint32BE = s.prototype.readUInt32BE =
				function (e, t) {
					return (
						(e >>>= 0),
						t || he(e, 4, this.length),
						this[e] * 16777216 +
							((this[e + 1] << 16) | (this[e + 2] << 8) | this[e + 3])
					);
				}),
			(s.prototype.readBigUInt64LE = ze(function (e) {
				(e >>>= 0), De(e, `offset`);
				let t = this[e],
					n = this[e + 7];
				(t === void 0 || n === void 0) && Oe(e, this.length - 8);
				let r =
						t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24,
					i =
						this[++e] + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + n * 2 ** 24;
				return BigInt(r) + (BigInt(i) << BigInt(32));
			})),
			(s.prototype.readBigUInt64BE = ze(function (e) {
				(e >>>= 0), De(e, `offset`);
				let t = this[e],
					n = this[e + 7];
				(t === void 0 || n === void 0) && Oe(e, this.length - 8);
				let r =
						t * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e],
					i =
						this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n;
				return (BigInt(r) << BigInt(32)) + BigInt(i);
			})),
			(s.prototype.readIntLE = function (e, t, n) {
				(e >>>= 0), (t >>>= 0), n || he(e, t, this.length);
				let r = this[e],
					i = 1,
					a = 0;
				for (; ++a < t && (i *= 256); ) r += this[e + a] * i;
				return (i *= 128), r >= i && (r -= 2 ** (8 * t)), r;
			}),
			(s.prototype.readIntBE = function (e, t, n) {
				(e >>>= 0), (t >>>= 0), n || he(e, t, this.length);
				let r = t,
					i = 1,
					a = this[e + --r];
				for (; r > 0 && (i *= 256); ) a += this[e + --r] * i;
				return (i *= 128), a >= i && (a -= 2 ** (8 * t)), a;
			}),
			(s.prototype.readInt8 = function (e, t) {
				return (
					(e >>>= 0),
					t || he(e, 1, this.length),
					this[e] & 128 ? (255 - this[e] + 1) * -1 : this[e]
				);
			}),
			(s.prototype.readInt16LE = function (e, t) {
				(e >>>= 0), t || he(e, 2, this.length);
				let n = this[e] | (this[e + 1] << 8);
				return n & 32768 ? n | 4294901760 : n;
			}),
			(s.prototype.readInt16BE = function (e, t) {
				(e >>>= 0), t || he(e, 2, this.length);
				let n = this[e + 1] | (this[e] << 8);
				return n & 32768 ? n | 4294901760 : n;
			}),
			(s.prototype.readInt32LE = function (e, t) {
				return (
					(e >>>= 0),
					t || he(e, 4, this.length),
					this[e] |
						(this[e + 1] << 8) |
						(this[e + 2] << 16) |
						(this[e + 3] << 24)
				);
			}),
			(s.prototype.readInt32BE = function (e, t) {
				return (
					(e >>>= 0),
					t || he(e, 4, this.length),
					(this[e] << 24) |
						(this[e + 1] << 16) |
						(this[e + 2] << 8) |
						this[e + 3]
				);
			}),
			(s.prototype.readBigInt64LE = ze(function (e) {
				(e >>>= 0), De(e, `offset`);
				let t = this[e],
					n = this[e + 7];
				(t === void 0 || n === void 0) && Oe(e, this.length - 8);
				let r =
					this[e + 4] +
					this[e + 5] * 2 ** 8 +
					this[e + 6] * 2 ** 16 +
					(n << 24);
				return (
					(BigInt(r) << BigInt(32)) +
					BigInt(
						t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24,
					)
				);
			})),
			(s.prototype.readBigInt64BE = ze(function (e) {
				(e >>>= 0), De(e, `offset`);
				let t = this[e],
					n = this[e + 7];
				(t === void 0 || n === void 0) && Oe(e, this.length - 8);
				let r =
					(t << 24) + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e];
				return (
					(BigInt(r) << BigInt(32)) +
					BigInt(
						this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n,
					)
				);
			})),
			(s.prototype.readFloatLE = function (e, t) {
				return (
					(e >>>= 0), t || he(e, 4, this.length), n.read(this, e, !0, 23, 4)
				);
			}),
			(s.prototype.readFloatBE = function (e, t) {
				return (
					(e >>>= 0), t || he(e, 4, this.length), n.read(this, e, !1, 23, 4)
				);
			}),
			(s.prototype.readDoubleLE = function (e, t) {
				return (
					(e >>>= 0), t || he(e, 8, this.length), n.read(this, e, !0, 52, 8)
				);
			}),
			(s.prototype.readDoubleBE = function (e, t) {
				return (
					(e >>>= 0), t || he(e, 8, this.length), n.read(this, e, !1, 52, 8)
				);
			});
		function ge(e, t, n, r, i, a) {
			if (!s.isBuffer(e))
				throw TypeError(`"buffer" argument must be a Buffer instance`);
			if (t > i || t < a) throw RangeError(`"value" argument is out of bounds`);
			if (n + r > e.length) throw RangeError(`Index out of range`);
		}
		(s.prototype.writeUintLE = s.prototype.writeUIntLE =
			function (e, t, n, r) {
				if (((e = +e), (t >>>= 0), (n >>>= 0), !r)) {
					let r = 2 ** (8 * n) - 1;
					ge(this, e, t, n, r, 0);
				}
				let i = 1,
					a = 0;
				for (this[t] = e & 255; ++a < n && (i *= 256); )
					this[t + a] = (e / i) & 255;
				return t + n;
			}),
			(s.prototype.writeUintBE = s.prototype.writeUIntBE =
				function (e, t, n, r) {
					if (((e = +e), (t >>>= 0), (n >>>= 0), !r)) {
						let r = 2 ** (8 * n) - 1;
						ge(this, e, t, n, r, 0);
					}
					let i = n - 1,
						a = 1;
					for (this[t + i] = e & 255; --i >= 0 && (a *= 256); )
						this[t + i] = (e / a) & 255;
					return t + n;
				}),
			(s.prototype.writeUint8 = s.prototype.writeUInt8 =
				function (e, t, n) {
					return (
						(e = +e),
						(t >>>= 0),
						n || ge(this, e, t, 1, 255, 0),
						(this[t] = e & 255),
						t + 1
					);
				}),
			(s.prototype.writeUint16LE = s.prototype.writeUInt16LE =
				function (e, t, n) {
					return (
						(e = +e),
						(t >>>= 0),
						n || ge(this, e, t, 2, 65535, 0),
						(this[t] = e & 255),
						(this[t + 1] = e >>> 8),
						t + 2
					);
				}),
			(s.prototype.writeUint16BE = s.prototype.writeUInt16BE =
				function (e, t, n) {
					return (
						(e = +e),
						(t >>>= 0),
						n || ge(this, e, t, 2, 65535, 0),
						(this[t] = e >>> 8),
						(this[t + 1] = e & 255),
						t + 2
					);
				}),
			(s.prototype.writeUint32LE = s.prototype.writeUInt32LE =
				function (e, t, n) {
					return (
						(e = +e),
						(t >>>= 0),
						n || ge(this, e, t, 4, 4294967295, 0),
						(this[t + 3] = e >>> 24),
						(this[t + 2] = e >>> 16),
						(this[t + 1] = e >>> 8),
						(this[t] = e & 255),
						t + 4
					);
				}),
			(s.prototype.writeUint32BE = s.prototype.writeUInt32BE =
				function (e, t, n) {
					return (
						(e = +e),
						(t >>>= 0),
						n || ge(this, e, t, 4, 4294967295, 0),
						(this[t] = e >>> 24),
						(this[t + 1] = e >>> 16),
						(this[t + 2] = e >>> 8),
						(this[t + 3] = e & 255),
						t + 4
					);
				});
		function _e(e, t, n, r, i) {
			Ee(t, r, i, e, n, 7);
			let a = Number(t & BigInt(4294967295));
			(e[n++] = a),
				(a >>= 8),
				(e[n++] = a),
				(a >>= 8),
				(e[n++] = a),
				(a >>= 8),
				(e[n++] = a);
			let o = Number((t >> BigInt(32)) & BigInt(4294967295));
			return (
				(e[n++] = o),
				(o >>= 8),
				(e[n++] = o),
				(o >>= 8),
				(e[n++] = o),
				(o >>= 8),
				(e[n++] = o),
				n
			);
		}
		function ve(e, t, n, r, i) {
			Ee(t, r, i, e, n, 7);
			let a = Number(t & BigInt(4294967295));
			(e[n + 7] = a),
				(a >>= 8),
				(e[n + 6] = a),
				(a >>= 8),
				(e[n + 5] = a),
				(a >>= 8),
				(e[n + 4] = a);
			let o = Number((t >> BigInt(32)) & BigInt(4294967295));
			return (
				(e[n + 3] = o),
				(o >>= 8),
				(e[n + 2] = o),
				(o >>= 8),
				(e[n + 1] = o),
				(o >>= 8),
				(e[n] = o),
				n + 8
			);
		}
		(s.prototype.writeBigUInt64LE = ze(function (e, t = 0) {
			return _e(this, e, t, BigInt(0), BigInt(`0xffffffffffffffff`));
		})),
			(s.prototype.writeBigUInt64BE = ze(function (e, t = 0) {
				return ve(this, e, t, BigInt(0), BigInt(`0xffffffffffffffff`));
			})),
			(s.prototype.writeIntLE = function (e, t, n, r) {
				if (((e = +e), (t >>>= 0), !r)) {
					let r = 2 ** (8 * n - 1);
					ge(this, e, t, n, r - 1, -r);
				}
				let i = 0,
					a = 1,
					o = 0;
				for (this[t] = e & 255; ++i < n && (a *= 256); )
					e < 0 && o === 0 && this[t + i - 1] !== 0 && (o = 1),
						(this[t + i] = (((e / a) >> 0) - o) & 255);
				return t + n;
			}),
			(s.prototype.writeIntBE = function (e, t, n, r) {
				if (((e = +e), (t >>>= 0), !r)) {
					let r = 2 ** (8 * n - 1);
					ge(this, e, t, n, r - 1, -r);
				}
				let i = n - 1,
					a = 1,
					o = 0;
				for (this[t + i] = e & 255; --i >= 0 && (a *= 256); )
					e < 0 && o === 0 && this[t + i + 1] !== 0 && (o = 1),
						(this[t + i] = (((e / a) >> 0) - o) & 255);
				return t + n;
			}),
			(s.prototype.writeInt8 = function (e, t, n) {
				return (
					(e = +e),
					(t >>>= 0),
					n || ge(this, e, t, 1, 127, -128),
					e < 0 && (e = 255 + e + 1),
					(this[t] = e & 255),
					t + 1
				);
			}),
			(s.prototype.writeInt16LE = function (e, t, n) {
				return (
					(e = +e),
					(t >>>= 0),
					n || ge(this, e, t, 2, 32767, -32768),
					(this[t] = e & 255),
					(this[t + 1] = e >>> 8),
					t + 2
				);
			}),
			(s.prototype.writeInt16BE = function (e, t, n) {
				return (
					(e = +e),
					(t >>>= 0),
					n || ge(this, e, t, 2, 32767, -32768),
					(this[t] = e >>> 8),
					(this[t + 1] = e & 255),
					t + 2
				);
			}),
			(s.prototype.writeInt32LE = function (e, t, n) {
				return (
					(e = +e),
					(t >>>= 0),
					n || ge(this, e, t, 4, 2147483647, -2147483648),
					(this[t] = e & 255),
					(this[t + 1] = e >>> 8),
					(this[t + 2] = e >>> 16),
					(this[t + 3] = e >>> 24),
					t + 4
				);
			}),
			(s.prototype.writeInt32BE = function (e, t, n) {
				return (
					(e = +e),
					(t >>>= 0),
					n || ge(this, e, t, 4, 2147483647, -2147483648),
					e < 0 && (e = 4294967295 + e + 1),
					(this[t] = e >>> 24),
					(this[t + 1] = e >>> 16),
					(this[t + 2] = e >>> 8),
					(this[t + 3] = e & 255),
					t + 4
				);
			}),
			(s.prototype.writeBigInt64LE = ze(function (e, t = 0) {
				return _e(
					this,
					e,
					t,
					-BigInt(`0x8000000000000000`),
					BigInt(`0x7fffffffffffffff`),
				);
			})),
			(s.prototype.writeBigInt64BE = ze(function (e, t = 0) {
				return ve(
					this,
					e,
					t,
					-BigInt(`0x8000000000000000`),
					BigInt(`0x7fffffffffffffff`),
				);
			}));
		function ye(e, t, n, r, i, a) {
			if (n + r > e.length || n < 0) throw RangeError(`Index out of range`);
		}
		function be(e, t, r, i, a) {
			return (
				(t = +t),
				(r >>>= 0),
				a || ye(e, t, r, 4, 34028234663852886e22, -34028234663852886e22),
				n.write(e, t, r, i, 23, 4),
				r + 4
			);
		}
		(s.prototype.writeFloatLE = function (e, t, n) {
			return be(this, e, t, !0, n);
		}),
			(s.prototype.writeFloatBE = function (e, t, n) {
				return be(this, e, t, !1, n);
			});
		function xe(e, t, r, i, a) {
			return (
				(t = +t),
				(r >>>= 0),
				a || ye(e, t, r, 8, 17976931348623157e292, -17976931348623157e292),
				n.write(e, t, r, i, 52, 8),
				r + 8
			);
		}
		(s.prototype.writeDoubleLE = function (e, t, n) {
			return xe(this, e, t, !0, n);
		}),
			(s.prototype.writeDoubleBE = function (e, t, n) {
				return xe(this, e, t, !1, n);
			}),
			(s.prototype.copy = function (e, t, n, r) {
				if (!s.isBuffer(e)) throw TypeError(`argument should be a Buffer`);
				if (
					((n ||= 0),
					!r && r !== 0 && (r = this.length),
					t >= e.length && (t = e.length),
					(t ||= 0),
					r > 0 && r < n && (r = n),
					r === n || e.length === 0 || this.length === 0)
				)
					return 0;
				if (t < 0) throw RangeError(`targetStart out of bounds`);
				if (n < 0 || n >= this.length) throw RangeError(`Index out of range`);
				if (r < 0) throw RangeError(`sourceEnd out of bounds`);
				r > this.length && (r = this.length),
					e.length - t < r - n && (r = e.length - t + n);
				let i = r - n;
				return (
					this === e && typeof Uint8Array.prototype.copyWithin == `function`
						? this.copyWithin(t, n, r)
						: Uint8Array.prototype.set.call(e, this.subarray(n, r), t),
					i
				);
			}),
			(s.prototype.fill = function (e, t, n, r) {
				if (typeof e == `string`) {
					if (
						(typeof t == `string`
							? ((r = t), (t = 0), (n = this.length))
							: typeof n == `string` && ((r = n), (n = this.length)),
						r !== void 0 && typeof r != `string`)
					)
						throw TypeError(`encoding must be a string`);
					if (typeof r == `string` && !s.isEncoding(r))
						throw TypeError(`Unknown encoding: ` + r);
					if (e.length === 1) {
						let t = e.charCodeAt(0);
						((r === `utf8` && t < 128) || r === `latin1`) && (e = t);
					}
				} else
					typeof e == `number`
						? (e &= 255)
						: typeof e == `boolean` && (e = Number(e));
				if (t < 0 || this.length < t || this.length < n)
					throw RangeError(`Out of range index`);
				if (n <= t) return this;
				(t >>>= 0), (n = n === void 0 ? this.length : n >>> 0), (e ||= 0);
				let i;
				if (typeof e == `number`) for (i = t; i < n; ++i) this[i] = e;
				else {
					let a = s.isBuffer(e) ? e : s.from(e, r),
						o = a.length;
					if (o === 0)
						throw TypeError(
							`The value "` + e + `" is invalid for argument "value"`,
						);
					for (i = 0; i < n - t; ++i) this[i + t] = a[i % o];
				}
				return this;
			});
		var Se = {};
		function Ce(e, t, n) {
			Se[e] = class extends n {
				constructor() {
					super(),
						Object.defineProperty(this, "message", {
							value: t.apply(this, arguments),
							writable: !0,
							configurable: !0,
						}),
						(this.name = `${this.name} [${e}]`),
						this.stack,
						delete this.name;
				}
				get code() {
					return e;
				}
				set code(e) {
					Object.defineProperty(this, "code", {
						configurable: !0,
						enumerable: !0,
						value: e,
						writable: !0,
					});
				}
				toString() {
					return `${this.name} [${e}]: ${this.message}`;
				}
			};
		}
		Ce(
			`ERR_BUFFER_OUT_OF_BOUNDS`,
			function (e) {
				return e
					? `${e} is outside of buffer bounds`
					: `Attempt to access memory outside buffer bounds`;
			},
			RangeError,
		),
			Ce(
				`ERR_INVALID_ARG_TYPE`,
				function (e, t) {
					return `The "${e}" argument must be of type number. Received type ${typeof t}`;
				},
				TypeError,
			),
			Ce(
				`ERR_OUT_OF_RANGE`,
				function (e, t, n) {
					let r = `The value of "${e}" is out of range.`,
						i = n;
					return (
						Number.isInteger(n) && Math.abs(n) > 2 ** 32
							? (i = we(String(n)))
							: typeof n == `bigint` &&
								((i = String(n)),
								(n > BigInt(2) ** BigInt(32) ||
									n < -(BigInt(2) ** BigInt(32))) &&
									(i = we(i)),
								(i += `n`)),
						(r += ` It must be ${t}. Received ${i}`),
						r
					);
				},
				RangeError,
			);
		function we(e) {
			let t = ``,
				n = e.length,
				r = +(e[0] === `-`);
			for (; n >= r + 4; n -= 3) t = `_${e.slice(n - 3, n)}${t}`;
			return `${e.slice(0, n)}${t}`;
		}
		function Te(e, t, n) {
			De(t, `offset`),
				(e[t] === void 0 || e[t + n] === void 0) && Oe(t, e.length - (n + 1));
		}
		function Ee(e, t, n, r, i, a) {
			if (e > n || e < t) {
				let r = typeof t == `bigint` ? `n` : ``,
					i;
				throw (
					((i =
						a > 3
							? t === 0 || t === BigInt(0)
								? `>= 0${r} and < 2${r} ** ${(a + 1) * 8}${r}`
								: `>= -(2${r} ** ${(a + 1) * 8 - 1}${r}) and < 2 ** ${(a + 1) * 8 - 1}${r}`
							: `>= ${t}${r} and <= ${n}${r}`),
					new Se.ERR_OUT_OF_RANGE(`value`, i, e))
				);
			}
			Te(r, i, a);
		}
		function De(e, t) {
			if (typeof e != `number`)
				throw new Se.ERR_INVALID_ARG_TYPE(t, `number`, e);
		}
		function Oe(e, t, n) {
			throw Math.floor(e) === e
				? t < 0
					? new Se.ERR_BUFFER_OUT_OF_BOUNDS()
					: new Se.ERR_OUT_OF_RANGE(n || `offset`, `>= ${+!!n} and <= ${t}`, e)
				: (De(e, n), new Se.ERR_OUT_OF_RANGE(n || `offset`, `an integer`, e));
		}
		var ke = /[^+/0-9A-Za-z-_]/g;
		function Ae(e) {
			if (((e = e.split(`=`)[0]), (e = e.trim().replace(ke, ``)), e.length < 2))
				return ``;
			for (; e.length % 4 != 0; ) e += `=`;
			return e;
		}
		function je(e, t) {
			t ||= 1 / 0;
			let n,
				r = e.length,
				i = null,
				a = [];
			for (let o = 0; o < r; ++o) {
				if (((n = e.charCodeAt(o)), n > 55295 && n < 57344)) {
					if (!i) {
						if (n > 56319) {
							(t -= 3) > -1 && a.push(239, 191, 189);
							continue;
						} else if (o + 1 === r) {
							(t -= 3) > -1 && a.push(239, 191, 189);
							continue;
						}
						i = n;
						continue;
					}
					if (n < 56320) {
						(t -= 3) > -1 && a.push(239, 191, 189), (i = n);
						continue;
					}
					n = (((i - 55296) << 10) | (n - 56320)) + 65536;
				} else i && (t -= 3) > -1 && a.push(239, 191, 189);
				if (((i = null), n < 128)) {
					if (--t < 0) break;
					a.push(n);
				} else if (n < 2048) {
					if ((t -= 2) < 0) break;
					a.push((n >> 6) | 192, (n & 63) | 128);
				} else if (n < 65536) {
					if ((t -= 3) < 0) break;
					a.push((n >> 12) | 224, ((n >> 6) & 63) | 128, (n & 63) | 128);
				} else if (n < 1114112) {
					if ((t -= 4) < 0) break;
					a.push(
						(n >> 18) | 240,
						((n >> 12) & 63) | 128,
						((n >> 6) & 63) | 128,
						(n & 63) | 128,
					);
				} else throw Error(`Invalid code point`);
			}
			return a;
		}
		function Me(e) {
			let t = [];
			for (let n = 0; n < e.length; ++n) t.push(e.charCodeAt(n) & 255);
			return t;
		}
		function Ne(e, t) {
			let n,
				r,
				i,
				a = [];
			for (let o = 0; o < e.length && !((t -= 2) < 0); ++o)
				(n = e.charCodeAt(o)),
					(r = n >> 8),
					(i = n % 256),
					a.push(i),
					a.push(r);
			return a;
		}
		function Pe(e) {
			return t.toByteArray(Ae(e));
		}
		function Fe(e, t, n, r) {
			let i;
			for (i = 0; i < r && !(i + n >= t.length || i >= e.length); ++i)
				t[i + n] = e[i];
			return i;
		}
		function Ie(e, t) {
			return (
				e instanceof t ||
				(e != null &&
					e.constructor != null &&
					e.constructor.name != null &&
					e.constructor.name === t.name)
			);
		}
		function Le(e) {
			return e !== e;
		}
		var Re = (function () {
			let e = `0123456789abcdef`,
				t = Array(256);
			for (let n = 0; n < 16; ++n) {
				let r = n * 16;
				for (let i = 0; i < 16; ++i) t[r + i] = e[n] + e[i];
			}
			return t;
		})();
		function ze(e) {
			return typeof BigInt > `u` ? Be : e;
		}
		function Be() {
			throw Error(`BigInt not supported`);
		}
	}),
	Dne = i((e, t) => {
		var n = (t.exports = {}),
			r,
			i;
		function a() {
			throw Error(`setTimeout has not been defined`);
		}
		function o() {
			throw Error(`clearTimeout has not been defined`);
		}
		(function () {
			try {
				r = typeof setTimeout == `function` ? setTimeout : a;
			} catch {
				r = a;
			}
			try {
				i = typeof clearTimeout == `function` ? clearTimeout : o;
			} catch {
				i = o;
			}
		})();
		function s(e) {
			if (r === setTimeout) return setTimeout(e, 0);
			if ((r === a || !r) && setTimeout)
				return (r = setTimeout), setTimeout(e, 0);
			try {
				return r(e, 0);
			} catch {
				try {
					return r.call(null, e, 0);
				} catch {
					return r.call(this, e, 0);
				}
			}
		}
		function c(e) {
			if (i === clearTimeout) return clearTimeout(e);
			if ((i === o || !i) && clearTimeout)
				return (i = clearTimeout), clearTimeout(e);
			try {
				return i(e);
			} catch {
				try {
					return i.call(null, e);
				} catch {
					return i.call(this, e);
				}
			}
		}
		var l = [],
			u = !1,
			d,
			f = -1;
		function p() {
			!u ||
				!d ||
				((u = !1), d.length ? (l = d.concat(l)) : (f = -1), l.length && m());
		}
		function m() {
			if (!u) {
				var e = s(p);
				u = !0;
				for (var t = l.length; t; ) {
					for (d = l, l = []; ++f < t; ) d && d[f].run();
					(f = -1), (t = l.length);
				}
				(d = null), (u = !1), c(e);
			}
		}
		n.nextTick = function (e) {
			var t = Array(arguments.length - 1);
			if (arguments.length > 1)
				for (var n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
			l.push(new h(e, t)), l.length === 1 && !u && s(m);
		};
		function h(e, t) {
			(this.fun = e), (this.array = t);
		}
		(h.prototype.run = function () {
			this.fun.apply(null, this.array);
		}),
			(n.title = `browser`),
			(n.browser = !0),
			(n.env = {}),
			(n.argv = []),
			(n.version = ``),
			(n.versions = {});
		function g() {}
		(n.on = g),
			(n.addListener = g),
			(n.once = g),
			(n.off = g),
			(n.removeListener = g),
			(n.removeAllListeners = g),
			(n.emit = g),
			(n.prependListener = g),
			(n.prependOnceListener = g),
			(n.listeners = function (e) {
				return [];
			}),
			(n.binding = function (e) {
				throw Error(`process.binding is not supported`);
			}),
			(n.cwd = function () {
				return `/`;
			}),
			(n.chdir = function (e) {
				throw Error(`process.chdir is not supported`);
			}),
			(n.umask = function () {
				return 0;
			});
	}),
	One = Ene(),
	kne = e(Dne(), 1),
	Ra = `https://api.adinplay.com/libs/aiptag/pub/BLC/miniblox.io/tag.min.js`,
	Ane = `miniblox.io_preroll`,
	jne = `"pages":{"known":{"default":{`,
	Mne = `"placementType":"video pre-roll"`,
	Nne = `"placementType":"video"`;
function Pne(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
}
function za(e) {
	let t = e.match(/"settings":\{[^{}]*"preroll":"([^"]+)"/);
	return t ? t[1] : null;
}
function Fne(e, t) {
	let n = e.match(
		RegExp(`"${Pne(t)}":\\{"placementId":\\d+,"placementType":"([^"]+)"`),
	);
	return n ? n[1] : null;
}
function Ba(e) {
	let t = za(e);
	return t != null && Fne(e, t) === `video`;
}
function Ine(e) {
	if (Ba(e)) return null;
	let t = e;
	if (((t = t.split(Mne).join(Nne)), za(t) == null)) {
		let e = t.indexOf(jne);
		if (e < 0) return null;
		let n = `"settings":{"preroll":"${Ane}"},`;
		t = t.slice(0, e + 29) + n + t.slice(e + 29);
	}
	return Ba(t) ? t : null;
}
function Lne(e, t = 1e4) {
	if (
		typeof document > `u` ||
		typeof window > `u` ||
		document.readyState === `complete`
	) {
		e();
		return;
	}
	let n = !1,
		r = () => {
			n ||
				((n = !0),
				window.removeEventListener(`load`, r),
				clearTimeout(i),
				setTimeout(e, 0));
		},
		i = setTimeout(r, t);
	window.addEventListener(`load`, r, { once: !0 });
}
function Va(e, t = 2e3) {
	Lne(() => {
		typeof window.requestIdleCallback == `function`
			? window.requestIdleCallback(() => e(), { timeout: t })
			: setTimeout(e, 200);
	});
}
var Ha = window;
Ha.__VM = Ha.__VM || [];
function Ua(e) {
	Va(e, 5e3);
}
(Ha.aiptag = Ha.aiptag || {}),
	(Ha.aiptag.cmd = Ha.aiptag.cmd || []),
	(Ha.aiptag.cmd.display = Ha.aiptag.cmd.display || []),
	(Ha.aiptag.cmd.player = Ha.aiptag.cmd.player || []),
	(Ha.aiptag.cmp = {
		show: !1,
		position: `centered`,
		button: !1,
		buttonText: `Privacy settings`,
		buttonPosition: `bottom-left`,
	}),
	Ua(async () => {
		(Ha.tempConsoleLog = window.console.log), (window.console.log = () => {});
		let e = () => {
			window.console.log = Ha.tempConsoleLog;
		};
		try {
			let t = await fetch(Ra, { credentials: `omit` });
			if (t.ok) {
				let n = Ine(await t.text());
				if (n) {
					let t = document.createElement(`script`);
					(t.textContent = n), document.head.appendChild(t), e();
					return;
				}
			}
		} catch {}
		let t = document.createElement(`script`);
		(t.src = Ra),
			(t.async = !0),
			(t.onload = e),
			(t.onerror = e),
			document.head.appendChild(t);
	}),
	Ha.aiptag.cmd.player.push(() => {
		Ha.aiptag.adplayer = new Ha.aipPlayer({
			AD_WIDTH: 240,
			AD_HEIGHT: 135,
			AD_FULLSCREEN: !1,
			AD_CENTERPLAYER: !1,
			LOADING_TEXT: `loading advertisement`,
			PREROLL_ELEM: () => document.getElementById(`preroll`),
			AIP_COMPLETE: (e) => {
				console.error(`Preroll Ad Completed: ` + e);
			},
			AIP_REMOVE: () => {},
		});
	}),
	(Ha.dataLayer = Ha.dataLayer || []);
var Wa = function () {
	Ha.dataLayer.push(arguments);
};
(Ha.gtag = Wa),
	Wa(`js`, new Date()),
	Wa(`config`, `G-HJ760XE436`),
	Ua(() => {
		let e = document.createElement(`script`);
		(e.src = `https://www.googletagmanager.com/gtag/js?id=G-HJ760XE436`),
			(e.async = !0),
			document.head.appendChild(e);
	});
function Rne() {
	let e = window.googlefc;
	if (e)
		try {
			(e.callbackQueue = e.callbackQueue || []).push(() => {
				try {
					e.showRevocationMessage?.();
				} catch {}
			});
		} catch {}
}
function Ga(e) {
	var t = [...arguments].slice(1);
	throw Error(
		typeof e == `number`
			? `[MobX] minified error nr: ` +
					e +
					(t.length ? ` ` + t.map(String).join(`,`) : ``) +
					`. Find the full error at: https://github.com/mobxjs/mobx/blob/main/packages/mobx/src/errors.ts`
			: `[MobX] ` + e,
	);
}
var zne = {};
function Ka() {
	return typeof globalThis < `u`
		? globalThis
		: typeof window < `u`
			? window
			: typeof global < `u`
				? global
				: typeof self < `u`
					? self
					: zne;
}
var qa = Object.assign,
	Ja = Object.getOwnPropertyDescriptor,
	Ya = Object.defineProperty,
	Xa = Object.prototype,
	Za = [];
Object.freeze(Za);
var Qa = {};
Object.freeze(Qa);
var Bne = typeof Proxy < `u`,
	Vne = Object.toString();
function $a() {
	Bne || Ga(`Proxy not available`);
}
function eo(e) {
	var t = !1;
	return function () {
		if (!t) return (t = !0), e.apply(this, arguments);
	};
}
var to = function () {};
function no(e) {
	return typeof e == `function`;
}
function ro(e) {
	switch (typeof e) {
		case `string`:
		case `symbol`:
		case `number`:
			return !0;
	}
	return !1;
}
function io(e) {
	return typeof e == `object` && !!e;
}
function ao(e) {
	if (!io(e)) return !1;
	var t = Object.getPrototypeOf(e);
	if (t == null) return !0;
	var n = Object.hasOwnProperty.call(t, `constructor`) && t.constructor;
	return typeof n == `function` && n.toString() === Vne;
}
function oo(e) {
	var t = e?.constructor;
	return t
		? t.name === `GeneratorFunction` || t.displayName === `GeneratorFunction`
		: !1;
}
function so(e, t, n) {
	Ya(e, t, { enumerable: !1, writable: !0, configurable: !0, value: n });
}
function co(e, t, n) {
	Ya(e, t, { enumerable: !1, writable: !1, configurable: !0, value: n });
}
function lo(e, t) {
	var n = `isMobX` + e;
	return (
		(t.prototype[n] = !0),
		function (e) {
			return io(e) && e[n] === !0;
		}
	);
}
function uo(e) {
	return e instanceof Map;
}
function fo(e) {
	return e instanceof Set;
}
var po = Object.getOwnPropertySymbols !== void 0;
function Hne(e) {
	var t = Object.keys(e);
	if (!po) return t;
	var n = Object.getOwnPropertySymbols(e);
	return n.length
		? [].concat(
				t,
				n.filter(function (t) {
					return Xa.propertyIsEnumerable.call(e, t);
				}),
			)
		: t;
}
var mo =
	typeof Reflect < `u` && Reflect.ownKeys
		? Reflect.ownKeys
		: po
			? function (e) {
					return Object.getOwnPropertyNames(e).concat(
						Object.getOwnPropertySymbols(e),
					);
				}
			: Object.getOwnPropertyNames;
function ho(e) {
	return e === null ? null : typeof e == `object` ? `` + e : e;
}
function go(e, t) {
	return Xa.hasOwnProperty.call(e, t);
}
var Une =
	Object.getOwnPropertyDescriptors ||
	function (e) {
		var t = {};
		return (
			mo(e).forEach(function (n) {
				t[n] = Ja(e, n);
			}),
			t
		);
	};
function _o(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		(r.enumerable = r.enumerable || !1),
			(r.configurable = !0),
			`value` in r && (r.writable = !0),
			Object.defineProperty(e, Kne(r.key), r);
	}
}
function vo(e, t, n) {
	return (
		t && _o(e.prototype, t),
		n && _o(e, n),
		Object.defineProperty(e, "prototype", { writable: !1 }),
		e
	);
}
function yo() {
	return (
		(yo = Object.assign
			? Object.assign.bind()
			: function (e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var r in n)
							Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
					}
					return e;
				}),
		yo.apply(this, arguments)
	);
}
function bo(e, t) {
	(e.prototype = Object.create(t.prototype)),
		(e.prototype.constructor = e),
		xo(e, t);
}
function xo(e, t) {
	return (
		(xo = Object.setPrototypeOf
			? Object.setPrototypeOf.bind()
			: function (e, t) {
					return (e.__proto__ = t), e;
				}),
		xo(e, t)
	);
}
function So(e) {
	if (e === void 0)
		throw ReferenceError(
			`this hasn't been initialised - super() hasn't been called`,
		);
	return e;
}
function Wne(e, t) {
	if (e) {
		if (typeof e == `string`) return Co(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (
			(n === `Object` && e.constructor && (n = e.constructor.name),
			n === `Map` || n === `Set`)
		)
			return Array.from(e);
		if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
			return Co(e, t);
	}
}
function Co(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function wo(e, t) {
	var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
	if (n) return (n = n.call(e)).next.bind(n);
	if (
		Array.isArray(e) ||
		(n = Wne(e)) ||
		(t && e && typeof e.length == `number`)
	) {
		n && (e = n);
		var r = 0;
		return function () {
			return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
		};
	}
	throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Gne(e, t) {
	if (typeof e != `object` || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || `default`);
		if (typeof r != `object`) return r;
		throw TypeError(`@@toPrimitive must return a primitive value.`);
	}
	return (t === `string` ? String : Number)(e);
}
function Kne(e) {
	var t = Gne(e, `string`);
	return typeof t == `symbol` ? t : String(t);
}
var To = Symbol(`mobx-stored-annotations`);
function Eo(e) {
	function t(t, n) {
		Do(t, n, e);
	}
	return Object.assign(t, e);
}
function Do(e, t, n) {
	go(e, To) || so(e, To, yo({}, e[To])), tre(n) || (e[To][t] = n);
}
function qne(e) {
	return go(e, To) || so(e, To, yo({}, e[To])), e[To];
}
var Oo = Symbol(`mobx administration`),
	ko = (function () {
		function e(e) {
			e === void 0 && (e = `Atom`),
				(this.name_ = void 0),
				(this.isPendingUnobservation_ = !1),
				(this.isBeingObserved_ = !1),
				(this.observers_ = new Set()),
				(this.batchId_ = void 0),
				(this.diffValue_ = 0),
				(this.lastAccessedBy_ = 0),
				(this.lowestObserverState_ = ss.NOT_TRACKING_),
				(this.onBOL = void 0),
				(this.onBUOL = void 0),
				(this.name_ = e),
				(this.batchId_ = Cs.inBatch ? Cs.batchId : NaN);
		}
		var t = e.prototype;
		return (
			(t.onBO = function () {
				this.onBOL &&
					this.onBOL.forEach(function (e) {
						return e();
					});
			}),
			(t.onBUO = function () {
				this.onBUOL &&
					this.onBUOL.forEach(function (e) {
						return e();
					});
			}),
			(t.reportObserved = function () {
				return Os(this);
			}),
			(t.reportChanged = function () {
				(!Cs.inBatch || this.batchId_ !== Cs.batchId) &&
					((Cs.stateVersion =
						Cs.stateVersion < 2 ** 53 - 1
							? Cs.stateVersion + 1
							: -(2 ** 53 - 1)),
					(this.batchId_ = NaN)),
					Es(),
					ks(this),
					Ds();
			}),
			(t.toString = function () {
				return this.name_;
			}),
			e
		);
	})(),
	Ao = lo(`Atom`, ko);
function jo(e, t, n) {
	t === void 0 && (t = to), n === void 0 && (n = to);
	var r = new ko(e);
	return t !== to && eie(r, t), n !== to && Gs(r, n), r;
}
function Jne(e, t) {
	return e === t;
}
function Yne(e, t) {
	return Qc(e, t);
}
function Xne(e, t) {
	return Qc(e, t, 1);
}
function Zne(e, t) {
	return Object.is
		? Object.is(e, t)
		: e === t
			? e !== 0 || 1 / e == 1 / t
			: e !== e && t !== t;
}
var Mo = { identity: Jne, structural: Yne, default: Zne, shallow: Xne };
function No(e, t, n) {
	return nc(e)
		? e
		: Array.isArray(e)
			? Jo.array(e, { name: n })
			: ao(e)
				? Jo.object(e, void 0, { name: n })
				: uo(e)
					? Jo.map(e, { name: n })
					: fo(e)
						? Jo.set(e, { name: n })
						: typeof e == `function` && !Ws(e) && !tc(e)
							? oo(e)
								? $s(e)
								: Hs(n, e)
							: e;
}
function Qne(e, t, n) {
	if (e == null || Bc(e) || wc(e) || Ac(e) || Pc(e)) return e;
	if (Array.isArray(e)) return Jo.array(e, { name: n, deep: !1 });
	if (ao(e)) return Jo.object(e, void 0, { name: n, deep: !1 });
	if (uo(e)) return Jo.map(e, { name: n, deep: !1 });
	if (fo(e)) return Jo.set(e, { name: n, deep: !1 });
}
function Po(e) {
	return e;
}
function $ne(e, t) {
	return Qc(e, t) ? t : e;
}
var ere = `override`;
function tre(e) {
	return e.annotationType_ === ere;
}
function Fo(e, t) {
	return { annotationType_: e, options_: t, make_: nre, extend_: rre };
}
function nre(e, t, n, r) {
	var i;
	return (i = this.options_) != null && i.bound
		? this.extend_(e, t, n, !1) === null
			? 0
			: 1
		: r === e.target_
			? this.extend_(e, t, n, !1) === null
				? 0
				: 2
			: Ws(n.value)
				? 1
				: (Ya(r, t, Io(e, this, t, n, !1)), 2);
}
function rre(e, t, n, r) {
	var i = Io(e, this, t, n);
	return e.defineProperty_(t, i, r);
}
function ire(e, t, n, r) {
	t.annotationType_, r.value;
}
function Io(e, t, n, r, i) {
	var a, o;
	i === void 0 && (i = Cs.safeDescriptors), ire(e, t, n, r);
	var s = r.value;
	return (
		(a = t.options_) != null && a.bound && (s = s.bind(e.proxy_ ?? e.target_)),
		{
			value: es(
				t.options_?.name ?? n.toString(),
				s,
				t.options_?.autoAction ?? !1,
				(o = t.options_) != null && o.bound ? (e.proxy_ ?? e.target_) : void 0,
			),
			configurable: i ? e.isPlainObject_ : !0,
			enumerable: !1,
			writable: !i,
		}
	);
}
function Lo(e, t) {
	return { annotationType_: e, options_: t, make_: are, extend_: ore };
}
function are(e, t, n, r) {
	var i;
	return r === e.target_
		? this.extend_(e, t, n, !1) === null
			? 0
			: 2
		: (i = this.options_) != null &&
				i.bound &&
				(!go(e.target_, t) || !tc(e.target_[t])) &&
				this.extend_(e, t, n, !1) === null
			? 0
			: tc(n.value)
				? 1
				: (Ya(r, t, Ro(e, this, t, n, !1, !1)), 2);
}
function ore(e, t, n, r) {
	var i = Ro(e, this, t, n, this.options_?.bound);
	return e.defineProperty_(t, i, r);
}
function sre(e, t, n, r) {
	t.annotationType_, r.value;
}
function Ro(e, t, n, r, i, a) {
	a === void 0 && (a = Cs.safeDescriptors), sre(e, t, n, r);
	var o = r.value;
	return (
		tc(o) || (o = $s(o)),
		i && ((o = o.bind(e.proxy_ ?? e.target_)), (o.isMobXFlow = !0)),
		{
			value: o,
			configurable: a ? e.isPlainObject_ : !0,
			enumerable: !1,
			writable: !a,
		}
	);
}
function zo(e, t) {
	return { annotationType_: e, options_: t, make_: cre, extend_: lre };
}
function cre(e, t, n) {
	return this.extend_(e, t, n, !1) === null ? 0 : 1;
}
function lre(e, t, n, r) {
	return (
		ure(e, this, t, n),
		e.defineComputedProperty_(
			t,
			yo({}, this.options_, { get: n.get, set: n.set }),
			r,
		)
	);
}
function ure(e, t, n, r) {
	t.annotationType_, r.get;
}
function Bo(e, t) {
	return { annotationType_: e, options_: t, make_: dre, extend_: fre };
}
function dre(e, t, n) {
	return this.extend_(e, t, n, !1) === null ? 0 : 1;
}
function fre(e, t, n, r) {
	return (
		pre(e, this, t, n),
		e.defineObservableProperty_(t, n.value, this.options_?.enhancer ?? No, r)
	);
}
function pre(e, t, n, r) {
	t.annotationType_;
}
var mre = `true`,
	hre = Vo();
function Vo(e) {
	return { annotationType_: mre, options_: e, make_: gre, extend_: _re };
}
function gre(e, t, n, r) {
	var i;
	if (n.get) return Zo.make_(e, t, n, r);
	if (n.set) {
		var a = es(t.toString(), n.set);
		return r === e.target_
			? e.defineProperty_(t, {
					configurable: Cs.safeDescriptors ? e.isPlainObject_ : !0,
					set: a,
				}) === null
				? 0
				: 2
			: (Ya(r, t, { configurable: !0, set: a }), 2);
	}
	if (r !== e.target_ && typeof n.value == `function`) {
		var o;
		if (oo(n.value)) {
			var s;
			return ((s = this.options_) != null && s.autoBind ? $s.bound : $s).make_(
				e,
				t,
				n,
				r,
			);
		}
		return ((o = this.options_) != null && o.autoBind ? Hs.bound : Hs).make_(
			e,
			t,
			n,
			r,
		);
	}
	var c = this.options_?.deep === !1 ? Jo.ref : Jo;
	return (
		typeof n.value == `function` &&
			(i = this.options_) != null &&
			i.autoBind &&
			(n.value = n.value.bind(e.proxy_ ?? e.target_)),
		c.make_(e, t, n, r)
	);
}
function _re(e, t, n, r) {
	var i;
	return n.get
		? Zo.extend_(e, t, n, r)
		: n.set
			? e.defineProperty_(
					t,
					{
						configurable: Cs.safeDescriptors ? e.isPlainObject_ : !0,
						set: es(t.toString(), n.set),
					},
					r,
				)
			: (typeof n.value == `function` &&
					(i = this.options_) != null &&
					i.autoBind &&
					(n.value = n.value.bind(e.proxy_ ?? e.target_)),
				(this.options_?.deep === !1 ? Jo.ref : Jo).extend_(e, t, n, r));
}
var vre = `observable`,
	yre = `observable.ref`,
	bre = `observable.shallow`,
	xre = `observable.struct`,
	Ho = { deep: !0, name: void 0, defaultDecorator: void 0, proxy: !0 };
Object.freeze(Ho);
function Uo(e) {
	return e || Ho;
}
var Wo = Bo(vre),
	Sre = Bo(yre, { enhancer: Po }),
	Cre = Bo(bre, { enhancer: Qne }),
	wre = Bo(xre, { enhancer: $ne }),
	Go = Eo(Wo);
function Ko(e) {
	return e.deep === !0 ? No : e.deep === !1 ? Po : Ere(e.defaultDecorator);
}
function Tre(e) {
	return e ? (e.defaultDecorator ?? Vo(e)) : void 0;
}
function Ere(e) {
	return e ? (e.options_?.enhancer ?? No) : No;
}
function qo(e, t, n) {
	if (ro(t)) {
		Do(e, t, Wo);
		return;
	}
	return nc(e)
		? e
		: ao(e)
			? Jo.object(e, t, n)
			: Array.isArray(e)
				? Jo.array(e, t)
				: uo(e)
					? Jo.map(e, t)
					: fo(e)
						? Jo.set(e, t)
						: typeof e == `object` && e
							? e
							: Jo.box(e, t);
}
qa(qo, Go);
var Jo = qa(qo, {
		box: function (e, t) {
			var n = Uo(t);
			return new is(e, Ko(n), n.name, !0, n.equals);
		},
		array: function (e, t) {
			var n = Uo(t);
			return (Cs.useProxies === !1 || n.proxy === !1 ? wie : mie)(
				e,
				Ko(n),
				n.name,
			);
		},
		map: function (e, t) {
			var n = Uo(t);
			return new kc(e, Ko(n), n.name);
		},
		set: function (e, t) {
			var n = Uo(t);
			return new Nc(e, Ko(n), n.name);
		},
		object: function (e, t, n) {
			return Xc(function () {
				return Ys(
					Cs.useProxies === !1 || n?.proxy === !1 ? Rc({}, n) : die({}, n),
					e,
					t,
				);
			});
		},
		ref: Eo(Sre),
		shallow: Eo(Cre),
		deep: Go,
		struct: Eo(wre),
	}),
	Yo = `computed`,
	Dre = `computed.struct`,
	Xo = zo(Yo),
	Ore = zo(Dre, { equals: Mo.structural }),
	Zo = function (e, t) {
		if (ro(t)) return Do(e, t, Xo);
		if (ao(e)) return Eo(zo(Yo, e));
		var n = ao(t) ? t : {};
		return (n.get = e), (n.name ||= e.name || ``), new as(n);
	};
Object.assign(Zo, Xo), (Zo.struct = Eo(Ore));
var Qo = 0,
	kre = 1,
	Are = Ja(function () {}, `name`)?.configurable ?? !1,
	$o = { value: `action`, configurable: !0, writable: !1, enumerable: !1 };
function es(e, t, n, r) {
	n === void 0 && (n = !1);
	function i() {
		return ts(e, n, t, r || this, arguments);
	}
	return (i.isMobxAction = !0), Are && (($o.value = e), Ya(i, `name`, $o)), i;
}
function ts(e, t, n, r, i) {
	var a = jre(e, t, r, i);
	try {
		return n.apply(r, i);
	} catch (e) {
		throw ((a.error_ = e), e);
	} finally {
		Mre(a);
	}
}
function jre(e, t, n, r) {
	var i = !1,
		a = 0,
		o = Cs.trackingDerivation,
		s = !t || !o;
	Es();
	var c = Cs.allowStateChanges;
	s && (hs(), (c = ns(!0)));
	var l = _s(!0),
		u = {
			runAsAction_: s,
			prevDerivation_: o,
			prevAllowStateChanges_: c,
			prevAllowStateReads_: l,
			notifySpy_: i,
			startTime_: a,
			actionId_: kre++,
			parentActionId_: Qo,
		};
	return (Qo = u.actionId_), u;
}
function Mre(e) {
	Qo !== e.actionId_ && Ga(30),
		(Qo = e.parentActionId_),
		e.error_ !== void 0 && (Cs.suppressReactionErrors = !0),
		rs(e.prevAllowStateChanges_),
		vs(e.prevAllowStateReads_),
		Ds(),
		e.runAsAction_ && gs(e.prevDerivation_),
		(Cs.suppressReactionErrors = !1);
}
function ns(e) {
	var t = Cs.allowStateChanges;
	return (Cs.allowStateChanges = e), t;
}
function rs(e) {
	Cs.allowStateChanges = e;
}
var Nre = Symbol.toPrimitive,
	is = (function (e) {
		bo(t, e);
		function t(t, n, r, i, a) {
			var o;
			return (
				r === void 0 && (r = `ObservableValue`),
				i === void 0 && (i = !0),
				a === void 0 && (a = Mo.default),
				(o = e.call(this, r) || this),
				(o.enhancer = void 0),
				(o.name_ = void 0),
				(o.equals = void 0),
				(o.hasUnreportedChange_ = !1),
				(o.interceptors_ = void 0),
				(o.changeListeners_ = void 0),
				(o.value_ = void 0),
				(o.dehancer = void 0),
				(o.enhancer = n),
				(o.name_ = r),
				(o.equals = a),
				(o.value_ = n(t, void 0, r)),
				o
			);
		}
		var n = t.prototype;
		return (
			(n.dehanceValue = function (e) {
				return this.dehancer === void 0 ? e : this.dehancer(e);
			}),
			(n.set = function (e) {
				this.value_,
					(e = this.prepareNewValue_(e)),
					e !== Cs.UNCHANGED && this.setNewValue_(e);
			}),
			(n.prepareNewValue_ = function (e) {
				if (sc(this)) {
					var t = lc(this, { object: this, type: _c, newValue: e });
					if (!t) return Cs.UNCHANGED;
					e = t.newValue;
				}
				return (
					(e = this.enhancer(e, this.value_, this.name_)),
					this.equals(this.value_, e) ? Cs.UNCHANGED : e
				);
			}),
			(n.setNewValue_ = function (e) {
				var t = this.value_;
				(this.value_ = e),
					this.reportChanged(),
					uc(this) &&
						fc(this, { type: _c, object: this, newValue: e, oldValue: t });
			}),
			(n.get = function () {
				return this.reportObserved(), this.dehanceValue(this.value_);
			}),
			(n.intercept_ = function (e) {
				return cc(this, e);
			}),
			(n.observe_ = function (e, t) {
				return (
					t &&
						e({
							observableKind: `value`,
							debugObjectName: this.name_,
							object: this,
							type: _c,
							newValue: this.value_,
							oldValue: void 0,
						}),
					dc(this, e)
				);
			}),
			(n.raw = function () {
				return this.value_;
			}),
			(n.toJSON = function () {
				return this.get();
			}),
			(n.toString = function () {
				return this.name_ + `[` + this.value_ + `]`;
			}),
			(n.valueOf = function () {
				return ho(this.get());
			}),
			(n[Nre] = function () {
				return this.valueOf();
			}),
			t
		);
	})(ko),
	Pre = lo(`ObservableValue`, is),
	Fre = Symbol.toPrimitive,
	as = (function () {
		function e(e) {
			(this.dependenciesState_ = ss.NOT_TRACKING_),
				(this.observing_ = []),
				(this.newObserving_ = null),
				(this.isBeingObserved_ = !1),
				(this.isPendingUnobservation_ = !1),
				(this.observers_ = new Set()),
				(this.diffValue_ = 0),
				(this.runId_ = 0),
				(this.lastAccessedBy_ = 0),
				(this.lowestObserverState_ = ss.UP_TO_DATE_),
				(this.unboundDepsCount_ = 0),
				(this.value_ = new ls(null)),
				(this.name_ = void 0),
				(this.triggeredBy_ = void 0),
				(this.isComputing_ = !1),
				(this.isRunningSetter_ = !1),
				(this.derivation = void 0),
				(this.setter_ = void 0),
				(this.isTracing_ = cs.NONE),
				(this.scope_ = void 0),
				(this.equals_ = void 0),
				(this.requiresReaction_ = void 0),
				(this.keepAlive_ = void 0),
				(this.onBOL = void 0),
				(this.onBUOL = void 0),
				e.get || Ga(31),
				(this.derivation = e.get),
				(this.name_ = e.name || `ComputedValue`),
				e.set && (this.setter_ = es(`ComputedValue-setter`, e.set)),
				(this.equals_ =
					e.equals ||
					(e.compareStructural || e.struct ? Mo.structural : Mo.default)),
				(this.scope_ = e.context),
				(this.requiresReaction_ = e.requiresReaction),
				(this.keepAlive_ = !!e.keepAlive);
		}
		var t = e.prototype;
		return (
			(t.onBecomeStale_ = function () {
				Bre(this);
			}),
			(t.onBO = function () {
				this.onBOL &&
					this.onBOL.forEach(function (e) {
						return e();
					});
			}),
			(t.onBUO = function () {
				this.onBUOL &&
					this.onBUOL.forEach(function (e) {
						return e();
					});
			}),
			(t.get = function () {
				if (
					(this.isComputing_ && Ga(32, this.name_, this.derivation),
					Cs.inBatch === 0 && this.observers_.size === 0 && !this.keepAlive_)
				)
					ds(this) &&
						(this.warnAboutUntrackedRead_(),
						Es(),
						(this.value_ = this.computeValue_(!1)),
						Ds());
				else if ((Os(this), ds(this))) {
					var e = Cs.trackingContext;
					this.keepAlive_ && !e && (Cs.trackingContext = this),
						this.trackAndCompute() && zre(this),
						(Cs.trackingContext = e);
				}
				var t = this.value_;
				if (us(t)) throw t.cause;
				return t;
			}),
			(t.set = function (e) {
				if (this.setter_) {
					this.isRunningSetter_ && Ga(33, this.name_),
						(this.isRunningSetter_ = !0);
					try {
						this.setter_.call(this.scope_, e);
					} finally {
						this.isRunningSetter_ = !1;
					}
				} else Ga(34, this.name_);
			}),
			(t.trackAndCompute = function () {
				var e = this.value_,
					t = this.dependenciesState_ === ss.NOT_TRACKING_,
					n = this.computeValue_(!0),
					r = t || us(e) || us(n) || !this.equals_(e, n);
				return r && (this.value_ = n), r;
			}),
			(t.computeValue_ = function (e) {
				this.isComputing_ = !0;
				var t = ns(!1),
					n;
				if (e) n = fs(this, this.derivation, this.scope_);
				else if (Cs.disableErrorBoundaries === !0)
					n = this.derivation.call(this.scope_);
				else
					try {
						n = this.derivation.call(this.scope_);
					} catch (e) {
						n = new ls(e);
					}
				return rs(t), (this.isComputing_ = !1), n;
			}),
			(t.suspend_ = function () {
				this.keepAlive_ || (ps(this), (this.value_ = void 0));
			}),
			(t.observe_ = function (e, t) {
				var n = this,
					r = !0,
					i = void 0;
				return Yre(function () {
					var a = n.get();
					if (!r || t) {
						var o = hs();
						e({
							observableKind: `computed`,
							debugObjectName: n.name_,
							type: _c,
							object: n,
							newValue: a,
							oldValue: i,
						}),
							gs(o);
					}
					(r = !1), (i = a);
				});
			}),
			(t.warnAboutUntrackedRead_ = function () {}),
			(t.toString = function () {
				return this.name_ + `[` + this.derivation.toString() + `]`;
			}),
			(t.valueOf = function () {
				return ho(this.get());
			}),
			(t[Fre] = function () {
				return this.valueOf();
			}),
			e
		);
	})(),
	os = lo(`ComputedValue`, as),
	ss;
(function (e) {
	(e[(e.NOT_TRACKING_ = -1)] = `NOT_TRACKING_`),
		(e[(e.UP_TO_DATE_ = 0)] = `UP_TO_DATE_`),
		(e[(e.POSSIBLY_STALE_ = 1)] = `POSSIBLY_STALE_`),
		(e[(e.STALE_ = 2)] = `STALE_`);
})((ss ||= {}));
var cs;
(function (e) {
	(e[(e.NONE = 0)] = `NONE`),
		(e[(e.LOG = 1)] = `LOG`),
		(e[(e.BREAK = 2)] = `BREAK`);
})((cs ||= {}));
var ls = function (e) {
	(this.cause = void 0), (this.cause = e);
};
function us(e) {
	return e instanceof ls;
}
function ds(e) {
	switch (e.dependenciesState_) {
		case ss.UP_TO_DATE_:
			return !1;
		case ss.NOT_TRACKING_:
		case ss.STALE_:
			return !0;
		case ss.POSSIBLY_STALE_:
			for (
				var t = _s(!0), n = hs(), r = e.observing_, i = r.length, a = 0;
				a < i;
				a++
			) {
				var o = r[a];
				if (os(o)) {
					if (Cs.disableErrorBoundaries) o.get();
					else
						try {
							o.get();
						} catch {
							return gs(n), vs(t), !0;
						}
					if (e.dependenciesState_ === ss.STALE_) return gs(n), vs(t), !0;
				}
			}
			return ys(e), gs(n), vs(t), !1;
	}
}
function fs(e, t, n) {
	var r = _s(!0);
	ys(e),
		(e.newObserving_ = Array(e.observing_.length + 100)),
		(e.unboundDepsCount_ = 0),
		(e.runId_ = ++Cs.runId);
	var i = Cs.trackingDerivation;
	(Cs.trackingDerivation = e), Cs.inBatch++;
	var a;
	if (Cs.disableErrorBoundaries === !0) a = t.call(n);
	else
		try {
			a = t.call(n);
		} catch (e) {
			a = new ls(e);
		}
	return Cs.inBatch--, (Cs.trackingDerivation = i), Ire(e), vs(r), a;
}
function Ire(e) {
	for (
		var t = e.observing_,
			n = (e.observing_ = e.newObserving_),
			r = ss.UP_TO_DATE_,
			i = 0,
			a = e.unboundDepsCount_,
			o = 0;
		o < a;
		o++
	) {
		var s = n[o];
		s.diffValue_ === 0 && ((s.diffValue_ = 1), i !== o && (n[i] = s), i++),
			s.dependenciesState_ > r && (r = s.dependenciesState_);
	}
	for (n.length = i, e.newObserving_ = null, a = t.length; a--; ) {
		var c = t[a];
		c.diffValue_ === 0 && ws(c, e), (c.diffValue_ = 0);
	}
	for (; i--; ) {
		var l = n[i];
		l.diffValue_ === 1 && ((l.diffValue_ = 0), Rre(l, e));
	}
	r !== ss.UP_TO_DATE_ && ((e.dependenciesState_ = r), e.onBecomeStale_());
}
function ps(e) {
	var t = e.observing_;
	e.observing_ = [];
	for (var n = t.length; n--; ) ws(t[n], e);
	e.dependenciesState_ = ss.NOT_TRACKING_;
}
function ms(e) {
	var t = hs();
	try {
		return e();
	} finally {
		gs(t);
	}
}
function hs() {
	var e = Cs.trackingDerivation;
	return (Cs.trackingDerivation = null), e;
}
function gs(e) {
	Cs.trackingDerivation = e;
}
function _s(e) {
	var t = Cs.allowStateReads;
	return (Cs.allowStateReads = e), t;
}
function vs(e) {
	Cs.allowStateReads = e;
}
function ys(e) {
	if (e.dependenciesState_ !== ss.UP_TO_DATE_) {
		e.dependenciesState_ = ss.UP_TO_DATE_;
		for (var t = e.observing_, n = t.length; n--; )
			t[n].lowestObserverState_ = ss.UP_TO_DATE_;
	}
}
var bs = function () {
		(this.version = 6),
			(this.UNCHANGED = {}),
			(this.trackingDerivation = null),
			(this.trackingContext = null),
			(this.runId = 0),
			(this.mobxGuid = 0),
			(this.inBatch = 0),
			(this.batchId = -(2 ** 53 - 1)),
			(this.pendingUnobservations = []),
			(this.pendingReactions = []),
			(this.isRunningReactions = !1),
			(this.allowStateChanges = !1),
			(this.allowStateReads = !0),
			(this.enforceActions = !0),
			(this.spyListeners = []),
			(this.globalReactionErrorHandlers = []),
			(this.computedRequiresReaction = !1),
			(this.reactionRequiresObservable = !1),
			(this.observableRequiresReaction = !1),
			(this.disableErrorBoundaries = !1),
			(this.suppressReactionErrors = !1),
			(this.useProxies = !0),
			(this.verifyProxies = !1),
			(this.safeDescriptors = !0),
			(this.stateVersion = -(2 ** 53 - 1));
	},
	xs = !0,
	Ss = !1,
	Cs = (function () {
		var e = Ka();
		return (
			e.__mobxInstanceCount > 0 && !e.__mobxGlobals && (xs = !1),
			e.__mobxGlobals &&
				e.__mobxGlobals.version !== new bs().version &&
				(xs = !1),
			xs
				? e.__mobxGlobals
					? ((e.__mobxInstanceCount += 1),
						e.__mobxGlobals.UNCHANGED || (e.__mobxGlobals.UNCHANGED = {}),
						e.__mobxGlobals)
					: ((e.__mobxInstanceCount = 1), (e.__mobxGlobals = new bs()))
				: (setTimeout(function () {
						Ss || Ga(35);
					}, 1),
					new bs())
		);
	})();
function Lre() {
	if (
		((Cs.pendingReactions.length || Cs.inBatch || Cs.isRunningReactions) &&
			Ga(36),
		(Ss = !0),
		xs)
	) {
		var e = Ka();
		--e.__mobxInstanceCount === 0 && (e.__mobxGlobals = void 0),
			(Cs = new bs());
	}
}
function Rre(e, t) {
	e.observers_.add(t),
		e.lowestObserverState_ > t.dependenciesState_ &&
			(e.lowestObserverState_ = t.dependenciesState_);
}
function ws(e, t) {
	e.observers_.delete(t), e.observers_.size === 0 && Ts(e);
}
function Ts(e) {
	e.isPendingUnobservation_ === !1 &&
		((e.isPendingUnobservation_ = !0), Cs.pendingUnobservations.push(e));
}
function Es() {
	Cs.inBatch === 0 &&
		(Cs.batchId = Cs.batchId < 2 ** 53 - 1 ? Cs.batchId + 1 : -(2 ** 53 - 1)),
		Cs.inBatch++;
}
function Ds() {
	if (--Cs.inBatch === 0) {
		Ms();
		for (var e = Cs.pendingUnobservations, t = 0; t < e.length; t++) {
			var n = e[t];
			(n.isPendingUnobservation_ = !1),
				n.observers_.size === 0 &&
					(n.isBeingObserved_ && ((n.isBeingObserved_ = !1), n.onBUO()),
					n instanceof as && n.suspend_());
		}
		Cs.pendingUnobservations = [];
	}
}
function Os(e) {
	var t = Cs.trackingDerivation;
	return t === null
		? (e.observers_.size === 0 && Cs.inBatch > 0 && Ts(e), !1)
		: (t.runId_ !== e.lastAccessedBy_ &&
				((e.lastAccessedBy_ = t.runId_),
				(t.newObserving_[t.unboundDepsCount_++] = e),
				!e.isBeingObserved_ &&
					Cs.trackingContext &&
					((e.isBeingObserved_ = !0), e.onBO())),
			e.isBeingObserved_);
}
function ks(e) {
	e.lowestObserverState_ !== ss.STALE_ &&
		((e.lowestObserverState_ = ss.STALE_),
		e.observers_.forEach(function (e) {
			e.dependenciesState_ === ss.UP_TO_DATE_ && e.onBecomeStale_(),
				(e.dependenciesState_ = ss.STALE_);
		}));
}
function zre(e) {
	e.lowestObserverState_ !== ss.STALE_ &&
		((e.lowestObserverState_ = ss.STALE_),
		e.observers_.forEach(function (t) {
			t.dependenciesState_ === ss.POSSIBLY_STALE_
				? (t.dependenciesState_ = ss.STALE_)
				: t.dependenciesState_ === ss.UP_TO_DATE_ &&
					(e.lowestObserverState_ = ss.UP_TO_DATE_);
		}));
}
function Bre(e) {
	e.lowestObserverState_ === ss.UP_TO_DATE_ &&
		((e.lowestObserverState_ = ss.POSSIBLY_STALE_),
		e.observers_.forEach(function (e) {
			e.dependenciesState_ === ss.UP_TO_DATE_ &&
				((e.dependenciesState_ = ss.POSSIBLY_STALE_), e.onBecomeStale_());
		}));
}
var As = (function () {
		function e(e, t, n, r) {
			e === void 0 && (e = `Reaction`),
				(this.name_ = void 0),
				(this.onInvalidate_ = void 0),
				(this.errorHandler_ = void 0),
				(this.requiresObservable_ = void 0),
				(this.observing_ = []),
				(this.newObserving_ = []),
				(this.dependenciesState_ = ss.NOT_TRACKING_),
				(this.diffValue_ = 0),
				(this.runId_ = 0),
				(this.unboundDepsCount_ = 0),
				(this.isDisposed_ = !1),
				(this.isScheduled_ = !1),
				(this.isTrackPending_ = !1),
				(this.isRunning_ = !1),
				(this.isTracing_ = cs.NONE),
				(this.name_ = e),
				(this.onInvalidate_ = t),
				(this.errorHandler_ = n),
				(this.requiresObservable_ = r);
		}
		var t = e.prototype;
		return (
			(t.onBecomeStale_ = function () {
				this.schedule_();
			}),
			(t.schedule_ = function () {
				this.isScheduled_ ||
					((this.isScheduled_ = !0), Cs.pendingReactions.push(this), Ms());
			}),
			(t.isScheduled = function () {
				return this.isScheduled_;
			}),
			(t.runReaction_ = function () {
				if (!this.isDisposed_) {
					Es(), (this.isScheduled_ = !1);
					var e = Cs.trackingContext;
					if (((Cs.trackingContext = this), ds(this))) {
						this.isTrackPending_ = !0;
						try {
							this.onInvalidate_();
						} catch (e) {
							this.reportExceptionInDerivation_(e);
						}
					}
					(Cs.trackingContext = e), Ds();
				}
			}),
			(t.track = function (e) {
				if (!this.isDisposed_) {
					Es(), (this.isRunning_ = !0);
					var t = Cs.trackingContext;
					Cs.trackingContext = this;
					var n = fs(this, e, void 0);
					(Cs.trackingContext = t),
						(this.isRunning_ = !1),
						(this.isTrackPending_ = !1),
						this.isDisposed_ && ps(this),
						us(n) && this.reportExceptionInDerivation_(n.cause),
						Ds();
				}
			}),
			(t.reportExceptionInDerivation_ = function (e) {
				var t = this;
				if (this.errorHandler_) {
					this.errorHandler_(e, this);
					return;
				}
				if (Cs.disableErrorBoundaries) throw e;
				var n = `[mobx] uncaught error in '` + this + `'`;
				Cs.suppressReactionErrors || console.error(n, e),
					Cs.globalReactionErrorHandlers.forEach(function (n) {
						return n(e, t);
					});
			}),
			(t.dispose = function () {
				this.isDisposed_ ||
					((this.isDisposed_ = !0), this.isRunning_ || (Es(), ps(this), Ds()));
			}),
			(t.getDisposer_ = function (e) {
				var t = this,
					n = function n() {
						t.dispose(),
							e == null ||
								e.removeEventListener == null ||
								e.removeEventListener(`abort`, n);
					};
				return (
					e == null ||
						e.addEventListener == null ||
						e.addEventListener(`abort`, n),
					(n[Oo] = this),
					n
				);
			}),
			(t.toString = function () {
				return `Reaction[` + this.name_ + `]`;
			}),
			(t.trace = function (e) {
				e === void 0 && (e = !1);
			}),
			e
		);
	})(),
	Vre = 100,
	js = function (e) {
		return e();
	};
function Ms() {
	Cs.inBatch > 0 || Cs.isRunningReactions || js(Hre);
}
function Hre() {
	Cs.isRunningReactions = !0;
	for (var e = Cs.pendingReactions, t = 0; e.length > 0; ) {
		++t === Vre &&
			(console.error(`[mobx] cycle in reaction: ` + e[0]), e.splice(0));
		for (var n = e.splice(0), r = 0, i = n.length; r < i; r++)
			n[r].runReaction_();
	}
	Cs.isRunningReactions = !1;
}
var Ns = lo(`Reaction`, As);
function Ure(e) {
	var t = js;
	js = function (n) {
		return e(function () {
			return t(n);
		});
	};
}
function Ps() {
	return !1;
}
function Wre(e) {
	return (
		console.warn(`[mobx.spy] Is a no-op in production builds`), function () {}
	);
}
var Fs = `action`,
	Gre = `action.bound`,
	Is = `autoAction`,
	Kre = `autoAction.bound`,
	Ls = `<unnamed action>`,
	Rs = Fo(Fs),
	qre = Fo(Gre, { bound: !0 }),
	zs = Fo(Is, { autoAction: !0 }),
	Jre = Fo(Kre, { autoAction: !0, bound: !0 });
function Bs(e) {
	return function (t, n) {
		if (no(t)) return es(t.name || Ls, t, e);
		if (no(n)) return es(t, n, e);
		if (ro(n)) return Do(t, n, e ? zs : Rs);
		if (ro(t)) return Eo(Fo(e ? Is : Fs, { name: t, autoAction: e }));
	};
}
var Vs = Bs(!1);
Object.assign(Vs, Rs);
var Hs = Bs(!0);
Object.assign(Hs, zs), (Vs.bound = Eo(qre)), (Hs.bound = Eo(Jre));
function Us(e) {
	return ts(e.name || Ls, !1, e, this, void 0);
}
function Ws(e) {
	return no(e) && e.isMobxAction === !0;
}
function Yre(e, t) {
	var n, r;
	t === void 0 && (t = Qa);
	var i = t?.name ?? `Autorun`,
		a = !t.scheduler && !t.delay,
		o;
	if (a)
		o = new As(
			i,
			function () {
				this.track(l);
			},
			t.onError,
			t.requiresObservable,
		);
	else {
		var s = Zre(t),
			c = !1;
		o = new As(
			i,
			function () {
				c ||
					((c = !0),
					s(function () {
						(c = !1), o.isDisposed_ || o.track(l);
					}));
			},
			t.onError,
			t.requiresObservable,
		);
	}
	function l() {
		e(o);
	}
	return (
		((n = t) != null && (r = n.signal) != null && r.aborted) || o.schedule_(),
		o.getDisposer_(t?.signal)
	);
}
var Xre = function (e) {
	return e();
};
function Zre(e) {
	return e.scheduler
		? e.scheduler
		: e.delay
			? function (t) {
					return setTimeout(t, e.delay);
				}
			: Xre;
}
var Qre = `onBO`,
	$re = `onBUO`;
function eie(e, t, n) {
	return Ks(Qre, e, t, n);
}
function Gs(e, t, n) {
	return Ks($re, e, t, n);
}
function Ks(e, t, n, r) {
	var i = typeof r == `function` ? qc(t, n) : qc(t),
		a = no(r) ? r : n,
		o = e + `L`;
	return (
		i[o] ? i[o].add(a) : (i[o] = new Set([a])),
		function () {
			var e = i[o];
			e && (e.delete(a), e.size === 0 && delete i[o]);
		}
	);
}
var tie = `never`,
	qs = `always`,
	nie = `observed`;
function Js(e) {
	e.isolateGlobalState === !0 && Lre();
	var t = e.useProxies,
		n = e.enforceActions;
	if (
		(t !== void 0 &&
			(Cs.useProxies = t === qs ? !0 : t === tie ? !1 : typeof Proxy < `u`),
		t === `ifavailable` && (Cs.verifyProxies = !0),
		n !== void 0)
	) {
		var r = n === qs ? qs : n === nie;
		(Cs.enforceActions = r), (Cs.allowStateChanges = !(r === !0 || r === qs));
	}
	[
		`computedRequiresReaction`,
		`reactionRequiresObservable`,
		`observableRequiresReaction`,
		`disableErrorBoundaries`,
		`safeDescriptors`,
	].forEach(function (t) {
		t in e && (Cs[t] = !!e[t]);
	}),
		(Cs.allowStateReads = !Cs.observableRequiresReaction),
		e.reactionScheduler && Ure(e.reactionScheduler);
}
function Ys(e, t, n, r) {
	var i = Une(t);
	return (
		Xc(function () {
			var t = Rc(e, r)[Oo];
			mo(i).forEach(function (e) {
				t.extend_(e, i[e], n && e in n ? n[e] : !0);
			});
		}),
		e
	);
}
function rie(e, t) {
	return Xs(qc(e, t));
}
function Xs(e) {
	var t = { name: e.name_ };
	return (
		e.observing_ &&
			e.observing_.length > 0 &&
			(t.dependencies = iie(e.observing_).map(Xs)),
		t
	);
}
function iie(e) {
	return Array.from(new Set(e));
}
var aie = 0;
function Zs() {
	this.message = `FLOW_CANCELLED`;
}
Zs.prototype = Object.create(Error.prototype);
var Qs = Lo(`flow`),
	oie = Lo(`flow.bound`, { bound: !0 }),
	$s = Object.assign(function (e, t) {
		if (ro(t)) return Do(e, t, Qs);
		var n = e,
			r = n.name || `<unnamed flow>`,
			i = function () {
				var e = this,
					t = arguments,
					i = ++aie,
					a = Vs(r + ` - runid: ` + i + ` - init`, n).apply(e, t),
					o,
					s = void 0,
					c = new Promise(function (e, t) {
						var n = 0;
						o = t;
						function c(e) {
							s = void 0;
							var o;
							try {
								o = Vs(r + ` - runid: ` + i + ` - yield ` + n++, a.next).call(
									a,
									e,
								);
							} catch (e) {
								return t(e);
							}
							u(o);
						}
						function l(e) {
							s = void 0;
							var o;
							try {
								o = Vs(r + ` - runid: ` + i + ` - yield ` + n++, a.throw).call(
									a,
									e,
								);
							} catch (e) {
								return t(e);
							}
							u(o);
						}
						function u(n) {
							if (no(n?.then)) {
								n.then(u, t);
								return;
							}
							return n.done
								? e(n.value)
								: ((s = Promise.resolve(n.value)), s.then(c, l));
						}
						c(void 0);
					});
				return (
					(c.cancel = Vs(r + ` - runid: ` + i + ` - cancel`, function () {
						try {
							s && ec(s);
							var e = a.return(void 0),
								t = Promise.resolve(e.value);
							t.then(to, to), ec(t), o(new Zs());
						} catch (e) {
							o(e);
						}
					})),
					c
				);
			};
		return (i.isMobXFlow = !0), i;
	}, Qs);
$s.bound = Eo(oie);
function ec(e) {
	no(e.cancel) && e.cancel();
}
function tc(e) {
	return e?.isMobXFlow === !0;
}
function sie(e, t) {
	return e
		? t === void 0
			? Bc(e) || !!e[Oo] || Ao(e) || Ns(e) || os(e)
			: Bc(e)
				? e[Oo].values_.has(t)
				: !1
		: !1;
}
function nc(e) {
	return sie(e);
}
function cie(e) {
	if (Bc(e)) return e[Oo].ownKeys_();
	Ga(38);
}
function rc(e, t, n) {
	return e.set(t, n), n;
}
function ic(e, t) {
	if (typeof e != `object` || !e || e instanceof Date || !nc(e)) return e;
	if (Pre(e) || os(e)) return ic(e.get(), t);
	if (t.has(e)) return t.get(e);
	if (wc(e)) {
		var n = rc(t, e, Array(e.length));
		return (
			e.forEach(function (e, r) {
				n[r] = ic(e, t);
			}),
			n
		);
	}
	if (Pc(e)) {
		var r = rc(t, e, new Set());
		return (
			e.forEach(function (e) {
				r.add(ic(e, t));
			}),
			r
		);
	}
	if (Ac(e)) {
		var i = rc(t, e, new Map());
		return (
			e.forEach(function (e, n) {
				i.set(n, ic(e, t));
			}),
			i
		);
	} else {
		var a = rc(t, e, {});
		return (
			cie(e).forEach(function (n) {
				Xa.propertyIsEnumerable.call(e, n) && (a[n] = ic(e[n], t));
			}),
			a
		);
	}
}
function lie(e, t) {
	return ic(e, new Map());
}
function ac(e, t) {
	t === void 0 && (t = void 0), Es();
	try {
		return e.apply(t);
	} finally {
		Ds();
	}
}
function oc(e) {
	return e[Oo];
}
var uie = {
	has: function (e, t) {
		return oc(e).has_(t);
	},
	get: function (e, t) {
		return oc(e).get_(t);
	},
	set: function (e, t, n) {
		return ro(t) ? (oc(e).set_(t, n, !0) ?? !0) : !1;
	},
	deleteProperty: function (e, t) {
		return ro(t) ? (oc(e).delete_(t, !0) ?? !0) : !1;
	},
	defineProperty: function (e, t, n) {
		return oc(e).defineProperty_(t, n) ?? !0;
	},
	ownKeys: function (e) {
		return oc(e).ownKeys_();
	},
	preventExtensions: function (e) {
		Ga(13);
	},
};
function die(e, t) {
	var n;
	return (
		$a(), (e = Rc(e, t)), (n = e[Oo]).proxy_ ?? (n.proxy_ = new Proxy(e, uie))
	);
}
function sc(e) {
	return e.interceptors_ !== void 0 && e.interceptors_.length > 0;
}
function cc(e, t) {
	var n = (e.interceptors_ ||= []);
	return (
		n.push(t),
		eo(function () {
			var e = n.indexOf(t);
			e !== -1 && n.splice(e, 1);
		})
	);
}
function lc(e, t) {
	var n = hs();
	try {
		for (
			var r = [].concat(e.interceptors_ || []), i = 0, a = r.length;
			i < a && ((t = r[i](t)), t && !t.type && Ga(14), t);
			i++
		);
		return t;
	} finally {
		gs(n);
	}
}
function uc(e) {
	return e.changeListeners_ !== void 0 && e.changeListeners_.length > 0;
}
function dc(e, t) {
	var n = (e.changeListeners_ ||= []);
	return (
		n.push(t),
		eo(function () {
			var e = n.indexOf(t);
			e !== -1 && n.splice(e, 1);
		})
	);
}
function fc(e, t) {
	var n = hs(),
		r = e.changeListeners_;
	if (r) {
		r = r.slice();
		for (var i = 0, a = r.length; i < a; i++) r[i](t);
		gs(n);
	}
}
function pc(e, t, n) {
	return (
		Xc(function () {
			var r = Rc(e, n)[Oo];
			(t ??= qne(e)),
				mo(t).forEach(function (e) {
					return r.make_(e, t[e]);
				});
		}),
		e
	);
}
var mc = Symbol(`mobx-keys`);
function hc(e, t, n) {
	return ao(e)
		? Ys(e, e, t, n)
		: (Xc(function () {
				var r = Rc(e, n)[Oo];
				if (!e[mc]) {
					var i = Object.getPrototypeOf(e),
						a = new Set([].concat(mo(e), mo(i)));
					a.delete(`constructor`), a.delete(Oo), so(i, mc, a);
				}
				e[mc].forEach(function (e) {
					return r.make_(e, t && e in t ? t[e] : !0);
				});
			}),
			e);
}
var gc = `splice`,
	_c = `update`,
	fie = 1e4,
	pie = {
		get: function (e, t) {
			var n = e[Oo];
			return t === Oo
				? n
				: t === `length`
					? n.getArrayLength_()
					: typeof t == `string` && !isNaN(t)
						? n.get_(parseInt(t))
						: go(yc, t)
							? yc[t]
							: e[t];
		},
		set: function (e, t, n) {
			var r = e[Oo];
			return (
				t === `length` && r.setArrayLength_(n),
				typeof t == `symbol` || isNaN(t) ? (e[t] = n) : r.set_(parseInt(t), n),
				!0
			);
		},
		preventExtensions: function () {
			Ga(15);
		},
	},
	vc = (function () {
		function e(e, t, n, r) {
			e === void 0 && (e = `ObservableArray`),
				(this.owned_ = void 0),
				(this.legacyMode_ = void 0),
				(this.atom_ = void 0),
				(this.values_ = []),
				(this.interceptors_ = void 0),
				(this.changeListeners_ = void 0),
				(this.enhancer_ = void 0),
				(this.dehancer = void 0),
				(this.proxy_ = void 0),
				(this.lastKnownLength_ = 0),
				(this.owned_ = n),
				(this.legacyMode_ = r),
				(this.atom_ = new ko(e)),
				(this.enhancer_ = function (e, n) {
					return t(e, n, `ObservableArray[..]`);
				});
		}
		var t = e.prototype;
		return (
			(t.dehanceValue_ = function (e) {
				return this.dehancer === void 0 ? e : this.dehancer(e);
			}),
			(t.dehanceValues_ = function (e) {
				return this.dehancer !== void 0 && e.length > 0
					? e.map(this.dehancer)
					: e;
			}),
			(t.intercept_ = function (e) {
				return cc(this, e);
			}),
			(t.observe_ = function (e, t) {
				return (
					t === void 0 && (t = !1),
					t &&
						e({
							observableKind: `array`,
							object: this.proxy_,
							debugObjectName: this.atom_.name_,
							type: `splice`,
							index: 0,
							added: this.values_.slice(),
							addedCount: this.values_.length,
							removed: [],
							removedCount: 0,
						}),
					dc(this, e)
				);
			}),
			(t.getArrayLength_ = function () {
				return this.atom_.reportObserved(), this.values_.length;
			}),
			(t.setArrayLength_ = function (e) {
				(typeof e != `number` || isNaN(e) || e < 0) && Ga(`Out of range: ` + e);
				var t = this.values_.length;
				if (e !== t)
					if (e > t) {
						for (var n = Array(e - t), r = 0; r < e - t; r++) n[r] = void 0;
						this.spliceWithArray_(t, 0, n);
					} else this.spliceWithArray_(e, t - e);
			}),
			(t.updateArrayLength_ = function (e, t) {
				e !== this.lastKnownLength_ && Ga(16),
					(this.lastKnownLength_ += t),
					this.legacyMode_ && t > 0 && Kc(e + t + 1);
			}),
			(t.spliceWithArray_ = function (e, t, n) {
				var r = this;
				this.atom_;
				var i = this.values_.length;
				if (
					(e === void 0
						? (e = 0)
						: e > i
							? (e = i)
							: e < 0 && (e = Math.max(0, i + e)),
					(t =
						arguments.length === 1
							? i - e
							: t == null
								? 0
								: Math.max(0, Math.min(t, i - e))),
					n === void 0 && (n = Za),
					sc(this))
				) {
					var a = lc(this, {
						object: this.proxy_,
						type: gc,
						index: e,
						removedCount: t,
						added: n,
					});
					if (!a) return Za;
					(t = a.removedCount), (n = a.added);
				}
				if (
					((n =
						n.length === 0
							? n
							: n.map(function (e) {
									return r.enhancer_(e, void 0);
								})),
					this.legacyMode_)
				) {
					var o = n.length - t;
					this.updateArrayLength_(i, o);
				}
				var s = this.spliceItemsIntoValues_(e, t, n);
				return (
					(t !== 0 || n.length !== 0) && this.notifyArraySplice_(e, n, s),
					this.dehanceValues_(s)
				);
			}),
			(t.spliceItemsIntoValues_ = function (e, t, n) {
				if (n.length < fie) {
					var r;
					return (r = this.values_).splice.apply(r, [e, t].concat(n));
				} else {
					var i = this.values_.slice(e, e + t),
						a = this.values_.slice(e + t);
					this.values_.length += n.length - t;
					for (var o = 0; o < n.length; o++) this.values_[e + o] = n[o];
					for (var s = 0; s < a.length; s++)
						this.values_[e + n.length + s] = a[s];
					return i;
				}
			}),
			(t.notifyArrayChildUpdate_ = function (e, t, n) {
				var r = !this.owned_ && Ps(),
					i = uc(this),
					a =
						i || r
							? {
									observableKind: `array`,
									object: this.proxy_,
									type: _c,
									debugObjectName: this.atom_.name_,
									index: e,
									newValue: t,
									oldValue: n,
								}
							: null;
				this.atom_.reportChanged(), i && fc(this, a);
			}),
			(t.notifyArraySplice_ = function (e, t, n) {
				var r = !this.owned_ && Ps(),
					i = uc(this),
					a =
						i || r
							? {
									observableKind: `array`,
									object: this.proxy_,
									debugObjectName: this.atom_.name_,
									type: gc,
									index: e,
									removed: n,
									added: t,
									removedCount: n.length,
									addedCount: t.length,
								}
							: null;
				this.atom_.reportChanged(), i && fc(this, a);
			}),
			(t.get_ = function (e) {
				if (this.legacyMode_ && e >= this.values_.length) {
					console.warn(`[mobx] Out of bounds read: ` + e);
					return;
				}
				return this.atom_.reportObserved(), this.dehanceValue_(this.values_[e]);
			}),
			(t.set_ = function (e, t) {
				var n = this.values_;
				if (
					(this.legacyMode_ && e > n.length && Ga(17, e, n.length),
					e < n.length)
				) {
					this.atom_;
					var r = n[e];
					if (sc(this)) {
						var i = lc(this, {
							type: _c,
							object: this.proxy_,
							index: e,
							newValue: t,
						});
						if (!i) return;
						t = i.newValue;
					}
					(t = this.enhancer_(t, r)),
						t !== r && ((n[e] = t), this.notifyArrayChildUpdate_(e, t, r));
				} else {
					for (var a = Array(e + 1 - n.length), o = 0; o < a.length - 1; o++)
						a[o] = void 0;
					(a[a.length - 1] = t), this.spliceWithArray_(n.length, 0, a);
				}
			}),
			e
		);
	})();
function mie(e, t, n, r) {
	return (
		n === void 0 && (n = `ObservableArray`),
		r === void 0 && (r = !1),
		$a(),
		Xc(function () {
			var i = new vc(n, t, r, !1);
			co(i.values_, Oo, i);
			var a = new Proxy(i.values_, pie);
			return (i.proxy_ = a), e && e.length && i.spliceWithArray_(0, 0, e), a;
		})
	);
}
var yc = {
	clear: function () {
		return this.splice(0);
	},
	replace: function (e) {
		var t = this[Oo];
		return t.spliceWithArray_(0, t.values_.length, e);
	},
	toJSON: function () {
		return this.slice();
	},
	splice: function (e, t) {
		var n = [...arguments].slice(2),
			r = this[Oo];
		switch (arguments.length) {
			case 0:
				return [];
			case 1:
				return r.spliceWithArray_(e);
			case 2:
				return r.spliceWithArray_(e, t);
		}
		return r.spliceWithArray_(e, t, n);
	},
	spliceWithArray: function (e, t, n) {
		return this[Oo].spliceWithArray_(e, t, n);
	},
	push: function () {
		var e = this[Oo],
			t = [...arguments];
		return e.spliceWithArray_(e.values_.length, 0, t), e.values_.length;
	},
	pop: function () {
		return this.splice(Math.max(this[Oo].values_.length - 1, 0), 1)[0];
	},
	shift: function () {
		return this.splice(0, 1)[0];
	},
	unshift: function () {
		var e = this[Oo],
			t = [...arguments];
		return e.spliceWithArray_(0, 0, t), e.values_.length;
	},
	reverse: function () {
		return (
			Cs.trackingDerivation && Ga(37, `reverse`),
			this.replace(this.slice().reverse()),
			this
		);
	},
	sort: function () {
		Cs.trackingDerivation && Ga(37, `sort`);
		var e = this.slice();
		return e.sort.apply(e, arguments), this.replace(e), this;
	},
	remove: function (e) {
		var t = this[Oo],
			n = t.dehanceValues_(t.values_).indexOf(e);
		return n > -1 ? (this.splice(n, 1), !0) : !1;
	},
};
bc(`concat`, xc),
	bc(`flat`, xc),
	bc(`includes`, xc),
	bc(`indexOf`, xc),
	bc(`join`, xc),
	bc(`lastIndexOf`, xc),
	bc(`slice`, xc),
	bc(`toString`, xc),
	bc(`toLocaleString`, xc),
	bc(`every`, Sc),
	bc(`filter`, Sc),
	bc(`find`, Sc),
	bc(`findIndex`, Sc),
	bc(`flatMap`, Sc),
	bc(`forEach`, Sc),
	bc(`map`, Sc),
	bc(`some`, Sc),
	bc(`reduce`, Cc),
	bc(`reduceRight`, Cc);
function bc(e, t) {
	typeof Array.prototype[e] == `function` && (yc[e] = t(e));
}
function xc(e) {
	return function () {
		var t = this[Oo];
		t.atom_.reportObserved();
		var n = t.dehanceValues_(t.values_);
		return n[e].apply(n, arguments);
	};
}
function Sc(e) {
	return function (t, n) {
		var r = this,
			i = this[Oo];
		return (
			i.atom_.reportObserved(),
			i.dehanceValues_(i.values_)[e](function (e, i) {
				return t.call(n, e, i, r);
			})
		);
	};
}
function Cc(e) {
	return function () {
		var t = this,
			n = this[Oo];
		n.atom_.reportObserved();
		var r = n.dehanceValues_(n.values_),
			i = arguments[0];
		return (
			(arguments[0] = function (e, n, r) {
				return i(e, n, r, t);
			}),
			r[e].apply(r, arguments)
		);
	};
}
var hie = lo(`ObservableArrayAdministration`, vc);
function wc(e) {
	return io(e) && hie(e[Oo]);
}
var Tc,
	Ec,
	gie = {},
	Dc = `add`,
	Oc = `delete`;
(Tc = Symbol.iterator), (Ec = Symbol.toStringTag);
var kc = (function () {
		function e(e, t, n) {
			var r = this;
			t === void 0 && (t = No),
				n === void 0 && (n = `ObservableMap`),
				(this.enhancer_ = void 0),
				(this.name_ = void 0),
				(this[Oo] = gie),
				(this.data_ = void 0),
				(this.hasMap_ = void 0),
				(this.keysAtom_ = void 0),
				(this.interceptors_ = void 0),
				(this.changeListeners_ = void 0),
				(this.dehancer = void 0),
				(this.enhancer_ = t),
				(this.name_ = n),
				no(Map) || Ga(18),
				Xc(function () {
					(r.keysAtom_ = jo(`ObservableMap.keys()`)),
						(r.data_ = new Map()),
						(r.hasMap_ = new Map()),
						e && r.merge(e);
				});
		}
		var t = e.prototype;
		return (
			(t.has_ = function (e) {
				return this.data_.has(e);
			}),
			(t.has = function (e) {
				var t = this;
				if (!Cs.trackingDerivation) return this.has_(e);
				var n = this.hasMap_.get(e);
				if (!n) {
					var r = (n = new is(this.has_(e), Po, `ObservableMap.key?`, !1));
					this.hasMap_.set(e, r),
						Gs(r, function () {
							return t.hasMap_.delete(e);
						});
				}
				return n.get();
			}),
			(t.set = function (e, t) {
				var n = this.has_(e);
				if (sc(this)) {
					var r = lc(this, {
						type: n ? _c : Dc,
						object: this,
						newValue: t,
						name: e,
					});
					if (!r) return this;
					t = r.newValue;
				}
				return n ? this.updateValue_(e, t) : this.addValue_(e, t), this;
			}),
			(t.delete = function (e) {
				var t = this;
				if (
					(this.keysAtom_,
					sc(this) && !lc(this, { type: Oc, object: this, name: e }))
				)
					return !1;
				if (this.has_(e)) {
					var n = Ps(),
						r = uc(this),
						i =
							r || n
								? {
										observableKind: `map`,
										debugObjectName: this.name_,
										type: Oc,
										object: this,
										oldValue: this.data_.get(e).value_,
										name: e,
									}
								: null;
					return (
						ac(function () {
							var n;
							t.keysAtom_.reportChanged(),
								(n = t.hasMap_.get(e)) == null || n.setNewValue_(!1),
								t.data_.get(e).setNewValue_(void 0),
								t.data_.delete(e);
						}),
						r && fc(this, i),
						!0
					);
				}
				return !1;
			}),
			(t.updateValue_ = function (e, t) {
				var n = this.data_.get(e);
				if (((t = n.prepareNewValue_(t)), t !== Cs.UNCHANGED)) {
					var r = Ps(),
						i = uc(this),
						a =
							i || r
								? {
										observableKind: `map`,
										debugObjectName: this.name_,
										type: _c,
										object: this,
										oldValue: n.value_,
										name: e,
										newValue: t,
									}
								: null;
					n.setNewValue_(t), i && fc(this, a);
				}
			}),
			(t.addValue_ = function (e, t) {
				var n = this;
				this.keysAtom_,
					ac(function () {
						var r,
							i = new is(t, n.enhancer_, `ObservableMap.key`, !1);
						n.data_.set(e, i),
							(t = i.value_),
							(r = n.hasMap_.get(e)) == null || r.setNewValue_(!0),
							n.keysAtom_.reportChanged();
					});
				var r = Ps(),
					i = uc(this),
					a =
						i || r
							? {
									observableKind: `map`,
									debugObjectName: this.name_,
									type: Dc,
									object: this,
									name: e,
									newValue: t,
								}
							: null;
				i && fc(this, a);
			}),
			(t.get = function (e) {
				return this.has(e)
					? this.dehanceValue_(this.data_.get(e).get())
					: this.dehanceValue_(void 0);
			}),
			(t.dehanceValue_ = function (e) {
				return this.dehancer === void 0 ? e : this.dehancer(e);
			}),
			(t.keys = function () {
				return this.keysAtom_.reportObserved(), this.data_.keys();
			}),
			(t.values = function () {
				var e = this,
					t = this.keys();
				return tl({
					next: function () {
						var n = t.next(),
							r = n.done,
							i = n.value;
						return { done: r, value: r ? void 0 : e.get(i) };
					},
				});
			}),
			(t.entries = function () {
				var e = this,
					t = this.keys();
				return tl({
					next: function () {
						var n = t.next(),
							r = n.done,
							i = n.value;
						return { done: r, value: r ? void 0 : [i, e.get(i)] };
					},
				});
			}),
			(t[Tc] = function () {
				return this.entries();
			}),
			(t.forEach = function (e, t) {
				for (var n = wo(this), r; !(r = n()).done; ) {
					var i = r.value,
						a = i[0],
						o = i[1];
					e.call(t, o, a, this);
				}
			}),
			(t.merge = function (e) {
				var t = this;
				return (
					Ac(e) && (e = new Map(e)),
					ac(function () {
						ao(e)
							? Hne(e).forEach(function (n) {
									return t.set(n, e[n]);
								})
							: Array.isArray(e)
								? e.forEach(function (e) {
										var n = e[0],
											r = e[1];
										return t.set(n, r);
									})
								: uo(e)
									? (e.constructor !== Map && Ga(19, e),
										e.forEach(function (e, n) {
											return t.set(n, e);
										}))
									: e != null && Ga(20, e);
					}),
					this
				);
			}),
			(t.clear = function () {
				var e = this;
				ac(function () {
					ms(function () {
						for (var t = wo(e.keys()), n; !(n = t()).done; ) {
							var r = n.value;
							e.delete(r);
						}
					});
				});
			}),
			(t.replace = function (e) {
				var t = this;
				return (
					ac(function () {
						for (
							var n = _ie(e), r = new Map(), i = !1, a = wo(t.data_.keys()), o;
							!(o = a()).done;
						) {
							var s = o.value;
							if (!n.has(s))
								if (t.delete(s)) i = !0;
								else {
									var c = t.data_.get(s);
									r.set(s, c);
								}
						}
						for (var l = wo(n.entries()), u; !(u = l()).done; ) {
							var d = u.value,
								f = d[0],
								p = d[1],
								m = t.data_.has(f);
							if ((t.set(f, p), t.data_.has(f))) {
								var h = t.data_.get(f);
								r.set(f, h), m || (i = !0);
							}
						}
						if (!i)
							if (t.data_.size !== r.size) t.keysAtom_.reportChanged();
							else
								for (
									var g = t.data_.keys(),
										_ = r.keys(),
										v = g.next(),
										y = _.next();
									!v.done;
								) {
									if (v.value !== y.value) {
										t.keysAtom_.reportChanged();
										break;
									}
									(v = g.next()), (y = _.next());
								}
						t.data_ = r;
					}),
					this
				);
			}),
			(t.toString = function () {
				return `[object ObservableMap]`;
			}),
			(t.toJSON = function () {
				return Array.from(this);
			}),
			(t.observe_ = function (e, t) {
				return dc(this, e);
			}),
			(t.intercept_ = function (e) {
				return cc(this, e);
			}),
			vo(e, [
				{
					key: `size`,
					get: function () {
						return this.keysAtom_.reportObserved(), this.data_.size;
					},
				},
				{
					key: Ec,
					get: function () {
						return `Map`;
					},
				},
			]),
			e
		);
	})(),
	Ac = lo(`ObservableMap`, kc);
function _ie(e) {
	if (uo(e) || Ac(e)) return e;
	if (Array.isArray(e)) return new Map(e);
	if (ao(e)) {
		var t = new Map();
		for (var n in e) t.set(n, e[n]);
		return t;
	} else return Ga(21, e);
}
var jc,
	Mc,
	vie = {};
(jc = Symbol.iterator), (Mc = Symbol.toStringTag);
var Nc = (function () {
		function e(e, t, n) {
			var r = this;
			t === void 0 && (t = No),
				n === void 0 && (n = `ObservableSet`),
				(this.name_ = void 0),
				(this[Oo] = vie),
				(this.data_ = new Set()),
				(this.atom_ = void 0),
				(this.changeListeners_ = void 0),
				(this.interceptors_ = void 0),
				(this.dehancer = void 0),
				(this.enhancer_ = void 0),
				(this.name_ = n),
				no(Set) || Ga(22),
				(this.enhancer_ = function (e, r) {
					return t(e, r, n);
				}),
				Xc(function () {
					(r.atom_ = jo(r.name_)), e && r.replace(e);
				});
		}
		var t = e.prototype;
		return (
			(t.dehanceValue_ = function (e) {
				return this.dehancer === void 0 ? e : this.dehancer(e);
			}),
			(t.clear = function () {
				var e = this;
				ac(function () {
					ms(function () {
						for (var t = wo(e.data_.values()), n; !(n = t()).done; ) {
							var r = n.value;
							e.delete(r);
						}
					});
				});
			}),
			(t.forEach = function (e, t) {
				for (var n = wo(this), r; !(r = n()).done; ) {
					var i = r.value;
					e.call(t, i, i, this);
				}
			}),
			(t.add = function (e) {
				var t = this;
				if (
					(this.atom_,
					sc(this) && !lc(this, { type: Dc, object: this, newValue: e }))
				)
					return this;
				if (!this.has(e)) {
					ac(function () {
						t.data_.add(t.enhancer_(e, void 0)), t.atom_.reportChanged();
					});
					var n = !1,
						r = uc(this),
						i =
							r || n
								? {
										observableKind: `set`,
										debugObjectName: this.name_,
										type: Dc,
										object: this,
										newValue: e,
									}
								: null;
					r && fc(this, i);
				}
				return this;
			}),
			(t.delete = function (e) {
				var t = this;
				if (sc(this) && !lc(this, { type: Oc, object: this, oldValue: e }))
					return !1;
				if (this.has(e)) {
					var n = !1,
						r = uc(this),
						i =
							r || n
								? {
										observableKind: `set`,
										debugObjectName: this.name_,
										type: Oc,
										object: this,
										oldValue: e,
									}
								: null;
					return (
						ac(function () {
							t.atom_.reportChanged(), t.data_.delete(e);
						}),
						r && fc(this, i),
						!0
					);
				}
				return !1;
			}),
			(t.has = function (e) {
				return (
					this.atom_.reportObserved(), this.data_.has(this.dehanceValue_(e))
				);
			}),
			(t.entries = function () {
				var e = 0,
					t = Array.from(this.keys()),
					n = Array.from(this.values());
				return tl({
					next: function () {
						var r = e;
						return (
							(e += 1),
							r < n.length ? { value: [t[r], n[r]], done: !1 } : { done: !0 }
						);
					},
				});
			}),
			(t.keys = function () {
				return this.values();
			}),
			(t.values = function () {
				this.atom_.reportObserved();
				var e = this,
					t = 0,
					n = Array.from(this.data_.values());
				return tl({
					next: function () {
						return t < n.length
							? { value: e.dehanceValue_(n[t++]), done: !1 }
							: { done: !0 };
					},
				});
			}),
			(t.replace = function (e) {
				var t = this;
				return (
					Pc(e) && (e = new Set(e)),
					ac(function () {
						Array.isArray(e) || fo(e)
							? (t.clear(),
								e.forEach(function (e) {
									return t.add(e);
								}))
							: e != null && Ga(`Cannot initialize set from ` + e);
					}),
					this
				);
			}),
			(t.observe_ = function (e, t) {
				return dc(this, e);
			}),
			(t.intercept_ = function (e) {
				return cc(this, e);
			}),
			(t.toJSON = function () {
				return Array.from(this);
			}),
			(t.toString = function () {
				return `[object ObservableSet]`;
			}),
			(t[jc] = function () {
				return this.values();
			}),
			vo(e, [
				{
					key: `size`,
					get: function () {
						return this.atom_.reportObserved(), this.data_.size;
					},
				},
				{
					key: Mc,
					get: function () {
						return `Set`;
					},
				},
			]),
			e
		);
	})(),
	Pc = lo(`ObservableSet`, Nc),
	Fc = Object.create(null),
	Ic = `remove`,
	Lc = (function () {
		function e(e, t, n, r) {
			t === void 0 && (t = new Map()),
				r === void 0 && (r = hre),
				(this.target_ = void 0),
				(this.values_ = void 0),
				(this.name_ = void 0),
				(this.defaultAnnotation_ = void 0),
				(this.keysAtom_ = void 0),
				(this.changeListeners_ = void 0),
				(this.interceptors_ = void 0),
				(this.proxy_ = void 0),
				(this.isPlainObject_ = void 0),
				(this.appliedAnnotations_ = void 0),
				(this.pendingKeys_ = void 0),
				(this.target_ = e),
				(this.values_ = t),
				(this.name_ = n),
				(this.defaultAnnotation_ = r),
				(this.keysAtom_ = new ko(`ObservableObject.keys`)),
				(this.isPlainObject_ = ao(this.target_));
		}
		var t = e.prototype;
		return (
			(t.getObservablePropValue_ = function (e) {
				return this.values_.get(e).get();
			}),
			(t.setObservablePropValue_ = function (e, t) {
				var n = this.values_.get(e);
				if (n instanceof as) return n.set(t), !0;
				if (sc(this)) {
					var r = lc(this, {
						type: _c,
						object: this.proxy_ || this.target_,
						name: e,
						newValue: t,
					});
					if (!r) return null;
					t = r.newValue;
				}
				if (((t = n.prepareNewValue_(t)), t !== Cs.UNCHANGED)) {
					var i = uc(this),
						a = i
							? {
									type: _c,
									observableKind: `object`,
									debugObjectName: this.name_,
									object: this.proxy_ || this.target_,
									oldValue: n.value_,
									name: e,
									newValue: t,
								}
							: null;
					n.setNewValue_(t), i && fc(this, a);
				}
				return !0;
			}),
			(t.get_ = function (e) {
				return (
					Cs.trackingDerivation && !go(this.target_, e) && this.has_(e),
					this.target_[e]
				);
			}),
			(t.set_ = function (e, t, n) {
				return (
					n === void 0 && (n = !1),
					go(this.target_, e)
						? this.values_.has(e)
							? this.setObservablePropValue_(e, t)
							: n
								? Reflect.set(this.target_, e, t)
								: ((this.target_[e] = t), !0)
						: this.extend_(
								e,
								{ value: t, enumerable: !0, writable: !0, configurable: !0 },
								this.defaultAnnotation_,
								n,
							)
				);
			}),
			(t.has_ = function (e) {
				if (!Cs.trackingDerivation) return e in this.target_;
				this.pendingKeys_ ||= new Map();
				var t = this.pendingKeys_.get(e);
				return (
					t ||
						((t = new is(e in this.target_, Po, `ObservableObject.key?`, !1)),
						this.pendingKeys_.set(e, t)),
					t.get()
				);
			}),
			(t.make_ = function (e, t) {
				if ((t === !0 && (t = this.defaultAnnotation_), t !== !1)) {
					if (!(e in this.target_)) {
						var n;
						if ((n = this.target_[To]) != null && n[e]) return;
						Ga(1, t.annotationType_, this.name_ + `.` + e.toString());
					}
					for (var r = this.target_; r && r !== Xa; ) {
						var i = Ja(r, e);
						if (i) {
							var a = t.make_(this, e, i, r);
							if (a === 0) return;
							if (a === 1) break;
						}
						r = Object.getPrototypeOf(r);
					}
					Vc(this, t, e);
				}
			}),
			(t.extend_ = function (e, t, n, r) {
				if (
					(r === void 0 && (r = !1),
					n === !0 && (n = this.defaultAnnotation_),
					n === !1)
				)
					return this.defineProperty_(e, t, r);
				var i = n.extend_(this, e, t, r);
				return i && Vc(this, n, e), i;
			}),
			(t.defineProperty_ = function (e, t, n) {
				n === void 0 && (n = !1), this.keysAtom_;
				try {
					Es();
					var r = this.delete_(e);
					if (!r) return r;
					if (sc(this)) {
						var i = lc(this, {
							object: this.proxy_ || this.target_,
							name: e,
							type: Dc,
							newValue: t.value,
						});
						if (!i) return null;
						var a = i.newValue;
						t.value !== a && (t = yo({}, t, { value: a }));
					}
					if (n) {
						if (!Reflect.defineProperty(this.target_, e, t)) return !1;
					} else Ya(this.target_, e, t);
					this.notifyPropertyAddition_(e, t.value);
				} finally {
					Ds();
				}
				return !0;
			}),
			(t.defineObservableProperty_ = function (e, t, n, r) {
				r === void 0 && (r = !1), this.keysAtom_;
				try {
					Es();
					var i = this.delete_(e);
					if (!i) return i;
					if (sc(this)) {
						var a = lc(this, {
							object: this.proxy_ || this.target_,
							name: e,
							type: Dc,
							newValue: t,
						});
						if (!a) return null;
						t = a.newValue;
					}
					var o = zc(e),
						s = {
							configurable: Cs.safeDescriptors ? this.isPlainObject_ : !0,
							enumerable: !0,
							get: o.get,
							set: o.set,
						};
					if (r) {
						if (!Reflect.defineProperty(this.target_, e, s)) return !1;
					} else Ya(this.target_, e, s);
					var c = new is(t, n, `ObservableObject.key`, !1);
					this.values_.set(e, c), this.notifyPropertyAddition_(e, c.value_);
				} finally {
					Ds();
				}
				return !0;
			}),
			(t.defineComputedProperty_ = function (e, t, n) {
				n === void 0 && (n = !1), this.keysAtom_;
				try {
					Es();
					var r = this.delete_(e);
					if (!r) return r;
					if (
						sc(this) &&
						!lc(this, {
							object: this.proxy_ || this.target_,
							name: e,
							type: Dc,
							newValue: void 0,
						})
					)
						return null;
					(t.name ||= `ObservableObject.key`),
						(t.context = this.proxy_ || this.target_);
					var i = zc(e),
						a = {
							configurable: Cs.safeDescriptors ? this.isPlainObject_ : !0,
							enumerable: !1,
							get: i.get,
							set: i.set,
						};
					if (n) {
						if (!Reflect.defineProperty(this.target_, e, a)) return !1;
					} else Ya(this.target_, e, a);
					this.values_.set(e, new as(t)),
						this.notifyPropertyAddition_(e, void 0);
				} finally {
					Ds();
				}
				return !0;
			}),
			(t.delete_ = function (e, t) {
				if ((t === void 0 && (t = !1), this.keysAtom_, !go(this.target_, e)))
					return !0;
				if (
					sc(this) &&
					!lc(this, { object: this.proxy_ || this.target_, name: e, type: Ic })
				)
					return null;
				try {
					var n, r;
					Es();
					var i = uc(this),
						a = !1,
						o = this.values_.get(e),
						s = void 0;
					if ((!o && (i || a) && (s = Ja(this.target_, e)?.value), t)) {
						if (!Reflect.deleteProperty(this.target_, e)) return !1;
					} else delete this.target_[e];
					if (
						(o &&
							(this.values_.delete(e),
							o instanceof is && (s = o.value_),
							ks(o)),
						this.keysAtom_.reportChanged(),
						(n = this.pendingKeys_) == null ||
							(r = n.get(e)) == null ||
							r.set(e in this.target_),
						i || a)
					) {
						var c = {
							type: Ic,
							observableKind: `object`,
							object: this.proxy_ || this.target_,
							debugObjectName: this.name_,
							oldValue: s,
							name: e,
						};
						i && fc(this, c);
					}
				} finally {
					Ds();
				}
				return !0;
			}),
			(t.observe_ = function (e, t) {
				return dc(this, e);
			}),
			(t.intercept_ = function (e) {
				return cc(this, e);
			}),
			(t.notifyPropertyAddition_ = function (e, t) {
				var n,
					r,
					i = uc(this),
					a = !1;
				if (i || a) {
					var o =
						i || a
							? {
									type: Dc,
									observableKind: `object`,
									debugObjectName: this.name_,
									object: this.proxy_ || this.target_,
									name: e,
									newValue: t,
								}
							: null;
					i && fc(this, o);
				}
				(n = this.pendingKeys_) == null || (r = n.get(e)) == null || r.set(!0),
					this.keysAtom_.reportChanged();
			}),
			(t.ownKeys_ = function () {
				return this.keysAtom_.reportObserved(), mo(this.target_);
			}),
			(t.keys_ = function () {
				return this.keysAtom_.reportObserved(), Object.keys(this.target_);
			}),
			e
		);
	})();
function Rc(e, t) {
	if (go(e, Oo)) return e;
	var n = t?.name ?? `ObservableObject`;
	return so(e, Oo, new Lc(e, new Map(), String(n), Tre(t))), e;
}
var yie = lo(`ObservableObjectAdministration`, Lc);
function zc(e) {
	return (
		Fc[e] ||
		(Fc[e] = {
			get: function () {
				return this[Oo].getObservablePropValue_(e);
			},
			set: function (t) {
				return this[Oo].setObservablePropValue_(e, t);
			},
		})
	);
}
function Bc(e) {
	return io(e) ? yie(e[Oo]) : !1;
}
function Vc(e, t, n) {
	var r;
	(r = e.target_[To]) == null || delete r[n];
}
var bie = Gc(0),
	xie = (function () {
		var e = !1,
			t = {};
		return (
			Object.defineProperty(t, "0", {
				set: function () {
					e = !0;
				},
			}),
			(Object.create(t)[0] = 1),
			e === !1
		);
	})(),
	Hc = 0,
	Uc = function () {};
function Sie(e, t) {
	Object.setPrototypeOf
		? Object.setPrototypeOf(e.prototype, t)
		: e.prototype.__proto__ === void 0
			? (e.prototype = t)
			: (e.prototype.__proto__ = t);
}
Sie(Uc, Array.prototype);
var Wc = (function (e, t, n) {
	bo(r, e);
	function r(t, n, r, i) {
		var a;
		return (
			r === void 0 && (r = `ObservableArray`),
			i === void 0 && (i = !1),
			(a = e.call(this) || this),
			Xc(function () {
				var e = new vc(r, n, i, !0);
				(e.proxy_ = So(a)),
					co(So(a), Oo, e),
					t && t.length && a.spliceWithArray(0, 0, t),
					xie && Object.defineProperty(So(a), "0", bie);
			}),
			a
		);
	}
	var i = r.prototype;
	return (
		(i.concat = function () {
			this[Oo].atom_.reportObserved();
			var e = [...arguments];
			return Array.prototype.concat.apply(
				this.slice(),
				e.map(function (e) {
					return wc(e) ? e.slice() : e;
				}),
			);
		}),
		(i[n] = function () {
			var e = this,
				t = 0;
			return tl({
				next: function () {
					return t < e.length
						? { value: e[t++], done: !1 }
						: { done: !0, value: void 0 };
				},
			});
		}),
		vo(r, [
			{
				key: `length`,
				get: function () {
					return this[Oo].getArrayLength_();
				},
				set: function (e) {
					this[Oo].setArrayLength_(e);
				},
			},
			{
				key: t,
				get: function () {
					return `Array`;
				},
			},
		]),
		r
	);
})(Uc, Symbol.toStringTag, Symbol.iterator);
Object.entries(yc).forEach(function (e) {
	var t = e[0],
		n = e[1];
	t !== `concat` && so(Wc.prototype, t, n);
});
function Gc(e) {
	return {
		enumerable: !1,
		configurable: !0,
		get: function () {
			return this[Oo].get_(e);
		},
		set: function (t) {
			this[Oo].set_(e, t);
		},
	};
}
function Cie(e) {
	Ya(Wc.prototype, `` + e, Gc(e));
}
function Kc(e) {
	if (e > Hc) {
		for (var t = Hc; t < e + 100; t++) Cie(t);
		Hc = e;
	}
}
Kc(1e3);
function wie(e, t, n) {
	return new Wc(e, t, n);
}
function qc(e, t) {
	if (typeof e == `object` && e) {
		if (wc(e)) return t !== void 0 && Ga(23), e[Oo].atom_;
		if (Pc(e)) return e.atom_;
		if (Ac(e)) {
			if (t === void 0) return e.keysAtom_;
			var n = e.data_.get(t) || e.hasMap_.get(t);
			return n || Ga(25, t, Yc(e)), n;
		}
		if (Bc(e)) {
			if (!t) return Ga(26);
			var r = e[Oo].values_.get(t);
			return r || Ga(27, t, Yc(e)), r;
		}
		if (Ao(e) || os(e) || Ns(e)) return e;
	} else if (no(e) && Ns(e[Oo])) return e[Oo];
	Ga(28);
}
function Jc(e, t) {
	if ((e || Ga(29), t !== void 0)) return Jc(qc(e, t));
	if (Ao(e) || os(e) || Ns(e) || Ac(e) || Pc(e)) return e;
	if (e[Oo]) return e[Oo];
	Ga(24, e);
}
function Yc(e, t) {
	var n;
	if (t !== void 0) n = qc(e, t);
	else if (Ws(e)) return e.name;
	else n = Bc(e) || Ac(e) || Pc(e) ? Jc(e) : qc(e);
	return n.name_;
}
function Xc(e) {
	var t = hs(),
		n = ns(!0);
	Es();
	try {
		return e();
	} finally {
		Ds(), rs(n), gs(t);
	}
}
var Zc = Xa.toString;
function Qc(e, t, n) {
	return n === void 0 && (n = -1), $c(e, t, n);
}
function $c(e, t, n, r, i) {
	if (e === t) return e !== 0 || 1 / e == 1 / t;
	if (e == null || t == null) return !1;
	if (e !== e) return t !== t;
	var a = typeof e;
	if (a !== `function` && a !== `object` && typeof t != `object`) return !1;
	var o = Zc.call(e);
	if (o !== Zc.call(t)) return !1;
	switch (o) {
		case `[object RegExp]`:
		case `[object String]`:
			return `` + e == `` + t;
		case `[object Number]`:
			return +e == +e ? (+e == 0 ? 1 / e == 1 / t : +e == +t) : +t != +t;
		case `[object Date]`:
		case `[object Boolean]`:
			return +e == +t;
		case `[object Symbol]`:
			return (
				typeof Symbol < `u` && Symbol.valueOf.call(e) === Symbol.valueOf.call(t)
			);
		case `[object Map]`:
		case `[object Set]`:
			n >= 0 && n++;
			break;
	}
	(e = el(e)), (t = el(t));
	var s = o === `[object Array]`;
	if (!s) {
		if (typeof e != `object` || typeof t != `object`) return !1;
		var c = e.constructor,
			l = t.constructor;
		if (
			c !== l &&
			!(no(c) && c instanceof c && no(l) && l instanceof l) &&
			`constructor` in e &&
			`constructor` in t
		)
			return !1;
	}
	if (n === 0) return !1;
	n < 0 && (n = -1), (r ||= []), (i ||= []);
	for (var u = r.length; u--; ) if (r[u] === e) return i[u] === t;
	if ((r.push(e), i.push(t), s)) {
		if (((u = e.length), u !== t.length)) return !1;
		for (; u--; ) if (!$c(e[u], t[u], n - 1, r, i)) return !1;
	} else {
		var d = Object.keys(e),
			f;
		if (((u = d.length), Object.keys(t).length !== u)) return !1;
		for (; u--; )
			if (((f = d[u]), !(go(t, f) && $c(e[f], t[f], n - 1, r, i)))) return !1;
	}
	return r.pop(), i.pop(), !0;
}
function el(e) {
	return wc(e)
		? e.slice()
		: uo(e) || Ac(e) || fo(e) || Pc(e)
			? Array.from(e.entries())
			: e;
}
function tl(e) {
	return (e[Symbol.iterator] = Tie), e;
}
function Tie() {
	return this;
}
[`Symbol`, `Map`, `Set`].forEach(function (e) {
	Ka()[e] === void 0 &&
		Ga(`MobX requires global '` + e + `' to be available or polyfilled`);
}),
	typeof __MOBX_DEVTOOLS_GLOBAL_HOOK__ == `object` &&
		__MOBX_DEVTOOLS_GLOBAL_HOOK__.injectMobx({
			spy: Wre,
			extras: { getDebugName: Yc },
			$mobx: Oo,
		});
var nl = null;
function rl() {
	return (nl ||= Eie()), nl;
}
function Eie() {
	return new Promise((e) => {
		try {
			if (typeof document > `u` || !document.body) {
				e(!1);
				return;
			}
			let t = document.createElement(`div`);
			(t.className = `adsbox ad-banner ad-placement ads ad-slot pub_300x250 text-ad textAd`),
				t.setAttribute(
					`style`,
					`position:absolute!important;left:-10000px!important;top:-10000px!important;width:300px!important;height:250px!important;pointer-events:none!important;`,
				),
				(t.innerHTML = `&nbsp;`),
				document.body.appendChild(t),
				window.setTimeout(() => {
					try {
						let n = window.getComputedStyle(t),
							r =
								t.offsetHeight === 0 ||
								t.clientHeight === 0 ||
								t.getClientRects().length === 0 ||
								n.display === `none` ||
								n.visibility === `hidden`;
						t.remove(), e(r);
					} catch {
						e(!1);
					}
				}, 200);
		} catch {
			e(!1);
		}
	});
}
var Die = 6,
	Oie = 2,
	kie = 16,
	Aie = 12,
	il = {
		desc: null,
		startMs: 0,
		fromPose: null,
		transitionMs: 0,
		releasing: !1,
		lastPose: null,
		lastFrameMs: 0,
		followPos: null,
	};
function jie() {
	return il.desc != null;
}
function Mie() {
	return il.desc?.targetEntityId ?? 0;
}
function Nie() {
	let e = il.desc;
	return e && !il.releasing && e.fov ? e.fov : 0;
}
function Pie(e, t, n) {
	let r = Math.max(0, e.transitionMs ?? 0);
	if (e.mode === 0) {
		if (!il.desc) return;
		if (r <= 0) {
			al();
			return;
		}
		(il.releasing = !0),
			(il.fromPose = il.lastPose ?? n),
			(il.startMs = t),
			(il.transitionMs = r);
		return;
	}
	let i = il.desc ? (il.lastPose ?? n) : n;
	(il.desc = {
		...e,
		keyframes: e.keyframes
			? [...e.keyframes].sort((e, t) => e.timeMs - t.timeMs)
			: [],
	}),
		(il.releasing = !1),
		(il.startMs = t),
		(il.transitionMs = r),
		(il.fromPose = r > 0 ? i : null),
		(il.lastPose = i),
		(il.followPos = null),
		(il.lastFrameMs = t);
}
function al() {
	(il.desc = null),
		(il.releasing = !1),
		(il.fromPose = null),
		(il.lastPose = null),
		(il.followPos = null),
		(il.transitionMs = 0);
}
function Fie(e, t) {
	let n = il.desc;
	if (!n) return null;
	let r = Math.min(0.25, Math.max(0, (e - il.lastFrameMs) / 1e3));
	if (((il.lastFrameMs = e), il.releasing)) {
		let n = il.transitionMs > 0 ? (e - il.startMs) / il.transitionMs : 1;
		if (n >= 1 || !il.fromPose) return al(), null;
		let r = cl(il.fromPose, t.eye, dl(n));
		return (il.lastPose = r), r;
	}
	let i = Iie(n, e - il.startMs, t, r);
	if (il.fromPose && il.transitionMs > 0) {
		let t = (e - il.startMs) / il.transitionMs;
		t < 1 ? (i = cl(il.fromPose, i, dl(Math.max(0, t)))) : (il.fromPose = null);
	}
	return (il.lastPose = i), i;
}
function Iie(e, t, n, r) {
	switch (e.mode) {
		case 1: {
			let t = e.pos ?? n.eye;
			return ol(t.x, t.y, t.z, e.lookAt, e.yaw ?? n.eye.yaw, e.pitch ?? 0);
		}
		case 2: {
			let t = n.target ?? n.eye,
				i = e.distance ?? Die,
				a = e.height ?? Oie,
				o = e.followFacing === !1 ? (e.yaw ?? 0) : t.yaw + (e.yaw ?? 0),
				s = { x: t.x + Math.sin(o) * i, y: t.y + a, z: t.z + Math.cos(o) * i };
			n.clampToTerrain && (s = n.clampToTerrain(t, s));
			let c = il.followPos,
				l = c ? 1 - Math.exp(-r * Aie) : 1,
				u = c ? c.x + (s.x - c.x) * l : s.x,
				d = c ? c.y + (s.y - c.y) * l : s.y,
				f = c ? c.z + (s.z - c.z) * l : s.z;
			return (
				(il.followPos = { x: u, y: d, z: f }), ol(u, d, f, e.lookAt ?? t, o, 0)
			);
		}
		case 3: {
			let t = n.target ?? n.eye,
				r = e.height ?? kie,
				i = pl(e.pitch ?? -Math.PI / 2, -Math.PI / 2, -0.1),
				a = e.yaw ?? 0,
				o = r / Math.sin(-i),
				s = Math.cos(i),
				c = t.x + Math.sin(a) * s * o,
				l = t.z + Math.cos(a) * s * o;
			return { x: c, y: t.y + r, z: l, yaw: a, pitch: i };
		}
		case 4:
			return Rie(e, t, n.eye);
		default:
			return n.eye;
	}
}
function ol(e, t, n, r, i, a) {
	if (r) {
		let i = Lie(e, t, n, r.x, r.y, r.z);
		if (i) return { x: e, y: t, z: n, yaw: i.yaw, pitch: i.pitch };
	}
	return { x: e, y: t, z: n, yaw: i, pitch: a };
}
function Lie(e, t, n, r, i, a) {
	let o = r - e,
		s = i - t,
		c = a - n,
		l = Math.hypot(o, c);
	return l < 1e-6 && Math.abs(s) < 1e-6
		? null
		: {
				yaw: Math.atan2(-o, -c),
				pitch: pl(Math.atan2(s, l), -Math.PI / 2, Math.PI / 2),
			};
}
function Rie(e, t, n) {
	let r = e.keyframes ?? [];
	if (r.length === 0) return n;
	if (r.length === 1) return sl(r[0], r[0].x, r[0].y, r[0].z, n);
	let i = r[0].timeMs,
		a = r[r.length - 1].timeMs,
		o = Math.max(1, a - i),
		s = i + t;
	e.loop && (s = i + (((t % o) + o) % o)), (s = pl(s, i, a));
	let c = 0;
	for (; c < r.length - 2 && s > r[c + 1].timeMs; ) c++;
	let l = r[c],
		u = r[c + 1],
		d = Math.max(1, u.timeMs - l.timeMs),
		f = pl((s - l.timeMs) / d, 0, 1),
		p = c > 0 ? r[c - 1] : e.loop ? r[r.length - 2] : l,
		m = c + 2 < r.length ? r[c + 2] : e.loop ? r[1] : u,
		h = ll(p.x, l.x, u.x, m.x, f),
		g = ll(p.y, l.y, u.y, m.y, f),
		_ = ll(p.z, l.z, u.z, m.z, f);
	if (l.lookAt && u.lookAt)
		return ol(
			h,
			g,
			_,
			{
				x: fl(l.lookAt.x, u.lookAt.x, f),
				y: fl(l.lookAt.y, u.lookAt.y, f),
				z: fl(l.lookAt.z, u.lookAt.z, f),
			},
			n.yaw,
			n.pitch,
		);
	let v = sl(l, l.x, l.y, l.z, n),
		y = sl(u, u.x, u.y, u.z, v),
		b = dl(f);
	return {
		x: h,
		y: g,
		z: _,
		yaw: v.yaw + ul(v.yaw, y.yaw) * b,
		pitch: fl(v.pitch, y.pitch, b),
	};
}
function sl(e, t, n, r, i) {
	return ol(t, n, r, e.lookAt, e.yaw ?? i.yaw, e.pitch ?? i.pitch);
}
function cl(e, t, n) {
	return {
		x: fl(e.x, t.x, n),
		y: fl(e.y, t.y, n),
		z: fl(e.z, t.z, n),
		yaw: e.yaw + ul(e.yaw, t.yaw) * n,
		pitch: fl(e.pitch, t.pitch, n),
	};
}
function ll(e, t, n, r, i) {
	let a = i * i,
		o = a * i;
	return (
		0.5 *
		(2 * t +
			(-e + n) * i +
			(2 * e - 5 * t + 4 * n - r) * a +
			(-e + 3 * t - 3 * n + r) * o)
	);
}
function ul(e, t) {
	let n = (t - e) % (Math.PI * 2);
	return (
		n > Math.PI && (n -= Math.PI * 2), n < -Math.PI && (n += Math.PI * 2), n
	);
}
function dl(e) {
	let t = pl(e, 0, 1);
	return t * t * (3 - 2 * t);
}
function fl(e, t, n) {
	return e + (t - e) * n;
}
function pl(e, t, n) {
	return e < t ? t : e > n ? n : e;
}
var ml = new (class {
	letterbox = 0;
	letterboxMs = 500;
	hideHud = !1;
	fadeAlpha = 0;
	fadeColor = 0;
	fadeMs = 0;
	dialogue = null;
	constructor() {
		hc(this);
	}
	applyScreen(e) {
		e.letterbox != null &&
			((this.letterbox = hl(e.letterbox, 0, 0.4)),
			(this.letterboxMs = Math.max(0, e.letterboxMs ?? 500))),
			e.hideHud != null && (this.hideHud = e.hideHud),
			e.fadeAlpha != null &&
				((this.fadeAlpha = hl(e.fadeAlpha, 0, 1)),
				e.fadeColor != null && (this.fadeColor = e.fadeColor & 16777215),
				(this.fadeMs = Math.max(0, e.fadeMs ?? 0)));
	}
	openDialogue(e) {
		this.dialogue = e;
	}
	closeDialogue(e = 0) {
		this.dialogue &&
			(e === 0 || this.dialogue.id === e) &&
			(this.dialogue = null);
	}
	reset() {
		(this.letterbox = 0),
			(this.letterboxMs = 0),
			(this.hideHud = !1),
			(this.fadeAlpha = 0),
			(this.fadeMs = 0),
			(this.dialogue = null);
	}
})();
function hl(e, t, n) {
	return Number.isFinite(e) ? (e < t ? t : e > n ? n : e) : t;
}
function gl(e, t) {
	if (!e) throw Error(t);
}
var zie = 34028234663852886e22,
	Bie = -34028234663852886e22,
	Vie = 4294967295,
	Hie = 2147483647,
	Uie = -2147483648;
function _l(e) {
	if (typeof e != `number`) throw Error(`invalid int 32: ` + typeof e);
	if (!Number.isInteger(e) || e > Hie || e < Uie)
		throw Error(`invalid int 32: ` + e);
}
function vl(e) {
	if (typeof e != `number`) throw Error(`invalid uint 32: ` + typeof e);
	if (!Number.isInteger(e) || e > Vie || e < 0)
		throw Error(`invalid uint 32: ` + e);
}
function yl(e) {
	if (typeof e != `number`) throw Error(`invalid float 32: ` + typeof e);
	if (Number.isFinite(e) && (e > zie || e < Bie))
		throw Error(`invalid float 32: ` + e);
}
var bl = Symbol(`@bufbuild/protobuf/enum-type`);
function Wie(e) {
	let t = e[bl];
	return gl(t, `missing enum type on enum object`), t;
}
function xl(e, t, n, r) {
	e[bl] = Sl(
		t,
		n.map((t) => ({ no: t.no, name: t.name, localName: e[t.no] })),
		r,
	);
}
function Sl(e, t, n) {
	let r = Object.create(null),
		i = Object.create(null),
		a = [];
	for (let e of t) {
		let t = Cl(e);
		a.push(t), (r[e.name] = t), (i[e.no] = t);
	}
	return {
		typeName: e,
		values: a,
		findName(e) {
			return r[e];
		},
		findNumber(e) {
			return i[e];
		},
	};
}
function Gie(e, t, n) {
	let r = {};
	for (let e of t) {
		let t = Cl(e);
		(r[t.localName] = t.no), (r[t.no] = t.localName);
	}
	return xl(r, e, t, n), r;
}
function Cl(e) {
	return `localName` in e
		? e
		: Object.assign(Object.assign({}, e), { localName: e.name });
}
var A = class {
	equals(e) {
		return this.getType().runtime.util.equals(this.getType(), this, e);
	}
	clone() {
		return this.getType().runtime.util.clone(this);
	}
	fromBinary(e, t) {
		let n = this.getType().runtime.bin,
			r = n.makeReadOptions(t);
		return n.readMessage(this, r.readerFactory(e), e.byteLength, r), this;
	}
	fromJson(e, t) {
		let n = this.getType(),
			r = n.runtime.json,
			i = r.makeReadOptions(t);
		return r.readMessage(n, e, i, this), this;
	}
	fromJsonString(e, t) {
		let n;
		try {
			n = JSON.parse(e);
		} catch (e) {
			throw Error(
				`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`,
			);
		}
		return this.fromJson(n, t);
	}
	toBinary(e) {
		let t = this.getType().runtime.bin,
			n = t.makeWriteOptions(e),
			r = n.writerFactory();
		return t.writeMessage(this, r, n), r.finish();
	}
	toJson(e) {
		let t = this.getType().runtime.json,
			n = t.makeWriteOptions(e);
		return t.writeMessage(this, n);
	}
	toJsonString(e) {
		let t = this.toJson(e);
		return JSON.stringify(t, null, e?.prettySpaces ?? 0);
	}
	toJSON() {
		return this.toJson({ emitDefaultValues: !0 });
	}
	getType() {
		return Object.getPrototypeOf(this).constructor;
	}
};
function Kie(e, t, n, r) {
	let i = r?.localName ?? t.substring(t.lastIndexOf(`.`) + 1),
		a = {
			[i]: function (t) {
				e.util.initFields(this), e.util.initPartial(t, this);
			},
		}[i];
	return (
		Object.setPrototypeOf(a.prototype, new A()),
		Object.assign(a, {
			runtime: e,
			typeName: t,
			fields: e.util.newFieldList(n),
			fromBinary(e, t) {
				return new a().fromBinary(e, t);
			},
			fromJson(e, t) {
				return new a().fromJson(e, t);
			},
			fromJsonString(e, t) {
				return new a().fromJsonString(e, t);
			},
			equals(t, n) {
				return e.util.equals(a, t, n);
			},
		}),
		a
	);
}
function wl(e, t, n, r) {
	return {
		syntax: e,
		json: t,
		bin: n,
		util: r,
		makeMessageType(e, t, n) {
			return Kie(this, e, t, n);
		},
		makeEnum: Gie,
		makeEnumType: Sl,
		getEnumType: Wie,
	};
}
var Tl;
(function (e) {
	(e[(e.DOUBLE = 1)] = `DOUBLE`),
		(e[(e.FLOAT = 2)] = `FLOAT`),
		(e[(e.INT64 = 3)] = `INT64`),
		(e[(e.UINT64 = 4)] = `UINT64`),
		(e[(e.INT32 = 5)] = `INT32`),
		(e[(e.FIXED64 = 6)] = `FIXED64`),
		(e[(e.FIXED32 = 7)] = `FIXED32`),
		(e[(e.BOOL = 8)] = `BOOL`),
		(e[(e.STRING = 9)] = `STRING`),
		(e[(e.BYTES = 12)] = `BYTES`),
		(e[(e.UINT32 = 13)] = `UINT32`),
		(e[(e.SFIXED32 = 15)] = `SFIXED32`),
		(e[(e.SFIXED64 = 16)] = `SFIXED64`),
		(e[(e.SINT32 = 17)] = `SINT32`),
		(e[(e.SINT64 = 18)] = `SINT64`);
})((Tl ||= {}));
function qie() {
	let e = 0,
		t = 0;
	for (let n = 0; n < 28; n += 7) {
		let r = this.buf[this.pos++];
		if (((e |= (r & 127) << n), !(r & 128))) return this.assertBounds(), [e, t];
	}
	let n = this.buf[this.pos++];
	if (((e |= (n & 15) << 28), (t = (n & 112) >> 4), !(n & 128)))
		return this.assertBounds(), [e, t];
	for (let n = 3; n <= 31; n += 7) {
		let r = this.buf[this.pos++];
		if (((t |= (r & 127) << n), !(r & 128))) return this.assertBounds(), [e, t];
	}
	throw Error(`invalid varint`);
}
function El(e, t, n) {
	for (let r = 0; r < 28; r += 7) {
		let i = e >>> r,
			a = !(!(i >>> 7) && t == 0),
			o = (a ? i | 128 : i) & 255;
		if ((n.push(o), !a)) return;
	}
	let r = ((e >>> 28) & 15) | ((t & 7) << 4),
		i = !!(t >> 3);
	if ((n.push((i ? r | 128 : r) & 255), i)) {
		for (let e = 3; e < 31; e += 7) {
			let r = t >>> e,
				i = !!(r >>> 7),
				a = (i ? r | 128 : r) & 255;
			if ((n.push(a), !i)) return;
		}
		n.push((t >>> 31) & 1);
	}
}
var Dl = 4294967296;
function Ol(e) {
	let t = e[0] === `-`;
	t && (e = e.slice(1));
	let n = 1e6,
		r = 0,
		i = 0;
	function a(t, a) {
		let o = Number(e.slice(t, a));
		(i *= n), (r = r * n + o), r >= Dl && ((i += (r / Dl) | 0), (r %= Dl));
	}
	return a(-24, -18), a(-18, -12), a(-12, -6), a(-6), t ? jl(r, i) : Al(r, i);
}
function Jie(e, t) {
	let n = Al(e, t),
		r = n.hi & 2147483648;
	r && (n = jl(n.lo, n.hi));
	let i = kl(n.lo, n.hi);
	return r ? `-` + i : i;
}
function kl(e, t) {
	if ((({ lo: e, hi: t } = Yie(e, t)), t <= 2097151)) return String(Dl * t + e);
	let n = e & 16777215,
		r = ((e >>> 24) | (t << 8)) & 16777215,
		i = (t >> 16) & 65535,
		a = n + r * 6777216 + i * 6710656,
		o = r + i * 8147497,
		s = i * 2,
		c = 1e7;
	return (
		a >= c && ((o += Math.floor(a / c)), (a %= c)),
		o >= c && ((s += Math.floor(o / c)), (o %= c)),
		s.toString() + Ml(o) + Ml(a)
	);
}
function Yie(e, t) {
	return { lo: e >>> 0, hi: t >>> 0 };
}
function Al(e, t) {
	return { lo: e | 0, hi: t | 0 };
}
function jl(e, t) {
	return (t = ~t), e ? (e = ~e + 1) : (t += 1), Al(e, t);
}
var Ml = (e) => {
	let t = String(e);
	return `0000000`.slice(t.length) + t;
};
function Nl(e, t) {
	if (e >= 0) {
		for (; e > 127; ) t.push((e & 127) | 128), (e >>>= 7);
		t.push(e);
	} else {
		for (let n = 0; n < 9; n++) t.push((e & 127) | 128), (e >>= 7);
		t.push(1);
	}
}
function Xie() {
	let e = this.buf[this.pos++],
		t = e & 127;
	if (
		!(e & 128) ||
		((e = this.buf[this.pos++]), (t |= (e & 127) << 7), !(e & 128)) ||
		((e = this.buf[this.pos++]), (t |= (e & 127) << 14), !(e & 128)) ||
		((e = this.buf[this.pos++]), (t |= (e & 127) << 21), !(e & 128))
	)
		return this.assertBounds(), t;
	(e = this.buf[this.pos++]), (t |= (e & 15) << 28);
	for (let t = 5; e & 128 && t < 10; t++) e = this.buf[this.pos++];
	if (e & 128) throw Error(`invalid varint`);
	return this.assertBounds(), t >>> 0;
}
function Zie() {
	let e = new DataView(new ArrayBuffer(8));
	if (
		typeof BigInt == `function` &&
		typeof e.getBigInt64 == `function` &&
		typeof e.getBigUint64 == `function` &&
		typeof e.setBigInt64 == `function` &&
		typeof e.setBigUint64 == `function` &&
		(typeof process != `object` || {}.BUF_BIGINT_DISABLE !== `1`)
	) {
		let t = BigInt(`-9223372036854775808`),
			n = BigInt(`9223372036854775807`),
			r = BigInt(`0`),
			i = BigInt(`18446744073709551615`);
		return {
			zero: BigInt(0),
			supported: !0,
			parse(e) {
				let r = typeof e == `bigint` ? e : BigInt(e);
				if (r > n || r < t) throw Error(`int64 invalid: ${e}`);
				return r;
			},
			uParse(e) {
				let t = typeof e == `bigint` ? e : BigInt(e);
				if (t > i || t < r) throw Error(`uint64 invalid: ${e}`);
				return t;
			},
			enc(t) {
				return (
					e.setBigInt64(0, this.parse(t), !0),
					{ lo: e.getInt32(0, !0), hi: e.getInt32(4, !0) }
				);
			},
			uEnc(t) {
				return (
					e.setBigInt64(0, this.uParse(t), !0),
					{ lo: e.getInt32(0, !0), hi: e.getInt32(4, !0) }
				);
			},
			dec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0);
			},
			uDec(t, n) {
				return (
					e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0)
				);
			},
		};
	}
	let t = (e) => gl(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
		n = (e) => gl(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
	return {
		zero: `0`,
		supported: !1,
		parse(e) {
			return typeof e != `string` && (e = e.toString()), t(e), e;
		},
		uParse(e) {
			return typeof e != `string` && (e = e.toString()), n(e), e;
		},
		enc(e) {
			return typeof e != `string` && (e = e.toString()), t(e), Ol(e);
		},
		uEnc(e) {
			return typeof e != `string` && (e = e.toString()), n(e), Ol(e);
		},
		dec(e, t) {
			return Jie(e, t);
		},
		uDec(e, t) {
			return kl(e, t);
		},
	};
}
var Pl = Zie(),
	Fl;
(function (e) {
	(e[(e.Varint = 0)] = `Varint`),
		(e[(e.Bit64 = 1)] = `Bit64`),
		(e[(e.LengthDelimited = 2)] = `LengthDelimited`),
		(e[(e.StartGroup = 3)] = `StartGroup`),
		(e[(e.EndGroup = 4)] = `EndGroup`),
		(e[(e.Bit32 = 5)] = `Bit32`);
})((Fl ||= {}));
var Qie = class {
		constructor(e) {
			(this.stack = []),
				(this.textEncoder = e ?? new TextEncoder()),
				(this.chunks = []),
				(this.buf = []);
		}
		finish() {
			this.chunks.push(new Uint8Array(this.buf));
			let e = 0;
			for (let t = 0; t < this.chunks.length; t++) e += this.chunks[t].length;
			let t = new Uint8Array(e),
				n = 0;
			for (let e = 0; e < this.chunks.length; e++)
				t.set(this.chunks[e], n), (n += this.chunks[e].length);
			return (this.chunks = []), t;
		}
		fork() {
			return (
				this.stack.push({ chunks: this.chunks, buf: this.buf }),
				(this.chunks = []),
				(this.buf = []),
				this
			);
		}
		join() {
			let e = this.finish(),
				t = this.stack.pop();
			if (!t) throw Error(`invalid state, fork stack empty`);
			return (
				(this.chunks = t.chunks),
				(this.buf = t.buf),
				this.uint32(e.byteLength),
				this.raw(e)
			);
		}
		tag(e, t) {
			return this.uint32(((e << 3) | t) >>> 0);
		}
		raw(e) {
			return (
				this.buf.length &&
					(this.chunks.push(new Uint8Array(this.buf)), (this.buf = [])),
				this.chunks.push(e),
				this
			);
		}
		uint32(e) {
			for (vl(e); e > 127; ) this.buf.push((e & 127) | 128), (e >>>= 7);
			return this.buf.push(e), this;
		}
		int32(e) {
			return _l(e), Nl(e, this.buf), this;
		}
		bool(e) {
			return this.buf.push(+!!e), this;
		}
		bytes(e) {
			return this.uint32(e.byteLength), this.raw(e);
		}
		string(e) {
			let t = this.textEncoder.encode(e);
			return this.uint32(t.byteLength), this.raw(t);
		}
		float(e) {
			yl(e);
			let t = new Uint8Array(4);
			return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
		}
		double(e) {
			let t = new Uint8Array(8);
			return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
		}
		fixed32(e) {
			vl(e);
			let t = new Uint8Array(4);
			return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
		}
		sfixed32(e) {
			_l(e);
			let t = new Uint8Array(4);
			return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
		}
		sint32(e) {
			return _l(e), (e = ((e << 1) ^ (e >> 31)) >>> 0), Nl(e, this.buf), this;
		}
		sfixed64(e) {
			let t = new Uint8Array(8),
				n = new DataView(t.buffer),
				r = Pl.enc(e);
			return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
		}
		fixed64(e) {
			let t = new Uint8Array(8),
				n = new DataView(t.buffer),
				r = Pl.uEnc(e);
			return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
		}
		int64(e) {
			let t = Pl.enc(e);
			return El(t.lo, t.hi, this.buf), this;
		}
		sint64(e) {
			let t = Pl.enc(e),
				n = t.hi >> 31;
			return (
				El((t.lo << 1) ^ n, ((t.hi << 1) | (t.lo >>> 31)) ^ n, this.buf), this
			);
		}
		uint64(e) {
			let t = Pl.uEnc(e);
			return El(t.lo, t.hi, this.buf), this;
		}
	},
	$ie = class {
		constructor(e, t) {
			(this.varint64 = qie),
				(this.uint32 = Xie),
				(this.buf = e),
				(this.len = e.length),
				(this.pos = 0),
				(this.view = new DataView(e.buffer, e.byteOffset, e.byteLength)),
				(this.textDecoder = t ?? new TextDecoder());
		}
		tag() {
			let e = this.uint32(),
				t = e >>> 3,
				n = e & 7;
			if (t <= 0 || n < 0 || n > 5)
				throw Error(`illegal tag: field no ` + t + ` wire type ` + n);
			return [t, n];
		}
		skip(e) {
			let t = this.pos;
			switch (e) {
				case Fl.Varint:
					for (; this.buf[this.pos++] & 128; );
					break;
				case Fl.Bit64:
					this.pos += 4;
				case Fl.Bit32:
					this.pos += 4;
					break;
				case Fl.LengthDelimited:
					let t = this.uint32();
					this.pos += t;
					break;
				case Fl.StartGroup:
					let n;
					for (; (n = this.tag()[1]) !== Fl.EndGroup; ) this.skip(n);
					break;
				default:
					throw Error(`cant skip wire type ` + e);
			}
			return this.assertBounds(), this.buf.subarray(t, this.pos);
		}
		assertBounds() {
			if (this.pos > this.len) throw RangeError(`premature EOF`);
		}
		int32() {
			return this.uint32() | 0;
		}
		sint32() {
			let e = this.uint32();
			return (e >>> 1) ^ -(e & 1);
		}
		int64() {
			return Pl.dec(...this.varint64());
		}
		uint64() {
			return Pl.uDec(...this.varint64());
		}
		sint64() {
			let [e, t] = this.varint64(),
				n = -(e & 1);
			return (
				(e = ((e >>> 1) | ((t & 1) << 31)) ^ n),
				(t = (t >>> 1) ^ n),
				Pl.dec(e, t)
			);
		}
		bool() {
			let [e, t] = this.varint64();
			return e !== 0 || t !== 0;
		}
		fixed32() {
			return this.view.getUint32((this.pos += 4) - 4, !0);
		}
		sfixed32() {
			return this.view.getInt32((this.pos += 4) - 4, !0);
		}
		fixed64() {
			return Pl.uDec(this.sfixed32(), this.sfixed32());
		}
		sfixed64() {
			return Pl.dec(this.sfixed32(), this.sfixed32());
		}
		float() {
			return this.view.getFloat32((this.pos += 4) - 4, !0);
		}
		double() {
			return this.view.getFloat64((this.pos += 8) - 8, !0);
		}
		bytes() {
			let e = this.uint32(),
				t = this.pos;
			return (this.pos += e), this.assertBounds(), this.buf.subarray(t, t + e);
		}
		string() {
			return this.textDecoder.decode(this.bytes());
		}
	};
function Il(e, t) {
	return t instanceof A || !e.fieldWrapper ? t : e.fieldWrapper.wrapField(t);
}
Tl.DOUBLE,
	Tl.FLOAT,
	Tl.INT64,
	Tl.UINT64,
	Tl.INT32,
	Tl.UINT32,
	Tl.BOOL,
	Tl.STRING,
	Tl.BYTES;
function Ll(e, t, n) {
	if (t === n) return !0;
	if (e == Tl.BYTES) {
		if (
			!(t instanceof Uint8Array) ||
			!(n instanceof Uint8Array) ||
			t.length !== n.length
		)
			return !1;
		for (let e = 0; e < t.length; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	switch (e) {
		case Tl.UINT64:
		case Tl.FIXED64:
		case Tl.INT64:
		case Tl.SFIXED64:
		case Tl.SINT64:
			return t == n;
	}
	return !1;
}
function Rl(e) {
	switch (e) {
		case Tl.BOOL:
			return !1;
		case Tl.UINT64:
		case Tl.FIXED64:
		case Tl.INT64:
		case Tl.SFIXED64:
		case Tl.SINT64:
			return Pl.zero;
		case Tl.DOUBLE:
		case Tl.FLOAT:
			return 0;
		case Tl.BYTES:
			return new Uint8Array();
		case Tl.STRING:
			return ``;
		default:
			return 0;
	}
}
function zl(e, t) {
	let n = t === void 0,
		r = Fl.Varint,
		i = t === 0;
	switch (e) {
		case Tl.STRING:
			(i = n || !t.length), (r = Fl.LengthDelimited);
			break;
		case Tl.BOOL:
			i = t === !1;
			break;
		case Tl.DOUBLE:
			r = Fl.Bit64;
			break;
		case Tl.FLOAT:
			r = Fl.Bit32;
			break;
		case Tl.INT64:
			i = n || t == 0;
			break;
		case Tl.UINT64:
			i = n || t == 0;
			break;
		case Tl.FIXED64:
			(i = n || t == 0), (r = Fl.Bit64);
			break;
		case Tl.BYTES:
			(i = n || !t.byteLength), (r = Fl.LengthDelimited);
			break;
		case Tl.FIXED32:
			r = Fl.Bit32;
			break;
		case Tl.SFIXED32:
			r = Fl.Bit32;
			break;
		case Tl.SFIXED64:
			(i = n || t == 0), (r = Fl.Bit64);
			break;
		case Tl.SINT64:
			i = n || t == 0;
			break;
	}
	let a = Tl[e].toLowerCase();
	return [r, a, n || i];
}
var Bl = Symbol(`@bufbuild/protobuf/unknown-fields`),
	Vl = { readUnknownFields: !0, readerFactory: (e) => new $ie(e) },
	Hl = { writeUnknownFields: !0, writerFactory: () => new Qie() };
function eae(e) {
	return e ? Object.assign(Object.assign({}, Vl), e) : Vl;
}
function tae(e) {
	return e ? Object.assign(Object.assign({}, Hl), e) : Hl;
}
function Ul() {
	return {
		makeReadOptions: eae,
		makeWriteOptions: tae,
		listUnknownFields(e) {
			return e[Bl] ?? [];
		},
		discardUnknownFields(e) {
			delete e[Bl];
		},
		writeUnknownFields(e, t) {
			let n = e[Bl];
			if (n) for (let e of n) t.tag(e.no, e.wireType).raw(e.data);
		},
		onUnknownField(e, t, n, r) {
			let i = e;
			Array.isArray(i[Bl]) || (i[Bl] = []),
				i[Bl].push({ no: t, wireType: n, data: r });
		},
		readMessage(e, t, n, r) {
			let i = e.getType(),
				a = n === void 0 ? t.len : t.pos + n;
			for (; t.pos < a; ) {
				let [n, a] = t.tag(),
					o = i.fields.find(n);
				if (!o) {
					let i = t.skip(a);
					r.readUnknownFields && this.onUnknownField(e, n, a, i);
					continue;
				}
				let s = e,
					c = o.repeated,
					l = o.localName;
				switch (
					(o.oneof &&
						((s = s[o.oneof.localName]),
						s.case != l && delete s.value,
						(s.case = l),
						(l = `value`)),
					o.kind)
				) {
					case `scalar`:
					case `enum`:
						let e = o.kind == `enum` ? Tl.INT32 : o.T;
						if (c) {
							let n = s[l];
							if (a == Fl.LengthDelimited && e != Tl.STRING && e != Tl.BYTES) {
								let r = t.uint32() + t.pos;
								for (; t.pos < r; ) n.push(Gl(t, e));
							} else n.push(Gl(t, e));
						} else s[l] = Gl(t, e);
						break;
					case `message`:
						let n = o.T;
						c
							? s[l].push(Wl(t, new n(), r))
							: s[l] instanceof A
								? Wl(t, s[l], r)
								: ((s[l] = Wl(t, new n(), r)),
									n.fieldWrapper &&
										!o.oneof &&
										!o.repeated &&
										(s[l] = n.fieldWrapper.unwrapField(s[l])));
						break;
					case `map`:
						let [i, u] = nae(o, t, r);
						s[l][i] = u;
						break;
				}
			}
		},
	};
}
function Wl(e, t, n) {
	return t.getType().runtime.bin.readMessage(t, e, e.uint32(), n), t;
}
function nae(e, t, n) {
	let r = t.uint32(),
		i = t.pos + r,
		a,
		o;
	for (; t.pos < i; ) {
		let [r] = t.tag();
		switch (r) {
			case 1:
				a = Gl(t, e.K);
				break;
			case 2:
				switch (e.V.kind) {
					case `scalar`:
						o = Gl(t, e.V.T);
						break;
					case `enum`:
						o = t.int32();
						break;
					case `message`:
						o = Wl(t, new e.V.T(), n);
						break;
				}
				break;
		}
	}
	if (a === void 0) {
		let t = Rl(e.K);
		a = e.K == Tl.BOOL ? t.toString() : t;
	}
	if (
		(typeof a != `string` && typeof a != `number` && (a = a.toString()),
		o === void 0)
	)
		switch (e.V.kind) {
			case `scalar`:
				o = Rl(e.V.T);
				break;
			case `enum`:
				o = 0;
				break;
			case `message`:
				o = new e.V.T();
				break;
		}
	return [a, o];
}
function Gl(e, t) {
	switch (t) {
		case Tl.STRING:
			return e.string();
		case Tl.BOOL:
			return e.bool();
		case Tl.DOUBLE:
			return e.double();
		case Tl.FLOAT:
			return e.float();
		case Tl.INT32:
			return e.int32();
		case Tl.INT64:
			return e.int64();
		case Tl.UINT64:
			return e.uint64();
		case Tl.FIXED64:
			return e.fixed64();
		case Tl.BYTES:
			return e.bytes();
		case Tl.FIXED32:
			return e.fixed32();
		case Tl.SFIXED32:
			return e.sfixed32();
		case Tl.SFIXED64:
			return e.sfixed64();
		case Tl.SINT64:
			return e.sint64();
		case Tl.UINT32:
			return e.uint32();
		case Tl.SINT32:
			return e.sint32();
	}
}
function Kl(e, t, n, r, i) {
	e.tag(n.no, Fl.LengthDelimited), e.fork();
	let a = r;
	switch (n.K) {
		case Tl.INT32:
		case Tl.FIXED32:
		case Tl.UINT32:
		case Tl.SFIXED32:
		case Tl.SINT32:
			a = Number.parseInt(r);
			break;
		case Tl.BOOL:
			gl(r == `true` || r == `false`), (a = r == `true`);
			break;
	}
	switch ((Jl(e, n.K, 1, a, !0), n.V.kind)) {
		case `scalar`:
			Jl(e, n.V.T, 2, i, !0);
			break;
		case `enum`:
			Jl(e, Tl.INT32, 2, i, !0);
			break;
		case `message`:
			ql(e, t, n.V.T, 2, i);
			break;
	}
	e.join();
}
function ql(e, t, n, r, i) {
	if (i !== void 0) {
		let a = Il(n, i);
		e.tag(r, Fl.LengthDelimited).bytes(a.toBinary(t));
	}
}
function Jl(e, t, n, r, i) {
	let [a, o, s] = zl(t, r);
	(!s || i) && e.tag(n, a)[o](r);
}
function Yl(e, t, n, r) {
	if (!r.length) return;
	e.tag(n, Fl.LengthDelimited).fork();
	let [, i] = zl(t);
	for (let t = 0; t < r.length; t++) e[i](r[t]);
	e.join();
}
function rae() {
	return Object.assign(Object.assign({}, Ul()), {
		writeMessage(e, t, n) {
			let r = e.getType();
			for (let i of r.fields.byNumber()) {
				let r,
					a = i.repeated,
					o = i.localName;
				if (i.oneof) {
					let t = e[i.oneof.localName];
					if (t.case !== o) continue;
					r = t.value;
				} else r = e[o];
				switch (i.kind) {
					case `scalar`:
					case `enum`:
						let e = i.kind == `enum` ? Tl.INT32 : i.T;
						if (a)
							if (i.packed) Yl(t, e, i.no, r);
							else for (let n of r) Jl(t, e, i.no, n, !0);
						else r !== void 0 && Jl(t, e, i.no, r, !!i.oneof || i.opt);
						break;
					case `message`:
						if (a) for (let e of r) ql(t, n, i.T, i.no, e);
						else ql(t, n, i.T, i.no, r);
						break;
					case `map`:
						for (let [e, a] of Object.entries(r)) Kl(t, n, i, e, a);
						break;
				}
			}
			return n.writeUnknownFields && this.writeUnknownFields(e, t), t;
		},
	});
}
var Xl =
		`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`.split(
			``,
		),
	Zl = [];
for (let e = 0; e < Xl.length; e++) Zl[Xl[e].charCodeAt(0)] = e;
(Zl[45] = Xl.indexOf(`+`)), (Zl[95] = Xl.indexOf(`/`));
var iae = {
		dec(e) {
			let t = (e.length * 3) / 4;
			e[e.length - 2] == `=` ? (t -= 2) : e[e.length - 1] == `=` && --t;
			let n = new Uint8Array(t),
				r = 0,
				i = 0,
				a,
				o = 0;
			for (let t = 0; t < e.length; t++) {
				if (((a = Zl[e.charCodeAt(t)]), a === void 0))
					switch (e[t]) {
						case `=`:
							i = 0;
						case `
`:
						case `\r`:
						case `	`:
						case ` `:
							continue;
						default:
							throw Error(`invalid base64 string.`);
					}
				switch (i) {
					case 0:
						(o = a), (i = 1);
						break;
					case 1:
						(n[r++] = (o << 2) | ((a & 48) >> 4)), (o = a), (i = 2);
						break;
					case 2:
						(n[r++] = ((o & 15) << 4) | ((a & 60) >> 2)), (o = a), (i = 3);
						break;
					case 3:
						(n[r++] = ((o & 3) << 6) | a), (i = 0);
						break;
				}
			}
			if (i == 1) throw Error(`invalid base64 string.`);
			return n.subarray(0, r);
		},
		enc(e) {
			let t = ``,
				n = 0,
				r,
				i = 0;
			for (let a = 0; a < e.length; a++)
				switch (((r = e[a]), n)) {
					case 0:
						(t += Xl[r >> 2]), (i = (r & 3) << 4), (n = 1);
						break;
					case 1:
						(t += Xl[i | (r >> 4)]), (i = (r & 15) << 2), (n = 2);
						break;
					case 2:
						(t += Xl[i | (r >> 6)]), (t += Xl[r & 63]), (n = 0);
						break;
				}
			return n && ((t += Xl[i]), (t += `=`), n == 1 && (t += `=`)), t;
		},
	},
	aae = { ignoreUnknownFields: !1 },
	oae = {
		emitDefaultValues: !1,
		enumAsInteger: !1,
		useProtoFieldName: !1,
		prettySpaces: 0,
	};
function sae(e) {
	return e ? Object.assign(Object.assign({}, aae), e) : aae;
}
function cae(e) {
	return e ? Object.assign(Object.assign({}, oae), e) : oae;
}
function lae(e) {
	let t = e(dae, fae);
	return {
		makeReadOptions: sae,
		makeWriteOptions: cae,
		readMessage(e, t, n, r) {
			if (t == null || Array.isArray(t) || typeof t != `object`)
				throw Error(
					`cannot decode message ${e.typeName} from JSON: ${this.debug(t)}`,
				);
			r ??= new e();
			let i = {};
			for (let [a, o] of Object.entries(t)) {
				let t = e.fields.findJsonName(a);
				if (!t) {
					if (!n.ignoreUnknownFields)
						throw Error(
							`cannot decode message ${e.typeName} from JSON: key "${a}" is unknown`,
						);
					continue;
				}
				let s = t.localName,
					c = r;
				if (t.oneof) {
					if (o === null && t.kind == `scalar`) continue;
					let n = i[t.oneof.localName];
					if (n)
						throw Error(
							`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${t.oneof.name}" present: "${n}", "${a}"`,
						);
					(i[t.oneof.localName] = a),
						(c = c[t.oneof.localName] = { case: s }),
						(s = `value`);
				}
				if (t.repeated) {
					if (o === null) continue;
					if (!Array.isArray(o))
						throw Error(
							`cannot decode field ${e.typeName}.${t.name} from JSON: ${this.debug(o)}`,
						);
					let r = c[s];
					for (let i of o) {
						if (i === null)
							throw Error(
								`cannot decode field ${e.typeName}.${t.name} from JSON: ${this.debug(i)}`,
							);
						let a;
						switch (t.kind) {
							case `message`:
								a = t.T.fromJson(i, n);
								break;
							case `enum`:
								if (((a = $l(t.T, i, n.ignoreUnknownFields)), a === void 0))
									continue;
								break;
							case `scalar`:
								try {
									a = Ql(t.T, i);
								} catch (n) {
									let r = `cannot decode field ${e.typeName}.${t.name} from JSON: ${this.debug(i)}`;
									throw (
										(n instanceof Error &&
											n.message.length > 0 &&
											(r += `: ${n.message}`),
										Error(r))
									);
								}
								break;
						}
						r.push(a);
					}
				} else if (t.kind == `map`) {
					if (o === null) continue;
					if (Array.isArray(o) || typeof o != `object`)
						throw Error(
							`cannot decode field ${e.typeName}.${t.name} from JSON: ${this.debug(o)}`,
						);
					let r = c[s];
					for (let [i, a] of Object.entries(o)) {
						if (a === null)
							throw Error(
								`cannot decode field ${e.typeName}.${t.name} from JSON: map value null`,
							);
						let s;
						switch (t.V.kind) {
							case `message`:
								s = t.V.T.fromJson(a, n);
								break;
							case `enum`:
								if (((s = $l(t.V.T, a, n.ignoreUnknownFields)), s === void 0))
									continue;
								break;
							case `scalar`:
								try {
									s = Ql(t.V.T, a);
								} catch (n) {
									let r = `cannot decode map value for field ${e.typeName}.${t.name} from JSON: ${this.debug(o)}`;
									throw (
										(n instanceof Error &&
											n.message.length > 0 &&
											(r += `: ${n.message}`),
										Error(r))
									);
								}
								break;
						}
						try {
							r[
								Ql(
									t.K,
									t.K == Tl.BOOL
										? i == `true`
											? !0
											: i == `false`
												? !1
												: i
										: i,
								).toString()
							] = s;
						} catch (n) {
							let r = `cannot decode map key for field ${e.typeName}.${t.name} from JSON: ${this.debug(o)}`;
							throw (
								(n instanceof Error &&
									n.message.length > 0 &&
									(r += `: ${n.message}`),
								Error(r))
							);
						}
					}
				} else
					switch (t.kind) {
						case `message`:
							let r = t.T;
							if (o === null && r.typeName != `google.protobuf.Value`) {
								if (t.oneof)
									throw Error(
										`cannot decode field ${e.typeName}.${t.name} from JSON: null is invalid for oneof field "${a}"`,
									);
								continue;
							}
							c[s] instanceof A
								? c[s].fromJson(o, n)
								: ((c[s] = r.fromJson(o, n)),
									r.fieldWrapper &&
										!t.oneof &&
										(c[s] = r.fieldWrapper.unwrapField(c[s])));
							break;
						case `enum`:
							let i = $l(t.T, o, n.ignoreUnknownFields);
							i !== void 0 && (c[s] = i);
							break;
						case `scalar`:
							try {
								c[s] = Ql(t.T, o);
							} catch (n) {
								let r = `cannot decode field ${e.typeName}.${t.name} from JSON: ${this.debug(o)}`;
								throw (
									(n instanceof Error &&
										n.message.length > 0 &&
										(r += `: ${n.message}`),
									Error(r))
								);
							}
							break;
					}
			}
			return r;
		},
		writeMessage(e, n) {
			let r = e.getType(),
				i = {},
				a;
			try {
				for (let o of r.fields.byMember()) {
					let r;
					if (o.kind == `oneof`) {
						let i = e[o.localName];
						if (i.value === void 0) continue;
						if (((a = o.findField(i.case)), !a))
							throw `oneof case not found: ` + i.case;
						r = t(a, i.value, n);
					} else (a = o), (r = t(a, e[a.localName], n));
					r !== void 0 && (i[n.useProtoFieldName ? a.name : a.jsonName] = r);
				}
			} catch (e) {
				let t = a
						? `cannot encode field ${r.typeName}.${a.name} to JSON`
						: `cannot encode message ${r.typeName} to JSON`,
					n = e instanceof Error ? e.message : String(e);
				throw Error(t + (n.length > 0 ? `: ${n}` : ``));
			}
			return i;
		},
		readScalar: Ql,
		writeScalar: fae,
		debug: uae,
	};
}
function uae(e) {
	if (e === null) return `null`;
	switch (typeof e) {
		case `object`:
			return Array.isArray(e) ? `array` : `object`;
		case `string`:
			return e.length > 100 ? `string` : `"${e.split(`"`).join(`\\"`)}"`;
		default:
			return String(e);
	}
}
function Ql(e, t) {
	switch (e) {
		case Tl.DOUBLE:
		case Tl.FLOAT:
			if (t === null) return 0;
			if (t === `NaN`) return NaN;
			if (t === `Infinity`) return 1 / 0;
			if (t === `-Infinity`) return -1 / 0;
			if (
				t === `` ||
				(typeof t == `string` && t.trim().length !== t.length) ||
				(typeof t != `string` && typeof t != `number`)
			)
				break;
			let n = Number(t);
			if (Number.isNaN(n) || !Number.isFinite(n)) break;
			return e == Tl.FLOAT && yl(n), n;
		case Tl.INT32:
		case Tl.FIXED32:
		case Tl.SFIXED32:
		case Tl.SINT32:
		case Tl.UINT32:
			if (t === null) return 0;
			let r;
			if (
				(typeof t == `number`
					? (r = t)
					: typeof t == `string` &&
						t.length > 0 &&
						t.trim().length === t.length &&
						(r = Number(t)),
				r === void 0)
			)
				break;
			return e == Tl.UINT32 ? vl(r) : _l(r), r;
		case Tl.INT64:
		case Tl.SFIXED64:
		case Tl.SINT64:
			if (t === null) return Pl.zero;
			if (typeof t != `number` && typeof t != `string`) break;
			return Pl.parse(t);
		case Tl.FIXED64:
		case Tl.UINT64:
			if (t === null) return Pl.zero;
			if (typeof t != `number` && typeof t != `string`) break;
			return Pl.uParse(t);
		case Tl.BOOL:
			if (t === null) return !1;
			if (typeof t != `boolean`) break;
			return t;
		case Tl.STRING:
			if (t === null) return ``;
			if (typeof t != `string`) break;
			return t;
		case Tl.BYTES:
			if (t === null || t === ``) return new Uint8Array();
			if (typeof t != `string`) break;
			return iae.dec(t);
	}
	throw Error();
}
function $l(e, t, n) {
	if (t === null) return 0;
	switch (typeof t) {
		case `number`:
			if (Number.isInteger(t)) return t;
			break;
		case `string`:
			let r = e.findName(t);
			if (r || n) return r?.no;
			break;
	}
	throw Error(`cannot decode enum ${e.typeName} from JSON: ${uae(t)}`);
}
function dae(e, t, n, r) {
	return t === void 0
		? t
		: t === 0 && !n
			? void 0
			: r
				? t
				: e.typeName == `google.protobuf.NullValue`
					? null
					: (e.findNumber(t)?.name ?? t);
}
function fae(e, t, n) {
	if (t !== void 0)
		switch (e) {
			case Tl.INT32:
			case Tl.SFIXED32:
			case Tl.SINT32:
			case Tl.FIXED32:
			case Tl.UINT32:
				return gl(typeof t == `number`), t != 0 || n ? t : void 0;
			case Tl.FLOAT:
			case Tl.DOUBLE:
				return (
					gl(typeof t == `number`),
					Number.isNaN(t)
						? `NaN`
						: t === 1 / 0
							? `Infinity`
							: t === -1 / 0
								? `-Infinity`
								: t !== 0 || n
									? t
									: void 0
				);
			case Tl.STRING:
				return gl(typeof t == `string`), t.length > 0 || n ? t : void 0;
			case Tl.BOOL:
				return gl(typeof t == `boolean`), t || n ? t : void 0;
			case Tl.UINT64:
			case Tl.FIXED64:
			case Tl.INT64:
			case Tl.SFIXED64:
			case Tl.SINT64:
				return (
					gl(
						typeof t == `bigint` ||
							typeof t == `string` ||
							typeof t == `number`,
					),
					n || t != 0 ? t.toString(10) : void 0
				);
			case Tl.BYTES:
				return (
					gl(t instanceof Uint8Array),
					n || t.byteLength > 0 ? iae.enc(t) : void 0
				);
		}
}
function pae() {
	return lae(
		(e, t) =>
			function (n, r, i) {
				if (n.kind == `map`) {
					let a = {};
					switch (n.V.kind) {
						case `scalar`:
							for (let [e, i] of Object.entries(r)) {
								let r = t(n.V.T, i, !0);
								gl(r !== void 0), (a[e.toString()] = r);
							}
							break;
						case `message`:
							for (let [e, t] of Object.entries(r))
								a[e.toString()] = t.toJson(i);
							break;
						case `enum`:
							let o = n.V.T;
							for (let [t, n] of Object.entries(r)) {
								gl(n === void 0 || typeof n == `number`);
								let r = e(o, n, !0, i.enumAsInteger);
								gl(r !== void 0), (a[t.toString()] = r);
							}
							break;
					}
					return i.emitDefaultValues || Object.keys(a).length > 0 ? a : void 0;
				} else if (n.repeated) {
					let a = [];
					switch (n.kind) {
						case `scalar`:
							for (let e = 0; e < r.length; e++) a.push(t(n.T, r[e], !0));
							break;
						case `enum`:
							for (let t = 0; t < r.length; t++)
								a.push(e(n.T, r[t], !0, i.enumAsInteger));
							break;
						case `message`:
							for (let e = 0; e < r.length; e++)
								a.push(Il(n.T, r[e]).toJson(i));
							break;
					}
					return i.emitDefaultValues || a.length > 0 ? a : void 0;
				} else
					switch (n.kind) {
						case `scalar`:
							return t(n.T, r, !!n.oneof || n.opt || i.emitDefaultValues);
						case `enum`:
							return e(
								n.T,
								r,
								!!n.oneof || n.opt || i.emitDefaultValues,
								i.enumAsInteger,
							);
						case `message`:
							return r === void 0 ? void 0 : Il(n.T, r).toJson(i);
					}
			},
	);
}
function mae() {
	return {
		setEnumType: xl,
		initPartial(e, t) {
			if (e === void 0) return;
			let n = t.getType();
			for (let r of n.fields.byMember()) {
				let n = r.localName,
					i = t,
					a = e;
				if (a[n] !== void 0)
					switch (r.kind) {
						case `oneof`:
							let e = a[n].case;
							if (e === void 0) continue;
							let t = r.findField(e),
								o = a[n].value;
							t && t.kind == `message` && !(o instanceof t.T)
								? (o = new t.T(o))
								: t && t.kind === `scalar` && t.T === Tl.BYTES && (o = tu(o)),
								(i[n] = { case: e, value: o });
							break;
						case `scalar`:
						case `enum`:
							let s = a[n];
							r.T === Tl.BYTES && (s = r.repeated ? s.map(tu) : tu(s)),
								(i[n] = s);
							break;
						case `map`:
							switch (r.V.kind) {
								case `scalar`:
								case `enum`:
									if (r.V.T === Tl.BYTES)
										for (let [e, t] of Object.entries(a[n])) i[n][e] = tu(t);
									else Object.assign(i[n], a[n]);
									break;
								case `message`:
									let e = r.V.T;
									for (let t of Object.keys(a[n])) {
										let r = a[n][t];
										e.fieldWrapper || (r = new e(r)), (i[n][t] = r);
									}
									break;
							}
							break;
						case `message`:
							let c = r.T;
							if (r.repeated)
								i[n] = a[n].map((e) => (e instanceof c ? e : new c(e)));
							else if (a[n] !== void 0) {
								let e = a[n];
								c.fieldWrapper
									? c.typeName === `google.protobuf.BytesValue`
										? (i[n] = tu(e))
										: (i[n] = e)
									: (i[n] = e instanceof c ? e : new c(e));
							}
							break;
					}
			}
		},
		equals(e, t, n) {
			return t === n
				? !0
				: !t || !n
					? !1
					: e.fields.byMember().every((e) => {
							let r = t[e.localName],
								i = n[e.localName];
							if (e.repeated) {
								if (r.length !== i.length) return !1;
								switch (e.kind) {
									case `message`:
										return r.every((t, n) => e.T.equals(t, i[n]));
									case `scalar`:
										return r.every((t, n) => Ll(e.T, t, i[n]));
									case `enum`:
										return r.every((e, t) => Ll(Tl.INT32, e, i[t]));
								}
								throw Error(`repeated cannot contain ${e.kind}`);
							}
							switch (e.kind) {
								case `message`:
									return e.T.equals(r, i);
								case `enum`:
									return Ll(Tl.INT32, r, i);
								case `scalar`:
									return Ll(e.T, r, i);
								case `oneof`:
									if (r.case !== i.case) return !1;
									let t = e.findField(r.case);
									if (t === void 0) return !0;
									switch (t.kind) {
										case `message`:
											return t.T.equals(r.value, i.value);
										case `enum`:
											return Ll(Tl.INT32, r.value, i.value);
										case `scalar`:
											return Ll(t.T, r.value, i.value);
									}
									throw Error(`oneof cannot contain ${t.kind}`);
								case `map`:
									let n = Object.keys(r).concat(Object.keys(i));
									switch (e.V.kind) {
										case `message`:
											let t = e.V.T;
											return n.every((e) => t.equals(r[e], i[e]));
										case `enum`:
											return n.every((e) => Ll(Tl.INT32, r[e], i[e]));
										case `scalar`:
											let a = e.V.T;
											return n.every((e) => Ll(a, r[e], i[e]));
									}
									break;
							}
						});
		},
		clone(e) {
			let t = e.getType(),
				n = new t(),
				r = n;
			for (let n of t.fields.byMember()) {
				let t = e[n.localName],
					i;
				if (n.repeated) i = t.map(eu);
				else if (n.kind == `map`) {
					i = r[n.localName];
					for (let [e, n] of Object.entries(t)) i[e] = eu(n);
				} else
					i =
						n.kind == `oneof`
							? n.findField(t.case)
								? { case: t.case, value: eu(t.value) }
								: { case: void 0 }
							: eu(t);
				r[n.localName] = i;
			}
			return n;
		},
	};
}
function eu(e) {
	if (e === void 0) return e;
	if (e instanceof A) return e.clone();
	if (e instanceof Uint8Array) {
		let t = new Uint8Array(e.byteLength);
		return t.set(e), t;
	}
	return e;
}
function tu(e) {
	return e instanceof Uint8Array ? e : new Uint8Array(e);
}
var hae = class {
	constructor(e, t) {
		(this._fields = e), (this._normalizer = t);
	}
	findJsonName(e) {
		if (!this.jsonNames) {
			let e = {};
			for (let t of this.list()) e[t.jsonName] = e[t.name] = t;
			this.jsonNames = e;
		}
		return this.jsonNames[e];
	}
	find(e) {
		if (!this.numbers) {
			let e = {};
			for (let t of this.list()) e[t.no] = t;
			this.numbers = e;
		}
		return this.numbers[e];
	}
	list() {
		return (this.all ||= this._normalizer(this._fields)), this.all;
	}
	byNumber() {
		return (
			(this.numbersAsc ||= this.list()
				.concat()
				.sort((e, t) => e.no - t.no)),
			this.numbersAsc
		);
	}
	byMember() {
		if (!this.members) {
			this.members = [];
			let e = this.members,
				t;
			for (let n of this.list())
				n.oneof ? n.oneof !== t && ((t = n.oneof), e.push(t)) : e.push(n);
		}
		return this.members;
	}
};
function nu(e, t) {
	let n = vae(e);
	return t ? n : Cae(Sae(n));
}
function gae(e) {
	return nu(e, !1);
}
var _ae = vae;
function vae(e) {
	let t = !1,
		n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e.charAt(r);
		switch (i) {
			case `_`:
				t = !0;
				break;
			case `0`:
			case `1`:
			case `2`:
			case `3`:
			case `4`:
			case `5`:
			case `6`:
			case `7`:
			case `8`:
			case `9`:
				n.push(i), (t = !1);
				break;
			default:
				t && ((t = !1), (i = i.toUpperCase())), n.push(i);
				break;
		}
	}
	return n.join(``);
}
var yae = new Set([`constructor`, `toString`, `toJSON`, `valueOf`]),
	bae = new Set([
		`getType`,
		`clone`,
		`equals`,
		`fromBinary`,
		`fromJson`,
		`fromJsonString`,
		`toBinary`,
		`toJson`,
		`toJsonString`,
		`toObject`,
	]),
	xae = (e) => `${e}$`,
	Sae = (e) => (bae.has(e) ? xae(e) : e),
	Cae = (e) => (yae.has(e) ? xae(e) : e),
	wae = class {
		constructor(e) {
			(this.kind = `oneof`),
				(this.repeated = !1),
				(this.packed = !1),
				(this.opt = !1),
				(this.default = void 0),
				(this.fields = []),
				(this.name = e),
				(this.localName = gae(e));
		}
		addField(e) {
			gl(e.oneof === this, `field ${e.name} not one of ${this.name}`),
				this.fields.push(e);
		}
		findField(e) {
			if (!this._lookup) {
				this._lookup = Object.create(null);
				for (let e = 0; e < this.fields.length; e++)
					this._lookup[this.fields[e].localName] = this.fields[e];
			}
			return this._lookup[e];
		}
	},
	ru = wl(
		`proto3`,
		pae(),
		rae(),
		Object.assign(Object.assign({}, mae()), {
			newFieldList(e) {
				return new hae(e, Tae);
			},
			initFields(e) {
				for (let t of e.getType().fields.byMember()) {
					if (t.opt) continue;
					let n = t.localName,
						r = e;
					if (t.repeated) {
						r[n] = [];
						continue;
					}
					switch (t.kind) {
						case `oneof`:
							r[n] = { case: void 0 };
							break;
						case `enum`:
							r[n] = 0;
							break;
						case `map`:
							r[n] = {};
							break;
						case `scalar`:
							r[n] = Rl(t.T);
							break;
						case `message`:
							break;
					}
				}
			},
		}),
	);
function Tae(e) {
	let t = [],
		n;
	for (let r of typeof e == `function` ? e() : e) {
		let e = r;
		if (
			((e.localName = nu(r.name, r.oneof !== void 0)),
			(e.jsonName = r.jsonName ?? _ae(r.name)),
			(e.repeated = r.repeated ?? !1),
			(e.packed =
				r.packed ??
				(r.kind == `enum` ||
					(r.kind == `scalar` && r.T != Tl.BYTES && r.T != Tl.STRING))),
			r.oneof !== void 0)
		) {
			let t = typeof r.oneof == `string` ? r.oneof : r.oneof.name;
			(!n || n.name != t) && (n = new wae(t)), (e.oneof = n), n.addField(e);
		}
		t.push(e);
	}
	return t;
}
function Eae() {
	return Object.assign(Object.assign({}, Ul()), {
		writeMessage(e, t, n) {
			let r = e.getType(),
				i;
			try {
				for (i of r.fields.byNumber()) {
					let a,
						o = i.repeated,
						s = i.localName;
					if (i.oneof) {
						let t = e[i.oneof.localName];
						if (t.case !== s) continue;
						a = t.value;
					} else if (((a = e[s]), a === void 0 && !i.oneof && !i.opt))
						throw Error(
							`cannot encode field ${r.typeName}.${i.name} to binary: required field not set`,
						);
					switch (i.kind) {
						case `scalar`:
						case `enum`:
							let e = i.kind == `enum` ? Tl.INT32 : i.T;
							if (o)
								if (i.packed) Yl(t, e, i.no, a);
								else for (let n of a) Jl(t, e, i.no, n, !0);
							else a !== void 0 && Jl(t, e, i.no, a, !0);
							break;
						case `message`:
							if (o) for (let e of a) ql(t, n, i.T, i.no, e);
							else ql(t, n, i.T, i.no, a);
							break;
						case `map`:
							for (let [e, r] of Object.entries(a)) Kl(t, n, i, e, r);
							break;
					}
				}
			} catch (e) {
				let t = i
						? `cannot encode field ${r.typeName}.${i?.name} to binary`
						: `cannot encode message ${r.typeName} to binary`,
					n = e instanceof Error ? e.message : String(e);
				throw Error(t + (n.length > 0 ? `: ${n}` : ``));
			}
			return n.writeUnknownFields && this.writeUnknownFields(e, t), t;
		},
	});
}
function Dae() {
	return lae(
		(e, t) =>
			function (n, r, i) {
				if (n.kind == `map`) {
					let a = {};
					switch (n.V.kind) {
						case `scalar`:
							for (let [e, i] of Object.entries(r)) {
								let r = t(n.V.T, i, !0);
								gl(r !== void 0), (a[e.toString()] = r);
							}
							break;
						case `message`:
							for (let [e, t] of Object.entries(r))
								a[e.toString()] = t.toJson(i);
							break;
						case `enum`:
							let o = n.V.T;
							for (let [t, n] of Object.entries(r)) {
								gl(n === void 0 || typeof n == `number`);
								let r = e(o, n, !0, i.enumAsInteger);
								gl(r !== void 0), (a[t.toString()] = r);
							}
							break;
					}
					return i.emitDefaultValues || Object.keys(a).length > 0 ? a : void 0;
				} else if (n.repeated) {
					let a = [];
					switch (n.kind) {
						case `scalar`:
							for (let e = 0; e < r.length; e++) a.push(t(n.T, r[e], !0));
							break;
						case `enum`:
							for (let t = 0; t < r.length; t++)
								a.push(e(n.T, r[t], !0, i.enumAsInteger));
							break;
						case `message`:
							for (let e = 0; e < r.length; e++) a.push(r[e].toJson(i));
							break;
					}
					return i.emitDefaultValues || a.length > 0 ? a : void 0;
				} else {
					if (r === void 0) {
						if (!n.oneof && !n.opt) throw `required field not set`;
						return;
					}
					switch (n.kind) {
						case `scalar`:
							return t(n.T, r, !0);
						case `enum`:
							return e(n.T, r, !0, i.enumAsInteger);
						case `message`:
							return Il(n.T, r).toJson(i);
					}
				}
			},
	);
}
var j = wl(
	`proto2`,
	Dae(),
	Eae(),
	Object.assign(Object.assign({}, mae()), {
		newFieldList(e) {
			return new hae(e, Oae);
		},
		initFields(e) {
			for (let t of e.getType().fields.byMember()) {
				let n = t.localName,
					r = e;
				if (t.repeated) {
					r[n] = [];
					continue;
				}
				switch (t.kind) {
					case `oneof`:
						r[n] = { case: void 0 };
						break;
					case `map`:
						r[n] = {};
						break;
					case `scalar`:
					case `enum`:
					case `message`:
						break;
				}
			}
		},
	}),
);
function Oae(e) {
	let t = [],
		n;
	for (let r of typeof e == `function` ? e() : e) {
		let e = r;
		if (
			((e.localName = nu(r.name, r.oneof !== void 0)),
			(e.jsonName = r.jsonName ?? _ae(r.name)),
			(e.repeated = r.repeated ?? !1),
			(e.packed = r.packed ?? !1),
			r.oneof !== void 0)
		) {
			let t = typeof r.oneof == `string` ? r.oneof : r.oneof.name;
			(!n || n.name != t) && (n = new wae(t)), (e.oneof = n), n.addField(e);
		}
		t.push(e);
	}
	return t;
}
var kae = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketLoginStart`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `session`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 2, name: `hydration`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `metrics_id`, kind: `scalar`, T: 9 },
				{ no: 4, name: `requested_uuid`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 5, name: `client_version`, kind: `scalar`, T: 9 },
				{ no: 6, name: `language`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 7, name: `prefetch`, kind: `scalar`, T: 9, opt: !0 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	Aae = {};
function jae(e, ...t) {
	(Aae[e] || []).map((e) => e(...t));
}
var iu, au;
function Mae() {
	return iu;
}
function ou() {
	return au;
}
function Nae(e) {
	if (
		((iu = document.getElementById(e) || e || document.querySelector(`canvas`)),
		!iu)
	)
		throw Error(`You must provide a canvas element for the game`);
	return (
		(au = iu.getContext(`2d`)),
		(au.imageSmoothingEnabled = !1),
		jae(`init`),
		{ canvas: iu, context: au }
	);
}
var su = class e {
	constructor({ spriteSheet: e, frames: t, frameRate: n, loop: r = !0 }) {
		(this.spriteSheet = e),
			(this.frames = t),
			(this.frameRate = n),
			(this.loop = r);
		let { width: i, height: a, margin: o = 0 } = e.frame;
		(this.width = i),
			(this.height = a),
			(this.margin = o),
			(this._f = 0),
			(this._a = 0);
	}
	clone() {
		return new e(this);
	}
	reset() {
		(this._f = 0), (this._a = 0);
	}
	update(e = 1 / 60) {
		if (!(!this.loop && this._f == this.frames.length - 1))
			for (this._a += e; this._a * this.frameRate >= 1; )
				(this._f = ++this._f % this.frames.length),
					(this._a -= 1 / this.frameRate);
	}
	render({
		x: e,
		y: t,
		width: n = this.width,
		height: r = this.height,
		context: i = ou(),
	}) {
		let a = (this.frames[this._f] / this.spriteSheet._f) | 0,
			o = (this.frames[this._f] % this.spriteSheet._f) | 0;
		i.drawImage(
			this.spriteSheet.image,
			o * this.width + (o * 2 + 1) * this.margin,
			a * this.height + (a * 2 + 1) * this.margin,
			this.width,
			this.height,
			e,
			t,
			n,
			r,
		);
	}
};
function cu() {
	return new su(...arguments);
}
(cu.prototype = su.prototype), (cu.class = su);
function Pae(e, t) {
	let n = Math.sin(t),
		r = Math.cos(t);
	return { x: e.x * r - e.y * n, y: e.x * n + e.y * r };
}
function Fae(e, t, n) {
	return Math.min(Math.max(e, n), t);
}
function Iae(e, t) {
	return e.rotation || t.rotation
		? null
		: (([e, t] = [e, t].map((e) => Lae(e))),
			e.x < t.x + t.width &&
				e.x + e.width > t.x &&
				e.y < t.y + t.height &&
				e.y + e.height > t.y);
}
function Lae(e) {
	let { x: t = 0, y: n = 0, width: r, height: i } = e.world || e;
	return (
		e.mapwidth && ((r = e.mapwidth), (i = e.mapheight)),
		e.anchor && ((t -= r * e.anchor.x), (n -= i * e.anchor.y)),
		r < 0 && ((t += r), (r *= -1)),
		i < 0 && ((n += i), (i *= -1)),
		{ x: t, y: n, width: r, height: i }
	);
}
var lu = class e {
	constructor(e = 0, t = 0, n = {}) {
		(this.x = e),
			(this.y = t),
			n._c && (this.clamp(n._a, n._b, n._d, n._e), (this.x = e), (this.y = t));
	}
	add(t) {
		return new e(this.x + t.x, this.y + t.y, this);
	}
	subtract(t) {
		return new e(this.x - t.x, this.y - t.y, this);
	}
	scale(t) {
		return new e(this.x * t, this.y * t);
	}
	normalize(t = this.length()) {
		return new e(this.x / t, this.y / t);
	}
	dot(e) {
		return this.x * e.x + this.y * e.y;
	}
	length() {
		return Math.hypot(this.x, this.y);
	}
	distance(e) {
		return Math.hypot(this.x - e.x, this.y - e.y);
	}
	angle(e) {
		return Math.acos(this.dot(e) / (this.length() * e.length()));
	}
	clamp(e, t, n, r) {
		(this._c = !0), (this._a = e), (this._b = t), (this._d = n), (this._e = r);
	}
	get x() {
		return this._x;
	}
	get y() {
		return this._y;
	}
	set x(e) {
		this._x = this._c ? Fae(this._a, this._d, e) : e;
	}
	set y(e) {
		this._y = this._c ? Fae(this._b, this._e, e) : e;
	}
};
function uu() {
	return new lu(...arguments);
}
(uu.prototype = lu.prototype), (uu.class = lu);
var Rae = class {
		constructor(e) {
			return this.init(e);
		}
		init(e = {}) {
			(this.position = uu()),
				(this.velocity = uu()),
				(this.acceleration = uu()),
				(this.ttl = 1 / 0),
				Object.assign(this, e);
		}
		update(e) {
			this.advance(e);
		}
		advance(e) {
			let t = this.acceleration;
			e && (t = t.scale(e)), (this.velocity = this.velocity.add(t));
			let n = this.velocity;
			e && (n = n.scale(e)),
				(this.position = this.position.add(n)),
				this._pc(),
				this.ttl--;
		}
		get dx() {
			return this.velocity.x;
		}
		get dy() {
			return this.velocity.y;
		}
		set dx(e) {
			this.velocity.x = e;
		}
		set dy(e) {
			this.velocity.y = e;
		}
		get ddx() {
			return this.acceleration.x;
		}
		get ddy() {
			return this.acceleration.y;
		}
		set ddx(e) {
			this.acceleration.x = e;
		}
		set ddy(e) {
			this.acceleration.y = e;
		}
		isAlive() {
			return this.ttl > 0;
		}
		_pc() {}
	},
	du = () => {},
	zae = `position:absolute;width:1px;height:1px;overflow:hidden;`;
function fu(e, t) {
	let n = t.parentNode;
	if ((e.setAttribute(`data-kontra`, ``), n)) {
		let r = n.querySelector(`[data-kontra]:last-of-type`) || t;
		n.insertBefore(e, r.nextSibling);
	} else document.body.appendChild(e);
}
var pu = class extends Rae {
	init({
		width: e = 0,
		height: t = 0,
		context: n = ou(),
		render: r = this.draw,
		update: i = this.advance,
		children: a = [],
		anchor: o = { x: 0, y: 0 },
		sx: s = 0,
		sy: c = 0,
		opacity: l = 1,
		rotation: u = 0,
		scaleX: d = 1,
		scaleY: f = 1,
		...p
	} = {}) {
		(this.children = []),
			super.init({
				width: e,
				height: t,
				context: n,
				anchor: o,
				sx: s,
				sy: c,
				opacity: l,
				rotation: u,
				scaleX: d,
				scaleY: f,
				...p,
			}),
			(this._di = !0),
			this._uw(),
			a.map((e) => this.addChild(e)),
			(this._rf = r),
			(this._uf = i);
	}
	update(e) {
		this._uf(e), this.children.map((t) => t.update && t.update(e));
	}
	render(e) {
		let t = this.context;
		t.save(),
			(this.x || this.y) && t.translate(this.x, this.y),
			this.rotation && t.rotate(this.rotation),
			(this.sx || this.sy) && t.translate(-this.sx, -this.sy),
			(this.scaleX != 1 || this.scaleY != 1) &&
				t.scale(this.scaleX, this.scaleY);
		let n = -this.width * this.anchor.x,
			r = -this.height * this.anchor.y;
		(n || r) && t.translate(n, r),
			(this.context.globalAlpha = this.opacity),
			this._rf(),
			(n || r) && t.translate(-n, -r);
		let i = this.children;
		e && (i = i.filter(e)), i.map((e) => e.render && e.render()), t.restore();
	}
	draw() {}
	_pc(e, t) {
		this._uw(), this.children.map((e) => e._pc());
	}
	get x() {
		return this.position.x;
	}
	get y() {
		return this.position.y;
	}
	set x(e) {
		(this.position.x = e), this._pc();
	}
	set y(e) {
		(this.position.y = e), this._pc();
	}
	get width() {
		return this._w;
	}
	set width(e) {
		(this._w = e), this._pc();
	}
	get height() {
		return this._h;
	}
	set height(e) {
		(this._h = e), this._pc();
	}
	_uw() {
		if (!this._di) return;
		let {
			_wx: e = 0,
			_wy: t = 0,
			_wo: n = 1,
			_wr: r = 0,
			_wsx: i = 1,
			_wsy: a = 1,
		} = this.parent || {};
		(this._wx = this.x),
			(this._wy = this.y),
			(this._ww = this.width),
			(this._wh = this.height),
			(this._wo = n * this.opacity),
			(this._wr = r + this.rotation);
		let { x: o, y: s } = Pae({ x: this.x, y: this.y }, r);
		(this._wx = o),
			(this._wy = s),
			(this._wsx = i * this.scaleX),
			(this._wsy = a * this.scaleY),
			(this._wx = this.x * i),
			(this._wy = this.y * a),
			(this._ww = this.width * this._wsx),
			(this._wh = this.height * this._wsy),
			(this._wx += e),
			(this._wy += t);
	}
	get world() {
		return {
			x: this._wx,
			y: this._wy,
			width: this._ww,
			height: this._wh,
			opacity: this._wo,
			rotation: this._wr,
			scaleX: this._wsx,
			scaleY: this._wsy,
		};
	}
	addChild(e, { absolute: t = !1 } = {}) {
		this.children.push(e), (e.parent = this), (e._pc = e._pc || du), e._pc();
	}
	removeChild(e) {
		let t = this.children.indexOf(e);
		t !== -1 && (this.children.splice(t, 1), (e.parent = null), e._pc());
	}
	get opacity() {
		return this._opa;
	}
	set opacity(e) {
		(this._opa = e), this._pc();
	}
	get rotation() {
		return this._rot;
	}
	set rotation(e) {
		(this._rot = e), this._pc();
	}
	setScale(e, t = e) {
		(this.scaleX = e), (this.scaleY = t);
	}
	get scaleX() {
		return this._scx;
	}
	set scaleX(e) {
		(this._scx = e), this._pc();
	}
	get scaleY() {
		return this._scy;
	}
	set scaleY(e) {
		(this._scy = e), this._pc();
	}
};
function mu() {
	return new pu(...arguments);
}
(mu.prototype = pu.prototype), (mu.class = pu);
var hu = class extends mu.class {
	init({
		image: e,
		width: t = e ? e.width : void 0,
		height: n = e ? e.height : void 0,
		...r
	} = {}) {
		super.init({ image: e, width: t, height: n, ...r });
	}
	get animations() {
		return this._a;
	}
	set animations(e) {
		let t, n;
		for (t in ((this._a = {}), e))
			(this._a[t] = e[t].clone()), (n ||= this._a[t]);
		(this.currentAnimation = n),
			(this.width = this.width || n.width),
			(this.height = this.height || n.height);
	}
	playAnimation(e) {
		(this.currentAnimation = this.animations[e]),
			this.currentAnimation.loop || this.currentAnimation.reset();
	}
	advance(e) {
		super.advance(e), this.currentAnimation && this.currentAnimation.update(e);
	}
	draw() {
		this.image &&
			this.context.drawImage(
				this.image,
				0,
				0,
				this.image.width,
				this.image.height,
			),
			this.currentAnimation &&
				this.currentAnimation.render({
					x: 0,
					y: 0,
					width: this.width,
					height: this.height,
					context: this.context,
				}),
			this.color &&
				((this.context.fillStyle = this.color),
				this.context.fillRect(0, 0, this.width, this.height));
	}
};
function gu() {
	return new hu(...arguments);
}
(gu.prototype = hu.prototype), (gu.class = hu);
var Bae = /(\d+)(\w+)/;
function Vae(e) {
	let t = e.match(Bae),
		n = +t[1];
	return { size: n, unit: t[2], computed: n };
}
var _u = class extends mu.class {
	init({
		text: e = ``,
		textAlign: t = ``,
		lineHeight: n = 1,
		font: r = ou().font,
		...i
	} = {}) {
		(e = `` + e),
			super.init({ text: e, textAlign: t, lineHeight: n, font: r, ...i }),
			this._p();
	}
	get width() {
		return this._w;
	}
	set width(e) {
		(this._d = !0), (this._w = e), (this._fw = e);
	}
	get text() {
		return this._t;
	}
	set text(e) {
		(this._d = !0), (this._t = e);
	}
	get font() {
		return this._f;
	}
	set font(e) {
		(this._d = !0), (this._f = e), (this._fs = Vae(e).computed);
	}
	get lineHeight() {
		return this._lh;
	}
	set lineHeight(e) {
		(this._d = !0), (this._lh = e);
	}
	render() {
		this._d && this._p(), super.render();
	}
	_p() {
		(this._s = []), (this._d = !1);
		let e = this.context;
		if (((e.font = this.font), !this._s.length && this._fw)) {
			let t = this.text.split(` `),
				n = 0,
				r = 2;
			for (; r <= t.length; r++) {
				let i = t.slice(n, r).join(` `);
				e.measureText(i).width > this._fw &&
					(this._s.push(t.slice(n, r - 1).join(` `)), (n = r - 1));
			}
			this._s.push(t.slice(n, r).join(` `));
		}
		if (
			!this._s.length &&
			this.text.includes(`
`)
		) {
			let t = 0;
			this.text
				.split(`
`)
				.map((n) => {
					this._s.push(n), (t = Math.max(t, e.measureText(n).width));
				}),
				(this._w = this._fw || t);
		}
		this._s.length ||
			(this._s.push(this.text),
			(this._w = this._fw || e.measureText(this.text).width)),
			(this.height =
				this._fs + (this._s.length - 1) * this._fs * this.lineHeight),
			this._uw();
	}
	draw() {
		let e = 0,
			t = this.textAlign,
			n = this.context;
		(t = this.textAlign || (n.canvas.dir === `rtl` ? `right` : `left`)),
			(e =
				t === `right` ? this.width : t === `center` ? (this.width / 2) | 0 : 0),
			this._s.map((r, i) => {
				(n.textBaseline = `top`),
					(n.textAlign = t),
					(n.fillStyle = this.color),
					(n.font = this.font),
					n.fillText(r, e, this._fs * this.lineHeight * i);
			});
	}
};
function vu() {
	return new _u(...arguments);
}
(vu.prototype = _u.prototype), (vu.class = _u);
var Hae = new WeakMap();
function Uae(...e) {
	e.map((e) => {
		let t = e.context ? e.context.canvas : Mae(),
			n = Hae.get(t);
		if (!n)
			throw ReferenceError(
				`Pointer events not initialized for the objects canvas`,
			);
		e._r ||
			((e._r = e.render),
			(e.render = function () {
				n._cf.push(this), this._r();
			}),
			n._o.push(e));
	});
}
var yu = class extends gu.class {
	init({ padX: e = 0, padY: t = 0, text: n, onDown: r, onUp: i, ...a } = {}) {
		super.init({ padX: e, padY: t, ...a }),
			(this.textNode = vu({ ...n, context: this.context })),
			this.width ||
				((this.width = this.textNode.width),
				(this.height = this.textNode.height)),
			Uae(this),
			this.addChild(this.textNode),
			(this._od = r || du),
			(this._ou = i || du);
		let o = (this._dn = document.createElement(`button`));
		(o.style = zae),
			(o.textContent = this.text),
			o.addEventListener(`focus`, () => this.focus()),
			o.addEventListener(`blur`, () => this.blur()),
			o.addEventListener(`keydown`, (e) => this._kd(e)),
			o.addEventListener(`keyup`, (e) => this._ku(e)),
			fu(o, this.context.canvas),
			this._uw(),
			this._p();
	}
	get text() {
		return this.textNode.text;
	}
	set text(e) {
		(this._d = !0), (this.textNode.text = e);
	}
	destroy() {
		this._dn.remove();
	}
	_p() {
		this.text !== this._dn.textContent && (this._dn.textContent = this.text),
			this.textNode._p();
		let e = this.textNode.width + this.padX * 2,
			t = this.textNode.height + this.padY * 2;
		(this.width = Math.max(e, this.width)),
			(this.height = Math.max(t, this.height)),
			this._uw();
	}
	render() {
		this._d && this._p(), super.render();
	}
	enable() {
		(this.disabled = this._dn.disabled = !1), this.onEnable();
	}
	disable() {
		(this.disabled = this._dn.disabled = !0), this.onDisable();
	}
	focus() {
		this.disabled ||
			((this.focused = !0),
			document.activeElement != this._dn && this._dn.focus(),
			this.onFocus());
	}
	blur() {
		(this.focused = !1),
			document.activeElement == this._dn && this._dn.blur(),
			this.onBlur();
	}
	onOver() {
		this.disabled || (this.hovered = !0);
	}
	onOut() {
		this.hovered = !1;
	}
	onEnable() {}
	onDisable() {}
	onFocus() {}
	onBlur() {}
	onDown() {
		this.disabled || ((this.pressed = !0), this._od());
	}
	onUp() {
		this.disabled || ((this.pressed = !1), this._ou());
	}
	_kd(e) {
		(e.code == `Enter` || e.code == `Space`) && this.onDown();
	}
	_ku(e) {
		(e.code == `Enter` || e.code == `Space`) && this.onUp();
	}
};
function Wae() {
	return new yu(...arguments);
}
(Wae.prototype = yu.prototype), (Wae.class = yu);
var Gae = {
		set(e, t, n) {
			return t.startsWith(`_`) || (e._d = !0), Reflect.set(e, t, n);
		},
	},
	Kae = {
		start(e) {
			return +!!e;
		},
		center() {
			return 0.5;
		},
		end(e) {
			return +!e;
		},
	},
	bu = class extends mu.class {
		init({
			flow: e = `column`,
			align: t = `start`,
			justify: n = `start`,
			colGap: r = 0,
			rowGap: i = 0,
			numCols: a = 1,
			dir: o = ``,
			breakpoints: s = [],
			...c
		} = {}) {
			return (
				super.init({
					flow: e,
					align: t,
					justify: n,
					colGap: r,
					rowGap: i,
					numCols: a,
					dir: o,
					breakpoints: s,
					...c,
				}),
				this._p(),
				new Proxy(this, Gae)
			);
		}
		addChild(e) {
			(this._d = !0), super.addChild(e);
		}
		removeChild(e) {
			(this._d = !0), super.removeChild(e);
		}
		render() {
			this._d && this._p(), super.render();
		}
		destroy() {
			this.children.map((e) => e.destroy && e.destroy());
		}
		_p() {
			(this._d = !1),
				this.breakpoints.map((e) => {
					e.metric.call(this) &&
						this._b !== e &&
						((this._b = e), e.callback.call(this));
				});
			let e = (this._g = []),
				t = (this._cw = []),
				n = (this._rh = []),
				r = this.children,
				i = (this._nc =
					this.flow === `column`
						? 1
						: this.flow === `row`
							? r.length
							: this.numCols),
				a = 0,
				o = 0;
			for (let s = 0, c; (c = r[s]); s++) {
				(e[a] = e[a] || []),
					c._p && c._p(),
					(n[a] = Math.max(n[a] || 0, c.height));
				let r = c.colSpan || 1,
					s = r;
				do (t[o] = Math.max(t[o] || 0, c.width / s)), (e[a][o] = c);
				while (s + o++ <= i && --r);
				o >= i && ((o = 0), a++);
			}
			for (; o > 0 && o < i; ) e[a][o++] = !1;
			let s = e.length,
				c = [].concat(this.colGap),
				l = [].concat(this.rowGap);
			this._w = t.reduce((e, t) => (e += t), 0);
			for (let e = 0; e < i - 1; e++) this._w += c[e % c.length];
			this._h = n.reduce((e, t) => (e += t), 0);
			for (let e = 0; e < s - 1; e++) this._h += l[e % l.length];
			this._uw();
			let u =
				(this.context.canvas.dir === `rtl` && !this.dir) || this.dir === `rtl`;
			(this._rtl = u),
				u &&
					((this._g = e.map((e) => e.reverse())),
					(this._cw = t.reverse()),
					(c = c.reverse()));
			let d = -this.anchor.y * this.height,
				f = [];
			this._g.map((e, r) => {
				let i = -this.anchor.x * this.width;
				e.map((e, a) => {
					if (e && !f.includes(e)) {
						f.push(e);
						let o = Kae[e.justifySelf || this.justify](this._rtl),
							s = Kae[e.alignSelf || this.align](),
							l = e.colSpan || 1,
							u = t[a];
						if (l > 1 && a + l <= this._nc)
							for (let e = 1; e < l; e++) u += t[a + e] + c[(a + e) % c.length];
						let p = u * o,
							m = n[r] * s,
							h = 0,
							g = 0,
							{ width: _, height: v } = e;
						e.anchor && ((h = e.anchor.x), (g = e.anchor.y)),
							o === 0
								? (p += _ * h)
								: o === 0.5
									? (p += (h < 0.5 ? -1 : h === 0.5 ? 0 : 1) * _ * o)
									: (p -= _ * (1 - h)),
							s === 0
								? (m += v * g)
								: s === 0.5
									? (m += (g < 0.5 ? -1 : g === 0.5 ? 0 : 1) * v * s)
									: (m -= v * (1 - g)),
							(e.x = i + p),
							(e.y = d + m);
					}
					i += t[a] + c[a % c.length];
				}),
					(d += n[r] + l[r % l.length]);
			});
		}
	};
function xu() {
	return new bu(...arguments);
}
(xu.prototype = bu.prototype), (xu.class = bu);
var Su = {},
	Cu = {},
	wu = {},
	Tu = {
		Enter: `enter`,
		Escape: `esc`,
		Space: `space`,
		ArrowLeft: `left`,
		ArrowUp: `up`,
		ArrowRight: `right`,
		ArrowDown: `down`,
	};
function Eu(e = du, t) {
	e._pd && t.preventDefault(), e(t);
}
function qae(e) {
	let t = Tu[e.code],
		n = Su[t];
	(wu[t] = !0), Eu(n, e);
}
function Jae(e) {
	let t = Tu[e.code],
		n = Cu[t];
	(wu[t] = !1), Eu(n, e);
}
function Yae() {
	wu = {};
}
function Xae() {
	let e;
	for (e = 0; e < 26; e++)
		Tu[e + 65] = Tu[`Key` + String.fromCharCode(e + 65)] = String.fromCharCode(
			e + 97,
		);
	for (e = 0; e < 10; e++) Tu[48 + e] = Tu[`Digit` + e] = `` + e;
	window.addEventListener(`keydown`, qae),
		window.addEventListener(`keyup`, Jae),
		window.addEventListener(`blur`, Yae);
}
function Du(e, t, { handler: n = `keydown`, preventDefault: r = !0 } = {}) {
	let i = n == `keydown` ? Su : Cu;
	(t._pd = r), [].concat(e).map((e) => (i[e] = t));
}
function Ou(e) {
	return !!wu[e];
}
var ku = class {
	constructor({ create: e, maxSize: t = 1024 } = {}) {
		let n;
		if (!e || !(n = e()) || !(n.update && n.init && n.isAlive && n.render))
			throw Error(
				`Must provide create() function which returns an object with init(), update(), render(), and isAlive() functions`,
			);
		(this._c = e), (this.objects = [e()]), (this.size = 0), (this.maxSize = t);
	}
	get(e = {}) {
		if (this.size === this.objects.length) {
			if (this.size === this.maxSize) return;
			for (let e = 0; e < this.size && this.objects.length < this.maxSize; e++)
				this.objects.push(this._c());
		}
		let t = this.objects[this.size];
		return this.size++, t.init(e), t;
	}
	getAliveObjects() {
		return this.objects.slice(0, this.size);
	}
	clear() {
		(this.size = this.objects.length = 0), this.objects.push(this._c());
	}
	update(e) {
		let t,
			n = !1;
		for (let r = this.size; r--; )
			(t = this.objects[r]),
				t.update(e),
				t.isAlive() || ((n = !0), this.size--);
		n && this.objects.sort((e, t) => t.isAlive() - e.isAlive());
	}
	render() {
		for (let e = this.size; e--; ) this.objects[e].render();
	}
};
function Au() {
	return new ku(...arguments);
}
(Au.prototype = ku.prototype), (Au.class = ku);
function ju(e, t) {
	let n = [],
		r = t.x + t.width / 2,
		i = t.y + t.height / 2,
		{ x: a, y: o, width: s, height: c } = Lae(e),
		l = e.y < i,
		u = e.y + e.height >= i;
	return (
		e.x < r && (l && n.push(0), u && n.push(2)),
		e.x + e.width >= r && (l && n.push(1), u && n.push(3)),
		n
	);
}
var Mu = class e {
	constructor({ maxDepth: e = 3, maxObjects: t = 25, bounds: n } = {}) {
		(this.maxDepth = e), (this.maxObjects = t);
		let r = Mae();
		(this.bounds = n || { x: 0, y: 0, width: r.width, height: r.height }),
			(this._b = !1),
			(this._d = 0),
			(this._o = []),
			(this._s = []),
			(this._p = null);
	}
	clear() {
		this._s.map(function (e) {
			e.clear();
		}),
			(this._b = !1),
			(this._o.length = 0);
	}
	get(e) {
		let t = new Set();
		for (; this._s.length && this._b; )
			return (
				ju(e, this.bounds).map((n) => {
					this._s[n].get(e).map((e) => t.add(e));
				}),
				Array.from(t)
			);
		return this._o.filter((t) => t !== e);
	}
	add(...e) {
		e.map((e) => {
			if (Array.isArray(e)) {
				this.add.apply(this, e);
				return;
			}
			if (this._b) {
				this._a(e);
				return;
			}
			this._o.push(e),
				this._o.length > this.maxObjects &&
					this._d < this.maxDepth &&
					(this._sp(), this._o.map((e) => this._a(e)), (this._o.length = 0));
		});
	}
	_a(e) {
		ju(e, this.bounds).map((t) => {
			this._s[t].add(e);
		});
	}
	_sp(t, n, r) {
		if (((this._b = !0), !this._s.length))
			for (
				t = (this.bounds.width / 2) | 0,
					n = (this.bounds.height / 2) | 0,
					r = 0;
				r < 4;
				r++
			)
				(this._s[r] = new e({
					bounds: {
						x: this.bounds.x + (r % 2 == 1 ? t : 0),
						y: this.bounds.y + (r >= 2 ? n : 0),
						width: t,
						height: n,
					},
					maxDepth: this.maxDepth,
					maxObjects: this.maxObjects,
				})),
					(this._s[r]._d = this._d + 1),
					(this._s[r]._p = this);
	}
};
function Nu() {
	return new Mu(...arguments);
}
(Nu.prototype = Mu.prototype), (Nu.class = Mu);
function Pu(e) {
	let t = [];
	return (
		e._dn
			? t.push(e._dn)
			: e.children &&
				e.children.map((e) => {
					t = t.concat(Pu(e));
				}),
		t
	);
}
var Fu = class extends mu.class {
	init({
		id: e,
		name: t = e,
		cullObjects: n = !0,
		cullFunction: r = Iae,
		...i
	}) {
		let a = (this._dn = document.createElement(`section`));
		(a.tabIndex = -1),
			(a.style = zae),
			(a.id = e),
			a.setAttribute(`aria-label`, t),
			super.init({ id: e, name: t, cullObjects: n, cullFunction: r, ...i }),
			fu(a, this.context.canvas);
		let o = this.context.canvas;
		(this.camera = mu({
			x: o.width / 2,
			y: o.height / 2,
			width: o.width,
			height: o.height,
			anchor: { x: 0.5, y: 0.5 },
		})),
			(this.camera._pc = () => {
				super._pc.call(this.camera),
					this.context.canvas,
					(this.camera._wx = this.camera.x * this.scaleX),
					(this.camera._wy = this.camera.y * this.scaleY);
			});
	}
	show() {
		this.hidden = this._dn.hidden = !1;
		let e = this.children.find((e) => e.focus);
		e ? e.focus() : this._dn.focus(), this.onShow();
	}
	hide() {
		(this.hidden = this._dn.hidden = !0), this.onHide();
	}
	addChild(e, t) {
		super.addChild(e, t),
			Pu(e).map((e) => {
				this._dn.appendChild(e);
			});
	}
	removeChild(e) {
		super.removeChild(e),
			Pu(e).map((e) => {
				fu(e, this.context.canvas);
			});
	}
	destroy() {
		this._dn.remove(), this.children.map((e) => e.destroy && e.destroy());
	}
	update(e) {
		this.hidden || super.update(e);
	}
	lookAt(e) {
		e = e.world || e;
		let t = e.x,
			n = e.y;
		e.scaleX && ((t /= e.scaleX), (n /= e.scaleY)),
			(this.camera.x = t),
			(this.camera.y = n),
			this._pc();
	}
	_pc() {
		super._pc(), this.camera && this.camera._pc();
	}
	render() {
		let { x: e, y: t, width: n, height: r } = this.camera;
		(this.sx = e * this.scaleX - n / 2),
			(this.sy = t * this.scaleY - r / 2),
			this.hidden ||
				super.render((e) =>
					this.cullObjects ? this.cullFunction(e, this.camera) : !0,
				);
	}
	onShow() {}
	onHide() {}
};
function Iu() {
	return new Fu(...arguments);
}
(Iu.prototype = Fu.prototype), (Iu.class = Fu);
function Zae(e) {
	if (+e === e) return e;
	let t = [],
		n = e.split(`..`),
		r = +n[0],
		i = +n[1],
		a = r;
	if (r < i) for (; a <= i; a++) t.push(a);
	else for (; a >= i; a--) t.push(a);
	return t;
}
var Lu = class {
	constructor({
		image: e,
		frameWidth: t,
		frameHeight: n,
		frameMargin: r,
		animations: i,
	} = {}) {
		if (!e) throw Error(`You must provide an Image for the SpriteSheet`);
		(this.animations = {}),
			(this.image = e),
			(this.frame = { width: t, height: n, margin: r }),
			(this._f = (e.width / t) | 0),
			this.createAnimations(i);
	}
	createAnimations(e) {
		let t, n;
		for (n in e) {
			let { frames: r, frameRate: i, loop: a } = e[n];
			if (((t = []), r === void 0))
				throw Error(`Animation ` + n + ` must provide a frames property`);
			[].concat(r).map((e) => {
				t = t.concat(Zae(e));
			}),
				(this.animations[n] = cu({
					spriteSheet: this,
					frames: t,
					frameRate: i,
					loop: a,
				}));
		}
	}
};
function Ru() {
	return new Lu(...arguments);
}
(Ru.prototype = Lu.prototype), (Ru.class = Lu);
var Qae = i((e) => {
		var t = gt();
		(e.createRoot = t.createRoot), (e.hydrateRoot = t.hydrateRoot);
	})(),
	zu = class {
		constructor() {
			(this.map = new Map()), (this.map = new Map());
		}
		get(e) {
			return this.map.get(e) ?? new Set();
		}
		set(e, t) {
			this.map.has(e) || this.map.set(e, new Set()), this.map.get(e)?.add(t);
		}
		delete(e, t) {
			this.map.get(e)?.delete(t);
		}
		deleteKey(e) {
			this.map.delete(e);
		}
		has(e, t) {
			return this.map.get(e)?.has(t) ?? !1;
		}
		hasKey(e) {
			return this.map.has(e);
		}
		clear() {
			this.map.clear();
		}
		get size() {
			return this.map.size;
		}
		get keys() {
			return this.map.keys();
		}
		get values() {
			return this.map.values();
		}
		get entries() {
			return this.map.entries();
		}
		forEach(e) {
			this.map.forEach(e);
		}
		[Symbol.iterator]() {
			return this.map.entries();
		}
	},
	Bu = (function (e) {
		return (
			(e[(e.NONE = 0)] = `NONE`),
			(e[(e.EAT = 1)] = `EAT`),
			(e[(e.DRINK = 2)] = `DRINK`),
			(e[(e.BLOCK = 3)] = `BLOCK`),
			(e[(e.BOW = 4)] = `BOW`),
			(e[(e.CHARGE = 5)] = `CHARGE`),
			e
		);
	})(Bu || {}),
	Vu = new Map();
for (let e of _n) Vu.set(e.name, e);
function Hu(e) {
	if (Vu.has(e.name))
		throw Error(`Item data for ${e.name} is already registered`);
	Vu.set(e.name, e);
}
function Uu(e) {
	Vu.delete(e);
}
var Wu = class {
		constructor(e) {
			(this.hasSubtypes = !1),
				(this.itemModifierUUID = `CB3F55D3-645C-4F38-A497-9C13A33DB5CF`),
				(this.name = e);
			let t = Vu.get(e);
			if (!t) throw Error(`Item data for ${e} does not exist in items.json`);
			(this.displayName = t.displayName),
				(this.maxStackSize = t.stackSize),
				(this.maxDurability = t.maxDurability || -1),
				(this.id = t.id),
				(this.repairWith = t.repairWith ?? []);
		}
		getIsRepairable(e, t) {
			return t == null ||
				this.repairWith == null ||
				this.repairWith.length === 0
				? !1
				: this.repairWith.includes(t.getItem().name);
		}
		getItemAttributeModifiers() {
			return new zu();
		}
		getItemEnchantability() {
			return 0;
		}
		isDamageable() {
			return this.maxDurability > 0;
		}
		getMaxItemUseDuration(e) {
			return 0;
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return !1;
		}
		onItemUseFinish(e, t, n) {
			return e;
		}
		setPotionEffect(e, t, n, r) {
			return this;
		}
		setPotionEffect2(e) {
			return (this.potionEffect = e), this;
		}
		setPotionEffectIngredient(e) {
			return (this.potionEffect = e), this;
		}
		getPotionEffect(e) {
			return this.potionEffect;
		}
		isPotionIngredient(e) {
			return this.getPotionEffect(e) != null;
		}
		onPlayerStoppedUsing(e, t, n, r) {}
		isItemBlock() {
			return !1;
		}
		isFishingRod() {
			return !1;
		}
		isMace() {
			return !1;
		}
		isTotem() {
			return !1;
		}
		isSpear() {
			return !1;
		}
		isWings() {
			return !1;
		}
		getAttackReach() {
			return 0;
		}
		getMinAttackDistance() {
			return 0;
		}
		getAttackCooldownTicks() {
			return 0;
		}
		getUseCooldownTicks() {
			return 0;
		}
		drawAsBlock() {
			return !1;
		}
		getTextureName(e) {
			return this.name;
		}
		getRenderLayers(e) {
			return [{ texture: e.getTextureName() }];
		}
		setContainerItem(e) {
			return (this.containerItem = e), this;
		}
		getContainerItem() {
			return this.containerItem;
		}
		equals(e) {
			return e ? this.name === e.name : !1;
		}
		canHarvestBlock(e) {
			return !1;
		}
		getStrVsBlock(e, t) {
			return 1;
		}
		onItemRightClick(e, t, n) {
			return e;
		}
		hasRightClick() {
			return !1;
		}
		heldDisplaySize() {
			return 0.5;
		}
		getBlockForm() {
			return null;
		}
		getItemStackLimit() {
			return this.maxStackSize;
		}
		getItemUseAction(e) {
			return Bu.NONE;
		}
		showInCreativeMenu(e = !1) {
			return !0;
		}
		getWeaponConfig() {
			return null;
		}
		getDisplayName(e) {
			return this.displayName;
		}
		getMaxDamage() {
			return this.maxDurability;
		}
		setMaxDamage(e) {
			return (this.maxDurability = e), this;
		}
		onBlockDestroyed(e, t, n, r, i) {
			return !1;
		}
		hitEntity(e, t, n) {
			return !1;
		}
		itemInteractionForEntity(e, t, n) {
			return !1;
		}
		hasEntityInteraction() {
			return !1;
		}
		getHasSubtypes() {
			return this.hasSubtypes;
		}
		setHasSubtypes(e) {
			return (this.hasSubtypes = e), this;
		}
		updateItemStackNBT(e) {
			return !1;
		}
		hasEffect(e) {
			return e.isItemEnchanted();
		}
		isItemTool(e) {
			return this.getItemStackLimit() == 1 && this.isDamageable();
		}
		getSubItems(e, t) {}
	},
	$ae = i((e, t) => {
		t.exports = {};
	}),
	Gu = i((e, t) => {
		function n(e, t) {
			let n = e.split(`/`),
				r = 0;
			if (n[r] === ``) {
				for (; t[`..`] !== void 0; ) t = t[`..`];
				r++;
			}
			for (; r < n.length; r++) t = t[n[r]];
			return t;
		}
		function r(e) {
			if (typeof e == `string`) return { type: e };
			if (Array.isArray(e)) return { type: e[0], typeArgs: e[1] };
			if (typeof e.type == `string`) return e;
			throw Error(`Not a fieldinfo`);
		}
		function i(e, t, { count: i, countType: a }, o) {
			let s = 0,
				c = 0;
			return (
				typeof i == `number`
					? (s = i)
					: i === void 0
						? a === void 0
							? (s = 0)
							: ({ size: c, value: s } = l(
									() => this.read(e, t, r(a), o),
									`$count`,
								))
						: (s = n(i, o)),
				{ count: s, size: c }
			);
		}
		function a(e, t, n, { count: i, countType: a }, o) {
			return (
				(i !== void 0 && e !== i) ||
					(a !== void 0 && (n = this.write(e, t, n, r(a), o))),
				n
			);
		}
		function o(e, { count: t, countType: n }, i) {
			return t === void 0 && n !== void 0
				? l(() => this.sizeOf(e, r(n), i), `$count`)
				: 0;
		}
		function s(e, t) {
			throw ((e.field = e.field ? t + `.` + e.field : t), e);
		}
		function c(e, t) {
			try {
				return e();
			} catch (e) {
				t(e);
			}
		}
		function l(e, t) {
			return c(e, (e) => s(e, t));
		}
		var u = class extends Error {
			constructor(e) {
				super(e),
					(this.name = this.constructor.name),
					(this.message = e),
					Error.captureStackTrace != null &&
						Error.captureStackTrace(this, this.constructor.name);
			}
		};
		t.exports = {
			getField: n,
			getFieldInfo: r,
			addErrorField: s,
			getCount: i,
			sendCount: a,
			calcCount: o,
			tryCatch: c,
			tryDoc: l,
			PartialReadError: class extends u {
				constructor(e) {
					super(e), (this.partialReadError = !0);
				}
			},
		};
	}),
	Ku = r({
		default: () => bd,
		f32: () => $u,
		f64: () => ed,
		i16: () => Yu,
		i32: () => Zu,
		i64: () => ld,
		i8: () => qu,
		int: () => vd,
		lf32: () => sd,
		lf64: () => cd,
		li16: () => rd,
		li32: () => ad,
		li64: () => ud,
		li8: () => td,
		lint: () => yd,
		lu16: () => id,
		lu32: () => od,
		lu64: () => fd,
		lu8: () => nd,
		u16: () => Xu,
		u32: () => Qu,
		u64: () => dd,
		u8: () => Ju,
		varint: () => pd,
		varint128: () => hd,
		varint64: () => md,
		zigzag32: () => gd,
		zigzag64: () => _d,
	}),
	qu,
	Ju,
	Yu,
	Xu,
	Zu,
	Qu,
	$u,
	ed,
	td,
	nd,
	rd,
	id,
	ad,
	od,
	sd,
	cd,
	ld,
	ud,
	dd,
	fd,
	pd,
	md,
	hd,
	gd,
	_d,
	vd,
	yd,
	bd,
	xd = n(() => {
		(qu = { enum: [`i8`] }),
			(Ju = { enum: [`u8`] }),
			(Yu = { enum: [`i16`] }),
			(Xu = { enum: [`u16`] }),
			(Zu = { enum: [`i32`] }),
			(Qu = { enum: [`u32`] }),
			($u = { enum: [`f32`] }),
			(ed = { enum: [`f64`] }),
			(td = { enum: [`li8`] }),
			(nd = { enum: [`lu8`] }),
			(rd = { enum: [`li16`] }),
			(id = { enum: [`lu16`] }),
			(ad = { enum: [`li32`] }),
			(od = { enum: [`lu32`] }),
			(sd = { enum: [`lf32`] }),
			(cd = { enum: [`lf64`] }),
			(ld = { enum: [`i64`] }),
			(ud = { enum: [`li64`] }),
			(dd = { enum: [`u64`] }),
			(fd = { enum: [`lu64`] }),
			(pd = { enum: [`varint`] }),
			(md = { enum: [`varint64`] }),
			(hd = { enum: [`varint128`] }),
			(gd = { enum: [`zigzag32`] }),
			(_d = { enum: [`zigzag64`] }),
			(vd = {
				title: `int`,
				type: `array`,
				items: [
					{ enum: [`int`] },
					{
						type: `array`,
						items: {
							type: `object`,
							properties: { size: { type: `number` } },
							required: [`size`],
							additionalProperties: !1,
						},
						additionalItems: !1,
					},
				],
				additionalItems: !1,
			}),
			(yd = {
				title: `lint`,
				type: `array`,
				items: [
					{ enum: [`lint`] },
					{
						type: `array`,
						items: {
							type: `object`,
							properties: { size: { type: `number` } },
							required: [`size`],
							additionalProperties: !1,
						},
						additionalItems: !1,
					},
				],
				additionalItems: !1,
			}),
			(bd = {
				i8: qu,
				u8: Ju,
				i16: Yu,
				u16: Xu,
				i32: Zu,
				u32: Qu,
				f32: $u,
				f64: ed,
				li8: td,
				lu8: nd,
				li16: rd,
				lu16: id,
				li32: ad,
				lu32: od,
				lf32: sd,
				lf64: cd,
				i64: ld,
				li64: ud,
				u64: dd,
				lu64: fd,
				varint: pd,
				varint64: md,
				varint128: hd,
				zigzag32: gd,
				zigzag64: _d,
				int: vd,
				lint: yd,
			});
	}),
	eoe = i((e, n) => {
		var { PartialReadError: r } = Gu(),
			i = class extends Array {
				valueOf() {
					return (
						BigInt.asIntN(64, BigInt(this[0]) << 32n) |
						BigInt.asUintN(32, BigInt(this[1]))
					);
				}
				toString() {
					return this.valueOf().toString();
				}
				[Symbol.for(`nodejs.util.inspect.custom`)]() {
					return this.valueOf();
				}
			},
			a = class extends Array {
				valueOf() {
					return (
						BigInt.asUintN(64, BigInt(this[0]) << 32n) |
						BigInt.asUintN(32, BigInt(this[1]))
					);
				}
				toString() {
					return this.valueOf().toString();
				}
				[Symbol.for(`nodejs.util.inspect.custom`)]() {
					return this.valueOf();
				}
			};
		function o(e, t) {
			if (t + 8 > e.length) throw new r();
			return { value: new i(e.readInt32BE(t), e.readInt32BE(t + 4)), size: 8 };
		}
		function s(e, t, n) {
			return (
				typeof e == `bigint`
					? t.writeBigInt64BE(e, n)
					: (t.writeInt32BE(e[0], n), t.writeInt32BE(e[1], n + 4)),
				n + 8
			);
		}
		function c(e, t) {
			if (t + 8 > e.length) throw new r();
			return { value: new i(e.readInt32LE(t + 4), e.readInt32LE(t)), size: 8 };
		}
		function l(e, t, n) {
			return (
				typeof e == `bigint`
					? t.writeBigInt64LE(e, n)
					: (t.writeInt32LE(e[0], n + 4), t.writeInt32LE(e[1], n)),
				n + 8
			);
		}
		function u(e, t) {
			if (t + 8 > e.length) throw new r();
			return {
				value: new a(e.readUInt32BE(t), e.readUInt32BE(t + 4)),
				size: 8,
			};
		}
		function d(e, t, n) {
			return (
				typeof e == `bigint`
					? t.writeBigUInt64BE(e, n)
					: (t.writeUInt32BE(e[0], n), t.writeUInt32BE(e[1], n + 4)),
				n + 8
			);
		}
		function f(e, t) {
			if (t + 8 > e.length) throw new r();
			return {
				value: new a(e.readUInt32LE(t + 4), e.readUInt32LE(t)),
				size: 8,
			};
		}
		function p(e, t, n) {
			return (
				typeof e == `bigint`
					? t.writeBigUInt64LE(e, n)
					: (t.writeUInt32LE(e[0], n + 4), t.writeUInt32LE(e[1], n)),
				n + 8
			);
		}
		function m(e, t, n, i) {
			return [
				(t, i) => {
					if (i + n > t.length) throw new r();
					return { value: t[e](i), size: n };
				},
				(e, r, i) => (r[t](e, i), i + n),
				n,
				i,
			];
		}
		var h = {
				i8: [`readInt8`, `writeInt8`, 1],
				u8: [`readUInt8`, `writeUInt8`, 1],
				i16: [`readInt16BE`, `writeInt16BE`, 2],
				u16: [`readUInt16BE`, `writeUInt16BE`, 2],
				i32: [`readInt32BE`, `writeInt32BE`, 4],
				u32: [`readUInt32BE`, `writeUInt32BE`, 4],
				f32: [`readFloatBE`, `writeFloatBE`, 4],
				f64: [`readDoubleBE`, `writeDoubleBE`, 8],
				li8: [`readInt8`, `writeInt8`, 1],
				lu8: [`readUInt8`, `writeUInt8`, 1],
				li16: [`readInt16LE`, `writeInt16LE`, 2],
				lu16: [`readUInt16LE`, `writeUInt16LE`, 2],
				li32: [`readInt32LE`, `writeInt32LE`, 4],
				lu32: [`readUInt32LE`, `writeUInt32LE`, 4],
				lf32: [`readFloatLE`, `writeFloatLE`, 4],
				lf64: [`readDoubleLE`, `writeDoubleLE`, 8],
			},
			g = Object.keys(h).reduce(
				(e, n) => (
					(e[n] = m(h[n][0], h[n][1], h[n][2], (xd(), t(Ku).default)[n])), e
				),
				{},
			);
		(g.i64 = [o, s, 8, (xd(), t(Ku).default).i64]),
			(g.li64 = [c, l, 8, (xd(), t(Ku).default).li64]),
			(g.u64 = [u, d, 8, (xd(), t(Ku).default).u64]),
			(g.lu64 = [f, p, 8, (xd(), t(Ku).default).lu64]),
			(n.exports = g);
	}),
	Sd = r({
		bitfield: () => Td,
		bitflags: () => Ed,
		buffer: () => wd,
		default: () => Od,
		mapper: () => Dd,
		pstring: () => Cd,
	}),
	Cd,
	wd,
	Td,
	Ed,
	Dd,
	Od,
	kd = n(() => {
		(Cd = {
			title: `pstring`,
			type: `array`,
			items: [
				{ enum: [`pstring`] },
				{
					oneOf: [
						{
							type: `object`,
							properties: {
								countType: { $ref: `dataType` },
								encoding: { type: `string` },
							},
							additionalProperties: !1,
							required: [`countType`],
						},
						{
							type: `object`,
							properties: {
								count: { $ref: `definitions#/definitions/dataTypeArgsCount` },
								encoding: { type: `string` },
							},
							additionalProperties: !1,
							required: [`count`],
						},
					],
				},
			],
			additionalItems: !1,
		}),
			(wd = {
				title: `buffer`,
				type: `array`,
				items: [
					{ enum: [`buffer`] },
					{
						oneOf: [
							{
								type: `object`,
								properties: { countType: { $ref: `dataType` } },
								additionalProperties: !1,
								required: [`countType`],
							},
							{
								type: `object`,
								properties: {
									count: { $ref: `definitions#/definitions/dataTypeArgsCount` },
								},
								additionalProperties: !1,
								required: [`count`],
							},
						],
					},
				],
			}),
			(Td = {
				title: `bitfield`,
				type: `array`,
				items: [
					{ enum: [`bitfield`] },
					{
						type: `array`,
						items: {
							type: `object`,
							properties: {
								name: { $ref: `definitions#/definitions/fieldName` },
								size: { type: `number` },
								signed: { type: `boolean` },
							},
							required: [`name`, `size`, `signed`],
							additionalProperties: !1,
						},
						additionalItems: !1,
					},
				],
				additionalItems: !1,
			}),
			(Ed = {
				title: `bitflags`,
				type: `array`,
				items: [
					{ enum: [`bitflags`] },
					{ type: `object`, additionalItems: !1 },
				],
				additionalItems: !1,
			}),
			(Dd = {
				title: `mapper`,
				type: `array`,
				items: [
					{ enum: [`mapper`] },
					{
						type: `object`,
						properties: {
							type: { $ref: `dataType` },
							mappings: {
								type: `object`,
								patternProperties: { "^[-a-zA-Z0-9 _]+$": { type: `string` } },
								additionalProperties: !1,
							},
						},
						required: [`type`, `mappings`],
						additionalProperties: !1,
					},
				],
				additionalItems: !1,
			}),
			(Od = {
				pstring: Cd,
				buffer: wd,
				bitfield: Td,
				bitflags: Ed,
				mapper: Dd,
			});
	}),
	toe = i((e, n) => {
		var { PartialReadError: r } = Gu();
		n.exports = {
			varint: [i, o, a, (xd(), t(Ku).default).varint],
			varint64: [s, u, l, (xd(), t(Ku).default).varint64],
			varint128: [c, u, l, (xd(), t(Ku).default).varint128],
			zigzag32: [d, p, f, (xd(), t(Ku).default).zigzag32],
			zigzag64: [m, g, h, (xd(), t(Ku).default).zigzag64],
		};
		function i(e, t) {
			let n = 0,
				i = 0,
				a = t;
			for (;;) {
				if (a >= e.length)
					throw new r(`Unexpected buffer end while reading VarInt`);
				let o = e.readUInt8(a);
				if (((n |= (o & 127) << i), a++, !(o & 128)))
					return { value: n, size: a - t };
				if (((i += 7), i > 64)) throw new r(`varint is too big: ${i}`);
			}
		}
		function a(e) {
			let t = 0;
			for (; e & -128; ) (e >>>= 7), t++;
			return t + 1;
		}
		function o(e, t, n) {
			let r = 0;
			for (; e & -128; ) t.writeUInt8((e & 255) | 128, n + r), r++, (e >>>= 7);
			return t.writeUInt8(e, n + r), n + r + 1;
		}
		function s(e, t) {
			let n = 0n,
				i = 0n,
				a = t;
			for (;;) {
				if (a >= e.length)
					throw new r(`Unexpected buffer end while reading VarLong`);
				let o = e.readUInt8(a);
				if (((n |= (BigInt(o) & 127n) << i), a++, !(o & 128)))
					return { value: n, size: a - t };
				if (((i += 7n), i > 63n)) throw Error(`varint is too big: ${i}`);
			}
		}
		function c(e, t) {
			let n = 0n,
				i = 0n,
				a = t;
			for (;;) {
				if (a >= e.length)
					throw new r(`Unexpected buffer end while reading VarLong`);
				let o = e.readUInt8(a);
				if (((n |= (BigInt(o) & 127n) << i), a++, !(o & 128)))
					return { value: n, size: a - t };
				if (((i += 7n), i > 127n)) throw Error(`varint is too big: ${i}`);
			}
		}
		function l(e) {
			e = BigInt(e);
			let t = 0;
			do (e >>= 7n), t++;
			while (e !== 0n);
			return t;
		}
		function u(e, t, n) {
			e = BigInt(e);
			let r = n;
			do {
				let n = e & 127n;
				(e >>= 7n), t.writeUInt8(Number(n) | (e ? 128 : 0), r++);
			} while (e);
			return r;
		}
		function d(e, t) {
			let { value: n, size: r } = i(e, t);
			return { value: (n >>> 1) ^ -(n & 1), size: r };
		}
		function f(e) {
			return a((e << 1) ^ (e >> 31));
		}
		function p(e, t, n) {
			return o((e << 1) ^ (e >> 31), t, n);
		}
		function m(e, t) {
			let { value: n, size: r } = s(e, t);
			return { value: (n >> 1n) ^ -(n & 1n), size: r };
		}
		function h(e) {
			return l((BigInt(e) << 1n) ^ (BigInt(e) >> 63n));
		}
		function g(e, t, n) {
			return u((BigInt(e) << 1n) ^ (BigInt(e) >> 63n), t, n);
		}
	}),
	noe = i((e, n) => {
		var { getCount: r, sendCount: i, calcCount: a, PartialReadError: o } = Gu();
		n.exports = {
			bool: [m, h, 1, (kd(), t(Sd).default).bool],
			pstring: [d, f, p, (kd(), t(Sd).default).pstring],
			buffer: [g, _, v, (kd(), t(Sd).default).buffer],
			void: [y, b, 0, (kd(), t(Sd).default).void],
			bitfield: [te, ne, re, (kd(), t(Sd).default).bitfield],
			bitflags: [oe, se, ce, (kd(), t(Sd).default).bitflags],
			cstring: [x, ie, ae, (kd(), t(Sd).default).cstring],
			mapper: [c, l, u, (kd(), t(Sd).default).mapper],
			...toe(),
		};
		function s(e, t) {
			return e === t || parseInt(e) === parseInt(t);
		}
		function c(e, t, { type: n, mappings: r }, i) {
			let { size: a, value: o } = this.read(e, t, n, i),
				c = null,
				l = Object.keys(r);
			for (let e = 0; e < l.length; e++)
				if (s(l[e], o)) {
					c = r[l[e]];
					break;
				}
			if (c == null) throw Error(o + ` is not in the mappings value`);
			return { size: a, value: c };
		}
		function l(e, t, n, { type: r, mappings: i }, a) {
			let o = Object.keys(i),
				c = null;
			for (let t = 0; t < o.length; t++)
				if (s(i[o[t]], e)) {
					c = o[t];
					break;
				}
			if (c == null) throw Error(e + ` is not in the mappings value`);
			return this.write(c, t, n, r, a);
		}
		function u(e, { type: t, mappings: n }, r) {
			let i = Object.keys(n),
				a = null;
			for (let t = 0; t < i.length; t++)
				if (s(n[i[t]], e)) {
					a = i[t];
					break;
				}
			if (a == null) throw Error(e + ` is not in the mappings value`);
			return this.sizeOf(a, t, r);
		}
		function d(e, t, n, i) {
			let { size: a, count: s } = r.call(this, e, t, n, i),
				c = t + a,
				l = c + s;
			if (l > e.length)
				throw new o(
					`Missing characters in string, found size is ` +
						e.length +
						` expected size was ` +
						l,
				);
			return { value: e.toString(n.encoding || `utf8`, c, l), size: l - t };
		}
		function f(e, t, n, r, a) {
			let o = Buffer.byteLength(e, `utf8`);
			return (
				(n = i.call(this, o, t, n, r, a)),
				t.write(e, n, o, r.encoding || `utf8`),
				n + o
			);
		}
		function p(e, t, n) {
			let r = Buffer.byteLength(e, t.encoding || `utf8`);
			return a.call(this, r, t, n) + r;
		}
		function m(e, t) {
			if (t + 1 > e.length) throw new o();
			return { value: !!e.readInt8(t), size: 1 };
		}
		function h(e, t, n) {
			return t.writeInt8(+e, n), n + 1;
		}
		function g(e, t, n, i) {
			let { size: a, count: s } = r.call(this, e, t, n, i);
			if (((t += a), t + s > e.length)) throw new o();
			return { value: e.slice(t, t + s), size: a + s };
		}
		function _(e, t, n, r, a) {
			return (
				e instanceof Buffer || (e = Buffer.from(e)),
				(n = i.call(this, e.length, t, n, r, a)),
				e.copy(t, n),
				n + e.length
			);
		}
		function v(e, t, n) {
			return (
				e instanceof Buffer || (e = Buffer.from(e)),
				a.call(this, e.length, t, n) + e.length
			);
		}
		function y() {
			return { value: void 0, size: 0 };
		}
		function b(e, t, n) {
			return n;
		}
		function ee(e) {
			return (1 << e) - 1;
		}
		function te(e, t, n) {
			let r = t,
				i = null,
				a = 0,
				s = {};
			return (
				(s.value = n.reduce((n, { size: r, signed: s, name: c }) => {
					let l = r,
						u = 0;
					for (; l > 0; ) {
						if (a === 0) {
							if (e.length < t + 1) throw new o();
							(i = e[t++]), (a = 8);
						}
						let n = Math.min(l, a);
						(u = (u << n) | ((i & ee(a)) >> (a - n))), (a -= n), (l -= n);
					}
					return s && u >= 1 << (r - 1) && (u -= 1 << r), (n[c] = u), n;
				}, {})),
				(s.size = t - r),
				s
			);
		}
		function ne(e, t, n, r) {
			let i = 0,
				a = 0;
			return (
				r.forEach(({ size: r, signed: o, name: s }) => {
					let c = e[s];
					if ((!o && c < 0) || (o && c < -(1 << (r - 1))))
						throw Error(e + ` < ` + o ? -(1 << (r - 1)) : 0);
					if ((!o && c >= 1 << r) || (o && c >= (1 << (r - 1)) - 1))
						throw Error(e + ` >= ` + o ? 1 << r : (1 << (r - 1)) - 1);
					for (; r > 0; ) {
						let e = Math.min(8 - a, r);
						(i = (i << e) | ((c >> (r - e)) & ee(e))),
							(r -= e),
							(a += e),
							a === 8 && ((t[n++] = i), (a = 0), (i = 0));
					}
				}),
				a !== 0 && (t[n++] = i << (8 - a)),
				n
			);
		}
		function re(e, t) {
			return Math.ceil(t.reduce((e, { size: t }) => e + t, 0) / 8);
		}
		function x(e, t, n) {
			let r = 0;
			for (; t + r < e.length && e[t + r] !== 0; ) r++;
			if (e.length < t + r + 1) throw new o();
			return {
				value: e.toString(n?.encoding || `utf8`, t, t + r),
				size: r + 1,
			};
		}
		function ie(e, t, n, r) {
			let i = Buffer.byteLength(e, r?.encoding || `utf8`);
			return (
				t.write(e, n, i, r?.encoding || `utf8`),
				(n += i),
				t.writeInt8(0, n),
				n + 1
			);
		}
		function ae(e) {
			return Buffer.byteLength(e, `utf8`) + 1;
		}
		function oe(e, t, { type: n, flags: r, shift: i, big: a }, o) {
			let { size: s, value: c } = this.read(e, t, n, o),
				l = {};
			if (Array.isArray(r))
				for (let [e, t] of Object.entries(r))
					l[t] = a ? 1n << BigInt(e) : 1 << e;
			else if (i) for (let e in r) l[e] = a ? 1n << BigInt(r[e]) : 1 << r[e];
			else l = r;
			let u = { _value: c };
			for (let e in l) u[e] = (c & l[e]) === l[e];
			return { value: u, size: s };
		}
		function se(e, t, n, { type: r, flags: i, shift: a, big: o }, s) {
			let c = {};
			if (Array.isArray(i))
				for (let [e, t] of Object.entries(i))
					c[t] = o ? 1n << BigInt(e) : 1 << e;
			else if (a) for (let e in i) c[e] = o ? 1n << BigInt(i[e]) : 1 << i[e];
			else c = i;
			let l = e._value || (o ? 0n : 0);
			for (let t in c) e[t] && (l |= c[t]);
			return this.write(l, t, n, r, s);
		}
		function ce(e, { type: t, flags: n, shift: r, big: i }, a) {
			if (!e) throw Error(`Missing field`);
			let o = {};
			if (Array.isArray(n))
				for (let [e, t] of Object.entries(n))
					o[t] = i ? 1n << BigInt(e) : 1 << e;
			else if (r) for (let e in n) o[e] = i ? 1n << BigInt(n[e]) : 1 << n[e];
			else o = n;
			let s = e._value || (i ? 0n : 0);
			for (let t in o) e[t] && (s |= o[t]);
			return this.sizeOf(s, t, a);
		}
	}),
	roe = i((e, t) => {
		function n(e) {
			e = (e << 1) ^ (e >> 63);
			let t = 0;
			for (; e & -128; ) (e >>>= 7), t++;
			return t + 1;
		}
		function r(e) {
			typeof e.valueOf() == `object`
				? (e = (BigInt(e[0]) << 32n) | BigInt(e[1]))
				: typeof e != `bigint` && (e = BigInt(e)),
				(e = (e << 1n) ^ (e >> 63n));
			let t = 0;
			for (; e > 127n; ) (e >>= 7n), t++;
			return t + 1;
		}
		function i(e, t) {
			let n = BigInt(0),
				r = 0n,
				i = t,
				a = 0;
			for (;;) {
				if (i + 1 > e.length) throw Error(`unexpected buffer end`);
				let o = e.readUInt8(i);
				if (((n |= (BigInt(o) & 127n) << r), i++, !(o & 128))) {
					a = i - t;
					break;
				}
				if (((r += 7n), r > 63n)) throw Error(`varint is too big: ${r}`);
			}
			return { value: (n >> 1n) ^ -(n & 1n), size: a };
		}
		function a(e, t, n) {
			typeof e.valueOf() == `object`
				? (e = BigInt.asIntN(64, BigInt(e[0]) << 32n) | BigInt(e[1]))
				: typeof e != `bigint` && (e = BigInt(e)),
				(e = (e << 1n) ^ (e >> 63n));
			let r = 0;
			for (; e > 127n; ) {
				let i = Number(e & 255n);
				t.writeUInt8(i | 128, n + r), r++, (e >>= 7n);
			}
			return t.writeUInt8(Number(e), n + r), n + r + 1;
		}
		function o(e, t) {
			let n = 0,
				r = 0,
				i = t,
				a = 0;
			for (;;) {
				if (i + 1 > e.length) throw Error(`unexpected buffer end`);
				let o = e.readUInt8(i);
				if (((n |= (o & 127) << r), i++, !(o & 128))) {
					a = i - t;
					break;
				}
				if (((r += 7), r > 31)) throw Error(`varint is too big: ${r}`);
			}
			return {
				value: ((((n << 63) >> 63) ^ n) >> 1) ^ (n & (1 << 63)),
				size: a,
			};
		}
		function s(e, t, n) {
			e = (e << 1) ^ (e >> 31);
			let r = 0;
			for (; e & -128; ) {
				let i = Number((e & 255) | 128);
				t.writeUInt8(i, n + r), r++, (e >>>= 7);
			}
			return t.writeUInt8(e, n + r), n + r + 1;
		}
		t.exports = {
			Read: { zigzag64: [`native`, i], zigzag32: [`native`, o] },
			Write: { zigzag64: [`native`, a], zigzag32: [`native`, s] },
			SizeOf: { zigzag64: [`native`, r], zigzag32: [`native`, n] },
		};
	}),
	ioe = i((e, t) => {
		t.exports = {
			Byte: `byte`,
			Short: `short`,
			Int: `int`,
			Long: `long`,
			Float: `float`,
			Double: `double`,
			ByteArray: `byteArray`,
			String: `string`,
			List: `list`,
			Compound: `compound`,
			IntArray: `intArray`,
			LongArray: `longArray`,
		};
	}),
	aoe = e($ae(), 1),
	ooe = e(Gu(), 1),
	Ad = e(eoe(), 1),
	jd = e(noe(), 1),
	Md = e(roe(), 1),
	soe = e(ioe(), 1);
function coe(e, t) {
	let n = {
		compound: (e) => {
			let t = 1;
			for (let r in e)
				t += n.nbt({ name: r, type: e[r].type, value: e[r].value });
			return t;
		},
		nbtTagName: function (...e) {
			return n.shortString(...e);
		},
		i8: e.i8,
		u8: e.u8,
		i16: e.i16,
		u16: e.u16,
		i32: e.i32,
		u32: e.u32,
		f32: e.f32,
		f64: e.f64,
		li8: e.li8,
		lu8: e.lu8,
		li16: e.li16,
		lu16: e.lu16,
		li32: e.li32,
		lu32: e.lu32,
		lf32: e.lf32,
		lf64: e.lf64,
		i64: e.i64,
		li64: e.li64,
		u64: e.u64,
		lu64: e.lu64,
		varint: e.varint,
		bool: e.bool,
		pstring: e.pstring,
		buffer: e.buffer,
		void: e.void,
		bitfield: e.bitfield,
		cstring: e.cstring,
		mapper: e.mapper,
		container: e.container,
		switch: e.switch,
		shortString: (e) => {
			let t = Buffer.byteLength(e, `utf8`);
			return (t += n.u16(t)), t;
		},
		byteArray: (e) => {
			let t = n.i32(e.length);
			for (let r = 0; r < e.length; r++) t += n.i8(e[r]);
			return t;
		},
		list: (e) => {
			let t = 0,
				r = e.type;
			t += n.nbtMapper(r);
			let i = e.value;
			return (
				(t += ((e) => {
					let t = n.i32(e.length);
					for (let i = 0; i < e.length; i++) t += n.nbtSwitch(e[i], r);
					return t;
				})(i)),
				t
			);
		},
		intArray: (e) => {
			let t = n.i32(e.length);
			for (let r = 0; r < e.length; r++) t += n.i32(e[r]);
			return t;
		},
		longArray: (e) => {
			let t = n.i32(e.length);
			for (let r = 0; r < e.length; r++) t += n.i64(e[r]);
			return t;
		},
		nbtMapper: (e) =>
			n.i8(
				{
					end: 0,
					byte: 1,
					short: 2,
					int: 3,
					long: 4,
					float: 5,
					double: 6,
					byteArray: 7,
					string: 8,
					list: 9,
					compound: 10,
					intArray: 11,
					longArray: 12,
				}[e] || e,
			),
		nbtSwitch: (e, t) => {
			switch (t) {
				case `end`:
					return n.void(e);
				case `byte`:
					return n.i8(e);
				case `short`:
					return n.i16(e);
				case `int`:
					return n.i32(e);
				case `long`:
					return n.i64(e);
				case `float`:
					return n.f32(e);
				case `double`:
					return n.f64(e);
				case `byteArray`:
					return n.byteArray(e);
				case `string`:
					return n.shortString(e);
				case `list`:
					return n.list(e);
				case `compound`:
					return n.compound(e);
				case `intArray`:
					return n.intArray(e);
				case `longArray`:
					return n.longArray(e);
				default:
					return n.void(e);
			}
		},
		nbt: (e) => {
			let t = 0,
				r = e.type;
			t += n.nbtMapper(r);
			let i = e.name;
			t += n.nbtTagName(i);
			let a = e.value;
			return (t += n.nbtSwitch(a, r)), t;
		},
	};
	return n;
}
function loe(e, t) {
	let n = {
		compound: (e, t, r) => {
			for (let i in e)
				r = n.nbt({ name: i, type: e[i].type, value: e[i].value }, t, r);
			return (r = n.i8(0, t, r)), r;
		},
		nbtTagName: function (...e) {
			return n.shortString(...e);
		},
		i8: e.i8,
		u8: e.u8,
		i16: e.i16,
		u16: e.u16,
		i32: e.i32,
		u32: e.u32,
		f32: e.f32,
		f64: e.f64,
		li8: e.li8,
		lu8: e.lu8,
		li16: e.li16,
		lu16: e.lu16,
		li32: e.li32,
		lu32: e.lu32,
		lf32: e.lf32,
		lf64: e.lf64,
		i64: e.i64,
		li64: e.li64,
		u64: e.u64,
		lu64: e.lu64,
		varint: e.varint,
		bool: e.bool,
		pstring: e.pstring,
		buffer: e.buffer,
		void: e.void,
		bitfield: e.bitfield,
		cstring: e.cstring,
		mapper: e.mapper,
		container: e.container,
		switch: e.switch,
		shortString: (e, t, r) => {
			let i = Buffer.byteLength(e, `utf8`);
			return (r = n.u16(i, t, r)), t.write(e, r, i, `utf8`), r + i;
		},
		byteArray: (e, t, r) => {
			r = n.i32(e.length, t, r);
			for (let i = 0; i < e.length; i++) r = n.i8(e[i], t, r);
			return r;
		},
		list: (e, t, r) => {
			let i = e.type;
			return (
				(r = n.nbtMapper(i, t, r)),
				(r = ((e, t, r) => {
					r = n.i32(e.length, t, r);
					for (let a = 0; a < e.length; a++) r = n.nbtSwitch(e[a], t, r, i);
					return r;
				})(e.value, t, r)),
				r
			);
		},
		intArray: (e, t, r) => {
			r = n.i32(e.length, t, r);
			for (let i = 0; i < e.length; i++) r = n.i32(e[i], t, r);
			return r;
		},
		longArray: (e, t, r) => {
			r = n.i32(e.length, t, r);
			for (let i = 0; i < e.length; i++) r = n.i64(e[i], t, r);
			return r;
		},
		nbtMapper: (e, t, r) =>
			n.i8(
				{
					end: 0,
					byte: 1,
					short: 2,
					int: 3,
					long: 4,
					float: 5,
					double: 6,
					byteArray: 7,
					string: 8,
					list: 9,
					compound: 10,
					intArray: 11,
					longArray: 12,
				}[e] || e,
				t,
				r,
			),
		nbtSwitch: (e, t, r, i) => {
			switch (i) {
				case `end`:
					return n.void(e, t, r);
				case `byte`:
					return n.i8(e, t, r);
				case `short`:
					return n.i16(e, t, r);
				case `int`:
					return n.i32(e, t, r);
				case `long`:
					return n.i64(e, t, r);
				case `float`:
					return n.f32(e, t, r);
				case `double`:
					return n.f64(e, t, r);
				case `byteArray`:
					return n.byteArray(e, t, r);
				case `string`:
					return n.shortString(e, t, r);
				case `list`:
					return n.list(e, t, r);
				case `compound`:
					return n.compound(e, t, r);
				case `intArray`:
					return n.intArray(e, t, r);
				case `longArray`:
					return n.longArray(e, t, r);
				default:
					return n.void(e, t, r);
			}
		},
		nbt: (e, t, r) => {
			let i = e.type;
			r = n.nbtMapper(i, t, r);
			let a = e.name;
			r = n.nbtTagName(a, t, r);
			let o = e.value;
			return (r = n.nbtSwitch(o, t, r, i)), r;
		},
	};
	return n;
}
function uoe(e, t) {
	let n = {
		compound: (e, t) => {
			let r = { value: {}, size: 0 };
			for (; t !== e.length; ) {
				let i = n.i8(e, t);
				if (i.value === 0) {
					r.size += i.size;
					break;
				}
				if (i.value > 20) throw Error(`Invalid tag: ${i.value} > 20`);
				let a = n.nbt(e, t);
				(t += a.size),
					(r.size += a.size),
					(r.value[a.value.name] = {
						type: a.value.type,
						value: a.value.value,
					});
			}
			return r;
		},
		nbtTagName: function (e, t) {
			let { value: r, size: i } = n.shortString(e, t);
			for (let e of r) if (e === `\0`) throw Error(`unexpected tag end`);
			return { value: r, size: i };
		},
		i8: e.i8,
		u8: e.u8,
		i16: e.i16,
		u16: e.u16,
		i32: e.i32,
		u32: e.u32,
		f32: e.f32,
		f64: e.f64,
		li8: e.li8,
		lu8: e.lu8,
		li16: e.li16,
		lu16: e.lu16,
		li32: e.li32,
		lu32: e.lu32,
		lf32: e.lf32,
		lf64: e.lf64,
		i64: e.i64,
		li64: e.li64,
		u64: e.u64,
		lu64: e.lu64,
		varint: e.varint,
		bool: e.bool,
		pstring: e.pstring,
		buffer: e.buffer,
		void: e.void,
		bitfield: e.bitfield,
		cstring: e.cstring,
		mapper: e.mapper,
		container: e.container,
		switch: e.switch,
		shortString: (e, r) => {
			let { value: i, size: a } = n.u16(e, r);
			if (((r += a), r + i > e.length))
				throw new t(
					`Missing characters in string, found size is ` +
						e.length +
						` expected size was ` +
						(r + i),
				);
			return { value: e.toString(`utf8`, r, r + i), size: i + a };
		},
		byteArray: (e, t) => {
			let { value: r, size: i } = n.i32(e, t);
			if (r > 16777215)
				throw Error(`array size is abnormally large, not reading: ` + r);
			let a = [],
				o = i;
			for (let i = 0; i < r; i++) {
				let r = n.i8(e, t + o);
				a.push(r.value), (o += r.size);
			}
			return { value: a, size: o };
		},
		list: (e, t) => {
			let { value: r, size: i } = n.nbtMapper(e, t),
				{ value: a, size: o } = ((e, t) => {
					let { value: i, size: a } = n.i32(e, t);
					if (i > 16777215)
						throw Error(`array size is abnormally large, not reading: ` + i);
					let o = [],
						s = a;
					for (let a = 0; a < i; a++) {
						let i = n.nbtSwitch(e, t + s, r);
						o.push(i.value), (s += i.size);
					}
					return { value: o, size: s };
				})(e, t + i);
			return { value: { type: r, value: a }, size: i + o };
		},
		intArray: (e, t) => {
			let { value: r, size: i } = n.i32(e, t);
			if (r > 16777215)
				throw Error(`array size is abnormally large, not reading: ` + r);
			let a = [],
				o = i;
			for (let i = 0; i < r; i++) {
				let r = n.i32(e, t + o);
				a.push(r.value), (o += r.size);
			}
			return { value: a, size: o };
		},
		longArray: (e, t) => {
			let { value: r, size: i } = n.i32(e, t);
			if (r > 16777215)
				throw Error(`array size is abnormally large, not reading: ` + r);
			let a = [],
				o = i;
			for (let i = 0; i < r; i++) {
				let r = n.i64(e, t + o);
				a.push(r.value), (o += r.size);
			}
			return { value: a, size: o };
		},
		nbtMapper: (e, t) => {
			let { value: r, size: i } = n.i8(e, t);
			return {
				value:
					{
						0: `end`,
						1: `byte`,
						2: `short`,
						3: `int`,
						4: `long`,
						5: `float`,
						6: `double`,
						7: `byteArray`,
						8: `string`,
						9: `list`,
						10: `compound`,
						11: `intArray`,
						12: `longArray`,
					}[r] || r,
				size: i,
			};
		},
		nbtSwitch: (e, t, r) => {
			switch (r) {
				case `end`:
					return n.void(e, t);
				case `byte`:
					return n.i8(e, t);
				case `short`:
					return n.i16(e, t);
				case `int`:
					return n.i32(e, t);
				case `long`:
					return n.i64(e, t);
				case `float`:
					return n.f32(e, t);
				case `double`:
					return n.f64(e, t);
				case `byteArray`:
					return n.byteArray(e, t);
				case `string`:
					return n.shortString(e, t);
				case `list`:
					return n.list(e, t);
				case `compound`:
					return n.compound(e, t);
				case `intArray`:
					return n.intArray(e, t);
				case `longArray`:
					return n.longArray(e, t);
				default:
					return n.void(e, t);
			}
		},
		nbt: (e, t) => {
			let { value: r, size: i } = n.nbtMapper(e, t),
				{ value: a, size: o } = n.nbtTagName(e, t + i),
				{ value: s, size: c } = n.nbtSwitch(e, t + i + o, r);
			return { value: { type: r, name: a, value: s }, size: i + o + c };
		},
	};
	return n;
}
function doe(e, t) {
	let n = {
		compound: (e) => {
			let t = 1;
			for (let r in e)
				t += n.nbt({ name: r, type: e[r].type, value: e[r].value });
			return t;
		},
		nbtTagName: function (...e) {
			return n.shortString(...e);
		},
		i8: e.i8,
		u8: e.u8,
		i16: e.i16,
		u16: e.u16,
		i32: e.i32,
		u32: e.u32,
		f32: e.f32,
		f64: e.f64,
		li8: e.li8,
		lu8: e.lu8,
		li16: e.li16,
		lu16: e.lu16,
		li32: e.li32,
		lu32: e.lu32,
		lf32: e.lf32,
		lf64: e.lf64,
		i64: e.i64,
		li64: e.li64,
		u64: e.u64,
		lu64: e.lu64,
		varint: e.varint,
		bool: e.bool,
		pstring: e.pstring,
		buffer: e.buffer,
		void: e.void,
		bitfield: e.bitfield,
		cstring: e.cstring,
		mapper: e.mapper,
		container: e.container,
		switch: e.switch,
		shortString: (e) => {
			let t = Buffer.byteLength(e, `utf8`);
			return (t += n.lu16(t)), t;
		},
		byteArray: (e) => {
			let t = n.li32(e.length);
			for (let r = 0; r < e.length; r++) t += n.i8(e[r]);
			return t;
		},
		list: (e) => {
			let t = 0,
				r = e.type;
			t += n.nbtMapper(r);
			let i = e.value;
			return (
				(t += ((e) => {
					let t = n.li32(e.length);
					for (let i = 0; i < e.length; i++) t += n.nbtSwitch(e[i], r);
					return t;
				})(i)),
				t
			);
		},
		intArray: (e) => {
			let t = n.li32(e.length);
			for (let r = 0; r < e.length; r++) t += n.li32(e[r]);
			return t;
		},
		longArray: (e) => {
			let t = n.li32(e.length);
			for (let r = 0; r < e.length; r++) t += n.li64(e[r]);
			return t;
		},
		nbtMapper: (e) =>
			n.i8(
				{
					end: 0,
					byte: 1,
					short: 2,
					int: 3,
					long: 4,
					float: 5,
					double: 6,
					byteArray: 7,
					string: 8,
					list: 9,
					compound: 10,
					intArray: 11,
					longArray: 12,
				}[e] || e,
			),
		nbtSwitch: (e, t) => {
			switch (t) {
				case `end`:
					return n.void(e);
				case `byte`:
					return n.i8(e);
				case `short`:
					return n.li16(e);
				case `int`:
					return n.li32(e);
				case `long`:
					return n.li64(e);
				case `float`:
					return n.lf32(e);
				case `double`:
					return n.lf64(e);
				case `byteArray`:
					return n.byteArray(e);
				case `string`:
					return n.shortString(e);
				case `list`:
					return n.list(e);
				case `compound`:
					return n.compound(e);
				case `intArray`:
					return n.intArray(e);
				case `longArray`:
					return n.longArray(e);
				default:
					return n.void(e);
			}
		},
		nbt: (e) => {
			let t = 0,
				r = e.type;
			t += n.nbtMapper(r);
			let i = e.name;
			t += n.nbtTagName(i);
			let a = e.value;
			return (t += n.nbtSwitch(a, r)), t;
		},
	};
	return n;
}
function foe(e, t) {
	let n = {
		compound: (e, t, r) => {
			for (let i in e)
				r = n.nbt({ name: i, type: e[i].type, value: e[i].value }, t, r);
			return (r = n.i8(0, t, r)), r;
		},
		nbtTagName: function (...e) {
			return n.shortString(...e);
		},
		i8: e.i8,
		u8: e.u8,
		i16: e.i16,
		u16: e.u16,
		i32: e.i32,
		u32: e.u32,
		f32: e.f32,
		f64: e.f64,
		li8: e.li8,
		lu8: e.lu8,
		li16: e.li16,
		lu16: e.lu16,
		li32: e.li32,
		lu32: e.lu32,
		lf32: e.lf32,
		lf64: e.lf64,
		i64: e.i64,
		li64: e.li64,
		u64: e.u64,
		lu64: e.lu64,
		varint: e.varint,
		bool: e.bool,
		pstring: e.pstring,
		buffer: e.buffer,
		void: e.void,
		bitfield: e.bitfield,
		cstring: e.cstring,
		mapper: e.mapper,
		container: e.container,
		switch: e.switch,
		shortString: (e, t, r) => {
			let i = Buffer.byteLength(e, `utf8`);
			return (r = n.lu16(i, t, r)), t.write(e, r, i, `utf8`), r + i;
		},
		byteArray: (e, t, r) => {
			r = n.li32(e.length, t, r);
			for (let i = 0; i < e.length; i++) r = n.i8(e[i], t, r);
			return r;
		},
		list: (e, t, r) => {
			let i = e.type;
			return (
				(r = n.nbtMapper(i, t, r)),
				(r = ((e, t, r) => {
					r = n.li32(e.length, t, r);
					for (let a = 0; a < e.length; a++) r = n.nbtSwitch(e[a], t, r, i);
					return r;
				})(e.value, t, r)),
				r
			);
		},
		intArray: (e, t, r) => {
			r = n.li32(e.length, t, r);
			for (let i = 0; i < e.length; i++) r = n.li32(e[i], t, r);
			return r;
		},
		longArray: (e, t, r) => {
			r = n.li32(e.length, t, r);
			for (let i = 0; i < e.length; i++) r = n.li64(e[i], t, r);
			return r;
		},
		nbtMapper: (e, t, r) =>
			n.i8(
				{
					end: 0,
					byte: 1,
					short: 2,
					int: 3,
					long: 4,
					float: 5,
					double: 6,
					byteArray: 7,
					string: 8,
					list: 9,
					compound: 10,
					intArray: 11,
					longArray: 12,
				}[e] || e,
				t,
				r,
			),
		nbtSwitch: (e, t, r, i) => {
			switch (i) {
				case `end`:
					return n.void(e, t, r);
				case `byte`:
					return n.i8(e, t, r);
				case `short`:
					return n.li16(e, t, r);
				case `int`:
					return n.li32(e, t, r);
				case `long`:
					return n.li64(e, t, r);
				case `float`:
					return n.lf32(e, t, r);
				case `double`:
					return n.lf64(e, t, r);
				case `byteArray`:
					return n.byteArray(e, t, r);
				case `string`:
					return n.shortString(e, t, r);
				case `list`:
					return n.list(e, t, r);
				case `compound`:
					return n.compound(e, t, r);
				case `intArray`:
					return n.intArray(e, t, r);
				case `longArray`:
					return n.longArray(e, t, r);
				default:
					return n.void(e, t, r);
			}
		},
		nbt: (e, t, r) => {
			let i = e.type;
			r = n.nbtMapper(i, t, r);
			let a = e.name;
			r = n.nbtTagName(a, t, r);
			let o = e.value;
			return (r = n.nbtSwitch(o, t, r, i)), r;
		},
	};
	return n;
}
function poe(e, t) {
	let n = {
		compound: (e, t) => {
			let r = { value: {}, size: 0 };
			for (; t !== e.length; ) {
				let i = n.i8(e, t);
				if (i.value === 0) {
					r.size += i.size;
					break;
				}
				if (i.value > 20) throw Error(`Invalid tag: ${i.value} > 20`);
				let a = n.nbt(e, t);
				(t += a.size),
					(r.size += a.size),
					(r.value[a.value.name] = {
						type: a.value.type,
						value: a.value.value,
					});
			}
			return r;
		},
		nbtTagName: function (e, t) {
			let { value: r, size: i } = n.shortString(e, t);
			for (let e of r) if (e === `\0`) throw Error(`unexpected tag end`);
			return { value: r, size: i };
		},
		i8: e.i8,
		u8: e.u8,
		i16: e.i16,
		u16: e.u16,
		i32: e.i32,
		u32: e.u32,
		f32: e.f32,
		f64: e.f64,
		li8: e.li8,
		lu8: e.lu8,
		li16: e.li16,
		lu16: e.lu16,
		li32: e.li32,
		lu32: e.lu32,
		lf32: e.lf32,
		lf64: e.lf64,
		i64: e.i64,
		li64: e.li64,
		u64: e.u64,
		lu64: e.lu64,
		varint: e.varint,
		bool: e.bool,
		pstring: e.pstring,
		buffer: e.buffer,
		void: e.void,
		bitfield: e.bitfield,
		cstring: e.cstring,
		mapper: e.mapper,
		container: e.container,
		switch: e.switch,
		shortString: (e, r) => {
			let { value: i, size: a } = n.lu16(e, r);
			if (((r += a), r + i > e.length))
				throw new t(
					`Missing characters in string, found size is ` +
						e.length +
						` expected size was ` +
						(r + i),
				);
			return { value: e.toString(`utf8`, r, r + i), size: i + a };
		},
		byteArray: (e, t) => {
			let { value: r, size: i } = n.li32(e, t);
			if (r > 16777215)
				throw Error(`array size is abnormally large, not reading: ` + r);
			let a = [],
				o = i;
			for (let i = 0; i < r; i++) {
				let r = n.i8(e, t + o);
				a.push(r.value), (o += r.size);
			}
			return { value: a, size: o };
		},
		list: (e, t) => {
			let { value: r, size: i } = n.nbtMapper(e, t),
				{ value: a, size: o } = ((e, t) => {
					let { value: i, size: a } = n.li32(e, t);
					if (i > 16777215)
						throw Error(`array size is abnormally large, not reading: ` + i);
					let o = [],
						s = a;
					for (let a = 0; a < i; a++) {
						let i = n.nbtSwitch(e, t + s, r);
						o.push(i.value), (s += i.size);
					}
					return { value: o, size: s };
				})(e, t + i);
			return { value: { type: r, value: a }, size: i + o };
		},
		intArray: (e, t) => {
			let { value: r, size: i } = n.li32(e, t);
			if (r > 16777215)
				throw Error(`array size is abnormally large, not reading: ` + r);
			let a = [],
				o = i;
			for (let i = 0; i < r; i++) {
				let r = n.li32(e, t + o);
				a.push(r.value), (o += r.size);
			}
			return { value: a, size: o };
		},
		longArray: (e, t) => {
			let { value: r, size: i } = n.li32(e, t);
			if (r > 16777215)
				throw Error(`array size is abnormally large, not reading: ` + r);
			let a = [],
				o = i;
			for (let i = 0; i < r; i++) {
				let r = n.li64(e, t + o);
				a.push(r.value), (o += r.size);
			}
			return { value: a, size: o };
		},
		nbtMapper: (e, t) => {
			let { value: r, size: i } = n.i8(e, t);
			return {
				value:
					{
						0: `end`,
						1: `byte`,
						2: `short`,
						3: `int`,
						4: `long`,
						5: `float`,
						6: `double`,
						7: `byteArray`,
						8: `string`,
						9: `list`,
						10: `compound`,
						11: `intArray`,
						12: `longArray`,
					}[r] || r,
				size: i,
			};
		},
		nbtSwitch: (e, t, r) => {
			switch (r) {
				case `end`:
					return n.void(e, t);
				case `byte`:
					return n.i8(e, t);
				case `short`:
					return n.li16(e, t);
				case `int`:
					return n.li32(e, t);
				case `long`:
					return n.li64(e, t);
				case `float`:
					return n.lf32(e, t);
				case `double`:
					return n.lf64(e, t);
				case `byteArray`:
					return n.byteArray(e, t);
				case `string`:
					return n.shortString(e, t);
				case `list`:
					return n.list(e, t);
				case `compound`:
					return n.compound(e, t);
				case `intArray`:
					return n.intArray(e, t);
				case `longArray`:
					return n.longArray(e, t);
				default:
					return n.void(e, t);
			}
		},
		nbt: (e, t) => {
			let { value: r, size: i } = n.nbtMapper(e, t),
				{ value: a, size: o } = n.nbtTagName(e, t + i),
				{ value: s, size: c } = n.nbtSwitch(e, t + i + o, r);
			return { value: { type: r, name: a, value: s }, size: i + o + c };
		},
	};
	return n;
}
function moe(e, t) {
	let n = {
		compound: (e) => {
			let t = 1;
			for (let r in e)
				t += n.nbt({ name: r, type: e[r].type, value: e[r].value });
			return t;
		},
		nbtTagName: function (...e) {
			return n.shortString(...e);
		},
		i8: e.i8,
		u8: e.u8,
		i16: e.i16,
		u16: e.u16,
		i32: e.i32,
		u32: e.u32,
		f32: e.f32,
		f64: e.f64,
		li8: e.li8,
		lu8: e.lu8,
		li16: e.li16,
		lu16: e.lu16,
		li32: e.li32,
		lu32: e.lu32,
		lf32: e.lf32,
		lf64: e.lf64,
		i64: e.i64,
		li64: e.li64,
		u64: e.u64,
		lu64: e.lu64,
		varint: e.varint,
		bool: e.bool,
		pstring: e.pstring,
		buffer: e.buffer,
		void: e.void,
		bitfield: e.bitfield,
		cstring: e.cstring,
		mapper: e.mapper,
		zigzag64: e.zigzag64,
		zigzag32: e.zigzag32,
		container: e.container,
		switch: e.switch,
		shortString: (e) => {
			let t = Buffer.byteLength(e, `utf8`);
			return (t += n.varint(t)), t;
		},
		byteArray: (e) => {
			let t = n.zigzag32(e.length);
			for (let r = 0; r < e.length; r++) t += n.i8(e[r]);
			return t;
		},
		list: (e) => {
			let t = 0,
				r = e.type;
			t += n.nbtMapper(r);
			let i = e.value;
			return (
				(t += ((e) => {
					let t = n.zigzag32(e.length);
					for (let i = 0; i < e.length; i++) t += n.nbtSwitch(e[i], r);
					return t;
				})(i)),
				t
			);
		},
		intArray: (e) => {
			let t = n.zigzag32(e.length);
			for (let r = 0; r < e.length; r++) t += n.li32(e[r]);
			return t;
		},
		longArray: (e) => {
			let t = n.zigzag32(e.length);
			for (let r = 0; r < e.length; r++) t += n.li64(e[r]);
			return t;
		},
		nbtMapper: (e) =>
			n.i8(
				{
					end: 0,
					byte: 1,
					short: 2,
					int: 3,
					long: 4,
					float: 5,
					double: 6,
					byteArray: 7,
					string: 8,
					list: 9,
					compound: 10,
					intArray: 11,
					longArray: 12,
				}[e] || e,
			),
		nbtSwitch: (e, t) => {
			switch (t) {
				case `end`:
					return n.void(e);
				case `byte`:
					return n.i8(e);
				case `short`:
					return n.li16(e);
				case `int`:
					return n.zigzag32(e);
				case `long`:
					return n.zigzag64(e);
				case `float`:
					return n.lf32(e);
				case `double`:
					return n.lf64(e);
				case `byteArray`:
					return n.byteArray(e);
				case `string`:
					return n.shortString(e);
				case `list`:
					return n.list(e);
				case `compound`:
					return n.compound(e);
				case `intArray`:
					return n.intArray(e);
				case `longArray`:
					return n.longArray(e);
				default:
					return n.void(e);
			}
		},
		nbt: (e) => {
			let t = 0,
				r = e.type;
			t += n.nbtMapper(r);
			let i = e.name;
			t += n.nbtTagName(i);
			let a = e.value;
			return (t += n.nbtSwitch(a, r)), t;
		},
	};
	return n;
}
function hoe(e, t) {
	let n = {
		compound: (e, t, r) => {
			for (let i in e)
				r = n.nbt({ name: i, type: e[i].type, value: e[i].value }, t, r);
			return (r = n.i8(0, t, r)), r;
		},
		nbtTagName: function (...e) {
			return n.shortString(...e);
		},
		i8: e.i8,
		u8: e.u8,
		i16: e.i16,
		u16: e.u16,
		i32: e.i32,
		u32: e.u32,
		f32: e.f32,
		f64: e.f64,
		li8: e.li8,
		lu8: e.lu8,
		li16: e.li16,
		lu16: e.lu16,
		li32: e.li32,
		lu32: e.lu32,
		lf32: e.lf32,
		lf64: e.lf64,
		i64: e.i64,
		li64: e.li64,
		u64: e.u64,
		lu64: e.lu64,
		varint: e.varint,
		bool: e.bool,
		pstring: e.pstring,
		buffer: e.buffer,
		void: e.void,
		bitfield: e.bitfield,
		cstring: e.cstring,
		mapper: e.mapper,
		zigzag64: e.zigzag64,
		zigzag32: e.zigzag32,
		container: e.container,
		switch: e.switch,
		shortString: (e, t, r) => {
			let i = Buffer.byteLength(e, `utf8`);
			return (r = n.varint(i, t, r)), t.write(e, r, i, `utf8`), r + i;
		},
		byteArray: (e, t, r) => {
			r = n.zigzag32(e.length, t, r);
			for (let i = 0; i < e.length; i++) r = n.i8(e[i], t, r);
			return r;
		},
		list: (e, t, r) => {
			let i = e.type;
			return (
				(r = n.nbtMapper(i, t, r)),
				(r = ((e, t, r) => {
					r = n.zigzag32(e.length, t, r);
					for (let a = 0; a < e.length; a++) r = n.nbtSwitch(e[a], t, r, i);
					return r;
				})(e.value, t, r)),
				r
			);
		},
		intArray: (e, t, r) => {
			r = n.zigzag32(e.length, t, r);
			for (let i = 0; i < e.length; i++) r = n.li32(e[i], t, r);
			return r;
		},
		longArray: (e, t, r) => {
			r = n.zigzag32(e.length, t, r);
			for (let i = 0; i < e.length; i++) r = n.li64(e[i], t, r);
			return r;
		},
		nbtMapper: (e, t, r) =>
			n.i8(
				{
					end: 0,
					byte: 1,
					short: 2,
					int: 3,
					long: 4,
					float: 5,
					double: 6,
					byteArray: 7,
					string: 8,
					list: 9,
					compound: 10,
					intArray: 11,
					longArray: 12,
				}[e] || e,
				t,
				r,
			),
		nbtSwitch: (e, t, r, i) => {
			switch (i) {
				case `end`:
					return n.void(e, t, r);
				case `byte`:
					return n.i8(e, t, r);
				case `short`:
					return n.li16(e, t, r);
				case `int`:
					return n.zigzag32(e, t, r);
				case `long`:
					return n.zigzag64(e, t, r);
				case `float`:
					return n.lf32(e, t, r);
				case `double`:
					return n.lf64(e, t, r);
				case `byteArray`:
					return n.byteArray(e, t, r);
				case `string`:
					return n.shortString(e, t, r);
				case `list`:
					return n.list(e, t, r);
				case `compound`:
					return n.compound(e, t, r);
				case `intArray`:
					return n.intArray(e, t, r);
				case `longArray`:
					return n.longArray(e, t, r);
				default:
					return n.void(e, t, r);
			}
		},
		nbt: (e, t, r) => {
			let i = e.type;
			r = n.nbtMapper(i, t, r);
			let a = e.name;
			r = n.nbtTagName(a, t, r);
			let o = e.value;
			return (r = n.nbtSwitch(o, t, r, i)), r;
		},
	};
	return n;
}
function goe(e, t) {
	let n = {
		compound: (e, t) => {
			let r = { value: {}, size: 0 };
			for (; t !== e.length; ) {
				let i = n.i8(e, t);
				if (i.value === 0) {
					r.size += i.size;
					break;
				}
				if (i.value > 20) throw Error(`Invalid tag: ${i.value} > 20`);
				let a = n.nbt(e, t);
				(t += a.size),
					(r.size += a.size),
					(r.value[a.value.name] = {
						type: a.value.type,
						value: a.value.value,
					});
			}
			return r;
		},
		nbtTagName: function (e, t) {
			let { value: r, size: i } = n.shortString(e, t);
			for (let e of r) if (e === `\0`) throw Error(`unexpected tag end`);
			return { value: r, size: i };
		},
		i8: e.i8,
		u8: e.u8,
		i16: e.i16,
		u16: e.u16,
		i32: e.i32,
		u32: e.u32,
		f32: e.f32,
		f64: e.f64,
		li8: e.li8,
		lu8: e.lu8,
		li16: e.li16,
		lu16: e.lu16,
		li32: e.li32,
		lu32: e.lu32,
		lf32: e.lf32,
		lf64: e.lf64,
		i64: e.i64,
		li64: e.li64,
		u64: e.u64,
		lu64: e.lu64,
		varint: e.varint,
		bool: e.bool,
		pstring: e.pstring,
		buffer: e.buffer,
		void: e.void,
		bitfield: e.bitfield,
		cstring: e.cstring,
		mapper: e.mapper,
		zigzag64: e.zigzag64,
		zigzag32: e.zigzag32,
		container: e.container,
		switch: e.switch,
		shortString: (e, r) => {
			let { value: i, size: a } = n.varint(e, r);
			if (((r += a), r + i > e.length))
				throw new t(
					`Missing characters in string, found size is ` +
						e.length +
						` expected size was ` +
						(r + i),
				);
			return { value: e.toString(`utf8`, r, r + i), size: i + a };
		},
		byteArray: (e, t) => {
			let { value: r, size: i } = n.zigzag32(e, t);
			if (r > 16777215)
				throw Error(`array size is abnormally large, not reading: ` + r);
			let a = [],
				o = i;
			for (let i = 0; i < r; i++) {
				let r = n.i8(e, t + o);
				a.push(r.value), (o += r.size);
			}
			return { value: a, size: o };
		},
		list: (e, t) => {
			let { value: r, size: i } = n.nbtMapper(e, t),
				{ value: a, size: o } = ((e, t) => {
					let { value: i, size: a } = n.zigzag32(e, t);
					if (i > 16777215)
						throw Error(`array size is abnormally large, not reading: ` + i);
					let o = [],
						s = a;
					for (let a = 0; a < i; a++) {
						let i = n.nbtSwitch(e, t + s, r);
						o.push(i.value), (s += i.size);
					}
					return { value: o, size: s };
				})(e, t + i);
			return { value: { type: r, value: a }, size: i + o };
		},
		intArray: (e, t) => {
			let { value: r, size: i } = n.zigzag32(e, t);
			if (r > 16777215)
				throw Error(`array size is abnormally large, not reading: ` + r);
			let a = [],
				o = i;
			for (let i = 0; i < r; i++) {
				let r = n.li32(e, t + o);
				a.push(r.value), (o += r.size);
			}
			return { value: a, size: o };
		},
		longArray: (e, t) => {
			let { value: r, size: i } = n.zigzag32(e, t);
			if (r > 16777215)
				throw Error(`array size is abnormally large, not reading: ` + r);
			let a = [],
				o = i;
			for (let i = 0; i < r; i++) {
				let r = n.li64(e, t + o);
				a.push(r.value), (o += r.size);
			}
			return { value: a, size: o };
		},
		nbtMapper: (e, t) => {
			let { value: r, size: i } = n.i8(e, t);
			return {
				value:
					{
						0: `end`,
						1: `byte`,
						2: `short`,
						3: `int`,
						4: `long`,
						5: `float`,
						6: `double`,
						7: `byteArray`,
						8: `string`,
						9: `list`,
						10: `compound`,
						11: `intArray`,
						12: `longArray`,
					}[r] || r,
				size: i,
			};
		},
		nbtSwitch: (e, t, r) => {
			switch (r) {
				case `end`:
					return n.void(e, t);
				case `byte`:
					return n.i8(e, t);
				case `short`:
					return n.li16(e, t);
				case `int`:
					return n.zigzag32(e, t);
				case `long`:
					return n.zigzag64(e, t);
				case `float`:
					return n.lf32(e, t);
				case `double`:
					return n.lf64(e, t);
				case `byteArray`:
					return n.byteArray(e, t);
				case `string`:
					return n.shortString(e, t);
				case `list`:
					return n.list(e, t);
				case `compound`:
					return n.compound(e, t);
				case `intArray`:
					return n.intArray(e, t);
				case `longArray`:
					return n.longArray(e, t);
				default:
					return n.void(e, t);
			}
		},
		nbt: (e, t) => {
			let { value: r, size: i } = n.nbtMapper(e, t),
				{ value: a, size: o } = n.nbtTagName(e, t + i),
				{ value: s, size: c } = n.nbtSwitch(e, t + i + o, r);
			return { value: { type: r, name: a, value: s }, size: i + o + c };
		},
	};
	return n;
}
var _oe = {
		big: { sizeOf: coe, write: loe, read: uoe },
		little: { sizeOf: doe, write: foe, read: poe },
		littleVarint: { sizeOf: moe, write: hoe, read: goe },
	},
	{ PartialReadError: Nd } = ooe.default;
function Pd(e, t, n) {
	let r = {},
		i = (e, n) => {
			r[e] = t && !isNaN(n) ? () => n : n;
		};
	for (let t in Ad.default) i(t, Ad.default[t][e]);
	for (let t in jd.default) i(t, jd.default[t][e]);
	if (n) {
		let t =
			e === 0
				? Md.default.Read
				: e === 1
					? Md.default.Write
					: Md.default.SizeOf;
		for (let e in t) i(e, t[e][1]);
	}
	return r;
}
function Fd(e, t) {
	try {
		return e();
	} catch (e) {
		t(e);
	}
}
var voe = class {
	constructor(e, t, n) {
		(this.sizeOfCtx = e), (this.writeCtx = t), (this.readCtx = n);
	}
	read(e, t, n) {
		let r = this.readCtx[n];
		if (!r) throw Error(`missing data type: ` + n);
		return r(e, t);
	}
	write(e, t, n, r) {
		let i = this.writeCtx[r];
		if (!i) throw Error(`missing data type: ` + r);
		return i(e, t, n);
	}
	sizeOf(e, t) {
		let n = this.sizeOfCtx[t];
		if (!n) throw Error(`missing data type: ` + t);
		return typeof n == `function` ? n(e) : n;
	}
	createPacketBuffer(e, t) {
		let n = Fd(
				() => this.sizeOf(t, e),
				(e) => {
					throw ((e.message = `SizeOf error for ${e.field} : ${e.message}`), e);
				},
			),
			r = Buffer.allocUnsafe(n);
		return (
			Fd(
				() => this.write(t, r, 0, e),
				(e) => {
					throw ((e.message = `Write error for ${e.field} : ${e.message}`), e);
				},
			),
			r
		);
	}
	parsePacketBuffer(e, t, n = 0) {
		let { value: r, size: i } = Fd(
			() => this.read(t, n, e),
			(e) => {
				throw ((e.message = `Read error for ${e.field} : ${e.message}`), e);
			},
		);
		return {
			data: r,
			metadata: { size: i },
			buffer: t.slice(0, i),
			fullBuffer: t,
		};
	}
};
function Id(e) {
	let t = e === `littleVarint`,
		n = _oe[e];
	return new voe(
		n.sizeOf(Pd(2, !0, t), Nd),
		n.write(Pd(1, !1, t), Nd),
		n.read(Pd(0, !1, t), Nd),
	);
}
var Ld = Id(`big`),
	Rd = Id(`little`),
	zd = { big: Ld, little: Rd, littleVarint: Id(`littleVarint`) };
function Bd(e, t = `big`) {
	return t === !0 && (t = `little`), zd[t].createPacketBuffer(`nbt`, e);
}
function Vd(e, t = `big`) {
	return (
		t === !0 && (t = `little`),
		zd[t].parsePacketBuffer(`nbt`, e, e.startOffset).data
	);
}
var yoe = function (e) {
		let t = !0;
		return e[0] !== 31 && (t = !1), e[1] !== 139 && (t = !1), t;
	},
	Hd = (e) => e[1] === 0 && e[2] === 0 && e[3] === 0;
async function Ud(e, t) {
	yoe(e) &&
		(e = await new Promise((t, n) => {
			aoe.default.gunzip(e, (e, r) => {
				e ? n(e) : t(r);
			});
		}));
	let n = zd[t].parsePacketBuffer(`nbt`, e, e.startOffset);
	return (n.metadata.buffer = e), (n.type = t), n;
}
async function boe(e, t, n) {
	let r = null;
	if (typeof t == `function`) n = t;
	else if (t === !0 || t === `little`) r = `little`;
	else if (t === `big`) r = `big`;
	else if (t === `littleVarint`) r = `littleVarint`;
	else if (t) throw Error(`Unrecognized format: ` + t);
	if (
		((e.startOffset = e.startOffset || 0),
		!r && !e.startOffset && Hd(e) && ((e.startOffset += 8), (r = `little`)),
		r)
	)
		try {
			let t = await Ud(e, r);
			return (
				n && n(null, t.data, t.type, t.metadata),
				{ parsed: t.data, type: t.type, metadata: t.metadata }
			);
		} catch (e) {
			if (n) return n(e);
			throw e;
		}
	let i = ({ buffer: e, size: t }) => {
			let n = t,
				r = e.length - e.startOffset,
				i = e[n + e.startOffset] === 10;
			if (n < r && !i)
				throw Error(
					`Unexpected EOF at ${n}: still have ${r - n} bytes to read !`,
				);
		},
		a = null;
	try {
		(a = await Ud(e, `big`)), i(a.metadata);
	} catch (t) {
		try {
			(a = await Ud(e, `little`)), i(a.metadata);
		} catch {
			try {
				(a = await Ud(e, `littleVarint`)), i(a.metadata);
			} catch {
				if (n) return n(t);
				throw t;
			}
		}
	}
	return (
		n && n(null, a.data, a.type, a.metadata),
		{ parsed: a.data, type: a.type, metadata: a.metadata }
	);
}
function Wd(e) {
	function t(e, n) {
		return n === `compound`
			? Object.keys(e).reduce(function (t, n) {
					return (t[n] = Wd(e[n])), t;
				}, {})
			: n === `list`
				? e.value.map(function (n) {
						return t(n, e.type);
					})
				: e;
	}
	return t(e.value, e.type);
}
var Gd = {
		bool(e = !1) {
			return { type: `bool`, value: e };
		},
		short(e) {
			return { type: `short`, value: e };
		},
		byte(e) {
			return { type: `byte`, value: e };
		},
		string(e) {
			return { type: `string`, value: e };
		},
		comp(e, t = ``) {
			return { type: `compound`, name: t, value: e };
		},
		int(e) {
			return { type: `int`, value: e };
		},
		float(e) {
			return { type: `float`, value: e };
		},
		double(e) {
			return { type: `double`, value: e };
		},
		long(e) {
			return { type: `long`, value: e };
		},
		list(e) {
			return {
				type: `list`,
				value: { type: e?.type ?? `end`, value: e?.value ?? [] },
			};
		},
		byteArray(e = []) {
			return { type: `byteArray`, value: e };
		},
		shortArray(e = []) {
			return { type: `shortArray`, value: e };
		},
		intArray(e = []) {
			return { type: `intArray`, value: e };
		},
		longArray(e = []) {
			return { type: `longArray`, value: e };
		},
	},
	xoe = soe.default,
	{
		bool: Soe,
		short: Coe,
		byte: woe,
		string: Toe,
		comp: Eoe,
		int: Doe,
		float: Ooe,
		double: koe,
		long: Aoe,
		list: joe,
		byteArray: Moe,
		shortArray: Noe,
		intArray: Poe,
		longArray: Foe,
	} = Gd,
	M = {
		writeUncompressed: Bd,
		parseUncompressed: Vd,
		simplify: Wd,
		hasBedrockLevelHeader: Hd,
		parse: boe,
		parseAs: Ud,
		proto: Ld,
		protoLE: Rd,
		protos: zd,
		TagType: xoe,
		...Gd,
	},
	N = e(See()),
	Kd = class {
		constructor(e, t, n, r) {
			(this.id = e || N.default.uniqueId()),
				(this.name = t),
				(this.amount = n),
				(this.operation = r);
		}
		getID() {
			return this.id;
		}
		getName() {
			return this.name;
		}
		EUmaNrBnYcmv() {
			return this.operation;
		}
		ZzuYhmOZz() {
			return this.amount;
		}
		dmQQvnYF(e) {
			return (this.isSaved = e), this;
		}
		equals(e) {
			if (this == e) return !0;
			if (e != null && this.constructor.name == e.constructor.name) {
				let t = e;
				if (this.id != null) {
					if (this.id !== t.id) return !1;
				} else if (t.id != null) return !1;
				return !0;
			} else return !1;
		}
		toString() {
			return (
				`AttributeModifier{amount=` +
				this.amount +
				`, operation=` +
				this.operation +
				`, name='` +
				this.name +
				`', id=` +
				this.id +
				`, serialize=` +
				this.isSaved +
				`}`
			);
		}
	},
	qd = class e {
		static {
			this.potionTypes = Array(32);
		}
		static {
			this.potionMap = new Map();
		}
		constructor(t, n, r, i) {
			(this.location = n),
				(this.attributeModifierMap = new Map()),
				(this.name = ``),
				(this.statusIconIndex = -1),
				(this.id = t),
				(e.potionTypes[t] = this),
				e.potionMap.set(n, this),
				(this.isBadEffect = r),
				r ? (this.effectiveness = 0.5) : (this.effectiveness = 1),
				(this.liquidColor = i);
		}
		static getPotionFromResourceLocation(t) {
			return e.potionMap.get(t);
		}
		getIsBadEffect() {
			return this.isBadEffect;
		}
		static func_181168_c() {
			return Array.from(e.potionMap.keys());
		}
		setIconIndex(e, t) {
			return (this.statusIconIndex = e + t * 8), this;
		}
		getId() {
			return this.id;
		}
		performEffect(e, t) {}
		affectEntity(e, t, n, r, i) {}
		isInstant() {
			return !1;
		}
		isReady(e, t) {
			return !1;
		}
		setPotionName(e) {
			return (this.name = e), this;
		}
		getName() {
			return this.name;
		}
		hasStatusIcon() {
			return this.statusIconIndex >= 0;
		}
		getStatusIconIndex() {
			return this.statusIconIndex;
		}
		static getDurationString(e) {
			if (e.getIsPotionDurationMax()) return `**:**`;
			{
				let t = e.getDuration();
				return t / 20 + `:` + (t % 20);
			}
		}
		setEffectiveness(e) {
			return (this.effectiveness = e), this;
		}
		getEffectiveness() {
			return this.effectiveness;
		}
		isUsable() {
			return this.usable;
		}
		getLiquidColor() {
			return this.liquidColor;
		}
		registerPotionAttributeModifier(e, t, n, r) {
			let i = new Kd(t, this.getName(), n, r);
			return this.attributeModifierMap.set(e, i), this;
		}
		getAttributeModifierMap() {
			return this.attributeModifierMap;
		}
		removeAttributesModifiersFromEntity(e, t, n) {
			for (let [e, n] of this.attributeModifierMap.entries())
				t.mOyGdxyPZNSyNrbKqQEk(e)?.removeModifier(n.getID());
		}
		applyAttributesModifiersToEntity(e, t, n) {
			for (let [e, r] of this.attributeModifierMap.entries()) {
				let i = t.mOyGdxyPZNSyNrbKqQEk(e);
				if (i != null) {
					let e = r;
					i.removeModifier(r.getID()),
						i.applyModifier(
							new Kd(
								e.getID(),
								this.getName() + ` ` + n,
								this.getAttributeModifierAmount(n, e),
								e.EUmaNrBnYcmv(),
							),
						);
				}
			}
		}
		getAttributeModifierAmount(e, t) {
			return t.ZzuYhmOZz() * (e + 1);
		}
	},
	Ioe = {
		none: `No Effects`,
		speed: `Swiftness`,
		slowness: `Slowness`,
		haste: `Haste`,
		mining_fatigue: `Mining Fatigue`,
		strength: `Strength`,
		instant_health: `Instant Health`,
		instant_damage: `Instant Damage`,
		jump_boost: `Jump Boost`,
		nausea: `Nausea`,
		regeneration: `Healing`,
		resistance: `Resistance`,
		fire_resistance: `Fire Resistance`,
		water_breathing: `Water Breathing`,
		invisibility: `Invisibility`,
		blindness: `Blindness`,
		night_vision: `Night Vision`,
		hunger: `Hunger`,
		weakness: `Weakness`,
		poison: `Poison`,
		wither: `Wither`,
		health_boost: `Health Boost`,
		absorption: `Absorption`,
		saturation: `Saturation`,
		glowing: `Glowing`,
		luck: `Luck`,
		unluck: `Bad Luck`,
		levitation: `Levitation`,
		slow_falling: `Slow Falling`,
		conduit_power: `Conduit Power`,
		dolphins_grace: `Dolphin's Grace`,
		bad_omen: `Bad Omen`,
		hero_of_the_village: `Hero of the Village`,
	},
	Jd = class e {
		constructor(t, n, r = 0, i = !1, a = !0) {
			(this.potionID = t),
				(this.duration = e.toUint(n)),
				(this.amplifier = e.toUint(r)),
				(this.isAmbient = i),
				(this.showParticles = a);
		}
		static toUint(e) {
			return Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0;
		}
		clone() {
			let t = new e(this.potionID, this.duration, this.amplifier);
			return (
				t.setSplashPotion(this.isSplashPotion),
				t.setPotionDurationMax(this.isPotionDurationMax),
				(t.showParticles = this.showParticles),
				(t.color = this.color),
				t
			);
		}
		getColor() {
			return this.color;
		}
		setColor(e) {
			this.color = e;
		}
		combine(e) {
			this.potionID != e.potionID &&
				S.warn(`This method should only be called for matching effects!`),
				e.amplifier > this.amplifier
					? ((this.amplifier = e.amplifier), (this.duration = e.duration))
					: e.amplifier == this.amplifier && this.duration < e.duration
						? (this.duration = e.duration)
						: !e.isAmbient && this.isAmbient && (this.isAmbient = e.isAmbient),
				(this.showParticles = e.showParticles),
				(this.color = e.color);
		}
		getPotionID() {
			return this.potionID;
		}
		getDuration() {
			return this.duration;
		}
		getAmplifier() {
			return this.amplifier;
		}
		setSplashPotion(e) {
			this.isSplashPotion = e;
		}
		getIsAmbient() {
			return this.isAmbient;
		}
		getIsShowParticles() {
			return this.showParticles;
		}
		onUpdate(e) {
			return (
				this.duration > 0 &&
					(qd.potionTypes[this.potionID].isReady(
						this.duration,
						this.amplifier,
					) && this.performEffect(e),
					this.deincrementDuration()),
				this.duration > 0
			);
		}
		deincrementDuration() {
			return --this.duration;
		}
		performEffect(e) {
			this.duration > 0 &&
				qd.potionTypes[this.potionID].performEffect(e, this.amplifier);
		}
		getEffectName() {
			return Ioe[qd.potionTypes[this.potionID].location] ?? `Unknown Effect`;
		}
		hashCode() {
			return this.potionID;
		}
		toString() {
			let e = ``;
			return (
				(e =
					this.getAmplifier() > 0
						? this.getEffectName() +
							` x ` +
							(this.getAmplifier() + 1) +
							`, Duration: ` +
							this.getDuration()
						: this.getEffectName() + `, Duration: ` + this.getDuration()),
				this.isSplashPotion && (e += `, Splash: true`),
				this.showParticles || (e += `, Particles: false`),
				qd.potionTypes[this.potionID].isUsable() ? `(` + e + `)` : e
			);
		}
		equals(t) {
			if (t instanceof e) {
				let e = t;
				return (
					this.potionID == e.potionID &&
					this.amplifier == e.amplifier &&
					this.duration == e.duration &&
					this.isSplashPotion == e.isSplashPotion &&
					this.isAmbient == e.isAmbient
				);
			} else return !1;
		}
		writeCustomPotionEffectToNBT(e) {
			return (
				(e.Id = M.int(this.getPotionID())),
				(e.Amplifier = M.int(this.getAmplifier())),
				(e.Duration = M.int(this.getDuration())),
				(e.Ambient = M.byte(+!!this.getIsAmbient())),
				(e.ShowParticles = M.byte(+!!this.getIsShowParticles())),
				this.color !== void 0 && (e.Color = M.int(this.color)),
				e
			);
		}
		static readCustomPotionEffectFromNBT(t) {
			let n = t.Id;
			if (n >= 0 && n < qd.potionTypes.length && qd.potionTypes[n] != null) {
				let r = t.Amplifier,
					i = t.Duration,
					a = t.Ambient,
					o = !0;
				t.ShowParticles && (o = t.ShowParticles);
				let s = new e(n, i, r, a, o);
				return t.Color !== void 0 && s.setColor(t.Color), s;
			} else return null;
		}
		setPotionDurationMax(e) {
			this.isPotionDurationMax = e;
		}
		getIsPotionDurationMax() {
			return this.isPotionDurationMax;
		}
	},
	Yd = class extends Wu {
		constructor(e, t, n) {
			super(e),
				(this.healAmount = t),
				(this.saturationModifier = n),
				(this.itemUseDuration = 32);
		}
		onItemUseFinish(e, t, n) {
			return (
				--e.stackSize,
				n.getFoodStats().addStatsFromFood(this, e),
				t.isClient &&
					t.playSoundAtEntity(n, `random.burp`, 0.5, Math.random() * 0.1 + 0.9),
				this.onFoodEaten(e, t, n),
				e
			);
		}
		onFoodEaten(e, t, n) {
			t.isServer &&
				this.potionId > 0 &&
				Math.random() < this.potionEffectProbability &&
				n.addPotionEffect(
					new Jd(this.potionId, this.potionDuration * 20, this.potionAmplifier),
				);
		}
		getMaxItemUseDuration(e) {
			return 32;
		}
		getItemUseAction(e) {
			return Bu.EAT;
		}
		onItemRightClick(e, t, n) {
			return (
				n.GbFofo(this.alwaysEdible) &&
					n.setItemInUse(e, this.getMaxItemUseDuration(e)),
				e
			);
		}
		getHealAmount(e) {
			return this.healAmount;
		}
		getSaturationModifier(e) {
			return this.saturationModifier;
		}
		setAlwaysEdible(e) {
			return (this.alwaysEdible = e), this;
		}
		setPotionEffect(e, t, n, r) {
			return (
				(this.potionId = e),
				(this.potionDuration = t),
				(this.potionAmplifier = n),
				(this.potionEffectProbability = r),
				this
			);
		}
	},
	Loe = class e extends Wu {
		static {
			this.HEAL = 2;
		}
		constructor() {
			super(`lumen_shard`);
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(t, n, r) {
			return r.getHealth() <= 0 || r.getHealth() >= r.getMaxHealth()
				? t
				: (r.abilities.creative || --t.stackSize,
					n.isServer &&
						(r.heal(e.HEAL), n.playSoundAtEntity(r, `random.orb`, 0.4, 1.4)),
					t);
		}
	},
	Roe = class extends Wu {
		constructor() {
			super(`cloud_parachute`), (this.maxStackSize = 1);
		}
	},
	zoe = 19,
	Boe = class extends Yd {
		constructor() {
			super(`pale_apple`, 4, 0.3), (this.alwaysEdible = !0);
		}
		onFoodEaten(e, t, n) {
			super.onFoodEaten(e, t, n), t.isServer && n.LDlhzJFrNUdAXXQuDF(zoe);
		}
	},
	Xd = null;
function Voe(e) {
	Xd = e;
}
var Hoe = class extends Wu {
		constructor() {
			super(`sky_horn`);
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(e, t, n) {
			return t.isServer
				? Xd == null || !Xd(t, n)
					? (t.playSoundAtEntity(n, `note.bassattack`, 1, 0.5),
						n.sendMessage(
							`\\gray\\The horn echoes, but nothing answers. Blow it in the open sky of the Aether.`,
						),
						e)
					: (t.playSoundAtEntity(n, `mob.enderdragon.growl`, 2, 0.6),
						n.abilities.creative || --e.stackSize,
						e)
				: e;
		}
	},
	Zd = class e {
		static {
			this.POSITIVE = new e(1, `Towards positive`);
		}
		static {
			this.NEGATIVE = new e(-1, `Towards negative`);
		}
		constructor(e, t) {
			(this.offset = e),
				(this.description = t),
				(this.offset = e),
				(this.description = t);
		}
	},
	Qd = class e {
		static {
			this.HORIZONTAL = new e(`horizontal`);
		}
		static {
			this.VERTICAL = new e(`vertical`);
		}
		constructor(e) {
			this.direction = e;
		}
		init() {
			this.direction === `horizontal`
				? (this.facings = [F.NORTH, F.EAST, F.SOUTH, F.WEST])
				: this.direction === `vertical` && (this.facings = [F.UP, F.DOWN]);
		}
		static getHorizontal() {
			return [F.NORTH, F.EAST, F.SOUTH, F.WEST];
		}
		static randomHorizontal() {
			return [F.NORTH, F.EAST, F.SOUTH, F.WEST][Math.floor(Math.random() * 4)];
		}
		static getVertical() {
			return [F.UP, F.DOWN];
		}
		random() {
			return this.facings || this.init(), (0, N.sample)(this.facings);
		}
		equals(e) {
			return this.direction === e.direction;
		}
	},
	P = class e {
		static {
			this.X = new e(`x`, Qd.HORIZONTAL, 0);
		}
		static {
			this.Y = new e(`y`, Qd.VERTICAL, 1);
		}
		static {
			this.Z = new e(`z`, Qd.HORIZONTAL, 2);
		}
		static {
			this.VALUES = [this.X, this.Y, this.Z];
		}
		constructor(e, t, n) {
			(this.name = e), (this.plane = t), (this.index = n);
		}
		equals(e) {
			return this.name === e.name;
		}
		notEquals(e) {
			return !this.equals(e);
		}
		inverseCrossProduct() {
			switch (this) {
				case e.X:
					return [F.UP, F.NORTH];
				case e.Y:
					return [F.NORTH, F.EAST];
				case e.Z:
					return [F.UP, F.EAST];
			}
			throw `Impossible state`;
		}
		static byName(t) {
			if (t === `x`) return e.X;
			if (t === `y`) return e.Y;
			if (t === `z`) return e.Z;
			throw Error();
		}
		toJSON() {
			return this.name;
		}
		isVertical() {
			return this.plane.equals(Qd.VERTICAL);
		}
		isHorizontal() {
			return this.plane.equals(Qd.HORIZONTAL);
		}
		getPlane() {
			return this.plane;
		}
	},
	F = class e {
		static {
			this.DOWN = new e(0, 1, -1, `down`, Zd.NEGATIVE, P.Y, new E(0, -1, 0));
		}
		static {
			this.UP = new e(1, 0, -1, `up`, Zd.POSITIVE, P.Y, new E(0, 1, 0));
		}
		static {
			this.NORTH = new e(2, 3, 0, `north`, Zd.NEGATIVE, P.Z, new E(0, 0, -1));
		}
		static {
			this.SOUTH = new e(3, 2, 2, `south`, Zd.POSITIVE, P.Z, new E(0, 0, 1));
		}
		static {
			this.WEST = new e(4, 5, 1, `west`, Zd.NEGATIVE, P.X, new E(-1, 0, 0));
		}
		static {
			this.EAST = new e(5, 4, 3, `east`, Zd.POSITIVE, P.X, new E(1, 0, 0));
		}
		static {
			this.getByName = {
				down: e.DOWN,
				up: e.UP,
				north: e.NORTH,
				south: e.SOUTH,
				west: e.WEST,
				east: e.EAST,
			};
		}
		static {
			this.VALUES = [e.DOWN, e.UP, e.NORTH, e.SOUTH, e.WEST, e.EAST];
		}
		static {
			this.HORIZONTALS = [e.SOUTH, e.WEST, e.NORTH, e.EAST];
		}
		constructor(e, t, n, r, i, a, o) {
			(this.index = e),
				(this.opposite = t),
				(this.horizontalIndex = n),
				(this.name = r),
				(this.axisDirection = i),
				(this.axis = a),
				(this.directionVec = o);
		}
		getOpposite() {
			return e.fromIndex(this.opposite);
		}
		getHorizontalIndex() {
			return this.horizontalIndex;
		}
		isHorizontal() {
			return this.axis.isHorizontal();
		}
		toJSON() {
			return this.name;
		}
		valueOf() {
			return this.index;
		}
		toProto() {
			return this.index;
		}
		getAxis() {
			return this.axis;
		}
		getIndex() {
			return this.index;
		}
		rotateAround(t) {
			switch (t) {
				case P.X:
					return this != e.WEST && this != e.EAST ? this.rotateX() : this;
				case P.Y:
					return this != e.UP && this != e.DOWN ? this.rotateY() : this;
				case P.Z:
					return this != e.NORTH && this != e.SOUTH ? this.rotateZ() : this;
				default:
					throw Error(`Unable to get CW facing for axis ` + t);
			}
		}
		rotateY() {
			switch (this) {
				case e.NORTH:
					return e.EAST;
				case e.EAST:
					return e.SOUTH;
				case e.SOUTH:
					return e.WEST;
				case e.WEST:
					return e.NORTH;
				default:
					throw Error(`Unable to get Axis.Y-rotated facing of ` + this);
			}
		}
		rotateX() {
			switch (this) {
				case e.NORTH:
					return e.DOWN;
				case e.EAST:
				case e.WEST:
				default:
					throw Error(`Unable to get Axis.X-rotated facing of ` + this);
				case e.SOUTH:
					return e.UP;
				case e.UP:
					return e.NORTH;
				case e.DOWN:
					return e.SOUTH;
			}
		}
		rotateZ() {
			switch (this) {
				case e.EAST:
					return e.DOWN;
				case e.WEST:
					return e.UP;
				case e.UP:
					return e.EAST;
				case e.DOWN:
					return e.WEST;
				default:
					throw Error(`Unable to get z axis rotated facing of ` + this);
			}
		}
		rotateYCCW() {
			switch (this) {
				case e.NORTH:
					return e.WEST;
				case e.EAST:
					return e.NORTH;
				case e.SOUTH:
					return e.EAST;
				case e.WEST:
					return e.SOUTH;
				default:
					throw Error(`Unable to get y axis CCW facing of ` + this);
			}
		}
		getFrontOffsetX() {
			return this.axis == P.X ? this.axisDirection.offset : 0;
		}
		getFrontOffsetY() {
			return this.axis == P.Y ? this.axisDirection.offset : 0;
		}
		getFrontOffsetZ() {
			return this.axis == P.Z ? this.axisDirection.offset : 0;
		}
		static getHorizontal(t) {
			return e.HORIZONTALS[Math.abs(t % e.HORIZONTALS.length)];
		}
		static random() {
			return (0, N.sample)(e.VALUES);
		}
		static fromIndex(t) {
			return e.VALUES[Math.abs(t % e.VALUES.length)];
		}
		static {
			this.getFront = e.fromIndex;
		}
		static fromVector(t) {
			let n = e.NORTH,
				r = Number.MIN_VALUE;
			for (let e of this.VALUES) {
				let i =
					t.x * e.directionVec.x +
					t.y * e.directionVec.y +
					t.z * e.directionVec.z;
				i > r && ((r = i), (n = e));
			}
			return n;
		}
		toVector() {
			return this.directionVec;
		}
		static toVector(t) {
			switch (t) {
				case e.EAST:
					return new E(1, 0, 0);
				case e.WEST:
					return new E(-1, 0, 0);
				case e.NORTH:
					return new E(0, 0, -1);
				case e.SOUTH:
					return new E(0, 0, 1);
			}
		}
		toArray() {
			return this.directionVec.toArray();
		}
		static fromAngle(t) {
			return e.getHorizontal(Math.floor(t / 90 + 0.5) & 3);
		}
		static fromJSON(t) {
			return e.getByName[t];
		}
		static fromDirectionAndAxis(e, t) {
			for (let n of this.VALUES)
				if (n.axisDirection == e && n.axis == t) return n;
			throw Error(`No such direction: ` + e + ` ` + t);
		}
		toAngleRadians() {
			return this.horizontalIndex * 0.5 * Math.PI;
		}
	},
	Uoe = class extends Wu {
		constructor(e) {
			super(e.name), (this.block = e);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			let c = n.getBlockState(r),
				l = c.getBlock();
			if (
				(l == G.snow && c.getProp(`layers`) < 1
					? (i = F.UP)
					: l.isReplaceable || (r = r.offset(i)),
				!t.canPlayerEdit(r, i, e) || e.stackSize == 0)
			)
				return !1;
			if (n.canBlockBePlaced(c, r, !1, t)) {
				let c = this.block.onBlockPlaced(n, r, i, a, o, s, 0, t);
				if (n.setBlockState(r, c, 3))
					return (
						(c = n.getBlockState(r)),
						c.getBlock().equals(this.block) &&
							c.getBlock().onBlockPlacedBy(n, r, c, t, e),
						--e.stackSize,
						!0
					);
			}
			return !1;
		}
	},
	$d = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBItemStack`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `present`, kind: `scalar`, T: 8 },
				{ no: 2, name: `id`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 3, name: `stackSize`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 5, name: `durability`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 4, name: `data`, kind: `scalar`, T: 9, opt: !0 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	ef = class {},
	tf = class extends ef {
		constructor(e) {
			super(), (this.entity = e);
		}
		get world() {
			return this.entity.world;
		}
	},
	nf = class extends tf {
		constructor(e, t, n) {
			super(e),
				(this.damagee = e),
				(this.cause = t),
				(this.damage = n),
				(this.cancelled = !1),
				(this.knockbackMultiplier = 1);
		}
	},
	rf = class extends nf {
		constructor(e, t, n, r) {
			super(t, n, r), (this.damager = e);
		}
	},
	af = class extends ef {
		constructor(e) {
			super(), (this.who = e);
		}
	},
	Woe = class extends af {
		constructor(e) {
			super(e);
		}
	},
	of = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBBlockPos`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `x`, kind: `scalar`, T: 17 },
				{ no: 2, name: `y`, kind: `scalar`, T: 17 },
				{ no: 3, name: `z`, kind: `scalar`, T: 17 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	I = class e {
		static {
			this.ORIGIN = new e(0, 0, 0);
		}
		getX() {
			return this.x;
		}
		getY() {
			return this.y;
		}
		getZ() {
			return this.z;
		}
		static fromVector(t) {
			return new e(t.x, t.y, t.z);
		}
		static fromJSON(t) {
			return new e(t.x || 0, t.y || 0, t.z || 0);
		}
		static fromProto(t) {
			return new e(Number(t.x), Number(t.y), Number(t.z));
		}
		static fromString(t) {
			let [n, r, i] = t.split(`,`).map((e) => parseInt(e));
			return new e(n, r, i);
		}
		toVec3() {
			return new E(this.x, this.y, this.z);
		}
		toArray() {
			return [this.x, this.y, this.z];
		}
		static fromArray(t) {
			return new e(t[0], t[1], t[2]);
		}
		constructor(e, t, n) {
			(this.x = Math.floor(e)),
				(this.y = Math.floor(t)),
				(this.z = Math.floor(n));
		}
		static fromEntity(t) {
			return new e(t.pos.x, t.pos.y, t.pos.z);
		}
		toAABB() {
			return new rr().setFromCenterAndSize(
				new E(this.x + 0.5, this.y + 0.5, this.z + 0.5),
				new E(0.5, 0.5, 0.5),
			);
		}
		set(e, t, n) {
			(this.x = Math.floor(e)),
				(this.y = Math.floor(t)),
				(this.z = Math.floor(n));
		}
		setInt(e, t, n) {
			(this.x = e), (this.y = t), (this.z = n);
		}
		add(t, n, r) {
			return t === 0 && n === 0 && r === 0
				? this
				: new e(this.x + t, this.y + n, this.z + r);
		}
		subtract(t, n, r) {
			return t === 0 && n === 0 && r === 0
				? this
				: new e(this.x - t, this.y - n, this.z - r);
		}
		cellPos() {
			return [
				Math.floor(this.x / 16),
				Math.floor(this.y / 16),
				Math.floor(this.z / 16),
			];
		}
		up(t = 1) {
			return t === 0 ? this : new e(this.x, this.y + t, this.z);
		}
		down(t = 1) {
			return t === 0 ? this : new e(this.x, this.y - t, this.z);
		}
		north(t = 1) {
			return t === 0 ? this : new e(this.x, this.y, this.z - t);
		}
		south(t = 1) {
			return t === 0 ? this : new e(this.x, this.y, this.z + t);
		}
		east(t = 1) {
			return t === 0 ? this : new e(this.x + t, this.y, this.z);
		}
		west(t = 1) {
			return t === 0 ? this : new e(this.x - t, this.y, this.z);
		}
		distanceTo(e) {
			return Math.hypot(this.x - e.x, this.y - e.y, this.z - e.z);
		}
		distanceToSquared(e) {
			return (this.x - e.x) ** 2 + (this.y - e.y) ** 2 + (this.z - e.z) ** 2;
		}
		offset(t, n = 1) {
			let r = t.directionVec;
			return new e(this.x + r.x * n, this.y + r.y * n, this.z + r.z * n);
		}
		equals(e) {
			return this.x === e.x && this.y === e.y && this.z === e.z;
		}
		toProto() {
			return new of({ x: this.x, y: this.y, z: this.z });
		}
		toString() {
			return `${this.x},${this.y},${this.z}`;
		}
		static getAllInBoxMutable(t, n) {
			let r = [];
			for (let i = t.x; i <= n.x; i++)
				for (let a = t.y; a <= n.y; a++)
					for (let o = t.z; o <= n.z; o++) r.push(new e(i, a, o));
			return r;
		}
		clone() {
			return new e(this.x, this.y, this.z);
		}
		static rxapmivfXuh(e, t) {
			return { [Symbol.iterator]: () => Goe(e, t) };
		}
	};
function* Goe(e, t) {
	let n = new I(Math.min(e.x, t.x), Math.min(e.y, t.y), Math.min(e.z, t.z)),
		r = new I(Math.max(e.x, t.x), Math.max(e.y, t.y), Math.max(e.z, t.z)),
		i = n;
	for (;;) {
		if ((yield i, i.equals(r))) return;
		let e = i.x,
			t = i.y,
			a = i.z;
		e < r.x
			? e++
			: t < r.y
				? ((e = n.x), t++)
				: a < r.z && ((e = n.x), (t = n.y), a++),
			(i = new I(e, t, a));
	}
}
var Koe = 0.25,
	qoe = 0.12,
	Joe = [
		`levium_helmet`,
		`levium_chestplate`,
		`levium_leggings`,
		`levium_boots`,
	];
function sf(e) {
	for (let t = 0; t < 4; t++) if (e[t]?.item?.name !== Joe[t]) return !1;
	return !0;
}
function cf(e) {
	return e?.item?.name === `cloud_parachute`;
}
var lf = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBVector3`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `x`, kind: `scalar`, T: 17 },
				{ no: 2, name: `y`, kind: `scalar`, T: 17 },
				{ no: 3, name: `z`, kind: `scalar`, T: 17 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	uf = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBFloatVector3`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `x`, kind: `scalar`, T: 2 },
				{ no: 2, name: `y`, kind: `scalar`, T: 2 },
				{ no: 3, name: `z`, kind: `scalar`, T: 2 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	df = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEntityVelocity`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `motion`, kind: `message`, T: uf },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	ff = class e extends A {
		constructor(e) {
			super(),
				(this.x = 0),
				(this.z = 0),
				(this.cells = []),
				(this.tileEntities = []),
				(this.dimension = 0),
				(this.biomes = []),
				(this.hash = ``),
				ru.util.initPartial(e, this);
		}
		static {
			this.runtime = ru;
		}
		static {
			this.typeName = `CPacketChunkData`;
		}
		static {
			this.fields = ru.util.newFieldList(() => [
				{ no: 1, name: `x`, kind: `scalar`, T: 17 },
				{ no: 2, name: `z`, kind: `scalar`, T: 17 },
				{ no: 3, name: `cells`, kind: `message`, T: pf, repeated: !0 },
				{ no: 4, name: `tileEntities`, kind: `message`, T: mf, repeated: !0 },
				{ no: 5, name: `dimension`, kind: `scalar`, T: 5 },
				{ no: 6, name: `biomes`, kind: `scalar`, T: 13, repeated: !0 },
				{ no: 7, name: `hash`, kind: `scalar`, T: 9 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return ru.util.equals(e, t, n);
		}
	},
	pf = class e extends A {
		constructor(e) {
			super(),
				(this.y = 0),
				(this.bitsPerEntry = 0),
				(this.palette = []),
				(this.bitArray = new Uint8Array()),
				(this.blockRefCount = 0),
				ru.util.initPartial(e, this);
		}
		static {
			this.runtime = ru;
		}
		static {
			this.typeName = `PBCell`;
		}
		static {
			this.fields = ru.util.newFieldList(() => [
				{ no: 7, name: `y`, kind: `scalar`, T: 13 },
				{ no: 2, name: `bitsPerEntry`, kind: `scalar`, T: 13 },
				{ no: 3, name: `palette`, kind: `scalar`, T: 13, repeated: !0 },
				{ no: 6, name: `bitArray`, kind: `scalar`, T: 12 },
				{ no: 5, name: `blockRefCount`, kind: `scalar`, T: 13 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return ru.util.equals(e, t, n);
		}
	},
	mf = class e extends A {
		constructor(e) {
			super(),
				(this.x = 0),
				(this.y = 0),
				(this.z = 0),
				(this.nbt = new Uint8Array()),
				ru.util.initPartial(e, this);
		}
		static {
			this.runtime = ru;
		}
		static {
			this.typeName = `PBTileEntity`;
		}
		static {
			this.fields = ru.util.newFieldList(() => [
				{ no: 1, name: `x`, kind: `scalar`, T: 17 },
				{ no: 2, name: `y`, kind: `scalar`, T: 13 },
				{ no: 3, name: `z`, kind: `scalar`, T: 17 },
				{ no: 5, name: `nbt`, kind: `scalar`, T: 12 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return ru.util.equals(e, t, n);
		}
	},
	hf = class e {
		constructor() {
			(this.pos = I.ORIGIN),
				(this.tileEntityInvalid = !1),
				(this.canTick = this.update !== e.prototype.update);
		}
		writeToNBT(e) {
			(e.id = M.string(this.name)),
				(e.x = M.int(this.pos.x)),
				(e.y = M.int(this.pos.y)),
				(e.z = M.int(this.pos.z));
		}
		readFromNBT(e) {
			this.pos = new I(e.x, e.y, e.z);
		}
		writeItemsToNBT(e, t) {
			let n = [];
			for (let [e, r] of t.entries())
				if (r) {
					let t = r.toNBT();
					(t.Slot = M.int(e)), n.push(t);
				}
			e.Items = M.list(M.comp(n));
		}
		readItemsFromNBT(e, t) {
			if (e.Items)
				for (let n of e.Items) {
					let e = n.Slot;
					e < 0 || e >= t.length || (t[e] = U.fromNBT(n));
				}
		}
		update() {}
		markDirty() {
			if (
				this.world != null &&
				(this.world.markChunkDirty(this.pos), this.world.isServer)
			) {
				this.world.noteTileContentChange?.(this.pos);
				let e = this.world.getBlockState(this.pos).getBlock();
				e.hasComparatorInputOverride() &&
					this.world.updateComparatorOutputLevel(this.pos, e);
			}
		}
		getDistanceSq(e, t, n) {
			let r = this.pos.x + 0.5 - e,
				i = this.pos.y + 0.5 - t,
				a = this.pos.z + 0.5 - n;
			return r * r + i * i + a * a;
		}
		getPos() {
			return this.pos;
		}
		getDescriptionPacket() {
			return null;
		}
		isInvalid() {
			return this.tileEntityInvalid;
		}
		invalidate() {
			this.tileEntityInvalid = !0;
		}
		validate() {
			this.tileEntityInvalid = !1;
		}
		receiveClientEvent(e, t) {
			return !1;
		}
		updateContainingBlockInfo() {}
		setPos(e) {
			this.pos = e;
		}
		func_183000_F() {
			return !1;
		}
		toNBT() {
			let e = {};
			return this.writeToNBT(e), M.comp(e);
		}
		toProto() {
			let e = Bd(this.toNBT());
			return new mf({ x: this.pos.x, y: this.pos.y, z: this.pos.z, nbt: e });
		}
	},
	gf = class extends hf {
		constructor(...e) {
			super(...e), (this.name = `bed`);
		}
	},
	_f = class {
		constructor(e, t, n) {
			(this.blockState = e), (this.world = t), (this.pos = n);
		}
		get blockType() {
			return this.blockState.block;
		}
		setAir() {
			this.world.setAir(this.pos);
		}
		getLocation() {
			return this.pos;
		}
	},
	vf = class extends ef {
		constructor(e) {
			super(), (this.block = e);
		}
	},
	Yoe = class extends vf {
		constructor(e, t) {
			super(e), (this.toPos = t), (this.cancelled = !1);
		}
	},
	yf = class extends vf {
		constructor(e, t) {
			super(e), (this.cancelled = !1), (this.replacedBlockState = t);
		}
	},
	L = class e {
		static {
			this.PARTICLES = new Map();
		}
		static {
			this.PARTICLE_BY_NAME = new Map();
		}
		static {
			this.PARTICLE_NAMES = [];
		}
		static {
			this.EXPLOSION_NORMAL = new e(`explode`, 0, !0);
		}
		static {
			this.EXPLOSION_LARGE = new e(`largeexplode`, 1, !0);
		}
		static {
			this.EXPLOSION_HUGE = new e(`hugeexplosion`, 2, !0);
		}
		static {
			this.FIREWORKS_SPARK = new e(`fireworksSpark`, 3, !1);
		}
		static {
			this.WATER_BUBBLE = new e(`bubble`, 4, !1);
		}
		static {
			this.WATER_SPLASH = new e(`splash`, 5, !1);
		}
		static {
			this.WATER_WAKE = new e(`wake`, 6, !1);
		}
		static {
			this.SUSPENDED = new e(`suspended`, 7, !1);
		}
		static {
			this.SUSPENDED_DEPTH = new e(`depthsuspend`, 8, !1);
		}
		static {
			this.CRIT = new e(`crit`, 9, !0);
		}
		static {
			this.CRIT_MAGIC = new e(`magicCrit`, 10, !1);
		}
		static {
			this.SMOKE_NORMAL = new e(`smoke`, 11, !1);
		}
		static {
			this.SMOKE_LARGE = new e(`largesmoke`, 12, !1);
		}
		static {
			this.SPELL = new e(`spell`, 13, !1);
		}
		static {
			this.SPELL_INSTANT = new e(`instantSpell`, 14, !1);
		}
		static {
			this.SPELL_MOB = new e(`mobSpell`, 15, !1);
		}
		static {
			this.SPELL_MOB_AMBIENT = new e(`mobSpellAmbient`, 16, !1);
		}
		static {
			this.SPELL_WITCH = new e(`witchMagic`, 17, !1);
		}
		static {
			this.DRIP_WATER = new e(`dripWater`, 18, !1);
		}
		static {
			this.DRIP_LAVA = new e(`dripLava`, 19, !1);
		}
		static {
			this.VILLAGER_ANGRY = new e(`angryVillager`, 20, !1);
		}
		static {
			this.VILLAGER_HAPPY = new e(`happyVillager`, 21, !1);
		}
		static {
			this.TOWN_AURA = new e(`townaura`, 22, !1);
		}
		static {
			this.NOTE = new e(`note`, 23, !1);
		}
		static {
			this.PORTAL = new e(`portal`, 24, !1);
		}
		static {
			this.ENCHANTMENT_TABLE = new e(`enchantmenttable`, 25, !1);
		}
		static {
			this.FLAME = new e(`flame`, 26, !1);
		}
		static {
			this.LAVA = new e(`lava`, 27, !1);
		}
		static {
			this.FOOTSTEP = new e(`footstep`, 28, !1);
		}
		static {
			this.CLOUD = new e(`cloud`, 29, !1);
		}
		static {
			this.REDSTONE = new e(`reddust`, 30, !1);
		}
		static {
			this.SNOWBALL = new e(`snowballpoof`, 31, !1);
		}
		static {
			this.SNOW_SHOVEL = new e(`snowshovel`, 32, !1);
		}
		static {
			this.SLIME = new e(`slime`, 33, !1);
		}
		static {
			this.HEART = new e(`heart`, 34, !1);
		}
		static {
			this.BARRIER = new e(`barrier`, 35, !1);
		}
		static {
			this.ITEM_CRACK = new e(`iconcrack_`, 36, !1, 2);
		}
		static {
			this.BLOCK_CRACK = new e(`blockcrack_`, 37, !1, 1);
		}
		static {
			this.BLOCK_DUST = new e(`blockdust_`, 38, !1, 1);
		}
		static {
			this.WATER_DROP = new e(`droplet`, 39, !1);
		}
		static {
			this.ITEM_TAKE = new e(`take`, 40, !1);
		}
		static {
			this.MOB_APPEARANCE = new e(`mobappearance`, 41, !0);
		}
		static {
			this.COLOR = new e(`color`, 42, !1);
		}
		static {
			this.AETHER_PORTAL = new e(`aetherportal`, 43, !1);
		}
		static {
			this.SOUL_FIRE_FLAME = new e(`soulfireflame`, 44, !1);
		}
		constructor(t, n, r, i = 0) {
			(this.particleName = t),
				(this.particleID = n),
				(this.shouldIgnoreRange = r),
				(this.argumentCount = i),
				e.PARTICLES.set(n, this),
				e.PARTICLE_BY_NAME.set(t, this),
				e.PARTICLE_NAMES.push(t);
		}
		static getParticleNames() {
			return e.PARTICLE_NAMES;
		}
		static getParticleFromName(t) {
			return e.PARTICLE_BY_NAME.get(t);
		}
		getParticleName() {
			return this.particleName;
		}
		getParticleID() {
			return this.particleID;
		}
		getArgumentCount() {
			return this.argumentCount;
		}
		getShouldIgnoreRange() {
			return this.shouldIgnoreRange;
		}
		hasArguments() {
			return this.argumentCount > 0;
		}
		static getParticleFromId(t) {
			return e.PARTICLES.get(t);
		}
	},
	bf = class {
		constructor(e) {
			this.itemWeight = e;
		}
	},
	xf = class {
		static getTotalWeight(e) {
			let t = 0;
			for (let n of e) t += n.itemWeight;
			return t;
		}
		static getRandomItem(e, t) {
			if (t <= 0) throw Error(`Illegal Argument`);
			{
				let n = H(t);
				return this.getRandomItemWithWeight(e, n);
			}
		}
		static getRandomItemCollection(e, t) {
			return this.getRandomItem(e, this.getTotalWeight(t));
		}
		static getRandomItemWithWeight(e, t) {
			for (let n of e) if (((t -= n.itemWeight), t < 0)) return n;
			return null;
		}
		static getRandomItemNoWeight(e) {
			return this.getRandomItem(e, this.getTotalWeight(e));
		}
	},
	Xoe = [11, 16, 15, 13],
	Sf = class e {
		static {
			this.LEATHER = new e(`leather`, 5, [1, 3, 2, 1], 0, 15);
		}
		static {
			this.CHAIN = new e(`chainmail`, 15, [2, 5, 4, 1], 0, 12);
		}
		static {
			this.IRON = new e(`iron`, 15, [2, 6, 5, 2], 0, 9);
		}
		static {
			this.GOLD = new e(`gold`, 7, [2, 5, 3, 1], 0, 25);
		}
		static {
			this.DIAMOND = new e(`diamond`, 33, [3, 8, 6, 3], 2, 10);
		}
		static {
			this.EMERALD = new e(`emerald`, 52, [4, 10, 8, 4], 5, 25);
		}
		static {
			this.INFERNIUM = new e(`infernium`, 64, [5, 12, 10, 5], 8, 32);
		}
		static {
			this.AZURITE = new e(`azurite`, 18, [2, 6, 5, 2], 1, 12);
		}
		static {
			this.LEVIUM = new e(`levium`, 33, [3, 8, 6, 3], 2, 10);
		}
		constructor(e, t, n, r, i) {
			(this.name = e),
				(this.maxDurabilityFactor = t),
				(this.damageReductionAmount = n),
				(this.toughness = r),
				(this.enchantability = i);
		}
		getDurability(e) {
			return Xoe[e] * this.maxDurabilityFactor;
		}
		getEnchantability() {
			return this.enchantability;
		}
		getName() {
			return this.name;
		}
	},
	Cf = class extends Wu {
		static {
			this.EMPTY_SLOT_NAMES = [
				`empty_armor_slot_helmet`,
				`empty_armor_slot_chestplate`,
				`empty_armor_slot_leggings`,
				`empty_armor_slot_boots`,
			];
		}
		constructor(e, t, n, r) {
			super(e),
				(this.material = t),
				(this.armorType = r),
				(this.renderIndex = n),
				(this.damageReduceAmount = t.damageReductionAmount[r]),
				(this.toughness = t.toughness);
		}
		getArmorMaterial() {
			return this.material;
		}
		getRenderLayers(e) {
			if (this.material !== Sf.LEATHER) return super.getRenderLayers(e);
			let t = e.getTextureName();
			return [
				{ texture: t, tint: Fe(e.data.color) ?? 10511680 },
				{ texture: `${t}_overlay`, tint: 16777215 },
			];
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(e, t, n) {
			let r = e.item.armorType,
				i = n.inventory.armor[r];
			return (n.inventory.armor[r] = e), i;
		}
		getItemEnchantability() {
			return this.material.getEnchantability();
		}
	},
	wf = class {
		static {
			this.airColor = 0;
		}
		static {
			this.grassColor = 8368696;
		}
		static {
			this.sandColor = 16247203;
		}
		static {
			this.clothColor = 13092807;
		}
		static {
			this.tntColor = 16711680;
		}
		static {
			this.iceColor = 10526975;
		}
		static {
			this.ironColor = 10987431;
		}
		static {
			this.foliageColor = 31744;
		}
		static {
			this.snowColor = 16777215;
		}
		static {
			this.clayColor = 10791096;
		}
		static {
			this.dirtColor = 9923917;
		}
		static {
			this.stoneColor = 7368816;
		}
		static {
			this.waterColor = 4210943;
		}
		static {
			this.woodColor = 9402184;
		}
		static {
			this.marbleColor = 16776437;
		}
		static {
			this.adobeColor = 14188339;
		}
		static {
			this.magentaColor = 11685080;
		}
		static {
			this.lightBlueColor = 6724056;
		}
		static {
			this.yellowColor = 15066419;
		}
		static {
			this.limeColor = 8375321;
		}
		static {
			this.pinkColor = 15892389;
		}
		static {
			this.grayColor = 5000268;
		}
		static {
			this.silverColor = 10066329;
		}
		static {
			this.cyanColor = 5013401;
		}
		static {
			this.purpleColor = 8339378;
		}
		static {
			this.blueColor = 3361970;
		}
		static {
			this.brownColor = 6704179;
		}
		static {
			this.greenColor = 6717235;
		}
		static {
			this.redColor = 10040115;
		}
		static {
			this.blackColor = 1644825;
		}
		static {
			this.goldColor = 16445005;
		}
		static {
			this.diamondColor = 6085589;
		}
		static {
			this.lapisColor = 4882687;
		}
		static {
			this.emeraldColor = 55610;
		}
		static {
			this.obsidianColor = 8476209;
		}
		static {
			this.hellstoneColor = 7340544;
		}
	},
	Tf = class {
		constructor(e) {
			(this.requiresNoTool = !0), (this.materialMapColor = e);
		}
		isLiquid() {
			return !1;
		}
		isSolid() {
			return !0;
		}
		isSolidVisually() {
			return !0;
		}
		blocksLight() {
			return !0;
		}
		blocksMovement() {
			return !0;
		}
		setBurning() {
			return (this.canBurn = !0), this;
		}
		setRequiresTool() {
			return (this.requiresNoTool = !1), this;
		}
		setNoPushMobility() {
			return (this.mobilityFlag = 1), this;
		}
		setImmovableMobility() {
			return (this.mobilityFlag = 2), this;
		}
		setTranslucent() {
			return (this.isTranslucent = !0), this;
		}
		isOpaque() {
			return this.isTranslucent ? !1 : this.blocksMovement();
		}
	},
	Ef = class extends Tf {
		constructor(e) {
			super(e);
		}
		isLiquid() {
			return !0;
		}
		blocksMovement() {
			return !1;
		}
		isSolid() {
			return !1;
		}
		isSolidVisually() {
			return !1;
		}
	},
	Zoe = class extends Tf {
		isSolid() {
			return !1;
		}
		isSolidVisually() {
			return !1;
		}
		blocksLight() {
			return !1;
		}
		blocksMovement() {
			return !1;
		}
	},
	Qoe = class extends Tf {
		constructor(e) {
			super(e);
		}
		isSolid() {
			return !1;
		}
		isSolidVisually() {
			return !0;
		}
		blocksLight() {
			return !1;
		}
		blocksMovement() {
			return !1;
		}
	},
	Df = class extends Tf {
		constructor(e) {
			super(e);
		}
		isSolid() {
			return !0;
		}
		isSolidVisually() {
			return !1;
		}
		blocksLight() {
			return !1;
		}
		blocksMovement() {
			return !0;
		}
	},
	Of = class extends Tf {
		constructor(e) {
			super(e);
		}
		isSolid() {
			return !1;
		}
		isSolidVisually() {
			return !1;
		}
		blocksLight() {
			return !1;
		}
		blocksMovement() {
			return !1;
		}
	},
	R = class {
		static {
			this.air = new Of(wf.airColor);
		}
		static {
			this.grass = new Tf(wf.grassColor);
		}
		static {
			this.ground = new Tf(wf.dirtColor);
		}
		static {
			this.wood = new Tf(wf.woodColor).setBurning();
		}
		static {
			this.rock = new Tf(wf.stoneColor).setRequiresTool();
		}
		static {
			this.iron = new Tf(wf.ironColor).setRequiresTool();
		}
		static {
			this.anvil = new Tf(wf.ironColor).setRequiresTool();
		}
		static {
			this.water = new Ef(wf.waterColor);
		}
		static {
			this.lava = new Ef(wf.tntColor);
		}
		static {
			this.leaves = new Tf(wf.foliageColor).setBurning();
		}
		static {
			this.plants = new Of(wf.foliageColor);
		}
		static {
			this.vine = new Of(wf.foliageColor).setBurning();
		}
		static {
			this.sponge = new Tf(wf.yellowColor);
		}
		static {
			this.cloth = new Tf(wf.clothColor).setBurning();
		}
		static {
			this.fire = new Of(wf.airColor);
		}
		static {
			this.sand = new Tf(wf.sandColor);
		}
		static {
			this.carpet = new Df(wf.clothColor).setBurning();
		}
		static {
			this.glass = new Df(wf.airColor);
		}
		static {
			this.redstoneLight = new Tf(wf.airColor);
		}
		static {
			this.tnt = new Tf(wf.tntColor).setBurning();
		}
		static {
			this.coral = new Tf(wf.foliageColor);
		}
		static {
			this.ice = new Df(wf.iceColor);
		}
		static {
			this.packedIce = new Tf(wf.iceColor);
		}
		static {
			this.snow = new Df(wf.snowColor).setRequiresTool();
		}
		static {
			this.craftedSnow = new Tf(wf.snowColor).setRequiresTool();
		}
		static {
			this.cactus = new Df(wf.foliageColor);
		}
		static {
			this.clay = new Tf(wf.clayColor);
		}
		static {
			this.gourd = new Tf(wf.foliageColor);
		}
		static {
			this.dragonEgg = new Tf(wf.foliageColor);
		}
		static {
			this.portal = new Qoe(wf.airColor);
		}
		static {
			this.cake = new Df(wf.airColor);
		}
		static {
			this.pressure_plate = new Df(wf.airColor);
		}
		static {
			this.web = new Of(wf.clothColor).setRequiresTool();
		}
		static {
			this.slime = new Df(wf.limeColor);
		}
		static {
			this.slab = new Df(wf.stoneColor);
		}
		static {
			this.barrier = new Tf(wf.airColor);
		}
		static {
			this.circuits = new Zoe(wf.airColor).setTranslucent();
		}
		static {
			this.solidTransparent = new Df(wf.airColor);
		}
		static {
			this.transparent = new Of(wf.airColor);
		}
		static {
			this.sandFalling = new Df(wf.sandColor);
		}
		static {
			this.redSandFalling = new Df(wf.adobeColor);
		}
		static {
			this.gravelFalling = new Df(wf.stoneColor);
		}
	},
	$oe = class e {
		constructor(e, t, n) {
			if (
				((this.attribute = e),
				(this.unlocalizedName = t),
				(this.defaultValue = n),
				t == null)
			)
				throw `Name cannot be null!`;
		}
		getAttributeUnlocalizedName() {
			return this.unlocalizedName;
		}
		OSusRtvMjoAkXzB() {
			return this.defaultValue;
		}
		fBsjZtiKmMALAM() {
			return this.shouldWatch;
		}
		fsvLwDPvyOkOUh(e) {
			return (this.shouldWatch = e), this;
		}
		getAttribute() {
			return this.attribute;
		}
		equals(t) {
			return (
				t instanceof e &&
				this.unlocalizedName === t.getAttributeUnlocalizedName()
			);
		}
	},
	kf = class extends $oe {
		constructor(e, t, n, r, i) {
			if (
				(super(e, t, n),
				(this.minimumValue = r),
				(this.maximumValue = i),
				r > i)
			)
				throw `Minimum value cannot be bigger than maximum value!`;
			if (n < r) throw `Default value cannot be lower than minimum value!`;
			if (n > i) throw `Default value cannot be bigger than maximum value!`;
		}
		NUGIxmFgpjzWXq(e) {
			return (this.description = e), this;
		}
		MVFTtLfkxqhtvY() {
			return this.description;
		}
		SYkUznHyDI(e) {
			return (e = (0, N.clamp)(e, this.minimumValue, this.maximumValue)), e;
		}
	},
	Af = class e {
		static {
			this.maxHealth = new kf(null, `generic.maxHealth`, 20, 0, 1024)
				.NUGIxmFgpjzWXq(`Max Health`)
				.fsvLwDPvyOkOUh(!0);
		}
		static {
			this.followRange = new kf(
				null,
				`generic.followRange`,
				32,
				0,
				2048,
			).NUGIxmFgpjzWXq(`Follow Range`);
		}
		static {
			this.knockbackResistance = new kf(
				null,
				`generic.knockbackResistance`,
				0,
				0,
				1,
			).NUGIxmFgpjzWXq(`Knockback Resistance`);
		}
		static {
			this.LsGnEkwZXokWp = new kf(null, `generic.movementSpeed`, 0.7, 0, 1024)
				.NUGIxmFgpjzWXq(`Movement Speed`)
				.fsvLwDPvyOkOUh(!0);
		}
		static {
			this.attackDamage = new kf(null, `generic.attackDamage`, 2, 0, 2048);
		}
		static gJHjXHpgMDlxfuUnsljUDvgiiM(t) {
			let n = [];
			for (let r of t.SbAjjNYXruBJcIZv())
				n.push(e.QGfkklkAOIBEwGLpRWoYTuRGAjG(r));
			return M.list(M.comp(n));
		}
		static QGfkklkAOIBEwGLpRWoYTuRGAjG(t) {
			let n = {},
				r = t.getAttribute();
			(n.Name = M.string(r.getAttributeUnlocalizedName())),
				(n.Base = M.double(t.erysnFvZbnbA()));
			let i = t.VeygEZcklGAlr();
			if (i != null && i.length > 0) {
				let t = [];
				for (let n of i) n.isSaved && t.push(e.YhJXqHSNOcyEPwYZpKAzysUHeDU(n));
				n.Modifiers = M.list(M.comp(t));
			}
			return n;
		}
		static YhJXqHSNOcyEPwYZpKAzysUHeDU(e) {
			let t = {};
			return (
				(t.Name = M.string(e.getName())),
				(t.Amount = M.double(e.ZzuYhmOZz())),
				(t.Operation = M.int(e.EUmaNrBnYcmv())),
				(t.UUID = M.string(e.getID())),
				t
			);
		}
		static FjNAYfNrUKdWL(t, n) {
			for (let r = 0; r < n.length; ++r) {
				let i = n[r],
					a = i.Name.replace(`${rn}:`, ``),
					o = t.zcCIuUxDQMxEynnsxkKxnTrLHd(a);
				o == null
					? S.info(`Ignoring unknown attribute '${a}'`)
					: e.lsealOMdVLPZaZVajPvVHPAPBNjsQAyhz(o, i);
			}
		}
		static lsealOMdVLPZaZVajPvVHPAPBNjsQAyhz(t, n) {
			if ((t.setBaseValue(n.Base), n.Modifiers)) {
				let r = n.Modifiers;
				for (let n = 0; n < r.length; ++n) {
					let i = e.PMSwxzATINppFhlKQBvAoXmHVxwB(r[n]);
					if (i != null) {
						let e = t.CRumBdAGnXe(i.getID());
						e != null && t.removeModifier(e.getID()), t.applyModifier(i);
					}
				}
			}
		}
		static PMSwxzATINppFhlKQBvAoXmHVxwB(e) {
			let t = e.UUID;
			try {
				return new Kd(t, e.Name, e.Amount, e.Operation);
			} catch (e) {
				return S.warn(`Unable to create attribute: ` + e), null;
			}
		}
	},
	jf = class extends Wu {
		constructor(e, t) {
			super(e),
				(this.material = t),
				(this.maxStackSize = 1),
				this.setMaxDamage(t.maxUses),
				(this.attackDamage = 4 + t.damageVsEntity);
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(e, t, n) {
			return n.setItemInUse(e, this.getMaxItemUseDuration(e)), e;
		}
		getStrVsBlock(e, t) {
			if (t == G.cobweb) return 15;
			{
				let e = t.material;
				return e != R.plants &&
					e != R.vine &&
					e != R.coral &&
					e != R.leaves &&
					e != R.gourd
					? 1
					: 1.5;
			}
		}
		canHarvestBlock(e) {
			return e == G.cobweb;
		}
		heldDisplaySize() {
			return 0.8;
		}
		onBlockDestroyed(e, t, n, r, i) {
			return n.hardness != 0 && e.damageItem(2, i), !0;
		}
		hitEntity(e, t, n) {
			return e.damageItem(1, n), !0;
		}
		getMaxItemUseDuration(e) {
			return 72e3;
		}
		getItemUseAction(e) {
			return Bu.BLOCK;
		}
		getItemEnchantability() {
			return this.material.getEnchantability();
		}
		getItemAttributeModifiers() {
			let e = super.getItemAttributeModifiers();
			return (
				e.set(
					Af.attackDamage.getAttributeUnlocalizedName(),
					new Kd(
						this.itemModifierUUID,
						`Weapon modifier`,
						this.attackDamage,
						0,
					),
				),
				e
			);
		}
	},
	Mf = class e {
		static {
			this.WOOD = new e(`wood`, 0, 59, 2, 0, 15);
		}
		static {
			this.STONE = new e(`stone`, 1, 131, 4, 1, 50);
		}
		static {
			this.IRON = new e(`iron`, 2, 250, 6, 2, 14);
		}
		static {
			this.GOLD = new e(`gold`, 0, 32, 12, 0, 22);
		}
		static {
			this.DIAMOND = new e(`diamond`, 3, 1561, 8, 3, 10);
		}
		static {
			this.EMERALD = new e(`emerald`, 4, 4096, 12, 4, 22);
		}
		static {
			this.INFERNIUM = new e(`infernium`, 4, 1e4, 16, 5, 30);
		}
		static {
			this.CLOUDWOOD = new e(`cloudwood`, 0, 59, 2, 0, 15);
		}
		static {
			this.SKYSTONE = new e(`skystone`, 1, 131, 4, 1, 5);
		}
		static {
			this.AZURITE = new e(`azurite`, 2, 500, 6, 2, 14);
		}
		static {
			this.LEVIUM = new e(`levium`, 3, 1561, 8, 3, 10);
		}
		constructor(e, t, n, r, i, a) {
			(this.name = e),
				(this.harvestLevel = t),
				(this.maxUses = n),
				(this.efficiencyOnProperMaterial = r),
				(this.damageVsEntity = i),
				(this.enchantability = a);
		}
		equals(e) {
			return this.name == e.name;
		}
		getEnchantability() {
			return this.enchantability;
		}
	},
	Nf = class extends Wu {
		constructor(e, t, n, r) {
			super(e),
				(this.effectiveBlocks = new Set()),
				(this.toolMaterial = n),
				(this.effectiveBlocks = r),
				(this.efficiencyOnProperMaterial = n.efficiencyOnProperMaterial),
				(this.damageVsEntity = t + n.damageVsEntity);
		}
		getStrVsBlock(e, t) {
			return this.effectiveBlocks.has(t) ? this.efficiencyFor(e) : 1;
		}
		efficiencyFor(e) {
			if (this.toolMaterial !== Mf.AZURITE || !e)
				return this.efficiencyOnProperMaterial;
			let t = e.getMaxDamage(),
				n = t > 0 ? Math.min(1, e.getItemDamage() / t) : 0;
			return this.efficiencyOnProperMaterial * (0.75 + n);
		}
		heldDisplaySize() {
			return 0.8;
		}
		hitEntity(e, t, n) {
			return e.damageItem(2, n), !0;
		}
		onBlockDestroyed(e, t, n, r, i) {
			return n.hardness != 0 && e.damageItem(1, i), !0;
		}
		getItemEnchantability() {
			return this.toolMaterial.enchantability;
		}
		getItemAttributeModifiers() {
			let e = super.getItemAttributeModifiers();
			return (
				e.set(
					Af.attackDamage.getAttributeUnlocalizedName(),
					new Kd(
						this.itemModifierUUID,
						`Tool modifier`,
						this.damageVsEntity,
						0,
					),
				),
				e
			);
		}
	},
	Pf = (function (e) {
		return (
			(e[(e.ALL = 0)] = `ALL`),
			(e[(e.ARMOR = 1)] = `ARMOR`),
			(e[(e.ARMOR_FEET = 2)] = `ARMOR_FEET`),
			(e[(e.ARMOR_LEGS = 3)] = `ARMOR_LEGS`),
			(e[(e.ARMOR_TORSO = 4)] = `ARMOR_TORSO`),
			(e[(e.ARMOR_HEAD = 5)] = `ARMOR_HEAD`),
			(e[(e.WEAPON = 6)] = `WEAPON`),
			(e[(e.DIGGER = 7)] = `DIGGER`),
			(e[(e.FISHING_ROD = 8)] = `FISHING_ROD`),
			(e[(e.BREAKABLE = 9)] = `BREAKABLE`),
			(e[(e.BOW = 10)] = `BOW`),
			(e[(e.MACE = 11)] = `MACE`),
			(e[(e.SPEAR = 12)] = `SPEAR`),
			e
		);
	})(Pf || {});
function Ff(e, t) {
	if (e == 0 || (e == 9 && t.isDamageable())) return !0;
	if (e == 11) return t.isMace();
	if (e == 12) return t.isSpear();
	if (t.isWings()) return e == 1 || e == 4;
	if (t instanceof Cf) {
		if (e == 1) return !0;
		{
			let n = t;
			return n.armorType == 0
				? e == 5
				: n.armorType == 2
					? e == 3
					: n.armorType == 1
						? e == 4
						: n.armorType == 3
							? e == 2
							: !1;
		}
	} else
		return t instanceof jf
			? e == 6
			: t instanceof Nf
				? e == 7
				: t instanceof Cg
					? e == 10
					: t.isFishingRod()
						? e == 8
						: !1;
}
var ese = {
		sharpness: `Sharpness`,
		smite: `Smite`,
		bane_of_arthropods: `Bane of Arthropods`,
		knockback: `Knockback`,
		fire_aspect: `Fire Aspect`,
		sweeping: `Sweeping Edge`,
		protection: `Protection`,
		fire_protection: `Fire Protection`,
		feather_falling: `Feather Falling`,
		blast_protection: `Blast Protection`,
		projectile_protection: `Projectile Protection`,
		respiration: `Respiration`,
		aqua_affinity: `Aqua Affinity`,
		depth_strider: `Depth Strider`,
		frost_walker: `Frost Walker`,
		soul_speed: `Soul Speed`,
		swift_sneak: `Swift Sneak`,
		efficiency: `Efficiency`,
		silk_touch: `Silk Touch`,
		unbreaking: `Unbreaking`,
		looting: `Looting`,
		fortune: `Fortune`,
		luck_of_the_sea: `Luck of the Sea`,
		lure: `Lure`,
		power: `Power`,
		flame: `Flame`,
		punch: `Punch`,
		infinity: `Infinity`,
		thorns: `Thorns`,
		mending: `Mending`,
		binding_curse: `Curse of Binding`,
		vanishing_curse: `Curse of Vanishing`,
		density: `Density`,
		breach: `Breach`,
		wind_burst: `Wind Burst`,
		lunge: `Lunge`,
	},
	If = class e {
		static {
			this.enchantmentsBookList = [];
		}
		static {
			this.enchantmentsList = [];
		}
		static {
			this.locationEnchantments = new Map();
		}
		static getEnchantmentById(e) {
			return e >= 0 && e < this.enchantmentsList.length
				? this.enchantmentsList[e]
				: null;
		}
		constructor(t, n, r, i, a) {
			if (
				((this.effectId = t),
				(this.weight = r),
				(this.type = i),
				(this.name = n),
				(this.enchantability = a),
				e.enchantmentsList[t] != null)
			)
				throw Error(`Duplicate enchantment id!`);
			(e.enchantmentsList[t] = this), e.locationEnchantments.set(n, this);
		}
		static getEnchantmentByLocation(e) {
			return this.locationEnchantments.get(e);
		}
		static func_181077_c() {
			return e.locationEnchantments.keys();
		}
		getWeight() {
			return this.weight;
		}
		getMinLevel() {
			return 1;
		}
		getMaxLevel() {
			return this.enchantability ? this.enchantability.maxLevel : 1;
		}
		getBaseMinEnchantability(e) {
			return 1 + e * 10;
		}
		getMinEnchantability(e) {
			return this.enchantability
				? this.enchantability.minBase + (e - 1) * this.enchantability.perLevel
				: this.getBaseMinEnchantability(e);
		}
		getMaxEnchantability(e) {
			return this.enchantability
				? (this.enchantability.maxRelativeToBase
						? this.getBaseMinEnchantability(e)
						: this.getMinEnchantability(e)) + this.enchantability.range
				: this.getMinEnchantability(e) + 5;
		}
		calcModifierDamage(e, t) {
			return 0;
		}
		calcDamageByCreature(e, t) {
			return 0;
		}
		canApplyTogether(e) {
			return this != e;
		}
		isTreasure() {
			return !1;
		}
		setName(e) {
			return (this.name = e), this;
		}
		getName() {
			return this.name;
		}
		getTranslatedName(t) {
			return ese[this.getName()] + ` ` + e.getRomanNumber(t);
		}
		canApply(e) {
			return Ff(this.type, e.getItem());
		}
		onEntityDamaged(e, t, n) {}
		onUserHurt(e, t, n) {}
		static init() {
			let t = [];
			for (let e of this.enchantmentsList) e != null && t.push(e);
			e.enchantmentsBookList = t;
		}
		static getRomanNumber(e) {
			switch (e) {
				case 1:
					return `I`;
				case 2:
					return `II`;
				case 3:
					return `III`;
				case 4:
					return `IV`;
				case 5:
					return `V`;
				case 6:
					return `VI`;
				case 7:
					return `VII`;
				case 8:
					return `VIII`;
				case 9:
					return `IX`;
				case 10:
					return `X`;
				case 11:
					return `XI`;
				case 12:
					return `XII`;
				case 13:
					return `XIII`;
				case 14:
					return `XIV`;
				case 15:
					return `XV`;
				case 16:
					return `XVI`;
				case 17:
					return `XVII`;
				case 18:
					return `XVIII`;
				case 19:
					return `XIX`;
				case 20:
					return `XX`;
				default:
					return e.toString();
			}
		}
	};
globalThis.Enchantment = If;
var tse = class extends bf {
		constructor(e, t) {
			super(e.getWeight()),
				(this.enchantmentobj = e),
				(this.enchantmentLevel = t);
		}
	},
	nse = class extends If {
		constructor(e, t, n) {
			super(e, `power`, n, Pf.BOW, {
				minBase: 1,
				perLevel: 10,
				range: 15,
				maxLevel: 5,
			});
		}
	},
	rse = class extends If {
		constructor(e, t, n) {
			super(e, `flame`, n, Pf.BOW, {
				minBase: 20,
				perLevel: 0,
				range: 30,
				maxLevel: 1,
			});
		}
	},
	ise = class extends If {
		constructor(e, t, n) {
			super(e, `infinity`, n, Pf.BOW, {
				minBase: 20,
				perLevel: 0,
				range: 30,
				maxLevel: 1,
			});
		}
		canApplyTogether(e) {
			return super.canApplyTogether(e) && e.effectId != Tp.mending.effectId;
		}
	},
	ase = class extends If {
		constructor(e, t, n) {
			super(e, `punch`, n, Pf.BOW, {
				minBase: 12,
				perLevel: 20,
				range: 25,
				maxLevel: 2,
			});
		}
	},
	Lf = class e extends A {
		constructor(e) {
			super(), (this.equipment = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEntityEquipment`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `equipment`, kind: `message`, T: Rf, repeated: !0 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	Rf = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `Equipment`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `slot`, kind: `enum`, T: j.getEnumType(zf) },
				{ no: 2, name: `item`, kind: `message`, T: $d },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	zf = (function (e) {
		return (
			(e[(e.UNDEFINED_SLOT = 0)] = `UNDEFINED_SLOT`),
			(e[(e.MAIN_HAND = 1)] = `MAIN_HAND`),
			(e[(e.OFF_HAND = 2)] = `OFF_HAND`),
			(e[(e.HELMET = 3)] = `HELMET`),
			(e[(e.CHESTPLATE = 4)] = `CHESTPLATE`),
			(e[(e.LEGGINGS = 5)] = `LEGGINGS`),
			(e[(e.BOOTS = 6)] = `BOOTS`),
			(e[(e.BACKPACK = 7)] = `BACKPACK`),
			e
		);
	})({});
j.util.setEnumType(zf, `Equipment.Slot`, [
	{ no: 0, name: `UNDEFINED_SLOT` },
	{ no: 1, name: `MAIN_HAND` },
	{ no: 2, name: `OFF_HAND` },
	{ no: 3, name: `HELMET` },
	{ no: 4, name: `CHESTPLATE` },
	{ no: 5, name: `LEGGINGS` },
	{ no: 6, name: `BOOTS` },
	{ no: 7, name: `BACKPACK` },
]);
var Bf = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEntityEffect`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `effectId`, kind: `scalar`, T: 13 },
				{ no: 3, name: `amplifier`, kind: `scalar`, T: 13 },
				{ no: 4, name: `duration`, kind: `scalar`, T: 13 },
				{ no: 5, name: `hideParticles`, kind: `scalar`, T: 8 },
				{ no: 6, name: `color`, kind: `scalar`, T: 13, opt: !0 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	Vf = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketRemoveEntityEffect`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `effectId`, kind: `scalar`, T: 13 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	ose = class extends tf {
		constructor(e, t, n = 0, r = null) {
			super(e),
				(this.cause = null),
				(this.drops = t),
				(this.dropExp = n),
				(this.cause = r);
		}
	},
	sse = class {
		constructor(e, t, n, r, i, a) {
			(this.damageSrc = e),
				(this.ticksExisted = t),
				(this.damage = r),
				(this.health = n),
				(this.lastBlock = i),
				(this.fallDistance = a);
		}
		getDamageSrc() {
			return this.damageSrc;
		}
		nFFRhxzwj() {
			return this.damage;
		}
		isLivingDamageSrc() {
			return this.damageSrc.getEntity() instanceof vp;
		}
		getLastBlock() {
			return this.lastBlock;
		}
		getDamageSrcDisplayName() {
			return this.damageSrc.getEntity() === null
				? null
				: this.damageSrc.getEntity().getDisplayName();
		}
		getDamageAmount() {
			return this.damageSrc === hg.OUT_OF_WORLD
				? Number.MAX_VALUE
				: this.fallDistance;
		}
	},
	Hf = class {
		constructor(e, ...t) {
			this.type = e;
			let n = mg[e];
			for (let r = 0; r < t.length; r++)
				n ??
					(e === `death.fell.accident.water` ||
						S.error(`Missing translation for ${e}`)),
					(n = n?.replace(`%${r + 1}$s`, t[r]));
			this.message = n || `error`;
		}
		getMessage() {
			return this.message;
		}
	},
	cse = class {
		constructor(e) {
			(this.combatEntries = []),
				(this.field_94555_c = 0),
				(this.field_152775_d = 0),
				(this.field_152776_e = 0),
				(this.field_94552_d = !1),
				(this.field_94553_e = !1),
				(this.lastBlock = null),
				(this.fighter = e);
		}
		func_94545_a() {
			if ((this.func_94542_g(), this.fighter.isOnLadder())) {
				let e = this.fighter.world
					.getBlockState(
						new I(
							this.fighter.pos.x,
							this.fighter.getEntityBoundingBox().min.y,
							this.fighter.pos.z,
						),
					)
					.getBlock();
				e === G.ladder
					? (this.lastBlock = `ladder`)
					: e === G.vine && (this.lastBlock = `vines`);
			} else this.fighter.isInWater() && (this.lastBlock = `water`);
		}
		trackDamage(e, t, n) {
			this.reset(), this.func_94545_a();
			let r = new sse(
				e,
				this.fighter.ticksExisted,
				t,
				n,
				this.lastBlock,
				this.fighter.fallDistance,
			);
			this.combatEntries.push(r),
				(this.field_94555_c = this.fighter.ticksExisted),
				(this.field_94553_e = !0),
				r.isLivingDamageSrc() &&
					!this.field_94552_d &&
					this.fighter.isEntityAlive() &&
					((this.field_94552_d = !0),
					(this.field_152775_d = this.fighter.ticksExisted),
					(this.field_152776_e = this.field_152775_d),
					this.fighter.uFqqgruKrYuCLEX());
		}
		getDeathMessage() {
			if (this.combatEntries.length == 0)
				return new Hf(
					`death.attack.generic`,
					this.fighter.getDisplayName(),
				).getMessage();
			{
				let e = this.getCombatEntry(),
					t = this.combatEntries[this.combatEntries.length - 1],
					n = t.getDamageSrcDisplayName(),
					r = t.getDamageSrc().getEntity(),
					i = null;
				if (e != null && t.getDamageSrc() == hg.FALL) {
					let t = e.getDamageSrcDisplayName();
					if (
						e.getDamageSrc() != hg.FALL &&
						e.getDamageSrc() != hg.OUT_OF_WORLD
					)
						if (t != null && (n == null || !t.equals(n))) {
							let n = e.getDamageSrc().getEntity(),
								r = n instanceof vp ? n.getHeldItem() : null;
							i =
								r != null && r.hasDisplayName()
									? new Hf(
											`death.fell.assist.item`,
											this.fighter.getDisplayName(),
											t,
											r.getChatComponent(),
										)
									: new Hf(
											`death.fell.assist`,
											this.fighter.getDisplayName(),
											t,
										);
						} else if (n != null) {
							let e = r instanceof vp ? r.getHeldItem() : null;
							i =
								e != null && e.hasDisplayName()
									? new Hf(
											`death.fell.finish.item`,
											this.fighter.getDisplayName(),
											n,
											e.getChatComponent(),
										)
									: new Hf(
											`death.fell.finish`,
											this.fighter.getDisplayName(),
											n,
										);
						} else
							i = new Hf(`death.fell.killer`, this.fighter.getDisplayName());
					else
						i = new Hf(
							`death.fell.accident.` + this.func_94548_b(e),
							this.fighter.getDisplayName(),
						);
				} else return t.getDamageSrc().getDeathMessage(this.fighter);
				return i == null ? `error` : i.getMessage();
			}
		}
		func_94550_c() {
			let e = null,
				t = null,
				n = 0,
				r = 0;
			for (let i = this.combatEntries.length - 1; i >= 0; --i) {
				let a = this.combatEntries[i];
				a.getDamageSrc().getEntity() instanceof pg &&
					(t == null || a.getDamageAmount() > r) &&
					((r = a.getDamageAmount()), (t = a.getDamageSrc().getEntity())),
					a.getDamageSrc().getEntity() instanceof vp &&
						(e == null || a.getDamageAmount() > n) &&
						((n = a.getDamageAmount()), (e = a.getDamageSrc().getEntity()));
			}
			return t != null && r >= n / 3 ? t : e;
		}
		getCombatEntry() {
			let e = null,
				t = null,
				n = 0;
			for (let r = 0; r < this.combatEntries.length; ++r) {
				let i = this.combatEntries[r],
					a = r > 0 ? this.combatEntries[r - 1] : null;
				(i.getDamageSrc() == hg.FALL || i.getDamageSrc() == hg.OUT_OF_WORLD) &&
					i.getDamageAmount() > 0 &&
					(e == null || i.getDamageAmount() > n) &&
					((e = r > 0 ? a : i), (n = i.getDamageAmount())),
					i.getLastBlock() != null &&
						(t == null || i.getDamageAmount() > 0) &&
						(t = i);
			}
			return n > 5 && e != null ? e : null;
		}
		func_94548_b(e) {
			return e.getLastBlock() === null ? `generic` : e.getLastBlock();
		}
		func_180134_f() {
			return this.field_94552_d
				? this.fighter.ticksExisted - this.field_152775_d
				: this.field_152776_e - this.field_152775_d;
		}
		func_94542_g() {
			this.lastBlock = null;
		}
		reset() {
			let e = this.field_94552_d ? 300 : 100;
			if (
				this.field_94553_e &&
				(!this.fighter.isEntityAlive() ||
					this.fighter.ticksExisted - this.field_94555_c > e)
			) {
				let e = this.field_94552_d;
				(this.field_94553_e = !1),
					(this.field_94552_d = !1),
					(this.field_152776_e = this.fighter.ticksExisted),
					e && this.fighter.EvSytblLFxFYW(),
					(this.combatEntries.length = 0);
			}
		}
		getFighter() {
			return this.fighter;
		}
	},
	lse = -32768,
	use = 32767;
function Uf(e) {
	let t = Math.max(lse, Math.min(use, Math.trunc(Number(e) || 0)));
	return M.short(t);
}
function dse(e) {
	let t = Math.trunc(Number(e) || 0),
		n = Math.floor(t / 4294967296) | 0,
		r = t | 0;
	return M.long([n, r]);
}
function fse(e) {
	if (typeof e == `number` && Number.isFinite(e)) return Math.trunc(e);
	if (
		Array.isArray(e) &&
		e.length >= 2 &&
		typeof e[0] == `number` &&
		typeof e[1] == `number`
	) {
		let t = (e[0] | 0) * 4294967296 + (e[1] >>> 0);
		return Number.isSafeInteger(t) ? t : null;
	}
	return null;
}
function pse(e, t) {
	try {
		return M.writeUncompressed(M.comp(e)), !0;
	} catch (e) {
		return (
			S.error(
				`Dropping unserializable NBT from save (${t}): ${e?.message ?? e}`,
			),
			!1
		);
	}
}
var Wf = (function (e) {
		return (
			(e[(e.MISS = 0)] = `MISS`),
			(e[(e.BLOCK = 1)] = `BLOCK`),
			(e[(e.ENTITY = 2)] = `ENTITY`),
			e
		);
	})({}),
	Gf = class {
		constructor(e, t, n, r, i) {
			(this.typeOfHit = e),
				(this.hitVec = t),
				(this.block = n),
				(this.side = r),
				(this.entity = i);
		}
	};
function Kf(e, t, n, r, i, a) {
	if (
		isNaN(e.x) ||
		isNaN(e.y) ||
		isNaN(e.z) ||
		isNaN(t.x) ||
		isNaN(t.y) ||
		isNaN(t.z)
	)
		return null;
	let o = Math.floor(t.x),
		s = Math.floor(t.y),
		c = Math.floor(t.z),
		l = Math.floor(e.x),
		u = Math.floor(e.y),
		d = Math.floor(e.z),
		f = e,
		p = new I(l, u, d),
		m = new I(l, u, d),
		h = a.getBlockState(p),
		g = h.getBlock();
	if (
		(!r || g.getCollisionBoundingBox(a, p, h) != null) &&
		g.canCollideCheck(h, n)
	) {
		let n = g.collisionRayTrace(a, p, e, t);
		if (n != null) return n;
	}
	let _ = null,
		v = 200;
	for (; v-- >= 0; ) {
		if (isNaN(e.x) || isNaN(e.y) || isNaN(e.z)) return null;
		if (l == o && u == s && d == c) return i ? _ : null;
		let h = !0,
			g = !0,
			v = !0,
			y = 999,
			b = 999,
			ee = 999;
		o > l ? (y = l + 1) : o < l ? (y = l + 0) : (h = !1),
			s > u ? (b = u + 1) : s < u ? (b = u + 0) : (g = !1),
			c > d ? (ee = d + 1) : c < d ? (ee = d + 0) : (v = !1);
		let te = 999,
			ne = 999,
			re = 999,
			x = t.x - e.x,
			ie = t.y - e.y,
			ae = t.z - e.z;
		h && (te = (y - e.x) / x),
			g && (ne = (b - e.y) / ie),
			v && (re = (ee - e.z) / ae),
			te == 0 && (te = -1e-4),
			ne == 0 && (ne = -1e-4),
			re == 0 && (re = -1e-4);
		let oe, se, ce, le;
		te < ne && te < re
			? ((oe = o > l ? F.WEST : F.EAST),
				(se = y),
				(ce = e.y + ie * te),
				(le = e.z + ae * te))
			: ne < re
				? ((oe = s > u ? F.DOWN : F.UP),
					(se = e.x + x * ne),
					(ce = b),
					(le = e.z + ae * ne))
				: ((oe = c > d ? F.NORTH : F.SOUTH),
					(se = e.x + x * re),
					(ce = e.y + ie * re),
					(le = ee)),
			e === f ? (e = new E(se, ce, le)) : e.set(se, ce, le),
			(l = Math.floor(e.x) - +(oe == F.EAST)),
			(u = Math.floor(e.y) - +(oe == F.UP)),
			(d = Math.floor(e.z) - +(oe == F.SOUTH)),
			m.set(l, u, d);
		let ue = a.getBlockState(m),
			de = ue.getBlock();
		if (de === G.air) {
			!r && i && (_ = new Gf(0, e.clone(), new I(l, u, d), oe, null));
			continue;
		}
		if (
			((p = new I(l, u, d)), !r || de.getCollisionBoundingBox(a, p, ue) != null)
		)
			if (de.canCollideCheck(ue, n)) {
				let n = de.collisionRayTrace(a, p, e, t);
				if (n != null) return n;
			} else i && (_ = new Gf(0, e.clone(), p, oe, null));
	}
	return i ? _ : null;
}
function qf(e, t, n, r = !1) {
	let i = e.ozXtBGKQa();
	return Kf(i, i.clone().add(e.getLook().multiplyScalar(n)), r, !1, !1, t);
}
var Jf = 0.001;
function Yf(e, t, n) {
	if (
		t.max.y > e.min.y &&
		t.min.y < e.max.y &&
		t.max.z > e.min.z &&
		t.min.z < e.max.z
	) {
		if (n > 0 && t.max.x <= e.min.x + Jf) {
			let r = e.min.x - t.max.x;
			r < n && (n = r);
		} else if (n < 0 && t.min.x >= e.max.x - Jf) {
			let r = e.max.x - t.min.x;
			r > n && (n = r);
		}
		return n;
	} else return n;
}
function Xf(e, t, n) {
	if (
		t.max.x > e.min.x &&
		t.min.x < e.max.x &&
		t.max.z > e.min.z &&
		t.min.z < e.max.z
	) {
		if (n > 0 && t.max.y <= e.min.y + Jf) {
			let r = e.min.y - t.max.y;
			r < n && (n = r);
		} else if (n < 0 && t.min.y >= e.max.y - Jf) {
			let r = e.max.y - t.min.y;
			r > n && (n = r);
		}
		return n;
	} else return n;
}
function Zf(e, t, n) {
	if (
		t.max.x > e.min.x &&
		t.min.x < e.max.x &&
		t.max.y > e.min.y &&
		t.min.y < e.max.y
	) {
		if (n > 0 && t.max.z <= e.min.z + Jf) {
			let r = e.min.z - t.max.z;
			r < n && (n = r);
		} else if (n < 0 && t.min.z >= e.max.z - Jf) {
			let r = e.max.z - t.min.z;
			r > n && (n = r);
		}
		return n;
	} else return n;
}
function Qf(e, t) {
	return t == null
		? !1
		: t.y >= e.min.y && t.y <= e.max.y && t.z >= e.min.z && t.z <= e.max.z;
}
function $f(e, t) {
	return t == null
		? !1
		: t.x >= e.min.x && t.x <= e.max.x && t.z >= e.min.z && t.z <= e.max.z;
}
function ep(e, t) {
	return t == null
		? !1
		: t.x >= e.min.x && t.x <= e.max.x && t.y >= e.min.y && t.y <= e.max.y;
}
function tp(e, t, n) {
	let r = tn(t, n, e.min.x),
		i = tn(t, n, e.max.x),
		a = bt(t, n, e.min.y),
		o = bt(t, n, e.max.y),
		s = Ht(t, n, e.min.z),
		c = Ht(t, n, e.max.z);
	Qf(e, r) || (r = null),
		Qf(e, i) || (i = null),
		$f(e, a) || (a = null),
		$f(e, o) || (o = null),
		ep(e, s) || (s = null),
		ep(e, c) || (c = null);
	let l = null;
	if (
		(r != null && (l = r),
		i != null &&
			(l == null || t.distanceToSquared(i) < t.distanceToSquared(l)) &&
			(l = i),
		a != null &&
			(l == null || t.distanceToSquared(a) < t.distanceToSquared(l)) &&
			(l = a),
		o != null &&
			(l == null || t.distanceToSquared(o) < t.distanceToSquared(l)) &&
			(l = o),
		s != null &&
			(l == null || t.distanceToSquared(s) < t.distanceToSquared(l)) &&
			(l = s),
		c != null &&
			(l == null || t.distanceToSquared(c) < t.distanceToSquared(l)) &&
			(l = c),
		l == null)
	)
		return null;
	let u = null;
	return (
		(u =
			r && l.equals(r)
				? F.WEST
				: i && l.equals(i)
					? F.EAST
					: a && l.equals(a)
						? F.DOWN
						: o && l.equals(o)
							? F.UP
							: s && l.equals(s)
								? F.NORTH
								: F.SOUTH),
		new Gf(Wf.BLOCK, l, I.ORIGIN, u, null)
	);
}
function np(e, t, n, r, i) {
	let a = e.min.x,
		o = e.min.y,
		s = e.min.z,
		c = e.max.x,
		l = e.max.y,
		u = e.max.z;
	return (
		t < 0 ? (a += t) : t > 0 && (c += t),
		n < 0 ? (o += n) : n > 0 && (l += n),
		r < 0 ? (s += r) : r > 0 && (u += r),
		i.min.set(a, o, s),
		i.max.set(c, l, u),
		i
	);
}
function rp(e, t, n, r) {
	return np(e, t, n, r, new rr(new E(), new E()));
}
function ip(e, t, n, r) {
	return (
		(e.min.x += t),
		(e.min.y += n),
		(e.min.z += r),
		(e.max.x += t),
		(e.max.y += n),
		(e.max.z += r),
		e
	);
}
var ap = class e {
		constructor(e, t, n) {
			(this.dataValueId = t),
				(this.watchedObject = n),
				(this.objectType = e),
				(this.watched = !0);
		}
		IFlkJXoMEQbUtM() {
			return this.dataValueId;
		}
		csWUZMVqH(e) {
			this.watchedObject = e;
		}
		getObject() {
			return this.watchedObject;
		}
		opLTnjUaYzHPY() {
			return this.objectType;
		}
		yVHbdmIIQ() {
			return this.watched;
		}
		ZKcpoOvrLd(e) {
			this.watched = e;
		}
		static fromProto(t) {
			let n;
			switch (t.objectType) {
				case 2:
					n = t.intValue;
					break;
				case 3:
					n = t.floatValue;
					break;
				case 4:
					n = t.stringValue;
					break;
				case 5:
					n = U.fromProto(t.itemStack);
					break;
				case 6:
					n = I.fromProto(t.blockPos);
					break;
				case 7:
					n = new E(t.vector.x, t.vector.y, t.vector.z);
					break;
				default:
					n = t.intValue;
					break;
			}
			return new e(t.objectType, t.dataValueId, n);
		}
	},
	mse = class {
		constructor(e) {
			(this.isBlank = !0),
				(this.dataTypes = new Map()),
				(this.watchedObjects = new Map()),
				(this.owner = e),
				this.dataTypes.set(Number, 0),
				this.dataTypes.set(Number, 1),
				this.dataTypes.set(Number, 2),
				this.dataTypes.set(String, 4),
				this.dataTypes.set(U, 5),
				this.dataTypes.set(I, 6),
				this.dataTypes.set(E, 7);
		}
		addObject(e, t, n = !1) {
			let r = n ? 3 : this.dataTypes.get(t.constructor);
			if (r == null) throw `Unknown data type: ` + t.constructor;
			if (e > 31) throw `Data value id is too big with ` + e + `! (Max is 31)`;
			if (this.watchedObjects.get(e)) throw `Duplicate id value for ` + e + `!`;
			{
				let n = new ap(r, e, t);
				this.watchedObjects.set(e, n), (this.isBlank = !1);
			}
		}
		yWwIejCOfJfheCvEFwY(e, t) {
			let n = new ap(t, e, null);
			this.watchedObjects.set(e, n), (this.isBlank = !1);
		}
		getWatchableObjectByte(e) {
			return this.ckwjnPaWvjwzMBoO(e).getObject();
		}
		hHcNZWJJAfyRFdWgoZIrsPv(e) {
			return this.ckwjnPaWvjwzMBoO(e).getObject();
		}
		CXqFdFNotEIPfyPBElBTl(e) {
			return this.ckwjnPaWvjwzMBoO(e).getObject();
		}
		getWatchableObjectFloat(e) {
			return this.ckwjnPaWvjwzMBoO(e).getObject();
		}
		bFyNmznWDTigGAQGqMHWdiee(e) {
			return this.ckwjnPaWvjwzMBoO(e).getObject();
		}
		iUdPKCnnSHKEfPeireQewBTgucn(e) {
			return this.ckwjnPaWvjwzMBoO(e).getObject();
		}
		ckwjnPaWvjwzMBoO(e) {
			let t;
			try {
				t = this.watchedObjects.get(e);
			} catch (e) {
				console.error(e);
			}
			return t;
		}
		mFxgexVDPTdBhUsmGVahRlKXqMk(e) {
			return this.ckwjnPaWvjwzMBoO(e).getObject();
		}
		updateObject(e, t) {
			let n = this.ckwjnPaWvjwzMBoO(e);
			N.default.isEqual(t, n.getObject()) ||
				(n.csWUZMVqH(t),
				this.owner.wmXNzrjblCMGwwMFgLJ(e),
				n.ZKcpoOvrLd(!0),
				(this.objectChanged = !0));
		}
		pDqlfvviAAsfbtjz(e) {
			(this.ckwjnPaWvjwzMBoO(e).watched = !0), (this.objectChanged = !0);
		}
		dnRVqpBEVxEznojF() {
			return this.objectChanged;
		}
		XuuBuabyUs() {
			let e;
			if (this.objectChanged)
				for (let t of this.watchedObjects.values())
					t.yVHbdmIIQ() && (t.ZKcpoOvrLd(!1), (e ??= []), e.push(t));
			return (this.objectChanged = !1), e;
		}
		GlGLqJfrxwGrL() {
			let e;
			for (let t of this.watchedObjects.values()) (e ??= []), e.push(t);
			return e;
		}
		uFgRvrCETNYOfnbaXMxUvRCsMOlv(e) {
			for (let t of e) {
				let e = this.watchedObjects.get(t.IFlkJXoMEQbUtM());
				e != null &&
					(e.csWUZMVqH(t.getObject()),
					this.owner.wmXNzrjblCMGwwMFgLJ(t.IFlkJXoMEQbUtM()));
			}
			this.objectChanged = !0;
		}
		aJQAvDmMgp() {
			return this.isBlank;
		}
	},
	op = 0.25,
	sp = 0.05,
	hse = {
		area_effect_cloud: `Area Effect Cloud`,
		armor_stand: `Armor Stand`,
		arrow: `Arrow`,
		bat: `Bat`,
		bee: `Bee`,
		blaze: `Blaze`,
		boat: `Boat`,
		cat: `Cat`,
		cave_spider: `Cave Spider`,
		chest_minecart: `Minecart with Chest`,
		chicken: `Chicken`,
		command_block_minecart: `Minecart with Command Block`,
		cod: `Cod`,
		cow: `Cow`,
		creeper: `Creeper`,
		dolphin: `Dolphin`,
		donkey: `Donkey`,
		drowned: `Drowned`,
		dragon_fireball: `Dragon Fireball`,
		egg: `Thrown Egg`,
		elder_guardian: `Elder Guardian`,
		end_crystal: `End Crystal`,
		ender_dragon: `Ender Dragon`,
		ender_pearl: `Thrown Ender Pearl`,
		enderman: `Enderman`,
		endermite: `Endermite`,
		evoker_fangs: `Evoker Fangs`,
		evoker: `Evoker`,
		eye_of_ender: `Eye of Ender`,
		falling_block: `Falling Block`,
		fireball: `Fireball`,
		firework_rocket: `Firework Rocket`,
		fishing_bobber: `Fishing Bobber`,
		fox: `Fox`,
		furnace_minecart: `Minecart with Furnace`,
		ghast: `Ghast`,
		giant: `Giant`,
		guardian: `Guardian`,
		hoglin: `Hoglin`,
		hopper_minecart: `Minecart with Hopper`,
		horse: `Horse`,
		husk: `Husk`,
		ravager: `Ravager`,
		illusioner: `Illusioner`,
		item: `Item`,
		item_frame: `Item Frame`,
		killer_bunny: `The Killer Bunny`,
		leash_knot: `Leash Knot`,
		lightning_bolt: `Lightning Bolt`,
		llama: `Llama`,
		llama_spit: `Llama Spit`,
		magma_cube: `Magma Cube`,
		minecart: `Minecart`,
		mooshroom: `Mooshroom`,
		mule: `Mule`,
		ocelot: `Ocelot`,
		painting: `Painting`,
		panda: `Panda`,
		parrot: `Parrot`,
		phantom: `Phantom`,
		pig: `Pig`,
		piglin: `Piglin`,
		piglin_brute: `Piglin Brute`,
		pillager: `Pillager`,
		player: `Player`,
		polar_bear: `Polar Bear`,
		potion: `Potion`,
		pufferfish: `Pufferfish`,
		rabbit: `Rabbit`,
		salmon: `Salmon`,
		sheep: `Sheep`,
		shulker: `Shulker`,
		shulker_bullet: `Shulker Bullet`,
		silverfish: `Silverfish`,
		skeleton: `Skeleton`,
		skeleton_horse: `Skeleton Horse`,
		slime: `Slime`,
		small_fireball: `Small Fireball`,
		snowball: `Snowball`,
		snow_golem: `Snow Golem`,
		spawner_minecart: `Minecart with Spawner`,
		spectral_arrow: `Spectral Arrow`,
		spider: `Spider`,
		squid: `Squid`,
		stray: `Stray`,
		strider: `Strider`,
		tnt: `Primed TNT`,
		tnt_minecart: `Minecart with TNT`,
		trader_llama: `Trader Llama`,
		trident: `Trident`,
		tropical_fish: `Tropical Fish`,
		turtle: `Turtle`,
		villager: `Villager`,
		wandering_trader: `Wandering Trader`,
		iron_golem: `Iron Golem`,
		vindicator: `Vindicator`,
		witch: `Witch`,
		wither: `Wither`,
		wither_skeleton: `Wither Skeleton`,
		wither_skull: `Wither Skull`,
		wolf: `Wolf`,
		experience_bottle: `Experience Bottle`,
		experience_orb: `Experience Orb`,
		zoglin: `Zoglin`,
		zombie: `Zombie`,
		zombie_horse: `Zombie Horse`,
		zombified_piglin: `Zombified Piglin`,
		zombie_cowman: `Zombie Cowman`,
	},
	cp = 0.25,
	lp = class e {
		static {
			this.nextEntityID = 0;
		}
		static {
			this.uuidCounter = 0;
		}
		static UGJKGbTLnYik() {
			return `${Date.now().toString(36)}-${(e.uuidCounter++).toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
		}
		static {
			this.EMPTY_COLLISION_LIST = [];
		}
		static {
			this.blockCollisionScratchPos = new I(0, 0, 0);
		}
		static {
			this.groundScratchPos = new I(0, 0, 0);
		}
		static {
			this.opaqueScratchPos = new I(0, 0, 0);
		}
		static {
			this.flammableScratchBox = new rr();
		}
		static {
			this.MAX_FIRE_TICKS = 2e3;
		}
		constructor(t, n) {
			(this._queryBox = new rr(new E(), new E())),
				(this._moveDelta = new E()),
				(this._moveSaved = new E()),
				(this._movePrev = new E()),
				(this._moveDeltaPos = new E()),
				(this.id = e.nextEntityID++),
				(this.uuid = e.UGJKGbTLnYik()),
				(this.pos = new E()),
				(this.prevPos = new E()),
				(this.serverPos = new E()),
				(this.motion = new E()),
				(this.lastVelocityPacketAt = 0),
				(this.noPhysics = !1),
				(this.yaw = 0),
				(this.pitch = 0),
				(this.prevYaw = 0),
				(this.prevPitch = 0),
				(this.ticksExisted = 0),
				(this.dead = !1),
				(this.boundingBox = new rr(new E(), new E())),
				(this.fire = 0),
				(this.fireResistance = 1),
				(this.onGround = !1),
				(this.stepHeight = 0),
				(this.fallDistance = 0),
				(this.distanceWalkedModified = 0),
				(this.distanceWalkedOnStepModified = 0),
				(this.lastUpdate = performance.now()),
				(this.creatureClass = null),
				(this.tags = new Set()),
				(this.riddenByEntity = null),
				(this.ridingEntity = null),
				(this.dimension = 0),
				(this.timeUntilPortal = 0),
				(this.timeInPortal = 0),
				(this.inPortal = !1),
				(this.portalCounter = 0),
				n && this.pos.copy(n),
				(this.width = 0.6),
				(this.height = 1.8),
				(this.nextStepDistance = 1),
				(this.world = t),
				t && (this.dimension = t.dimensionId),
				(this.dataWatcher = new mse(this)),
				this.dataWatcher.addObject(0, 0),
				this.dataWatcher.addObject(1, 300),
				this.dataWatcher.addObject(2, ``),
				this.dataWatcher.addObject(3, 0),
				this.dataWatcher.addObject(4, 0),
				this.entityInit();
		}
		gQPYxRONboEKu() {
			this.setDead();
		}
		getDisplayName() {
			return this.getName();
		}
		getName() {
			return hse[this.type] ?? `Entity`;
		}
		isInWater() {
			return this.inWater;
		}
		UzEHqNro() {
			return this.inLava;
		}
		twvtkDgs() {
			return this.YrIychC(4);
		}
		SECwxququ(e) {
			this.setFlag(4, e);
		}
		isUsingOffHand() {
			return this.YrIychC(6);
		}
		setUsingOffHand(e) {
			this.setFlag(6, e);
		}
		isCombatTagged() {
			return this.YrIychC(2);
		}
		setCombatTagFlag(e) {
			this.setFlag(2, e);
		}
		entityInit() {}
		getDataWatcher() {
			return this.dataWatcher;
		}
		YrIychC(e) {
			return (this.dataWatcher.getWatchableObjectByte(0) & (1 << e)) != 0;
		}
		setFlag(e, t) {
			let n = this.dataWatcher.getWatchableObjectByte(0);
			t
				? this.dataWatcher.updateObject(0, n | (1 << e))
				: this.dataWatcher.updateObject(0, n & ~(1 << e));
		}
		getCustomNameTag() {
			return this.dataWatcher.bFyNmznWDTigGAQGqMHWdiee(2);
		}
		GQMIEHPnSrQYtKul(e) {
			this.dataWatcher.updateObject(2, e);
		}
		eSfzqIreFHldsrmrxIjLoP() {
			return this.dataWatcher.getWatchableObjectByte(3) === 1;
		}
		ZUuDRrDanZUXYryNNxhcEn(e) {
			this.dataWatcher.updateObject(3, +!!e);
		}
		wmXNzrjblCMGwwMFgLJ(e) {}
		equals(t) {
			return t instanceof e ? t.id === this.id : !1;
		}
		getEntityBoundingBox() {
			return this.boundingBox;
		}
		blOvlNylCpMTvqTUEm() {
			return this.yaw;
		}
		setSize(e, t) {
			if (this.width === e && this.height === t) return;
			(this.width = e), (this.height = t);
			let n = this.getEntityBoundingBox(),
				r = n.min,
				i = n.min.clone().add(new E(e, t, e));
			this.FaplunQwUCswCyntltLX(new rr(r, i));
		}
		zglSjsbYWwM(e, t, n) {
			this.motion.set(e, t, n);
		}
		setPositionAndUpdate(e, t, n) {
			this.setLocationAndAngles(e, t, n, this.yaw, this.pitch);
		}
		setPosition(e, t, n) {
			typeof e == `number` && t !== void 0 && n !== void 0
				? this.pos.set(e, t, n)
				: e instanceof E && this.pos.copy(e);
			let r = this.width / 2,
				i = new E(this.pos.x - r, this.pos.y, this.pos.z - r),
				a = new E(this.pos.x + r, this.pos.y + this.height, this.pos.z + r);
			this.FaplunQwUCswCyntltLX(new rr(i, a));
		}
		setPositionAndRotation(e, t, n, r, i) {
			this.prevPos.set(e, t, n),
				this.pos.set(e, t, n),
				(this.yaw = r),
				(this.pitch = i),
				(this.prevYaw = r),
				(this.prevPitch = i),
				this.setPosition(this.pos),
				this.RQGWHyCSfxW(this.yaw, this.pitch);
		}
		static {
			this.positionOffset = new E(-0.03125, 0, -0.03125);
		}
		setPositionAndRotation2(t, n, r, i, a, o, s = !1) {
			this.setPosition(t, n, r), this.RQGWHyCSfxW(i, a);
			let c = this.world.getCollidingBoundingBoxes(
				this,
				this.getEntityBoundingBox().clone().expandByVector(e.positionOffset),
			);
			if (c.length > 0) {
				let e = 0;
				for (let t of c) t.max.y > e && (e = t.max.y);
				(n += e - this.getEntityBoundingBox().min.y), this.setPosition(t, n, r);
			}
		}
		RQGWHyCSfxW(e, t) {
			(this.yaw = e), (this.pitch = t);
		}
		setLocationAndAngles(e, t, n, r = 0, i = 0) {
			this.prevPos.set(e, t, n),
				(this.yaw = r),
				(this.pitch = i),
				this.setPosition(new E(e, t, n));
		}
		yHBJfjkqwA(e) {
			return this.getEntityBoundingBox().clone().translate(e);
		}
		vaTZyikXfWRTwxU(e, t, n) {
			let r = this.getEntityBoundingBox();
			return (
				this._queryBox.min.set(r.min.x + e, r.min.y + t, r.min.z + n),
				this._queryBox.max.set(r.max.x + e, r.max.y + t, r.max.z + n),
				this._queryBox
			);
		}
		FaplunQwUCswCyntltLX(e) {
			this.boundingBox = e;
		}
		zYNhxVseaRCElPbbX() {
			(this.pos.x = (this.boundingBox.min.x + this.boundingBox.max.x) / 2),
				(this.pos.y = this.boundingBox.min.y),
				(this.pos.z = (this.boundingBox.min.z + this.boundingBox.max.z) / 2);
		}
		getEyeHeight() {
			return this.height * 0.85;
		}
		getPartialTicks() {
			return (performance.now() - this.lastUpdate) / 50;
		}
		update() {
			this.DBBXNdruCcXliW(), (this.lastUpdate = performance.now());
		}
		kill() {
			this.setDead();
		}
		GLOHEbkSQZBIepFrqOOE() {
			if (this.world != null) {
				for (
					;
					this.pos.y > 0 &&
					this.pos.y < 256 &&
					(this.setPosition(this.pos.x, this.pos.y, this.pos.z),
					this.world.getCollidingBoundingBoxes(
						this,
						this.getEntityBoundingBox(),
					).length != 0);
				)
					++this.pos.y;
				(this.motion.x = this.motion.y = this.motion.z = 0), (this.pitch = 0);
			}
		}
		xEJmztWFcCtEJRkqiM() {
			return 0;
		}
		TKXtQDSI(e) {
			this.world = e;
		}
		wMqOKmiOboYYJisOi(e) {
			if (this.dead || this.world.isClient) return;
			let t = this.world.getServer(),
				n = this.world.getConfigurationManager(),
				r = this.dimension,
				i = t.worldServerForDimension(r),
				a = t.worldServerForDimension(e);
			a != i &&
				((this.dimension = e),
				this.world.removeEntity(this),
				(this.dead = !1),
				n.transferEntityToWorld(this, r, i, a, !0),
				i.resetUpdateEntityTick(),
				a.resetUpdateEntityTick());
		}
		ddYGBccYClRPnTD(e) {
			let t = {};
			e.writeToNBT(t),
				this.readFromNBT(t),
				(this.timeUntilPortal = e.timeUntilPortal);
		}
		beginRestTick() {
			return !1;
		}
		DBBXNdruCcXliW() {
			if (
				(this.ridingEntity != null &&
					this.ridingEntity.dead &&
					(this.ridingEntity = null),
				this.prevPos.copy(this.pos),
				(this.prevYaw = this.yaw),
				(this.prevPitch = this.pitch),
				(this.inLava = !1),
				this.world.isServer)
			) {
				let e = this.xEJmztWFcCtEJRkqiM();
				this.inPortal
					? (this.ridingEntity == null &&
							this.portalCounter++ >= e &&
							((this.portalCounter = e),
							(this.timeUntilPortal = this.TeBqtQbZjCAuKSkpW()),
							this.wMqOKmiOboYYJisOi(this.getPortalDestinationDimension())),
						(this.inPortal = !1))
					: (this.portalCounter > 0 && (this.portalCounter -= 4),
						this.portalCounter < 0 && (this.portalCounter = 0)),
					this.timeUntilPortal > 0 && --this.timeUntilPortal;
			}
			this.beginRestTick() || this.ilzCjbqjQmjdMtvBZSl(),
				this.world.isClient ||
					(this.fire > 0 &&
						(this.isShieldedFromFire()
							? ((this.fire -= 4), this.fire < 0 && (this.fire = 0))
							: (this.fire % 20 == 0 && this.attackEntityFrom(hg.ON_FIRE, 1),
								this.fire--))),
				this.inLava &&
					((this.fallDistance *= 0.5),
					this.world.isServer && this.SWrJbRXPIdRPhPyHu()),
				this.pos.y < -64 && this.kill();
		}
		setCurrentItemOrArmor(e, t) {}
		isBurning() {
			let e = this.world != null && this.world.isClient;
			return this.fire > 0 || (e && this.YrIychC(0));
		}
		getInventory() {
			return null;
		}
		toJSON() {
			return { id: this.id, pos: this.pos, onGround: this.onGround };
		}
		fromJSON(e) {
			(this.id = e.id),
				this.pos.set(e.pos.x / 32, e.pos.y / 32, e.pos.z / 32),
				this.prevPos.copy(this.pos),
				this.serverPos.set(e.pos.x, e.pos.y, e.pos.z),
				this.setPosition(this.pos),
				e.yaw && (this.yaw = e.yaw),
				e.pitch && (this.pitch = e.pitch),
				(this.onGround = e.onGround == 1);
		}
		LBphlAbtAOYX(e, t) {
			let n,
				r = -this.stepHeight;
			for (
				n = 0.05;
				t.x != 0 &&
				this.world.getCollidingBoundingBoxes(
					this,
					this.vaTZyikXfWRTwxU(t.x, r, 0),
				).length == 0;
				e.x = t.x
			)
				t.x < n && t.x >= -n ? (t.x = 0) : t.x > 0 ? (t.x -= n) : (t.x += n);
			for (
				;
				t.z != 0 &&
				this.world.getCollidingBoundingBoxes(
					this,
					this.vaTZyikXfWRTwxU(0, r, t.z),
				).length == 0;
				e.z = t.z
			)
				t.z < n && t.z >= -n ? (t.z = 0) : t.z > 0 ? (t.z -= n) : (t.z += n);
			for (
				;
				t.x != 0 &&
				t.z != 0 &&
				this.world.getCollidingBoundingBoxes(
					this,
					this.vaTZyikXfWRTwxU(t.x, r, t.z),
				).length == 0;
				e.z = t.z
			)
				t.x < n && t.x >= -n ? (t.x = 0) : t.x > 0 ? (t.x -= n) : (t.x += n),
					(e.x = t.x),
					t.z < n && t.z >= -n ? (t.z = 0) : t.z > 0 ? (t.z -= n) : (t.z += n);
		}
		gfrDjncGxN(e, t, n) {
			let r = n.clone(),
				i = this.getEntityBoundingBox();
			this.FaplunQwUCswCyntltLX(e), (n.y = this.stepHeight);
			let a = this.world.getCollidingBoundingBoxes(
					this,
					np(this.getEntityBoundingBox(), t.x, n.y, t.z, this._queryBox),
				),
				o = this.getEntityBoundingBox().clone(),
				s = np(o, t.x, 0, t.z, this._queryBox),
				c = n.y;
			for (let e of a) c = Xf(e, s, c);
			ip(o, 0, c, 0);
			let l = t.x;
			for (let e of a) l = Yf(e, o, l);
			ip(o, l, 0, 0);
			let u = t.z;
			for (let e of a) u = Zf(e, o, u);
			ip(o, 0, 0, u);
			let d = this.getEntityBoundingBox().clone(),
				f = n.y;
			for (let e of a) f = Xf(e, d, f);
			ip(d, 0, f, 0);
			let p = t.x;
			for (let e of a) p = Yf(e, d, p);
			ip(d, p, 0, 0);
			let m = t.z;
			for (let e of a) m = Zf(e, d, m);
			ip(d, 0, 0, m),
				l * l + u * u > p * p + m * m
					? ((n.x = l), (n.z = u), (n.y = -c), this.FaplunQwUCswCyntltLX(o))
					: ((n.x = p), (n.z = m), (n.y = -f), this.FaplunQwUCswCyntltLX(d));
			for (let e of a) n.y = Xf(e, this.getEntityBoundingBox(), n.y);
			let h = this.getEntityBoundingBox().clone();
			return (
				ip(h, 0, n.y, 0),
				this.FaplunQwUCswCyntltLX(h),
				r.x * r.x + r.z * r.z >= n.x * n.x + n.z * n.z
					? ((n.x = r.x),
						(n.y = r.y),
						(n.z = r.z),
						this.FaplunQwUCswCyntltLX(i),
						!1)
					: !0
			);
		}
		static {
			this.waterPadding = new E(0.001, 0.001, 0.001).multiplyScalar(-1);
		}
		static {
			this.waterOffsetv = new E(0, -0.4, 0);
		}
		static {
			this.waterScratchBox = new rr();
		}
		ilzCjbqjQmjdMtvBZSl() {
			return (
				this.world &&
				this.world.handleMaterialAcceleration(
					e.waterScratchBox
						.copy(this.getEntityBoundingBox())
						.expandByVector(e.waterPadding)
						.expandByVector(e.waterPadding),
					R.water,
					this,
				)
					? (this.inWater || this.LIQGkENGdzw(),
						(this.fallDistance = 0),
						(this.inWater = !0),
						(this.fire = 0))
					: (this.inWater = !1),
				this.inWater
			);
		}
		fall(e, t) {
			this.riddenByEntity != null && this.riddenByEntity.fall(e, t);
		}
		onFootstep(e) {}
		onFallImpact(e, t) {}
		updateFallState(e, t, n, r) {
			t
				? this.fallDistance > 0 &&
					(n == null
						? this.fall(this.fallDistance, 1)
						: n.onFallenUpon(this.world, r, this, this.fallDistance),
					n != null && this.onFallImpact(r, this.fallDistance),
					(this.fallDistance = 0))
				: e < 0 && (this.fallDistance -= e);
		}
		handleStatusUpdate(e) {}
		muQkUWGEGwV() {
			return !1;
		}
		oOWjVNCK() {
			return this.dataWatcher.getWatchableObjectByte(4) == 1;
		}
		isOnLadder() {
			let t = e.groundScratchPos;
			t.set(this.pos.x, this.getEntityBoundingBox().min.y, this.pos.z);
			let n = this.world.getBlockState(t).block;
			return n === G.ladder || n === G.vine || n === G.iron_ladder;
		}
		ONCEChdXtqOfsA() {
			let t = e.groundScratchPos;
			return (
				t.set(this.pos.x, this.getEntityBoundingBox().min.y, this.pos.z),
				this.world.getBlockState(t).block === G.iron_ladder ? 0.3 : 0.2
			);
		}
		canTriggerWalking() {
			return !0;
		}
		hYjHCBnuxVWMskAJuZQcRHAa(e, t, n) {
			return this.WsxfJGQnhjKUrdXqcmQli(this.vaTZyikXfWRTwxU(e, t, n));
		}
		WsxfJGQnhjKUrdXqcmQli(e) {
			return (
				this.world.getCollidingBoundingBoxes(this, e).length == 0 &&
				!this.world.isAnyLiquid(e)
			);
		}
		NydQJrcVyU(e, t, n) {
			let r = e * e + t * t;
			if ((isFinite(n) || (n = 0), r >= 1e-4)) {
				(r = Math.sqrt(r)), r < 1 && (r = 1), (r = n / r), (e *= r), (t *= r);
				let i = Math.cos(this.yaw),
					a = -Math.sin(this.yaw);
				(this.motion.x += e * i - t * a), (this.motion.z += t * i + e * a);
			}
		}
		moveEntity(t, n, r) {
			if (!isFinite(t) || !isFinite(n) || !isFinite(r)) {
				console.error(`Invalid move params`, t, n, r);
				return;
			}
			if (
				((Math.abs(t) > 32 || Math.abs(n) > 32 || Math.abs(r) > 32) &&
					(this.world?.isServer &&
						console.warn(
							`Clamped runaway move for`,
							this.constructor.name,
							t,
							n,
							r,
						),
					(t = Math.max(-32, Math.min(32, t))),
					(n = Math.max(-32, Math.min(32, n))),
					(r = Math.max(-32, Math.min(32, r))),
					(this.motion.x = Math.max(-32, Math.min(32, this.motion.x))),
					(this.motion.y = Math.max(-32, Math.min(32, this.motion.y))),
					(this.motion.z = Math.max(-32, Math.min(32, this.motion.z)))),
				this.noPhysics)
			) {
				this.FaplunQwUCswCyntltLX(
					this.getEntityBoundingBox().translate(this.motion),
				),
					this.zYNhxVseaRCElPbbX();
				return;
			}
			this instanceof pg &&
				this.oiCzuRPrcWaHWAlvXvfmUihHR() &&
				this.ejectFromSolidBlocks();
			let i = this._moveDelta.set(t, n, r),
				a = this._movePrev.copy(this.pos);
			this.inWeb &&
				((this.inWeb = !1),
				(i.x *= op),
				(i.y *= sp),
				(i.z *= op),
				(this.motion.x = 0),
				(this.motion.y = 0),
				(this.motion.z = 0)),
				this.inCloud &&
					((this.inCloud = !1), (i.x *= cp), (i.y *= cp), (i.z *= cp));
			let o = this._moveSaved.copy(i),
				s = this.onGround && this.sneak;
			s && this.LBphlAbtAOYX(o, i);
			let c = this.getEntityBoundingBox(),
				l =
					i.x === 0 && i.y === 0 && i.z === 0
						? e.EMPTY_COLLISION_LIST
						: this.world.getCollidingBoundingBoxes(
								this,
								np(c, i.x, i.y, i.z, this._queryBox),
								!0,
							);
			for (let e of l) i.y = Xf(e, c, i.y);
			let u = c.clone();
			ip(u, 0, i.y, 0), this.FaplunQwUCswCyntltLX(u);
			let d = this.onGround || (o.y != i.y && o.y < 0);
			for (let e of l) i.x = Yf(e, u, i.x);
			ip(u, i.x, 0, 0);
			for (let e of l) i.z = Zf(e, u, i.z);
			ip(u, 0, 0, i.z);
			let f = this instanceof pg ? d : !0;
			this.stepHeight > 0 &&
				f &&
				(o.x != i.x || o.z != i.z) &&
				this.gfrDjncGxN(c, o, i),
				this.zYNhxVseaRCElPbbX(),
				(this.isCollidedHorizontally = i.x != o.x || i.z != o.z),
				(this.isCollidedVertically = i.y != o.y),
				(this.onGround = this.isCollidedVertically && o.y < 0),
				(this.isCollided =
					this.isCollidedHorizontally || this.isCollidedVertically);
			let p = new I(this.pos.x, this.pos.y - 0.2, this.pos.z),
				m = this.world.getBlockState(p).getBlock();
			if (m.isAir()) {
				let e = this.world.getBlockState(p.down()).getBlock();
				e.type == `fence` && ((m = e), (p = p.down()));
			}
			if (
				(this.updateFallState(i.y, this.onGround, m, p),
				this instanceof pg &&
					(i.x != o.x && (this.motion.x = 0),
					i.z != o.z && (this.motion.z = 0)),
				i.y != o.y && m.onLanded(this.world, this),
				this.canTriggerWalking() && !s && this.ridingEntity == null)
			) {
				let e = this._moveDeltaPos.copy(this.pos).sub(a);
				if (
					(m.equals(G.ladder) || (e.y = 0),
					m != null &&
						this.onGround &&
						m.onEntityCollidedWithBlock(this.world, p, this),
					(this.distanceWalkedModified +=
						Math.sqrt(e.x * e.x + e.z * e.z) * 0.6),
					(this.distanceWalkedOnStepModified +=
						Math.sqrt(e.x * e.x + e.y * e.y + e.z * e.z) * 0.6),
					this.distanceWalkedOnStepModified > this.nextStepDistance &&
						!m.isAir())
				) {
					if (
						((this.nextStepDistance =
							Math.floor(this.distanceWalkedOnStepModified) + 1),
						this.inWater)
					) {
						let e =
							Math.sqrt(
								this.motion.x * this.motion.x * 0.2 +
									this.motion.y * this.motion.y +
									this.motion.z * this.motion.z * 0.2,
							) * 0.3;
						e > 1 && (e = 1),
							Math.random() > 0.95 &&
								this.playSound(
									`game.neutral.swim`,
									e,
									1 + (Math.random() - Math.random()) * 0.1,
								);
					}
					let e = m.sound;
					e &&
						(this.world
							.getBlockState(I.fromVector(this.pos))
							.getBlock()
							.equals(G.snow)
							? ((e = G.snow.sound),
								this.playSound(e.getStepSound(), e.volume * 0.15, e.frequency),
								this.onFootstep(I.fromVector(this.pos)))
							: m.material.isLiquid() ||
								(this.playSound(e.getStepSound(), e.volume * 0.15, e.frequency),
								this.onFootstep(p)));
				}
			}
			this.JuimXILGpPgwtwstA();
			let h = this.inWater;
			this.world.isFlammableWithin(
				e.flammableScratchBox
					.copy(this.getEntityBoundingBox())
					.expandByVector(e.waterPadding),
			)
				? (this.LNnUgXqLhcjYjh(1),
					h ||
						(++this.fire,
						this.fire == 0
							? this.setFire(8)
							: this.fire > e.MAX_FIRE_TICKS && (this.fire = e.MAX_FIRE_TICKS)))
				: this.fire <= 0 && (this.fire = -this.fireResistance),
				h &&
					this.fire > 0 &&
					(this.playSound(
						`random.fizz`,
						0.7,
						1.6 + (Math.random() - Math.random()) * 0.4,
					),
					(this.fire = -this.fireResistance));
		}
		playSound(e, t, n) {
			this.world.playSoundAtEntity(this, e, t, n);
		}
		DOahnvJnNwXVxUwKskHK(e) {
			let t = 0.8;
			if (
				e.riddenByEntity !== this &&
				e.ridingEntity !== this &&
				!e.noPhysics &&
				!this.noPhysics
			) {
				let n = Math.abs(e.pos.x - this.pos.x),
					r = Math.abs(e.pos.z - this.pos.z),
					i = Math.max(n, r);
				if (i >= 0.01) {
					(i = Math.sqrt(i)), (n /= i), (r /= i);
					let a = 1 / i;
					a > 1 && (a = 1),
						(n *= a),
						(r *= a),
						(n *= 0.05),
						(r *= 0.05),
						(n *= 1 - t),
						(r *= 1 - t),
						this.riddenByEntity === null && this.addVelocity(-n, 0, -r),
						e.riddenByEntity === null && e.addVelocity(n, 0, r);
				}
			}
		}
		addVelocity(e, t, n) {
			(this.motion.x += e),
				(this.motion.y += t),
				(this.motion.z += n),
				(this.isAirborne = !0);
		}
		isShieldedFromFire() {
			return (
				this.immuneToFire || (this.ridingEntity?.shieldsRiderFromFire() ?? !1)
			);
		}
		shieldsRiderFromFire() {
			return !1;
		}
		LNnUgXqLhcjYjh(e) {
			this.isShieldedFromFire() || this.attackEntityFrom(hg.IN_FIRE, e);
		}
		setFire(e) {
			let t = e * 20;
			this.fire < t && (this.fire = t);
		}
		ERPrGzLknSEurPUtbPG() {}
		static boxTouchesWeb(t, n) {
			let r = Math.floor(n.min.x + 0.001),
				i = Math.floor(n.min.y + 0.001),
				a = Math.floor(n.min.z + 0.001),
				o = Math.floor(n.max.x - 0.001),
				s = Math.floor(n.max.y - 0.001),
				c = Math.floor(n.max.z - 0.001);
			for (let n = r; n <= o; ++n)
				for (let r = i; r <= s; ++r)
					for (let i = a; i <= c; ++i)
						if (
							(e.blockCollisionScratchPos.set(n, r, i),
							t.getBlockState(e.blockCollisionScratchPos).getBlock() ===
								G.cobweb)
						)
							return !0;
			return !1;
		}
		JuimXILGpPgwtwstA() {
			let t = this.getEntityBoundingBox(),
				n = Math.floor(t.min.x + 0.001),
				r = Math.floor(t.min.y + 0.001),
				i = Math.floor(t.min.z + 0.001),
				a = Math.floor(t.max.x - 0.001),
				o = Math.floor(t.max.y - 0.001),
				s = Math.floor(t.max.z - 0.001);
			for (let t = n; t <= a; ++t)
				for (let n = r; n <= o; ++n)
					for (let r = i; r <= s; ++r) {
						e.blockCollisionScratchPos.set(t, n, r);
						let i = this.world
							.getBlockState(e.blockCollisionScratchPos)
							.getBlock();
						i.isAir() ||
							i.onEntityCollidedWithBlock(this.world, new I(t, n, r), this);
					}
		}
		bThyolGjkCXMdMbO(e) {
			let t = this.world.getBlockState(e),
				n = this.world.getBlockState(e.up());
			return !t.getBlock().isFullCube(t) && !n.getBlock().isFullCube(n);
		}
		oiCzuRPrcWaHWAlvXvfmUihHR() {
			let t = e.opaqueScratchPos;
			t.setInt(-(2 ** 53 - 1), -(2 ** 53 - 1), -(2 ** 53 - 1));
			for (let e = 0; e < 8; ++e) {
				let n = Math.floor(
						this.pos.x + (((e >> 1) % 2) - 0.5) * this.width * 0.8,
					),
					r = Math.floor(
						this.pos.y + (((e >> 0) % 2) - 0.5) * 0.1 + this.getEyeHeight(),
					),
					i = Math.floor(
						this.pos.z + (((e >> 2) % 2) - 0.5) * this.width * 0.8,
					);
				if (t.x != n || t.y != r || t.z != i) {
					t.set(n, r, i);
					let e = this.world.getBlockState(t);
					if (e.getBlock().isFullCube(e)) return !0;
				}
			}
			return !1;
		}
		wYIKQhAGnCKIjOGbRH(t) {
			let n = this.pos.y + this.getEyeHeight(),
				r = e.opaqueScratchPos;
			return (
				r.set(this.pos.x, n, this.pos.z),
				this.world.getBlockState(r).getBlock().type == `liquid`
			);
		}
		ejectFromSolidBlocks() {
			let t = this.getEntityBoundingBox(),
				n = e.EJECT_PROBE_SHRINK;
			if (t.max.x - t.min.x <= 2 * n || t.max.z - t.min.z <= 2 * n) return;
			let r = t.clone().expandByScalar(-n),
				i = this.world.getCollidingBoundingBoxes(this, r);
			if (i.length === 0) return;
			let a = 0,
				o = 0,
				s = 0,
				c = 0;
			for (let e of i)
				(a = Math.max(a, e.max.x - t.min.x)),
					(o = Math.max(o, t.max.x - e.min.x)),
					(s = Math.max(s, e.max.z - t.min.z)),
					(c = Math.max(c, t.max.z - e.min.z));
			let l = this.motion.x,
				u = this.motion.z,
				d = [
					[a, a, 0],
					[o, -o, 0],
					[s, 0, s],
					[c, 0, -c],
				]
					.map(([e, t, n]) => ({
						dist: e,
						ex: t,
						ez: n,
						score: e + (t * l + n * u > 1e-9 ? 1e3 : 0),
					}))
					.sort((e, t) => e.score - t.score);
			for (let { ex: e, ez: r } of d) {
				if (e === 0 && r === 0) continue;
				let i = ip(t.clone(), e, 0, r);
				if (
					this.world.getCollidingBoundingBoxes(
						this,
						i.clone().expandByScalar(-n),
					).length === 0
				) {
					this.FaplunQwUCswCyntltLX(i),
						this.zYNhxVseaRCElPbbX(),
						(this.motion.x = 0),
						(this.motion.z = 0);
					return;
				}
			}
		}
		static {
			this.EJECT_PROBE_SHRINK = 0.001;
		}
		umrxAHidgpMavNu(e, t, n) {
			let r = new I(e, t, n),
				i = e - r.x,
				a = n - r.z;
			if (!this.bThyolGjkCXMdMbO(r)) {
				let e = -1,
					t = 9999;
				this.bThyolGjkCXMdMbO(r.west()) && i < t && ((t = i), (e = 0)),
					this.bThyolGjkCXMdMbO(r.east()) &&
						1 - i < t &&
						((t = 1 - i), (e = 1)),
					this.bThyolGjkCXMdMbO(r.north()) && a < t && ((t = a), (e = 4)),
					this.bThyolGjkCXMdMbO(r.south()) &&
						1 - a < t &&
						((t = 1 - a), (e = 5));
				let n = 0.1;
				e == 0 && (this.motion.x = -0.1),
					e == 1 && (this.motion.x = n),
					e == 4 && (this.motion.z = -0.1),
					e == 5 && (this.motion.z = n);
			}
			return !1;
		}
		canBeCollidedWith() {
			return !1;
		}
		onCollideWithPlayer(e) {}
		getLook() {
			let e = Math.cos(this.pitch);
			return new E(
				-Math.sin(this.yaw) * e,
				Math.sin(this.pitch),
				-Math.cos(this.yaw) * e,
			).normalize();
		}
		canCommandSenderUseCommand(e, t) {
			return !0;
		}
		ozXtBGKQa() {
			let e = this.pos.clone();
			return (e.y += this.getEyeHeight()), e;
		}
		XPcUURwuGbzkRrApE() {
			return !0;
		}
		EoNJrOjIQOp(e) {
			return !1;
		}
		attackEntityFrom(e, t) {
			return this.isEntityInvulnerable(e) || this.setBeenAttacked(), !1;
		}
		setBeenAttacked() {
			this.velocityChanged = !0;
		}
		isEntityInvulnerable(e) {
			return (
				this.invulnerable && !e.equals(hg.OUT_OF_WORLD) && !e.isCreativePlayer()
			);
		}
		NXAYEqXSfZaS(e) {}
		SWrJbRXPIdRPhPyHu() {
			this.isShieldedFromFire() ||
				(this.attackEntityFrom(hg.LAVA, 4), this.setFire(15));
		}
		setDead() {
			this.dead = !0;
		}
		despawnsInUnloadedChunks() {
			return !1;
		}
		updatesInUnloadedAreas() {
			return !1;
		}
		isEntityAlive() {
			return !this.dead;
		}
		setEntityState(e, t) {}
		qOzmpyFtyvd() {}
		dropItem2(e, t) {
			return this.FqsRqrCNfSjHAevPdl(e, t, 0);
		}
		FqsRqrCNfSjHAevPdl(e, t, n) {
			return this.entityDropItem(new U(e, t, 0), n);
		}
		getDistanceSqToEntity(e) {
			return this.pos.distanceToSquared(e.pos);
		}
		setSprinting(e) {
			this.setFlag(3, e);
		}
		isSprinting() {
			return !1;
		}
		isInvisible() {
			return this.YrIychC(5);
		}
		ZTarEgfapYNytGCFAmP(e) {
			return this.isInvisible();
		}
		HKmOyyWeOXwk(e) {
			this.setFlag(5, e);
		}
		entityDropItem(e, t) {
			if (e.stackSize != 0 && e.getItem() != null) {
				let n = this.world.getEntityItem(e, this.pos, t);
				return n
					? (n.lmfBtSmyCgiloChiqGicA(),
						n.setPosition(new E(this.pos.x, this.pos.y + t, this.pos.z)),
						this.world.spawnEntityInWorld(n),
						n)
					: null;
			} else return null;
		}
		PXJcWlSiUHfSuksVxctlHdtTXRZLnWDLY() {
			return !1;
		}
		GPUPwaAqwvCAmzcffXn() {
			return F.getHorizontal(
				Math.floor((((this.yaw * 180) / Math.PI) * 4) / 360 + 0.5) & 3,
			);
		}
		getPosition() {
			return new I(this.pos.x, this.pos.y + 0.5, this.pos.z);
		}
		vsPUYUersofBeisRjoeJtk(e, t, n, r) {
			return r.getBlock().vsPUYUersofBeisRjoeJtk(this);
		}
		oigZwKmlGGzOIRW(e, t, n, r, i) {
			return !0;
		}
		FjhwGHzURrUrPRiowtgj() {
			return !1;
		}
		QKSgAEYsEnY(e, t, n) {
			let r = this.pos.x - e,
				i = this.pos.y - t,
				a = this.pos.z - n;
			return Math.sqrt(r * r + i * i + a * a);
		}
		LIQGkENGdzw() {
			let e =
				Math.sqrt(
					this.motion.x * this.motion.x * 0.2 +
						this.motion.y * this.motion.y +
						this.motion.z * this.motion.z * 0.2,
				) * 0.15;
			e > 1 && (e = 1),
				Math.random() > 0.95 &&
					this.playSound(
						`game.neutral.swim.splash`,
						e,
						1 + (Math.random() - Math.random()) * 0.1,
					);
			let t = Math.floor(this.getEntityBoundingBox().min.y);
			for (let e = 0; e < 1 + this.width * 20; ++e) {
				let e = (Math.random() * 2 - 1) * this.width,
					n = (Math.random() * 2 - 1) * this.width;
				this.world.spawnParticle(
					L.WATER_BUBBLE,
					this.pos.x + e,
					t + 1,
					this.pos.z + n,
					this.motion.x,
					this.motion.y - Math.random() * 0.2,
					this.motion.z,
					0,
				);
			}
			for (let e = 0; e < 1 + this.width * 20; ++e) {
				let e = (Math.random() * 2 - 1) * this.width,
					n = (Math.random() * 2 - 1) * this.width;
				this.inWater &&
					this.world.spawnParticle(
						L.WATER_SPLASH,
						this.pos.x + e,
						t + 1,
						this.pos.z + n,
						this.motion.x,
						this.motion.y,
						this.motion.z,
						0,
					);
			}
		}
		CCkLDohhtEAlHBLj() {
			return 3;
		}
		writeEntityToNBT(e) {}
		readEntityFromNBT(e) {}
		writeToNBT(e) {
			(e.id = M.string(this.constructor.name)),
				(e.Pos = M.list(M.float([this.pos.x, this.pos.y, this.pos.z]))),
				(e.Motion = M.list(
					M.float([this.motion.x, this.motion.y, this.motion.z]),
				)),
				(e.Rotation = M.list(M.float([this.yaw, this.pitch]))),
				(e.FallDistance = M.float(this.fallDistance)),
				(e.Fire = Uf(this.fire)),
				(e.OnGround = M.byte(+!!this.onGround)),
				this.getCustomNameTag() != null &&
					this.getCustomNameTag().length > 0 &&
					((e.CustomName = M.string(this.getCustomNameTag())),
					(e.CustomNameVisible = M.byte(+!!this.eSfzqIreFHldsrmrxIjLoP()))),
				(e.Dimension = M.int(this.dimension)),
				(e.PortalCooldown = M.int(this.timeUntilPortal)),
				(e.UUID = M.string(this.uuid)),
				this.isWmaJEaTApWSSZVg() && (e.RuntimeId = dse(this.id)),
				this.writeEntityToNBT(e);
		}
		isWmaJEaTApWSSZVg() {
			return !0;
		}
		GRRjNNWEMLoKoIwVfHVjIV() {
			return 0.1;
		}
		readFromNBT(t) {
			let n = t.Pos,
				r = t.Motion,
				i = t.Rotation,
				a = t.FallDistance,
				o = t.Fire,
				s = t.OnGround,
				c = t.Dimension,
				l = t.PortalCooldown;
			if (
				(this.pos.set(n[0], n[1], n[2]),
				this.motion.set(r[0], r[1], r[2]),
				t.CustomName &&
					t.CustomName.length > 0 &&
					this.GQMIEHPnSrQYtKul(t.CustomName),
				this.ZUuDRrDanZUXYryNNxhcEn(!!t.CustomNameVisible),
				(this.yaw = i[0]),
				(this.pitch = i[1]),
				(this.prevYaw = this.yaw),
				(this.prevPitch = this.pitch),
				(this.fallDistance = a),
				(this.fire = o),
				(this.onGround = s),
				(this.dimension = c),
				(this.timeUntilPortal = l),
				typeof t.UUID == `string` && t.UUID.length > 0 && (this.uuid = t.UUID),
				this.isWmaJEaTApWSSZVg())
			) {
				let n = fse(t.RuntimeId);
				n != null &&
					n >= 0 &&
					this.world?.entities?.get(n) == null &&
					((this.id = n), n >= e.nextEntityID && (e.nextEntityID = n + 1));
			}
			this.readEntityFromNBT(t);
		}
		gxaSdJCXPQA() {
			return this.dimension == 0;
		}
		hasDaylightSky() {
			return this.dimension == 0 || this.dimension == 2;
		}
		interactFirst(e) {
			return !1;
		}
		BiwmFRGuJiXGeGfhFwe() {
			return !1;
		}
		hasTouchInteraction() {
			return this.BiwmFRGuJiXGeGfhFwe();
		}
		UZghXaLUtjBkatxcK(e, t) {
			t instanceof vp && Ep.applyThornEnchantments(t, e),
				Ep.applyArthropodEnchantments(e, t);
		}
		isRiding() {
			return this.ridingEntity != null;
		}
		IwFcnTPyRZ() {
			return 0;
		}
		IdJmAhomQVgLXshxa() {
			return this.height * 0.75;
		}
		riderSteersVehicle() {
			return !0;
		}
		riderMayLiftVehicle() {
			return !0;
		}
		keepsRiderUnderwater() {
			return !1;
		}
		fwAkKQSQNgwbmLMmnZR() {
			this.riddenByEntity?.setPosition(
				this.pos.x,
				this.pos.y +
					this.IdJmAhomQVgLXshxa() +
					this.riddenByEntity.IwFcnTPyRZ(),
				this.pos.z,
			);
		}
		tAfYQisWrsUy() {
			this.ridingEntity?.dead
				? (this.ridingEntity = null)
				: ((this.motion.x = 0),
					(this.motion.y = 0),
					(this.motion.z = 0),
					this.update(),
					this.ridingEntity != null && this.ridingEntity.fwAkKQSQNgwbmLMmnZR());
		}
		mountEntity(e) {
			if (e == null)
				this.ridingEntity != null &&
					(this.setLocationAndAngles(
						this.ridingEntity.pos.x,
						this.ridingEntity.getEntityBoundingBox().min.y +
							this.ridingEntity.height,
						this.ridingEntity.pos.z,
						this.yaw,
						this.pitch,
					),
					(this.ridingEntity.riddenByEntity = null)),
					(this.ridingEntity = null);
			else {
				if (
					(this.ridingEntity != null &&
						(this.ridingEntity.riddenByEntity = null),
					e != null)
				) {
					for (let t = e.ridingEntity; t != null; t = t.ridingEntity)
						if (t == this) return;
				}
				(this.ridingEntity = e), (e.riddenByEntity = this);
			}
		}
		DetkumlVkwmv(e) {
			this.timeUntilPortal > 0
				? (this.timeUntilPortal = this.TeBqtQbZjCAuKSkpW())
				: (this.world.isServer &&
						(!this.portalBlock || !e.equals(this.portalBlock)) &&
						(this.portalBlock = e),
					(this.inPortal = !0));
		}
		TeBqtQbZjCAuKSkpW() {
			return 60;
		}
		getPortalDestinationDimension() {
			return this.world.dimensionId === 0
				? (this.portalBlock
						? this.world.getBlockState(this.portalBlock).getBlock()
						: null) === G.aether_portal
					? 2
					: -1
				: 0;
		}
	},
	up = (function (e) {
		return (
			(e[(e.UNDEFINED = 0)] = `UNDEFINED`),
			(e[(e.UNDEAD = 1)] = `UNDEAD`),
			(e[(e.ARTHROPOD = 2)] = `ARTHROPOD`),
			e
		);
	})(up || {}),
	gse = class {
		constructor() {
			(this.attributes = new Map()),
				(this.attributesByName = new Map()),
				(this.attributesMap = new zu());
		}
		mOyGdxyPZNSyNrbKqQEk(e) {
			return this.attributes.get(e);
		}
		zcCIuUxDQMxEynnsxkKxnTrLHd(e) {
			return this.attributesByName.get(e);
		}
		registerAttribute(e) {
			if (this.attributesByName.has(e.getAttributeUnlocalizedName()))
				throw `Attribute is already registered!`;
			{
				let t = this.HzuzSjZCSpApsvgwoRpnAtA(e);
				this.attributesByName.set(e.getAttributeUnlocalizedName(), t),
					this.attributes.set(e, t);
				for (let t = e.getAttribute(); t != null; t = t.getAttribute())
					this.attributesMap.set(t, e);
				return t;
			}
		}
		SbAjjNYXruBJcIZv() {
			return this.attributesByName.values();
		}
		ECtgyuWCocEjuCv(e) {}
		dwmLGtpXwqpqrAEdxSRTTpqv(e) {
			for (let [t, n] of e.entries)
				for (let e of n.values())
					this.zcCIuUxDQMxEynnsxkKxnTrLHd(t)?.removeModifier(e.getID());
		}
		YyrhttJppWBfMDNkKeSVaLA(e) {
			for (let [t, n] of e.entries)
				for (let e of n.values()) {
					let n = this.zcCIuUxDQMxEynnsxkKxnTrLHd(t);
					n != null && (n.removeModifier(e.getID()), n.applyModifier(e));
				}
		}
	},
	_se = class {
		constructor(e, t) {
			(this.mapByOperation = new Map()),
				(this.mapByName = new Map()),
				(this.mapByUUID = new Map()),
				(this.needsUpdate = !0),
				(this.attributeMap = e),
				(this.genericAttribute = t),
				(this.baseValue = t.OSusRtvMjoAkXzB());
			for (let e = 0; e < 3; ++e) this.mapByOperation.set(e, new Set());
		}
		getAttribute() {
			return this.genericAttribute;
		}
		erysnFvZbnbA() {
			return this.baseValue;
		}
		setBaseValue(e) {
			e != this.erysnFvZbnbA() && ((this.baseValue = e), this.VjQCKUSOrFFcR());
		}
		yRLRSmvzFBqZExKBggpMDrZ(e) {
			return this.mapByOperation.get(e) ?? new Set();
		}
		VeygEZcklGAlr() {
			let e = [];
			for (let t = 0; t < 3; ++t)
				e = e.concat(Array.from(this.yRLRSmvzFBqZExKBggpMDrZ(t)));
			return e;
		}
		CRumBdAGnXe(e) {
			return this.mapByUUID.get(e);
		}
		hKFQszEIwkr(e) {
			return this.mapByUUID.get(e.getID()) != null;
		}
		applyModifier(e) {
			if (this.CRumBdAGnXe(e.getID()) != null)
				throw `Modifier is already applied on this attribute!`;
			{
				let t = this.mapByName.get(e.getName());
				t ?? ((t = new Set()), this.mapByName.set(e.getName(), t));
				let n = this.mapByOperation.get(e.EUmaNrBnYcmv());
				if (!n) throw `Operation ${e.EUmaNrBnYcmv()} is not valid!`;
				n.add(e),
					t.add(e),
					this.mapByUUID.set(e.getID(), e),
					this.VjQCKUSOrFFcR();
			}
		}
		VjQCKUSOrFFcR() {
			(this.needsUpdate = !0), this.attributeMap.ECtgyuWCocEjuCv(this);
		}
		removeModifier(e) {
			for (let t = 0; t < 3; ++t)
				this.mapByOperation.get(t)?.delete(this.CRumBdAGnXe(e));
			let t = this.mapByName.get(e);
			t != null &&
				(t.delete(this.CRumBdAGnXe(e)), t.size < 1 && this.mapByName.delete(e)),
				this.mapByUUID.delete(e),
				this.VjQCKUSOrFFcR();
		}
		bUDHjArKXWWUkbDGdx() {
			let e = this.VeygEZcklGAlr();
			if (e != null) for (let t of e) this.removeModifier(t.getID());
		}
		getAttributeValue() {
			return (
				(this.needsUpdate &&= ((this.cachedValue = this.PfMAmazxiVsV()), !1)),
				this.cachedValue
			);
		}
		PfMAmazxiVsV() {
			let e = this.erysnFvZbnbA();
			for (let t of this.wZnrbBEkLnmhXVpAYFDwO(0)) e += t.ZzuYhmOZz();
			let t = e;
			for (let n of this.wZnrbBEkLnmhXVpAYFDwO(1)) t += e * n.ZzuYhmOZz();
			for (let e of this.wZnrbBEkLnmhXVpAYFDwO(2)) t *= 1 + e.ZzuYhmOZz();
			return this.genericAttribute.SYkUznHyDI(t);
		}
		wZnrbBEkLnmhXVpAYFDwO(e) {
			let t = new Set();
			for (let n of this.yRLRSmvzFBqZExKBggpMDrZ(e)) t.add(n);
			let n = this.genericAttribute.getAttribute();
			for (; n; ) {
				let r = this.attributeMap.mOyGdxyPZNSyNrbKqQEk(n);
				if (r) {
					for (let n of r.yRLRSmvzFBqZExKBggpMDrZ(e)) t.add(n);
					n = n.getAttribute();
				} else break;
			}
			return t;
		}
	},
	vse = class extends gse {
		constructor(...e) {
			super(...e),
				(this.attributeInstanceSet = new Set()),
				(this.descriptionToAttributeInstanceMap = new Map());
		}
		mOyGdxyPZNSyNrbKqQEk(e) {
			return super.mOyGdxyPZNSyNrbKqQEk(e);
		}
		zcCIuUxDQMxEynnsxkKxnTrLHd(e) {
			let t = super.zcCIuUxDQMxEynnsxkKxnTrLHd(e);
			return (t ??= this.descriptionToAttributeInstanceMap.get(e)), t;
		}
		registerAttribute(e) {
			let t = super.registerAttribute(e);
			return (
				e instanceof kf &&
					e.MVFTtLfkxqhtvY() != null &&
					this.descriptionToAttributeInstanceMap.set(e.MVFTtLfkxqhtvY(), t),
				t
			);
		}
		HzuzSjZCSpApsvgwoRpnAtA(e) {
			return new _se(this, e);
		}
		ECtgyuWCocEjuCv(e) {
			e.getAttribute().fBsjZtiKmMALAM() && this.attributeInstanceSet.add(e);
			for (let t of this.attributesMap.get(e.getAttribute()))
				this.mOyGdxyPZNSyNrbKqQEk(t)?.VjQCKUSOrFFcR();
		}
		pDTRTVHPWWnCCpZIrYTeKIM() {
			return this.attributeInstanceSet;
		}
		SPXZRHuHIYSkIkBraGnG() {
			let e = new Set();
			for (let t of this.SbAjjNYXruBJcIZv())
				t.getAttribute().fBsjZtiKmMALAM() && e.add(t);
			return e;
		}
	},
	dp = class extends lp {
		constructor(e, t, n, r, i) {
			super(e),
				(this.type = `xp_orb`),
				(this.xpColor = 0),
				(this.xpOrbAge = 0),
				(this.delayBeforeCanPickup = 0),
				(this.xpOrbHealth = 5),
				(this.xpValue = 0),
				(this.closestPlayer = null),
				(this.xpTargetColor = 0),
				this.setSize(0.5, 0.5),
				this.setPosition(t, n, r),
				(this.yaw = Math.PI * 2 * Math.random()),
				(this.motion.x = (Math.random() * 0.2 - 0.1) * 2),
				(this.motion.y = Math.random() * 0.2 * 2),
				(this.motion.z = (Math.random() * 0.2 - 0.1) * 2),
				(this.xpValue = i);
		}
		canTriggerWalking() {
			return !1;
		}
		entityInit() {}
		update() {
			if (
				(super.update(),
				this.delayBeforeCanPickup > 0 && --this.delayBeforeCanPickup,
				(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				(this.motion.y -= 0.03),
				this.world
					.getBlockState(new I(this.pos.x, this.pos.y, this.pos.z))
					.getBlock()
					.getMaterial() == R.lava &&
					((this.motion.y = 0.2),
					(this.motion.x = (Math.random() - Math.random()) * 0.2),
					(this.motion.z = (Math.random() - Math.random()) * 0.2),
					this.playSound(`random.fizz`, 0.4, 2 + Math.random() * 0.4)),
				this.umrxAHidgpMavNu(
					this.pos.x,
					(this.getEntityBoundingBox().min.y +
						this.getEntityBoundingBox().max.y) /
						2,
					this.pos.z,
				),
				this.xpTargetColor < this.xpColor - 20 &&
					((this.closestPlayer == null ||
						this.closestPlayer.getDistanceSqToEntity(this) > 64) &&
						(this.closestPlayer = this.world.getClosestPlayerToEntity(this, 8)),
					(this.xpTargetColor = this.xpColor)),
				this.closestPlayer != null &&
					this.closestPlayer.isSpectator() &&
					(this.closestPlayer = null),
				this.closestPlayer != null)
			) {
				let e = (this.closestPlayer.pos.x - this.pos.x) / 8,
					t =
						(this.closestPlayer.pos.y +
							this.closestPlayer.getEyeHeight() -
							this.pos.y) /
						8,
					n = (this.closestPlayer.pos.z - this.pos.z) / 8,
					r = Math.sqrt(e * e + t * t + n * n),
					i = 1 - r;
				i > 0 &&
					((i *= i),
					(this.motion.x += (e / r) * i * 0.1),
					(this.motion.y += (t / r) * i * 0.1),
					(this.motion.z += (n / r) * i * 0.1));
			}
			this.moveEntity(this.motion.x, this.motion.y, this.motion.z);
			let e = 0.98;
			this.onGround &&
				(e =
					this.world
						.getBlockState(
							new I(
								Math.floor(this.pos.x),
								Math.floor(this.getEntityBoundingBox().min.y) - 1,
								Math.floor(this.pos.z),
							),
						)
						.getBlock().slipperiness * 0.98),
				(this.motion.x *= e),
				(this.motion.y *= 0.98),
				(this.motion.z *= e),
				this.onGround && (this.motion.y *= -0.8999999761581421),
				++this.xpColor,
				++this.xpOrbAge,
				this.xpOrbAge >= 6e3 && this.setDead();
		}
		ilzCjbqjQmjdMtvBZSl() {
			return this.world.handleMaterialAcceleration(
				this.getEntityBoundingBox(),
				R.water,
				this,
			);
		}
		LNnUgXqLhcjYjh(e) {
			this.attackEntityFrom(hg.IN_FIRE, e);
		}
		attackEntityFrom(e, t) {
			return this.isEntityInvulnerable(e)
				? !1
				: (this.setBeenAttacked(),
					(this.xpOrbHealth = (0, N.toInteger)(this.xpOrbHealth - t)),
					this.xpOrbHealth <= 0 && this.setDead(),
					!1);
		}
		writeEntityToNBT(e) {
			(e.Health = M.short(this.xpOrbHealth)),
				(e.Age = M.short(this.xpOrbAge)),
				(e.Value = M.short(this.xpValue));
		}
		readEntityFromNBT(e) {
			(this.xpOrbHealth = e.Health || 5),
				(this.xpOrbAge = e.Age || 0),
				(this.xpValue = e.Value || 0);
		}
		onCollideWithPlayer(e) {
			if (
				!this.world.isClient &&
				this.delayBeforeCanPickup == 0 &&
				e.xpCooldown == 0
			) {
				(e.xpCooldown = 2),
					this.world.playSoundAtEntity(
						e,
						`random.orb`,
						0.1,
						0.5 * ((Math.random() - Math.random()) * 0.7 + 1.8),
					),
					e.LBXOjBgYwCru(this, 1);
				let t = this.pickMendingItem(e);
				if (t != null) {
					let e = Math.min(this.xpValue * 2, t.itemDamage);
					(t.itemDamage -= e), (this.xpValue -= Math.floor(e / 2));
				}
				this.xpValue > 0 && e.dXOLHDexxJljp(this.xpValue), this.setDead();
			}
		}
		pickMendingItem(e) {
			let t = [...e.getInventory(), e.getHeldItem()].filter(
				(e) =>
					e != null &&
					e.isItemDamaged() &&
					Ep.getEnchantmentLevel(Tp.mending.effectId, e) > 0,
			);
			return t.length > 0 ? t[Math.floor(Math.random() * t.length)] : null;
		}
		XQxHznoqMx() {
			return this.xpValue;
		}
		szaKSmCDbYvbmU() {
			return this.xpValue >= 2477
				? 10
				: this.xpValue >= 1237
					? 9
					: this.xpValue >= 617
						? 8
						: this.xpValue >= 307
							? 7
							: this.xpValue >= 149
								? 6
								: this.xpValue >= 73
									? 5
									: this.xpValue >= 37
										? 4
										: this.xpValue >= 17
											? 3
											: this.xpValue >= 7
												? 2
												: +(this.xpValue >= 3);
		}
		static getXPSplit(e) {
			return e >= 2477
				? 2477
				: e >= 1237
					? 1237
					: e >= 617
						? 617
						: e >= 307
							? 307
							: e >= 149
								? 149
								: e >= 73
									? 73
									: e >= 37
										? 37
										: e >= 17
											? 17
											: e >= 7
												? 7
												: e >= 3
													? 3
													: 1;
		}
		XPcUURwuGbzkRrApE() {
			return !1;
		}
	},
	yse = class extends qd {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
		removeAttributesModifiersFromEntity(e, t, n) {
			e.WmYikUGQXxgYdDaDqNU(e.EBOQScuEAWIAxXupKCH() - 4 * (n + 1)),
				super.removeAttributesModifiersFromEntity(e, t, n);
		}
		applyAttributesModifiersToEntity(e, t, n) {
			e.WmYikUGQXxgYdDaDqNU(e.EBOQScuEAWIAxXupKCH() + 4 * (n + 1)),
				super.applyAttributesModifiersToEntity(e, t, n);
		}
	},
	fp = class extends qd {
		constructor(e, t, n, r, i = 1.3) {
			super(e, t, n, r), (this.perLevelAmount = i);
		}
		getAttributeModifierAmount(e, t) {
			return this.perLevelAmount * (e + 1);
		}
	},
	pp = class extends qd {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
		isInstant() {
			return !0;
		}
		isReady(e, t) {
			return e >= 1;
		}
	},
	bse = class extends pp {
		performEffect(e, t) {
			e.eVHfHpjQBqnwbc()
				? e.heal(Math.max(4 << t, 0))
				: e.attackEntityFrom(hg.MAGIC, 6 << t);
		}
		affectEntity(e, t, n, r, i) {
			if (n.eVHfHpjQBqnwbc()) {
				let e = (0, N.toInteger)(i * (4 << r) + 0.5);
				n.heal(e);
			} else {
				let a = (0, N.toInteger)(i * (6 << r) + 0.5);
				e == null
					? n.attackEntityFrom(hg.MAGIC, a)
					: n.attackEntityFrom(hg.causeIndirectMagicDamage(e, t), a);
			}
		}
	},
	xse = class extends pp {
		performEffect(e, t) {
			e.eVHfHpjQBqnwbc()
				? e.attackEntityFrom(hg.MAGIC, 6 << t)
				: e.heal(Math.max(4 << t, 0));
		}
		affectEntity(e, t, n, r, i) {
			if (n.eVHfHpjQBqnwbc()) {
				let a = (0, N.toInteger)(i * (6 << r) + 0.5);
				e == null
					? n.attackEntityFrom(hg.MAGIC, a)
					: n.attackEntityFrom(hg.causeIndirectMagicDamage(e, t), a);
			} else {
				let e = (0, N.toInteger)(i * (4 << r) + 0.5);
				n.heal(e);
			}
		}
	},
	Sse = class extends qd {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
	},
	Cse = class extends qd {
		isReady(e, t) {
			return !0;
		}
		performEffect(e, t) {
			e instanceof pg && e.addExhaustion(0.025 * (t + 1));
		}
	},
	wse = class extends qd {
		isReady(e, t) {
			let n = 25 >> t;
			return n > 0 ? e % n == 0 : !0;
		}
		performEffect(e, t) {
			e.getHealth() > 1 && e.attackEntityFrom(hg.MAGIC, 1);
		}
	},
	Tse = class extends qd {
		isReady(e, t) {
			let n = 50 >> t;
			return n > 0 ? e % n == 0 : !0;
		}
		performEffect(e, t) {
			e.getHealth() < e.getMaxHealth() && e.heal(1);
		}
	},
	Ese = class extends pp {
		performEffect(e, t) {
			e instanceof pg &&
				(e.world.isClient || e.getFoodStats().addStats(t + 1, 1));
		}
		affectEntity(e, t, n, r, i) {}
	},
	Dse = class extends qd {
		isReady(e, t) {
			let n = 40 >> t;
			return n > 0 ? e % n == 0 : !0;
		}
		performEffect(e, t) {
			e.attackEntityFrom(hg.WITHER, 1);
		}
	},
	mp = class e {
		static {
			this.cache = Array(65535);
		}
		static setCache(t) {
			return t > 0 && t < e.cache.length ? e.cache[t] : t;
		}
	};
(function () {
	for (let e = 0; e < mp.cache.length; ++e) mp.cache[e] = e;
})();
var hp = class e {
		static {
			this.field_77924_a = null;
		}
		static {
			this.sugarEffect = `-0+1-2-3&4-4+13`;
		}
		static {
			this.ghastTearEffect = `+0-1-2-3&4-4+13`;
		}
		static {
			this.spiderEyeEffect = `-0-1+2-3&4-4+13`;
		}
		static {
			this.fermentedSpiderEyeEffect = `-0+3-4+13`;
		}
		static {
			this.speckledMelonEffect = `+0-1+2-3&4-4+13`;
		}
		static {
			this.blazePowderEffect = `+0-1-2+3&4-4+13`;
		}
		static {
			this.magmaCreamEffect = `+0+1-2-3&4-4+13`;
		}
		static {
			this.redstoneEffect = `-5+6-7`;
		}
		static {
			this.glowstoneEffect = `+5-6-7`;
		}
		static {
			this.gunpowderEffect = `+14&13-13`;
		}
		static {
			this.goldenCarrotEffect = `-0+1+2-3+13&4-4`;
		}
		static {
			this.pufferfishEffect = `+0-1+2+3+13&4-4`;
		}
		static {
			this.rabbitFootEffect = `+0+1-2+3&4-4+13`;
		}
		static {
			this.potionRequirements = new Map();
		}
		static {
			this.potionAmplifiers = new Map();
		}
		static {
			this.DATAVALUE_COLORS = new Map();
		}
		static {
			this.potionPrefixes =
				`potion.prefix.mundane,potion.prefix.uninteresting,potion.prefix.bland,potion.prefix.clear,potion.prefix.milky,potion.prefix.diffuse,potion.prefix.artless,potion.prefix.thin,potion.prefix.awkward,potion.prefix.flat,potion.prefix.bulky,potion.prefix.bungling,potion.prefix.buttered,potion.prefix.smooth,potion.prefix.suave,potion.prefix.debonair,potion.prefix.thick,potion.prefix.elegant,potion.prefix.fancy,potion.prefix.charming,potion.prefix.dashing,potion.prefix.refined,potion.prefix.cordial,potion.prefix.sparkling,potion.prefix.potent,potion.prefix.foul,potion.prefix.odorless,potion.prefix.rank,potion.prefix.harsh,potion.prefix.acrid,potion.prefix.gross,potion.prefix.stinky`.split(
					`,`,
				);
		}
		static checkFlag(e, t) {
			return (e & (1 << t)) != 0;
		}
		static isFlagSet(t, n) {
			return +!!e.checkFlag(t, n);
		}
		static isFlagUnset(t, n) {
			return +!e.checkFlag(t, n);
		}
		static calcPotionLiquidColor(e) {
			if (e != null && e.length > 0) {
				let t = 0,
					n = 0,
					r = 0,
					i = 0;
				for (let a of e)
					if (a.getIsShowParticles()) {
						let e = qd.potionTypes[a.getPotionID()].getLiquidColor();
						for (let o = 0; o <= a.getAmplifier(); ++o)
							(t += ((e >> 16) & 255) / 255),
								(n += ((e >> 8) & 255) / 255),
								(r += ((e >> 0) & 255) / 255),
								++i;
					}
				return i == 0
					? 0
					: ((t = (t / i) * 255),
						(n = (n / i) * 255),
						(r = (r / i) * 255),
						(0, N.toInteger)(t << 16) |
							(0, N.toInteger)(n << 8) |
							(0, N.toInteger)(r));
			} else return 3694022;
		}
		static getAreAmbient(e) {
			for (let t of e) if (!t.getIsAmbient()) return !1;
			return !0;
		}
		static getLiquidColor(t, n) {
			let r = mp.setCache(t);
			if (n) return e.calcPotionLiquidColor(e.getPotionEffects(r, !0));
			if (e.DATAVALUE_COLORS.has(r)) return e.DATAVALUE_COLORS.get(r);
			{
				let t = e.calcPotionLiquidColor(e.getPotionEffects(r, !1));
				return e.DATAVALUE_COLORS.set(r, t), t;
			}
		}
		static func_77904_a(t, n, r, i, a, o, s) {
			let c = 0;
			return (
				t
					? (c = e.isFlagUnset(s, a))
					: i == -1
						? (c = e.isFlagSet(s, a))
						: ((i == 0 && e.countSetFlags(s) == a) ||
								(i == 1 && e.countSetFlags(s) > a) ||
								(i == 2 && e.countSetFlags(s) < a)) &&
							(c = 1),
				n && (c *= o),
				r && (c *= -1),
				c
			);
		}
		static countSetFlags(e) {
			let t;
			for (t = 0; e > 0; ++t) e &= e - 1;
			return t;
		}
		static parsePotionEffects(t, n, r, i) {
			if (n < t.length && r >= 0 && n < r) {
				let a = t.indexOf(`|`, n);
				if (a >= 0 && a < r) {
					let o = e.parsePotionEffects(t, n, a - 1, i);
					if (o > 0) return o;
					{
						let n = e.parsePotionEffects(t, a + 1, r, i);
						return n > 0 ? n : 0;
					}
				} else {
					let a = t.indexOf(`&`, n);
					if (a >= 0 && a < r) {
						let o = e.parsePotionEffects(t, n, a - 1, i);
						if (o <= 0) return 0;
						{
							let n = e.parsePotionEffects(t, a + 1, r, i);
							return n <= 0 ? 0 : o > n ? o : n;
						}
					} else {
						let a = !1,
							o = !1,
							s = !1,
							c = !1,
							l = !1,
							u = -1,
							d = 0,
							f = 0,
							p = 0;
						for (let m = n; m < r; ++m) {
							let n = t.charAt(m).charCodeAt(0);
							n >= 48 && n <= 57
								? a
									? ((f = n - 48), (o = !0))
									: ((d *= 10), (d += n - 48), (s = !0))
								: n == 42
									? (a = !0)
									: n == 33
										? (s &&
												((p += e.func_77904_a(c, o, l, u, d, f, i)),
												(c = !1),
												(l = !1),
												(a = !1),
												(o = !1),
												(s = !1),
												(f = 0),
												(d = 0),
												(u = -1)),
											(c = !0))
										: n == 45
											? (s &&
													((p += e.func_77904_a(c, o, l, u, d, f, i)),
													(c = !1),
													(l = !1),
													(a = !1),
													(o = !1),
													(s = !1),
													(f = 0),
													(d = 0),
													(u = -1)),
												(l = !0))
											: n != 61 && n != 60 && n != 62
												? n == 43 &&
													s &&
													((p += e.func_77904_a(c, o, l, u, d, f, i)),
													(c = !1),
													(l = !1),
													(a = !1),
													(o = !1),
													(s = !1),
													(f = 0),
													(d = 0),
													(u = -1))
												: (s &&
														((p += e.func_77904_a(c, o, l, u, d, f, i)),
														(c = !1),
														(l = !1),
														(a = !1),
														(o = !1),
														(s = !1),
														(f = 0),
														(d = 0),
														(u = -1)),
													n == 61
														? (u = 0)
														: n == 60
															? (u = 2)
															: n == 62 && (u = 1));
						}
						return s && (p += e.func_77904_a(c, o, l, u, d, f, i)), p;
					}
				}
			} else return 0;
		}
		static getPotionEffects(t, n) {
			let r = [];
			for (let i of qd.potionTypes)
				if (i != null && (!i.isUsable() || n)) {
					let n = e.potionRequirements.get(i.getId());
					if (n != null) {
						let a = e.parsePotionEffects(n, 0, n.length, t);
						if (a > 0) {
							let n = 0,
								o = e.potionAmplifiers.get(i.getId());
							o != null &&
								((n = e.parsePotionEffects(o, 0, o.length, t)),
								n < 0 && (n = 0)),
								i.isInstant()
									? (a = 1)
									: ((a = 1200 * (a * 3 + (a - 1) * 2)),
										(a >>= n),
										(a = (0, N.toInteger)(
											Math.round(a * i.getEffectiveness()),
										)),
										t & 16384 &&
											(a = (0, N.toInteger)(Math.round(a * 0.75 + 0.5)))),
								(r ??= []);
							let s = new Jd(i.getId(), a, n);
							t & 16384 && s.setSplashPotion(!0), r.push(s);
						}
					}
				}
			return r;
		}
		static brewBitOperations(t, n, r, i, a) {
			if (a) {
				if (!e.checkFlag(t, n)) return 0;
			} else r || (i && t & (1 << n)) ? (t &= ~(1 << n)) : (t |= 1 << n);
			return t;
		}
		static applyIngredient(t, n) {
			let r = !1,
				i = !1,
				a = !1,
				o = !1,
				s = 0;
			for (let c = 0; c < n.length; ++c) {
				let l = n.charCodeAt(c);
				l >= 48 && l <= 57
					? ((s *= 10), (s += l - 48), (r = !0))
					: l == 33
						? (r &&
								((t = e.brewBitOperations(t, s, a, i, o)),
								(o = !1),
								(i = !1),
								(a = !1),
								(r = !1),
								(s = 0)),
							(i = !0))
						: l == 45
							? (r &&
									((t = e.brewBitOperations(t, s, a, i, o)),
									(o = !1),
									(i = !1),
									(a = !1),
									(r = !1),
									(s = 0)),
								(a = !0))
							: l == 43
								? r &&
									((t = e.brewBitOperations(t, s, a, i, o)),
									(o = !1),
									(i = !1),
									(a = !1),
									(r = !1),
									(s = 0))
								: l == 38 &&
									(r &&
										((t = e.brewBitOperations(t, s, a, i, o)),
										(o = !1),
										(i = !1),
										(a = !1),
										(r = !1),
										(s = 0)),
									(o = !0));
			}
			return r && (t = e.brewBitOperations(t, s, a, i, o)), t & 32767;
		}
	},
	gp = class {
		static {
			this.moveSpeed = new qd(1, `speed`, !1, 8171462)
				.setPotionName(`potion.moveSpeed`)
				.setIconIndex(0, 0)
				.registerPotionAttributeModifier(
					Af.LsGnEkwZXokWp,
					`91AEAA56-376B-4498-935B-2F7F68070635`,
					0.2,
					2,
				);
		}
		static {
			this.moveSlowdown = new qd(2, `slowness`, !0, 5926017)
				.setPotionName(`potion.moveSlowdown`)
				.setIconIndex(1, 0)
				.registerPotionAttributeModifier(
					Af.LsGnEkwZXokWp,
					`7107DE5E-7CE8-4030-940E-514C1F160890`,
					-0.15,
					2,
				);
		}
		static {
			this.digSpeed = new qd(3, `haste`, !1, 14270531)
				.setPotionName(`potion.digSpeed`)
				.setIconIndex(2, 0)
				.setEffectiveness(1.5);
		}
		static {
			this.digSlowdown = new qd(4, `mining_fatigue`, !0, 4866583)
				.setPotionName(`potion.digSlowDown`)
				.setIconIndex(3, 0);
		}
		static {
			this.damageBoost = new fp(5, `strength`, !1, 9643043)
				.setPotionName(`potion.damageBoost`)
				.setIconIndex(4, 0)
				.registerPotionAttributeModifier(
					Af.attackDamage,
					`648D7064-6A60-4F59-8ABE-C2C23A6DD7A9`,
					2.5,
					2,
				);
		}
		static {
			this.heal = new xse(6, `instant_health`, !1, 16262179).setPotionName(
				`potion.heal`,
			);
		}
		static {
			this.harm = new bse(7, `instant_damage`, !0, 4393481).setPotionName(
				`potion.harm`,
			);
		}
		static {
			this.jump = new qd(8, `jump_boost`, !1, 2293580)
				.setPotionName(`potion.jump`)
				.setIconIndex(2, 1);
		}
		static {
			this.confusion = new qd(9, `nausea`, !0, 5578058)
				.setPotionName(`potion.confusion`)
				.setIconIndex(3, 1)
				.setEffectiveness(0.25);
		}
		static {
			this.regeneration = new Tse(10, `regeneration`, !1, 13458603)
				.setPotionName(`potion.regeneration`)
				.setIconIndex(7, 0)
				.setEffectiveness(0.25);
		}
		static {
			this.resistance = new qd(11, `resistance`, !1, 10044730)
				.setPotionName(`potion.resistance`)
				.setIconIndex(6, 1);
		}
		static {
			this.fireResistance = new qd(12, `fire_resistance`, !1, 14981690)
				.setPotionName(`potion.fireResistance`)
				.setIconIndex(7, 1);
		}
		static {
			this.waterBreathing = new qd(13, `water_breathing`, !1, 3035801)
				.setPotionName(`potion.waterBreathing`)
				.setIconIndex(0, 2);
		}
		static {
			this.invisibility = new qd(14, `invisibility`, !1, 8356754)
				.setPotionName(`potion.invisibility`)
				.setIconIndex(0, 1);
		}
		static {
			this.blindness = new qd(15, `blindness`, !0, 2039587)
				.setPotionName(`potion.blindness`)
				.setIconIndex(5, 1)
				.setEffectiveness(0.25);
		}
		static {
			this.nightVision = new qd(16, `night_vision`, !1, 2039713)
				.setPotionName(`potion.nightVision`)
				.setIconIndex(4, 1);
		}
		static {
			this.hunger = new Cse(17, `hunger`, !0, 5797459)
				.setPotionName(`potion.hunger`)
				.setIconIndex(1, 1);
		}
		static {
			this.weakness = new fp(18, `weakness`, !0, 4738376, -0.5)
				.setPotionName(`potion.weakness`)
				.setIconIndex(5, 0)
				.registerPotionAttributeModifier(
					Af.attackDamage,
					`22653B89-116E-49DC-9B6B-9971489B5BE5`,
					2,
					0,
				);
		}
		static {
			this.poison = new wse(19, `poison`, !0, 5149489)
				.setPotionName(`potion.poison`)
				.setIconIndex(6, 0)
				.setEffectiveness(0.25);
		}
		static {
			this.wither = new Dse(20, `wither`, !0, 3484199)
				.setPotionName(`potion.wither`)
				.setIconIndex(1, 2)
				.setEffectiveness(0.25);
		}
		static {
			this.healthBoost = new Sse(21, `health_boost`, !1, 16284963)
				.setPotionName(`potion.healthBoost`)
				.setIconIndex(2, 2)
				.registerPotionAttributeModifier(
					Af.maxHealth,
					`56F0BA2-1186-46AC-B896-C61C5CEE99CC`,
					4,
					0,
				);
		}
		static {
			this.absorption = new yse(22, `absorption`, !1, 2445989)
				.setPotionName(`potion.absorption`)
				.setIconIndex(2, 2);
		}
		static {
			this.saturation = new Ese(23, `saturation`, !1, 16262179).setPotionName(
				`potion.saturation`,
			);
		}
		static {
			this.glowing = new qd(24, `glowing`, !1, 9740385).setPotionName(
				`potion.glowing`,
			);
		}
	};
hp.potionRequirements.set(gp.regeneration.getId(), `0 & !1 & !2 & !3 & 0+6`),
	hp.potionRequirements.set(gp.moveSpeed.getId(), `!0 & 1 & !2 & !3 & 1+6`),
	hp.potionRequirements.set(gp.fireResistance.getId(), `0 & 1 & !2 & !3 & 0+6`),
	hp.potionRequirements.set(gp.heal.getId(), `0 & !1 & 2 & !3`),
	hp.potionRequirements.set(gp.poison.getId(), `!0 & !1 & 2 & !3 & 2+6`),
	hp.potionRequirements.set(gp.weakness.getId(), `!0 & !1 & !2 & 3 & 3+6`),
	hp.potionRequirements.set(gp.harm.getId(), `!0 & !1 & 2 & 3`),
	hp.potionRequirements.set(gp.moveSlowdown.getId(), `!0 & 1 & !2 & 3 & 3+6`),
	hp.potionRequirements.set(gp.damageBoost.getId(), `0 & !1 & !2 & 3 & 3+6`),
	hp.potionRequirements.set(gp.nightVision.getId(), `!0 & 1 & 2 & !3 & 2+6`),
	hp.potionRequirements.set(gp.invisibility.getId(), `!0 & 1 & 2 & 3 & 2+6`),
	hp.potionRequirements.set(gp.waterBreathing.getId(), `0 & !1 & 2 & 3 & 2+6`),
	hp.potionRequirements.set(gp.jump.getId(), `0 & 1 & !2 & 3 & 3+6`),
	hp.potionAmplifiers.set(gp.moveSpeed.getId(), `5`),
	hp.potionAmplifiers.set(gp.digSpeed.getId(), `5`),
	hp.potionAmplifiers.set(gp.damageBoost.getId(), `5`),
	hp.potionAmplifiers.set(gp.regeneration.getId(), `5`),
	hp.potionAmplifiers.set(gp.harm.getId(), `5`),
	hp.potionAmplifiers.set(gp.heal.getId(), `5`),
	hp.potionAmplifiers.set(gp.resistance.getId(), `5`),
	hp.potionAmplifiers.set(gp.poison.getId(), `5`),
	hp.potionAmplifiers.set(gp.jump.getId(), `5`);
var _p = 0.91,
	vp = class e extends lp {
		static {
			this.sprintingSpeedBoostModifier = new Kd(
				`sprint`,
				`Sprinting speed boost`,
				0.3,
				2,
			).dmQQvnYF(!1);
		}
		constructor(e) {
			super(e),
				(this._combatTracker = new cse(this)),
				(this.jumping = !1),
				(this.jumpTicks = 0),
				(this.initialJumpVelocity = 0.42),
				(this.pFyGAwuiQx = 0),
				(this.EGuzgfDgrXt = 0),
				(this.prevLimbSwingAmount = 0),
				(this.limbSwingAmount = 0),
				(this.limbSwing = 0),
				(this.oxygen = 300),
				(this.dead = !1),
				(this.hurtTime = 0),
				(this.maxHurtResistantTime = 20),
				(this.recentlyHit = 0),
				(this.lastDamage = 0),
				(this.deathTime = 0),
				(this.renderYawOffset = 0),
				(this.prevRenderYawOffset = 0),
				(this.yawHead = 0),
				(this.doEntityCollision = !1),
				(this.knockbackResistance = 0),
				(this.stepHeight = 0.6),
				(this.type = `EntityLivingBase`),
				(this.absorptionAmount = 0),
				(this.maxHealth = 20),
				(this.revengeTimer = 0),
				(this.attackDamage = 1),
				(this.newPosRotationIncrements = 0),
				(this.newPos = new E()),
				(this.newYaw = 0),
				(this.newPitch = 0),
				(this.previousEquipment = [, , , , ,]),
				(this.activePotionsMap = new Map()),
				(this.physRestEligible = !0),
				(this.physRestingThisTick = !1),
				(this.physRestVerified = !1),
				(this.physRestTicks = 0),
				(this.physRestStamp = 0),
				(this.physRestX = 0),
				(this.physRestY = 0),
				(this.physRestZ = 0),
				(this.physRestMotionY = 0),
				(this.physRestWidth = 0),
				(this.physRestHeight = 0),
				this.applyEntityAttributes(),
				this.dataWatcher.updateObject(6, this.getMaxHealth());
		}
		gQPYxRONboEKu() {
			this.attackEntityFrom(hg.OUT_OF_WORLD, Number.MAX_VALUE);
		}
		entityInit() {
			this.dataWatcher.addObject(6, 1, !0),
				this.dataWatcher.addObject(7, 0),
				this.dataWatcher.addObject(8, 0),
				this.dataWatcher.addObject(9, 0);
		}
		applyEntityAttributes() {
			this.getAttributeMap().registerAttribute(Af.maxHealth),
				this.getAttributeMap().registerAttribute(Af.knockbackResistance),
				this.getAttributeMap().registerAttribute(Af.LsGnEkwZXokWp);
		}
		getEntityAttribute(e) {
			return this.getAttributeMap().mOyGdxyPZNSyNrbKqQEk(e);
		}
		getAttributeMap() {
			return (this.attributeMap ??= new vse()), this.attributeMap;
		}
		vrKBpTTrHUfoYgDs() {
			return this._combatTracker;
		}
		lastDamager() {
			return this._combatTracker.func_94550_c() == null
				? this.attackingPlayer == null
					? this.entityLivingToAttack == null
						? null
						: this.entityLivingToAttack
					: this.attackingPlayer
				: this._combatTracker.func_94550_c();
		}
		getHeldItem() {
			return this.getEquipmentInSlot(0);
		}
		DBBXNdruCcXliW() {
			super.DBBXNdruCcXliW();
			let t = this instanceof pg,
				n = this.physRestingThisTick;
			!this.dead &&
				!n &&
				this.oiCzuRPrcWaHWAlvXvfmUihHR() &&
				this.attackEntityFrom(hg.IN_WALL, 1);
			let r = t && !1;
			!this.dead && n
				? this.JtCbzvZLv(300)
				: this.dead ||
					(this.wYIKQhAGnCKIjOGbRH(R.water)
						? (!this.cVpJAUOBtgMLSdkmTNVM() &&
								!r &&
								(this.JtCbzvZLv(this.rxGlCcpjjXNGDyULJxEs(this.kTVrvddwu())),
								this.kTVrvddwu() == -20 &&
									(this.JtCbzvZLv(0), this.attackEntityFrom(hg.DROWN, 2))),
							this.world.isServer &&
								this.isRiding() &&
								this.ridingEntity instanceof e &&
								!this.ridingEntity.keepsRiderUnderwater() &&
								this.mountEntity(null))
						: this.JtCbzvZLv(300)),
				this.hurtTime > 0 && --this.hurtTime,
				this.hurtResistantTime > 0 &&
					!this.netHandler &&
					--this.hurtResistantTime,
				this.getHealth() <= 0 && this.EMVrZYfZfmZcp(),
				this.recentlyHit > 0
					? --this.recentlyHit
					: (this.attackingPlayer = null),
				this.lastAttacker != null &&
					!this.lastAttacker.isEntityAlive() &&
					(this.lastAttacker = null),
				this.entityLivingToAttack != null &&
					(this.entityLivingToAttack.isEntityAlive()
						? this.ticksExisted - this.revengeTimer > 100 &&
							this.PabAGKrGqOegCINY(null)
						: this.PabAGKrGqOegCINY(null)),
				this.irJMKovMoqHtuXAWRYi(),
				(this.prevRenderYawOffset = this.renderYawOffset),
				(this.prevRotationYawHead = this.yawHead),
				(this.prevYaw = this.yaw),
				(this.prevPitch = this.pitch);
		}
		isChild() {
			return !1;
		}
		STfzEktb() {
			return !1;
		}
		getExperiencePoints(e) {
			return 0;
		}
		EMVrZYfZfmZcp() {
			if (
				(++this.deathTime,
				this.deathTime >= 20 &&
					this.world.isServer &&
					!this.dead &&
					!(this instanceof pg))
			) {
				this.setDead();
				return;
			}
			this.deathTime;
		}
		JtCbzvZLv(e) {
			this.oxygen = e;
		}
		kTVrvddwu() {
			return this.oxygen;
		}
		rxGlCcpjjXNGDyULJxEs(e) {
			return e - 1;
		}
		cVpJAUOBtgMLSdkmTNVM() {
			return !1;
		}
		updateFallState(e, t, n, r) {
			this.inWater || this.ilzCjbqjQmjdMtvBZSl(),
				super.updateFallState(e, t, n, r);
		}
		static {
			this.collidePadding = new E(0.2, 0, 0.2);
		}
		static {
			this.collideScratchBox = new rr();
		}
		GwrbiEOvuWCGSCUSVlmrewVdL() {
			let t = e.collideScratchBox
					.copy(this.getEntityBoundingBox())
					.expandByVector(e.collidePadding),
				n = this.world.getEntitiesInAABBexcluding(this, t);
			for (let e of n) e.muQkUWGEGwV() && this.aAYkEYYzCqiHDnTDn(e);
		}
		muQkUWGEGwV() {
			return this.getHealth() > 0;
		}
		PGNaIKtsNAH() {
			return this.entityLivingToAttack;
		}
		FNMbUVWuBkWcnNV() {
			return this.revengeTimer;
		}
		PabAGKrGqOegCINY(e) {
			(this.entityLivingToAttack = e), (this.revengeTimer = this.ticksExisted);
		}
		awPzWMFbvaKkzKw() {
			return this.lastAttacker;
		}
		rsFgESKPNjMZfxHteNJ() {
			return this.lastAttackerTime;
		}
		usEiYXasYxIGpMf(t) {
			t instanceof e ? (this.lastAttacker = t) : (this.lastAttacker = null),
				(this.lastAttackerTime = this.ticksExisted);
		}
		Qzagxx() {
			return this.entityAge;
		}
		aAYkEYYzCqiHDnTDn(e) {
			if (this.noPhysics || e.noPhysics) return;
			let t = e.pos.x - this.pos.x,
				n = e.pos.z - this.pos.z,
				r = Math.max(Math.abs(t), Math.abs(n));
			if (r >= 0.01) {
				(r = Math.sqrt(r)), (t /= r), (n /= r);
				let e = 1 / r;
				e > 1 && (e = 1),
					(t *= e),
					(n *= e),
					(t *= 0.05),
					(n *= 0.05),
					(this.motion.x += -t),
					(this.motion.z += -n);
			}
		}
		Bfpnnohjuv(e) {
			this.jumping = e;
		}
		jump() {
			(this.motion.y = this.initialJumpVelocity),
				this.isPotionActive(gp.jump) &&
					(this.motion.y +=
						(this.getActivePotionEffect(gp.jump).getAmplifier() + 1) * 0.1),
				sf(this.getArmorStacks()) && (this.motion.y += Koe),
				this.isSprinting() &&
					((this.motion.x -= Math.sin(this.yaw) * 0.2),
					(this.motion.z -= Math.cos(this.yaw) * 0.2)),
				(this.isAirborne = !0);
		}
		setSprinting(t) {
			super.setSprinting(t);
			let n = this.getEntityAttribute(Af.LsGnEkwZXokWp);
			n.CRumBdAGnXe(`sprint`) != null &&
				n.removeModifier(e.sprintingSpeedBoostModifier.getID()),
				t && n.applyModifier(e.sprintingSpeedBoostModifier);
		}
		LBXOjBgYwCru(e, t) {
			!e.dead && this.world.isServer;
		}
		gqFlPUyRZDeeglK(e) {
			return (
				Kf(
					new E(this.pos.x, this.pos.y + this.getEyeHeight(), this.pos.z),
					new E(e.pos.x, e.pos.y + e.getEyeHeight(), e.pos.z),
					!1,
					!1,
					!1,
					this.world,
				) == null
			);
		}
		PhqCMqCKHmpgr() {
			return this.world.isServer;
		}
		IXkwMEOXiZxscOeXd() {
			return this.getHealth() <= 0;
		}
		xVfpVCgNnqssqlOAXQwVGmW() {}
		rFqKwyjUPiFgFlQjyNABH(e) {
			this.playSound(`random.break`, 0.8, 0.8 + Math.random() * 0.4);
			for (let e = 0; e < 5; ++e);
		}
		update() {
			super.update(),
				this.world.isServer &&
					(this.sYgWPCQZNxTdX(),
					this.ticksExisted % 20 == 0 && this.vrKBpTTrHUfoYgDs().reset()),
				this.onLivingUpdate();
		}
		sYgWPCQZNxTdX() {
			if (!this.world.isServer) return;
			let e = [];
			for (let t = 0; t < 5; ++t) {
				let n = this.previousEquipment[t],
					r = this.getEquipmentInSlot(t);
				if (U.areItemStacksEqual(r, n)) continue;
				let i = t == 0 ? 1 : t + 2;
				e.push(new Rf({ slot: i, item: r ? r.toProto() : U.PB_EMPTY })),
					n != null &&
						this.attributeMap.dwmLGtpXwqpqrAEdxSRTTpqv(
							n.getAttributeModifiers(),
						),
					r != null &&
						this.attributeMap.YyrhttJppWBfMDNkKeSVaLA(
							r.getAttributeModifiers(),
						),
					(this.previousEquipment[t] = r == null ? null : r.clone());
			}
			e.length !== 0 &&
				this.world
					.getEntityTracker()
					.sendToAllTrackingEntity(this, new Lf({ id: this.id, equipment: e }));
		}
		mountEntity(e) {
			this.ridingEntity != null && e == null
				? (this.world.isServer && this.BmBOvxbzDCrPmD(this.ridingEntity),
					this.ridingEntity != null &&
						(this.ridingEntity.riddenByEntity = null),
					(this.ridingEntity = null))
				: super.mountEntity(e);
		}
		tAfYQisWrsUy() {
			super.tAfYQisWrsUy(), (this.fallDistance = 0);
		}
		BmBOvxbzDCrPmD(e) {
			let t = this.pos.x,
				n = this.getEntityBoundingBox().min.y + this.height,
				r = this.pos.z;
			for (let e = -1; e <= 1; ++e)
				for (let i = -1; i < 1; ++i)
					if (e != 0 || i != 0) {
						let a = this.pos.x + e,
							o = this.pos.z + i,
							s = this.getEntityBoundingBox()
								.clone()
								.translate(new E(e, 1, i));
						if (this.world.getEntitiesWithinAABB(null, s).length === 0) {
							if (
								qm.doesBlockHaveSolidTopSurface(
									this.world,
									new I(a, this.pos.y, o),
								)
							) {
								this.setPositionAndUpdate(
									this.pos.x + e,
									this.pos.y + 1,
									this.pos.z + i,
								);
								return;
							}
							(qm.doesBlockHaveSolidTopSurface(
								this.world,
								new I(a, this.pos.y - 1, o),
							) ||
								this.world
									.getBlockState(new I(a, this.pos.y - 1, o))
									.getBlock()
									.getMaterial() == R.water) &&
								((t = this.pos.x + e),
								(n = this.pos.y + 1),
								(r = this.pos.z + i));
						}
					}
			this.setPositionAndUpdate(t, n, r);
		}
		setPositionAndRotation2(e, t, n, r, i, a) {
			(this.newPos.x = e),
				(this.newPos.y = t),
				(this.newPos.z = n),
				(this.newYaw = r),
				(this.newPitch = i),
				(this.newPosRotationIncrements = a);
		}
		onLivingUpdate() {
			if (
				(this.jumpTicks > 0 && --this.jumpTicks,
				this.newPosRotationIncrements > 0)
			) {
				let e =
						this.pos.x +
						(this.newPos.x - this.pos.x) / this.newPosRotationIncrements,
					t =
						this.pos.y +
						(this.newPos.y - this.pos.y) / this.newPosRotationIncrements,
					n =
						this.pos.z +
						(this.newPos.z - this.pos.z) / this.newPosRotationIncrements,
					r = this.newYaw - this.yaw;
				(this.yaw += r / this.newPosRotationIncrements),
					(this.pitch +=
						(this.newPitch - this.pitch) / this.newPosRotationIncrements),
					--this.newPosRotationIncrements,
					this.setPosition(e, t, n),
					this.RQGWHyCSfxW(this.yaw, this.pitch);
			}
			if (
				(Math.abs(this.motion.x) < 0.005 && (this.motion.x = 0),
				Math.abs(this.motion.y) < 0.005 && (this.motion.y = 0),
				Math.abs(this.motion.z) < 0.005 && (this.motion.z = 0),
				this.IXkwMEOXiZxscOeXd()
					? ((this.jumping = !1), (this.pFyGAwuiQx = 0), (this.EGuzgfDgrXt = 0))
					: this.PhqCMqCKHmpgr() && this.xVfpVCgNnqssqlOAXQwVGmW(),
				this.jumping
					? this.inWater || this.inLava
						? (this.motion.y += 0.05)
						: this.onGround &&
							this.jumpTicks == 0 &&
							(this.jump(), (this.jumpTicks = 10))
					: (this.jumpTicks = 0),
				this.tickEquipmentAbility(),
				this.isRiding() ||
					((this.pFyGAwuiQx *= 0.98), (this.EGuzgfDgrXt *= 0.98)),
				this.physRestingThisTick && this.stillAtRest())
			) {
				if (
					this.doEntityCollision &&
					!((this.ticksExisted + this.id) & 3) &&
					this.world.shouldTickEntityCollision(this)
				) {
					let e = performance.now();
					this.GwrbiEOvuWCGSCUSVlmrewVdL(),
						(this.world.collisionTimeThisTick += performance.now() - e);
				}
				return;
			}
			if (
				(this.NONsHfyghtqTISMJmjNpG(this.pFyGAwuiQx, this.EGuzgfDgrXt),
				this.physRestEligible &&
					this.world.restPhysicsEnabled() &&
					this.trackRest(),
				this.world.isServer &&
					this.doEntityCollision &&
					this.world.shouldTickEntityCollision(this))
			) {
				let e = performance.now();
				this.GwrbiEOvuWCGSCUSVlmrewVdL(),
					(this.world.collisionTimeThisTick += performance.now() - e);
			}
		}
		static {
			this.REST_SETTLE_TICKS = 10;
		}
		static {
			this.REST_RECHECK_TICKS = 20;
		}
		static {
			this.REST_RETRY_TICKS = 100;
		}
		static {
			this.REST_MAX_WIDTH = 3;
		}
		static {
			this.restScratchPos = new I(0, 0, 0);
		}
		beginRestTick() {
			if (!this.physRestVerified) return !1;
			let t = this.pos;
			return t.x !== this.physRestX ||
				t.y !== this.physRestY ||
				t.z !== this.physRestZ ||
				this.width !== this.physRestWidth ||
				this.height !== this.physRestHeight ||
				!this.stillAtRest() ||
				!this.world.restPhysicsEnabled() ||
				this.world.getChunkByID(Math.floor(t.x) >> 4, Math.floor(t.z) >> 4)
					.restStamp !== this.physRestStamp
				? ((this.physRestVerified = !1),
					(this.physRestTicks = 0),
					(this.physRestingThisTick = !1))
				: (this.physRestingThisTick =
						(this.ticksExisted + this.id) % e.REST_RECHECK_TICKS !== 0);
		}
		stillAtRest() {
			let e = this.motion;
			return (
				(!this.PhqCMqCKHmpgr() ||
					(e.x === 0 &&
						e.z === 0 &&
						e.y === this.physRestMotionY &&
						this.onGround &&
						!this.jumping &&
						this.pFyGAwuiQx * this.pFyGAwuiQx +
							this.EGuzgfDgrXt * this.EGuzgfDgrXt <
							1e-4)) &&
				this.fire <= 0 &&
				this.ridingEntity == null &&
				this.riddenByEntity == null &&
				!this.inWeb &&
				!this.inCloud &&
				!this.noPhysics &&
				this.newPosRotationIncrements <= 0 &&
				this.getHealth() > 0
			);
		}
		trackRest() {
			if (this.physRestVerified) return;
			let t = this.pos,
				n = this.prevPos;
			if (this.physRestTicks < 0) {
				this.physRestTicks++;
				return;
			}
			let r = this.motion.y === this.physRestMotionY;
			if (
				((this.physRestMotionY = this.motion.y),
				(!r && this.PhqCMqCKHmpgr()) ||
					t.x !== n.x ||
					t.y !== n.y ||
					t.z !== n.z ||
					this.inWater ||
					this.inLava ||
					!this.stillAtRest())
			) {
				this.physRestTicks = 0;
				return;
			}
			++this.physRestTicks < e.REST_SETTLE_TICKS ||
				(this.verifyRest()
					? ((this.physRestVerified = !0),
						(this.physRestTicks = 0),
						(this.physRestX = t.x),
						(this.physRestY = t.y),
						(this.physRestZ = t.z),
						(this.physRestWidth = this.width),
						(this.physRestHeight = this.height),
						(this.physRestStamp = this.world.getChunkByID(
							Math.floor(t.x) >> 4,
							Math.floor(t.z) >> 4,
						).restStamp))
					: (this.physRestTicks = -e.REST_RETRY_TICKS));
		}
		canRestPhysics() {
			return (
				this.NONsHfyghtqTISMJmjNpG === e.prototype.NONsHfyghtqTISMJmjNpG &&
				this.moveEntity === lp.prototype.moveEntity &&
				this.ilzCjbqjQmjdMtvBZSl === lp.prototype.ilzCjbqjQmjdMtvBZSl &&
				this.width <= e.REST_MAX_WIDTH
			);
		}
		verifyRest() {
			if (!this.canRestPhysics()) return !1;
			let t = this.getEntityBoundingBox(),
				n = e.restScratchPos,
				r = this.world,
				i = Math.floor(t.max.x + 0.001),
				a = Math.floor(t.max.y + 0.001),
				o = Math.floor(t.max.z + 0.001);
			for (let e = Math.floor(t.min.x - 0.001); e <= i; ++e)
				for (let i = Math.floor(t.min.y - 0.201) - 1; i <= a; ++i)
					for (let a = Math.floor(t.min.z - 0.001); a <= o; ++a) {
						n.set(e, i, a);
						let t = r.getBlockState(n).getBlock();
						if (
							!t.isInertForRestingEntities() ||
							t === G.fire ||
							t === G.ladder ||
							t === G.vine ||
							t === G.iron_ladder
						)
							return !1;
					}
			return !this.oiCzuRPrcWaHWAlvXvfmUihHR();
		}
		NONsHfyghtqTISMJmjNpG(e, t) {
			if (this.PhqCMqCKHmpgr())
				if (this.inWater) {
					let n = this.pos.y,
						r = 0.8,
						i = 0.02,
						a = Ep.getDepthStriderModifier(this);
					a > 3 && (a = 3),
						this.onGround || (a *= 0.5),
						a > 0 &&
							((r += ((0.546 - r) * a) / 3),
							(i += ((this.imujOMyjcDxECK() * 1 - i) * a) / 3)),
						this.NydQJrcVyU(e, t, i),
						this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
						(this.motion.x *= r),
						(this.motion.y *= 0.8),
						(this.motion.z *= r),
						(this.motion.y -= 0.02),
						this.isCollidedHorizontally &&
							this.hYjHCBnuxVWMskAJuZQcRHAa(
								this.motion.x,
								this.motion.y + 0.6 - this.pos.y + n,
								this.motion.z,
							) &&
							(this.motion.y = 0.3);
				} else {
					let n = this.pos,
						r = this.world,
						i = _p;
					if (this.onGround) {
						let e = lp.groundScratchPos;
						e.set(n.x, this.getEntityBoundingBox().min.y - 1, n.z),
							(i = r.getBlockState(e).getBlock().slipperiness * _p);
					}
					let a = 0.16277136 / (i * i * i),
						o = this.onGround
							? this.imujOMyjcDxECK() * a
							: this.jumpMovementFactor;
					if ((this.NydQJrcVyU(e, t, o), this.isOnLadder())) {
						let e = 0.15;
						(this.motion.x = (0, N.clamp)(this.motion.x, -0.15, e)),
							(this.motion.z = (0, N.clamp)(this.motion.z, -0.15, e)),
							(this.fallDistance = 0),
							this.motion.y < -0.15 && (this.motion.y = -0.15),
							this.sneak && this.motion.y < 0 && (this.motion.y = 0);
					}
					this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
						this.isCollidedHorizontally &&
							this.isOnLadder() &&
							(this.motion.y = this.ONCEChdXtqOfsA()),
						(this.motion.y -= 0.08),
						(this.motion.y *= 0.98),
						!this.onGround &&
							this.motion.y < -0.12 &&
							this.isHoldingParachute() &&
							((this.motion.y = -qoe), (this.fallDistance = 0)),
						(this.motion.x *= i),
						(this.motion.z *= i);
				}
			this.prevLimbSwingAmount = this.limbSwingAmount;
			let n = this.pos.x - this.prevPos.x,
				r = this.pos.z - this.prevPos.z,
				i = Math.min(1, Math.sqrt(n * n + r * r) * 4);
			(this.limbSwingAmount += (i - this.limbSwingAmount) * 0.4),
				(this.limbSwing += this.limbSwingAmount);
		}
		imujOMyjcDxECK() {
			return this.landMovementFactor;
		}
		mZjuXmHbQNcOyB(e) {
			this.landMovementFactor = e;
		}
		attackEntityAsMob(e) {
			return this.usEiYXasYxIGpMf(e), !1;
		}
		getEquipmentInSlot(e) {
			throw Error(`getEquipmentInSlot Method not implemented.`);
		}
		nPAPCKvFRyXBppVgzr() {
			let e = 0;
			for (let t of this.getInventory()) {
				let n = t.getItem();
				if (t != null && n instanceof Cf) {
					let t = n.damageReduceAmount;
					e += t;
				}
			}
			return e;
		}
		okzaNUevyWn(e) {}
		UtsWYzJeettBgSVXsIpoCi(t, n) {
			if (!t.isUnblockable()) {
				this.okzaNUevyWn(n);
				let r = 0,
					i = 0;
				for (let e of this.getInventory().filter(
					(e) => e && e.item instanceof Cf,
				)) {
					if (!e) continue;
					let t = e.item;
					t instanceof Cf &&
						((r += t.damageReduceAmount), (i += t.toughness || 0));
				}
				let a = t.getEntity();
				if (a instanceof e) {
					let e = Ep.getBreachModifier(a);
					e > 0 && (r = Math.max(0, r * (1 - 0.15 * e)));
				}
				n *= 1 - Math.min(20, Math.max(r / 5, r - (4 * n) / (i + 8))) / 25;
			}
			return n;
		}
		DnXVJFmJLWEjrnAgcOkCKoHYyUJMZ(e, t) {
			if (e.isDamageAbsolute()) return t;
			if (this.isPotionActive(gp.resistance) && e != hg.OUT_OF_WORLD) {
				let e =
					25 -
					(this.getActivePotionEffect(gp.resistance).getAmplifier() + 1) * 5;
				t = (t * e) / 25;
			}
			if (t <= 0) return 0;
			{
				let n = Ep.getEnchantmentModifierDamage(this.getInventory(), e);
				if ((n > 20 && (n = 20), n > 0 && n <= 20)) {
					let e = 25 - n;
					t = (t * e) / 25;
				}
				return t;
			}
		}
		GZoxeuwFMpHj(e, t) {
			if (this.isEntityInvulnerable(e)) return;
			(t = this.UtsWYzJeettBgSVXsIpoCi(e, t)),
				(t = this.DnXVJFmJLWEjrnAgcOkCKoHYyUJMZ(e, t));
			let n = t;
			if (
				((t = Math.max(t - this.EBOQScuEAWIAxXupKCH(), 0)),
				this.WmYikUGQXxgYdDaDqNU(this.EBOQScuEAWIAxXupKCH() - (n - t)),
				t != 0)
			) {
				let n = this.getHealth();
				this.setHealth(this.getHealth() - Math.floor(t)),
					this.vrKBpTTrHUfoYgDs().trackDamage(e, n, t),
					this.WmYikUGQXxgYdDaDqNU(this.EBOQScuEAWIAxXupKCH() - t);
			}
		}
		EBOQScuEAWIAxXupKCH() {
			return this.absorptionAmount;
		}
		WmYikUGQXxgYdDaDqNU(e) {
			e < 0 && (e = 0), (this.absorptionAmount = e);
		}
		knockback(e, t, n, r, i = 1) {
			if (
				Math.random() >=
				this.getEntityAttribute(Af.knockbackResistance).getAttributeValue()
			) {
				this.isAirborne = !0;
				let e = Math.sqrt(n * n + r * r),
					t = 0.4 * i;
				(this.motion.x /= 2),
					(this.motion.y /= 2),
					(this.motion.z /= 2),
					(this.motion.x -= (n / e) * t),
					(this.motion.y += 0.4),
					(this.motion.z -= (r / e) * t),
					this.motion.y > 0.4 && (this.motion.y = 0.4);
			}
		}
		mpzLPrBKlLfCiqhttKNL() {
			return up.UNDEFINED;
		}
		setBeenAttacked() {
			this.velocityChanged =
				Math.random() >=
				this.getEntityAttribute(Af.knockbackResistance).getAttributeValue();
		}
		LtsFvlxFsQBYGOKey() {
			return !1;
		}
		attackEntityFrom(t, n) {
			if (this.isEntityInvulnerable(t) || this.world.isClient) return !1;
			{
				if (
					this.getHealth() <= 0 ||
					(t.isFireDamage() &&
						(this.isPotionActive(gp.fireResistance) ||
							this.LtsFvlxFsQBYGOKey() ||
							this.isShieldedFromFire()))
				)
					return !1;
				t == hg.FALLING_BLOCK &&
					this.getEquipmentInSlot(4) != null &&
					(this.getEquipmentInSlot(4).damageItem(
						n * 4 + Math.random() * n * 2,
						this,
					),
					(n *= 0.75)),
					(this.limbSwingAmount = 1.5);
				let r = !0,
					i = 0;
				if (this.hurtResistantTime > this.maxHurtResistantTime / 2) {
					if (n <= this.lastDamage) return !1;
					(i = n - this.lastDamage), (this.lastDamage = n), (r = !1);
				} else
					(i = n),
						(this.lastDamage = n),
						(this.hurtResistantTime = this.maxHurtResistantTime),
						(this.hurtTime = this.maxHurtTime = 10);
				let a = t.getEntity(),
					o = a ? new rf(a, this, t, i) : new nf(this, t, i);
				if ((this.world.handleEvent(o), o.cancelled)) return !1;
				this.GZoxeuwFMpHj(t, o.damage), (this.attackedAtYaw = 0);
				let s = t.getEntity();
				if (
					(s &&
						(s instanceof e && this.PabAGKrGqOegCINY(s),
						s instanceof pg &&
							((this.recentlyHit = 100), (this.attackingPlayer = s))),
					r)
				)
					if (
						(this.world.setEntityState(this, 2),
						t.equals(hg.DROWN) || this.setBeenAttacked(),
						s != null)
					) {
						if (!t.isNoKnockback()) {
							let e = s.pos.x - this.pos.x,
								t;
							for (
								t = s.pos.z - this.pos.z;
								e * e + t * t < 1e-4;
								t = (Math.random() - Math.random()) * 0.01
							)
								e = (Math.random() - Math.random()) * 0.01;
							this.knockback(s, n, e, t, o.knockbackMultiplier);
						}
					} else this.attackedAtYaw = Math.random() * 2 * 180;
				if (this.getHealth() <= 0 && !this.checkTotemDeathProtection(t)) {
					let e = this.dgsuvTuwZwEkR();
					r &&
						e != null &&
						this.playSound(e, this.SETKfkqiqcpYTu(), this.qiquHFetoTLZG()),
						this.world.broadcastDeathMotion(this),
						this.onDeath(t);
				} else if (this.getHealth() > 0) {
					let e = this.NyOWxQcDWsdY();
					r &&
						e != null &&
						this.playSound(e, this.SETKfkqiqcpYTu(), this.qiquHFetoTLZG());
				}
				return !0;
			}
		}
		checkTotemDeathProtection(e) {
			return !1;
		}
		qiquHFetoTLZG() {
			return this.isChild()
				? (Math.random() - Math.random()) * 0.2 + 1.5
				: (Math.random() - Math.random()) * 0.2 + 1;
		}
		getMaxHealth() {
			return this.getEntityAttribute(Af.maxHealth).getAttributeValue();
		}
		getHealth() {
			return this.dataWatcher.getWatchableObjectFloat(6);
		}
		setHealth(e) {
			this.dataWatcher.updateObject(6, (0, N.clamp)(e, 0, this.getMaxHealth()));
		}
		onDeath(e) {
			let t = e.getEntity();
			if (
				(this.lastDamager(),
				t?.NXAYEqXSfZaS(this),
				this.setDead(),
				this.world.isServer &&
					!(this instanceof pg) &&
					this.world.handleEvent(new ose(this, [], 0, e)),
				this.vrKBpTTrHUfoYgDs().reset(),
				this.world.isServer)
			) {
				let e = 0;
				t instanceof pg && (e = Ep.getLootingModifier(t)),
					this.OrSbvJfbRHC() &&
						(this.dropFewItems(this.recentlyHit > 0, e),
						this.recentlyHit > 0 &&
							Math.random() < 0.025 + e * 0.01 &&
							this.lrKjZckvkIfDr());
			}
			if (
				this.world.isServer &&
				(this.recentlyHit > 0 || this.STfzEktb()) &&
				this.OrSbvJfbRHC()
			) {
				let e = this.getExperiencePoints(this.attackingPlayer);
				for (; e > 0; ) {
					let t = dp.getXPSplit(e);
					e -= t;
					let n = this.getDeathLootPosition();
					this.world.spawnEntityInWorld(new dp(this.world, n.x, n.y, n.z, t));
				}
			}
		}
		getDeathLootPosition() {
			return this.pos;
		}
		fall(e, t) {
			if ((super.fall(e, t), !this.world.isFallDamageEnabled())) return;
			let n = this.getActivePotionEffect(gp.jump),
				r = n == null ? 0 : n.getAmplifier() + 1;
			sf(this.getArmorStacks()) && (r += 5);
			let i = Math.ceil((e - 3 - r) * t);
			if (i <= 0) return;
			let a = this.attackEntityFrom(hg.FALL, i);
			if (this.world.isServer) {
				if (!a) return;
				this.world.playSoundAtEntity(this, this.cLnJUQuaYhugOqtLWe(i), 1, 1);
			}
			let o = Math.floor(this.pos.x),
				s = Math.floor(this.pos.y - 0.2),
				c = Math.floor(this.pos.z),
				l = this.world.getBlockState(new I(o, s, c)).getBlock();
			l.sound &&
				this.world.playSoundAtEntity(this, l.sound.getStepSound(), 0.5, 0.75);
		}
		cLnJUQuaYhugOqtLWe(e) {
			return e > 4
				? `game.player.hurt.fall.big`
				: `game.player.hurt.fall.small`;
		}
		getSoundInfo() {
			return {};
		}
		NyOWxQcDWsdY() {
			return this.getSoundInfo().hurt ?? `game.neutral.hurt`;
		}
		dgsuvTuwZwEkR() {
			return this.getSoundInfo().death ?? `game.neutral.die`;
		}
		lrKjZckvkIfDr() {}
		dropFewItems(e, t) {}
		OrSbvJfbRHC() {
			return !this.isChild();
		}
		canBeCollidedWith() {
			return !this.dead;
		}
		getInventory() {
			return null;
		}
		tickEquipmentAbility() {}
		getEquippedChestStack() {
			return null;
		}
		getArmorStacks() {
			return [null, null, null, null];
		}
		isHoldingParachute() {
			return !1;
		}
		SETKfkqiqcpYTu() {
			return this.getSoundInfo().soundVolume ?? 1;
		}
		kill() {
			this.attackEntityFrom(hg.OUT_OF_WORLD, 4);
		}
		writeEntityToNBT(e) {
			(e.HealF = M.int(this.getHealth())),
				(e.Health = M.int(Math.ceil(this.getHealth()))),
				(e.HurtTime = Uf(this.hurtTime)),
				(e.HurtByTimestamp = M.int(this.revengeTimer)),
				(e.DeathTime = Uf(this.deathTime)),
				(e.AbsorptionAmount = M.float(this.EBOQScuEAWIAxXupKCH()));
			for (let e of this.getInventory())
				e != null &&
					this.attributeMap.dwmLGtpXwqpqrAEdxSRTTpqv(e.getAttributeModifiers());
			e.Attributes = Af.gJHjXHpgMDlxfuUnsljUDvgiiM(this.getAttributeMap());
			for (let e of this.getInventory())
				e != null &&
					this.attributeMap.YyrhttJppWBfMDNkKeSVaLA(e.getAttributeModifiers());
			if (this.activePotionsMap.size > 0) {
				let t = [];
				for (let e of this.activePotionsMap.values())
					t.push(e.writeCustomPotionEffectToNBT({}));
				e.ActiveEffects = M.list(M.comp(t));
			}
		}
		readEntityFromNBT(e) {
			if (
				(this.WmYikUGQXxgYdDaDqNU(e.AbsorptionAmount),
				e.Attributes &&
					this.world != null &&
					!this.world.isClient &&
					Af.FjNAYfNrUKdWL(this.getAttributeMap(), e.Attributes),
				e.ActiveEffects)
			) {
				let t = e.ActiveEffects;
				for (let e = 0; e < t.length; ++e) {
					let n = Jd.readCustomPotionEffectFromNBT(t[e]);
					n != null && this.activePotionsMap.set(n.getPotionID(), n);
				}
			}
			if (e.HealF) this.setHealth(e.HealF);
			else {
				let t = e.Health;
				this.setHealth(t);
			}
			(this.hurtTime = e.HurtTime),
				(this.deathTime = e.DeathTime),
				(this.revengeTimer = e.HurtByTimestamp);
		}
		handleStatusUpdate(e) {
			e == 2
				? ((this.limbSwingAmount = 1.5),
					(this.hurtResistantTime = this.maxHurtResistantTime),
					(this.hurtTime = this.maxHurtTime = 10),
					(this.attackedAtYaw = 0),
					this.NyOWxQcDWsdY() != null &&
						this.playSound(
							this.NyOWxQcDWsdY(),
							this.SETKfkqiqcpYTu(),
							(Math.random() - Math.random()) * 0.2 + 1,
						),
					this.attackEntityFrom(hg.GENERIC, 0))
				: e == 3
					? (this.dgsuvTuwZwEkR() != null &&
							this.playSound(
								this.dgsuvTuwZwEkR(),
								this.SETKfkqiqcpYTu(),
								(Math.random() - Math.random()) * 0.2 + 1,
							),
						this.setHealth(0),
						this.onDeath(hg.GENERIC))
					: super.handleStatusUpdate(e);
		}
		irJMKovMoqHtuXAWRYi() {
			let e = this.activePotionsMap.keys();
			for (let t of e) {
				let e = this.activePotionsMap.get(t);
				e.onUpdate(this)
					? e.getDuration() % 600 == 0 && this.nHdpGiUElUmPmnocfZwMJ(e, !1)
					: this.world.isClient ||
						(this.activePotionsMap.delete(t), this.AoMTYrdHHaeRGGxGPKRMIs(e));
			}
			this.potionsNeedUpdate &&=
				(this.world.isClient || this.cTmytuNohWBvjHFlHimn(), !1);
			let t = this.dataWatcher.CXqFdFNotEIPfyPBElBTl(7),
				n = this.dataWatcher.getWatchableObjectByte(8) > 0;
			if (t > 0 && this.world.isClient) {
				let e = !1;
				if (
					((e = this.isInvisible() ? H(15) == 0 : Math.random() > 0.5),
					n && e == e && H(5),
					e && t > 0)
				) {
					let e = ((t >> 16) & 255) / 255,
						r = ((t >> 8) & 255) / 255,
						i = ((t >> 0) & 255) / 255;
					this.world.spawnParticle(
						n ? L.SPELL_MOB_AMBIENT : L.SPELL_MOB,
						this.pos.x + (Math.random() - 0.5) * this.width,
						this.pos.y + Math.random() * this.height,
						this.pos.z + (Math.random() - 0.5) * this.width,
						e,
						r,
						i,
					);
				}
			}
		}
		cTmytuNohWBvjHFlHimn() {
			if (this.activePotionsMap.size == 0)
				this.UYowdCeBOhdBFmqUHPsRfznTU(), this.HKmOyyWeOXwk(!1);
			else {
				let e = hp.calcPotionLiquidColor(
					Array.from(this.activePotionsMap.values()),
				);
				this.dataWatcher.updateObject(
					8,
					+!!hp.getAreAmbient(Array.from(this.activePotionsMap.values())),
				),
					this.dataWatcher.updateObject(7, e),
					this.HKmOyyWeOXwk(this.isPotionActive(gp.invisibility.id));
			}
		}
		UYowdCeBOhdBFmqUHPsRfznTU() {
			this.dataWatcher.updateObject(8, 0), this.dataWatcher.updateObject(7, 0);
		}
		gIvMHfVXZrsImXysCF() {
			for (let e of this.activePotionsMap.keys()) {
				let t = this.activePotionsMap.get(e);
				this.world.isClient ||
					(this.activePotionsMap.delete(e), this.AoMTYrdHHaeRGGxGPKRMIs(t));
			}
		}
		qoyRaSNlkiZDBsyUjQgMJr() {
			return Array.from(this.activePotionsMap.values());
		}
		isPotionActive(e) {
			return e instanceof qd && (e = e.id), this.activePotionsMap.has(e);
		}
		getActivePotionEffect(e) {
			return this.activePotionsMap.get(e.id);
		}
		addPotionEffect(e) {
			this.IqWvgcmCFgEkbXEsib(e) &&
				(this.activePotionsMap.has(e.getPotionID())
					? (this.activePotionsMap.get(e.getPotionID()).combine(e),
						this.nHdpGiUElUmPmnocfZwMJ(
							this.activePotionsMap.get(e.getPotionID()),
							!0,
						))
					: (this.activePotionsMap.set(e.getPotionID(), e),
						this.eEwPtBhpxOdRNWkaP(e)));
		}
		IqWvgcmCFgEkbXEsib(e) {
			if (this.mpzLPrBKlLfCiqhttKNL() == up.UNDEAD) {
				let t = e.getPotionID();
				if (t == gp.regeneration.id || t == gp.poison.id) return !1;
			}
			return !0;
		}
		eVHfHpjQBqnwbc() {
			return this.mpzLPrBKlLfCiqhttKNL() == up.UNDEAD;
		}
		avuCDzkhQjOjkDsVnjVdBrfu(e) {
			this.activePotionsMap.delete(e);
		}
		LDlhzJFrNUdAXXQuDF(e) {
			let t = this.activePotionsMap.get(e);
			t != null &&
				(this.activePotionsMap.delete(e), this.AoMTYrdHHaeRGGxGPKRMIs(t));
		}
		eEwPtBhpxOdRNWkaP(e) {
			(this.potionsNeedUpdate = !0),
				this.world.isClient ||
					(qd.potionTypes[e.getPotionID()].applyAttributesModifiersToEntity(
						this,
						this.getAttributeMap(),
						e.getAmplifier(),
					),
					this.broadcastPotionEffect(e));
		}
		nHdpGiUElUmPmnocfZwMJ(e, t) {
			(this.potionsNeedUpdate = !0),
				this.world.isClient ||
					(t &&
						(qd.potionTypes[
							e.getPotionID()
						].removeAttributesModifiersFromEntity(
							this,
							this.getAttributeMap(),
							e.getAmplifier(),
						),
						qd.potionTypes[e.getPotionID()].applyAttributesModifiersToEntity(
							this,
							this.getAttributeMap(),
							e.getAmplifier(),
						)),
					this.broadcastPotionEffect(e));
		}
		AoMTYrdHHaeRGGxGPKRMIs(e) {
			(this.potionsNeedUpdate = !0),
				this.world.isClient ||
					(qd.potionTypes[e.getPotionID()].removeAttributesModifiersFromEntity(
						this,
						this.getAttributeMap(),
						e.getAmplifier(),
					),
					this.world
						.getEntityTracker?.()
						?.sendToAllTrackingEntity(
							this,
							new Vf({ id: this.id, effectId: e.getPotionID() }),
						));
		}
		broadcastPotionEffect(e) {
			this.world
				.getEntityTracker?.()
				?.sendToAllTrackingEntity(
					this,
					new Bf({
						id: this.id,
						effectId: e.getPotionID(),
						amplifier: e.getAmplifier() || 0,
						duration: e.getDuration(),
						hideParticles: e.getIsAmbient(),
						color: e.getColor(),
					}),
				);
		}
		heal(e) {
			this.getHealth() > 0 && this.setHealth(this.getHealth() + e);
		}
		EoeOPBgWbgLJgMjxrIGq() {
			return new E(this.pos.x, this.pos.y + this.getEyeHeight(), this.pos.z);
		}
		uFqqgruKrYuCLEX() {}
		EvSytblLFxFYW() {}
	},
	z = class e {
		constructor(e, t, n) {
			(this.soundName = e), (this.volume = t), (this.frequency = n);
		}
		getBreakSound() {
			return `dig.` + this.soundName;
		}
		getStepSound() {
			return `step.` + this.soundName;
		}
		getPlaceSound() {
			return this.getBreakSound();
		}
		static {
			this.stone = new e(`stone`, 1, 1);
		}
		static {
			this.wood = new e(`wood`, 1, 1);
		}
		static {
			this.gravel = new e(`gravel`, 1, 1);
		}
		static {
			this.grass = new e(`grass`, 0.7, 1);
		}
		static {
			this.piston = new e(`stone`, 1, 1);
		}
		static {
			this.metal = new e(`stone`, 1, 1.3);
		}
		static {
			this.cloth = new e(`cloth`, 1, 1);
		}
		static {
			this.sand = new e(`sand`, 1, 1);
		}
		static {
			this.snow = new e(`snow`, 1, 1);
		}
		static {
			this.glass = new (class extends e {
				getBreakSound() {
					return `dig.glass`;
				}
				getPlaceSound() {
					return `step.stone`;
				}
			})(`stone`, 1, 1);
		}
		static {
			this.ladder = new (class extends e {
				getBreakSound() {
					return `dig.wood`;
				}
			})(`ladder`, 1, 1);
		}
		static {
			this.anvil = new (class extends e {
				getBreakSound() {
					return `dig.stone`;
				}
				getPlaceSound() {
					return `random.anvil_land`;
				}
			})(`anvil`, 0.3, 1);
		}
		static {
			this.slime = new (class extends e {
				getBreakSound() {
					return `mob.slime.big`;
				}
				getPlaceSound() {
					return `mob.slime.big`;
				}
				getStepSound() {
					return `mob.slime.small`;
				}
			})(`slime`, 1, 1);
		}
		static {
			this.water = new (class extends e {
				getStepSound() {
					return `liquid.water`;
				}
				getPlaceSound() {
					return `liquid.water`;
				}
			})(`water`, 1, 1);
		}
		static {
			this.lava = new (class extends e {
				getStepSound() {
					return `liquid.lava`;
				}
				getPlaceSound() {
					return `liquid.lava`;
				}
			})(`lava`, 1, 1);
		}
	},
	yp = class e extends Nf {
		constructor(e, t) {
			let n = new Set([
				G.oak_planks,
				G.spruce_planks,
				G.birch_planks,
				G.jungle_planks,
				G.acacia_planks,
				G.dark_oak_planks,
				G.oak_log,
				G.spruce_log,
				G.birch_log,
				G.acacia_log,
				G.dark_oak_leaves,
				G.chest,
				G.pumpkin,
				G.jack_o_lantern,
				G.melon,
				G.ladder,
			]);
			super(e, 3, t, n),
				(this.blockConversions = {
					[G.oak_log.id]: G.stripped_oak_log.defaultState,
					[G.spruce_log.id]: G.stripped_spruce_log.defaultState,
					[G.birch_log.id]: G.stripped_birch_log.defaultState,
					[G.acacia_log.id]: G.stripped_acacia_log.defaultState,
					[G.jungle_log.id]: G.stripped_jungle_log.defaultState,
					[G.dark_oak_log.id]: G.stripped_dark_oak_log.defaultState,
					[G.oak_wood.id]: G.stripped_oak_wood.defaultState,
					[G.spruce_wood.id]: G.stripped_spruce_wood.defaultState,
					[G.birch_wood.id]: G.stripped_birch_wood.defaultState,
					[G.acacia_wood.id]: G.stripped_acacia_wood.defaultState,
					[G.jungle_wood.id]: G.stripped_jungle_wood.defaultState,
					[G.dark_oak_wood.id]: G.stripped_dark_oak_wood.defaultState,
				});
		}
		static {
			this.effectiveOnMaterials = [R.wood, R.plants, R.vine];
		}
		getStrVsBlock(t, n) {
			return e.effectiveOnMaterials.includes(n.material) ||
				(n.material === R.slab && n.sound === z.wood)
				? this.efficiencyFor(t)
				: super.getStrVsBlock(t, n);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			if (!t.canPlayerEdit(r, i, e)) return !1;
			let c = n.getBlockState(r),
				l = this.blockConversions[c.block.id];
			return l == null
				? !1
				: (n.isServer &&
						(c.block.name.indexOf(`log`) !== -1 &&
							(l = l.withState(`axis`, c.getProp(`axis`))),
						n.setBlockState(r, l),
						e.damageItem(1, t)),
					!0);
		}
	},
	bp = class e extends If {
		static {
			this.protectionName = [`sharpness`, `smite`, `bane_of_arthropods`];
		}
		static {
			this.baseEnchantability = [1, 5, 5];
		}
		static {
			this.levelEnchantability = [11, 8, 8];
		}
		static {
			this.thresholdEnchantability = [20, 20, 20];
		}
		constructor(e, t, n, r) {
			super(e, t, n, Pf.WEAPON), (this.damageType = r);
		}
		getMinEnchantability(t) {
			return (
				e.baseEnchantability[this.damageType] +
				(t - 1) * e.levelEnchantability[this.damageType]
			);
		}
		getMaxEnchantability(t) {
			return (
				this.getMinEnchantability(t) +
				e.thresholdEnchantability[this.damageType]
			);
		}
		getMaxLevel() {
			return 5;
		}
		calcDamageByCreature(e, t) {
			return this.damageType == 0
				? e * 1.25
				: (this.damageType == 1 && t == up.UNDEAD) ||
						(this.damageType == 2 && t == up.ARTHROPOD)
					? e * 2.5
					: 0;
		}
		getName() {
			return e.protectionName[this.damageType];
		}
		canApplyTogether(t) {
			return !(t instanceof e);
		}
		canApply(e) {
			return e.getItem() instanceof yp ? !0 : super.canApply(e);
		}
		onEntityDamaged(e, t, n) {
			t instanceof vp &&
				this.damageType == 2 &&
				t.mpzLPrBKlLfCiqhttKNL() == up.ARTHROPOD &&
				20 + H(10 * n);
		}
	},
	Ose = class extends If {
		constructor(e, t, n) {
			super(e, `efficiency`, n, Pf.DIGGER, {
				minBase: 1,
				perLevel: 10,
				range: 50,
				maxLevel: 5,
				maxRelativeToBase: !0,
			});
		}
		canApply(e) {
			return e.getItem() == W.shears ? !0 : super.canApply(e);
		}
	},
	xp = class extends If {
		constructor(e, t, n) {
			super(e, `unbreaking`, n, Pf.BREAKABLE, {
				minBase: 5,
				perLevel: 8,
				range: 50,
				maxLevel: 3,
				maxRelativeToBase: !0,
			});
		}
		canApply(e) {
			return e.isItemStackDamageable() ? !0 : super.canApply(e);
		}
		static negateDamage(e, t) {
			return e.getItem() instanceof Cf && Math.random() < 0.6
				? !1
				: H(t + 1) > 0;
		}
	},
	kse = class extends If {
		constructor(e, t, n) {
			super(e, `fire_aspect`, n, Pf.WEAPON, {
				minBase: 10,
				perLevel: 20,
				range: 50,
				maxLevel: 2,
				maxRelativeToBase: !0,
			});
		}
	},
	Ase = class extends If {
		constructor(e, t, n) {
			super(e, t, n, Pf.FISHING_ROD, {
				minBase: 15,
				perLevel: 9,
				range: 50,
				maxLevel: 3,
				maxRelativeToBase: !0,
			});
		}
	},
	jse = class extends If {
		constructor(e, t, n) {
			super(e, `knockback`, n, Pf.WEAPON, {
				minBase: 5,
				perLevel: 20,
				range: 50,
				maxLevel: 2,
				maxRelativeToBase: !0,
			});
		}
	},
	Sp = class extends If {
		constructor(e, t, n, r) {
			super(e, t, n, r, {
				minBase: 15,
				perLevel: 9,
				range: 50,
				maxLevel: 3,
				maxRelativeToBase: !0,
			}),
				r == Pf.DIGGER
					? this.setName(`fortune`)
					: r == Pf.FISHING_ROD
						? this.setName(`luck_of_the_sea`)
						: this.setName(`looting`);
		}
		canApplyTogether(e) {
			return super.canApplyTogether(e) && e.effectId != Tp.silkTouch.effectId;
		}
	},
	Cp = class extends If {
		constructor(e, t, n, r) {
			super(e, t, n, Pf.MACE, r);
		}
	},
	Mse = class extends If {
		constructor(e, t, n, r) {
			super(e, t, n, Pf.SPEAR, r);
		}
		canApplyTogether(e) {
			return super.canApplyTogether(e) && e.getName() !== `mending`;
		}
	},
	Nse = class extends If {
		constructor(e, t, n) {
			super(e, t, n, Pf.BREAKABLE, {
				minBase: 25,
				perLevel: 25,
				range: 50,
				maxLevel: 1,
			});
		}
		isTreasure() {
			return !0;
		}
		canApplyTogether(e) {
			return super.canApplyTogether(e) && e.effectId != Tp.infinity.effectId;
		}
	},
	Pse = class extends If {
		constructor(e, t, n) {
			super(e, t, n, Pf.ARMOR_HEAD, {
				minBase: 10,
				perLevel: 10,
				range: 30,
				maxLevel: 3,
			});
		}
	},
	wp = class e extends If {
		static {
			this.protectionName = [`all`, `fire`, `fall`, `explosion`, `projectile`];
		}
		static {
			this.baseEnchantability = [1, 10, 5, 5, 3];
		}
		static {
			this.levelEnchantability = [11, 8, 6, 8, 6];
		}
		static {
			this.thresholdEnchantability = [20, 12, 10, 12, 15];
		}
		constructor(e, t, n, r) {
			super(e, t, n, Pf.ARMOR),
				(this.protectionType = r),
				r == 2 && (this.type = Pf.ARMOR_FEET);
		}
		getMinEnchantability(t) {
			return (
				e.baseEnchantability[this.protectionType] +
				(t - 1) * e.levelEnchantability[this.protectionType]
			);
		}
		getMaxEnchantability(t) {
			return (
				this.getMinEnchantability(t) +
				e.thresholdEnchantability[this.protectionType]
			);
		}
		getMaxLevel() {
			return 4;
		}
		calcModifierDamage(e, t) {
			if (t.canHarmInCreative()) return 0;
			{
				let n = (6 + e * e) / 3;
				return this.protectionType == 0
					? Math.floor(n * 0.75)
					: this.protectionType == 1 && t.isFireDamage()
						? Math.floor(n * 1.25)
						: this.protectionType == 2 && t == hg.FALL
							? Math.floor(n * 2.5)
							: (this.protectionType == 3 && t.isExplosion()) ||
									(this.protectionType == 4 && t.isProjectile())
								? Math.floor(n * 1.5)
								: 0;
			}
		}
		canApplyTogether(t) {
			if (t instanceof e) {
				let e = t;
				return e.protectionType == this.protectionType
					? !1
					: this.protectionType == 2 || e.protectionType == 2;
			} else return super.canApplyTogether(t);
		}
		static getFireTimeForEntity(e, t) {
			let n = Ep.getMaxEnchantmentLevel(
				Tp.fireProtection.effectId,
				e.getInventory(),
			);
			return n > 0 && (t -= Math.floor(t * n * 0.15)), t;
		}
		static func_92092_a(e, t) {
			let n = Ep.getMaxEnchantmentLevel(
				Tp.blastProtection.effectId,
				e.getInventory(),
			);
			return n > 0 && (t -= Math.floor(n * 0.15 * t)), t;
		}
	},
	Fse = class extends If {
		constructor(e, t, n) {
			super(e, t, n, Pf.ARMOR_FEET, {
				minBase: 10,
				perLevel: 10,
				range: 15,
				maxLevel: 3,
			});
		}
		isTreasure() {
			return !0;
		}
	},
	Ise = class extends If {
		constructor(e, t, n) {
			super(e, t, n, Pf.ARMOR_LEGS, {
				minBase: 25,
				perLevel: 25,
				range: 50,
				maxLevel: 3,
			});
		}
		isTreasure() {
			return !0;
		}
	},
	Lse = class e extends If {
		constructor(e, t, n) {
			super(e, `thorns`, n, Pf.ARMOR_TORSO, {
				minBase: 10,
				perLevel: 20,
				range: 50,
				maxLevel: 3,
				maxRelativeToBase: !0,
			});
		}
		canApply(e) {
			return e.getItem() instanceof Cf ? !0 : super.canApply(e);
		}
		onUserHurt(t, n, r) {
			let i = Ep.getEnchantedItem(Tp.thorns, t);
			e.func_92094_a(r)
				? (n != null &&
						(n.attackEntityFrom(hg.causeThornsDamage(t), e.func_92095_b(r)),
						n.playSound(`damage.thorns`, 0.5, 1)),
					i?.damageItem(3, t))
				: i?.damageItem(1, t);
		}
		static func_92094_a(e) {
			return e <= 0 ? !1 : Math.random() < 0.15 * e;
		}
		static func_92095_b(e) {
			return e > 10 ? e - 10 : 1 + H(4);
		}
	},
	Rse = class extends If {
		constructor(e, t, n) {
			super(e, `silk_touch`, n, Pf.DIGGER, {
				minBase: 15,
				perLevel: 0,
				range: 50,
				maxLevel: 1,
				maxRelativeToBase: !0,
			});
		}
		canApplyTogether(e) {
			return super.canApplyTogether(e) && e.effectId != Tp.fortune.effectId;
		}
		canApply(e) {
			return e.getItem() == W.shears ? !0 : super.canApply(e);
		}
	},
	zse = class extends If {
		constructor(e, t, n) {
			super(e, t, n, Pf.ARMOR_FEET, {
				minBase: 10,
				perLevel: 10,
				range: 15,
				maxLevel: 3,
			});
		}
	},
	Bse = class extends If {
		constructor(e, t, n) {
			super(e, t, n, Pf.ARMOR_HEAD, {
				minBase: 1,
				perLevel: 0,
				range: 40,
				maxLevel: 1,
			});
		}
	},
	Tp = class {
		static {
			this.protection = new wp(0, `protection`, 10, 0);
		}
		static {
			this.fireProtection = new wp(1, `fire_protection`, 5, 1);
		}
		static {
			this.featherFalling = new wp(2, `feather_falling`, 5, 2);
		}
		static {
			this.blastProtection = new wp(3, `blast_protection`, 2, 3);
		}
		static {
			this.projectileProtection = new wp(4, `projectile_protection`, 5, 4);
		}
		static {
			this.respiration = new Pse(5, `respiration`, 2);
		}
		static {
			this.aquaAffinity = new Bse(6, `aqua_affinity`, 2);
		}
		static {
			this.thorns = new Lse(7, `thorns`, 1);
		}
		static {
			this.depthStrider = new zse(8, `depth_strider`, 2);
		}
		static {
			this.soulSpeed = new Fse(11, `soul_speed`, 1);
		}
		static {
			this.swiftSneak = new Ise(12, `swift_sneak`, 1);
		}
		static {
			this.sharpness = new bp(16, `sharpness`, 10, 0);
		}
		static {
			this.smite = new bp(17, `smite`, 5, 1);
		}
		static {
			this.baneOfArthropods = new bp(18, `bane_of_arthropods`, 5, 2);
		}
		static {
			this.knockback = new jse(19, `knockback`, 5);
		}
		static {
			this.fireAspect = new kse(20, `fire_aspect`, 2);
		}
		static {
			this.looting = new Sp(21, `looting`, 2, Pf.WEAPON);
		}
		static {
			this.efficiency = new Ose(32, `efficiency`, 10);
		}
		static {
			this.silkTouch = new Rse(33, `silk_touch`, 1);
		}
		static {
			this.unbreaking = new xp(34, `unbreaking`, 5);
		}
		static {
			this.fortune = new Sp(35, `fortune`, 2, Pf.DIGGER);
		}
		static {
			this.power = new nse(48, `power`, 10);
		}
		static {
			this.punch = new ase(49, `punch`, 2);
		}
		static {
			this.flame = new rse(50, `flame`, 2);
		}
		static {
			this.infinity = new ise(51, `infinity`, 1);
		}
		static {
			this.luckOfTheSea = new Sp(61, `luck_of_the_sea`, 2, Pf.FISHING_ROD);
		}
		static {
			this.lure = new Ase(62, `lure`, 2);
		}
		static {
			this.mending = new Nse(70, `mending`, 2);
		}
		static {
			this.density = new Cp(71, `density`, 5, {
				minBase: 5,
				perLevel: 8,
				range: 20,
				maxLevel: 5,
			});
		}
		static {
			this.breach = new Cp(72, `breach`, 2, {
				minBase: 15,
				perLevel: 9,
				range: 20,
				maxLevel: 4,
			});
		}
		static {
			this.windBurst = new Cp(73, `wind_burst`, 2, {
				minBase: 15,
				perLevel: 9,
				range: 20,
				maxLevel: 3,
			});
		}
		static {
			this.lunge = new Mse(74, `lunge`, 2, {
				minBase: 15,
				perLevel: 9,
				range: 20,
				maxLevel: 3,
			});
		}
		static init() {}
	};
If.init();
var Vse = class {
		constructor() {}
		calculateModifier(e, t) {
			e.onEntityDamaged(this.user, this.target, t);
		}
	},
	Hse = class {
		constructor() {}
		calculateModifier(e, t) {
			e.onUserHurt(this.user, this.attacker, t);
		}
	},
	Use = class {
		constructor() {}
		calculateModifier(e, t) {
			this.damageModifier += e.calcModifierDamage(t, this.source);
		}
	},
	Wse = class {
		constructor() {}
		calculateModifier(e, t) {
			this.livingModifier += e.calcDamageByCreature(t, this.entityLiving);
		}
	},
	Ep = class e {
		static {
			this.enchantmentModifierDamage = new Use();
		}
		static {
			this.enchantmentModifierLiving = new Wse();
		}
		static {
			this.ENCHANTMENT_ITERATOR_HURT = new Hse();
		}
		static {
			this.ENCHANTMENT_ITERATOR_DAMAGE = new Vse();
		}
		static getEnchantmentLevel(e, t) {
			if (t == null) return 0;
			{
				let n = t.getEnchantmentTagList();
				if (n == null) return 0;
				for (let t = 0; t < n.length; ++t) {
					let r = n[t].id,
						i = n[t].lvl;
					if (r == e) return i;
				}
				return 0;
			}
		}
		static getEnchantments(e) {
			let t = new Map(),
				n = e.getEnchantmentTagList();
			if (n != null)
				for (let e = 0; e < n.length; ++e) {
					let r = n[e].id,
						i = n[e].lvl;
					t.set(r, i);
				}
			return t;
		}
		static setEnchantments(e, t) {
			let n = [];
			for (let [t, r] of e)
				If.getEnchantmentById(t) != null && n.push({ id: t, lvl: r });
			n.length > 0
				? (t.data.ench = n)
				: t.hasTagCompound() && t.data.ench && delete t.data.ench;
		}
		static getMaxEnchantmentLevel(t, n) {
			if (n == null) return 0;
			{
				let r = 0;
				for (let i of n) {
					let n = e.getEnchantmentLevel(t, i);
					n > r && (r = n);
				}
				return r;
			}
		}
		static applyEnchantmentModifier(e, t) {
			if (t != null) {
				let n = t.getEnchantmentTagList();
				if (n != null)
					for (let t = 0; t < n.length; ++t) {
						let r = n[t].id,
							i = n[t].lvl,
							a = If.getEnchantmentById(r);
						a != null && e.calculateModifier(a, i);
					}
			}
		}
		static applyEnchantmentModifierArray(t, n) {
			for (let r of n) e.applyEnchantmentModifier(t, r);
		}
		static getEnchantmentModifierDamage(t, n) {
			return (
				(e.enchantmentModifierDamage.damageModifier = 0),
				(e.enchantmentModifierDamage.source = n),
				e.applyEnchantmentModifierArray(e.enchantmentModifierDamage, t),
				e.enchantmentModifierDamage.damageModifier > 25
					? (e.enchantmentModifierDamage.damageModifier = 25)
					: e.enchantmentModifierDamage.damageModifier < 0 &&
						(e.enchantmentModifierDamage.damageModifier = 0),
				((e.enchantmentModifierDamage.damageModifier + 1) >> 1) +
					H((e.enchantmentModifierDamage.damageModifier >> 1) + 1)
			);
		}
		static func_152377_a(t, n) {
			return (
				(e.enchantmentModifierLiving.livingModifier = 0),
				(e.enchantmentModifierLiving.entityLiving = n),
				e.applyEnchantmentModifier(e.enchantmentModifierLiving, t),
				e.enchantmentModifierLiving.livingModifier
			);
		}
		static applyThornEnchantments(t, n) {
			(e.ENCHANTMENT_ITERATOR_HURT.attacker = n),
				(e.ENCHANTMENT_ITERATOR_HURT.user = t),
				t != null &&
					e.applyEnchantmentModifierArray(
						e.ENCHANTMENT_ITERATOR_HURT,
						t.getInventory(),
					),
				n instanceof pg &&
					e.applyEnchantmentModifier(
						e.ENCHANTMENT_ITERATOR_HURT,
						t.getHeldItem(),
					),
				(e.ENCHANTMENT_ITERATOR_HURT.attacker = null),
				(e.ENCHANTMENT_ITERATOR_HURT.user = null);
		}
		static applyArthropodEnchantments(t, n) {
			(e.ENCHANTMENT_ITERATOR_DAMAGE.user = t),
				(e.ENCHANTMENT_ITERATOR_DAMAGE.target = n),
				t != null &&
					e.applyEnchantmentModifierArray(
						e.ENCHANTMENT_ITERATOR_DAMAGE,
						t.getInventory(),
					),
				t instanceof pg &&
					e.applyEnchantmentModifier(
						e.ENCHANTMENT_ITERATOR_DAMAGE,
						t.getHeldItem(),
					),
				(e.ENCHANTMENT_ITERATOR_DAMAGE.user = null),
				(e.ENCHANTMENT_ITERATOR_DAMAGE.target = null);
		}
		static getKnockbackModifier(t) {
			return e.getEnchantmentLevel(Tp.knockback.effectId, t.getHeldItem());
		}
		static getFireAspectModifier(t) {
			return e.getEnchantmentLevel(Tp.fireAspect.effectId, t.getHeldItem());
		}
		static getDensityModifier(t) {
			return e.getEnchantmentLevel(Tp.density.effectId, t.getHeldItem());
		}
		static getBreachModifier(t) {
			return e.getEnchantmentLevel(Tp.breach.effectId, t.getHeldItem());
		}
		static getWindBurstModifier(t) {
			return e.getEnchantmentLevel(Tp.windBurst.effectId, t.getHeldItem());
		}
		static getLungeModifier(t) {
			return e.getEnchantmentLevel(Tp.lunge.effectId, t.getHeldItem());
		}
		static getRespiration(t) {
			return e.getMaxEnchantmentLevel(
				Tp.respiration.effectId,
				t.getInventory(),
			);
		}
		static getDepthStriderModifier(t) {
			return e.getMaxEnchantmentLevel(
				Tp.depthStrider.effectId,
				t.getInventory(),
			);
		}
		static getEfficiencyModifier(t) {
			return e.getEnchantmentLevel(Tp.efficiency.effectId, t.getHeldItem());
		}
		static getSilkTouchModifier(t) {
			return e.getEnchantmentLevel(Tp.silkTouch.effectId, t.getHeldItem()) > 0;
		}
		static getFortuneModifier(t) {
			return e.getEnchantmentLevel(Tp.fortune.effectId, t.getHeldItem());
		}
		static getLuckOfSeaModifier(t) {
			return e.getEnchantmentLevel(
				Tp.luckOfTheSea.effectId,
				e.fishingRodStack(t),
			);
		}
		static getLureModifier(t) {
			return e.getEnchantmentLevel(Tp.lure.effectId, e.fishingRodStack(t));
		}
		static fishingRodStack(e) {
			let t = e.getFishingRodHand?.();
			return t == null ? e.getHeldItem() : e.getHeldItem(t);
		}
		static getLootingModifier(t) {
			return e.getEnchantmentLevel(Tp.looting.effectId, t.getHeldItem());
		}
		static getAquaAffinityModifier(t) {
			return (
				e.getMaxEnchantmentLevel(Tp.aquaAffinity.effectId, t.getInventory()) > 0
			);
		}
		static getEnchantedItem(t, n) {
			for (let r of n.getInventory())
				if (r != null && e.getEnchantmentLevel(t.effectId, r) > 0) return r;
			return null;
		}
		static calcItemStackEnchantability(e, t, n) {
			if (n.getItem().getItemEnchantability() <= 0) return 0;
			{
				t > 15 && (t = 15);
				let n = H(8) + 1 + (t >> 1) + H(t + 1);
				return (0, N.toInteger)(
					e == 0
						? Math.max(n / 3, 1)
						: e == 1
							? (n * 2) / 3 + 1
							: Math.max(n, t * 2),
				);
			}
		}
		static addRandomEnchantment(t, n) {
			return e.buildEnchantmentList(t, n), t.getItem(), W.book, t;
		}
		static buildEnchantmentList(t, n) {
			let r = t.getItem().getItemEnchantability();
			if (r <= 0) return null;
			{
				(r /= 2), (r = 1 + H((r >> 1) + 1) + H((r >> 1) + 1));
				let i = (0, N.toInteger)(
					(r + n) * (1 + (Math.random() + Math.random() - 1) * 0.15) + 0.5,
				);
				i < 1 && (i = 1);
				let a = [],
					o = e.mapEnchantmentData(i, t);
				if (o != null && o.size) {
					let e = xf.getRandomItemNoWeight(Array.from(o.values()));
					if (e != null) {
						(a = []), a.push(e);
						for (let e = i; H(50) <= e; e >>= 1) {
							for (let e of o.keys()) {
								let t = !0;
								for (let n of a) {
									let r = If.getEnchantmentById(e);
									if (r && !n.enchantmentobj.canApplyTogether(r)) {
										t = !1;
										break;
									}
								}
								t || o.delete(e);
							}
							if (o.size) {
								let e = xf.getRandomItemNoWeight(Array.from(o.values()));
								a.push(e);
							}
						}
					}
				}
				return a;
			}
		}
		static mapEnchantmentData(e, t) {
			let n = t.getItem(),
				r = null,
				i = t.getItem() == W.book;
			for (let t of If.enchantmentsBookList)
				if (t != null && !t.isTreasure() && (Ff(t.type, n) || i))
					for (let n = t.getMinLevel(); n <= t.getMaxLevel(); ++n)
						e >= t.getMinEnchantability(n) &&
							e <= t.getMaxEnchantability(n) &&
							((r ??= new Map()), r.set(t.effectId, new tse(t, n)));
			return r;
		}
	},
	Dp = new Set([`crimson_boat`, `warped_boat`]);
function Op(e) {
	let t = e?.item?.name;
	return (
		typeof t == `string` && (t === `shulker_box` || t.endsWith(`_shulker_box`))
	);
}
function Gse(e) {
	if (!Op(e)) return [];
	let t = e.data?.BlockEntityTag?.Items;
	if (!Array.isArray(t)) return [];
	let n = [];
	for (let e of t) {
		if (typeof e != `object` || !e) continue;
		let t = null;
		try {
			t = U.fromNBT(e);
		} catch {
			t = null;
		}
		t && t.item && t.stackSize > 0 && n.push(t);
	}
	return n;
}
var Kse = class extends tf {
		constructor(e, t) {
			super(e), (this.item = t), (this.cancelled = !1);
		}
	},
	B = (function (e) {
		return (
			(e[(e.UNDEFINED = 0)] = `UNDEFINED`),
			(e[(e.ITEM = 1)] = `ITEM`),
			(e[(e.PLAYER = 2)] = `PLAYER`),
			(e[(e.ARROW = 3)] = `ARROW`),
			(e[(e.SNOWBALL = 4)] = `SNOWBALL`),
			(e[(e.ENDER_PEARL = 5)] = `ENDER_PEARL`),
			(e[(e.EGG = 6)] = `EGG`),
			(e[(e.POTION = 7)] = `POTION`),
			(e[(e.ITEM_FRAME = 8)] = `ITEM_FRAME`),
			(e[(e.FALLING_BLOCK = 9)] = `FALLING_BLOCK`),
			(e[(e.TNT = 10)] = `TNT`),
			(e[(e.FIREBALL = 11)] = `FIREBALL`),
			(e[(e.PIG = 12)] = `PIG`),
			(e[(e.COW = 13)] = `COW`),
			(e[(e.CHICKEN = 14)] = `CHICKEN`),
			(e[(e.SHEEP = 15)] = `SHEEP`),
			(e[(e.ZOMBIE = 16)] = `ZOMBIE`),
			(e[(e.ZOMBIE_COWMAN = 17)] = `ZOMBIE_COWMAN`),
			(e[(e.SKELETON = 18)] = `SKELETON`),
			(e[(e.CREEPER = 19)] = `CREEPER`),
			(e[(e.SLIME = 20)] = `SLIME`),
			(e[(e.SPIDER = 21)] = `SPIDER`),
			(e[(e.BOAT = 22)] = `BOAT`),
			(e[(e.SNOWMAN = 23)] = `SNOWMAN`),
			(e[(e.GHOST = 24)] = `GHOST`),
			(e[(e.MINECART = 25)] = `MINECART`),
			(e[(e.EXP_BOTTLE = 26)] = `EXP_BOTTLE`),
			(e[(e.WOLF = 27)] = `WOLF`),
			(e[(e.FISH_HOOK = 28)] = `FISH_HOOK`),
			(e[(e.CAT = 29)] = `CAT`),
			(e[(e.FIREWORK_ROCKET = 30)] = `FIREWORK_ROCKET`),
			(e[(e.ARMOR_STAND = 31)] = `ARMOR_STAND`),
			(e[(e.VILLAGER = 32)] = `VILLAGER`),
			(e[(e.IRON_GOLEM = 33)] = `IRON_GOLEM`),
			(e[(e.MOD_PROJECTILE = 34)] = `MOD_PROJECTILE`),
			(e[(e.MOD_MOB = 35)] = `MOD_MOB`),
			(e[(e.SKYSTRIDER = 36)] = `SKYSTRIDER`),
			(e[(e.PUFFSHEEP = 37)] = `PUFFSHEEP`),
			(e[(e.WINGED_PIG = 38)] = `WINGED_PIG`),
			(e[(e.FLUFFHOP = 39)] = `FLUFFHOP`),
			(e[(e.GALE = 40)] = `GALE`),
			(e[(e.GLOOP = 41)] = `GLOOP`),
			(e[(e.THORNBLOOM = 42)] = `THORNBLOOM`),
			(e[(e.STONE_SENTINEL = 43)] = `STONE_SENTINEL`),
			(e[(e.STORM_MATRON = 44)] = `STORM_MATRON`),
			(e[(e.SUNWARDEN = 45)] = `SUNWARDEN`),
			(e[(e.SKY_LEVIATHAN = 46)] = `SKY_LEVIATHAN`),
			(e[(e.HORSE = 47)] = `HORSE`),
			e
		);
	})({}),
	qse = 1200 * 2,
	kp = class e extends lp {
		constructor(e, t, n) {
			super(e),
				(this.identifier = B.ITEM),
				(this.type = `item`),
				(this.age = 0),
				(this.delayBeforeCanPickup = 0),
				(this.health = 5),
				(this.newPos = new E()),
				(this.newPosRotationIncrements = 0),
				(this.interpWarm = !1),
				t && this.PuAVJfFjzBxEwzTzNA(t),
				this.setSize(0.25, 0.25),
				(this.motion.x = Math.random() * 0.2 - 0.1),
				(this.motion.y = 0.2),
				(this.motion.z = Math.random() * 0.2 - 0.1),
				n && this.setPosition(n);
		}
		entityInit() {
			this.dataWatcher.yWwIejCOfJfheCvEFwY(10, 5);
		}
		PuAVJfFjzBxEwzTzNA(e) {
			this.dataWatcher.updateObject(10, e),
				this.dataWatcher.pDqlfvviAAsfbtjz(10);
		}
		canTriggerWalking() {
			return !1;
		}
		PPLPcGQmyaoNDr(e) {
			this.delayBeforeCanPickup = e;
		}
		lmfBtSmyCgiloChiqGicA() {
			this.delayBeforeCanPickup = 10;
		}
		setPositionAndRotation2(t, n, r, i, a, o) {
			if (!this.world.isClient) {
				super.setPositionAndRotation2(t, n, r, i, a, o);
				return;
			}
			this.newPos.set(t, n, r),
				(this.newPosRotationIncrements = this.interpWarm
					? e.ITEM_INTERP_TICKS
					: 1),
				(this.interpWarm = !0);
		}
		static {
			this.ITEM_INTERP_TICKS = 2;
		}
		onCollideWithPlayer(e) {
			if (
				this.world.isClient ||
				this.world.frozen ||
				this.delayBeforeCanPickup > 0
			)
				return;
			let t = this.getEntityItem(),
				n = new Kse(e, this);
			this.world.handleEvent(n),
				!n.cancelled &&
					e.inventory.addItemStackToInventory(t) &&
					(e.LBXOjBgYwCru(this, t.stackSize),
					this.world.playSoundAtEntity(
						e,
						`random.pop`,
						0.2,
						((Math.random() - Math.random()) * 0.7 + 1) * 2,
					),
					t.stackSize <= 0 && this.setDead());
		}
		static {
			this.RESTING_PHYSICS_INTERVAL = 4;
		}
		update() {
			if (
				(super.update(),
				this.delayBeforeCanPickup > 0 && this.delayBeforeCanPickup--,
				this.world.isClient)
			) {
				if (this.newPosRotationIncrements > 0) {
					this.prevPos.set(this.pos.x, this.pos.y, this.pos.z);
					let e =
							this.pos.x +
							(this.newPos.x - this.pos.x) / this.newPosRotationIncrements,
						t =
							this.pos.y +
							(this.newPos.y - this.pos.y) / this.newPosRotationIncrements,
						n =
							this.pos.z +
							(this.newPos.z - this.pos.z) / this.newPosRotationIncrements;
					--this.newPosRotationIncrements, this.setPosition(e, t, n);
				}
				this.age != -32768 && ++this.age;
				return;
			}
			if (
				this.onGround &&
				this.motion.lengthSq() < 1e-5 &&
				(this.ticksExisted + this.id) % e.RESTING_PHYSICS_INTERVAL !== 0
			)
				this.prevPos.set(this.pos.x, this.pos.y, this.pos.z),
					this.ticksExisted % 25 == 0 &&
						!this.world.isClient &&
						this.kGJcLzsnlqPTmbbwVTLvGJnFp();
			else {
				this.prevPos.set(this.pos.x, this.pos.y, this.pos.z),
					(this.motion.y -= 0.04),
					(this.noPhysics = this.umrxAHidgpMavNu(
						this.pos.x,
						(this.getEntityBoundingBox().min.y +
							this.getEntityBoundingBox().max.y) /
							2,
						this.pos.z,
					)),
					this.moveEntity(this.motion.x, this.motion.y, this.motion.z);
				let e =
					this.prevPos.x != this.pos.x ||
					this.prevPos.y != this.pos.y ||
					this.prevPos.z != this.pos.z;
				e && this.world.isServer && (this.isAirborne = !0),
					(e || this.ticksExisted % 25 == 0) &&
						(this.world
							.getBlockState(I.fromVector(this.pos))
							.getBlock()
							.getMaterial(),
						R.lava,
						this.world.isClient || this.kGJcLzsnlqPTmbbwVTLvGJnFp());
				let t = 0.98;
				this.onGround &&
					(t =
						this.world
							.getBlockState(
								new I(
									Math.floor(this.pos.x),
									Math.floor(this.getEntityBoundingBox().min.y) - 1,
									Math.floor(this.pos.z),
								),
							)
							.getBlock().slipperiness * 0.98),
					(this.motion.x *= t),
					(this.motion.y *= 0.98),
					(this.motion.z *= t),
					this.onGround && (this.motion.y *= -0.5),
					this.ilzCjbqjQmjdMtvBZSl();
			}
			this.age != -32768 && ++this.age,
				this.world.isServer && this.age > qse && this.setDead();
		}
		ZGAhGijlPzG() {
			return this.world.getBlock(I.fromVector(this.pos)).blocksMovement();
		}
		kGJcLzsnlqPTmbbwVTLvGJnFp() {
			for (let t of this.world.getEntitiesWithinAABB(
				null,
				this.getEntityBoundingBox().clone().expandByScalar(0.5),
			))
				t instanceof e && this.bBrzRcYfnvMP(t);
		}
		bBrzRcYfnvMP(e) {
			if (e == this) return !1;
			if (e.isEntityAlive() && this.isEntityAlive()) {
				let t = this.getEntityItem(),
					n = e.getEntityItem();
				return this.delayBeforeCanPickup != 32767 &&
					e.delayBeforeCanPickup != 32767 &&
					this.age != -32768 &&
					e.age != -32768 &&
					n.getItem() == t.getItem() &&
					n.hasTagCompound() === t.hasTagCompound()
					? (n.hasTagCompound() &&
							!N.default.isEqual(n.getTagCompound(), t.getTagCompound())) ||
						n.getItem() == null ||
						(n.getItem().getHasSubtypes() && n.getMetadata() != t.getMetadata())
						? !1
						: n.stackSize < t.stackSize
							? e.bBrzRcYfnvMP(this)
							: n.stackSize + t.stackSize > n.getMaxStackSize()
								? !1
								: ((n.stackSize += t.stackSize),
									(e.delayBeforeCanPickup = Math.max(
										e.delayBeforeCanPickup,
										this.delayBeforeCanPickup,
									)),
									(e.age = Math.min(e.age, this.age)),
									e.PuAVJfFjzBxEwzTzNA(n),
									this.setDead(),
									!0)
					: !1;
			} else return !1;
		}
		toJSON() {
			return { ...super.toJSON(), type: `$item`, item: this.getEntityItem() };
		}
		MgwiVKIWEQjXyULDOzrnKTHoEhj() {
			this.age = 4800;
		}
		ilzCjbqjQmjdMtvBZSl() {
			return (
				this.world.handleMaterialAcceleration(
					this.getEntityBoundingBox(),
					R.water,
					this,
				)
					? (this.inWater || this.LIQGkENGdzw(), (this.inWater = !0))
					: (this.inWater = !1),
				this.inWater
			);
		}
		getEntityItem() {
			return this.getDataWatcher().iUdPKCnnSHKEfPeireQewBTgucn(10) ?? new U();
		}
		writeEntityToNBT(e) {
			if (
				((e.Health = M.short(Math.round(this.health))),
				(e.Age = M.short(this.age)),
				(e.PickupDelay = M.short(this.delayBeforeCanPickup)),
				this.getEntityItem() !== null)
			) {
				let t = {};
				this.getEntityItem().writeToNBT(t), (e.Item = M.comp(t));
			}
		}
		readEntityFromNBT(e) {
			(this.health = e.Health & 255),
				(this.age = e.Age),
				e.PickupDelay && (this.delayBeforeCanPickup = e.PickupDelay);
			let t = e.Item;
			this.PuAVJfFjzBxEwzTzNA(U.readFromNBT(t)),
				this.getEntityItem() === null && this.setDead();
		}
		spillShulkerContents() {
			if (!this.world?.isServer) return;
			let t = Gse(this.getEntityItem());
			for (let n of t) {
				let t = new e(this.world, n, new E(this.pos.x, this.pos.y, this.pos.z));
				t.motion.set(
					(Math.random() - 0.5) * 0.2,
					0.2 + Math.random() * 0.1,
					(Math.random() - 0.5) * 0.2,
				),
					(t.delayBeforeCanPickup = 10),
					this.world.spawnEntityInWorld(t);
			}
		}
		attackEntityFrom(e, t) {
			return this.isEntityInvulnerable(e) ||
				(this.getEntityItem() != null &&
					this.getEntityItem().getItem() == W.hell_star &&
					e.isExplosion()) ||
				(e.isFireDamage() &&
					this.getEntityItem() != null &&
					Dp.has(this.getEntityItem().getItem().name))
				? !1
				: (this.setBeenAttacked(),
					(this.health = (0, N.toInteger)(this.health - t)),
					this.health <= 0 &&
						!this.dead &&
						(this.setDead(), this.spillShulkerContents()),
					!1);
		}
	},
	Ap = new Map();
for (let e of Tee) Ap.set(e.name, e);
function Jse(e) {
	Ap.set(e.name, e);
}
function jp(e) {
	Ap.delete(e);
}
function Yse(e) {
	let t = Ap.get(e);
	if (!t) throw Error(`Block data for ${e} does not exist in blocks.json`);
	if (t.id == null) throw Error(`Block id for ${e} not defined`);
	if (t.resistance == null)
		throw Error(`Block resistance for ${e} not defined`);
	if (t.states == null) throw Error(`Block states for ${e} not defined`);
	return (t.defaultStateId = t.defaultState - t.minStateId), t;
}
var Mp = {};
function Np(e) {
	for (let [t, n] of Object.entries(e))
		typeof n == `number` &&
			Number.isFinite(n) &&
			n >= 16 &&
			(Mp[t] = Math.round(n));
}
function Pp(e) {
	return Mp[e] ?? 16;
}
function Fp() {
	return { ...Mp };
}
function Xse(e) {
	(Mp = {}), Np(e);
}
var Zse = class e {
		constructor(e, t, n, r = 1) {
			if (
				((this.uvRotation = 0),
				(this.corners = []),
				(this.exists = !0),
				(this.vertices = []),
				!t.faces[e.name])
			) {
				this.exists = !1;
				return;
			}
			(this.facing = e), (this.forceFace = n);
			let i,
				a = 0,
				o = [0.5, 0.5, 0.5],
				s = t.from,
				c = t.to;
			if (t.rotation) {
				(i = P.byName(t.rotation.axis)),
					(a = (t.rotation.angle * Math.PI) / 180);
				let e = t.rotation.origin;
				if (((o = [e[0] / 16, e[1] / 16, e[2] / 16]), t.rotation.rescale)) {
					let n = 1 / Math.cos(a),
						r = P.byName(t.rotation.axis).index;
					(s = [...t.from]), (c = [...t.to]);
					for (let t = 0; t < 3; t++)
						t !== r &&
							((s[t] = e[t] + (s[t] - e[t]) * n),
							(c[t] = e[t] + (c[t] - e[t]) * n));
				}
			}
			t.faces[e.name].rotation && (this.uvRotation = t.faces[e.name].rotation),
				this.getMinMax(s, c, t.faces[e.name].uv, r),
				this.setFaceOrders(e),
				(this.dir = this.getDirection(a, i)),
				(this.corners = this.getVertices(a, i, o)),
				(this.attemptCull = this.getAttemptCull(t, a, i));
		}
		setFaceOrders(e) {
			switch (e) {
				case F.UP:
					this.vertices = [
						[this.min.x, this.max.y, this.max.z],
						[this.max.x, this.max.y, this.max.z],
						[this.min.x, this.max.y, this.min.z],
						[this.max.x, this.max.y, this.min.z],
					];
					break;
				case F.DOWN:
					this.vertices = [
						[this.max.x, this.min.y, this.max.z],
						[this.min.x, this.min.y, this.max.z],
						[this.max.x, this.min.y, this.min.z],
						[this.min.x, this.min.y, this.min.z],
					];
					break;
				case F.NORTH:
					this.vertices = [
						[this.max.x, this.min.y, this.min.z],
						[this.min.x, this.min.y, this.min.z],
						[this.max.x, this.max.y, this.min.z],
						[this.min.x, this.max.y, this.min.z],
					];
					break;
				case F.SOUTH:
					this.vertices = [
						[this.min.x, this.min.y, this.max.z],
						[this.max.x, this.min.y, this.max.z],
						[this.min.x, this.max.y, this.max.z],
						[this.max.x, this.max.y, this.max.z],
					];
					break;
				case F.EAST:
					this.vertices = [
						[this.max.x, this.max.y, this.max.z],
						[this.max.x, this.min.y, this.max.z],
						[this.max.x, this.max.y, this.min.z],
						[this.max.x, this.min.y, this.min.z],
					];
					break;
				case F.WEST:
					this.vertices = [
						[this.min.x, this.max.y, this.min.z],
						[this.min.x, this.min.y, this.min.z],
						[this.min.x, this.max.y, this.max.z],
						[this.min.x, this.min.y, this.max.z],
					];
					break;
			}
		}
		getDirection(e = 0, t = P.Y) {
			let n = this.dir || this.facing.toArray();
			switch (t) {
				case P.X:
					{
						let t = n[1],
							r = n[2];
						[n[1], n[2]] = [
							t * Math.cos(e) - r * Math.sin(e),
							t * Math.sin(e) + r * Math.cos(e),
						];
					}
					break;
				case P.Y:
					{
						let t = n[0],
							r = n[2];
						[n[0], n[2]] = [
							t * Math.cos(e) - r * Math.sin(e),
							t * Math.sin(e) + r * Math.cos(e),
						];
					}
					break;
				case P.Z:
					{
						let t = n[1];
						[n[0], n[1]] = [
							n[0] * Math.cos(e) - t * Math.sin(e),
							n[0] * Math.sin(e) + t * Math.cos(e),
						];
					}
					break;
				default:
					break;
			}
			return n;
		}
		getAttemptCull(e, t = 0, n = P.Y) {
			let r = this.facing;
			for (let e = 0; e < Math.floor(t / (Math.PI / 2)); e++)
				r = r.rotateAround(n);
			let i = e.faces[r.name];
			if (i && i.cullface) return !!F.fromJSON(i.cullface);
		}
		getMinMax(e, t, n, r = 1) {
			if (
				((this.min = new E(e[0], e[1], e[2]).divideScalar(16)),
				(this.max = new E(t[0], t[1], t[2]).divideScalar(16)),
				!n)
			)
				switch (this.facing) {
					case F.DOWN:
					case F.UP:
						n = [t[0], e[2], e[0], t[2]];
						break;
					case F.NORTH:
					case F.SOUTH:
						n = [e[0], 16 - t[1], t[0], 16 - e[1]];
						break;
					case F.EAST:
					case F.WEST:
						n = [e[2], 16 - t[1], t[2], 16 - e[1]];
						break;
				}
			r !== 1 && (n = n.map((e) => e * r)),
				(this.u = new br(n[0], n[2]).divideScalar(16)),
				(this.v = new br(1, 1).sub(new br(n[1], n[3]).divideScalar(16)));
		}
		rotateGeometry(e, t = 0, n, r) {
			let i = e.map(([e, t, r]) => [e, t, r][n]),
				a = [0, 1, 2];
			return (
				a.splice(n, 1),
				(e = e.map((e) => [e[a[0]] - r[a[0]], e[a[1]] - r[a[1]]])),
				(e = e.map((e) => [
					e[0] * Math.cos(t) - e[1] * Math.sin(t),
					e[0] * Math.sin(t) + e[1] * Math.cos(t),
				])),
				(e = e.map((e) => [e[0] + r[a[0]], e[1] + r[a[1]]])),
				e.forEach((e, t) => {
					e.splice(n, 0, i[t]);
				}),
				e
			);
		}
		generate(e, t) {
			return (
				this.rotateUV(t),
				[
					{ pos: [e[0][0], e[0][1], e[0][2]], uv: t[0] },
					{ pos: [e[1][0], e[1][1], e[1][2]], uv: t[1] },
					{ pos: [e[2][0], e[2][1], e[2][2]], uv: t[2] },
					{ pos: [e[3][0], e[3][1], e[3][2]], uv: t[3] },
				]
			);
		}
		rotateUV(e) {
			for (let t = 0; t < this.uvRotation / 90; t++)
				[e[0], e[1], e[2], e[3]] = [e[1], e[3], e[0], e[2]];
		}
		getVertices(e = 0, t = P.Y, n = [0.5, 0.5, 0.5]) {
			return (
				(this.vertices = this.rotateGeometry(this.vertices, e, t.index, n)),
				this.generate(this.vertices, this.getUVLayout(this.facing))
			);
		}
		getUVLayout(e) {
			switch (e) {
				case F.UP:
					return [
						[this.u.y, this.v.y],
						[this.u.x, this.v.y],
						[this.u.y, this.v.x],
						[this.u.x, this.v.x],
					];
				case F.DOWN:
					return [
						[this.u.y, this.v.x],
						[this.u.x, this.v.x],
						[this.u.y, this.v.y],
						[this.u.x, this.v.y],
					];
				case F.NORTH:
				case F.SOUTH:
					return [
						[this.u.x, this.v.y],
						[this.u.y, this.v.y],
						[this.u.x, this.v.x],
						[this.u.y, this.v.x],
					];
				case F.EAST:
				case F.WEST:
					return [
						[this.u.x, this.v.x],
						[this.u.x, this.v.y],
						[this.u.y, this.v.x],
						[this.u.y, this.v.y],
					];
			}
			return [];
		}
		static getPositionLayout(e, t, n) {
			switch (e) {
				case F.UP:
					return [
						[t.x, n.y, n.z],
						[n.x, n.y, n.z],
						[t.x, n.y, t.z],
						[n.x, n.y, t.z],
					];
				case F.DOWN:
					return [
						[n.x, t.y, n.z],
						[t.x, t.y, n.z],
						[n.x, t.y, t.z],
						[t.x, t.y, t.z],
					];
				case F.NORTH:
					return [
						[n.x, t.y, t.z],
						[t.x, t.y, t.z],
						[n.x, n.y, t.z],
						[t.x, n.y, t.z],
					];
				case F.SOUTH:
					return [
						[t.x, t.y, n.z],
						[n.x, t.y, n.z],
						[t.x, n.y, n.z],
						[n.x, n.y, n.z],
					];
				case F.EAST:
					return [
						[n.x, n.y, n.z],
						[n.x, t.y, n.z],
						[n.x, n.y, t.z],
						[n.x, t.y, t.z],
					];
				case F.WEST:
					return [
						[t.x, n.y, t.z],
						[t.x, t.y, t.z],
						[t.x, n.y, n.z],
						[t.x, t.y, n.z],
					];
			}
			return [];
		}
		relockUV() {
			if (!this.exists) return;
			let t = F.fromVector(new E(this.dir[0], this.dir[1], this.dir[2])),
				n = t.directionVec;
			if (
				Math.abs(n.x - this.dir[0]) > 0.01 ||
				Math.abs(n.y - this.dir[1]) > 0.01 ||
				Math.abs(n.z - this.dir[2]) > 0.01
			)
				return;
			let r = this.vertices.map((e) => e[0]),
				i = this.vertices.map((e) => e[1]),
				a = this.vertices.map((e) => e[2]),
				o = new E(Math.min(...r), Math.min(...i), Math.min(...a)),
				s = new E(Math.max(...r), Math.max(...i), Math.max(...a)),
				c = e.getPositionLayout(t, o, s),
				l = this.getUVLayout(t);
			this.rotateUV(l);
			let u = c.map((e, t) => ({ pos: [e[0], e[1], e[2]], uv: l[t] }));
			if (e.uvAxisStretch(u) > 1e-6) {
				let t = l.slice();
				[t[0], t[1], t[2], t[3]] = [t[1], t[3], t[0], t[2]];
				let n = c.map((e, n) => ({ pos: [e[0], e[1], e[2]], uv: t[n] }));
				e.uvAxisStretch(n) < 1e-6 && (u = n);
			}
			(this.facing = t),
				(this.vertices = c.map((e) => [e[0], e[1], e[2]])),
				(this.corners = u);
		}
		static uvAxisStretch(e) {
			let t = (e, t) => {
				let n = Math.hypot(
						t.pos[0] - e.pos[0],
						t.pos[1] - e.pos[1],
						t.pos[2] - e.pos[2],
					),
					r = Math.hypot(t.uv[0] - e.uv[0], t.uv[1] - e.uv[1]);
				return n < 1e-9 ? 0 : r / n;
			};
			return Math.abs(t(e[0], e[1]) - t(e[0], e[2]));
		}
	},
	Ip = new Set([`cross`, `tinted_cross`, `template_seagrass`]),
	Lp = null;
function Qse(e) {
	Lp = e;
}
function Rp(e, t) {
	if (Lp == null) return;
	let n =
		typeof t == `string`
			? { parent: `cube_all`, textures: { all: t } }
			: {
					parent: t.parent,
					textures: t.textures ?? {},
					elements: t.elements,
					sway: t.sway,
				};
	Lp[e] = n;
}
function zp() {
	return Lp != null;
}
function Bp(e) {
	return Lp != null && Lp[e] != null;
}
function Vp(e) {
	return Lp?.[e]?.parent;
}
function Hp(e) {
	Lp && delete Lp[e];
}
var V = class e {
		constructor(t, n) {
			if (
				((this.name = t),
				(this.textures = {}),
				(this.elements = []),
				(this.faceTextures = []),
				(this.faces = []),
				(this.sway = !1),
				(this.useUVLock = !1),
				Lp == null)
			)
				throw Error(
					`block_models not loaded — call setBlockModels() before constructing ModelBlock (client: bootEngine, server: startup)`,
				);
			if (Lp[t] == null) throw Error(`No model found for ${t}`);
			let r = JSON.parse(JSON.stringify(Lp[this.name]));
			if (
				((r.sway || Ip.has(this.name) || (r.parent && Ip.has(r.parent))) &&
					(this.sway = !0),
				r.textures && (this.textures = r.textures),
				n)
			) {
				for (let [e, t] of Object.entries(this.textures))
					t[0] === `#` && (this.textures[e] = n[t.replace(`#`, ``)]);
				this.textures = { ...this.textures, ...n };
			}
			if (r.elements)
				for (let e = 0; e < r.elements.length; e++) {
					let t = r.elements[e];
					(t.blockName = this.name), this.elements.push(t), this.addBox(t);
				}
			if (r.parent && r.parent !== `thin_block`) {
				let t = new e(r.parent, this.textures);
				t.sway && (this.sway = !0),
					(this.textures = { ...t.textures, ...this.textures }),
					(this.elements = t.elements.concat(this.elements)),
					(this.faceTextures = t.faceTextures.concat(this.faceTextures)),
					(this.faces = t.faces.concat(this.faces));
			}
		}
		merge(e) {
			return (
				(this.sway = this.sway || e.sway),
				(this.textures = { ...this.textures, ...e.textures }),
				(this.elements = this.elements.concat(e.elements)),
				(this.faceTextures = this.faceTextures.concat(e.faceTextures)),
				(this.faces = this.faces.concat(e.faces)),
				this
			);
		}
		static merge(e, t) {
			return e == null ? t : e.merge(t);
		}
		addFace(e, t, n) {
			let r = t.faces[e.name];
			if (r == null) return null;
			let i = r.texture.replace(`#`, ``),
				a = this.textures[i],
				o = a ? Pp(a) : 16,
				s = new Zse(
					e,
					t,
					n,
					o > 16 && (r.uv == null || r.uv.every((e) => Math.abs(e) <= 16))
						? o / 16
						: 1,
				);
			return s.exists ? ((s.texture = a), this.faceTextures.push(a), s) : null;
		}
		addBox(e) {
			let t = [
				this.addFace(F.UP, e, !1),
				this.addFace(F.DOWN, e, !1),
				this.addFace(F.NORTH, e, !1),
				this.addFace(F.SOUTH, e, !1),
				this.addFace(F.EAST, e, !1),
				this.addFace(F.WEST, e, !1),
			].filter((e) => e !== null);
			this.faces = this.faces.concat(t);
		}
		withUVLock(e = !0) {
			return (this.useUVLock = e), this;
		}
		rotate(e, t, n) {
			n &&= n.map((e) => e / 16);
			for (let r = 0; r < this.faces.length; r++) {
				let i = this.faces[r];
				(i.dir = i.getDirection(e, t)),
					(i.corners = i.getVertices(e, t, n)),
					(i.attemptCull = i.getAttemptCull(this, e, t)),
					this.useUVLock && i.relockUV();
			}
			return this;
		}
		clone() {
			return new e(this.name);
		}
	},
	Up = class e {
		static {
			this.allowedValues = [!0, !1];
		}
		constructor(e) {
			(this.name = e), (this.type = `bool`);
		}
		getAllowedValues() {
			return e.allowedValues;
		}
		static getName(e) {
			return e ? `true` : `false`;
		}
	},
	Wp = class {
		constructor(e, t) {
			(this.name = e), (this.values = t), (this.type = `enum`);
		}
		getAllowedValues() {
			return this.values;
		}
		static getName(e) {
			return e;
		}
	},
	Gp = class {
		constructor(e, t) {
			(this.type = `enum`), (this.name = e), (this.allowedValues = t);
		}
		getAllowedValues() {
			return this.allowedValues;
		}
		static getName(e) {
			return e;
		}
	},
	Kp = class {
		constructor(e, t) {
			if (((this.type = `int`), (this.name = e), t <= 0))
				throw `Max value of ${e} must be greater than 0`;
			this.allowedValues = (0, N.range)(0, t);
		}
		getAllowedValues() {
			return this.allowedValues;
		}
		static getName(e) {
			return e;
		}
	};
function qp(e, t) {
	let n = e.getAllowedValues();
	if (n.includes(t)) return t;
	let r = String(t);
	for (let e of n)
		if ((typeof e == `object` && e ? (e.name ?? String(e)) : String(e)) === r)
			return e;
	return t;
}
var $se = class {
		constructor(e, t, n, r) {
			if (((this.properties = {}), (this.manager = e), t.length !== n.length))
				throw Error(`Block state keys and values must be the same length`);
			for (let e = 0; e < t.length; e++) this.properties[t[e]] = n[e];
			this.index = r;
		}
		withStates(e) {
			let t = this;
			for (let n in e) {
				let r = t.manager.properties.find((e) => e.name === n);
				t = t.withState(n, r ? qp(r, e[n]) : e[n]);
			}
			return t;
		}
		withState(e, t) {
			let n = this.manager.withSingle(this, e, t);
			if (n !== null) return n;
			let r = this.manager.properties.find((t) => t.name === e),
				i = r ? qp(r, t) : t;
			return i !== t && ((n = this.manager.withSingle(this, e, i)), n !== null)
				? n
				: (this.manager.getBlockState({ ...this.properties, [e]: i }) ?? this);
		}
		getIndex() {
			return this.index;
		}
		getBlock() {
			return this.manager.block;
		}
		get block() {
			return this.manager.block;
		}
		blocksMovement() {
			return this.block.blocksMovement();
		}
		getBoundingBox(e, t) {
			return this.block.getBoundingBox(this);
		}
		getCollisionBoundingBox(e, t) {
			return this.block.getCollisionBoundingBox(e, t, this);
		}
		setBlockBoundsBasedOnState(e, t) {
			this.block.setBlockBoundsBasedOnState(e, t);
		}
		getProp(e) {
			if (this.properties) return this.properties[e];
		}
		isFullCube() {
			return this.block.isFullCube(this);
		}
		equals(e) {
			return this.id === e.id;
		}
	},
	ece = (e) =>
		e.reduce((e, t) => e.flatMap((e) => t.map((t) => [...e, t])), [[]]),
	tce = ``,
	nce = ``;
function Jp(e) {
	let t = Object.keys(e).sort(),
		n = ``;
	for (let r of t) {
		let t = e[r],
			i =
				typeof t == `object` && t
					? `o:` + (t.name ?? String(t))
					: (typeof t)[0] + `:` + String(t);
		n += r + tce + i + nce;
	}
	return n;
}
var rce = class {
		constructor(e, t = []) {
			(this.validStates = []),
				(this._blockStates = null),
				(this.singleTransitions = null),
				(this.block = e),
				(this.properties = t.sort((e, t) => e.name.localeCompare(t.name))),
				ece(t.map((e) => e.getAllowedValues())).forEach((e, n) => {
					let r = new $se(
						this,
						t.map((e) => e.name),
						e,
						n,
					);
					this.validStates.push(r);
				});
		}
		get blockStates() {
			if (this._blockStates === null) {
				let e = new Map();
				for (let t of this.validStates) e.set(Jp(t.properties), t);
				this._blockStates = e;
			}
			return this._blockStates;
		}
		buildTransitionTable() {
			let e = [];
			for (let t of this.validStates) {
				let n = new Map();
				for (let e of this.properties) {
					let r = new Map();
					for (let n of e.getAllowedValues()) {
						let i = this.blockStates.get(Jp({ ...t.properties, [e.name]: n }));
						i && r.set(n, i);
					}
					n.set(e.name, r);
				}
				e[t.index] = n;
			}
			return e;
		}
		withSingle(e, t, n) {
			this.singleTransitions === null &&
				(this.singleTransitions = this.buildTransitionTable());
			let r = this.singleTransitions[e.index];
			if (r === void 0) return null;
			let i = r.get(t);
			return i === void 0 ? null : (i.get(n) ?? null);
		}
		getBlockStates() {
			return this.validStates;
		}
		getBlockState(e) {
			return (
				this.blockStates.get(Jp(e)) ||
				(S.warn(
					`Could not find id for block state ${JSON.stringify(e)} for block ${this.block.name}`,
				),
				null)
			);
		}
	},
	Yp = (function (e) {
		return (
			(e[(e.STANDARD = 3)] = `STANDARD`),
			(e[(e.TESR = 2)] = `TESR`),
			(e[(e.LIQUID = 1)] = `LIQUID`),
			(e[(e.TBD = 0)] = `TBD`),
			(e[(e.NO_RENDER = -1)] = `NO_RENDER`),
			e
		);
	})({}),
	Xp = class e {
		constructor(t, n, r) {
			(this.slipperiness = 0.6),
				(this.fallsUpward = !1),
				(this.needsRandomTick = !1),
				(this.type = `default`),
				(this.modelCache = new Map()),
				(this.isBlockContainer = !1),
				(this.isTileEntity = !1),
				(this.blockParticleGravity = 1),
				(this.isReplaceable = !1),
				(this.onBlockPlaced = this.getStateForPlacement),
				(this.setPlacedBy = this.onBlockPlacedBy),
				(this.hasActualState = !1),
				(this.observesNeighbors = !1),
				(this.name = t),
				(this.material = n),
				(this.sound = r),
				this.setBlockBounds(0, 0, 0, 1, 1, 1),
				(this.usesDefaultCollision =
					this.addCollisionBoxesToList ===
						e.prototype.addCollisionBoxesToList &&
					this.getCollisionBoundingBox === e.prototype.getCollisionBoundingBox);
			let i = Yse(t);
			if (
				((this.id = i.id),
				(this.hardness = i.hardness == null ? -1 : i.hardness),
				(this.resistance = i.resistance),
				(this.minStateId = i.minStateId),
				(this.maxStateId = i.maxStateId),
				(this.transparent = i.transparent),
				(this.opaqueCube = i.opaqueCube),
				(this.emitLight =
					typeof i.emitLight == `number` && i.emitLight > 0
						? Math.min(15, Math.floor(i.emitLight))
						: 0),
				(this.fullBlock = this.opaqueCube),
				(this.lightOpacity = this.material.isOpaque() ? 255 : 0),
				this.initStates(i.states),
				(this.defaultState =
					this.blockStateManager.validStates[i.defaultStateId]),
				!this.defaultState)
			)
				throw Error(
					`Default state with id ${i.defaultStateId} not found for ${t}`,
				);
		}
		initStates(e) {
			let t = [];
			for (let n of e)
				if (n.name === `axis`) t.push(new Gp(`axis`, [`x`, `y`, `z`]));
				else if (n.name === `facing`) {
					let e = n.values;
					e.includes(`up`)
						? t.push(new Wp(`facing`, F.VALUES))
						: e.includes(`down`)
							? t.push(
									new Wp(
										`facing`,
										e.map((e) => F.getByName[e]),
									),
								)
							: t.push(new Wp(`facing`, F.HORIZONTALS));
				} else if (n.type === `bool`) t.push(new Up(n.name));
				else if (n.type === `enum`) t.push(new Gp(n.name, n.values));
				else if (n.type === `int`) t.push(new Kp(n.name, n.num_values));
				else
					throw `Unhandled blockstate property '${n.name}' of type ${n.type} for block ${this.name}`;
			this.blockStateManager = new rce(this, t);
		}
		isPassable(e, t) {
			return !this.material.blocksMovement();
		}
		canReplace(e, t, n) {
			return this.canPlaceBlockOnSide(e, t, n);
		}
		canPlaceBlockOnSide(e, t, n) {
			return this.canPlaceBlockAt(e, t);
		}
		canPlaceBlockAt(e, t) {
			return e.getBlock(t).isReplaceable;
		}
		canHarvestBlock(e) {
			return this.material.requiresNoTool
				? !0
				: e
					? e.item.canHarvestBlock(this)
					: !1;
		}
		getToolSpeed(e, t) {
			let n = e.getActiveItemStack(),
				r = n ? n.item.getStrVsBlock(n, t) : 1;
			return e.onGround || (r /= 5), e.headInWater && (r /= 5), r;
		}
		getPlayerRelativeBlockHardness(e, t) {
			let n = this.hardness;
			return n < 0
				? 0
				: e.canHarvestBlock(this)
					? e.juVTlwCJzIOSYZBCKXOf(this) / n / 30
					: e.juVTlwCJzIOSYZBCKXOf(this) / n / 100;
		}
		getItemDropped(e, t) {
			return W.getItemByBlock(this);
		}
		getQuantityDrop(e, t = 0) {
			return 1;
		}
		equals(e) {
			return this.name === e.name;
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState;
		}
		onBlockPlacedBy(e, t, n, r, i) {}
		onBlockHarvested(e, t, n, r) {}
		getModelCached(e) {
			let t = this.modelCache.get(e.getIndex());
			if (t) return t;
			let n = this.getModel(e);
			return this.modelCache.set(e.getIndex(), n), n;
		}
		getModel(e) {
			return new V(this.name);
		}
		getActualState(e, t, n) {
			return e;
		}
		getMaterial() {
			return this.material;
		}
		blocksMovement() {
			return this.material.blocksMovement();
		}
		getItemTexture() {
			return null;
		}
		setBlockBounds(e, t, n, r, i, a) {
			this.bbox = new rr(new E(e, t, n), new E(r, i, a));
		}
		getBoundingBox(e, t, n) {
			return this.bbox;
		}
		setBlockBoundsBasedOnState(e, t) {}
		getSelectedBoundingBox(e, t) {
			return new rr(
				new E(
					t.x + this.bbox.min.x,
					t.y + this.bbox.min.y,
					t.z + this.bbox.min.z,
				),
				new E(
					t.x + this.bbox.max.x,
					t.y + this.bbox.max.y,
					t.z + this.bbox.max.z,
				),
			);
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			let o = this.getCollisionBoundingBox(e, t, n);
			o != null && r.intersectsBox(o) && i.push(o);
		}
		getCollisionBoundingBox(e, t, n) {
			return new rr(
				new E(
					t.x + this.bbox.min.x,
					t.y + this.bbox.min.y,
					t.z + this.bbox.min.z,
				),
				new E(
					t.x + this.bbox.max.x,
					t.y + this.bbox.max.y,
					t.z + this.bbox.max.z,
				),
			);
		}
		onNeighborBlockChange(e, t, n, r) {}
		observedNeighborChanged(e, t, n, r) {}
		onProjectileHit(e, t, n, r) {}
		onBlockMovedByPiston(e, t, n) {}
		tickRate(e) {
			return 10;
		}
		getLoadTickDelay(e, t, n) {
			return -1;
		}
		isAir() {
			return !1;
		}
		isNormalCube(e) {
			return this.opaqueCube && this.isFullCube(e) && !this.canProvidePower();
		}
		isFullBlock() {
			return this.fullBlock;
		}
		isFullCube(e) {
			return this.opaqueCube;
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return !1;
		}
		useDefaultItemForm() {
			return !0;
		}
		hasItemForm() {
			return !0;
		}
		getItem(e, t) {
			return W.getItemByBlock(this);
		}
		canSilkHarvest() {
			return this.isFullCube(this.defaultState) && !this.isBlockContainer;
		}
		createStackedBlock(e) {
			let t = 0,
				n = W.getItemByBlock(this);
			return (
				n != null && n.getHasSubtypes() && (t = this.getMetaFromState(e)),
				new U(n, 1, t)
			);
		}
		harvestBlock(t, n, r, i, a) {
			if (
				(n.addExhaustion(0.025),
				this.canSilkHarvest() && Ep.getSilkTouchModifier(n))
			) {
				let n = this.createStackedBlock(i);
				n != null && e.spawnAsEntity(t, r, n);
			} else {
				let e = Ep.getFortuneModifier(n);
				this.dropBlockAsItem(t, r, i, e);
			}
		}
		onEntityCollidedWithBlock(e, t, n) {}
		isInertForRestingEntities() {
			return (this.restInert ??=
				this.onEntityCollidedWithBlock ===
					e.prototype.onEntityCollidedWithBlock &&
				this.onLanded === e.prototype.onLanded &&
				!this.material.isLiquid());
		}
		onLanded(e, t) {
			t.motion.y = 0;
		}
		onFallenUpon(e, t, n, r) {
			n.fall(r, 1);
		}
		modifyAcceleration(e, t, n, r) {
			return r;
		}
		isVecInsideYZBounds(e) {
			return e == null
				? !1
				: e.y >= this.bbox.min.y &&
						e.y <= this.bbox.max.y &&
						e.z >= this.bbox.min.z &&
						e.z <= this.bbox.max.z;
		}
		isVecInsideXZBounds(e) {
			return e == null
				? !1
				: e.x >= this.bbox.min.x &&
						e.x <= this.bbox.max.x &&
						e.z >= this.bbox.min.z &&
						e.z <= this.bbox.max.z;
		}
		isVecInsideXYBounds(e) {
			return e == null
				? !1
				: e.x >= this.bbox.min.x &&
						e.x <= this.bbox.max.x &&
						e.y >= this.bbox.min.y &&
						e.y <= this.bbox.max.y;
		}
		collisionRayTrace(e, t, n, r) {
			this.setBlockBoundsBasedOnState(e, t),
				(n = n.clone().add(new E(-t.x, -t.y, -t.z))),
				(r = r.clone().add(new E(-t.x, -t.y, -t.z)));
			let i = this.getBoundingBox(e.getBlockState(t), e, t),
				a = tn(n, r, i.min.x),
				o = tn(n, r, i.max.x),
				s = bt(n, r, i.min.y),
				c = bt(n, r, i.max.y),
				l = Ht(n, r, i.min.z),
				u = Ht(n, r, i.max.z);
			this.isVecInsideYZBounds(a) || (a = null),
				this.isVecInsideYZBounds(o) || (o = null),
				this.isVecInsideXZBounds(s) || (s = null),
				this.isVecInsideXZBounds(c) || (c = null),
				this.isVecInsideXYBounds(l) || (l = null),
				this.isVecInsideXYBounds(u) || (u = null);
			let d = null;
			if (
				(a != null &&
					(d == null || n.distanceToSquared(a) < n.distanceToSquared(d)) &&
					(d = a),
				o != null &&
					(d == null || n.distanceToSquared(o) < n.distanceToSquared(d)) &&
					(d = o),
				s != null &&
					(d == null || n.distanceToSquared(s) < n.distanceToSquared(d)) &&
					(d = s),
				c != null &&
					(d == null || n.distanceToSquared(c) < n.distanceToSquared(d)) &&
					(d = c),
				l != null &&
					(d == null || n.distanceToSquared(l) < n.distanceToSquared(d)) &&
					(d = l),
				u != null &&
					(d == null || n.distanceToSquared(u) < n.distanceToSquared(d)) &&
					(d = u),
				d == null)
			)
				return null;
			{
				let e = null;
				a && d.equals(a) && (e = F.WEST),
					o && d.equals(o) && (e = F.EAST),
					s && d.equals(s) && (e = F.DOWN),
					c && d.equals(c) && (e = F.UP),
					l && d.equals(l) && (e = F.NORTH),
					u && d.equals(u) && (e = F.SOUTH);
				let n = d.add(t.toVec3());
				return new Gf(Wf.BLOCK, n, t, e, null);
			}
		}
		canCollideCheck(e, t) {
			return this.isCollidable();
		}
		isCollidable() {
			return !0;
		}
		hasTileEntity() {
			return this.isBlockContainer;
		}
		onBlockEventReceived(e, t, n, r, i) {
			return !1;
		}
		onBlockAdded(e, t, n) {}
		onBlockDestroyedByPlayer(e, t, n) {}
		onBlockDestroyedByExplosion(e, t, n) {}
		breakBlock(e, t, n) {}
		getRenderType() {
			return 3;
		}
		getMobilityFlag() {
			return 0;
		}
		isTranslucent() {
			return !1;
		}
		getMetaFromState(e) {
			return 0;
		}
		randomTick(e, t, n) {
			this.updateTick(e, t, n);
		}
		updateTick(e, t, n) {}
		fillWithRain(e, t) {}
		getLightOpacity() {
			return this.lightOpacity;
		}
		static spawnAsEntity(e, t, n) {
			if (e.isServer) {
				let r = 0.5,
					i = Math.random() * r + (1 - r) * 0.5,
					a = Math.random() * r + (1 - r) * 0.5,
					o = Math.random() * r + (1 - r) * 0.5,
					s = new kp(e, n);
				s.setPosition(t.x + i, t.y + a, t.z + o),
					s.lmfBtSmyCgiloChiqGicA(),
					e.spawnEntityInWorld(s);
			}
		}
		dropBlockAsItem(e, t, n, r) {
			this.dropBlockAsItemWithChance(e, t, n, 1, r);
		}
		dropBlockAsItemWithChance(t, n, r, i, a) {
			if (t.isServer) {
				let o = this.quantityDroppedWithBonus(r, a);
				for (let s = 0; s < o; ++s)
					if (Math.random() <= i) {
						let i = this.getItemDropped(r, a);
						i != null && e.spawnAsEntity(t, n, new U(i, 1));
					}
			}
		}
		quantityDroppedWithBonus(e, t) {
			return this.getQuantityDrop(this.defaultState, t);
		}
		canProvidePower() {
			return !1;
		}
		colorMultiplier(e, t, n = -1) {
			return { r: 255, g: 255, b: 255 };
		}
		isBlockNormalCube(e) {
			return (
				(e ||= this.defaultState),
				this.material.blocksMovement() && this.isFullCube(e)
			);
		}
		getStrongPower(e, t, n, r) {
			return 0;
		}
		getWeakPower(e, t, n, r) {
			return 0;
		}
		requiresUpdates() {
			return !0;
		}
		isAssociated(e) {
			return !1;
		}
		isAssociatedBlock(e) {
			return this.equals(e);
		}
		static isEqualTo(e, t) {
			return e != null && t != null
				? e.equals(t)
					? !0
					: e.isAssociatedBlock(t)
				: !1;
		}
		hasComparatorInputOverride() {
			return !1;
		}
		getComparatorInputOverride(e, t) {
			return 0;
		}
		showInCreativeMenu(e = !1) {
			return !0;
		}
		randomDisplayTick(e, t, n) {}
		getInventoryModel() {
			return new V(this.name);
		}
		vsPUYUersofBeisRjoeJtk(e) {
			return this.resistance / 5;
		}
		canDropFromExplosion(e) {
			return !0;
		}
		shouldSideBeRendered(e, t, n) {
			return (n == F.DOWN && this.bbox.min.y > 0) ||
				(n == F.UP && this.bbox.max.y < 1) ||
				(n == F.NORTH && this.bbox.min.z > 0) ||
				(n == F.SOUTH && this.bbox.max.z < 1) ||
				(n == F.WEST && this.bbox.min.x > 0) ||
				(n == F.EAST && this.bbox.max.x < 1)
				? !0
				: !e.getBlockState(t).block.isFullBlock();
		}
		isBlockSolid(e, t, n) {
			return e.getBlockState(t).getBlock().material.isSolid();
		}
		dropXpOnBlockBreak(e, t, n) {
			if (!e.isClient)
				for (; n > 0; ) {
					let r = dp.getXPSplit(n);
					(n -= r),
						e.spawnEntityInWorld(
							new dp(e, t.getX() + 0.5, t.getY() + 0.5, t.getZ() + 0.5, r),
						);
				}
		}
	},
	Zp = 0.1875,
	Qp = class extends Xp {
		constructor(e, t) {
			super(e, R.solidTransparent, t), (this.type = `door`);
		}
		getModel(e) {
			let t = e.getProp(`facing`),
				n = e.getProp(`hinge`) === `right`,
				r = e.getProp(`open`),
				i = e.getProp(`half`) === `upper`,
				a = new V(`${this.name}${i ? `_top` : `_bottom`}${n ? `_hinge` : ``}`);
			switch (
				(r ? r && n && a.rotate(Math.PI, P.Y) : a.rotate(-Math.PI / 2, P.Y), t)
			) {
				case F.NORTH:
					break;
				case F.SOUTH:
					a.rotate(Math.PI, P.Y);
					break;
				case F.WEST:
					a.rotate(-Math.PI / 2, P.Y);
					break;
				case F.EAST:
					a.rotate(Math.PI / 2, P.Y);
					break;
			}
			return a;
		}
		canPlaceBlockAt(e, t) {
			if (!e.getBlock(t.up()).isReplaceable || !e.getBlock(t).isReplaceable)
				return !1;
			let n = e.getBlockState(t.down());
			return !!n.block.isFullCube(n);
		}
		getBoundingBox(e, t, n) {
			this.setBlockBounds(0, 0, 0, 1, 2, 1);
			let r = e.getProp(`facing`),
				i = !!e.getProp(`open`),
				a = e.getProp(`hinge`) == `left`;
			return (
				i
					? r == F.EAST
						? a
							? this.setBlockBounds(0, 0, 0, 1, 1, Zp)
							: this.setBlockBounds(0, 0, 1 - Zp, 1, 1, 1)
						: r == F.SOUTH
							? a
								? this.setBlockBounds(1 - Zp, 0, 0, 1, 1, 1)
								: this.setBlockBounds(0, 0, 0, Zp, 1, 1)
							: r == F.WEST
								? a
									? this.setBlockBounds(0, 0, 1 - Zp, 1, 1, 1)
									: this.setBlockBounds(0, 0, 0, 1, 1, Zp)
								: r == F.NORTH &&
									(a
										? this.setBlockBounds(0, 0, 0, Zp, 1, 1)
										: this.setBlockBounds(1 - Zp, 0, 0, 1, 1, 1))
					: r == F.EAST
						? this.setBlockBounds(0, 0, 0, Zp, 1, 1)
						: r == F.SOUTH
							? this.setBlockBounds(0, 0, 0, 1, 1, Zp)
							: r == F.WEST
								? this.setBlockBounds(1 - Zp, 0, 0, 1, 1, 1)
								: r == F.NORTH && this.setBlockBounds(0, 0, 1 - Zp, 1, 1, 1),
				this.bbox
			);
		}
		onNeighborBlockChange(e, t, n, r) {
			if (n.getProp(`half`) == `upper`) {
				let n = t.down(),
					i = e.getBlockState(n);
				if (i.block !== this) {
					e.setAir(t);
					return;
				}
				r !== this && this.onNeighborBlockChange(e, n, i, r);
				return;
			}
			let i = !1,
				a = t.up(),
				o = e.getBlockState(a);
			if (o.block !== this) {
				e.setAir(t);
				return;
			}
			let s = e.getBlockState(t.down());
			if (
				((s.block.material.isSolid() && s.isFullCube()) ||
					(e.setAir(t), (i = !0), o.block === this && e.setAir(a)),
				i)
			) {
				e.isServer && this.dropBlockAsItem(e, t, n, 0);
				return;
			}
			let c = e.isBlockPowered(t) || e.isBlockPowered(a);
			(c || r.canProvidePower()) &&
				r !== this &&
				c != n.getProp(`powered`) &&
				((n = n.withState(`powered`, c)),
				(o = o.withState(`powered`, c)),
				c !== n.getProp(`open`) &&
					((n = n.withState(`open`, c)),
					(o = o.withState(`open`, c)),
					e.playSoundAtPosition(
						c ? `random.door_open` : `random.door_close`,
						1,
						1,
						t.toVec3(),
					)),
				e.setBlockState(t, n, 2),
				e.setBlockState(a, o, 2));
		}
		getItemTexture() {
			return this.name;
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (this.name == `iron_door`) return !0;
			let c = n.getProp(`half`) == `lower` ? t : t.down(),
				l = t.equals(c) ? n : e.getBlockState(c);
			if (l.block.equals(this)) {
				let t = !n.getProp(`open`);
				return (
					(n = l.withState(`open`, t)),
					e.setBlockState(c, n, 6),
					e.setBlockState(c.up(), n.withState(`half`, `upper`), 2),
					e.playSoundAtPositionClientSidePredicted(
						t ? `random.door_open` : `random.door_close`,
						1,
						1,
						c.toVec3(),
						r,
					),
					!0
				);
			} else return !1;
		}
		hasItemForm() {
			return !0;
		}
		useDefaultItemForm() {
			return !1;
		}
		getCollisionBoundingBox(e, t, n) {
			return (
				this.setBlockBoundsBasedOnState(e, t),
				super.getCollisionBoundingBox(e, t, n)
			);
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = e.getBlockState(t);
			this.getBoundingBox(n, e, t);
		}
	};
function H(e, t) {
	return t
		? Math.floor(Math.random() * (t - e)) + e
		: Math.floor(Math.random() * e);
}
var $p = class e extends Xp {
		constructor(e, t) {
			super(e, t, null),
				(this.material = t),
				(this.type = `liquid`),
				(this.isReplaceable = !0);
		}
		getRenderType() {
			return Yp.LIQUID;
		}
		hasItemForm() {
			return !1;
		}
		modifyAcceleration(e, t, n, r) {
			return r.add(this.getFlowVector(e, t));
		}
		canCollideCheck(e, t) {
			return t && e.getProp(`level`) === 0;
		}
		isBlockSolid(e, t, n) {
			let r = e.getBlockState(t).getBlock().material;
			return r == this.material
				? !1
				: n == F.UP
					? !0
					: r == R.ice
						? !1
						: super.isBlockSolid(e, t, n);
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		static getLiquidHeightPercent(e) {
			return e >= 8 && (e = 0), (e + 1) / 9;
		}
		onNeighborBlockChange(e, t, n, r) {
			n.getProp(`level`) == 0
				? this.checkForMixing(e, t, n) ||
					e.scheduleUpdate(t, this, this.tickRate(e))
				: (this.checkForMixing(e, t, n),
					e.scheduleUpdate(t, this, this.tickRate(e)));
		}
		shouldRenderTopBackside(e, t) {
			for (let n = -1; n <= 1; ++n)
				for (let r = -1; r <= 1; ++r) {
					let i = e.getBlockState(t.add(n, 0, r)).block;
					if (i.material != this.material && !i.isFullBlock()) return !0;
				}
			return !1;
		}
		getLevel(e, t) {
			let n = e.getBlockState(t);
			return n.block.material == this.material ? n.getProp(`level`) : -1;
		}
		shouldSideBeRendered(e, t, n) {
			return e.getBlockState(t).block.material == this.material
				? !1
				: n == F.UP
					? !0
					: super.shouldSideBeRendered(e, t, n);
		}
		getFlowDirection(e, t) {
			let n = this.getFlowVector(e, t);
			if (n.x == 0 && n.z == 0) return -1e3;
			let r = n.angleTo(new E(0, 0, 1));
			return n.x < 0 ? r : -r;
		}
		getFlowVector(e, t) {
			let n = new E(0, 0, 0),
				r = this.getEffectiveFlowDecay(e, t);
			for (let i of Qd.getHorizontal()) {
				let a = t.offset(i),
					o = this.getEffectiveFlowDecay(e, a);
				if (o < 0) {
					if (
						!e.getBlockState(a).block.material.blocksMovement() &&
						((o = this.getEffectiveFlowDecay(e, a.down())), o >= 0)
					) {
						let e = o - (r - 8);
						(n.x += (a.x - t.x) * e),
							(n.y += (a.y - t.y) * e),
							(n.z += (a.z - t.z) * e);
					}
				} else if (o >= 0) {
					let e = o - r;
					(n.x += (a.x - t.x) * e),
						(n.y += (a.y - t.y) * e),
						(n.z += (a.z - t.z) * e);
				}
			}
			if (e.getBlockState(t).getProp(`level`) >= 8)
				for (let r of Qd.getHorizontal()) {
					let i = t.offset(r);
					if (this.isBlockSolid(e, i, r) || this.isBlockSolid(e, i.up(), r)) {
						n = n.normalize().add(new E(0, -6, 0));
						break;
					}
				}
			return n.normalize();
		}
		checkForMixing(e, t, n) {
			if (this.material == R.lava) {
				let r = !1;
				for (let n of F.VALUES)
					if (
						n != F.DOWN &&
						e.getBlockState(t.offset(n)).getBlock().material == R.water
					) {
						r = !0;
						break;
					}
				if (r) {
					let r = n.getProp(`level`);
					if (r == 0)
						return (
							e.setBlockState(t, G.obsidian.defaultState),
							this.triggerMixEffects(e, t),
							!0
						);
					if (r <= 4)
						return (
							e.setBlockState(t, G.cobblestone.defaultState),
							this.triggerMixEffects(e, t),
							!0
						);
				}
			}
			return !1;
		}
		triggerMixEffects(t, n) {
			let r = n.x,
				i = n.y,
				a = n.z;
			e.soundPos.set(r + 0.5, i + 0.5, a + 0.5),
				t.playSoundAtPosition(
					`random.fizz`,
					0.5,
					2.6 + (Math.random() - Math.random()) * 0.8,
					e.soundPos,
				);
			for (let e = 0; e < 8; ++e)
				t.spawnParticle(
					L.SMOKE_LARGE,
					r + Math.random(),
					i + 1.2,
					a + Math.random(),
					0,
					0,
					0,
					0,
				);
		}
		getEffectiveFlowDecay(e, t) {
			let n = this.getLevel(e, t);
			return n >= 8 ? 0 : n;
		}
		placeStaticBlock(e, t, n) {
			e.setBlockState(
				t,
				this.defaultState.withState(`level`, n.getProp(`level`)),
				2,
			);
		}
		updateTick(e, t, n) {
			let r = new yf(new _f(n, e, t), null);
			if ((e.handleEvent(r), r.cancelled)) return;
			let i = n.getProp(`level`),
				a = 1;
			this.material == R.lava && (a = 2);
			let o = this.tickRate(e);
			if (i > 0) {
				let r = -100;
				this.adjacentSourceBlocks = 0;
				for (let n of Qd.getHorizontal())
					r = this.checkAdjacentBlock(e, t.offset(n), r);
				let s = r + a;
				if (((s >= 8 || r < 0) && (s = -1), this.getLevel(e, t.up()) >= 0)) {
					let n = this.getLevel(e, t.up());
					s = n >= 8 ? n : n + 8;
				}
				if (this.adjacentSourceBlocks >= 2 && this.material == R.water) {
					let n = e.getBlockState(t.down());
					(n.getBlock().material.isSolid() ||
						(n.getBlock().material == this.material &&
							n.getProp(`level`) == 0)) &&
						(s = 0);
				}
				this.material == R.lava &&
					i < 8 &&
					s < 8 &&
					s > i &&
					Math.random() > 0.75 &&
					(o *= 4),
					s == i
						? this.placeStaticBlock(e, t, n)
						: ((i = s),
							s < 0
								? e.setAir(t)
								: ((n = n.withState(`level`, s)),
									e.setBlockState(t, n, 2),
									e.scheduleUpdate(t, this, o),
									e.notifyNeighborsOfStateChange(t, this)));
			} else this.placeStaticBlock(e, t, n);
			let s = e.getBlockState(t.down());
			if (this.canFlowInto(e, t.down(), s)) {
				if (
					this.material == R.lava &&
					e.getBlockState(t.down()).getBlock().material == R.water
				) {
					e.setBlockState(t.down(), G.stone.defaultState),
						this.triggerMixEffects(e, t.down());
					return;
				}
				i >= 8
					? this.tryFlowInto(e, t, t.down(), s, i)
					: this.tryFlowInto(e, t, t.down(), s, i + 8);
			} else if (i >= 0 && (i == 0 || this.isBlocked(e, t.down(), s))) {
				let n = this.getPossibleFlowDirections(e, t),
					r = i + a;
				if ((i >= 8 && (r = 1), r >= 8)) return;
				for (let i of n)
					this.tryFlowInto(e, t, t.offset(i), e.getBlockState(t.offset(i)), r);
			}
		}
		tryFlowInto(e, t, n, r, i) {
			if (this.canFlowInto(e, n, r)) {
				if (e.isServer) {
					let r = new Yoe(new _f(e.getBlockState(t), e, t), n);
					if ((e.handleEvent(r), r.cancelled)) return;
				}
				r.block.isAir() ||
					(this.material == R.lava
						? this.triggerMixEffects(e, n)
						: r.block.dropBlockAsItem(e, n, r, 0)),
					e.setBlockState(n, this.defaultState.withState(`level`, i), 3);
			}
		}
		func_176374_a(e, t, n, r) {
			let i = 1e3;
			for (let a of Qd.getHorizontal())
				if (a != r) {
					let r = t.offset(a),
						o = e.getBlockState(r);
					if (
						!this.isBlocked(e, r, o) &&
						(o.block.material != this.material || o.getProp(`level`) > 0)
					) {
						if (!this.isBlocked(e, r.down(), o)) return n;
						if (n < 4) {
							let t = this.func_176374_a(e, r, n + 1, a.getOpposite());
							t < i && (i = t);
						}
					}
				}
			return i;
		}
		getPossibleFlowDirections(e, t) {
			let n = 1e3,
				r = new Set();
			for (let i of Qd.getHorizontal()) {
				let a = t.offset(i),
					o = e.getBlockState(a);
				if (
					!this.isBlocked(e, a, o) &&
					(o.block.material != this.material || o.getProp(`level`) > 0)
				) {
					let t;
					(t = this.isBlocked(e, a.down(), e.getBlockState(a.down()))
						? this.func_176374_a(e, a, 1, i.getOpposite())
						: 0),
						t < n && r.clear(),
						t <= n && (r.add(i), (n = t));
				}
			}
			return r;
		}
		isBlocked(e, t, n) {
			let r = e.getBlockState(t).block;
			return !(r instanceof Qp) && !r.name.includes(`sign`) && r != G.ladder
				? r.material.blocksMovement()
				: !0;
		}
		checkAdjacentBlock(e, t, n) {
			let r = this.getLevel(e, t);
			return r < 0
				? n
				: (r == 0 && ++this.adjacentSourceBlocks,
					r >= 8 && (r = 0),
					n >= 0 && r >= n ? n : r);
		}
		canFlowInto(e, t, n) {
			let r = n.block.material;
			return r != this.material && r != R.lava && !this.isBlocked(e, t, n);
		}
		onBlockAdded(e, t, n) {
			this.checkForMixing(e, t, n) ||
				e.scheduleUpdate(t, this, this.tickRate(e)),
				n.getProp(`level`) === 0 && (this.needsRandomTick = !1);
		}
		tickRate(e) {
			return this.material == R.water ? 5 : this.material == R.lava ? 30 : 0;
		}
		static {
			this.soundPos = new E();
		}
		randomDisplayTick(t, n, r) {
			let i = n.x,
				a = n.y,
				o = n.z;
			if (this.material == R.water) {
				let n = r.getProp(`level`);
				n > 0 && n < 8
					? H(64) === 0 &&
						(e.soundPos.set(i + 0.5, a + 0.5, o + 0.5),
						t.playSoundAtPosition(
							`liquid.water`,
							Math.random() * 0.25 + 0.75,
							Math.random() * 1 + 0.5,
							e.soundPos,
						))
					: H(10) == 0 &&
						t.spawnParticle(
							L.SUSPENDED,
							i + Math.random(),
							a + Math.random(),
							o + Math.random(),
							0,
							0,
							0,
							0,
						);
			}
			if (
				this.material == R.lava &&
				t.getBlockState(n.up()).getBlock().material == R.air &&
				!t.getBlockState(n.up()).getBlock().opaqueCube
			) {
				if (H(100) == 0) {
					let n = i + Math.random(),
						r = a + this.bbox.max.y,
						s = o + Math.random();
					t.spawnParticle(L.LAVA, n, r, s, 0, 0, 0, 0),
						e.soundPos.set(n, r, s),
						t.playSoundAtPosition(
							`liquid.lavapop`,
							0.2 + Math.random() * 0.2,
							0.9 + Math.random() * 0.15,
							e.soundPos,
						);
				}
				H(200) == 0 &&
					(e.soundPos.set(i, a, o),
					t.playSoundAtPosition(
						`liquid.lava`,
						0.2 + Math.random() * 0.2,
						0.9 + Math.random() * 0.15,
						e.soundPos,
					));
			}
			if (H(10) == 0 && qm.doesBlockHaveSolidTopSurface(t, n.down())) {
				let e = t.getBlockState(n.down(2)).getBlock().material;
				if (!e.blocksMovement() && !e.isLiquid()) {
					let e = i + Math.random(),
						n = a - 1.05,
						r = o + Math.random();
					this.material == R.water
						? t.spawnParticle(L.DRIP_WATER, e, n, r, 0, 0, 0, 0)
						: t.spawnParticle(L.DRIP_LAVA, e, n, r, 0, 0, 0, 0);
				}
			}
		}
	},
	em = class e extends Xp {
		constructor(e, t, n, r, i = !1) {
			super(i ? e : `${e}_slab`, t, n),
				(this.type = e),
				(this.doubleModel = r ?? e);
		}
		supportsDouble() {
			return !0;
		}
		getModel(e) {
			return e.properties.type == `bottom`
				? new V(this.name)
				: e.properties.type == `top`
					? new V(this.name + `_top`)
					: new V(this.doubleModel);
		}
		getQuantityDrop(e, t) {
			return e.properties.type == `double` ? 2 : 1;
		}
		canPlaceBlockAt(t, n) {
			let r = t.getBlockState(n).getBlock();
			return r instanceof e && r.name === this.name && this.supportsDouble()
				? !0
				: super.canPlaceBlockAt(t, n);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			let c = `bottom`;
			return (
				n === F.UP ? (c = `bottom`) : (n === F.DOWN || i > 0.5) && (c = `top`),
				this.defaultState.withState(`type`, c)
			);
		}
		getBoundingBox(e) {
			return (
				e.properties.type == `top`
					? this.setBlockBounds(0, 0.5, 0, 1, 1, 1)
					: e.properties.type == `bottom`
						? this.setBlockBounds(0, 0, 0, 1, 0.5, 1)
						: this.setBlockBounds(0, 0, 0, 1, 1, 1),
				this.bbox
			);
		}
		isFullCube(e) {
			return e.getProp(`type`) === `double`;
		}
		hasItemForm() {
			return !0;
		}
		useDefaultItemForm() {
			return !1;
		}
		getCollisionBoundingBox(e, t, n) {
			return (
				n.properties.type == `top`
					? this.setBlockBounds(0, 0.5, 0, 1, 1, 1)
					: n.properties.type == `bottom`
						? this.setBlockBounds(0, 0, 0, 1, 0.5, 1)
						: this.setBlockBounds(0, 0, 0, 1, 1, 1),
				super.getCollisionBoundingBox(e, t, n)
			);
		}
	};
function tm(e, t, n = 0, r = e.length - 1) {
	let i = Math.floor((n + r) / 2);
	return t === e[i]
		? i
		: n >= r
			? -1
			: t < e[i]
				? tm(e, t, n, i - 1)
				: tm(e, t, i + 1, r);
}
var nm = class e extends Xp {
	static {
		this.map = [
			[4, 5],
			[5, 7],
			[6, 7],
			[4, 6],
			[0, 1],
			[1, 3],
			[2, 3],
			[0, 2],
		];
	}
	constructor(e, t, n, r = !1) {
		super(r ? e : `${e}_stairs`, t, n), (this.type = `stairs`);
	}
	shapeModel(e) {
		let t = this.name;
		switch (e) {
			case `inner_left`:
			case `inner_right`:
				t += `_inner`;
				break;
			case `outer_left`:
			case `outer_right`:
				t += `_outer`;
		}
		return new V(t);
	}
	getModel(e) {
		e ||= this.defaultState;
		let t = e.getProp(`shape`),
			n = e.getProp(`facing`),
			r = e.getProp(`half`),
			i = this.shapeModel(t).withUVLock();
		switch (
			(r === `top`
				? ((i = i.rotate(Math.PI, P.X)),
					t.includes(`right`) && (i = i.rotate(Math.PI / 2, P.Y)))
				: t.includes(`left`) && (i = i.rotate(-Math.PI / 2, P.Y)),
			n)
		) {
			case F.NORTH:
				return i.rotate(-Math.PI / 2, P.Y);
			case F.SOUTH:
				return i.rotate(Math.PI / 2, P.Y);
			case F.WEST:
				return i.rotate(Math.PI, P.Y);
			case F.EAST:
				return i;
		}
	}
	getStateForPlacement(e, t, n, r, i, a, o, s) {
		let c = s.getHorizontalDirection(),
			l = c.directionVec,
			u = e.getBlockState(new I(t.x + l.x, t.y, t.z + l.z)),
			d = e.getBlockState(new I(t.x - l.x, t.y, t.z - l.z)),
			f = `straight`;
		if (u.getBlock().type == `stairs`) {
			let e = u.getProp(`facing`),
				t = F.toVector(e);
			Math.abs(l.x) != Math.abs(t.x) &&
				Math.abs(l.z) != Math.abs(t.z) &&
				(f = t.cross(l).y > 0 ? `outer_right` : `outer_left`);
		} else if (d.getBlock().type == `stairs`) {
			let e = d.getProp(`facing`),
				t = F.toVector(e);
			Math.abs(l.x) != Math.abs(t.x) &&
				Math.abs(l.z) != Math.abs(t.z) &&
				(f = t.cross(l).y > 0 ? `inner_right` : `inner_left`);
		}
		let p;
		return (
			(p = n === F.UP ? `bottom` : n === F.DOWN || i > 0.5 ? `top` : `bottom`),
			this.defaultState
				.withState(`facing`, c)
				.withState(`half`, p)
				.withState(`shape`, f)
		);
	}
	getBoundingBox(e) {
		return this.setBlockBounds(0, 0, 0, 1, 1, 1), this.bbox;
	}
	setBlockBoundsBasedOnState(e, t) {
		this.hasRaytraced
			? this.setBlockBounds(
					0.5 * (this.rayTracePass % 2),
					0.5 * ((this.rayTracePass / 4) % 2),
					0.5 * ((this.rayTracePass / 2) % 2),
					0.5 + 0.5 * (this.rayTracePass % 2),
					0.5 + 0.5 * ((this.rayTracePass / 4) % 2),
					0.5 + 0.5 * ((this.rayTracePass / 2) % 2),
				)
			: this.setBlockBounds(0, 0, 0, 1, 1, 1);
	}
	setBaseCollisionBounds(e, t) {
		e.getBlockState(t).getProp(`half`) == `top`
			? this.setBlockBounds(0, 0.5, 0, 1, 1, 1)
			: this.setBlockBounds(0, 0, 0, 1, 0.5, 1);
	}
	static isBlockStairs(t) {
		return t instanceof e;
	}
	static isSameStair(t, n, r) {
		let i = t.getBlockState(n),
			a = i.getBlock();
		return (
			e.isBlockStairs(a) &&
			i.getProp(`half`) == r.getProp(`half`) &&
			i.getProp(`facing`) == r.getProp(`facing`)
		);
	}
	func_176307_f(t, n) {
		let r = t.getBlockState(n),
			i = r.getProp(`facing`),
			a = r.getProp(`half`),
			o = a == `top`;
		if (i == F.EAST) {
			let i = t.getBlockState(n.east()),
				s = i.getBlock();
			if (e.isBlockStairs(s) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				if (a == F.NORTH && !e.isSameStair(t, n.south(), r)) return o ? 1 : 2;
				if (a == F.SOUTH && !e.isSameStair(t, n.north(), r)) return o ? 2 : 1;
			}
		} else if (i == F.WEST) {
			let i = t.getBlockState(n.west()),
				s = i.getBlock();
			if (e.isBlockStairs(s) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				if (a == F.NORTH && !e.isSameStair(t, n.south(), r)) return o ? 2 : 1;
				if (a == F.SOUTH && !e.isSameStair(t, n.north(), r)) return o ? 1 : 2;
			}
		} else if (i == F.SOUTH) {
			let i = t.getBlockState(n.south()),
				s = i.getBlock();
			if (e.isBlockStairs(s) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				if (a == F.WEST && !e.isSameStair(t, n.east(), r)) return o ? 2 : 1;
				if (a == F.EAST && !e.isSameStair(t, n.west(), r)) return o ? 1 : 2;
			}
		} else if (i == F.NORTH) {
			let i = t.getBlockState(n.north()),
				s = i.getBlock();
			if (e.isBlockStairs(s) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				if (a == F.WEST && !e.isSameStair(t, n.east(), r)) return o ? 1 : 2;
				if (a == F.EAST && !e.isSameStair(t, n.west(), r)) return o ? 2 : 1;
			}
		}
		return 0;
	}
	func_176305_g(t, n) {
		let r = t.getBlockState(n),
			i = r.getProp(`facing`),
			a = r.getProp(`half`),
			o = a == `top`;
		if (i == F.EAST) {
			let i = t.getBlockState(n.west()),
				s = i.getBlock();
			if (e.isBlockStairs(s) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				if (a == F.NORTH && !e.isSameStair(t, n.north(), r)) return o ? 1 : 2;
				if (a == F.SOUTH && !e.isSameStair(t, n.south(), r)) return o ? 2 : 1;
			}
		} else if (i == F.WEST) {
			let i = t.getBlockState(n.east()),
				s = i.getBlock();
			if (e.isBlockStairs(s) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				if (a == F.NORTH && !e.isSameStair(t, n.north(), r)) return o ? 2 : 1;
				if (a == F.SOUTH && !e.isSameStair(t, n.south(), r)) return o ? 1 : 2;
			}
		} else if (i == F.SOUTH) {
			let i = t.getBlockState(n.north()),
				s = i.getBlock();
			if (e.isBlockStairs(s) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				if (a == F.WEST && !e.isSameStair(t, n.west(), r)) return o ? 2 : 1;
				if (a == F.EAST && !e.isSameStair(t, n.east(), r)) return o ? 1 : 2;
			}
		} else if (i == F.NORTH) {
			let i = t.getBlockState(n.south()),
				s = i.getBlock();
			if (e.isBlockStairs(s) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				if (a == F.WEST && !e.isSameStair(t, n.west(), r)) return o ? 1 : 2;
				if (a == F.EAST && !e.isSameStair(t, n.east(), r)) return o ? 2 : 1;
			}
		}
		return 0;
	}
	func_176306_h(t, n) {
		let r = t.getBlockState(n),
			i = r.getProp(`facing`),
			a = r.getProp(`half`),
			o = a == `top`,
			s = 0.5,
			c = 1;
		o && ((s = 0), (c = 0.5));
		let l = 0,
			u = 1,
			d = 0,
			f = 0.5,
			p = !0;
		if (i == F.EAST) {
			(l = 0.5), (f = 1);
			let i = t.getBlockState(n.east()),
				o = i.getBlock();
			if (e.isBlockStairs(o) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				a == F.NORTH && !e.isSameStair(t, n.south(), r)
					? ((f = 0.5), (p = !1))
					: a == F.SOUTH &&
						!e.isSameStair(t, n.north(), r) &&
						((d = 0.5), (p = !1));
			}
		} else if (i == F.WEST) {
			(u = 0.5), (f = 1);
			let i = t.getBlockState(n.west()),
				o = i.getBlock();
			if (e.isBlockStairs(o) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				a == F.NORTH && !e.isSameStair(t, n.south(), r)
					? ((f = 0.5), (p = !1))
					: a == F.SOUTH &&
						!e.isSameStair(t, n.north(), r) &&
						((d = 0.5), (p = !1));
			}
		} else if (i == F.SOUTH) {
			(d = 0.5), (f = 1);
			let i = t.getBlockState(n.south()),
				o = i.getBlock();
			if (e.isBlockStairs(o) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				a == F.WEST && !e.isSameStair(t, n.east(), r)
					? ((u = 0.5), (p = !1))
					: a == F.EAST &&
						!e.isSameStair(t, n.west(), r) &&
						((l = 0.5), (p = !1));
			}
		} else if (i == F.NORTH) {
			let i = t.getBlockState(n.north()),
				o = i.getBlock();
			if (e.isBlockStairs(o) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				a == F.WEST && !e.isSameStair(t, n.east(), r)
					? ((u = 0.5), (p = !1))
					: a == F.EAST &&
						!e.isSameStair(t, n.west(), r) &&
						((l = 0.5), (p = !1));
			}
		}
		return this.setBlockBounds(l, s, d, u, c, f), p;
	}
	func_176304_i(t, n) {
		let r = t.getBlockState(n),
			i = r.getProp(`facing`),
			a = r.getProp(`half`),
			o = a == `top`,
			s = 0.5,
			c = 1;
		o && ((s = 0), (c = 0.5));
		let l = 0,
			u = 0.5,
			d = 0.5,
			f = 1,
			p = !1;
		if (i == F.EAST) {
			let i = t.getBlockState(n.west()),
				o = i.getBlock();
			if (e.isBlockStairs(o) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				a == F.NORTH && !e.isSameStair(t, n.north(), r)
					? ((d = 0), (f = 0.5), (p = !0))
					: a == F.SOUTH &&
						!e.isSameStair(t, n.south(), r) &&
						((d = 0.5), (f = 1), (p = !0));
			}
		} else if (i == F.WEST) {
			let i = t.getBlockState(n.east()),
				o = i.getBlock();
			if (e.isBlockStairs(o) && a == i.getProp(`half`)) {
				(l = 0.5), (u = 1);
				let a = i.getProp(`facing`);
				a == F.NORTH && !e.isSameStair(t, n.north(), r)
					? ((d = 0), (f = 0.5), (p = !0))
					: a == F.SOUTH &&
						!e.isSameStair(t, n.south(), r) &&
						((d = 0.5), (f = 1), (p = !0));
			}
		} else if (i == F.SOUTH) {
			let i = t.getBlockState(n.north()),
				o = i.getBlock();
			if (e.isBlockStairs(o) && a == i.getProp(`half`)) {
				(d = 0), (f = 0.5);
				let a = i.getProp(`facing`);
				a == F.WEST && !e.isSameStair(t, n.west(), r)
					? (p = !0)
					: a == F.EAST &&
						!e.isSameStair(t, n.east(), r) &&
						((l = 0.5), (u = 1), (p = !0));
			}
		} else if (i == F.NORTH) {
			let i = t.getBlockState(n.south()),
				o = i.getBlock();
			if (e.isBlockStairs(o) && a == i.getProp(`half`)) {
				let a = i.getProp(`facing`);
				a == F.WEST && !e.isSameStair(t, n.west(), r)
					? (p = !0)
					: a == F.EAST &&
						!e.isSameStair(t, n.east(), r) &&
						((l = 0.5), (u = 1), (p = !0));
			}
		}
		return p && this.setBlockBounds(l, s, d, u, c, f), p;
	}
	addCollisionBoxesToList(e, t, n, r, i, a) {
		this.setBaseCollisionBounds(e, t),
			super.addCollisionBoxesToList(e, t, n, r, i, a);
		let o = this.func_176306_h(e, t);
		super.addCollisionBoxesToList(e, t, n, r, i, a),
			o &&
				this.func_176304_i(e, t) &&
				super.addCollisionBoxesToList(e, t, n, r, i, a),
			this.setBlockBounds(0, 0, 0, 1, 1, 1);
	}
	collisionRayTrace(t, n, r, i) {
		let a = Array(8),
			o = t.getBlockState(n),
			s = o.getProp(`facing`).getHorizontalIndex(),
			c = o.getProp(`half`) == `top`,
			l = e.map[s + (c ? 4 : 0)];
		this.hasRaytraced = !0;
		for (let e = 0; e < 8; ++e)
			(this.rayTracePass = e),
				tm(l, e) < 0 && (a[e] = super.collisionRayTrace(t, n, r, i));
		for (let e of l) a[e] = null;
		let u = null,
			d = 0;
		for (let e of a)
			if (e != null) {
				let t = e.hitVec.distanceToSquared(i);
				t > d && ((u = e), (d = t));
			}
		return u;
	}
	getInventoryModel() {
		return new V(this.name).withUVLock().rotate(Math.PI, P.Y);
	}
};
function rm(e) {
	let t;
	try {
		t = Wd(Vd(Bd(e.toNBT())));
	} catch {
		return null;
	}
	if (!t || !Array.isArray(t.Items)) return null;
	let n = { id: t.id, Items: t.Items };
	try {
		if (JSON.stringify(n).length > 32768) return null;
	} catch {
		return null;
	}
	return n;
}
function ice(e) {
	return (
		typeof e == `object` && !!e && Array.isArray(e.Items) && e.Items.length > 0
	);
}
function ace(e, t, n) {
	if (!ice(n)) return !1;
	try {
		if (JSON.stringify(n).length > 32768) return !1;
	} catch {
		return !1;
	}
	let r = e.getTileEntity(t);
	if (!r || typeof n.id != `string` || n.id !== r.name) return !1;
	let i = r.getSizeInventory?.();
	if (!i || i <= 0) return !1;
	let a = new Set(),
		o = [];
	for (let e of n.Items) {
		if (typeof e != `object` || !e) continue;
		let t = Number(e.Slot);
		if (!Number.isInteger(t) || t < 0 || t >= i || a.has(t)) continue;
		let n = Math.floor(Number(e.Count));
		if (!Number.isFinite(n) || n <= 0 || typeof e.id != `string`) continue;
		a.add(t);
		let r = {
			Slot: t,
			id: e.id,
			Count: Math.min(n, 64),
			durability: Number(e.durability) || 0,
		};
		e.tag != null && typeof e.tag == `object` && (r.tag = e.tag), o.push(r);
	}
	return o.length === 0
		? !1
		: (r.readFromNBT({ id: r.name, x: t.x, y: t.y, z: t.z, Items: o }),
			r.markDirty(),
			!0);
}
var im = class e extends Wu {
		constructor(e, t) {
			super(t ?? e.name), (this.block = e);
		}
		isItemBlock() {
			return !0;
		}
		getTextureName(e) {
			return this.block.getItemTexture() || super.getTextureName(e);
		}
		drawAsBlock() {
			return !this.block.getItemTexture();
		}
		heldDisplaySize() {
			return this.drawAsBlock() ? 0.25 : 0.5;
		}
		onItemUse(t, n, r, i, a, o, s, c) {
			if (
				(r.getBlockState(i).getBlock().isReplaceable || (i = i.offset(a)),
				t.stackSize == 0)
			)
				return !1;
			if (n.canPlayerEdit()) {
				let l = this.block.getStateForPlacement(r, i, a, o, s, c, 0, n);
				if (!l)
					return (
						S.error(
							`onBlockPlaced returned null blockState for block ${this.block.name}`,
						),
						!1
					);
				if (!r.canBlockBePlaced(l, i, !1, n)) return !1;
				if (r.setBlockState(i, l, 3)) {
					let a = r.getBlockState(i);
					a.getBlock().equals(this.block) &&
						(e.setTileEntityNBT(r, n, i, t),
						this.block.onBlockPlacedBy(r, i, a, n, t)),
						r.playPlaceSoundAtPositionClientSidePredicted(
							this.block.sound,
							i.toVec3(),
							n,
						),
						n.abilities.creative || t.stackSize--;
				}
				return !0;
			} else return !1;
		}
		canPlaceBlockOnSide(e, t, n, r, i) {
			let a = e.getBlockState(t).getBlock();
			a.equals(G.snow) ? (n = F.UP) : a.isReplaceable || (t = t.offset(n));
			let o = i.item.block.getStateForPlacement(e, t, n, 0, 0, 0, 0, r);
			return e.canBlockBePlaced(o, t, !1, r);
		}
		getBlockForm() {
			return this.block;
		}
		static setTileEntityNBT(e, t, n, r) {
			if (!e.isServer) return !1;
			let i = r.data?.BlockEntityTag;
			if (typeof i == `string`)
				try {
					i = JSON.parse(i);
				} catch {
					return !1;
				}
			return ace(e, n, i) ? (e.markTileEntityForUpdate(n), !0) : !1;
		}
		updateItemStackNBT(e) {
			if (typeof e?.BlockEntityTag == `string`)
				try {
					e.BlockEntityTag = JSON.parse(e.BlockEntityTag);
				} catch {
					delete e.BlockEntityTag;
				}
			return !1;
		}
		showInCreativeMenu(e = !1) {
			return this.block.showInCreativeMenu(e);
		}
	},
	am = class extends Xp {
		constructor(e) {
			super(`${e}_fence_gate`, R.solidTransparent, z.wood);
		}
		getModel(e) {
			let t = e.getProp(`facing`),
				n = new V(e.getProp(`open`) ? this.name + `_open` : this.name);
			switch (t) {
				case F.NORTH:
					return n;
				case F.SOUTH:
					return n.rotate(Math.PI, P.Y);
				case F.WEST:
					return n.rotate(Math.PI / 2, P.Y);
				case F.EAST:
					return n.rotate(-Math.PI / 2, P.Y);
			}
		}
		canPlaceBlockAt(e, t) {
			return e.getBlockState(t.down()).block.material.isSolid()
				? super.canPlaceBlockAt(e, t)
				: !1;
		}
		getCollisionBoundingBox(e, t, n) {
			return n.getProp(`open`)
				? null
				: n.getProp(`facing`).getAxis() == P.Z
					? new rr(
							new E(t.x, t.y, t.z + 0.375),
							new E(t.x + 1, t.y + 1.5, t.z + 0.625),
						)
					: new rr(
							new E(t.x + 0.375, t.y, t.z),
							new E(t.x + 0.625, t.y + 1.5, t.z + 1),
						);
		}
		setBlockBoundsBasedOnState(e, t) {
			e.getBlockState(t).getProp(`facing`).getAxis() == P.Z
				? this.setBlockBounds(0, 0, 0.375, 1, 1, 0.625)
				: this.setBlockBounds(0.375, 0, 0, 0.625, 1, 1);
		}
		isPassable(e, t) {
			return e.getBlockState(t).getProp(`open`);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState
				.withState(`facing`, s.GPUPwaAqwvCAmzcffXn())
				.withState(`open`, !1)
				.withState(`powered`, !1)
				.withState(`in_wall`, !1);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (n.getProp(`open`))
				(n = n.withState(`open`, !1)), e.setBlockState(t, n, 2);
			else {
				let i = r.getHorizontalDirection();
				n.getProp(`facing`) == i && (n = n.withState(`facing`, i)),
					(n = n.withState(`open`, !0)),
					e.setBlockState(t, n, 2);
			}
			return (
				e.playSoundAtPositionClientSidePredicted(
					n.getProp(`open`) ? `random.door_open` : `random.door_close`,
					1,
					Math.random() * 0.1 + 0.9,
					t.toVec3(),
					r,
				),
				!0
			);
		}
		onNeighborBlockChange(e, t, n, r) {
			if (e.isServer) {
				let i = e.isBlockPowered(t);
				(i || r.canProvidePower()) &&
					(i && !n.getProp(`open`) && !n.getProp(`powered`)
						? e.setBlockState(
								t,
								n.withState(`open`, !0).withState(`powered`, !0),
								2,
							)
						: !i && n.getProp(`open`) && n.getProp(`powered`)
							? e.setBlockState(
									t,
									n.withState(`open`, !1).withState(`powered`, !1),
									2,
								)
							: i != n.getProp(`powered`) &&
								e.setBlockState(t, n.withState(`powered`, i), 2));
			}
		}
		shouldSideBeRendered(e, t, n) {
			return !0;
		}
	},
	om = class extends Xp {
		constructor(e) {
			let t = e === `hell_brick` ? z.stone : z.wood;
			super(`${e}_fence`, R.solidTransparent, t),
				(this.type = `fence`),
				(this.hasActualState = !0);
		}
		getModel(e) {
			let t = `${this.name}_side`,
				n = new V(`${this.name}_post`),
				r = { north: 0, east: Math.PI / 2, south: Math.PI, west: -Math.PI / 2 };
			for (let i in r)
				if (e.getProp(i)) {
					let e = new V(t).rotate(r[i], P.Y);
					n = n.merge(e);
				}
			return n;
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			n = this.getActualState(n, e, t);
			let o = n.getProp(`north`),
				s = n.getProp(`south`),
				c = n.getProp(`west`),
				l = n.getProp(`east`),
				u = 0.375,
				d = 0.625,
				f = 0.375,
				p = 0.625;
			o && (f = 0),
				s && (p = 1),
				(o || s) &&
					(this.setBlockBounds(u, 0, f, d, 1.5, p),
					super.addCollisionBoxesToList(e, t, n, r, i, a)),
				(f = 0.375),
				(p = 0.625),
				c && (u = 0),
				l && (d = 1),
				(c || l || (!o && !s)) &&
					(this.setBlockBounds(u, 0, f, d, 1.5, p),
					super.addCollisionBoxesToList(e, t, n, r, i, a)),
				o && (f = 0),
				s && (p = 1),
				this.setBlockBounds(u, 0, f, d, 1, p);
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = this.getActualState(e.getBlockState(t), e, t),
				r = n.getProp(`north`),
				i = n.getProp(`south`),
				a = n.getProp(`west`),
				o = n.getProp(`east`),
				s = 0.375,
				c = 0.625,
				l = 0.375,
				u = 0.625;
			r && (l = 0),
				i && (u = 1),
				a && (s = 0),
				o && (c = 1),
				this.setBlockBounds(s, 0, l, c, 1, u);
		}
		isPassable(e, t) {
			return !1;
		}
		canConnectTo(e, t) {
			let n = e.getBlockState(t),
				r = n.block;
			return r === G.barrier
				? !1
				: !!(
						(r.material.isOpaque() && r.isFullCube(n)) ||
						r === this ||
						r instanceof am
					);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return !1;
		}
		getActualState(e, t, n) {
			return e
				.withState(`north`, this.canConnectTo(t, n.north()))
				.withState(`east`, this.canConnectTo(t, n.east()))
				.withState(`south`, this.canConnectTo(t, n.south()))
				.withState(`west`, this.canConnectTo(t, n.west()));
		}
		getBlockStateWithConnections(e, t) {
			return this.getActualState(this.defaultState, e, t);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.getBlockStateWithConnections(e, t);
		}
		onNeighborBlockChange(e, t, n, r) {
			e.setBlockState(t, this.getBlockStateWithConnections(e, t), 0);
		}
		getInventoryModel() {
			return new V(`${this.name}_inventory`);
		}
	},
	sm = class extends Xp {
		constructor(e, t, n) {
			super(e, t, n), this.setBlockBounds(0, 0, 0, 1, 1, 1);
		}
		getModel(e) {
			let t = e.getProp(`half`),
				n = e.getProp(`open`),
				r = e.getProp(`facing`),
				i = t === `top` ? this.name + `_top` : this.name + `_bottom`,
				a = n ? new V(this.name + `_open`) : new V(i);
			switch (r) {
				case F.NORTH:
					return a;
				case F.SOUTH:
					return a.rotate(Math.PI, P.Y);
				case F.WEST:
					return a.rotate(-Math.PI / 2, P.Y);
				case F.EAST:
					return a.rotate(Math.PI / 2, P.Y);
			}
		}
		isPassable(e, t) {
			return !e.getBlockState(t).getProp(`open`);
		}
		getSelectedBoundingBox(e, t) {
			return (
				this.setBlockBoundsBasedOnState(e, t),
				super.getSelectedBoundingBox(e, t)
			);
		}
		getCollisionBoundingBox(e, t, n) {
			return (
				this.setBlockBoundsBasedOnState(e, t),
				super.getCollisionBoundingBox(e, t, n)
			);
		}
		setBlockBoundsBasedOnState(e, t) {
			this.setBounds(e.getBlockState(t));
		}
		setBlockBoundsForItemRender() {
			this.setBlockBounds(0, 0.40625, 0, 1, 0.59375, 1);
		}
		setBounds(e) {
			if (e.getBlock().equals(this)) {
				let t = e.getProp(`half`) == `top`,
					n = e.getProp(`open`),
					r = e.getProp(`facing`);
				t
					? this.setBlockBounds(0, 0.8125, 0, 1, 1, 1)
					: this.setBlockBounds(0, 0, 0, 1, 0.1875, 1),
					n &&
						(r == F.NORTH && this.setBlockBounds(0, 0, 0.8125, 1, 1, 1),
						r == F.SOUTH && this.setBlockBounds(0, 0, 0, 1, 1, 0.1875),
						r == F.WEST && this.setBlockBounds(0.8125, 0, 0, 1, 1, 1),
						r == F.EAST && this.setBlockBounds(0, 0, 0, 0.1875, 1, 1));
			}
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return this.name == `iron_trapdoor`
				? !0
				: ((n = n.withState(`open`, !n.getProp(`open`))),
					e.setBlockState(t, n, 2),
					!0);
		}
		onNeighborBlockChange(e, t, n, r) {
			if (e.isServer) {
				let i = e.isBlockPowered(t);
				(i || r.canProvidePower()) &&
					n.getProp(`open`) != i &&
					e.setBlockState(t, n.withState(`open`, i), 2);
			}
		}
		collisionRayTrace(e, t, n, r) {
			return (
				this.setBlockBoundsBasedOnState(e, t),
				super.collisionRayTrace(e, t, n, r)
			);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			let c = this.defaultState.withState(`open`, !1);
			return (
				(c = n.getAxis().isHorizontal()
					? c
							.withState(`facing`, n)
							.withState(`half`, i > 0.5 ? `top` : `bottom`)
					: c
							.withState(`facing`, s.getHorizontalDirection().getOpposite())
							.withState(`half`, n === F.UP ? `bottom` : `top`)),
				c
			);
		}
		static getFacing(e) {
			switch (e & 3) {
				case 0:
					return F.NORTH;
				case 1:
					return F.SOUTH;
				case 2:
					return F.WEST;
				default:
					return F.EAST;
			}
		}
		static getMetaForFacing(e) {
			switch (e) {
				case F.NORTH:
					return 0;
				case F.SOUTH:
					return 1;
				case F.WEST:
					return 2;
				case F.EAST:
				default:
					return 3;
			}
		}
		getInventoryModel() {
			return new V(`${this.name}_bottom`);
		}
	},
	cm = class extends Xp {
		constructor(e) {
			super(e + `_wall`, R.solidTransparent, z.stone),
				(this.hasActualState = !0);
		}
		getModel(e) {
			let t = `${this.name}_side`,
				n = new V(this.name + `_post`),
				r = { north: 0, east: Math.PI / 2, south: Math.PI, west: -Math.PI / 2 };
			for (let i in r)
				if (e.getProp(i) != `none`) {
					let e = new V(t).rotate(r[i], P.Y);
					n = n.merge(e);
				}
			return n;
		}
		isPassable(e, t) {
			return !1;
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = this.getActualState(e.getBlockState(t), e, t),
				r = n.getProp(`north`) != `none`,
				i = n.getProp(`south`) != `none`,
				a = n.getProp(`west`) != `none`,
				o = n.getProp(`east`) != `none`,
				s = 0.25,
				c = 0.75,
				l = 0.25,
				u = 0.75,
				d = 1;
			r && (l = 0),
				i && (u = 1),
				a && (s = 0),
				o && (c = 1),
				r && i && !a && !o
					? ((d = 0.8125), (s = 0.3125), (c = 0.6875))
					: !r && !i && a && o && ((d = 0.8125), (l = 0.3125), (u = 0.6875)),
				this.setBlockBounds(s, 0, l, c, d, u);
		}
		getCollisionBoundingBox(e, t, n) {
			return (
				this.setBlockBoundsBasedOnState(e, t),
				(this.bbox.max.y = 1.5),
				super.getCollisionBoundingBox(e, t, n)
			);
		}
		canConnectTo(e, t) {
			let n = e.getBlockState(t),
				r = n.block;
			return r === G.barrier
				? `none`
				: (r.material.isOpaque() && r.isFullCube(n)) ||
						r === this ||
						r instanceof am
					? `low`
					: `none`;
		}
		getActualState(e, t, n) {
			return e
				.withState(`north`, this.canConnectTo(t, n.north()))
				.withState(`east`, this.canConnectTo(t, n.east()))
				.withState(`south`, this.canConnectTo(t, n.south()))
				.withState(`west`, this.canConnectTo(t, n.west()));
		}
		getBlockStateWithConnections(e, t) {
			return this.getActualState(this.defaultState, e, t);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.getBlockStateWithConnections(e, t);
		}
		onNeighborBlockChange(e, t, n, r) {
			e.setBlockState(t, this.getBlockStateWithConnections(e, t), 0);
		}
		getInventoryModel() {
			return new V(`${this.name}_inventory`);
		}
	},
	lm = class e {
		constructor(t, n, r) {
			(this.index = -1),
				(this.previous = null),
				(this.visited = !1),
				(this.x = t | 0),
				(this.y = n | 0),
				(this.z = r | 0),
				(this.hash = e.makeHash(t, n, r));
		}
		static makeHash(e, t, n) {
			return (
				(t & 255) |
				((e & 32767) << 8) |
				((n & 32767) << 24) |
				(e < 0 ? -Number.MIN_VALUE : 0) |
				(n < 0 ? 32768 : 0)
			);
		}
		distanceTo(e) {
			let t = e.x - this.x,
				n = e.y - this.y,
				r = e.z - this.z;
			return Math.sqrt(t * t + n * n + r * r);
		}
		distanceToSquared(e) {
			let t = e.x - this.x,
				n = e.y - this.y,
				r = e.z - this.z;
			return t * t + n * n + r * r;
		}
		equals(t) {
			if (t instanceof e) {
				let e = t;
				return (
					this.hash === e.hash &&
					this.x === e.x &&
					this.y === e.y &&
					this.z === e.z
				);
			} else return !1;
		}
		hashCode() {
			return this.hash;
		}
		isAssigned() {
			return this.index >= 0;
		}
	},
	oce = class {
		constructor() {
			this.pointMap = new Map();
		}
		initProcessor(e, t) {
			(this.blockaccess = e),
				this.pointMap.clear(),
				(this.entitySizeX = Math.floor(t.width + 1)),
				(this.entitySizeY = Math.floor(t.height + 1)),
				(this.entitySizeZ = Math.floor(t.width + 1));
		}
		postProcess() {}
		openPoint(e, t, n) {
			let r = lm.makeHash(e, t, n),
				i = this.pointMap.get(r);
			return i || ((i = new lm(e, t, n)), this.pointMap.set(r, i)), i;
		}
	},
	um = new I(0, 0, 0),
	sce = class e extends oce {
		constructor() {
			super();
		}
		initProcessor(e, t) {
			super.initProcessor(e, t), (this.shouldAvoidWater = this.avoidsWater);
		}
		postProcess() {
			super.postProcess(), (this.avoidsWater = this.shouldAvoidWater);
		}
		getPathPointTo(e) {
			let t;
			if (this.canSwim && e.inWater) {
				t = Math.floor(e.getEntityBoundingBox().min.y);
				let n = new I(Math.floor(e.pos.x), t, Math.floor(e.pos.z));
				for (
					let r = this.blockaccess.getBlockState(n).getBlock();
					r == G.water;
					r = this.blockaccess.getBlockState(n).getBlock()
				)
					++t, n.set(Math.floor(e.pos.x), t, Math.floor(e.pos.z));
				this.avoidsWater = !1;
			} else t = Math.floor(e.getEntityBoundingBox().min.y + 0.5);
			return this.openPoint(
				Math.floor(e.getEntityBoundingBox().min.x),
				t,
				Math.floor(e.getEntityBoundingBox().min.z),
			);
		}
		getPathPointToCoords(e, t, n, r) {
			return this.openPoint(
				Math.floor(t - e.width / 2),
				Math.floor(n),
				Math.floor(r - e.width / 2),
			);
		}
		findPathOptions(e, t, n, r, i) {
			let a = 0,
				o = 0;
			this.getVerticalOffset(t, n.x, n.y + 1, n.z) == 1 && (o = 1);
			let s = this.getSafePoint(t, n.x, n.y, n.z + 1, o),
				c = this.getSafePoint(t, n.x - 1, n.y, n.z, o),
				l = this.getSafePoint(t, n.x + 1, n.y, n.z, o),
				u = this.getSafePoint(t, n.x, n.y, n.z - 1, o);
			return (
				s != null && !s.visited && s.distanceTo(r) < i && (e[a++] = s),
				c != null && !c.visited && c.distanceTo(r) < i && (e[a++] = c),
				l != null && !l.visited && l.distanceTo(r) < i && (e[a++] = l),
				u != null && !u.visited && u.distanceTo(r) < i && (e[a++] = u),
				a
			);
		}
		getSafePoint(e, t, n, r, i) {
			let a = this.getVerticalOffset(e, t, n, r);
			if (a === 2) return this.openPoint(t, n, r);
			let o = null;
			if (
				(a === 1 && (o = this.openPoint(t, n, r)),
				o === null &&
					i > 0 &&
					a !== -3 &&
					a !== -4 &&
					this.getVerticalOffset(e, t, n + i, r) === 1 &&
					((o = this.openPoint(t, n + i, r)), (n += i)),
				o !== null)
			) {
				let i = 0;
				for (; n > 0; ) {
					let a = this.getVerticalOffset(e, t, n - 1, r);
					if (this.avoidsWater && a === -1) return null;
					if (a !== 1) break;
					if (
						++i >= e.CCkLDohhtEAlHBLj() ||
						(n--, (o = this.openPoint(t, n, r)), n <= 0)
					)
						return null;
				}
				if (this.getVerticalOffset(e, t, n, r) === -2) return null;
			}
			return o;
		}
		getVerticalOffset(t, n, r, i) {
			return e.verticalOffset(
				this.blockaccess,
				t,
				n,
				r,
				i,
				this.entitySizeX,
				this.entitySizeY,
				this.entitySizeZ,
				this.avoidsWater,
				this.canBreakDoors,
				this.canEnterDoors,
			);
		}
		static verticalOffset(e, t, n, r, i, a, o, s, c, l, u) {
			let d = !1;
			for (let f = n; f < n + a; ++f)
				for (let n = r; n < r + o; ++n)
					for (let r = i; r < i + s; ++r) {
						um.set(f, n, r);
						let i = e.getBlockState(um).getBlock();
						if (!i.isAir()) {
							if (i instanceof sm) d = !0;
							else if (i != G.water) {
								if (!u && i instanceof Qp && i.material == R.wood) return 0;
							} else {
								if (c) return -1;
								d = !0;
							}
							if (
								!i.isPassable(e, um) &&
								(!l || !(i instanceof Qp) || i.material != R.wood)
							) {
								if (i instanceof om || i instanceof am || i instanceof cm)
									return -3;
								if (i instanceof sm) return -4;
								if (i.material != R.lava) return 0;
								if (!t.inLava) return -2;
							}
						}
					}
			return d ? 2 : 1;
		}
		setEnterDoors(e) {
			this.canEnterDoors = e;
		}
		setBreakDoors(e) {
			this.canBreakDoors = e;
		}
		setAvoidsWater(e) {
			this.avoidsWater = e;
		}
		setCanSwim(e) {
			this.canSwim = e;
		}
		getEnterDoors() {
			return this.canEnterDoors;
		}
		getCanSwim() {
			return this.canSwim;
		}
		getAvoidsWater() {
			return this.avoidsWater;
		}
	};
function cce(e, t, n, r, i) {
	n.splice(r, i, ...e.slice(t, t + i));
}
var lce = class {
		constructor() {
			(this.pathPoints = Array(1024)), (this.count = 0);
		}
		addPoint(e) {
			if (e.index >= 0) throw Error(`OW KNOWS!`);
			if (this.count == this.pathPoints.length) {
				let e = Array(this.count << 1);
				cce(this.pathPoints, 0, e, 0, this.count), (this.pathPoints = e);
			}
			return (
				(this.pathPoints[this.count] = e),
				(e.index = this.count),
				this.sortBack(this.count++),
				e
			);
		}
		clearPath() {
			this.count = 0;
		}
		dequeue() {
			let e = this.pathPoints[0];
			return (
				(this.pathPoints[0] = this.pathPoints[--this.count]),
				(this.pathPoints[this.count] = null),
				this.count > 0 && this.sortForward(0),
				(e.index = -1),
				e
			);
		}
		changeDistance(e, t) {
			let n = e.distanceToTarget;
			(e.distanceToTarget = t),
				t < n ? this.sortBack(e.index) : this.sortForward(e.index);
		}
		sortBack(e) {
			let t = this.pathPoints[e],
				n,
				r = t.distanceToTarget;
			for (; e > 0; e = n) {
				n = (e - 1) >> 1;
				let t = this.pathPoints[n];
				if (r >= t.distanceToTarget) break;
				(this.pathPoints[e] = t), (t.index = e);
			}
			(this.pathPoints[e] = t), (t.index = e);
		}
		sortForward(e) {
			let t = this.pathPoints[e],
				n = t.distanceToTarget;
			for (;;) {
				let t = 1 + (e << 1),
					r = t + 1;
				if (t >= this.count) break;
				let i = this.pathPoints[t],
					a = i.distanceToTarget,
					o,
					s;
				if (
					(r >= this.count
						? ((o = null), (s = 1 / 0))
						: ((o = this.pathPoints[r]), (s = o.distanceToTarget)),
					a < s)
				) {
					if (a >= n) break;
					(this.pathPoints[e] = i), (i.index = e), (e = t);
				} else {
					if (s >= n) break;
					(this.pathPoints[e] = o), (o.index = e), (e = r);
				}
			}
			(this.pathPoints[e] = t), (t.index = e);
		}
		isPathEmpty() {
			return this.count == 0;
		}
	},
	uce = class {
		constructor(e) {
			(this.currentPathIndex = 0),
				(this.points = e),
				(this.pathLength = e.length);
		}
		incrementPathIndex() {
			++this.currentPathIndex;
		}
		isFinished() {
			return this.currentPathIndex >= this.pathLength;
		}
		getFinalPathPoint() {
			return this.pathLength > 0 ? this.points[this.pathLength - 1] : null;
		}
		getPathPointFromIndex(e) {
			return this.points[e];
		}
		getCurrentPathLength() {
			return this.pathLength;
		}
		setCurrentPathLength(e) {
			this.pathLength = e;
		}
		getCurrentPathIndex() {
			return this.currentPathIndex;
		}
		setCurrentPathIndex(e) {
			this.currentPathIndex = e;
		}
		getVectorFromIndex(e, t) {
			let n = this.points[t].x + Math.floor(e.width + 1) * 0.5,
				r = this.points[t].y;
			return new E(n, r, this.points[t].z + Math.floor(e.width + 1) * 0.5);
		}
		getPosition(e) {
			return this.getVectorFromIndex(e, this.currentPathIndex);
		}
		isSamePath(e) {
			if (e == null || e.points.length != this.points.length) return !1;
			for (let t = 0; t < this.points.length; ++t)
				if (
					this.points[t].x != e.points[t].x ||
					this.points[t].y != e.points[t].y ||
					this.points[t].z != e.points[t].z
				)
					return !1;
			return !0;
		}
		isDestinationSame(e) {
			let t = this.getFinalPathPoint();
			return t == null ? !1 : t.x == Math.floor(e.x) && t.z == Math.floor(e.z);
		}
	},
	dce = class e {
		static {
			this.MAX_NODE_EXPANSIONS = 32;
		}
		constructor(e) {
			(this.path = new lce()),
				(this.pathOptions = Array(32)),
				(this.nodeProcessor = e);
		}
		createEntityPathTo(e, t, n, r) {
			return this.createEntityPathToXYZ(
				e,
				t,
				n.pos.x,
				n.getEntityBoundingBox().min.y,
				n.pos.z,
				r,
			);
		}
		createEntityPathToTarget(e, t, n, r) {
			return this.createEntityPathToXYZ(
				e,
				t,
				n.x + 0.5,
				n.y + 0.5,
				n.z + 0.5,
				r,
			);
		}
		createEntityPathToXYZ(e, t, n, r, i, a) {
			this.path.clearPath(), this.nodeProcessor.initProcessor(e, t);
			let o = this.nodeProcessor.getPathPointTo(t),
				s = this.nodeProcessor.getPathPointToCoords(t, n, r, i),
				c = this.addToPath(t, o, s, a);
			return this.nodeProcessor.postProcess(), c;
		}
		addToPath(t, n, r, i) {
			(n.totalPathDistance = 0),
				(n.distanceToNext = n.distanceToSquared(r)),
				(n.distanceToTarget = n.distanceToNext),
				this.path.clearPath(),
				this.path.addPoint(n);
			let a = n,
				o = 0,
				s = Math.min(t.RiIffXrjbpbnEs(), e.MAX_NODE_EXPANSIONS);
			for (; !this.path.isPathEmpty() && (++o, !(o > s)); ) {
				let e = this.path.dequeue();
				if (e.equals(r)) return this.createEntityPath(n, r);
				e.distanceToSquared(r) < a.distanceToSquared(r) && (a = e),
					(e.visited = !0);
				let o = this.nodeProcessor.findPathOptions(
					this.pathOptions,
					t,
					e,
					r,
					i,
				);
				for (let t = 0; t < o; ++t) {
					let n = this.pathOptions[t],
						a = e.totalPathDistance + e.distanceToSquared(n);
					a < i * 2 &&
						(!n.isAssigned() || a < n.totalPathDistance) &&
						((n.previous = e),
						(n.totalPathDistance = a),
						(n.distanceToNext = n.distanceToSquared(r)),
						n.isAssigned()
							? this.path.changeDistance(
									n,
									n.totalPathDistance + n.distanceToNext,
								)
							: ((n.distanceToTarget = n.totalPathDistance + n.distanceToNext),
								this.path.addPoint(n)));
				}
			}
			return a === n ? null : this.createEntityPath(n, a);
		}
		createEntityPath(e, t) {
			let n = 1;
			for (let e = t; e.previous !== null; e = e.previous) ++n;
			let r = Array(n),
				i = t;
			for (--n, r[n] = t; i.previous !== null; r[n] = i) (i = i.previous), --n;
			return new uce(r);
		}
	},
	dm = class {
		constructor(e, t, n, r) {
			(this.worldObj = e),
				(this.chunkX = (t.getX() - r) >> 4),
				(this.chunkZ = (t.getZ() - r) >> 4);
			let i = (n.getX() + r) >> 4,
				a = (n.getZ() + r) >> 4;
			this.chunkArray = Array(i - this.chunkX + 1);
			for (let e = this.chunkX; e <= i; ++e)
				this.chunkArray[e - this.chunkX] = Array(a - this.chunkZ + 1);
			this.hasExtendedLevels = !0;
			for (let t = this.chunkX; t <= i; ++t)
				for (let n = this.chunkZ; n <= a; ++n)
					this.chunkArray[t - this.chunkX][n - this.chunkZ] = e.getChunkByID(
						t,
						n,
					);
			for (let e = t.getX() >> 4; e <= n.getX() >> 4; ++e)
				for (let r = t.getZ() >> 4; r <= n.getZ() >> 4; ++r) {
					let i = this.chunkArray[e - this.chunkX][r - this.chunkZ];
					i != null &&
						!i.getAreLevelsEmpty(t.getY(), n.getY()) &&
						(this.hasExtendedLevels = !1);
				}
		}
		extendedLevelsInChunkCache() {
			return this.hasExtendedLevels;
		}
		getTileEntity(e) {
			let t = (e.getX() >> 4) - this.chunkX,
				n = (e.getZ() >> 4) - this.chunkZ;
			return this.chunkArray[t][n].getTileEntity(e, !0);
		}
		getBlockState(e) {
			if (e.getY() >= 0 && e.getY() < 256) {
				let t = (e.getX() >> 4) - this.chunkX,
					n = (e.getZ() >> 4) - this.chunkZ;
				if (
					t >= 0 &&
					t < this.chunkArray.length &&
					n >= 0 &&
					n < this.chunkArray[t].length
				) {
					let r = this.chunkArray[t][n];
					if (r != null) return r.getBlockState(e);
				}
			}
			return G.air.defaultState;
		}
		isAir(e) {
			return this.getBlockState(e).getBlock().getMaterial() == R.air;
		}
	},
	fce = class {
		constructor(e, t) {
			(this.totalTicks = 0),
				(this.ticksAtLastPos = 0),
				(this.lastPosCheck = new E(0, 0, 0)),
				(this.heightRequirement = 1),
				(this.theEntity = e),
				(this.worldObj = t),
				(this.pathSearchRange = e.RiIffXrjbpbnEs()),
				(this.pathFinder = this.getPathFinder());
		}
		ujktyjuA(e) {
			this.speed = e;
		}
		getPathSearchRange() {
			return this.pathSearchRange;
		}
		getPathToXYZ(e, t, n) {
			return this.getPathToPos(
				new I(Math.floor(e), Math.floor(t), Math.floor(n)),
			);
		}
		getPathToPos(e) {
			if (this.canNavigate()) {
				let t = this.getPathSearchRange(),
					n = new I(
						this.theEntity.pos.x,
						this.theEntity.pos.y,
						this.theEntity.pos.z,
					),
					r = Math.floor(t + 8),
					i = new dm(this.worldObj, n.add(-r, -r, -r), n.add(r, r, r), 0);
				return this.pathFinder.createEntityPathToTarget(
					i,
					this.theEntity,
					e,
					t,
				);
			} else return null;
		}
		tryMoveToXYZ(e, t, n, r) {
			let i = this.getPathToXYZ(Math.floor(e), Math.floor(t), Math.floor(n));
			return this.setPath(i, r);
		}
		setHeightRequirement(e) {
			this.heightRequirement = e;
		}
		getPathToEntityLiving(e) {
			if (this.canNavigate()) {
				let t = this.getPathSearchRange(),
					n = new I(
						this.theEntity.pos.x,
						this.theEntity.pos.y,
						this.theEntity.pos.z,
					).up(),
					r = Math.floor(t + 16),
					i = new dm(this.worldObj, n.add(-r, -r, -r), n.add(r, r, r), 0);
				return this.pathFinder.createEntityPathTo(i, this.theEntity, e, t);
			} else return null;
		}
		tryMoveToEntityLiving(e, t) {
			let n = this.getPathToEntityLiving(e);
			return n == null ? !1 : this.setPath(n, t);
		}
		setPath(e, t) {
			if (e == null) return (this.currentPath = null), !1;
			if (
				(e.isSamePath(this.currentPath) || (this.currentPath = e),
				this.removeSunnyPath(),
				this.currentPath.getCurrentPathLength() == 0)
			)
				return !1;
			{
				this.speed = t;
				let e = this.getEntityPosition();
				return (
					(this.ticksAtLastPos = this.totalTicks), (this.lastPosCheck = e), !0
				);
			}
		}
		getPath() {
			return this.currentPath;
		}
		onUpdateNavigation() {
			if ((++this.totalTicks, this.noPath())) return;
			if (this.canNavigate()) this.pathFollow();
			else if (
				this.currentPath != null &&
				this.currentPath.getCurrentPathIndex() <
					this.currentPath.getCurrentPathLength()
			) {
				let e = this.getEntityPosition(),
					t = this.currentPath.getVectorFromIndex(
						this.theEntity,
						this.currentPath.getCurrentPathIndex(),
					);
				e.y > t.y &&
					!this.theEntity.onGround &&
					Math.floor(e.x) == Math.floor(t.x) &&
					Math.floor(e.z) == Math.floor(t.z) &&
					this.currentPath.setCurrentPathIndex(
						this.currentPath.getCurrentPathIndex() + 1,
					);
			}
			if (this.noPath()) return;
			let e = this.currentPath.getPosition(this.theEntity);
			if (!e) return;
			let t = new rr(new E(e.x, e.y, e.z), new E(e.x, e.y, e.z)).expandByScalar(
					0.5,
				),
				n = this.worldObj.getCollidingBoundingBoxes(
					this.theEntity,
					rp(t, 0, -1, 0),
				),
				r = -1;
			t = t.translate(new E(0, 1, 0));
			for (let e of n) r = Xf(e, t, r);
			this.theEntity.NZgoudUcQahZM().uxtTTQDIF(e.x, e.y + r, e.z, this.speed);
		}
		pathFollow() {
			let e = this.getEntityPosition(),
				t = this.currentPath.getCurrentPathLength();
			for (
				let n = this.currentPath.getCurrentPathIndex();
				n < this.currentPath.getCurrentPathLength();
				++n
			)
				if (this.currentPath.getPathPointFromIndex(n).y != Math.floor(e.y)) {
					t = n;
					break;
				}
			let n =
				this.theEntity.width * this.theEntity.width * this.heightRequirement;
			for (let r = this.currentPath.getCurrentPathIndex(); r < t; ++r) {
				let t = this.currentPath.getVectorFromIndex(this.theEntity, r);
				e.distanceToSquared(t) < n &&
					this.currentPath.setCurrentPathIndex(r + 1);
			}
			let r = Math.ceil(this.theEntity.width),
				i = Math.floor(this.theEntity.height + 1),
				a = r;
			for (let n = t - 1; n >= this.currentPath.getCurrentPathIndex(); --n)
				if (
					this.isDirectPathBetweenPoints(
						e,
						this.currentPath.getVectorFromIndex(this.theEntity, n),
						r,
						i,
						a,
					)
				) {
					this.currentPath.setCurrentPathIndex(n);
					break;
				}
			this.checkForStuck(e);
		}
		checkForStuck(e) {
			this.totalTicks - this.ticksAtLastPos > 100 &&
				(e.distanceToSquared(this.lastPosCheck) < 2.25 &&
					this.clearPathEntity(),
				(this.ticksAtLastPos = this.totalTicks),
				(this.lastPosCheck = e));
		}
		noPath() {
			return this.currentPath == null || this.currentPath.isFinished();
		}
		clearPathEntity() {
			this.currentPath = null;
		}
		isInLiquid() {
			return this.theEntity.inWater || this.theEntity.inLava;
		}
		removeSunnyPath() {}
	},
	fm = class e extends fce {
		static {
			this.scratchPos = new I(0, 0, 0);
		}
		constructor(e, t) {
			super(e, t);
		}
		getPathFinder() {
			return (
				(this.nodeProcessor = new sce()),
				this.nodeProcessor.setEnterDoors(!0),
				new dce(this.nodeProcessor)
			);
		}
		canNavigate() {
			return (
				this.theEntity.onGround || (this.getCanSwim() && this.isInLiquid())
			);
		}
		getEntityPosition() {
			return new E(
				this.theEntity.pos.x,
				this.getPathablePosY(),
				this.theEntity.pos.z,
			);
		}
		getPathablePosY() {
			if (this.theEntity.inWater && this.getCanSwim()) {
				let e = (0, N.toInteger)(this.theEntity.getEntityBoundingBox().min.y),
					t = this.worldObj
						.getBlockState(new I(this.theEntity.pos.x, e, this.theEntity.pos.z))
						.getBlock(),
					n = 0;
				for (; t == G.water; )
					if (
						(++e,
						(t = this.worldObj
							.getBlockState(
								new I(this.theEntity.pos.x, e, this.theEntity.pos.z),
							)
							.getBlock()),
						++n,
						n > 16)
					)
						return (0, N.toInteger)(
							this.theEntity.getEntityBoundingBox().min.y,
						);
				return e;
			} else
				return (0, N.toInteger)(
					this.theEntity.getEntityBoundingBox().min.y + 0.5,
				);
		}
		removeSunnyPath() {
			super.removeSunnyPath(), this.shouldAvoidSun;
		}
		isDirectPathBetweenPoints(e, t, n, r, i) {
			let a = Math.floor(e.x),
				o = Math.floor(e.z),
				s = t.x - e.x,
				c = t.z - e.z,
				l = s * s + c * c;
			if (l < 1e-8) return !1;
			{
				let u = 1 / Math.sqrt(l);
				if (
					((s *= u),
					(c *= u),
					(n += 2),
					(i += 2),
					this.isSafeToStandAt(a, (0, N.toInteger)(e.y), o, n, r, i, e, s, c))
				) {
					(n -= 2), (i -= 2);
					let l = 1 / Math.abs(s),
						u = 1 / Math.abs(c),
						d = a * 1 - e.x,
						f = o * 1 - e.z;
					s >= 0 && ++d, c >= 0 && ++f, (d /= s), (f /= c);
					let p = s < 0 ? -1 : 1,
						m = c < 0 ? -1 : 1,
						h = Math.floor(t.x),
						g = Math.floor(t.z),
						_ = h - a,
						v = g - o;
					for (; _ * p > 0 || v * m > 0; )
						if (
							(d < f
								? ((d += l), (a += p), (_ = h - a))
								: ((f += u), (o += m), (v = g - o)),
							!this.isSafeToStandAt(
								a,
								(0, N.toInteger)(e.y),
								o,
								n,
								r,
								i,
								e,
								s,
								c,
							))
						)
							return !1;
					return !0;
				} else return !1;
			}
		}
		isSafeToStandAt(t, n, r, i, a, o, s, c, l) {
			let u = t - i / 2,
				d = r - o / 2;
			if (this.isPositionClear(u, n, d, i, a, o, s, c, l)) {
				for (let t = u; t < u + i; ++t)
					for (let r = d; r < d + o; ++r) {
						let i = t + 0.5 - s.x,
							a = r + 0.5 - s.z;
						if (i * c + a * l >= 0) {
							e.scratchPos.set(t, n - 1, r);
							let i = this.worldObj
								.getBlockState(e.scratchPos)
								.getBlock().material;
							if (
								i == R.air ||
								(i == R.water && !this.theEntity.isInWater()) ||
								i == R.lava
							)
								return !1;
						}
					}
				return !0;
			} else return !1;
		}
		isPositionClear(t, n, r, i, a, o, s, c, l) {
			let u = e.scratchPos,
				d = Math.floor(t),
				f = Math.floor(n),
				p = Math.floor(r),
				m = Math.floor(t + i - 1),
				h = Math.floor(n + a - 1),
				g = Math.floor(r + o - 1);
			for (let e = Math.min(p, g); e <= Math.max(p, g); e++) {
				let t = e + 0.5 - s.z;
				for (let n = Math.min(d, m); n <= Math.max(d, m); n++)
					if (!((n + 0.5 - s.x) * c + t * l < 0)) {
						for (let t = Math.min(f, h); t <= Math.max(f, h); t++)
							if (
								(u.set(n, t, e),
								!this.worldObj
									.getBlockState(u)
									.getBlock()
									.isPassable(this.worldObj, u))
							)
								return !1;
					}
			}
			return !0;
		}
		setAvoidsWater(e) {
			this.nodeProcessor && this.nodeProcessor.setAvoidsWater(e);
		}
		getAvoidsWater() {
			return this.nodeProcessor ? this.nodeProcessor.getAvoidsWater() : !1;
		}
		setBreakDoors(e) {
			this.nodeProcessor && this.nodeProcessor.setBreakDoors(e);
		}
		setEnterDoors(e) {
			this.nodeProcessor && this.nodeProcessor.setEnterDoors(e);
		}
		getEnterDoors() {
			return this.nodeProcessor ? this.nodeProcessor.getEnterDoors() : !1;
		}
		setCanSwim(e) {
			this.nodeProcessor && this.nodeProcessor.setCanSwim(e);
		}
		getCanSwim() {
			return this.nodeProcessor ? this.nodeProcessor.getCanSwim() : !1;
		}
		setAvoidSun(e) {
			this.shouldAvoidSun = e;
		}
	},
	pce = class extends af {
		constructor(e, t, n) {
			super(e),
				(this.clickedEntity = t),
				(this.hand = n),
				(this.cancelled = !1);
		}
		getRightClicked() {
			return this.clickedEntity;
		}
		getHand() {
			return this.hand;
		}
	},
	pm = class extends pce {
		constructor(e, t, n, r) {
			super(e, t, r), (this.position = n), (this.hand = r);
		}
		getClickedPosition() {
			return this.position;
		}
	},
	mce = class {
		constructor(e, t, n) {
			(this.id = n),
				(this.running = !1),
				(this.priority = e),
				(this.action = t);
		}
	},
	mm = class {
		constructor() {
			(this.taskEntries = []),
				(this.executing = []),
				(this.tickCount = 0),
				(this.tickRate = 3),
				(this.taskId = 0);
		}
		addTask(e, t) {
			this.taskEntries.push(new mce(e, t, this.taskId++));
		}
		aZcbulFtQy(e) {
			for (let t = this.taskEntries.length - 1; t >= 0; --t) {
				let n = this.taskEntries[t];
				n.action === e &&
					(n.running && (n.action.resetTask(), this.stop(n)),
					this.taskEntries.splice(t, 1));
			}
		}
		clear() {
			for (let e of this.executing) e.action.resetTask(), (e.running = !1);
			(this.executing = []), (this.taskEntries = []);
		}
		stop(e) {
			e.running = !1;
			let t = this.executing.indexOf(e);
			t >= 0 && this.executing.splice(t, 1);
		}
		qVYZGNtPEfyQZ() {
			if (this.tickCount++ % this.tickRate === 0) {
				let e = this.taskEntries;
				for (let t = 0; t < e.length; ++t) {
					let n = e[t];
					n.running
						? (!this.efeZhq(n) || !this.gWrPQYZusFp(n)) &&
							(n.action.resetTask(), this.stop(n))
						: this.efeZhq(n) &&
							n.action.shouldExecute() &&
							(n.action.startExecuting(),
							(n.running = !0),
							this.executing.push(n));
				}
			} else {
				let e = this.executing;
				for (let t = 0; t < e.length; ++t) {
					let n = e[t];
					this.gWrPQYZusFp(n) ||
						(n.action.resetTask(), (n.running = !1), e.splice(t--, 1));
				}
			}
			let e = this.executing;
			for (let t = 0; t < e.length; ++t) e[t].action.updateTask();
		}
		gWrPQYZusFp(e) {
			return e.action.continueExecuting();
		}
		efeZhq(e) {
			let t = this.executing;
			for (let n = 0; n < t.length; ++n) {
				let r = t[n];
				if (r !== e) {
					if (e.priority >= r.priority) {
						if (!this.nVGdFiYhPKPKVFOiTq(e, r)) return !1;
					} else if (!r.action.ujNErUhMsFPnlGz()) return !1;
				}
			}
			return !0;
		}
		nVGdFiYhPKPKVFOiTq(e, t) {
			return (e.action.EjuAOKHwKnII() & t.action.EjuAOKHwKnII()) === 0;
		}
	};
function hm(e) {
	return (e * Math.PI) / 180;
}
var hce = class {
		constructor(e) {
			this.entity = e;
		}
		setLookPositionWithEntity(e, t, n) {
			(this.posX = e.pos.x),
				e instanceof vp
					? (this.posY = e.pos.y + e.getEyeHeight())
					: (this.posY =
							(e.getEntityBoundingBox().min.y +
								e.getEntityBoundingBox().max.y) /
							2),
				(this.posZ = e.pos.z),
				(this.deltaLookYaw = (t * Math.PI) / 180),
				(this.deltaLookPitch = (n * Math.PI) / 180),
				(this.isLooking = !0);
		}
		BrIxFCQMKwPMCWJ(e, t, n, r, i) {
			(this.posX = e),
				(this.posY = t),
				(this.posZ = n),
				(this.deltaLookYaw = (r * Math.PI) / 180),
				(this.deltaLookPitch = (i * Math.PI) / 180),
				(this.isLooking = !0);
		}
		quQOuaKvSKoe() {
			if (((this.entity.pitch = 0), this.isLooking)) {
				this.isLooking = !1;
				let e = this.posX - this.entity.pos.x,
					t = this.posY - (this.entity.pos.y + this.entity.getEyeHeight()),
					n = this.posZ - this.entity.pos.z,
					r = Math.sqrt(e * e + n * n),
					i = Math.atan2(e, n),
					a = Math.atan2(t, r);
				(this.entity.pitch = this.RoVQUaWnRKvEgc(
					this.entity.pitch,
					a,
					this.deltaLookPitch,
				)),
					(this.entity.yaw = this.RoVQUaWnRKvEgc(
						this.entity.yaw,
						i,
						this.deltaLookYaw,
					));
			}
		}
		RoVQUaWnRKvEgc(e, t, n) {
			e > Math.PI && (e -= 2 * Math.PI);
			let r = t - e;
			r > Math.PI ? (r -= 2 * Math.PI) : r < -Math.PI && (r += 2 * Math.PI),
				r > n && (r = n),
				r < -n && (r = -n);
			let i = e + r;
			for (; i < 0; ) i += 2 * Math.PI;
			return (i %= 2 * Math.PI), i;
		}
		JflWRBHAoCnz() {
			return this.isLooking;
		}
		hojHnyobiFz() {
			return this.posX;
		}
		oSFSpNqclBL() {
			return this.posY;
		}
		JtVXyHpakhQ() {
			return this.posZ;
		}
	},
	gce = class {
		constructor(e) {
			this.theLiving = e;
		}
		uhpqptlGvubVqgEKsv() {
			let e = this.theLiving.pos.x - this.theLiving.prevPos.x,
				t = this.theLiving.pos.z - this.theLiving.prevPos.z;
			if (e * e + t * t > 25e-8)
				(this.theLiving.renderYawOffset = this.theLiving.yaw),
					(this.theLiving.yawHead = this.hHauIYWPlbtyjoZXJDYZB(
						this.theLiving.renderYawOffset,
						this.theLiving.yawHead,
						hm(75),
					)),
					(this.prevRenderYawHead = this.theLiving.yawHead),
					(this.rotationTickCounter = 0);
			else {
				let e = hm(75);
				Math.abs(this.theLiving.yawHead - this.prevRenderYawHead) > hm(15)
					? ((this.rotationTickCounter = 0),
						(this.prevRenderYawHead = this.theLiving.yawHead))
					: (++this.rotationTickCounter,
						this.rotationTickCounter > 10 &&
							(e =
								Math.max(1 - (this.rotationTickCounter - 10) / 10, 0) *
								hm(75))),
					(this.theLiving.renderYawOffset = this.hHauIYWPlbtyjoZXJDYZB(
						this.theLiving.yawHead,
						this.theLiving.renderYawOffset,
						e,
					));
			}
		}
		hHauIYWPlbtyjoZXJDYZB(e, t, n) {
			let r = (e - t) % Math.PI;
			return r < -n && (r = -n), r >= n && (r = n), e - r;
		}
	},
	_ce = class {
		constructor(e) {
			this.entity = e;
		}
		Bfpnnohjuv() {
			this.isJumping = !0;
		}
		Tqydyj() {
			this.entity.Bfpnnohjuv(this.isJumping), (this.isJumping = !1);
		}
	},
	gm = class {
		constructor(e) {
			(this.entity = e),
				(this.posX = e.pos.x),
				(this.posY = e.pos.y),
				(this.posZ = e.pos.z);
		}
		OzWdsjxxXB() {
			return this.update;
		}
		pIeFueVf() {
			return this.speed;
		}
		uxtTTQDIF(e, t, n, r) {
			(this.posX = e),
				(this.posY = t),
				(this.posZ = n),
				(this.speed = r),
				(this.update = !0);
		}
		CEYzcltVOypCbVBRrZ() {
			if ((this.entity.YpEAZSjJDPBPHz(0), this.update)) {
				this.update = !1;
				let e = Math.floor(this.entity.getEntityBoundingBox().min.y + 0.5),
					t = this.posX - this.entity.pos.x,
					n = this.posZ - this.entity.pos.z,
					r = this.posY - e;
				if (t * t + r * r + n * n >= 25e-8) {
					let e = Math.atan2(t, n);
					(this.entity.yaw = this.orpmWzxlfn(this.entity.yaw, e, Math.PI / 6)),
						this.entity.mZjuXmHbQNcOyB(
							this.speed *
								this.entity
									.getEntityAttribute(Af.LsGnEkwZXokWp)
									.getAttributeValue(),
						),
						r > 0 &&
							t * t + n * n < 1 &&
							this.entity.gHzcyNGXaHshW().Bfpnnohjuv();
				}
			}
		}
		orpmWzxlfn(e, t, n) {
			e > Math.PI && (e -= 2 * Math.PI);
			let r = t - e;
			r > Math.PI ? (r -= 2 * Math.PI) : r < -Math.PI && (r += 2 * Math.PI),
				r > n && (r = n),
				r < -n && (r = -n);
			let i = e + r;
			return (
				i < 0 ? (i += 2 * Math.PI) : i >= 2 * Math.PI && (i -= 2 * Math.PI), i
			);
		}
		getX() {
			return this.posX;
		}
		getY() {
			return this.posY;
		}
		getZ() {
			return this.posZ;
		}
	},
	vce = class {
		constructor(e) {
			(this.seenEntities = new Set()),
				(this.unseenEntities = new Set()),
				(this.entityObj = e);
		}
		dhUVCPYivXorcIXNb() {
			this.seenEntities.clear(), this.unseenEntities.clear();
		}
		daVowx(e) {
			if (this.seenEntities.has(e.id)) return !0;
			if (this.unseenEntities.has(e.id)) return !1;
			{
				let t = this.entityObj.gqFlPUyRZDeeglK(e);
				return (
					t ? this.seenEntities.add(e.id) : this.unseenEntities.add(e.id), t
				);
			}
		}
	},
	yce = 0.6,
	_m = class e extends vp {
		addTargetTask(e, t) {
			this.targetTasks.addTask(e, t);
		}
		static {
			this.DESPAWN_CHECK_INTERVAL = 20;
		}
		static {
			this.SENSE_CACHE_REFRESH_INTERVAL = 4;
		}
		constructor(e) {
			super(e),
				(this.heldRotation = null),
				(this.livingSoundTime = 0),
				(this.equipment = [, , , , ,]),
				(this.equipmentDropChances = [, , , , ,]),
				(this.followRange = 32),
				(this.localDriven = !1),
				(this.ridePhysics = !1),
				(this.tasks = new mm()),
				(this.targetTasks = new mm()),
				(this.lookHelper = new hce(this)),
				(this.moveHelper = new gm(this)),
				(this.jumpHelper = new _ce(this)),
				(this.bodyHelper = new gce(this)),
				(this.navigator = this.oWPdtUgUChGXbGb(e)),
				(this.senses = new vce(this));
			for (let e = 0; e < this.equipmentDropChances.length; e++)
				this.equipmentDropChances[e] = 0.085;
		}
		RiIffXrjbpbnEs() {
			return this.followRange;
		}
		vQLcyamUXTiWlz(e) {
			this.followRange = e;
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.getAttributeMap()
					.registerAttribute(Af.followRange)
					.setBaseValue(16);
		}
		applyBaseAttributes(e) {
			for (let [t, n] of e) this.getEntityAttribute(t)?.setBaseValue(n);
		}
		oWPdtUgUChGXbGb(e) {
			return new fm(this, e);
		}
		getLookHelper() {
			return this.lookHelper;
		}
		NZgoudUcQahZM() {
			return this.moveHelper;
		}
		gHzcyNGXaHshW() {
			return this.jumpHelper;
		}
		getNavigator() {
			return this.navigator;
		}
		kRjLkRhhSCKBIOd() {
			return this.senses;
		}
		getAttackTarget() {
			return this.attackTarget;
		}
		setAttackTarget(e) {
			this.attackTarget = e;
		}
		aoEvFGErYyhkzp(e) {
			return !0;
		}
		xVYTXTOjYimBa() {}
		entityInit() {
			super.entityInit(), this.dataWatcher.addObject(15, 0);
		}
		kPLKOxHafrcfyxN() {
			return 80;
		}
		sbRBLUdOIwxzNSU() {
			let e = this.TVFiYVEBoOChKG();
			e && this.playSound(e, this.SETKfkqiqcpYTu(), this.qiquHFetoTLZG());
		}
		DBBXNdruCcXliW() {
			super.DBBXNdruCcXliW(),
				this.isEntityAlive() &&
					Math.random() * 1e3 < this.livingSoundTime++ &&
					!this.wRXRFUqmOEWU() &&
					((this.livingSoundTime = -this.kPLKOxHafrcfyxN()),
					this.sbRBLUdOIwxzNSU());
		}
		getExperiencePoints(e) {
			if (this.experienceValue > 0) {
				let e = this.experienceValue,
					t = this.getInventory();
				for (let n = 0; n < t.length; n++)
					t[n] &&
						this.equipmentDropChances[n] <= 1 &&
						(e += 1 + Math.floor(Math.random() * 3));
				return e;
			} else return this.experienceValue;
		}
		WPwSPtjmjKBpaMFSxuUUsj() {
			if (this.world.isClient)
				for (let e = 0; e < 20; e++) {
					let e = Math.random() * 0.02,
						t = Math.random() * 0.02,
						n = Math.random() * 0.02;
					this.world.spawnParticle(
						L.EXPLOSION_NORMAL,
						this.pos.x + Math.random() * this.width * 2 - this.width - e * 10,
						this.pos.y + Math.random() * this.height - t * 10,
						this.pos.z + Math.random() * this.width * 2 - this.width - n * 10,
						e,
						t,
						n,
					);
				}
			else this.world.setEntityState(this, 20);
		}
		handleStatusUpdate(e) {
			e === 20 ? this.WPwSPtjmjKBpaMFSxuUUsj() : super.handleStatusUpdate(e);
		}
		update() {
			super.update();
		}
		IxZoPdMahyCgp(e, t) {
			return this.bodyHelper.uhpqptlGvubVqgEKsv(), t;
		}
		TVFiYVEBoOChKG() {
			return this.getSoundInfo().living ?? null;
		}
		YdFmQublQOY() {
			return this.getSoundInfo().drop ?? null;
		}
		UwcrmccsDZnCm(e, t) {
			let n = this.getSoundInfo().step;
			n && this.playSound(n, 0.15, 1);
		}
		dropFewItems(e, t) {
			let n = this.YdFmQublQOY();
			if (n != null) {
				let e = Math.floor(Math.random() * 3);
				t > 0 && (e += Math.floor(Math.random() * (t + 1)));
				for (let t = 0; t < e; ++t) this.dropItem2(n, 1);
			}
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.PersistenceRequired = M.byte(+!!this.persistenceRequired));
			let t = [];
			for (let e = 0; e < this.equipment.length; ++e) {
				let n = {};
				this.equipment[e] != null && this.equipment[e].writeToNBT(n), t.push(n);
			}
			e.Equipment = M.list(M.comp(t));
		}
		readEntityFromNBT(e) {
			if (
				(super.readEntityFromNBT(e),
				e.PersistenceRequired == null
					? typeof e.CustomName == `string` &&
						e.CustomName.length > 0 &&
						(this.persistenceRequired = !0)
					: (this.persistenceRequired =
							this.persistenceRequired || !!e.PersistenceRequired),
				e.Equipment)
			) {
				let t = e.Equipment;
				for (let e = 0; e < this.equipment.length; ++e)
					this.equipment[e] = U.fromNBT(t[e]);
			}
		}
		YpEAZSjJDPBPHz(e) {
			this.EGuzgfDgrXt = e;
		}
		mZjuXmHbQNcOyB(e) {
			super.mZjuXmHbQNcOyB(e), this.YpEAZSjJDPBPHz(e);
		}
		onLivingUpdate() {
			let e = this.steeringRider();
			if (e && this.world.isServer) {
				this.holdForRider(e);
				return;
			}
			if (e && this.localDriven) {
				this.driveFromRider(e);
				return;
			}
			if (
				(super.onLivingUpdate(),
				this.world.isServer &&
					this.heldRotation &&
					!this.dead &&
					((this.yaw =
						this.renderYawOffset =
						this.yawHead =
							this.heldRotation.yaw),
					(this.pitch = this.heldRotation.pitch)),
				this.world.isServer &&
					this.wRXRFUqmOEWU() &&
					!this.dead &&
					!this.heldRotation)
			) {
				let e = this.world.getClosestPlayerToEntity(this, 16);
				e &&
					(this.lookHelper.setLookPositionWithEntity(
						e,
						30,
						this.getVerticalFaceSpeed(),
					),
					this.lookHelper.quQOuaKvSKoe());
			}
		}
		meWIvKhRNMYew(e) {
			return !0;
		}
		ElOYDqhaCq() {
			return !0;
		}
		EHkuRnWVJirL() {
			return 4096;
		}
		VtzvTtMhXVEan() {
			if (this.persistenceRequired) this.entityAge = 0;
			else {
				let e = this.world.getClosestPlayerToEntity(this, -1);
				if (e != null) {
					let t = e.pos.x - this.pos.x,
						n = e.pos.y - this.pos.y,
						r = e.pos.z - this.pos.z,
						i = t * t + n * n + r * r;
					this.ElOYDqhaCq() && i > this.EHkuRnWVJirL() && this.setDead(),
						this.entityAge > 600 && H(8) == 0 && i > 1024 && this.ElOYDqhaCq()
							? this.setDead()
							: i < 1024 && (this.entityAge = 0);
				}
			}
		}
		xVfpVCgNnqssqlOAXQwVGmW() {
			++this.entityAge,
				(this.ticksExisted + this.id) % e.DESPAWN_CHECK_INTERVAL === 0 &&
					this.VtzvTtMhXVEan(),
				this.world.shouldTickEntityAI(this) &&
					((this.ticksExisted + this.id) % e.SENSE_CACHE_REFRESH_INTERVAL ===
						0 && this.senses.dhUVCPYivXorcIXNb(),
					this.targetTasks.qVYZGNtPEfyQZ(),
					this.tasks.qVYZGNtPEfyQZ(),
					this.navigator.onUpdateNavigation(),
					this.EoojolqHGltQU(),
					this.moveHelper.CEYzcltVOypCbVBRrZ(),
					this.lookHelper.quQOuaKvSKoe(),
					this.jumpHelper.Tqydyj());
		}
		EoojolqHGltQU() {}
		getVerticalFaceSpeed() {
			return 40;
		}
		mnDxFoIVkn(e, t, n) {
			let r = e.pos.x - this.pos.x,
				i = e.pos.z - this.pos.z,
				a;
			if (e instanceof vp) {
				let t = e;
				a = t.pos.y + t.getEyeHeight() - (this.pos.y + this.getEyeHeight());
			} else
				a =
					(e.getEntityBoundingBox().min.y + e.getEntityBoundingBox().max.y) /
						2 -
					(this.pos.y + this.getEyeHeight());
			let o = Math.sqrt(r * r + i * i),
				s = (Math.atan2(i, r) * 180) / Math.PI - 90,
				c = -((Math.atan2(a, o) * 180) / Math.PI);
			(this.pitch = this.RoVQUaWnRKvEgc(this.pitch, c, n)),
				(this.yaw = this.RoVQUaWnRKvEgc(this.yaw, s, t));
		}
		RoVQUaWnRKvEgc(e, t, n) {
			let r = lt(t - e);
			return r > n && (r = n), r < -n && (r = -n), e + r;
		}
		getCanSpawnHere() {
			return !0;
		}
		TqkghdtmIzyRsN() {
			return (
				this.world.checkNoEntityCollision(this.getEntityBoundingBox(), this) &&
				this.world.getCollidingBoundingBoxes(this, this.getEntityBoundingBox())
					.length === 0 &&
				!this.world.isAnyLiquid(this.getEntityBoundingBox())
			);
		}
		cPQpAPcWSXXQVgkgqBqNp() {
			return 1;
		}
		IXlPbOLajERgTppAsHAh() {
			return 4;
		}
		CCkLDohhtEAlHBLj() {
			if (this.getAttackTarget() == null) return 3;
			{
				let e = this.getHealth() - this.getMaxHealth() * 0.33;
				return (
					(e -= (3 - this.world.getDifficulty().getDifficultyId()) * 4),
					e < 0 && (e = 0),
					e + 3
				);
			}
		}
		getHeldItem() {
			return this.equipment[0];
		}
		getEquipmentInSlot(e) {
			return this.equipment[e];
		}
		czPfEGltvnXZVBx(e) {
			return this.equipment[e + 1];
		}
		setCurrentItemOrArmor(e, t) {
			this.equipment[e] = t;
		}
		getInventory() {
			return this.equipment;
		}
		sRedHFsXAgOuhdsKgMykLuuxakbqf(e) {}
		rTlxJFzrutTVemxXbXzBDfRzmlHc(e, t) {}
		RxrcpoqTjDEla(e, t) {
			for (let n = 0; n < this.getInventory().length; ++n) {
				let r = this.getEquipmentInSlot(n),
					i = this.equipmentDropChances[n] > 1;
				if (
					r != null &&
					(e || i) &&
					Math.random() - t * 0.01 < this.equipmentDropChances[n]
				) {
					if (!i && r.isItemStackDamageable()) {
						let e = Math.max(r.getMaxDamage() - 25, 1),
							t = r.getMaxDamage() - H(H(e) + 1);
						t > e && (t = e), t < 1 && (t = 1), r.setItemDamage(t);
					}
					this.entityDropItem(r, 0);
				}
			}
		}
		static tlVpQDxarycntqSh(e) {
			return 0;
		}
		static vwUeXGhMfLchfYDPBvS(e, t) {
			switch (e) {
				case 4:
					if (t == 0) return W.leather_helmet;
					if (t == 1) return W.golden_helmet;
					if (t == 2) return W.chainmail_helmet;
					if (t == 3) return W.iron_helmet;
					if (t == 4) return W.diamond_helmet;
					break;
				case 3:
					if (t == 0) return W.leather_chestplate;
					if (t == 1) return W.golden_chestplate;
					if (t == 2) return W.chainmail_chestplate;
					if (t == 3) return W.iron_chestplate;
					if (t == 4) return W.diamond_chestplate;
					break;
				case 2:
					if (t == 0) return W.leather_leggings;
					if (t == 1) return W.golden_leggings;
					if (t == 2) return W.chainmail_leggings;
					if (t == 3) return W.iron_leggings;
					if (t == 4) return W.diamond_leggings;
					break;
				case 1:
					if (t == 0) return W.leather_boots;
					if (t == 1) return W.golden_boots;
					if (t == 2) return W.chainmail_boots;
					if (t == 3) return W.iron_boots;
					if (t == 4) return W.diamond_boots;
					break;
				default:
					return null;
			}
		}
		onInitialSpawn(e, t) {
			return t;
		}
		RXyLRNCsIUBb() {
			return !1;
		}
		cyjichQhFNiEVgNyT() {
			this.persistenceRequired = !0;
		}
		pNwXarOeveCSGfqlHznvGN(e, t) {
			this.equipmentDropChances[e] = t;
		}
		KbHVSJJnhpjhdTLC(e) {
			this.canPickUpLoot = e;
		}
		zyLlAatztjOmlJsrBEd() {
			return this.persistenceRequired;
		}
		interactFirst(e) {
			let t = new pm(e, this, this.pos, null);
			return (
				this.world.handleEvent(t),
				t.cancelled ? !1 : this.interact(e) ? !0 : super.interactFirst(e)
			);
		}
		interact(e) {
			return !1;
		}
		DrmqGgdHOAVx(e, t) {}
		ARGqnoHOlpRziCirvpYFPX(t, n) {
			let r;
			if (t == 99) r = 0;
			else if (((r = t - 100 + 1), r < 0 || r >= this.equipment.length))
				return !1;
			return n != null &&
				e.tlVpQDxarycntqSh(n) != r &&
				(r != 4 || !(n.getItem() instanceof im))
				? !1
				: (this.setCurrentItemOrArmor(r, n), !0);
		}
		getRideSteering() {
			return null;
		}
		riderSteersVehicle() {
			return this.getRideSteering() != null;
		}
		moveRidden3D(e, t) {
			return !1;
		}
		isLocallySteered() {
			return this.localDriven && this.steeringRider() != null;
		}
		steeringRider() {
			let e = this.riddenByEntity;
			return !(e instanceof pg) || e.dead
				? null
				: this.getRideSteering()
					? e
					: null;
		}
		seatRider(e, t) {
			let n = this.riddenByEntity;
			if (n == null) return;
			let r = n instanceof pg ? yce : 0;
			n.setPosition(
				this.pos.x + Math.sin(this.yaw) * t,
				this.pos.y + e - r + n.IwFcnTPyRZ(),
				this.pos.z + Math.cos(this.yaw) * t,
			);
		}
		faceRider(e) {
			(this.yaw = this.renderYawOffset = this.yawHead = e.yaw + Math.PI),
				(this.pitch = 0);
		}
		holdForRider(e) {
			this.faceRider(e),
				this.motion.set(0, 0, 0),
				(this.fallDistance = 0),
				(this.jumping = !1),
				this.getNavigator().clearPathEntity();
		}
		driveFromRider(e) {
			let t = this.getRideSteering();
			if (!t) return;
			this.faceRider(e);
			let n = -e.pFyGAwuiQx,
				r = -e.EGuzgfDgrXt;
			this.ridePhysics = !0;
			try {
				if (this.moveRidden3D(e, t.speed * 0.25)) return;
				e.jumping && this.onGround && t.jump > 0 && (this.motion.y = t.jump),
					this.mZjuXmHbQNcOyB(t.speed),
					this.NONsHfyghtqTISMJmjNpG(n, r);
			} finally {
				this.ridePhysics = !1;
			}
		}
		setPositionAndRotation2(e, t, n, r, i, a) {
			if (this.isLocallySteered()) {
				let r = e - this.pos.x,
					i = t - this.pos.y,
					a = n - this.pos.z;
				r * r + i * i + a * a > 16 && this.setPosition(e, t, n);
				return;
			}
			super.setPositionAndRotation2(e, t, n, r, i, a);
		}
		zglSjsbYWwM(e, t, n) {
			this.isLocallySteered() || super.zglSjsbYWwM(e, t, n);
		}
		PhqCMqCKHmpgr() {
			return this.ridePhysics || (this.world.isServer && !this.wRXRFUqmOEWU());
		}
		JVdkMpV(e) {
			this.dataWatcher.updateObject(15, +!!e);
		}
		wRXRFUqmOEWU() {
			return this.dataWatcher.getWatchableObjectByte(15) != 0;
		}
		isEntityInvulnerable(e) {
			return this.wRXRFUqmOEWU() &&
				!e.equals(hg.OUT_OF_WORLD) &&
				!e.isCreativePlayer()
				? !0
				: super.isEntityInvulnerable(e);
		}
	},
	bce = class extends tf {
		constructor(e) {
			super(e);
		}
	},
	vm = class extends lp {
		constructor(e, t, n, r, i) {
			super(e),
				(this.identifier = B.TNT),
				(this.type = `tnt`),
				this.setSize(0.98, 0.98),
				this.setPosition(t, n, r);
			let a = Math.random() * Math.PI * 2;
			(this.motion.x = -Math.sin(a) * 0.02),
				(this.motion.y = 0.2),
				(this.motion.z = -Math.cos(a) * 0.02),
				(this.fuse = 80),
				(this.prevPos.x = t),
				(this.prevPos.y = n),
				(this.prevPos.z = r),
				(this.tntPlacedBy = i);
		}
		entityInit() {}
		canTriggerWalking() {
			return !1;
		}
		canBeCollidedWith() {
			return !this.dead;
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				(this.motion.y -= 0.04),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				(this.motion.x *= 0.98),
				(this.motion.y *= 0.98),
				(this.motion.z *= 0.98),
				this.onGround &&
					((this.motion.x *= 0.7),
					(this.motion.z *= 0.7),
					(this.motion.y *= -0.5)),
				this.fuse-- <= 0
					? (this.setDead(), this.world.isServer && this.explode())
					: (this.ilzCjbqjQmjdMtvBZSl(),
						this.world.spawnParticle(
							L.SMOKE_NORMAL,
							this.pos.x,
							this.pos.y + 0.5,
							this.pos.z,
							0,
							0,
							0,
						));
		}
		explode() {
			if (!this.world.getTntExplodes()) return;
			let e = new bce(this);
			this.world.handleEvent(e),
				!e.cancelled &&
					this.world.createExplosion(
						this,
						this.pos.x,
						this.pos.y + this.height / 16,
						this.pos.z,
						4,
						!0,
					);
		}
		EBpfkqJZhSbHSp() {
			return this.tntPlacedBy;
		}
		getEyeHeight() {
			return 0;
		}
	},
	ym = 22,
	xce = 8,
	Sce = 22,
	bm = 2 ** ym,
	xm = 2 ** 30,
	Sm = (1 << ym) - 1,
	Cm = (1 << xce) - 1,
	wm = 2 ** (ym - 1),
	Tm = 2 ** (Sce - 1),
	Em = class e extends Map {
		static fromArray(t) {
			let n = new e();
			for (let [e, r] of t) n.set(e, r);
			return n;
		}
		delete(e) {
			return super.delete(this.hash(e));
		}
		get(e) {
			return super.get(this.hash(e));
		}
		has(e) {
			return super.has(this.hash(e));
		}
		set(e, t) {
			return super.set(this.hash(e), t);
		}
		*entries() {
			for (let [e, t] of super.entries()) yield [this.unhash(e), t];
		}
		hash(e) {
			return e.x + wm + e.y * bm + (e.z + Tm) * xm;
		}
		unhash(e) {
			return new I((e & Sm) - wm, (e / bm) & Cm, ((e / xm) | 0) - Tm);
		}
	},
	Cce = class e extends Set {
		constructor(...e) {
			super(...e), (this.internalSet = new Set());
		}
		static fromArray(t) {
			let n = new e();
			for (let e of t) n.add(e);
			return n;
		}
		add(e) {
			return this.internalSet.add(this.hash(e)), this;
		}
		delete(e) {
			return this.internalSet.delete(this.hash(e));
		}
		has(e) {
			return this.internalSet.has(this.hash(e));
		}
		[Symbol.iterator]() {
			return this.values();
		}
		*entries() {
			for (let e of this.values()) yield [e, e];
		}
		*values() {
			for (let e of this.internalSet) yield this.unhash(e);
		}
		hash(e) {
			return e.x + wm + e.y * bm + (e.z + Tm) * xm;
		}
		unhash(e) {
			return new I((e & Sm) - wm, (e / bm) & Cm, ((e / xm) | 0) - Tm);
		}
	},
	Dm = 22,
	wce = 22,
	Om = (1 << Dm) - 1,
	km = 2 ** Dm,
	Am = 2 ** (Dm - 1),
	jm = 2 ** (wce - 1),
	Mm = class e {
		static {
			this.hashToVector = new Map();
		}
		static fromBlockPos(t) {
			return e.fromCoords(t.x, t.z);
		}
		static fromCoords(t, n) {
			return new e(Math.floor(t / 16), Math.floor(n / 16));
		}
		north() {
			return this.add(0, -1);
		}
		south() {
			return this.add(0, 1);
		}
		east() {
			return this.add(1, 0);
		}
		west() {
			return this.add(-1, 0);
		}
		constructor(e, t) {
			(this.x = e), (this.z = t), (this.cachedHash = null);
		}
		add(t, n) {
			return t === 0 && n === 0 ? this : new e(this.x + t, this.z + n);
		}
		subtract(t, n) {
			return t === 0 && n === 0 ? this : new e(this.x - t, this.z - n);
		}
		distanceTo(e) {
			return Math.hypot(this.x - e.x, this.z - e.z);
		}
		offset(t) {
			let n = t.directionVec;
			return new e(this.x + n.x, this.z + n.z);
		}
		equals(e) {
			return this.x === e.x && this.z === e.z;
		}
		hash() {
			return (
				this.cachedHash === null &&
					(this.cachedHash = this.x + Am + (this.z + jm) * km),
				this.cachedHash
			);
		}
		static hash(e, t) {
			return e + Am + (t + jm) * km;
		}
		static unhash(t) {
			return new e((t & Om) - Am, Math.floor(t / km) - jm);
		}
	},
	Nm = class e {
		constructor() {
			this.internalSet = new Set();
		}
		static fromArray(t) {
			let n = new e();
			for (let e of t) n.add(e);
			return n;
		}
		delete(e) {
			return e instanceof Mm && (e = e.hash()), this.internalSet.delete(e);
		}
		has(e) {
			return e instanceof Mm && (e = e.hash()), this.internalSet.has(e);
		}
		add(e) {
			return e instanceof Mm && (e = e.hash()), this.internalSet.add(e), this;
		}
		*values() {
			for (let e of this.internalSet.values()) yield Mm.unhash(e);
		}
		forEachCoords(e) {
			for (let t of this.internalSet.values())
				e((t & Om) - Am, Math.floor(t / km) - jm);
		}
		forEach(e, t) {
			for (let n of this.values()) e.call(t, n, n, this);
		}
		pop() {
			let e = this.internalSet.values().next().value;
			if (e !== void 0) return this.internalSet.delete(e), Mm.unhash(e);
		}
		toListSortedByDescendingDistance(e) {
			let t = Array.from(this.values());
			return (
				t.sort((t, n) => {
					let r = t.distanceTo(e);
					return n.distanceTo(e) - r;
				}),
				t
			);
		}
		get size() {
			return this.internalSet.size;
		}
		clear() {
			this.internalSet.clear();
		}
		[Symbol.iterator]() {
			return this.values();
		}
	},
	Pm = class {
		constructor() {
			this.internalMap = new Map();
		}
		get(e) {
			return e instanceof Mm && (e = e.hash()), this.internalMap.get(e);
		}
		set(e, t) {
			return (
				e instanceof Mm && (e = e.hash()), this.internalMap.set(e, t), this
			);
		}
		has(e) {
			return e instanceof Mm && (e = e.hash()), this.internalMap.has(e);
		}
		delete(e) {
			return e instanceof Mm && (e = e.hash()), this.internalMap.delete(e);
		}
		*entries() {
			for (let [e, t] of this.internalMap.entries()) yield [Mm.unhash(e), t];
		}
		*keys() {
			for (let e of this.internalMap.keys()) yield Mm.unhash(e);
		}
		*values() {
			yield* this.internalMap.values();
		}
		forEach(e, t) {
			for (let [n, r] of this.entries()) e.call(t, r, n, this);
		}
		get size() {
			return this.internalMap.size;
		}
		clear() {
			this.internalMap.clear();
		}
	};
function Fm(e) {
	return e != null && e.profile?.vanished !== !0;
}
function Tce(e) {
	return Fm(e) && e.profile?.fake !== !0;
}
var Im = class e {
	static {
		this.PEACEFUL = new e(0);
	}
	static {
		this.EASY = new e(1);
	}
	static {
		this.NORMAL = new e(2);
	}
	static {
		this.HARD = new e(3);
	}
	constructor(e) {
		this.id = e;
	}
	getDifficultyId() {
		return this.id;
	}
	toString() {
		switch (this) {
			case e.PEACEFUL:
				return `peaceful`;
			case e.EASY:
				return `easy`;
			case e.NORMAL:
				return `normal`;
			case e.HARD:
				return `hard`;
		}
		throw Error(`Invalid difficulty: ${this}`);
	}
	static fromString(t) {
		switch (t) {
			case `peaceful`:
				return e.PEACEFUL;
			case `easy`:
				return e.EASY;
			case `normal`:
				return e.NORMAL;
			case `hard`:
				return e.HARD;
			default:
				throw Error(`Invalid difficulty: ${t}`);
		}
	}
};
function Ece(e) {
	let t = e.max.x - e.min.x,
		n = e.max.y - e.min.y,
		r = e.max.z - e.min.z;
	return (t + n + r) / 3;
}
var Lm = class extends lp {
		entityInit() {}
		owMyjRikSUfpylzTYHkBX(e) {
			let t = Ece(this.getEntityBoundingBox()) * 4;
			return isNaN(t) && (t = 4), (t *= 64), e < t * t;
		}
		constructor(e, t, n, r, i) {
			super(e),
				(this.identifier = B.FIREBALL),
				(this.type = `fireball`),
				(this.xTile = -1),
				(this.yTile = -1),
				(this.zTile = -1),
				(this.shootingEntity = t),
				this.setSize(1, 1),
				this.setLocationAndAngles(
					t.pos.x,
					t.pos.y + t.getEyeHeight(),
					t.pos.z,
					t.yaw,
					t.pitch,
				),
				this.setPosition(this.pos.x, this.pos.y, this.pos.z),
				(this.motion.x = this.motion.y = this.motion.z = 0);
			let a = Math.sqrt(n * n + r * r + i * i);
			a == 0 && (a = 1),
				(this.accelerationX = (n / a) * 0.1),
				(this.accelerationY = (r / a) * 0.1),
				(this.accelerationZ = (i / a) * 0.1);
			let o = 0.4,
				s = this.yaw;
			(this.motion.x = -Math.sin(s) * Math.cos(this.pitch) * o),
				(this.motion.z = -Math.cos(s) * Math.cos(this.pitch) * o),
				(this.motion.y = Math.sin(this.pitch) * o);
		}
		update() {
			if (
				this.world.isClient ||
				((this.shootingEntity == null || !this.shootingEntity.dead) &&
					this.world.isBlockLoaded(new I(this.pos.x, this.pos.y, this.pos.z)))
			) {
				if ((super.update(), this.setFire(1), this.inGround)) {
					if (
						this.world
							.getBlockState(new I(this.xTile, this.yTile, this.zTile))
							.getBlock()
							.equals(this.inTile)
					) {
						++this.ticksAlive, this.ticksAlive == 600 && this.setDead();
						return;
					}
					(this.inGround = !1),
						(this.motion.x *= Math.random() * 0.2),
						(this.motion.y *= Math.random() * 0.2),
						(this.motion.z *= Math.random() * 0.2),
						(this.ticksAlive = 0),
						(this.ticksInAir = 0);
				} else ++this.ticksInAir;
				let e = new E(this.pos.x, this.pos.y, this.pos.z),
					t = new E(
						this.pos.x + this.motion.x,
						this.pos.y + this.motion.y,
						this.pos.z + this.motion.z,
					),
					n = Kf(e, t, null, null, null, this.world);
				(e = new E(this.pos.x, this.pos.y, this.pos.z)),
					(t = new E(
						this.pos.x + this.motion.x,
						this.pos.y + this.motion.y,
						this.pos.z + this.motion.z,
					)),
					n != null && (t = new E(n.hitVec.x, n.hitVec.y, n.hitVec.z));
				let r = null,
					i = this.world.getEntitiesInAABBexcluding(
						this,
						rp(
							this.getEntityBoundingBox(),
							this.motion.x,
							this.motion.y,
							this.motion.z,
						).expandByScalar(1),
					),
					a = 0;
				for (let n = 0; n < i.length; ++n) {
					let o = i[n];
					if (
						o.canBeCollidedWith() &&
						(o.id != this.shootingEntity.id || this.ticksInAir >= 25)
					) {
						let n = tp(o.getEntityBoundingBox().expandByScalar(0.3), e, t);
						if (n != null) {
							let t = e.distanceToSquared(n.hitVec);
							(t < a || a == 0) && ((r = o), (a = t));
						}
					}
				}
				r != null && (n = new Gf(Wf.ENTITY, r.pos.clone(), null, null, r)),
					n != null && this.onImpact(n),
					(this.pos.x += this.motion.x),
					(this.pos.y += this.motion.y),
					(this.pos.z += this.motion.z);
				let o = Math.sqrt(
					this.motion.x * this.motion.x + this.motion.z * this.motion.z,
				);
				(this.yaw = Math.atan2(this.motion.z, this.motion.x) + Math.PI / 2),
					(this.pitch = Math.atan2(o, this.motion.y) - Math.PI / 2);
				let s = this.vbxkEetUCeCNUqY();
				if (this.inWater) {
					for (let e = 0; e < 4; ++e) {
						let e = 0.25;
						this.world.spawnParticle(
							L.WATER_BUBBLE,
							this.pos.x - this.motion.x * e,
							this.pos.y - this.motion.y * e,
							this.pos.z - this.motion.z * e,
							this.motion.x,
							this.motion.y,
							this.motion.z,
						);
					}
					s = 0.8;
				}
				(this.motion.x += this.accelerationX),
					(this.motion.y += this.accelerationY),
					(this.motion.z += this.accelerationZ),
					(this.motion.x *= s),
					(this.motion.y *= s),
					(this.motion.z *= s),
					this.world.spawnParticle(
						L.SMOKE_NORMAL,
						this.pos.x,
						this.pos.y + 0.5,
						this.pos.z,
						0,
						0,
						0,
					),
					this.setPosition(this.pos.x, this.pos.y, this.pos.z);
			} else this.setDead();
		}
		vbxkEetUCeCNUqY() {
			return 0.95;
		}
		canBeCollidedWith() {
			return !0;
		}
		GRRjNNWEMLoKoIwVfHVjIV() {
			return 1;
		}
		attackEntityFrom(e, t) {
			if (this.isEntityInvulnerable(e)) return !1;
			if ((this.setBeenAttacked(), e.getEntity() != null)) {
				let t = e.getEntity().getLook();
				return (
					t != null &&
						((this.motion.x = t.x),
						(this.motion.y = t.y),
						(this.motion.z = t.z),
						(this.accelerationX = this.motion.x * 0.1),
						(this.accelerationY = this.motion.y * 0.1),
						(this.accelerationZ = this.motion.z * 0.1)),
					e.getEntity() instanceof vp && (this.shootingEntity = e.getEntity()),
					!0
				);
			} else return !1;
		}
		toJSON() {
			return {
				...super.toJSON(),
				accelerationX: this.accelerationX,
				accelerationY: this.accelerationY,
				accelerationZ: this.accelerationZ,
				ticksInAir: this.ticksInAir,
				shootingEntity: this.shootingEntity,
				type: `$fireball`,
			};
		}
	},
	Dce = class extends tf {
		constructor(e, t, n, r) {
			super(e),
				(this.cancelled = !1),
				(this.location = t),
				(this.blocks = n),
				(this.blockYield = r);
		}
	};
function Oce(e) {
	return e == null
		? null
		: e instanceof Lm
			? (e.shootingEntity ?? null)
			: e instanceof vm
				? e.EBpfkqJZhSbHSp()
				: e instanceof vp
					? e
					: null;
}
var kce = class {
		constructor(e, t, n, r, i, a, o, s, c) {
			(this.affectedBlockPositions = []),
				(this.playerKnockbackMap = new Map()),
				(this.worldObj = e),
				(this.exploder = t),
				(this.explosionSize = a),
				(this.explosionX = n),
				(this.explosionY = r),
				(this.explosionZ = i),
				(this.isFlaming = o),
				(this.isSmoking = s),
				c && (this.affectedBlockPositions = c);
		}
		doExplosionA() {
			let e = new Cce();
			for (let t = 0; t < 16; ++t)
				for (let n = 0; n < 16; ++n)
					for (let r = 0; r < 16; ++r)
						if (t == 0 || t == 15 || n == 0 || n == 15 || r == 0 || r == 15) {
							let i = (t / 15) * 2 - 1,
								a = (n / 15) * 2 - 1,
								o = (r / 15) * 2 - 1,
								s = Math.sqrt(i * i + a * a + o * o);
							(i /= s), (a /= s), (o /= s);
							let c = this.explosionSize * (0.7 + Math.random() * 0.6),
								l = this.explosionX,
								u = this.explosionY,
								d = this.explosionZ;
							for (; c > 0; c -= 0.225) {
								let t = new I(l, u, d),
									n = this.worldObj.getBlockState(t);
								if (!n.getBlock().isAir()) {
									let e =
										this.exploder == null
											? n.getBlock().vsPUYUersofBeisRjoeJtk(null)
											: this.exploder.vsPUYUersofBeisRjoeJtk(
													this,
													this.worldObj,
													t,
													n,
												);
									c -= (e + 0.3) * 0.3;
								}
								c > 0 &&
									(this.exploder == null ||
										this.exploder.oigZwKmlGGzOIRW(
											this,
											this.worldObj,
											t,
											n,
											c,
										)) &&
									e.add(t),
									(l += i * 0.3),
									(u += a * 0.3),
									(d += o * 0.3);
							}
						}
			this.affectedBlockPositions = this.affectedBlockPositions.concat([...e]);
			let t = this.explosionSize * 2,
				n = Math.floor(this.explosionX - t - 1),
				r = Math.floor(this.explosionX + t + 1),
				i = Math.floor(this.explosionY - t - 1),
				a = Math.floor(this.explosionY + t + 1),
				o = Math.floor(this.explosionZ - t - 1),
				s = Math.floor(this.explosionZ + t + 1),
				c = this.worldObj.getEntitiesWithinAABB(
					null,
					new rr(new E(n, i, o), new E(r, a, s)),
				),
				l = new E(this.explosionX, this.explosionY, this.explosionZ);
			for (let e = 0; e < c.length; ++e) {
				let n = c[e];
				if (!n.FjhwGHzURrUrPRiowtgj()) {
					let e =
						n.QKSgAEYsEnY(this.explosionX, this.explosionY, this.explosionZ) /
						t;
					if (e <= 1) {
						let r = n.pos.x - this.explosionX,
							i = n.pos.y + n.getEyeHeight() - this.explosionY,
							a = n.pos.z - this.explosionZ,
							o = Math.sqrt(r * r + i * i + a * a);
						if (o != 0) {
							(r /= o), (i /= o), (a /= o);
							let s = this.worldObj.getBlockDensity(
									l,
									n.getEntityBoundingBox(),
								),
								c = (1 - e) * s;
							n.attackEntityFrom(
								hg.setExplosionSource(this),
								((c * c + c) / 2) * 8 * t + 1,
							);
							let u = n instanceof pg ? c : 1;
							(n.motion.x += r * u),
								(n.motion.y += i * u),
								(n.motion.z += a * u),
								n instanceof pg &&
									!n.abilities.invulnerable &&
									this.playerKnockbackMap.set(n, new E(r * c, i * c, a * c));
						}
					}
				}
			}
		}
		doExplosionB(e) {
			this.worldObj.playSoundAtPosition(
				`random.explode`,
				0.5,
				(1 + (Math.random() - Math.random()) * 0.2) * 0.7,
				new E(this.explosionX, this.explosionY, this.explosionZ),
			);
			let t =
				this.explosionSize >= 2 && this.isSmoking
					? L.EXPLOSION_HUGE
					: L.EXPLOSION_LARGE;
			if (
				(this.worldObj.spawnParticleForced(
					t,
					this.explosionX,
					this.explosionY,
					this.explosionZ,
					0,
					0,
					0,
					0,
					0,
				),
				this.isSmoking)
			) {
				let e = this.explosionSize * 0.6,
					t = Math.min(Math.floor(this.explosionSize * 6), 32);
				this.worldObj.spawnParticleForced(
					L.EXPLOSION_NORMAL,
					this.explosionX,
					this.explosionY,
					this.explosionZ,
					e,
					e,
					e,
					0.1,
					t,
				),
					this.worldObj.spawnParticleForced(
						L.SMOKE_NORMAL,
						this.explosionX,
						this.explosionY,
						this.explosionZ,
						e,
						e,
						e,
						0.05,
						t,
					);
			}
			if (this.isSmoking) {
				let t = new Dce(
					this.exploder,
					new E(this.explosionX, this.explosionY, this.explosionZ),
					this.affectedBlockPositions.map((e) => this.worldObj.getLiveBlock(e)),
					0.5,
				);
				if ((this.worldObj.handleEvent(t), !t.cancelled))
					for (let n of t.blocks) {
						let t = n.blockState.block,
							r = n.pos;
						if (e) {
							let e = r.x + Math.random(),
								t = r.y + Math.random(),
								n = r.z + Math.random(),
								i = e - this.explosionX,
								a = t - this.explosionY,
								o = n - this.explosionZ,
								s = Math.sqrt(i * i + a * a + o * o);
							(i /= s), (a /= s), (o /= s);
							let c = 0.5 / (s / this.explosionSize + 0.1);
							(c *= Math.random() * Math.random() + 0.3),
								(i *= c),
								(a *= c),
								(o *= c);
						}
						t.isAir() ||
							(this.worldObj.setAir(r),
							t.onBlockDestroyedByExplosion(this.worldObj, r, this));
					}
			}
			if (this.isFlaming)
				for (let e of this.affectedBlockPositions)
					this.worldObj.getBlockState(e).getBlock().isAir() &&
						this.worldObj.getBlockState(e.down()).getBlock().isFullBlock() &&
						Math.random() > 0.66 &&
						this.worldObj.setBlockState(e, G.fire.defaultState);
		}
		getPlayerKnockbackMap() {
			return this.playerKnockbackMap;
		}
		getPosition() {
			return { x: this.explosionX, y: this.explosionY, z: this.explosionZ };
		}
		getExplosivePlacedBy() {
			return Oce(this.exploder);
		}
		func_180342_d() {
			this.affectedBlockPositions.length = 0;
		}
		getAffectedBlockPositions() {
			return this.affectedBlockPositions;
		}
	},
	Ace = new Set([12, 13, 140, 26, 11, 10, 50, 30, 31, 158]),
	jce = new Set([
		2, 17, 130, 35, 36, 163, 164, 37, 38, 39, 165, 166, 167, 8, 9, 40, 41, 42,
		43, 127,
	]);
function Rm(e) {
	return jce.has(e) ? `none` : Ace.has(e) ? `snow` : `rain`;
}
function Mce(e) {
	return Rm(e) === `rain`;
}
var zm = class {
		static {
			this.MAX_PREFIX_LENGTH = 48;
		}
		constructor(e, t) {
			(this.name = e),
				(this.displayName = t),
				(this.color = `white`),
				(this.members = []),
				(this.friendlyFire = !1),
				(this.prefix = ``);
		}
		isEqual(e) {
			return this.name === e.name;
		}
		getName() {
			return this.name;
		}
		getDisplayName() {
			return this.displayName || this.name;
		}
		setDisplayName(e) {
			this.displayName = e;
		}
		setPrefix(e) {
			this.prefix = e;
		}
		addMember(e) {
			this.members.includes(e) || (this.members.push(e), (e.team = this));
		}
		removeMember(e) {
			let t = this.members.indexOf(e);
			t >= 0 && this.members.splice(t, 1), (e.team = null);
		}
		empty() {
			this.members.forEach((e) => (e.team = null)), (this.members.length = 0);
		}
		setColor(e) {
			this.color = e;
		}
		setFriendlyFire(e) {
			this.friendlyFire = e;
		}
		canAttack(e) {
			return e == null ? !0 : e !== this || this.friendlyFire;
		}
	},
	Bm = 256 * 256,
	Nce = class e {
		constructor(e = new Uint8Array(Bm)) {
			this.data = e;
		}
		static index(e, t, n) {
			return ((t & 255) << 8) | ((n & 15) << 4) | (e & 15);
		}
		getSky(t, n, r) {
			return this.data[e.index(t, n, r)] >> 4;
		}
		setSky(t, n, r, i) {
			let a = e.index(t, n, r);
			this.data[a] = (this.data[a] & 15) | ((i & 15) << 4);
		}
		getBlock(t, n, r) {
			return this.data[e.index(t, n, r)] & 15;
		}
		setBlock(t, n, r, i) {
			let a = e.index(t, n, r);
			this.data[a] = (this.data[a] & 240) | (i & 15);
		}
		compact() {}
		exportBytes(e) {
			e.set(this.data);
		}
		importBytes(e) {
			this.data.set(e);
		}
		byteSize() {
			return this.data.byteLength;
		}
	};
Bm >> 12;
function Vm(e, t, n) {
	return e.chunkProvider.isLoaded(t >> 4, n >> 4);
}
function Hm(e, t, n, r) {
	if (n >= 256) return 15;
	if (n < 0 || !Vm(e, t, r)) return 0;
	let i = e.getChunkByID(t >> 4, r >> 4).lightStorage;
	return i ? i.getSky(t, n, r) : 0;
}
function Um(e, t, n, r) {
	if (n < 0 || n >= 256 || !Vm(e, t, r)) return 0;
	let i = e.getChunkByID(t >> 4, r >> 4).lightStorage;
	return i ? i.getBlock(t, n, r) : 0;
}
function Wm(e, t, n, r) {
	if (n >= 256) return 15;
	if (n < 0) return 0;
	if (!Vm(e, t, r)) return 15;
	let i = e.getChunkByID(t >> 4, r >> 4).lightStorage;
	return i ? i.getSky(t, n, r) : 15;
}
function Gm(e, t, n, r) {
	if (n < 0 || n >= 256 || !Vm(e, t, r)) return 0;
	let i = e.getChunkByID(t >> 4, r >> 4).lightStorage;
	return i ? i.getBlock(t, n, r) : 0;
}
var Km = { lowerXZ: 0.1, upperXZ: 0.9, lowerY: 0.4, upperY: 0.6 },
	Pce = 0.014,
	qm = class e {
		get isClient() {
			return !1;
		}
		get isServer() {
			return !1;
		}
		constructor(e) {
			(this.dimensionId = e),
				(this.entities = new Map()),
				(this.livingEntityCount = 0),
				(this.players = new Map()),
				(this.totalTime = 0),
				(this.worldTime = 0),
				(this.tick = 0),
				(this.raining = !1),
				(this.thundering = !1),
				(this.rainingStrength = 0),
				(this.thunderingStrength = 0),
				(this.prevRainingStrength = 0),
				(this.prevThunderingStrength = 0),
				(this.frozen = !1),
				(this.loadedEntityList = []),
				(this.unloadedEntityList = new Map()),
				(this.loadedTileEntitiesMap = new Em()),
				(this.tileEntitiesToBeRemoved = []),
				(this.ambientTickCountdown = 0),
				(this.leaderboards = new Map()),
				(this.enchantmentHelper = new Ep()),
				(this.difficulty = Im.NORMAL),
				(this.simulationChunkSet = new Nm()),
				(this.teamMap = new Map()),
				(this.globalFriendlyFire = !1),
				(this.cachedChunk = null),
				(this.cachedChunkX = 0),
				(this.cachedChunkZ = 0),
				(this.neighborNotifyDepth = 0),
				(this.deferredNeighborNotifies = []),
				(this.deferredNotifyDropLogged = !1),
				(this.spawnPoint = null),
				(this.tileWakeDeferred = null),
				(this.collisionTimeThisTick = 0),
				(this.tileEntityTimeThisTick = 0),
				(this.spawnCreateTimeThisCycle = 0),
				(this.spawnedThisCycle = 0);
		}
		getActualHeight() {
			return this.dimensionId == -1 ? 128 : 256;
		}
		getVisibleChunks() {
			throw `Not implemented`;
		}
		getVisibleChunkCount() {
			throw `Not implemented`;
		}
		getTeams() {
			return Array.from(this.teamMap.values());
		}
		getGlobalFriendlyFire() {
			return this.globalFriendlyFire;
		}
		setGlobalFriendlyFire(e) {
			this.globalFriendlyFire = e;
			for (let t of this.teamMap.values()) t.setFriendlyFire(e);
		}
		addTeam(e, t) {
			if (this.teamMap.has(e)) throw `Team ${e} already exists`;
			let n = new zm(e, t);
			n.setFriendlyFire(this.globalFriendlyFire), this.teamMap.set(e, n);
		}
		removeTeam(e) {
			if (!this.teamMap.has(e)) throw `Team ${e} does not exist`;
			this.teamMap.delete(e);
		}
		emptyTeam(e) {
			if (!this.teamMap.has(e)) throw `Team ${e} does not exist`;
			this.teamMap.get(e)?.getDisplayName();
		}
		joinTeam(e, ...t) {
			let n = this.teamMap.get(e);
			n && t.forEach((e) => n.addMember(e));
		}
		leaveTeam(e, ...t) {
			let n = this.teamMap.get(e);
			n && t.forEach((e) => n.removeMember(e));
		}
		static {
			this.TEAM_OPTIONS = [`color`, `prefix`, `displayName`, `friendlyFire`];
		}
		modifyTeam(t, n, r) {
			let i = this.teamMap.get(t);
			if (!i) throw `Team ${t} does not exist`;
			if (n === `displayName`) i.setDisplayName(r);
			else if (n === `color`) i.setColor(r);
			else if (n === `friendlyFire`) i.setFriendlyFire(r === `true`);
			else if (n === `prefix`)
				i.setPrefix(r == null ? `` : String(r).slice(0, zm.MAX_PREFIX_LENGTH));
			else
				throw `Unknown team option "${n}" (expected: ${e.TEAM_OPTIONS.join(`, `)})`;
		}
		getMobLimit() {
			return 200;
		}
		getMobCapMultiplier() {
			return 1;
		}
		isDevMode() {
			return !1;
		}
		isChunkForced(e, t) {
			return !1;
		}
		getActiveChunkCount() {
			return 0;
		}
		getActiveChunks() {
			throw Error(`Method not implemented.`);
		}
		updateAllPlayersSleepingFlag() {}
		isBlockLoaded(e, t = !0) {
			return this.isValid(e) ? this.isChunkLoaded(e.x >> 4, e.z >> 4, t) : !1;
		}
		isChunkLoaded(e, t, n) {
			return !!this.chunkProvider.isLoaded(e, t);
		}
		isAreaLoaded(e, t, n = !0) {
			return this.isAreaLoadedCoord(e.x, e.y, e.z, t.x, t.y, t.z, n);
		}
		extendedLevelsInChunkCache() {
			return !1;
		}
		isAreaLoadedCoord(e, t, n, r, i, a, o) {
			if (i >= 0 && t < 256) {
				(e >>= 4), (n >>= 4), (r >>= 4), (a >>= 4);
				for (let t = e; t <= r; ++t)
					for (let e = n; e <= a; ++e)
						if (!this.isChunkLoaded(t, e, o)) return !1;
				return !0;
			} else return !1;
		}
		getChunk(e) {
			let t = e.x >> 4,
				n = e.z >> 4;
			return this.getChunkByID(t, n);
		}
		getChunkByID(e, t) {
			let n = this.cachedChunk;
			if (n !== null && this.cachedChunkX === e && this.cachedChunkZ === t)
				return n;
			let r = this.chunkProvider.provideChunk(e, t);
			return (
				r.isDummyChunk ||
					((this.cachedChunk = r),
					(this.cachedChunkX = e),
					(this.cachedChunkZ = t)),
				r
			);
		}
		invalidateChunkCache() {
			this.cachedChunk = null;
		}
		getBlock(e) {
			return this.getBlockState(e).getBlock();
		}
		getVoxelBrightness(e, t, n) {
			return 1;
		}
		getVoxelLightColor(e, t, n, r) {
			return (r.r = r.g = r.b = this.getVoxelBrightness(e, t, n)), r;
		}
		getBlockState(e) {
			if (!(e instanceof I))
				return S.error(`Invalid position: `, e), G.air.defaultState;
			let t = this.getChunk(e);
			return t == null ? G.air.defaultState : t.getBlockState(e);
		}
		setAir(e, t = 3) {
			this.setBlockState(e, G.air.defaultState, t);
		}
		setAirXYZ(e, t, n) {
			this.setBlockState(new I(e, t, n), G.air.defaultState);
		}
		isAir(e) {
			return this.getBlock(e).isAir();
		}
		areaPassesCheck(e, t, n) {
			for (let r of I.rxapmivfXuh(e, t)) if (!n(this.getBlock(r))) return !1;
			return !0;
		}
		setBlockState(e, t, n = 3) {
			let r = !1,
				i = this.getChunk(e);
			i && (r = i.setBlockState(e, t.id, (n & 8) == 0));
			let a = t.getBlock();
			return (
				this.isServer &&
					(r &&
						n & 1 &&
						(this.notifyNeighborsOfStateChange(e, a),
						a.hasComparatorInputOverride() &&
							this.updateComparatorOutputLevel(e, a)),
					r && this.updateObservingBlocksAt(e, a)),
				r
			);
		}
		updateObservingBlocksAt(e, t) {
			this.observeNeighbor(e.west(), F.EAST),
				this.observeNeighbor(e.east(), F.WEST),
				this.observeNeighbor(e.down(), F.UP),
				this.observeNeighbor(e.up(), F.DOWN),
				this.observeNeighbor(e.north(), F.SOUTH),
				this.observeNeighbor(e.south(), F.NORTH);
		}
		observeNeighbor(e, t) {
			let n = this.getBlockState(e),
				r = n.getBlock();
			r.observesNeighbors && r.observedNeighborChanged(this, e, n, t);
		}
		setBlockRaw(e, t) {
			let n = this.getChunk(e);
			n && n.setBlockState(e, t);
		}
		static {
			this.MAX_NEIGHBOR_NOTIFY_DEPTH = 32;
		}
		static {
			this.MAX_DEFERRED_NOTIFY_DRAIN = 1e5;
		}
		notifyBlockOfStateChange(e, t) {
			let n = this.getBlockState(e);
			n.block.onNeighborBlockChange(this, e, n, t);
		}
		notifyNeighborsOfStateChange(t, n) {
			if (this.neighborNotifyDepth >= e.MAX_NEIGHBOR_NOTIFY_DEPTH) {
				this.deferredNeighborNotifies.push({ pos: t, block: n });
				return;
			}
			this.neighborNotifyDepth++;
			try {
				this.notifyBlockOfStateChange(t.west(), n),
					this.notifyBlockOfStateChange(t.east(), n),
					this.notifyBlockOfStateChange(t.down(), n),
					this.notifyBlockOfStateChange(t.up(), n),
					this.notifyBlockOfStateChange(t.north(), n),
					this.notifyBlockOfStateChange(t.south(), n);
			} finally {
				this.neighborNotifyDepth--,
					this.neighborNotifyDepth === 0 &&
						this.deferredNeighborNotifies.length > 0 &&
						this.drainDeferredNeighborNotifies();
			}
		}
		drainDeferredNeighborNotifies() {
			let t = 0;
			for (
				;
				this.deferredNeighborNotifies.length > 0 &&
				t < e.MAX_DEFERRED_NOTIFY_DRAIN;
			) {
				let { pos: e, block: n } = this.deferredNeighborNotifies.shift();
				this.neighborNotifyDepth++;
				try {
					this.notifyBlockOfStateChange(e.west(), n),
						this.notifyBlockOfStateChange(e.east(), n),
						this.notifyBlockOfStateChange(e.down(), n),
						this.notifyBlockOfStateChange(e.up(), n),
						this.notifyBlockOfStateChange(e.north(), n),
						this.notifyBlockOfStateChange(e.south(), n);
				} finally {
					this.neighborNotifyDepth--;
				}
				t++;
			}
			this.deferredNeighborNotifies.length > 0 &&
				((this.deferredNeighborNotifies.length = 0),
				this.deferredNotifyDropLogged ||
					((this.deferredNotifyDropLogged = !0),
					S.error(
						`Neighbour-update cascade exceeded ${e.MAX_DEFERRED_NOTIFY_DRAIN} deferred updates — remainder dropped (runaway structure collapse)`,
					)));
		}
		notifyNeighborsOfStateExcept(e, t, n) {
			n != F.WEST && this.notifyBlockOfStateChange(e.west(), t),
				n != F.EAST && this.notifyBlockOfStateChange(e.east(), t),
				n != F.DOWN && this.notifyBlockOfStateChange(e.down(), t),
				n != F.UP && this.notifyBlockOfStateChange(e.up(), t),
				n != F.NORTH && this.notifyBlockOfStateChange(e.north(), t),
				n != F.SOUTH && this.notifyBlockOfStateChange(e.south(), t);
		}
		playSoundAtEntity(e, t, n = 1, r = 1) {}
		playSoundAtPosition(e, t = 1, n = 1, r) {}
		playSound(e, t = 1, n = 1) {}
		playSoundToPlayer(e, t, n = 1, r = 1) {}
		playSoundAtPositionClientSidePredicted(e, t = 1, n = 1, r, i) {
			this.isClient
				? this.playSoundAtPosition(e, t * 0.7, n, r)
				: this.playSoundToNearExcept(i, e, t, n, r);
		}
		playPlaceSoundAtPositionClientSidePredicted(e, t, n) {
			if (!e) return;
			let r = e.getPlaceSound(),
				{ volume: i, frequency: a } = e,
				o = t.add(new E(0.5, 0.5, 0.5));
			this.playSoundAtPositionClientSidePredicted(r, i, a, o, n);
		}
		spawnEntityInWorld(e) {
			if (
				this.isServer &&
				e instanceof _m &&
				this.getLivingEntityCount() > this.getMobLimit()
			)
				return !1;
			if (e instanceof vm) {
				let e = 0;
				for (let t of this.entities.values()) t instanceof vm && ++e;
				if (e >= 50) return !1;
			}
			let t = Math.floor(e.pos.x / 16),
				n = Math.floor(e.pos.z / 16),
				r = e.forceSpawn;
			return (
				e instanceof pg && (r = !0),
				!r && !this.isChunkLoaded(t, n, !0)
					? !1
					: (this.getChunkByID(t, n).addEntity(e),
						this.loadedEntityList.includes(e) || this.loadedEntityList.push(e),
						this.onEntityAdded(e),
						!0)
			);
		}
		setEntityState(e, t) {}
		broadcastDeathMotion(e) {}
		getEntityTracker() {}
		loadEntities(e) {
			this.loadedEntityList = this.loadedEntityList.concat(e);
			for (let t of e) this.onEntityAdded(t);
		}
		onEntityAdded(e) {
			let t = !this.entities.has(e.id);
			this.entities.set(e.id, e),
				t && e instanceof _m && this.livingEntityCount++;
		}
		markChunkDirty(e) {
			if (!this.isBlockLoaded(e)) return;
			let t = this.getChunk(e);
			t && t.setChunkModified();
		}
		addItem(e, t) {
			return null;
		}
		getEntityItem(e, t, n) {
			return new kp(this, e, new E(t.x, t.y + n, t.z));
		}
		getServer() {
			throw `Not implemented`;
		}
		getConfigurationManager() {
			throw `Not implemented`;
		}
		resetUpdateEntityTick() {}
		getTopSolidOrLiquidBlock(e) {
			let t = this.getChunk(e),
				n,
				r;
			for (
				n = new I(e.getX(), t.getTopFilledSegment() + 16, e.getZ());
				n.getY() >= 0;
				n = r
			) {
				r = n.down();
				let e = t.getBlock(r.x, r.y, r.z).getMaterial();
				if (e.blocksMovement() && e != R.leaves) break;
			}
			return n;
		}
		canBlockBePlaced(e, t, n, r) {
			let i = this.getBlockState(t).block;
			if (!e || t.y >= 256 || t.y < 0) return !1;
			let a = n ? null : e.getCollisionBoundingBox(this, t);
			return a != null && !this.checkNoEntityCollision(a, r)
				? !1
				: i.isReplaceable && e.block.canPlaceBlockAt(this, t);
		}
		checkNoEntityCollision(e, t) {
			e.max.y -= 0.01;
			let n = this.getEntitiesWithinAABB(null, e);
			for (let t of n)
				if (
					!t.dead &&
					t.canBeCollidedWith() &&
					!(t instanceof pg && t.mode.isSpectator()) &&
					e.intersectsBox(t.getEntityBoundingBox())
				)
					return !1;
			return !0;
		}
		emitToAllNearExcept(e, t, n, r, i, a, o) {}
		playSoundToNearExcept(e, t, n, r, i) {}
		static {
			this.mutableblockpos = new I(0, 0, 0);
		}
		static {
			this.pos1 = new I(0, 0, 0);
		}
		static {
			this.pos2 = new I(0, 0, 0);
		}
		static {
			this.materialAccelPos = new I(0, 0, 0);
		}
		static {
			this.materialAccelVec = new E();
		}
		static {
			this.collisionScratchPos = new I(0, 0, 0);
		}
		static {
			this.scanScratchPos = new I(0, 0, 0);
		}
		static {
			this.entityNearScratchBox = new rr(new E(), new E());
		}
		static {
			this.pooledBoxes = [];
		}
		static {
			this.pooledList = [];
		}
		getCollidingBoundingBoxes(t, n, r = !1) {
			let i = n,
				a,
				o = 0;
			if (
				(r ? ((a = e.pooledList), (a.length = 0)) : (a = []), t instanceof pg)
			) {
				let t = 1e-7;
				e.pos1.set(i.min.x + t, i.min.y + t - 1, i.min.z + t),
					e.pos2.set(i.max.x - t, i.max.y - t, i.max.z - t);
			} else
				e.pos1.set(i.min.x, i.min.y, i.min.z),
					e.pos2.set(i.max.x, i.max.y, i.max.z);
			for (let i = e.pos1.x; i <= e.pos2.x; ++i)
				for (let s = e.pos1.z; s <= e.pos2.z; ++s)
					for (let c = e.pos1.y; c <= e.pos2.y; ++c) {
						e.mutableblockpos.setInt(i, c, s);
						let l = this.getBlockState(e.mutableblockpos),
							u = l.getBlock();
						if (!u.isAir()) {
							if (u.usesDefaultCollision) {
								let t = u.bbox,
									l = i + t.min.x,
									d = c + t.min.y,
									f = s + t.min.z,
									p = i + t.max.x,
									m = c + t.max.y,
									h = s + t.max.z;
								if (
									n.max.x >= l &&
									n.min.x <= p &&
									n.max.y >= d &&
									n.min.y <= m &&
									n.max.z >= f &&
									n.min.z <= h
								)
									if (r) {
										let t = e.pooledBoxes;
										o === t.length && t.push(new rr());
										let n = t[o++];
										n.min.set(l, d, f), n.max.set(p, m, h), a.push(n);
									} else a.push(new rr(new E(l, d, f), new E(p, m, h)));
								continue;
							}
							e.collisionScratchPos.setInt(i, c, s),
								u.addCollisionBoxesToList(
									this,
									e.collisionScratchPos,
									l,
									n,
									a,
									t,
								);
						}
					}
			return a;
		}
		isAnyLiquid(t) {
			let n = Math.floor(t.min.x),
				r = Math.floor(t.max.x),
				i = Math.floor(t.min.y),
				a = Math.floor(t.max.y),
				o = Math.floor(t.min.z),
				s = Math.floor(t.max.z);
			for (let t = n; t <= r; ++t)
				for (let n = i; n <= a; ++n)
					for (let r = o; r <= s; ++r)
						if (
							(e.scanScratchPos.set(t, n, r),
							this.getBlockState(e.scanScratchPos)
								.getBlock()
								.material.isLiquid())
						)
							return !0;
			return !1;
		}
		isFlammableWithin(t) {
			let n = Math.floor(t.min.x),
				r = Math.floor(t.max.x),
				i = Math.floor(t.min.y),
				a = Math.floor(t.max.y),
				o = Math.floor(t.min.z),
				s = Math.floor(t.max.z);
			for (let t = n; t <= r; ++t)
				for (let n = i; n <= a; ++n)
					for (let r = o; r <= s; ++r) {
						e.scanScratchPos.set(t, n, r);
						let i = this.getBlockState(e.scanScratchPos).getBlock();
						if (i.equals(G.fire) || i.equals(G.lava)) return !0;
					}
			return !1;
		}
		handleMaterialAcceleration(t, n, r) {
			let i = Math.floor(t.min.x),
				a = Math.floor(t.max.x + 1),
				o = Math.floor(t.min.y),
				s = Math.floor(t.max.y + 1),
				c = Math.floor(t.min.z),
				l = Math.floor(t.max.z + 1),
				u = !1,
				d = e.materialAccelVec.set(0, 0, 0),
				f = e.materialAccelPos;
			for (let e = o; e < s; ++e)
				for (let t = i; t < a; ++t)
					for (let n = c; n < l; ++n) {
						f.set(t, e, n);
						let i = this.getBlockState(f),
							a = i.getBlock();
						if (
							a.type === `liquid` &&
							s >= e + 1 - $p.getLiquidHeightPercent(i.getProp(`level`))
						) {
							if (
								((u = !0),
								(d = a.modifyAcceleration(this, f, r, d)),
								a === G.lava)
							) {
								let i = r.getEntityBoundingBox();
								t >= Math.floor(i.min.x + Km.lowerXZ) &&
									t < Math.floor(i.max.x + Km.upperXZ) &&
									e >= Math.floor(i.min.y + Km.lowerY) &&
									e < Math.floor(i.max.y + Km.upperY) &&
									n >= Math.floor(i.min.z + Km.lowerXZ) &&
									n < Math.floor(i.max.z + Km.upperXZ) &&
									(r.inLava = !0);
							}
							if (d.length() > 0) {
								d = d.normalize();
								let e = Pce;
								(r.motion.x += d.x * e),
									(r.motion.y += d.y * e),
									(r.motion.z += d.z * e);
							}
							return !0;
						}
					}
			return u;
		}
		getEntitiesWithinAABBExcludingEntity(e, t) {
			return this.getEntitiesInAABBexcluding(e, t);
		}
		getEntitiesInAABBexcluding(e, t, n) {
			let r = Math.floor((t.min.x - 2) / 16),
				i = Math.floor((t.max.x + 2) / 16),
				a = Math.floor((t.min.z - 2) / 16),
				o = Math.floor((t.max.z + 2) / 16),
				s = [];
			for (let c = r; c <= i; ++c)
				for (let r = a; r <= o; ++r)
					this.isChunkLoaded(c, r, !0) &&
						this.getChunkByID(c, r).getEntitiesWithinAABBForEntity(e, t, s, n);
			return s;
		}
		getDifficulty() {
			return this.difficulty;
		}
		setDifficulty(e) {
			this.difficulty = e;
		}
		updatePlayerInventory(e) {}
		onEntityRemoved(e) {}
		removeEntity(e) {
			if (
				(e.riddenByEntity != null && e.riddenByEntity.mountEntity(null),
				e.ridingEntity != null && e.mountEntity(null),
				e.setDead(),
				e instanceof pg)
			) {
				this.players.delete(e.id),
					this.updateAllPlayersSleepingFlag(),
					e.addedToChunk &&
						this.isChunkLoaded(e.chunkCoordX, e.chunkCoordZ, !0) &&
						this.getChunkByID(
							e.chunkCoordX,
							e.chunkCoordZ,
						).removeEntityAllSections(e);
				let t = Math.floor(e.pos.x / 16),
					n = Math.floor(e.pos.z / 16);
				(t !== e.chunkCoordX || n !== e.chunkCoordZ) &&
					this.isChunkLoaded(t, n, !0) &&
					this.getChunkByID(t, n).removeEntityAllSections(e),
					(e.addedToChunk = !1);
				let r = this.loadedEntityList.indexOf(e);
				r >= 0 && this.loadedEntityList.splice(r, 1), this.onEntityRemoved(e);
			}
		}
		updateEntities() {
			if (this.unloadedEntityList.size)
				for (let e = this.loadedEntityList.length - 1; e >= 0; --e) {
					let t = this.loadedEntityList[e];
					t instanceof pg ||
						(this.unloadedEntityList.has(t.id) &&
							this.loadedEntityList.splice(e, 1));
				}
			for (let e of this.unloadedEntityList.values()) {
				let t = e.chunkCoordX,
					n = e.chunkCoordZ;
				e.addedToChunk &&
					this.isChunkLoaded(t, n, !0) &&
					this.getChunkByID(t, n).removeEntity(e);
			}
			for (let e of this.unloadedEntityList.values()) this.onEntityRemoved(e);
			this.unloadedEntityList.clear();
			for (let e = this.loadedEntityList.length - 1; e >= 0; --e) {
				let t = this.loadedEntityList[e];
				if (t.ridingEntity != null) {
					if (!t.ridingEntity.dead && t.ridingEntity.riddenByEntity == t)
						continue;
					(t.ridingEntity.riddenByEntity = null), (t.ridingEntity = null);
				}
				if ((t.dead || this.updateEntity(t), t.dead)) {
					let n = t.chunkCoordX,
						r = t.chunkCoordZ;
					t.addedToChunk &&
						this.isChunkLoaded(n, r, !0) &&
						this.getChunkByID(n, r).removeEntity(t),
						this.loadedEntityList.splice(e, 1),
						this.onEntityRemoved(t);
				}
			}
			if (this.tileEntitiesToBeRemoved.length) {
				for (let e of this.tileEntitiesToBeRemoved)
					this.loadedTileEntitiesMap.delete(e.pos);
				this.tileEntitiesToBeRemoved.length = 0;
			}
			let e = performance.now();
			for (let e of this.loadedTileEntitiesMap.values())
				e.canTick && e.update();
			this.tileEntityTimeThisTick = performance.now() - e;
		}
		isValid(e) {
			return (
				e.x >= -4e6 &&
				e.z >= -4e6 &&
				e.x < 4e6 &&
				e.z < 4e6 &&
				e.y >= 0 &&
				e.y < 256
			);
		}
		getTileEntity(e) {
			if (!this.isValid(e)) return null;
			let t = this.getChunk(e);
			return t == null ? null : t.getTileEntity(e, !0);
		}
		addTileEntity(e) {
			this.loadedTileEntitiesMap.set(e.pos, e);
		}
		markTileEntityForUpdate(e) {}
		setTileEntity(e, t) {
			t != null &&
				(t.setPos(e),
				(t.world = this),
				this.getChunk(e)?.addTileEntity(t),
				this.addTileEntity(t));
		}
		addTileEntities(e) {
			e.forEach((e) => this.addTileEntity(e));
		}
		removeTileEntity(e) {
			this.loadedTileEntitiesMap.delete(e),
				this.getChunk(e)?.removeTileEntity(e);
		}
		markTileEntityForRemoval(e) {
			this.tileEntitiesToBeRemoved.push(e);
		}
		unloadEntities(e) {
			for (let t of e) this.unloadedEntityList.set(t.id, t);
		}
		addBlockEvent(e, t, n, r) {
			t.onBlockEventReceived(this, e, this.getBlockState(e), n, r);
		}
		reconcileBlock(e, t) {}
		forceBlockUpdateTick(e, t) {
			(this.scheduledUpdatesAreImmediate = !0),
				e.updateTick(this, t, this.getBlockState(t)),
				(this.scheduledUpdatesAreImmediate = !1);
		}
		getRenderDistanceChunks() {
			throw Error(`Should be implemented by subclass!`);
		}
		setActivePlayerChunksAndCheckLight() {
			this.ambientTickCountdown > 0 && --this.ambientTickCountdown;
		}
		static doesBlockHaveSolidTopSurface(e, t) {
			let n = e.getBlockState(t),
				r = n.block;
			return r.isFullBlock()
				? !0
				: r instanceof nm
					? n.getProp(`half`) == `top`
					: r instanceof em
						? n.getProp(`type`) == `top` || n.getProp(`type`) == `double`
						: !1;
		}
		isBlockNormalCube(e, t) {
			if (!this.isValid(e) || this.getChunk(e).isEmpty()) return t;
			{
				let t = this.getBlockState(e),
					n = this.getBlockState(e).getBlock();
				return n.material.isOpaque() && n.isFullCube(t);
			}
		}
		ensureSpawnLighting(e, t) {
			return !1;
		}
		getLightBrightness(e) {
			let t = Hm(this, e.x, e.y, e.z) - this.getSkylightSubtracted(),
				n = Um(this, e.x, e.y, e.z);
			return Math.max(n, t < 0 ? 0 : t) / 15;
		}
		isRedstoneEnabled() {
			return !0;
		}
		enchantingRequiresLapis() {
			return !0;
		}
		isBlockIndirectlyGettingPowered(e) {
			let t = 0;
			for (let n of F.VALUES) {
				let r = this.getRedstonePower(e.offset(n), n);
				if (r >= 15) return 15;
				r > t && (t = r);
			}
			return t;
		}
		isSidePowered(e, t) {
			return this.getRedstonePower(e, t) > 0;
		}
		getRedstonePower(e, t) {
			let n = this.getBlockState(e),
				r = n.getBlock();
			return r.isNormalCube(n)
				? this.getStrongPower(e)
				: r.getWeakPower(this, e, n, t);
		}
		getStrongPowerWithDirection(e, t) {
			let n = this.getBlockState(e);
			return n.getBlock().getStrongPower(this, e, n, t);
		}
		isBlockPowered(e) {
			return this.getRedstonePower(e.down(), F.DOWN) > 0 ||
				this.getRedstonePower(e.up(), F.UP) > 0 ||
				this.getRedstonePower(e.north(), F.NORTH) > 0 ||
				this.getRedstonePower(e.south(), F.SOUTH) > 0 ||
				this.getRedstonePower(e.west(), F.WEST) > 0
				? !0
				: this.getRedstonePower(e.east(), F.EAST) > 0;
		}
		getStrongPower(e, t) {
			if (t) {
				let n = this.getBlockState(e);
				return n.getBlock().getStrongPower(this, e, n, t);
			}
			let n = 0;
			return (
				(n = Math.max(n, this.getStrongPowerWithDirection(e.down(), F.DOWN))),
				n >= 15
					? n
					: ((n = Math.max(n, this.getStrongPowerWithDirection(e.up(), F.UP))),
						n >= 15
							? n
							: ((n = Math.max(
									n,
									this.getStrongPowerWithDirection(e.north(), F.NORTH),
								)),
								n >= 15
									? n
									: ((n = Math.max(
											n,
											this.getStrongPowerWithDirection(e.south(), F.SOUTH),
										)),
										n >= 15
											? n
											: ((n = Math.max(
													n,
													this.getStrongPowerWithDirection(e.west(), F.WEST),
												)),
												n >= 15 ||
													(n = Math.max(
														n,
														this.getStrongPowerWithDirection(e.east(), F.EAST),
													)),
												n))))
			);
		}
		scheduleUpdate(e, t, n) {}
		updateBlockTick(e, t, n, r) {}
		getEntitiesWithinAABB(e, t, n) {
			let r = Math.floor((t.min.x - 2) / 16),
				i = Math.floor((t.max.x + 2) / 16),
				a = Math.floor((t.min.z - 2) / 16),
				o = Math.floor((t.max.z + 2) / 16),
				s = [];
			for (let n = r; n <= i; ++n)
				for (let r = a; r <= o; ++r)
					this.isChunkLoaded(n, r, !0) &&
						this.getChunkByID(n, r).getEntitiesOfTypeWithinAABB(e, t, s);
			return s;
		}
		collectItemQueryChunks(e, t, n, r, i) {
			let a = Math.floor((e - 2) / 16),
				o = Math.floor((n + 2) / 16),
				s = Math.floor((t - 2) / 16),
				c = Math.floor((r + 2) / 16);
			for (let e = a; e <= o; ++e)
				for (let t = s; t <= c; ++t)
					this.isChunkLoaded(e, t, !0) && i.push(this.getChunkByID(e, t));
		}
		forEachEntityNear(t, n, r, i) {
			let a = e.entityNearScratchBox;
			a.min.set(t - r, 0, n - r), a.max.set(t + r, 256, n + r);
			let o = this.getEntitiesWithinAABB(null, a);
			for (let e = 0; e < o.length; e++) i(o[e]);
		}
		findNearestEntityWithinAABB(e, t, n) {
			let r = this.getEntitiesWithinAABB(e, t),
				i = null,
				a = Number.MAX_VALUE;
			for (let e = 0; e < r.length; ++e) {
				let t = r[e];
				if (t.id != n.id) {
					let e = n.pos.distanceToSquared(t.pos);
					e <= a && ((i = t), (a = e));
				}
			}
			return i;
		}
		isBlockTickPending(e, t) {
			return !1;
		}
		updateComparatorOutputLevel(e, t) {
			for (let n of Qd.getHorizontal()) {
				let r = e.offset(n);
				if (this.isBlockLoaded(r)) {
					let e = this.getBlockState(r);
					G.comparator.isAssociated(e.getBlock())
						? e.getBlock().onNeighborBlockChange(this, r, e, t)
						: e.getBlock().isNormalCube(e) &&
							((r = r.offset(n)),
							(e = this.getBlockState(r)),
							G.comparator.isAssociated(e.getBlock()) &&
								e.getBlock().onNeighborBlockChange(this, r, e, t));
				}
			}
		}
		spawnParticle(e, t, n, r, i, a, o, ...s) {}
		spawnParticleForced(e, t, n, r, i, a, o, s, c = 0, ...l) {}
		getClosestPlayerToEntity(e, t) {
			return this.getClosestPlayer(e.pos.x, e.pos.y, e.pos.z, t);
		}
		getClosestPlayer(e, t, n, r) {
			let i = -1,
				a = null;
			for (let o of this.playersIterator()) {
				let s = o.pos.x - e,
					c = o.pos.y - t,
					l = o.pos.z - n,
					u = s * s + c * c + l * l;
				(r < 0 || u < r * r) && (i == -1 || u < i) && ((i = u), (a = o));
			}
			return a;
		}
		isAnyPlayerWithinRangeAt(e, t, n, r) {
			for (let i of this.playersIterator())
				if (!i.isSpectator()) {
					let a = i.pos.x - e,
						o = i.pos.y - t,
						s = i.pos.z - n,
						c = a * a + o * o + s * s;
					if (r < 0 || c < r * r) return !0;
				}
			return !1;
		}
		getSpawnPoint() {
			return this.spawnPoint ?? new I(0, 50, 0);
		}
		countEntities(e) {
			let t = 0;
			for (let n of this.loadedEntityList)
				(!(n instanceof _m) || !n.zyLlAatztjOmlJsrBEd()) &&
					e == n.creatureClass &&
					++t;
			return t;
		}
		countCreatureClasses() {
			let e = new Map();
			for (let t of this.loadedEntityList) {
				if (t instanceof _m && t.zyLlAatztjOmlJsrBEd()) continue;
				let n = t.creatureClass;
				n != null && e.set(n, (e.get(n) ?? 0) + 1);
			}
			return e;
		}
		getChunkProvider() {
			return this.chunkProvider;
		}
		getSpawnListEntryForTypeAt(e, t) {
			let n = this.getChunkProvider().getPossibleCreatures(e, t);
			return n != null && n.length ? xf.getRandomItemNoWeight(n) : null;
		}
		canCreatureTypeSpawnHere(e, t, n) {
			let r = this.getChunkProvider().getPossibleCreatures(e, n);
			if (r == null) return !1;
			for (let e of r) if (e.entityClass == t.entityClass) return !0;
			return !1;
		}
		playersIterator() {
			return this.players.values();
		}
		shouldTickEntityAI(e) {
			return !0;
		}
		restPhysicsEnabled() {
			return !1;
		}
		sleepingHoppersEnabled() {
			return !1;
		}
		noteTileContentChange(e) {
			if (this.tileWakeDeferred !== null) {
				this.tileWakeDeferred.push(e.x, e.z);
				return;
			}
			this.bumpTileStampAt(e.x, e.z);
		}
		bumpTileStampAt(e, t) {
			this.sleepingHoppersEnabled() &&
				this.isChunkLoaded(e >> 4, t >> 4, !0) &&
				this.getChunkByID(e >> 4, t >> 4).bumpTileStamp(e & 15, t & 15);
		}
		shouldTickEntityCollision(e) {
			return !0;
		}
		getPlayerCount() {
			return this.players.size;
		}
		getVisiblePlayerCount() {
			let e = 0;
			for (let t of this.playersIterator()) Tce(t) && e++;
			return e;
		}
		*visiblePlayersIterator() {
			for (let e of this.playersIterator()) Fm(e) && (yield e);
		}
		getPlayerById(e) {
			return this.players.get(e) ?? null;
		}
		getAllPlayerNames() {
			let e = [];
			for (let t of this.visiblePlayersIterator()) e.push(t.profile.username);
			return e;
		}
		getEntityCount() {
			return this.entities.size;
		}
		getLivingEntityCount() {
			return this.livingEntityCount;
		}
		reconcileLivingEntityCount() {
			let e = 0;
			for (let t of this.entities.values()) t instanceof _m && ++e;
			this.livingEntityCount = e;
		}
		getLiveBlock(e) {
			return new _f(this.getBlockState(e), this, e);
		}
		sendMessageToAllPlayers(e, t) {}
		sendMessageToAllPlayersExcept(e, t, n) {}
		sendAnnouncementToAllPlayers(...e) {}
		getBlockDensity(e, t) {
			let n = 1 / ((t.max.x - t.min.x) * 2 + 1),
				r = 1 / ((t.max.y - t.min.y) * 2 + 1),
				i = 1 / ((t.max.z - t.min.z) * 2 + 1),
				a = (1 - Math.floor(1 / n) * n) / 2,
				o = (1 - Math.floor(1 / i) * i) / 2;
			if (n >= 0 && r >= 0 && i >= 0) {
				let s = 0,
					c = 0;
				for (let l = 0; l <= 1; l += n)
					for (let n = 0; n <= 1; n += r)
						for (let r = 0; r <= 1; r += i) {
							let i = t.min.x + (t.max.x - t.min.x) * l,
								u = t.min.y + (t.max.y - t.min.y) * n,
								d = t.min.z + (t.max.z - t.min.z) * r;
							Kf(new E(i + a, u, d + o), e, !1, !1, !1, this) ?? ++s, ++c;
						}
				return s / c;
			} else return 0;
		}
		createExplosion(e, t, n, r, i, a) {
			return this.newExplosion(e, t, n, r, i, !1, a);
		}
		newExplosion(e, t, n, r, i, a, o) {
			let s = new kce(this, e, t, n, r, i, a, o);
			return s.doExplosionA(), s.doExplosionB(!0), s;
		}
		isAABBInMaterial(e, t) {
			let n = Math.floor(e.min.x),
				r = Math.floor(e.max.x + 1),
				i = Math.floor(e.min.y),
				a = Math.floor(e.max.y + 1),
				o = Math.floor(e.min.z),
				s = Math.floor(e.max.z + 1),
				c = new I(0, 0, 0);
			for (let l = n; l < r; ++l)
				for (let n = i; n < a; ++n)
					for (let r = o; r < s; ++r) {
						c.set(l, n, r);
						let i = this.getBlockState(c);
						if (i.getBlock().getMaterial() === t) {
							let t = i.getProp(`level`),
								r = n + 1;
							if ((t < 8 && (r = n + 1 - t / 8), r >= e.min.y)) return !0;
						}
					}
			return !1;
		}
		updateEntity(e, t = !0) {
			let n = Math.floor(e.pos.x),
				r = Math.floor(e.pos.z),
				i =
					!t ||
					this.isClient ||
					this.isAreaLoadedCoord(n - 16, 0, r - 16, n + 16, 0, r + 16, !0);
			if (!i && e.despawnsInUnloadedChunks()) {
				e.setDead();
				return;
			}
			if (i || e.updatesInUnloadedAreas()) {
				(e.prevPitch = e.pitch),
					(e.prevYaw = e.yaw),
					t && (++e.ticksExisted, e.isRiding() ? e.tAfYQisWrsUy() : e.update());
				let n = Math.floor(e.pos.x / 16),
					r = Math.floor(e.pos.y / 16),
					i = Math.floor(e.pos.z / 16);
				if (
					!e.addedToChunk ||
					e.chunkCoordX != n ||
					e.chunkCoordY != r ||
					e.chunkCoordZ != i
				) {
					let t = !e.dead && this.isChunkLoaded(n, i, !0);
					(t || e.dead) &&
						(e.addedToChunk &&
							this.isChunkLoaded(e.chunkCoordX, e.chunkCoordZ, !0) &&
							this.getChunkByID(
								e.chunkCoordX,
								e.chunkCoordZ,
							).removeEntityAtIndex(e, e.chunkCoordY),
						t
							? ((e.addedToChunk = !0), this.getChunkByID(n, i).addEntity(e))
							: (e.addedToChunk = !1));
				}
				t &&
					e.addedToChunk &&
					e.riddenByEntity != null &&
					(!e.riddenByEntity.dead && e.riddenByEntity.ridingEntity == e
						? this.updateEntity(e.riddenByEntity)
						: ((e.riddenByEntity.ridingEntity = null),
							(e.riddenByEntity = null)));
			}
		}
		handleEvent(e) {}
		isDaytime() {
			return this.dimensionId === 0 ? this.worldTime % 24e3 < 12e3 : !1;
		}
		getCelestialAngle() {
			let e = (this.worldTime % 24e3) / 24e3 - 0.25;
			e < 0 && (e += 1), e > 1 && --e;
			let t = 1 - (Math.cos(e * Math.PI) + 1) / 2;
			return e + (t - e) / 3;
		}
		getSkylightSubtracted() {
			if (this.dimensionId !== 0) return 0;
			let e = 1 - (Math.cos(this.getCelestialAngle() * Math.PI * 2) * 2 + 0.5);
			e = e < 0 ? 0 : e > 1 ? 1 : e;
			let t = 1 - e;
			return (
				(t *= 1 - ((this.getRainStrength() || 0) * 5) / 16),
				(t *= 1 - ((this.getThunderStrength() || 0) * 5) / 16),
				Math.floor((1 - t) * 11)
			);
		}
		resetWeather() {
			(this.raining = !1),
				(this.thundering = !1),
				(this.rainingStrength = 0),
				(this.thunderingStrength = 0),
				(this.prevRainingStrength = 0),
				(this.prevThunderingStrength = 0);
		}
		updateWeatherStrengths() {
			(this.prevRainingStrength = this.rainingStrength),
				(this.prevThunderingStrength = this.thunderingStrength);
			let e = this.rainingStrength + (this.raining ? 0.01 : -0.01);
			this.rainingStrength = e < 0 ? 0 : e > 1 ? 1 : e;
			let t = this.thunderingStrength + (this.thundering ? 0.01 : -0.01);
			this.thunderingStrength = t < 0 ? 0 : t > 1 ? 1 : t;
		}
		getRainStrength(e = 1) {
			return (
				this.prevRainingStrength +
				(this.rainingStrength - this.prevRainingStrength) * e
			);
		}
		getThunderStrength(e = 1) {
			return (
				(this.prevThunderingStrength +
					(this.thunderingStrength - this.prevThunderingStrength) * e) *
				this.getRainStrength(e)
			);
		}
		isRaining() {
			return this.getRainStrength() > 0.2;
		}
		isThundering() {
			return this.getThunderStrength() > 0.9;
		}
		getStormDarkening(e = 1) {
			return (
				(1 - (this.getRainStrength(e) * 5) / 16) *
				(1 - (this.getThunderStrength(e) * 5) / 16)
			);
		}
		getBiomeAt(e) {
			return this.getChunk(e).getBiomeAt(e.x, e.y, e.z);
		}
		isRainingAt(e) {
			return !this.isRaining() || Rm(this.getBiomeAt(e)) !== `rain`
				? !1
				: this.canSeeSky(new I(e.x, e.y, e.z));
		}
		canSnowAt(e) {
			return !this.isRaining() || Rm(this.getBiomeAt(e)) !== `snow`
				? !1
				: this.canSeeSky(new I(e.x, e.y, e.z));
		}
		canLightningStrike(e) {
			return !this.isRaining() ||
				!this.isThundering() ||
				!Mce(this.getBiomeAt(e))
				? !1
				: this.canSeeSky(new I(e.x, e.y, e.z));
		}
		canSeeSky(e) {
			return this.getChunk(e).canSeeSky(e);
		}
		ensureSpawnPoint() {}
		checkBlockCollision(e) {
			let t = Math.floor(e.min.x),
				n = Math.floor(e.max.x),
				r = Math.floor(e.min.y),
				i = Math.floor(e.max.y),
				a = Math.floor(e.min.z),
				o = Math.floor(e.max.z);
			for (let e = t; e <= n; ++e)
				for (let t = r; t <= i; ++t)
					for (let n = a; n <= o; ++n)
						if (
							!this.getBlockState(new I(e, t, n))
								.getBlock()
								.isAir()
						)
							return !0;
			return !1;
		}
		isSpawnChunk(e, t) {
			let n = this.getSpawnPoint(),
				r = e * 16 + 8 - n.getX(),
				i = t * 16 + 8 - n.getZ();
			return r >= -128 && r <= 128 && i >= -128 && i <= 128;
		}
		getLightFromNeighbors(e) {
			return 15;
		}
		getCommandRegistry() {
			return null;
		}
		getMobGriefing() {
			return !0;
		}
		getTntExplodes() {
			return !0;
		}
		isFallDamageEnabled() {
			return !0;
		}
		removePlayerEntityDangerously(e) {
			e.setDead(),
				e instanceof pg &&
					(this.players.delete(e.id), this.updateAllPlayersSleepingFlag());
			let t = e.chunkCoordX,
				n = e.chunkCoordZ;
			e.addedToChunk &&
				this.isChunkLoaded(t, n, !0) &&
				this.getChunkByID(t, n).removeEntity(e),
				this.loadedEntityList.splice(this.loadedEntityList.indexOf(e), 1),
				this.onEntityRemoved(e);
		}
	},
	Jm = class extends Xp {
		constructor(e, t, n) {
			super(e, t, n), (this.isTileEntity = !0), (this.isBlockContainer = !0);
		}
		isCactusAround(e, t) {
			return (
				this.isCactus(e, t, F.NORTH) ||
				this.isCactus(e, t, F.SOUTH) ||
				this.isCactus(e, t, F.WEST) ||
				this.isCactus(e, t, F.EAST)
			);
		}
		isCactus(e, t, n) {
			return e.getBlockState(t.offset(n)).getBlock().name == `cactus`;
		}
		isBesideCactus(e, t) {
			return (
				this.isCactus(e, t, F.NORTH) ||
				this.isCactus(e, t, F.SOUTH) ||
				this.isCactus(e, t, F.WEST) ||
				this.isCactus(e, t, F.EAST)
			);
		}
		getRenderType() {
			return Yp.NO_RENDER;
		}
		onBlockEventReceived(e, t, n, r, i) {
			super.onBlockEventReceived(e, t, n, r, i);
			let a = e.getTileEntity(t);
			return a == null ? !1 : a.receiveClientEvent(r, i);
		}
	},
	Ym = (function (e) {
		return (e.HEAD = `head`), (e.FOOT = `foot`), e;
	})({}),
	Xm = class e extends Jm {
		static {
			this.PART = new Gp(`part`, [`head`, `foot`]);
		}
		static {
			this.OCCUPIED = new Up(`occupied`);
		}
		constructor(e) {
			super(e, R.cloth, z.piston),
				(this.defaultState = this.defaultState
					.withState(`part`, `foot`)
					.withState(`occupied`, !1)),
				this.setBedBounds();
		}
		getRenderType() {
			return Yp.TESR;
		}
		createNewTileEntity(e) {
			return new gf();
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (
				e.isClient ||
				(n.getProp(`part`) != `head` &&
					((t = t.offset(n.getProp(`facing`))),
					(n = e.getBlockState(t)),
					n.getBlock() != this))
			)
				return !0;
			if (e.dimensionId != -1) {
				if (n.getProp(`occupied`)) {
					if (this.getPlayerInBed(e, t) != null)
						return r.sendMessage(`This bed is occupied`), !0;
					(n = n.withState(`occupied`, !1)), e.setBlockState(t, n, 4);
				}
				let i = r.usIEkGbY(t);
				return i == fg.OK
					? ((n = n.withState(`occupied`, !0)), e.setBlockState(t, n, 4), !0)
					: (i == fg.NOT_POSSIBLE_NOW
							? r.sendMessage(`You can only sleep at night`)
							: i == fg.NOT_SAFE && r.sendMessage(`There are monsters nearby`),
						!0);
			} else {
				e.setAir(t);
				let r = t.offset(n.getProp(`facing`).getOpposite());
				return (
					e.getBlockState(r).getBlock() == this && e.setAir(r),
					e.newExplosion(null, t.x + 0.5, t.y + 0.5, t.z + 0.5, 5, !0, !0),
					!0
				);
			}
		}
		getPlayerInBed(e, t) {
			for (let n of e.playersIterator())
				if (
					n.playerLocation &&
					n.isPlayerSleeping() &&
					n.playerLocation.equals(t)
				)
					return n;
			return null;
		}
		isFullCube(e) {
			return !1;
		}
		isOpaqueCube() {
			return !1;
		}
		setBlockBoundsBasedOnState(e, t) {
			this.setBedBounds();
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = n.getProp(`facing`);
			n.getProp(`part`) == `head`
				? e.getBlockState(t.offset(i.getOpposite())).getBlock() != this &&
					e.setAir(t)
				: e.getBlockState(t.offset(i)).getBlock() != this &&
					(e.setAir(t), e.isServer && this.dropBlockAsItem(e, t, n, 0));
		}
		getItemDropped(e, t) {
			return e.getProp(`part`) == `head` ? null : W.getItemByName(this.name);
		}
		setBedBounds() {
			this.setBlockBounds(0, 0, 0, 1, 0.5625, 1);
		}
		static getSafeExitLocation(t, n, r) {
			let i = t.getBlockState(n).getProp(`facing`),
				a = n.x,
				o = n.y,
				s = n.z;
			for (let n = 0; n <= 1; ++n) {
				let c = a - i.getFrontOffsetX() * n - 1,
					l = s - i.getFrontOffsetZ() * n - 1,
					u = c + 2,
					d = l + 2;
				for (let n = c; n <= u; ++n)
					for (let i = l; i <= d; ++i) {
						let a = new I(n, o, i);
						if (e.hasRoomForPlayer(t, a)) {
							if (r <= 0) return a;
							--r;
						}
					}
			}
			return null;
		}
		static hasRoomForPlayer(e, t) {
			return (
				qm.doesBlockHaveSolidTopSurface(e, t.down()) &&
				!e.getBlockState(t).getBlock().material.isSolid() &&
				!e.getBlockState(t.up()).getBlock().material.isSolid()
			);
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			n.getProp(`part`) == `foot` &&
				super.dropBlockAsItemWithChance(e, t, n, r, 0);
		}
		getMobilityFlag() {
			return 1;
		}
		getItem(e, t) {
			return W.getItemByName(this.name);
		}
		onBlockHarvested(e, t, n, r) {
			if (r.abilities.creative && n.getProp(`part`) == `head`) {
				let r = t.offset(n.getProp(`facing`).getOpposite());
				e.getBlockState(r).getBlock() == this && e.setAir(r);
			}
		}
		getMetaFromState(e) {
			let t = 0;
			return (
				(t |= e.getProp(`facing`).getHorizontalIndex()),
				e.getProp(`part`) == `head` &&
					((t |= 8), e.getProp(`occupied`) && (t |= 4)),
				t
			);
		}
		onLanded(e, t) {
			t.sneak
				? super.onLanded(e, t)
				: t.motion.y < 0 && (t.motion.y = -t.motion.y * 0.8);
		}
	};
function Zm(e, t, n, r) {
	if (!r) return 1;
	let i = Ep.getMaxEnchantmentLevel(Tp.soulSpeed.effectId, e.getInventory());
	if (i <= 0) return 1;
	let a = t.getBlockState(new I(n.x, n.y - 0.5, n.z)).getBlock();
	return a.name !== `soul_sand` && a.name !== `soul_soil`
		? 1
		: 1 + 0.3 * (1 + 0.35 * i);
}
function Fce(e) {
	let t = Ep.getMaxEnchantmentLevel(Tp.swiftSneak.effectId, e.getInventory());
	return Math.min(0.3 + 0.15 * t, 1);
}
function Ice(e) {
	return Ep.getMaxEnchantmentLevel(Tp.soulSpeed.effectId, e.getInventory());
}
var Qm = `BackpackItems`;
function Lce(e) {
	let t = e.map((e) => (e != null && e.stackSize > 0 ? e.toJSON() : null));
	if (!t.some(Boolean)) return ``;
	let n = JSON.stringify(t);
	return n.length <= 524288 ? n : ``;
}
function Rce(e, t) {
	let n = Array(t).fill(null);
	if (typeof e != `string` || e.length === 0) return n;
	let r;
	try {
		r = JSON.parse(e);
	} catch {
		return n;
	}
	if (!Array.isArray(r)) return n;
	for (let e = 0; e < r.length && e < t; e++) {
		let t = r[e];
		if (!t) continue;
		let i = U.fromJSON(t);
		i && i.item && (n[e] = i);
	}
	return n;
}
function $m(e) {
	return e != null && typeof e.item?.getBackpackSlots == `function`;
}
function eh(e, t) {
	if (!$m(e)) return e;
	let n = e.item.getBackpackSlots();
	for (let r of t) {
		if (!$m(r)) continue;
		let t = r.data?.[Qm];
		if (
			!(typeof t != `string` || t.length === 0) &&
			!(r.item.getBackpackSlots() > n)
		) {
			(e.data ??= {}), (e.data[Qm] = t);
			break;
		}
	}
	return e;
}
var th = null;
function zce(e) {
	(th = e), (rh = null), (ih = null);
}
var Bce = {};
function nh() {
	return th ?? Bce;
}
var rh = null,
	ih = null,
	ah = [];
function Vce(e) {
	th ||= {};
	let t = String(e.result.id);
	(th[t] ??= []).push(e),
		ah.push({ key: t, recipe: e }),
		(rh = null),
		(ih = null);
}
function Hce(e) {
	for (let t = ah.length - 1; t >= 0; t--) {
		let { key: n, recipe: r } = ah[t];
		if (!e.has(r.result.id)) continue;
		let i = th?.[n];
		if (i) {
			let e = i.indexOf(r);
			e >= 0 && i.splice(e, 1), i.length === 0 && th && delete th[n];
		}
		ah.splice(t, 1);
	}
	(rh = null), (ih = null);
}
function Uce() {
	for (let { key: e, recipe: t } of ah) {
		let n = th?.[e];
		if (!n) continue;
		let r = n.indexOf(t);
		r >= 0 && n.splice(r, 1), n.length === 0 && th && delete th[e];
	}
	(ah.length = 0), (rh = null), (ih = null);
}
function Wce(e) {
	return e.length === 0 ? [] : typeof e[0] == `number` ? [e] : e;
}
function oh(e) {
	let t = 0,
		n = e.length;
	for (; t < n && e[t].every((e) => !e); ) t++;
	for (; n > t && e[n - 1].every((e) => !e); ) n--;
	if (t >= n) return [];
	let r = 1 / 0,
		i = 0;
	for (let a = t; a < n; a++)
		for (let t = 0; t < e[a].length; t++)
			e[a][t] && ((r = Math.min(r, t)), (i = Math.max(i, t + 1)));
	let a = [];
	for (let o = t; o < n; o++) {
		let t = [];
		for (let n = r; n < i; n++) t.push(e[o][n] || 0);
		a.push(t);
	}
	return a;
}
function sh(e) {
	return e.map((e) => e.join(`,`)).join(`|`);
}
function Gce(e) {
	return e.map((e) => [...e].reverse());
}
function Kce() {
	if (((rh = new Map()), (ih = new Map()), th))
		for (let e in th) {
			let t = th[e];
			for (let e of t)
				if (e.ingredients) {
					let t = [...e.ingredients].sort((e, t) => e - t).join(`,`);
					rh.has(t) || rh.set(t, e.result);
				} else if (e.inShape) {
					let t = oh(Wce(e.inShape));
					if (!t.length) continue;
					let n = sh(t);
					ih.has(n) || ih.set(n, e.result);
					let r = sh(Gce(t));
					ih.has(r) || ih.set(r, e.result);
				}
		}
}
function qce(e) {
	let t = W.getItemById(e.id);
	return t ? new U(t, e.count) : null;
}
function ch(e) {
	if (!th) return null;
	(!ih || !rh) && Kce();
	let t = [],
		n = [];
	for (let r = 0; r < e.height; r++) {
		let i = [];
		for (let t = 0; t < e.width; t++) {
			let a = e.getStackInSlot(r * e.width + t),
				o = a == null ? 0 : a.item.id;
			i.push(o), o && n.push(o);
		}
		t.push(i);
	}
	if (!n.length) return null;
	let r = ih.get(sh(oh(t))),
		i = r ? void 0 : rh.get(n.sort((e, t) => e - t).join(`,`)),
		a = r ?? i;
	if (!a) return null;
	let o = [];
	for (let t = 0; t < e.width * e.height; t++) o.push(e.getStackInSlot(t));
	return eh(qce(a), o);
}
var lh = new Map(),
	uh = new Map(),
	dh = 0;
function Jce(e) {
	if (typeof e?.id != `string` || !e.id.includes(`:`))
		throw Error(`Dynamic slot id must be namespaced (pack:slot): ${e?.id}`);
	if (e.render !== `accessory` && e.render !== `hotbar`)
		throw Error(
			`Dynamic slot ${e.id} has unknown render "${e.render}" (accessory | hotbar)`,
		);
	if (
		e.accepts != null &&
		(!Array.isArray(e.accepts) || e.accepts.some((e) => typeof e != `string`))
	)
		throw Error(`Dynamic slot ${e.id} accepts must be an array of item names`);
}
function Yce(e, t) {
	return Jce(e), lh.set(t, e), dh++, e;
}
function Xce() {
	return [...lh.entries()]
		.map(([e, t]) => ({ index: e, def: t }))
		.sort((e, t) => e.index - t.index);
}
function Zce(e, t) {
	Qce();
	for (let n of e)
		try {
			Yce(n.def, n.index), uh.set(n.def.id, n.index);
		} catch (e) {
			t?.(e);
		}
}
function Qce() {
	lh.size !== 0 && (lh.clear(), dh++);
}
function fh() {
	return uh.size;
}
function ph(e) {
	let t = uh.get(e);
	return t === void 0 ? -1 : t;
}
function mh(e, t) {
	let n = lh.get(e);
	return !n || n.accepts === void 0
		? !0
		: n.accepts.length === 0
			? !1
			: n.accepts.includes(t);
}
function $ce(e) {
	for (let [t] of lh) if (mh(t, e)) return !0;
	return !1;
}
function ele(e, t) {
	let n = -1;
	for (let [r] of lh)
		if (mh(r, e) && (n < 0 && (n = r), r >= t.length || t[r] == null)) return r;
	return n;
}
function tle(e, t) {
	for (let [n] of lh) if (mh(n, e) && (n >= t.length || t[n] == null)) return n;
	return -1;
}
var hh = class e extends Wu {
		static {
			this.CHEST_SLOT = 1;
		}
		constructor() {
			super(`elytra`);
		}
		isWings() {
			return !0;
		}
		getItemEnchantability() {
			return 15;
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(t, n, r) {
			let i = r.inventory.armor[e.CHEST_SLOT];
			return (r.inventory.armor[e.CHEST_SLOT] = t), i;
		}
	},
	gh = class {
		constructor(e, t, n, r) {
			(this.inventory = e),
				(this.slotIndex = t),
				(this.xDisplayPosition = n),
				(this.yDisplayPosition = r);
		}
		getSlotIndex() {
			return this.slotIndex;
		}
		onSlotChange(e, t) {
			if (e != null && t != null && e.item.equals(t.item)) {
				let n = t.stackSize - e.stackSize;
				n > 0 && this.onCrafting(e, n);
			}
		}
		onCrafting(e, t) {}
		onPickupFromSlot(e, t) {
			this.onSlotChanged();
		}
		isItemValid(e) {
			return !0;
		}
		getStack() {
			return this.inventory.getStackInSlot(this.slotIndex);
		}
		getHasStack() {
			return this.getStack() != null;
		}
		putStack(e) {
			this.inventory.setInventorySlotContents(this.slotIndex, e),
				this.onSlotChanged();
		}
		onSlotChanged() {
			this.inventory.markDirty();
		}
		getSlotStackLimit() {
			return this.inventory.getInventoryStackLimit();
		}
		getItemStackLimit(e) {
			return this.getSlotStackLimit();
		}
		getSlotTexture() {
			return null;
		}
		decrStackSize(e) {
			return this.inventory.decrStackSize(this.slotIndex, e);
		}
		canTakeStack(e) {
			return !0;
		}
		canTakePartial() {
			return !0;
		}
		canBeHovered() {
			return !0;
		}
		isHere(e, t) {
			return e == this.inventory && t == this.slotIndex;
		}
	},
	_h = class e {
		constructor() {
			(this.inventoryItemStacks = []),
				(this.inventorySlots = []),
				(this.windowId = 0),
				(this.transactionID = 0),
				(this.dragMode = -1),
				(this.dragEvent = 0),
				(this.dragSlots = new Set()),
				(this.crafters = []),
				(this.playerList = new Set());
		}
		addSlotToContainer(e) {
			return (
				(e.slotNumber = this.inventorySlots.length),
				this.inventorySlots.push(e),
				this.inventoryItemStacks.push(null),
				e
			);
		}
		addPlayerInventorySlots(e, t) {
			for (let n = 0; n < 3; ++n)
				for (let r = 0; r < 9; ++r)
					this.addSlotToContainer(
						new gh(e, r + n * 9 + 9, 8 + r * 18, t + n * 18),
					);
			for (let n = 0; n < 9; ++n)
				this.addSlotToContainer(new gh(e, n, 8 + n * 18, t + 58));
		}
		onCraftGuiOpened(e) {
			if (this.crafters.find((t) => t === e))
				throw `Listener already listening`;
			this.crafters.push(e),
				e.updateCraftingInventory(this, this.getInventory()),
				this.detectAndSendChanges();
		}
		removeCraftingListener(e) {
			let t = this.crafters.indexOf(e);
			t !== -1 && this.crafters.splice(t, 1);
		}
		getInventory() {
			let e = [];
			for (let t = 0; t < this.inventorySlots.length; ++t)
				e.push(this.inventorySlots[t].getStack());
			return e;
		}
		detectAndSendChanges() {
			for (let e = 0; e < this.inventorySlots.length; ++e) {
				let t = this.inventorySlots[e].getStack(),
					n = this.inventoryItemStacks[e];
				if (!U.areItemStacksEqual(t, n)) {
					(n = t == null ? null : t.clone()), (this.inventoryItemStacks[e] = n);
					for (let t = 0; t < this.crafters.length; ++t)
						this.crafters[t].sendSlotContents(this, e, n);
				}
			}
		}
		static {
			this.RESYNC_SENTINEL = Object.freeze({});
		}
		resyncForeignSlots(e) {
			for (let t = 0; t < this.inventorySlots.length; ++t) {
				let n = this.inventorySlots[t];
				n == null || n.inventory === e || this.forceResyncSlot(t);
			}
		}
		forceResyncSlot(t) {
			let n = this.inventorySlots[t];
			n != null &&
				(this.inventoryItemStacks[t] =
					n.getStack() == null ? e.RESYNC_SENTINEL : null);
		}
		enchantItem(e, t) {
			return !1;
		}
		updateItemName(e) {}
		getSlot(e) {
			return this.inventorySlots[e];
		}
		inventoryIndexForContainerSlot(e, t) {
			let n = this.inventorySlots[e];
			return n == null || n.inventory !== t ? null : n.getSlotIndex();
		}
		transferStackInSlot(e, t) {
			let n = this.inventorySlots[t];
			return n == null ? null : n.getStack();
		}
		static extractDragMode(e) {
			return (e >> 2) & 3;
		}
		static getDragEvent(e) {
			return e & 3;
		}
		static getButtonType(e, t) {
			return (e & 3) | ((t & 3) << 2);
		}
		static isValidDragMode(e, t) {
			return e == 0 || e == 1 ? !0 : e == 2 && t.abilities.creative;
		}
		resetDrag() {
			(this.dragEvent = 0), this.dragSlots.clear();
		}
		static canAddItemToSlot(e, t, n) {
			let r = e == null || !e.getHasStack();
			return (
				e != null &&
					e.getHasStack() &&
					t != null &&
					t.isItemEqual(e.getStack()) &&
					U.areItemStackTagsEqual(e.getStack(), t) &&
					(r ||=
						e.getStack().stackSize + (n ? 0 : t.stackSize) <=
						t.getMaxStackSize()),
				r
			);
		}
		static computeStackSize(e, t, n, r) {
			switch (t) {
				case 0:
					n.stackSize = Math.floor(n.stackSize / e.size);
					break;
				case 1:
					n.stackSize = 1;
					break;
				case 2:
					n.stackSize = n.item.getItemStackLimit();
			}
			n.stackSize += r;
		}
		canDragIntoSlot(e) {
			return !0;
		}
		slotClick(t, n, r, i) {
			let a = null,
				o = i.inventory;
			if (r == 5) {
				let r = this.dragEvent;
				if (
					((this.dragEvent = e.getDragEvent(n)),
					(r != 1 || this.dragEvent != 2) && r != this.dragEvent)
				)
					this.resetDrag();
				else if (o.getItemStack() == null) this.resetDrag();
				else if (this.dragEvent == 0)
					(this.dragMode = e.extractDragMode(n)),
						e.isValidDragMode(this.dragMode, i)
							? ((this.dragEvent = 1), this.dragSlots.clear())
							: this.resetDrag();
				else if (this.dragEvent == 1) {
					let n = this.inventorySlots[t];
					n != null &&
						e.canAddItemToSlot(n, o.getItemStack(), !0) &&
						n.isItemValid(o.getItemStack()) &&
						o.getItemStack().stackSize > this.dragSlots.size &&
						this.canDragIntoSlot(n) &&
						this.dragSlots.add(n);
				} else if (this.dragEvent == 2) {
					if (this.dragSlots.size > 0) {
						let t = o.getItemStack().clone(),
							n = o.getItemStack().stackSize;
						for (let r of this.dragSlots)
							if (
								r != null &&
								e.canAddItemToSlot(r, o.getItemStack(), !0) &&
								r.isItemValid(o.getItemStack()) &&
								o.getItemStack().stackSize >= this.dragSlots.size &&
								this.canDragIntoSlot(r)
							) {
								let i = t.clone(),
									a = r.getHasStack() ? r.getStack().stackSize : 0;
								e.computeStackSize(this.dragSlots, this.dragMode, i, a),
									i.stackSize > i.getMaxStackSize() &&
										(i.stackSize = i.getMaxStackSize()),
									i.stackSize > r.getItemStackLimit(i) &&
										(i.stackSize = r.getItemStackLimit(i)),
									(n -= i.stackSize - a),
									r.putStack(i);
							}
						n <= 0 ? (t = null) : (t.stackSize = n), o.setItemStack(t);
					}
					this.resetDrag();
				} else this.resetDrag();
			} else if (this.dragEvent != 0) this.resetDrag();
			else if ((r == 0 || r == 1) && (n == 0 || n == 1))
				if (t == -999) {
					if (
						o.getItemStack() != null &&
						(n == 0 &&
							(i.doDlwbiPXvDnNCYMF(o.getItemStack()), o.setItemStack(null)),
						n == 1)
					) {
						let e = o.getItemStack();
						i.doDlwbiPXvDnNCYMF(e.splitStack(1)),
							o.getItemStack().stackSize == 0 && o.setItemStack(null);
					}
				} else if (r == 1) {
					if (t < 0) return null;
					let e = this.inventorySlots[t];
					if (e != null && e.canTakeStack(i)) {
						let r = this.transferStackInSlot(i, t);
						if (r != null) {
							let o = r.getItem();
							(a = r.clone()),
								e.getStack() != null &&
									e.getStack().getItem().equals(o) &&
									this.retrySlotClick(t, n, !0, i);
						}
					}
				} else {
					if (t < 0) return null;
					let e = this.inventorySlots[t];
					if (e != null) {
						let t = e.getStack(),
							r = o.getItemStack();
						if ((t != null && (a = t.clone()), t == null)) {
							if (r != null && e.isItemValid(r)) {
								let t = n == 0 ? r.stackSize : 1;
								t > e.getItemStackLimit(r) && (t = e.getItemStackLimit(r)),
									r.stackSize >= t && e.putStack(r.splitStack(t)),
									r.stackSize == 0 && o.setItemStack(null);
							}
						} else if (e.canTakeStack(i)) {
							if (r == null) {
								let r =
										n == 0 ? t.stackSize : Math.floor((t.stackSize + 1) / 2),
									a = e.decrStackSize(r);
								o.setItemStack(a),
									t.stackSize == 0 && e.putStack(null),
									e.onPickupFromSlot(i, o.getItemStack());
							} else if (e.isItemValid(r))
								if (
									t.getItem().equals(r.getItem()) &&
									t.getMetadata() == r.getMetadata() &&
									U.areItemStackTagsEqual(t, r)
								) {
									let i = n == 0 ? r.stackSize : 1;
									i > e.getItemStackLimit(r) - t.stackSize &&
										(i = e.getItemStackLimit(r) - t.stackSize),
										i > r.getMaxStackSize() - t.stackSize &&
											(i = r.getMaxStackSize() - t.stackSize),
										r.splitStack(i),
										r.stackSize == 0 && o.setItemStack(null),
										(t.stackSize += i);
								} else
									r.stackSize <= e.getItemStackLimit(r) &&
										(e.putStack(r), o.setItemStack(t));
							else if (
								t.getItem().equals(r.getItem()) &&
								r.getMaxStackSize() > 1 &&
								(!t.getHasSubtypes() || t.getMetadata() == r.getMetadata()) &&
								U.areItemStackTagsEqual(t, r)
							) {
								let n = t.stackSize;
								n > 0 &&
									n + r.stackSize <= r.getMaxStackSize() &&
									((r.stackSize += n),
									(t = e.decrStackSize(n)),
									t.stackSize == 0 && e.putStack(null),
									e.onPickupFromSlot(i, o.getItemStack()));
							}
						}
						e.onSlotChanged();
					}
				}
			else if (r == 2 && ((n >= 0 && n < 9) || n == 40)) {
				let e = this.inventorySlots[t];
				if (e.canTakeStack(i)) {
					let t = o.getStackInSlot(n),
						r = t == null || (e.inventory === o && e.isItemValid(t)),
						a = -1;
					if (
						(r || ((a = o.JEXTHfhvZPAzxBMkzu()), (r ||= a > -1)),
						e.getHasStack() && r)
					) {
						let r = e.getStack();
						o.setInventorySlotContents(n, r.clone()),
							(e.inventory !== o || !e.isItemValid(t)) && t != null
								? a > -1 &&
									(o.addItemStackToInventory(t),
									e.decrStackSize(r.stackSize),
									e.putStack(null),
									e.onPickupFromSlot(i, r))
								: (e.decrStackSize(r.stackSize),
									e.putStack(t),
									e.onPickupFromSlot(i, r));
					} else
						!e.getHasStack() &&
							t != null &&
							e.isItemValid(t) &&
							(o.setInventorySlotContents(n, null), e.putStack(t));
				}
			} else if (
				r == 3 &&
				i.abilities.creative &&
				o.getItemStack() == null &&
				t >= 0
			) {
				let e = this.inventorySlots[t];
				if (e != null && e.getHasStack()) {
					let t = e.getStack().clone();
					(t.stackSize = t.getMaxStackSize()), o.setItemStack(t);
				}
			} else if (r == 4 && o.getItemStack() == null && t >= 0) {
				let e = this.inventorySlots[t];
				if (e != null && e.getHasStack() && e.canTakeStack(i)) {
					let t = e.decrStackSize(n == 0 ? 1 : e.getStack().stackSize);
					e.onPickupFromSlot(i, t), i.dropPlayerItemWithRandomChoice(t, !0);
				}
			} else if (r == 6 && t >= 0) {
				let r = this.inventorySlots[t],
					a = o.getItemStack();
				if (
					a != null &&
					(r == null || !r.getHasStack() || !r.canTakeStack(i))
				) {
					let t = n == 0 ? 0 : this.inventorySlots.length - 1,
						r = n == 0 ? 1 : -1;
					for (let n = 0; n < 2; ++n)
						for (
							let o = t;
							o >= 0 &&
							o < this.inventorySlots.length &&
							a.stackSize < a.getMaxStackSize();
							o += r
						) {
							let t = this.inventorySlots[o];
							if (
								t.getHasStack() &&
								e.canAddItemToSlot(t, a, !0) &&
								t.canTakeStack(i) &&
								this.canMergeSlot(a, t) &&
								(n != 0 ||
									t.getStack().stackSize != t.getStack().getMaxStackSize())
							) {
								let e = Math.min(
										a.getMaxStackSize() - a.stackSize,
										t.getStack().stackSize,
									),
									n = t.decrStackSize(e);
								(a.stackSize += e),
									n.stackSize <= 0 && t.putStack(null),
									t.onPickupFromSlot(i, n);
							}
						}
				}
				this.detectAndSendChanges();
			} else if (r == 7 && t >= 0 && o.getItemStack() == null) {
				let e = this.inventorySlots[t];
				if (
					e != null &&
					e.getHasStack() &&
					e.canTakeStack(i) &&
					e.canTakePartial()
				) {
					let t = e.getStack();
					a = t.clone();
					let r = Math.max(1, Math.min(Math.floor(n), t.stackSize));
					o.setItemStack(e.decrStackSize(r)),
						t.stackSize == 0 && e.putStack(null),
						e.onPickupFromSlot(i, o.getItemStack()),
						e.onSlotChanged();
				}
			}
			return a;
		}
		canMergeSlot(e, t) {
			return !0;
		}
		retrySlotClick(e, t, n, r) {
			this.slotClick(e, t, 1, r);
		}
		onContainerClosed(e) {
			let t = e.inventory;
			t.getItemStack() != null &&
				(e.dropPlayerItemWithRandomChoice(t.getItemStack(), !1),
				t.setItemStack(null));
		}
		onCraftMatrixChanged(e) {
			this.detectAndSendChanges();
		}
		putStackInSlot(e, t) {
			this.getSlot(e).putStack(t);
		}
		putStacksInSlots(e) {
			for (let t = 0; t < e.length; ++t) this.getSlot(t).putStack(e[t]);
		}
		updateProgressBar(e, t) {}
		getNextTransactionID(e) {
			return ++this.transactionID, this.transactionID;
		}
		allowsSpectatorClicks() {
			return !1;
		}
		getCanCraft(e) {
			return !this.playerList.has(e);
		}
		setCanCraft(e, t) {
			t ? this.playerList.delete(e) : this.playerList.add(e);
		}
		handleShiftTransfer(e, t, n, r = !0) {
			let i = this.inventorySlots[e];
			if (i == null || !i.getHasStack()) return null;
			let a = i.getStack(),
				o = a.clone();
			if (!n(a, i, o)) return null;
			if ((a.stackSize == 0 ? i.putStack(null) : i.onSlotChanged(), r)) {
				if (a.stackSize == o.stackSize) return null;
				i.onPickupFromSlot(t, a);
			}
			return o;
		}
		transferStackByRegions(e, t, n, r, i = !0) {
			return this.handleShiftTransfer(
				e,
				t,
				(t) => {
					for (let r of n)
						if (e >= r.from && e < r.to)
							return this.mergeItemStack(t, r.start, r.end, r.reverse ?? !1);
					return r == null
						? !1
						: this.mergeItemStack(t, r.start, r.end, r.reverse ?? !1);
				},
				i,
			);
		}
		mergeItemStack(e, t, n, r) {
			let i = !1,
				a = t;
			if ((r && (a = n - 1), e.isStackable()))
				for (; e.stackSize > 0 && ((!r && a < n) || (r && a >= t)); ) {
					let t = this.inventorySlots[a],
						n = t?.getStack();
					if (
						n != null &&
						n.getItem().equals(e.getItem()) &&
						(!e.getHasSubtypes() || e.getMetadata() == n.getMetadata()) &&
						U.areItemStackTagsEqual(e, n)
					) {
						let r = n.stackSize + e.stackSize;
						r <= e.getMaxStackSize()
							? ((e.stackSize = 0),
								(n.stackSize = r),
								t.onSlotChanged(),
								(i = !0))
							: n.stackSize < e.getMaxStackSize() &&
								((e.stackSize -= e.getMaxStackSize() - n.stackSize),
								(n.stackSize = e.getMaxStackSize()),
								t.onSlotChanged(),
								(i = !0));
					}
					r ? --a : ++a;
				}
			if (e.stackSize > 0)
				for (a = r ? n - 1 : t; (!r && a < n) || (r && a >= t); ) {
					let t = this.inventorySlots[a],
						n = t?.getStack();
					if (t != null && n == null && t.isItemValid(e)) {
						t.putStack(e.clone()),
							t.onSlotChanged(),
							(e.stackSize = 0),
							(i = !0);
						break;
					}
					r ? --a : ++a;
				}
			return i;
		}
		static calcRedstone(t) {
			return t.markDirty === void 0 ? 0 : e.calcRedstoneFromInventory(t);
		}
		static calcRedstoneFromInventory(e) {
			if (e == null) return 0;
			{
				let t = 0,
					n = 0;
				for (let r = 0; r < e.getSizeInventory(); ++r) {
					let i = e.getStackInSlot(r);
					i != null &&
						((n +=
							i.stackSize /
							Math.min(e.getInventoryStackLimit(), i.getMaxStackSize())),
						++t);
				}
				return (n /= e.getSizeInventory()), Math.floor(n * 14) + +(t > 0);
			}
		}
	},
	nle = new Set([`player_head`, `carved_pumpkin`]);
function vh(e) {
	return !!e && nle.has(e);
}
var yh = class {
		constructor(e, t) {
			(this.inventoryTitle = e),
				(this.slotsCount = t),
				(this.inventoryContents = Array(t));
		}
		func_110134_a(e) {
			(this.crafters ??= []), this.crafters.push(e);
		}
		getInventory() {
			return this.inventoryContents;
		}
		getStackInSlot(e) {
			return e >= 0 && e < this.inventoryContents.length
				? this.inventoryContents[e]
				: null;
		}
		decrStackSize(e, t) {
			if (this.inventoryContents[e] != null)
				if (this.inventoryContents[e].stackSize <= t) {
					let t = this.inventoryContents[e];
					return (this.inventoryContents[e] = null), this.markDirty(), t;
				} else {
					let n = this.inventoryContents[e].splitStack(t);
					return (
						this.inventoryContents[e].stackSize == 0 &&
							(this.inventoryContents[e] = null),
						this.markDirty(),
						n
					);
				}
			else return null;
		}
		func_174894_a(e) {
			let t = e.clone();
			for (let e = 0; e < this.slotsCount; ++e) {
				let n = this.getStackInSlot(e);
				if (n == null)
					return this.setInventorySlotContents(e, t), this.markDirty(), null;
				if (U.areItemsEqual(n, t)) {
					let e = Math.min(this.getInventoryStackLimit(), n.getMaxStackSize()),
						r = Math.min(t.stackSize, e - n.stackSize);
					if (
						r > 0 &&
						((n.stackSize += r), (t.stackSize -= r), t.stackSize <= 0)
					)
						return this.markDirty(), null;
				}
			}
			return t.stackSize != e.stackSize && this.markDirty(), t;
		}
		removeStackFromSlot(e) {
			if (this.inventoryContents[e] != null) {
				let t = this.inventoryContents[e];
				return (this.inventoryContents[e] = null), t;
			} else return null;
		}
		setInventorySlotContents(e, t) {
			(this.inventoryContents[e] = t),
				t != null &&
					t.stackSize > this.getInventoryStackLimit() &&
					(t.stackSize = this.getInventoryStackLimit()),
				this.markDirty();
		}
		getSizeInventory() {
			return this.slotsCount;
		}
		getName() {
			return this.inventoryTitle;
		}
		getDisplayName() {
			return this.getName();
		}
		getInventoryStackLimit() {
			return 64;
		}
		markDirty() {
			if (this.crafters != null)
				for (let e = 0; e < this.crafters.length; ++e)
					this.crafters[e].onInventoryChanged(this);
		}
		isUseableByPlayer(e) {
			return !0;
		}
		openInventory(e) {}
		closeInventory(e) {}
		isItemValidForSlot(e, t) {
			return !0;
		}
		getField(e) {
			return 0;
		}
		setField(e, t) {}
		getFieldCount() {
			return 0;
		}
		clear() {
			for (let e = 0; e < this.inventoryContents.length; ++e)
				this.inventoryContents[e] = null;
		}
	},
	bh = class extends yh {
		constructor(e, t, n) {
			super(`Crafting`, t * n),
				(this.width = t),
				(this.height = n),
				(this.eventHandler = e);
		}
		markDirty() {
			super.markDirty(), this.eventHandler.onCraftMatrixChanged(this);
		}
	},
	xh = class extends yh {
		constructor() {
			super(`Result`, 1);
		}
	},
	rle = 2,
	ile = 3,
	ale = class extends gh {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
		isItemValid(e) {
			if (e == null) return !1;
			let t = e.getItem();
			return !!(
				(t instanceof Cf && 3 - t.armorType == this.slotNumber) ||
				(t instanceof hh && this.slotNumber === rle) ||
				(vh(t?.name) && this.slotNumber === ile)
			);
		}
		getSlotStackLimit() {
			return 1;
		}
	},
	Sh = class extends gh {
		constructor(e, t, n, r, i, a) {
			super(n, r, i, a),
				(this.amountCrafted = 0),
				(this.thePlayer = e),
				(this.craftMatrix = t);
		}
		isItemValid(e) {
			return !1;
		}
		decrStackSize(e) {
			return (
				this.getHasStack() &&
					(this.amountCrafted += Math.min(e, this.getStack().stackSize)),
				super.decrStackSize(e)
			);
		}
		canTakePartial() {
			return !1;
		}
		onCrafting(e, t) {
			t && (this.amountCrafted += t);
		}
		onPickupFromSlot(e, t) {
			this.onCrafting(t);
			for (let e = 0; e < this.craftMatrix.getSizeInventory(); ++e)
				this.craftMatrix.getStackInSlot(e) != null &&
					this.craftMatrix.decrStackSize(e, 1);
			this.amountCrafted = 0;
		}
	},
	ole = class extends gh {
		constructor(e, t, n, r, i) {
			super(e, t, r, i), (this.extraIndex = n);
		}
		isItemValid(e) {
			if (e == null) return !1;
			let t = e.getItem()?.name;
			return t != null && mh(this.extraIndex, t);
		}
	},
	Ch = 4,
	wh = 40,
	sle = 40,
	cle = 44,
	lle = 44,
	ule = 45,
	dle = 40,
	Th = 46,
	fle = 41,
	Eh = class extends _h {
		constructor(e, t, n) {
			super(),
				(this.isLocalWorld = t),
				(this.thePlayer = n),
				(this.craftMatrix = new bh(this, 2, 2)),
				(this.craftResult = new xh());
			let r = e.mainInventory.length + e.DNspTyoCXhAaYk.length - 1;
			for (let t = 0; t < 4; ++t)
				this.addSlotToContainer(new ale(e, r - t, 8, 8 + t * 18));
			this.addPlayerInventorySlots(e, 84);
			for (let e = 0; e < 2; ++e)
				for (let t = 0; t < 2; ++t)
					this.addSlotToContainer(
						new gh(this.craftMatrix, t + e * 2, 88 + t * 18, 26 + e * 18),
					);
			this.addSlotToContainer(
				new Sh(n, this.craftMatrix, this.craftResult, 0, 144, 36),
			),
				this.addSlotToContainer(new gh(e, dle, 8, 62)),
				this.ensureExtraSlots(),
				this.onCraftMatrixChanged(this.craftMatrix);
		}
		ensureExtraSlots() {
			let e = fh();
			this.thePlayer.inventory.resizeExtra(e);
			let t = Math.max(0, this.inventorySlots.length - Th);
			for (let n = t; n < e; ++n)
				this.addSlotToContainer(
					new ole(this.thePlayer.inventory, fle + n, n, 8, 62 + (n + 1) * 18),
				);
		}
		onCraftMatrixChanged(e) {
			this.craftResult.setInventorySlotContents(0, ch(this.craftMatrix)),
				this.detectAndSendChanges();
		}
		onContainerClosed(e) {
			super.onContainerClosed(e);
			for (let t = 0; t < this.craftMatrix.getSizeInventory(); ++t) {
				let n = this.craftMatrix.removeStackFromSlot(t);
				n != null &&
					!e.inventory.addItemStackToInventory(n) &&
					this.thePlayer.world.isServer &&
					e.dropPlayerItemWithRandomChoice(n, !1);
			}
			this.craftResult.setInventorySlotContents(0, null);
		}
		canInteractWith(e) {
			return !0;
		}
		transferStackInSlot(e, t) {
			return this.handleShiftTransfer(t, e, (n, r, i) => {
				let a = n.getItem();
				if (t === lle) {
					if (!this.mergeItemStack(n, Ch, wh, !0)) return !1;
					r.onSlotChange(n, i);
				} else if (t === ule) {
					if (!this.mergeItemStack(n, Ch, wh, !1)) return !1;
				} else if (t >= Th) {
					if (!this.mergeItemStack(n, Ch, wh, !1)) return !1;
				} else if (t >= sle && t < cle) {
					if (!this.mergeItemStack(n, Ch, wh, !1)) return !1;
				} else if (t >= 0 && t < 4) {
					if (!this.mergeItemStack(n, Ch, wh, !1)) return !1;
				} else if (t >= Ch && t < 40 && a?.name != null) {
					let r = tle(a.name, e.inventory.extra);
					if (r >= 0) {
						let e = Th + r;
						if (!this.mergeItemStack(n, e, e + 1, !1)) return !1;
					} else if (
						a instanceof Cf &&
						!this.inventorySlots[3 - a.armorType].getHasStack()
					) {
						let e = 3 - a.armorType;
						if (!this.mergeItemStack(n, e, e + 1, !1)) return !1;
					} else if (vh(a?.name) && !this.inventorySlots[3].getHasStack()) {
						if (!this.mergeItemStack(n, 3, 4, !1)) return !1;
					} else if (a instanceof hh && !this.inventorySlots[2].getHasStack()) {
						if (!this.mergeItemStack(n, 2, 3, !1)) return !1;
					} else if (t >= 4 && t < 31) {
						if (!this.mergeItemStack(n, 31, wh, !1)) return !1;
					} else if (t >= 31 && t < 40) {
						if (!this.mergeItemStack(n, Ch, 31, !1)) return !1;
					} else if (!this.mergeItemStack(n, Ch, wh, !1)) return !1;
				} else if (
					a instanceof Cf &&
					!this.inventorySlots[3 - a.armorType].getHasStack()
				) {
					let e = 3 - a.armorType;
					if (!this.mergeItemStack(n, e, e + 1, !1)) return !1;
				} else if (vh(a?.name) && !this.inventorySlots[3].getHasStack()) {
					if (!this.mergeItemStack(n, 3, 4, !1)) return !1;
				} else if (a instanceof hh && !this.inventorySlots[2].getHasStack()) {
					if (!this.mergeItemStack(n, 2, 3, !1)) return !1;
				} else if (t >= 4 && t < 31) {
					if (!this.mergeItemStack(n, 31, wh, !1)) return !1;
				} else if (t >= 31 && t < 40) {
					if (!this.mergeItemStack(n, Ch, 31, !1)) return !1;
				} else if (!this.mergeItemStack(n, Ch, wh, !1)) return !1;
				return !0;
			});
		}
	},
	ple = class extends yh {
		constructor() {
			super(`Ender Chest`, 27);
		}
		setChestTileEntity(e) {
			this.associatedChest = e;
		}
		loadInventoryFromNBT(e) {
			for (let e = 0; e < this.getSizeInventory(); ++e)
				this.setInventorySlotContents(e, null);
			if (e != null)
				for (let t = 0; t < e.length; ++t) {
					let n = e[t],
						r = n.Slot & 255;
					r >= 0 &&
						r < this.getSizeInventory() &&
						this.setInventorySlotContents(r, U.fromNBT(n));
				}
		}
		saveInventoryToNBT() {
			let e = [];
			for (let t = 0; t < this.getSizeInventory(); ++t) {
				let n = this.getStackInSlot(t);
				if (n != null) {
					let r = n.toNBT();
					(r.Slot = M.int(t)),
						U.isSerializableNBT(r, `ender chest slot ${t} (${n.item?.name})`) &&
							e.push(r);
				}
			}
			return M.list(M.comp(e));
		}
		isUseableByPlayer(e) {
			return this.associatedChest != null && !this.associatedChest.canBeUsed(e)
				? !1
				: super.isUseableByPlayer(e);
		}
		openInventory(e) {
			this.associatedChest != null && this.associatedChest.openChest(),
				super.openInventory(e);
		}
		closeInventory(e) {
			this.associatedChest != null && this.associatedChest.closeChest(),
				super.closeInventory(e),
				(this.associatedChest = null);
		}
	},
	Dh = (function (e) {
		return (
			(e[(e.MAIN_HAND = 0)] = `MAIN_HAND`),
			(e[(e.OFF_HAND = 1)] = `OFF_HAND`),
			e
		);
	})(Dh || {});
function mle(e) {
	if (!(e > 0)) return 0;
	let t = Math.min(e, 3) * 4;
	return e > 3 && (t += Math.min(e - 3, 5) * 2), e > 8 && (t += (e - 8) * 1), t;
}
var hle = class extends af {
		constructor(e, t) {
			super(e), (this.newGameMode = t);
		}
	},
	gle = 72e3,
	Oh = new (class e {
		static {
			this.smeltingBase = new e();
		}
		static instance() {
			return e.smeltingBase;
		}
		constructor() {
			(this.smeltingList = new Map()),
				(this.experienceList = new Map()),
				(this.baseSmelting = null),
				(this.baseExperience = null),
				(this.dynamicSmelts = []),
				(this.dynamicFuels = []),
				(this.fuelTicksByName = new Map());
		}
		registerRecipes() {
			this.addSmeltingRecipeForBlock(G.iron_ore, new U(W.iron_ingot), 0.7),
				this.addSmeltingRecipeForBlock(G.gold_ore, new U(W.gold_ingot), 1),
				this.addSmeltingRecipeForBlock(G.hell_gold_ore, new U(W.gold_ingot), 1),
				this.addSmeltingRecipeForBlock(G.diamond_ore, new U(W.diamond), 1),
				this.addSmeltingRecipeForBlock(
					G.infernium_ore,
					new U(W.infernium_ingot),
					2,
				),
				this.addSmeltingRecipeForBlock(G.levium_ore, new U(W.levium_ingot), 1),
				this.addSmeltingRecipeForBlock(G.azurite_ore, new U(W.azurite), 0.7),
				this.addSmeltingRecipeForBlock(G.lumen_ore, new U(W.lumen_shard), 0.2),
				this.addSmeltingRecipeForBlock(
					G.cloudwood_log,
					new U(W.charcoal, 1, 1),
					0.15,
				),
				this.addSmeltingRecipeForBlock(
					G.sand,
					new U(W.getItemByName(`glass`)),
					0.1,
				),
				this.addSmelting(W.porkchop, new U(W.cooked_porkchop), 0.35),
				this.addSmelting(W.beef, new U(W.cooked_beef), 0.35),
				this.addSmelting(W.chicken, new U(W.cooked_chicken), 0.35),
				this.addSmelting(W.rabbit, new U(W.cooked_rabbit), 0.35),
				this.addSmelting(W.mutton, new U(W.cooked_mutton), 0.35),
				this.addSmeltingRecipeForBlock(
					G.cobblestone,
					new U(W.getItemByName(`stone`)),
					0.1,
				),
				this.addSmeltingRecipe(
					new U(W.getItemByName(`stone_bricks`), 1),
					new U(W.getItemByName(`cracked_stone_bricks`), 1),
					0.1,
				),
				this.addSmelting(W.clay_ball, new U(W.brick), 0.3),
				this.addSmeltingRecipeForBlock(
					G.clay,
					new U(W.getItemByName(`terracotta`)),
					0.35,
				),
				this.addSmeltingRecipeForBlock(G.cactus, new U(W.green_dye), 0.2),
				this.addSmeltingRecipeForBlock(
					G.acacia_log,
					new U(W.charcoal, 1, 1),
					0.15,
				),
				this.addSmeltingRecipeForBlock(
					G.birch_log,
					new U(W.charcoal, 1, 1),
					0.15,
				),
				this.addSmeltingRecipeForBlock(
					G.dark_oak_log,
					new U(W.charcoal, 1, 1),
					0.15,
				),
				this.addSmeltingRecipeForBlock(
					G.jungle_log,
					new U(W.charcoal, 1, 1),
					0.15,
				),
				this.addSmeltingRecipeForBlock(
					G.oak_log,
					new U(W.charcoal, 1, 1),
					0.15,
				),
				this.addSmeltingRecipeForBlock(
					G.spruce_log,
					new U(W.charcoal, 1, 1),
					0.15,
				),
				this.addSmeltingRecipeForBlock(G.emerald_ore, new U(W.emerald), 1),
				this.addSmelting(W.potato, new U(W.baked_potato), 0.35),
				this.addSmeltingRecipeForBlock(
					G.hellstone,
					new U(W.getItemByBlock(G.hell_bricks)),
					0.1,
				),
				this.addSmeltingRecipe(
					new U(W.getItemByBlock(G.wet_sponge), 1, 0),
					new U(W.getItemByBlock(G.sponge), 1, 0),
					0.15,
				),
				this.addSmelting(W.cod, new U(W.cooked_cod), 0.35),
				this.addSmelting(W.salmon, new U(W.cooked_salmon), 0.35),
				this.addSmeltingRecipeForBlock(G.coal_ore, new U(W.coal), 0.1),
				this.addSmeltingRecipeForBlock(G.redstone_ore, new U(W.redstone), 0.7),
				this.addSmeltingRecipeForBlock(G.lapis_ore, new U(W.blue_dye), 0.2),
				(this.baseSmelting = new Map(this.smeltingList)),
				(this.baseExperience = new Map(this.experienceList));
		}
		addSmeltingRecipeForBlock(e, t, n) {
			this.addSmelting(W.getItemByBlock(e), t, n);
		}
		addSmelting(e, t, n) {
			this.addSmeltingRecipe(new U(e, 1, 32767), t, n);
		}
		addSmeltingRecipe(e, t, n) {
			this.smeltingList.set(e.item.name, t),
				this.experienceList.set(t.item.name, n);
		}
		ensureBase() {
			this.baseSmelting ??
				((this.baseSmelting = new Map(this.smeltingList)),
				(this.baseExperience = new Map(this.experienceList)));
		}
		rebuildDynamic() {
			this.ensureBase(),
				(this.smeltingList = new Map(this.baseSmelting)),
				(this.experienceList = new Map(this.baseExperience));
			for (let e of this.dynamicSmelts)
				e.kind === `add`
					? (this.smeltingList.set(e.inputName, e.output),
						e.xp != null && this.experienceList.set(e.output.item.name, e.xp))
					: this.smeltingList.delete(e.inputName);
			this.fuelTicksByName = new Map();
			for (let e of this.dynamicFuels)
				this.fuelTicksByName.set(e.name, e.ticks);
		}
		addDynamicSmelting(e, t, n) {
			let r = {
				kind: `add`,
				inputName: e.name,
				inputId: e.id,
				output: t,
				outputId: t.item.id,
				...(n == null ? {} : { xp: n }),
			};
			return this.dynamicSmelts.push(r), this.rebuildDynamic(), r;
		}
		suppressSmelting(e) {
			let t = { kind: `remove`, inputName: e.name, inputId: e.id };
			return this.dynamicSmelts.push(t), this.rebuildDynamic(), t;
		}
		addDynamicFuel(e, t) {
			let n = Math.max(1, Math.min(gle, Math.round(Number(t) || 0))),
				r = { name: e.name, id: e.id, ticks: n };
			return this.dynamicFuels.push(r), this.rebuildDynamic(), r;
		}
		removeDynamicSmeltingEntries(e) {
			if (e.length === 0) return;
			let t = new Set(e);
			(this.dynamicSmelts = this.dynamicSmelts.filter((e) => !t.has(e))),
				this.rebuildDynamic();
		}
		removeDynamicFuelEntries(e) {
			if (e.length === 0) return;
			let t = new Set(e);
			(this.dynamicFuels = this.dynamicFuels.filter((e) => !t.has(e))),
				this.rebuildDynamic();
		}
		removeDynamicSmeltingForIds(e) {
			if (e.size === 0) return;
			let t = this.dynamicSmelts.length + this.dynamicFuels.length;
			(this.dynamicSmelts = this.dynamicSmelts.filter(
				(t) => !e.has(t.inputId) && !(t.outputId != null && e.has(t.outputId)),
			)),
				(this.dynamicFuels = this.dynamicFuels.filter((t) => !e.has(t.id))),
				this.dynamicSmelts.length + this.dynamicFuels.length !== t &&
					this.rebuildDynamic();
		}
		clearDynamicSmelting() {
			(this.dynamicSmelts.length === 0 && this.dynamicFuels.length === 0) ||
				((this.dynamicSmelts = []),
				(this.dynamicFuels = []),
				this.rebuildDynamic());
		}
		getDynamicFuelTicks(e) {
			return this.fuelTicksByName.get(e) ?? 0;
		}
		getSmeltingResult(e) {
			return this.smeltingList.get(e.item.name) ?? null;
		}
		getSmeltingList() {
			return this.smeltingList;
		}
		getSmeltingExperience(e) {
			return this.experienceList.get(e.item.name) ?? 0;
		}
	})();
function _le(e) {
	let t = [];
	if ((e?.recipe && t.push(e.recipe), Array.isArray(e?.recipes)))
		for (let n of e.recipes) n && t.push(n);
	return t;
}
var kh = class extends Wu {
		constructor(e) {
			super(e.name), (this.def = e);
		}
		heldDisplaySize() {
			let e = this.def.heldSize;
			return typeof e == `number` && Number.isFinite(e)
				? Math.min(2, Math.max(0.1, e))
				: super.heldDisplaySize();
		}
		getRenderLayers(e) {
			return this.def.layers ?? super.getRenderLayers(e);
		}
		showInCreativeMenu() {
			return !this.def.hidden;
		}
		getWeaponConfig() {
			return this.def.weapon ?? null;
		}
		hasRightClick() {
			return $ce(this.name);
		}
		onItemRightClick(e, t, n) {
			let r = ele(this.name, n.inventory.extra);
			if (r < 0) return e;
			r >= n.inventory.extra.length && n.inventory.resizeExtra(r + 1);
			let i = n.inventory.extra[r] ?? null;
			return (n.inventory.extra[r] = e), n.inventory.markDirty(), i;
		}
	},
	vle = class extends Wu {
		constructor(e) {
			super(e.name), (this.def = e);
		}
		getRenderLayers(e) {
			return this.def.layers ?? super.getRenderLayers(e);
		}
		showInCreativeMenu() {
			return !this.def.hidden;
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return Ah(this.def, e, t, n, r, i);
		}
	},
	yle = class extends Yd {
		constructor(e) {
			super(e.name, e.heal, e.saturation), (this.def = e);
		}
		getRenderLayers(e) {
			return this.def.layers ?? super.getRenderLayers(e);
		}
		showInCreativeMenu() {
			return !this.def.hidden;
		}
		heldDisplaySize() {
			let e = this.def.heldSize;
			return typeof e == `number` && Number.isFinite(e)
				? Math.min(2, Math.max(0.1, e))
				: super.heldDisplaySize();
		}
	},
	ble = class extends Yd {
		constructor(e) {
			super(e.name, e.heal, e.saturation), (this.def = e);
		}
		getRenderLayers(e) {
			return this.def.layers ?? super.getRenderLayers(e);
		}
		showInCreativeMenu() {
			return !this.def.hidden;
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return Ah(this.def, e, t, n, r, i);
		}
	};
function Ah(e, t, n, r, i, a) {
	if (a != F.UP || !n.canPlayerEdit(i.offset(a), a, t)) return !1;
	let o = e.soil ?? `farmland`,
		s = G.tryFromName(o),
		c = G.tryFromName(e.plants);
	return !s || !c
		? !1
		: r.getBlockState(i).getBlock().equals(s) && r.isAir(i.up())
			? (r.setBlockState(i.up(), c.defaultState),
				n.abilities.creative || --t.stackSize,
				!0)
			: !1;
}
var xle = {
		helmet_armor: 0,
		chest_armor: 1,
		leggings_armor: 2,
		boots_armor: 3,
	},
	jh = class extends Cf {
		constructor(e, t) {
			let n = e.armor ?? { armorPoints: 0 },
				r = [0, 0, 0, 0];
			r[t] = n.armorPoints;
			let i = new Sf(
				n.wornMaterial ?? `iron`,
				0,
				r,
				n.toughness ?? 0,
				n.enchantability ?? 0,
			);
			super(e.name, i, 2, t), (this.def = e);
		}
		getRenderLayers(e) {
			return this.def.layers ?? super.getRenderLayers(e);
		}
	},
	Mh = [],
	Nh = 0;
function Ph() {
	return Nh;
}
function Sle(e, t) {
	if (typeof e?.name != `string` || !e.name.includes(`:`))
		throw Error(`Dynamic item name must be namespaced (pack:item): ${e?.name}`);
	if (!Number.isInteger(t) || t < W.DYNAMIC_ID_BASE)
		throw Error(`Dynamic item ${e.name} has non-dynamic id ${t}`);
	let n = xle[e.template],
		r = n !== void 0;
	if (r && !e.armor)
		throw Error(`Dynamic armor item ${e.name} is missing armor stats`);
	if (
		!(
			e.template === `generic` ||
			e.template === `seeds` ||
			e.template === `food` ||
			e.template === `seed_food` ||
			r
		)
	)
		throw Error(`Dynamic item ${e.name} has unknown template ${e.template}`);
	if (
		(e.template === `seeds` || e.template === `seed_food`) &&
		(typeof e.plants != `string` || !e.plants)
	)
		throw Error(
			`Dynamic item ${e.name} template ${e.template} requires plants: "pack:crop_block"`,
		);
	if (
		(e.template === `food` || e.template === `seed_food`) &&
		(typeof e.heal != `number` || typeof e.saturation != `number`)
	)
		throw Error(
			`Dynamic item ${e.name} template ${e.template} requires heal + saturation numbers`,
		);
	if (
		e.movementScript != null &&
		(Array.isArray(e.movementScript) &&
			(e.movementScript = e.movementScript.join(`
`)),
		typeof e.movementScript != `string` || e.movementScript.length > 8 * 1024)
	)
		throw Error(
			`Dynamic item ${e.name} movementScript must be a string (or array of lines) of at most 8KB`,
		);
	if (
		e.overlayScript != null &&
		(Array.isArray(e.overlayScript) &&
			(e.overlayScript = e.overlayScript.join(`
`)),
		typeof e.overlayScript != `string` || e.overlayScript.length > 8 * 1024)
	)
		throw Error(
			`Dynamic item ${e.name} overlayScript must be a string (or array of lines) of at most 8KB`,
		);
	Hu({
		id: t,
		name: e.name,
		displayName: e.displayName,
		stackSize: r ? 1 : (e.stackSize ?? 64),
		maxDurability: e.maxDurability,
	});
	try {
		let t = W.addDynamic(
			r
				? new jh(e, n)
				: e.template === `seeds`
					? new vle(e)
					: e.template === `food`
						? new yle(e)
						: e.template === `seed_food`
							? new ble(e)
							: new kh(e),
		);
		return Mh.push(t), Nh++, t;
	} catch (t) {
		throw (Uu(e.name), t);
	}
}
var Fh = new Map();
function Cle(e) {
	let t = Fh.get(e);
	if (t !== void 0) return t;
	let n = W.DYNAMIC_ID_BASE;
	for (let e of Fh.values()) n = Math.max(n, e + 1);
	for (let e of Mh) n = Math.max(n, e.id + 1);
	return Fh.set(e, n), n;
}
function wle(e, t) {
	return Fh.set(e, t), t;
}
function Tle(e, t) {
	Ih(e.name, e, t);
}
function Ele(e, t, n) {
	let r = Math.max(1, Math.min(64, Math.round(Number(e?.count) || 1))),
		i = (e) => {
			if (e == null || e === ``) return 0;
			if (typeof e != `string`)
				throw Error(`Recipe for ${n} has a non-string cell`);
			let t = W.getItemByName(e);
			if (!t) throw Error(`Recipe for ${n} references unknown item ${e}`);
			return t.id;
		};
	if (!Array.isArray(e?.shape) && Array.isArray(e?.ingredients)) {
		let a = e.ingredients.map(i).filter((e) => e !== 0);
		if (!a.length) throw Error(`Recipe for ${n} has no ingredients`);
		return { ingredients: a, result: { id: t, count: r } };
	}
	if (!Array.isArray(e?.shape))
		throw Error(`Recipe for ${n} needs a shape or ingredients`);
	let a = e.shape.map((e) => {
		if (!Array.isArray(e)) throw Error(`Recipe for ${n} has a non-array row`);
		return e.map(i);
	});
	if (a.flat().every((e) => e === 0)) throw Error(`Recipe for ${n} is empty`);
	return { inShape: a, result: { id: t, count: r } };
}
function Ih(e, t, n) {
	let r = _le(t),
		i = t?.smelt != null,
		a = t?.fuel != null;
	if (!r.length && !i && !a) return;
	let o = W.getItemByName(e);
	if (!o) {
		n?.(Error(`Recipe result ${e} is not a registered item`));
		return;
	}
	for (let t of r)
		try {
			Vce(Ele(t, o.id, e)), Nh++;
		} catch (e) {
			n?.(e);
		}
	if (i)
		try {
			let { output: n, xp: r } = Dle(t.smelt, e);
			Oh.addDynamicSmelting(o, n, r), Nh++;
		} catch (e) {
			n?.(e);
		}
	if (a)
		try {
			let n = Number(t.fuel);
			if (!Number.isFinite(n) || n <= 0)
				throw Error(`Fuel for ${e} must be a positive tick count`);
			Oh.addDynamicFuel(o, n), Nh++;
		} catch (e) {
			n?.(e);
		}
}
function Dle(e, t) {
	if (typeof e?.output != `string` || e.output === ``)
		throw Error(`Smelt for ${t} needs an output item name`);
	let n = W.getItemByName(e.output);
	if (!n) throw Error(`Smelt for ${t} references unknown item ${e.output}`);
	let r = Math.max(1, Math.min(64, Math.round(Number(e.count) || 1))),
		i = e.xp == null ? void 0 : Math.max(0, Math.min(100, Number(e.xp) || 0));
	return { output: new U(n, r), xp: i };
}
function Ole() {
	return Mh.map((e) => ({ id: e.id, def: e.def }));
}
function kle(e, t) {
	Ale();
	let n = [];
	for (let r of e)
		try {
			Sle(r.def, r.id), Fh.set(r.def.name, r.id), n.push(r.def);
		} catch (e) {
			t?.(e);
		}
	for (let e of n) Tle(e, t);
}
function Ale() {
	Lh.length = 0;
	for (let e of Mh) W.removeDynamic(e), Uu(e.name);
	(Mh.length = 0),
		(Mle = {}),
		(zh = {}),
		(Ple = {}),
		Uce(),
		Oh.clearDynamicSmelting(),
		Nh++;
}
var Lh = [];
function Rh() {
	return Lh;
}
function jle(e) {
	Lh.length = 0;
	for (let t of e) Lh.push(t);
	Nh++;
}
var Mle = {},
	zh = {};
function Nle() {
	return zh;
}
var Ple = {};
function Bh(e) {
	return e instanceof kh || e instanceof jh ? e.def : null;
}
var Vh = null;
function Fle(e) {
	Vh = e;
}
function Ile(e) {
	if (!e) return null;
	let t = Bh(e.getItem());
	return !t?.movementScript || !t.stats || !(t.stats.speedVert > 0)
		? null
		: { speedVert: t.stats.speedVert, speedSide: t.stats.speedSide ?? 0 };
}
function Lle(e, t, n) {
	if (!n || typeof n != `object`) return !1;
	let r = t.speedVert ?? 0,
		i = (t.speedSide ?? 0) * Math.max(1, t.sprintSpeed ?? 1),
		a = !1;
	return (
		typeof n.motionY == `number` &&
			Number.isFinite(n.motionY) &&
			((e.motion.y = Math.max(-Math.abs(r) * 2, Math.min(n.motionY, r))),
			(a = !0)),
		typeof n.boost == `number` &&
			n.boost > 0 &&
			(e.pFyGAwuiQx !== 0 || e.EGuzgfDgrXt !== 0) &&
			(e.NydQJrcVyU(e.pFyGAwuiQx, e.EGuzgfDgrXt, Math.min(n.boost, i)),
			(a = !0)),
		a && n.thrust !== !1
	);
}
function Hh(e) {
	let t = e.getArmorStacks();
	for (let e of [1, 0, 2, 3]) {
		let n = t[e] ?? null;
		if (n && Ile(n)) return n;
	}
	return null;
}
function Rle(e, t) {
	if (!Vh) return !1;
	let n = Hh(e);
	return n ? Vh(e, n, t) : !1;
}
function zle(e) {
	let t = 1,
		n = e.getActivePotionEffect(gp.moveSpeed);
	n && (t *= 1 + 0.2 * (n.getAmplifier() + 1));
	let r = e.getActivePotionEffect(gp.moveSlowdown);
	return r && (t *= 1 - 0.15 * (r.getAmplifier() + 1)), Math.max(0, t);
}
var Uh = (function (e) {
		return (
			(e.SURVIVAL = `survival`),
			(e.CREATIVE = `creative`),
			(e.ADVENTURE = `adventure`),
			(e.SPECTATOR = `spectator`),
			e
		);
	})({}),
	Wh = class e {
		static {
			this.SURVIVAL = new e(`survival`);
		}
		static {
			this.CREATIVE = new e(`creative`);
		}
		static {
			this.ADVENTURE = new e(`adventure`);
		}
		static {
			this.SPECTATOR = new e(`spectator`);
		}
		static {
			this.typeormTransformer = {
				from: (t) => e.fromId(t),
				to: (e) => e?.toId() ?? null,
			};
		}
		static {
			this.ID_TO_GAMEMODE_MAP = {
				survival: e.SURVIVAL,
				creative: e.CREATIVE,
				adventure: e.ADVENTURE,
				spectator: e.SPECTATOR,
			};
		}
		constructor(e) {
			(this.id = e), (this.toString = this.toId);
		}
		static updatePlayerAbilities(t, n) {
			n == e.CREATIVE
				? ((t.mayFly = !0), (t.creative = !0), (t.invulnerable = !0))
				: n == e.SPECTATOR
					? ((t.mayFly = !0),
						(t.creative = !1),
						(t.invulnerable = !0),
						(t.flying = !0))
					: ((t.mayFly = !1),
						(t.creative = !1),
						(t.invulnerable = !1),
						(t.flying = !1)),
				(t.mayEdit = !n.isBlockPlacingRestricted());
		}
		updatePlayerAbilities(t) {
			e.updatePlayerAbilities(t, this);
		}
		isBlockPlacingRestricted() {
			return this === e.ADVENTURE || this === e.SPECTATOR;
		}
		isCreative() {
			return this === e.CREATIVE;
		}
		isSurvival() {
			return this === e.SURVIVAL || this === e.ADVENTURE;
		}
		isSpectator() {
			return this === e.SPECTATOR;
		}
		static fromId(e) {
			return this.ID_TO_GAMEMODE_MAP[e];
		}
		toId() {
			return this.id;
		}
	},
	Ble = class e {
		constructor() {
			(this.foodLevel = 20),
				(this.foodSaturationLevel = 5),
				(this.foodExhaustionLevel = 0),
				(this.foodTimer = 0),
				(this.prevFoodLevel = 20);
		}
		static {
			this.exhaustionMultiplier = 1;
		}
		static {
			this.REGEN_STEPS = 4;
		}
		addStats(e, t) {
			(this.foodLevel = Math.min(e + this.foodLevel, 20)),
				(this.foodSaturationLevel = Math.min(
					this.foodSaturationLevel + e * t * 2,
					this.foodLevel,
				));
		}
		addStatsFromFood(e, t) {
			this.addStats(e.getHealAmount(t), e.getSaturationModifier(t));
		}
		onUpdate(t) {
			if (t.mode != Wh.SURVIVAL && t.mode != Wh.ADVENTURE) {
				this.foodExhaustionLevel = 0;
				return;
			}
			let n = t.world.getDifficulty();
			(this.prevFoodLevel = this.foodLevel),
				this.foodExhaustionLevel > 4 &&
					((this.foodExhaustionLevel -= 4),
					this.foodSaturationLevel > 0
						? (this.foodSaturationLevel = Math.max(
								this.foodSaturationLevel - 1,
								0,
							))
						: n != Im.PEACEFUL &&
							(this.foodLevel = Math.max(this.foodLevel - 1, 0)));
			let r = (n === Im.HARD ? 100 : 80) / e.REGEN_STEPS;
			this.foodLevel >= 18 && t.UXHBNxtgsz()
				? (++this.foodTimer,
					this.foodTimer >= r &&
						(t.heal(1 / e.REGEN_STEPS),
						this.addExhaustion(3 / e.REGEN_STEPS),
						(this.foodTimer = 0)))
				: this.foodLevel <= 0 && !t.isHungerFree()
					? (++this.foodTimer,
						this.foodTimer >= 80 &&
							((t.getHealth() > 10 ||
								n == Im.HARD ||
								(t.getHealth() > 1 && n == Im.NORMAL)) &&
								t.attackEntityFrom(hg.STARVE, 1),
							(this.foodTimer = 0)))
					: (this.foodTimer = 0);
		}
		readNBT(e) {
			e.foodLevel &&
				((this.foodLevel = e.foodLevel),
				(this.foodTimer = e.foodTickTimer),
				(this.foodSaturationLevel = e.foodSaturationLevel),
				(this.foodExhaustionLevel = e.foodExhaustionLevel));
		}
		writeNBT(e) {
			(e.foodLevel = M.int(this.foodLevel)),
				(e.foodTickTimer = M.int(this.foodTimer)),
				(e.foodSaturationLevel = M.float(this.foodSaturationLevel)),
				(e.foodExhaustionLevel = M.float(this.foodExhaustionLevel));
		}
		getFoodLevel() {
			return this.foodLevel;
		}
		getPrevFoodLevel() {
			return this.prevFoodLevel;
		}
		needFood() {
			return this.foodLevel < 20;
		}
		static getExhaustionMultiplier() {
			return e.exhaustionMultiplier;
		}
		static setExhaustionMultiplier(t) {
			e.exhaustionMultiplier = t;
		}
		addExhaustion(t) {
			this.foodExhaustionLevel = Math.min(
				this.foodExhaustionLevel + t * e.getExhaustionMultiplier(),
				40,
			);
		}
		getSaturationLevel() {
			return this.foodSaturationLevel;
		}
		setFoodLevel(e) {
			this.foodLevel = e;
		}
		setFoodSaturationLevel(e) {
			this.foodSaturationLevel = e;
		}
	},
	Gh = class {
		continueExecuting() {
			return this.shouldExecute();
		}
		ujNErUhMsFPnlGz() {
			return !0;
		}
		startExecuting() {}
		resetTask() {}
		updateTask() {}
		setMutexBits(e) {
			this.mutexBits = e;
		}
		EjuAOKHwKnII() {
			return this.mutexBits;
		}
	},
	Vle = class extends Gh {
		constructor(e, t) {
			super(), (this.childAnimal = e), (this.moveSpeed = t);
		}
		shouldExecute() {
			if (this.childAnimal.xuVYmHXTkODHk() >= 0) return !1;
			{
				let e = this.childAnimal.world.getEntitiesWithinAABB(
						this.childAnimal.type,
						this.childAnimal
							.getEntityBoundingBox()
							.clone()
							.expandByVector(new E(8, 4, 8)),
					),
					t = null,
					n = Number.MAX_VALUE;
				for (let r of e)
					if (r.xuVYmHXTkODHk() >= 0) {
						let e = this.childAnimal.getDistanceSqToEntity(r);
						e <= n && ((n = e), (t = r));
					}
				return t == null || n < 9 ? !1 : ((this.parentAnimal = t), !0);
			}
		}
		continueExecuting() {
			if (!this.parentAnimal || this.childAnimal.xuVYmHXTkODHk() >= 0)
				return !1;
			if (this.parentAnimal.isEntityAlive()) {
				let e = this.childAnimal.getDistanceSqToEntity(this.parentAnimal);
				return e >= 9 && e <= 256;
			} else return !1;
		}
		startExecuting() {
			this.delayCounter = 0;
		}
		resetTask() {
			this.parentAnimal = null;
		}
		updateTask() {
			this.parentAnimal &&
				--this.delayCounter <= 0 &&
				((this.delayCounter = 10),
				this.childAnimal
					.getNavigator()
					.tryMoveToEntityLiving(this.parentAnimal, this.moveSpeed));
		}
	},
	Kh = class extends Gh {
		constructor(e) {
			super(), (this.idleEntity = e), this.setMutexBits(3);
		}
		shouldExecute() {
			return Math.random() < 0.02;
		}
		continueExecuting() {
			return this.idleTime >= 0;
		}
		startExecuting() {
			let e = Math.PI * 2 * Math.random();
			(this.lookX = Math.cos(e)),
				(this.lookZ = Math.sin(e)),
				(this.idleTime = 20 + H(20));
		}
		updateTask() {
			this.idleTime--,
				this.idleEntity
					.getLookHelper()
					.BrIxFCQMKwPMCWJ(
						this.idleEntity.pos.x + this.lookX,
						this.idleEntity.pos.y + this.idleEntity.getEyeHeight(),
						this.idleEntity.pos.z + this.lookZ,
						10,
						this.idleEntity.getVerticalFaceSpeed(),
					);
		}
	},
	qh = class extends Gh {
		constructor(e, t) {
			super(),
				(this.targetMate = null),
				(this.theAnimal = e),
				(this.theWorld = e.world),
				(this.moveSpeed = t),
				this.setMutexBits(3);
		}
		shouldExecute() {
			if (this.theAnimal.xIrqKxon()) {
				let e = this.oNFjWWzyuDZLa();
				return e == null ? !1 : ((this.targetMate = e), !0);
			} else return !1;
		}
		continueExecuting() {
			return (
				!!this.targetMate &&
				this.targetMate.isEntityAlive() &&
				this.targetMate.xIrqKxon() &&
				this.spawnBabyDelay < 60
			);
		}
		resetTask() {
			(this.targetMate = null), (this.spawnBabyDelay = 0);
		}
		updateTask() {
			this.targetMate &&
				(this.theAnimal
					.getLookHelper()
					.setLookPositionWithEntity(
						this.targetMate,
						10,
						this.theAnimal.getVerticalFaceSpeed(),
					),
				this.theAnimal
					.getNavigator()
					.tryMoveToEntityLiving(this.targetMate, this.moveSpeed),
				++this.spawnBabyDelay,
				this.spawnBabyDelay >= 60 &&
					this.theAnimal.getDistanceSqToEntity(this.targetMate) < 9 &&
					this.KdzEcTeYb());
		}
		oNFjWWzyuDZLa() {
			let e = this.theWorld.getEntitiesWithinAABB(
					this.theAnimal.type,
					this.theAnimal.getEntityBoundingBox().clone().expandByScalar(8),
				),
				t = Number.MAX_VALUE,
				n = null;
			for (let r of e)
				this.theAnimal.JPrCQSKVBOI(r) &&
					this.theAnimal.getDistanceSqToEntity(r) < t &&
					((n = r), (t = this.theAnimal.getDistanceSqToEntity(r)));
			return n;
		}
		KdzEcTeYb() {
			if (
				!this.targetMate ||
				(this.theWorld.isServer &&
					this.theWorld.getLivingEntityCount() > this.theWorld.getMobLimit())
			)
				return;
			let e = this.theAnimal.createChild(this.targetMate);
			if (e != null) {
				let t = this.theAnimal.XSJwLedZQiLpFBy();
				t == null &&
					this.targetMate.XSJwLedZQiLpFBy() != null &&
					(t = this.targetMate.XSJwLedZQiLpFBy()),
					this.theAnimal.LKceoihwhGlEK(6e3),
					this.targetMate.LKceoihwhGlEK(6e3),
					this.theAnimal.yRnlKCeBAuA(),
					this.targetMate.yRnlKCeBAuA(),
					e.LKceoihwhGlEK(-24e3),
					e.setLocationAndAngles(
						this.theAnimal.pos.x,
						this.theAnimal.pos.y,
						this.theAnimal.pos.z,
						0,
						0,
					),
					this.theWorld.spawnEntityInWorld(e);
				for (let e = 0; e < 7; ++e) {
					let e = qt() * 0.02,
						t = qt() * 0.02,
						n = qt() * 0.02,
						r = Math.random() * this.theAnimal.width * 2 - this.theAnimal.width,
						i = 0.5 + Math.random() * this.theAnimal.height,
						a = Math.random() * this.theAnimal.width * 2 - this.theAnimal.width;
					this.theWorld.spawnParticle(
						L.HEART,
						this.theAnimal.pos.x + r,
						this.theAnimal.pos.y + i,
						this.theAnimal.pos.z + a,
						e,
						t,
						n,
					);
				}
				this.theWorld.spawnEntityInWorld(
					new dp(
						this.theWorld,
						this.theAnimal.pos.x,
						this.theAnimal.pos.y,
						this.theAnimal.pos.z,
						H(7) + 1,
					),
				);
			}
		}
	},
	Jh = class {
		static {
			this.staticVector = new E();
		}
		static EiPJLGusHAWwLNHn(e, t, n) {
			return this.YvhiVjIyCxjHJWnPxrFqj(e, t, n, null);
		}
		static tQNFfFMRwfuTQsdoxTNjHRpsOCkM(e, t, n, r) {
			return (
				(this.staticVector = r.sub(new E(e.pos.x, e.pos.y, e.pos.z))),
				this.YvhiVjIyCxjHJWnPxrFqj(e, t, n, this.staticVector)
			);
		}
		static LaYFjkKHZLufSxgFjVoUdfzszNquY(e, t, n, r) {
			return (
				(this.staticVector = new E(e.pos.x, e.pos.y, e.pos.z).sub(r)),
				this.YvhiVjIyCxjHJWnPxrFqj(e, t, n, this.staticVector)
			);
		}
		static YvhiVjIyCxjHJWnPxrFqj(e, t, n, r) {
			let i = !1,
				a = 0,
				o = 0,
				s = 0,
				c = -99999,
				l;
			if (e.InDGAmF()) {
				let n =
						e
							.FIdGqRqRFXZfrrA()
							.distanceToSquared(new I(e.pos.x, e.pos.y, e.pos.z)) + 4,
					r = e.vBSsejMsywiJEBhahdtoxD() + t;
				l = n < r * r;
			} else l = !1;
			for (let u = 0; u < 10; u++) {
				let u = H(2 * t + 1) - t,
					d = H(2 * n + 1) - n,
					f = H(2 * t + 1) - t;
				if (!r || u * r.x + f * r.z >= 0) {
					if (e.InDGAmF() && t > 1) {
						let n = e.FIdGqRqRFXZfrrA();
						e.pos.x > n.x ? (u -= H(t / 2)) : (u += H(t / 2)),
							e.pos.z > n.z ? (f -= H(t / 2)) : (f += H(t / 2));
					}
					(u += Math.floor(e.pos.x)),
						(d += Math.floor(e.pos.y)),
						(f += Math.floor(e.pos.z));
					let n = new I(u, d, f);
					if (!l || e.UOdZCwdgVakXLrhdwFWMiCHIFDygafsI(n)) {
						let t = e.GLeQIuEvuBkwnFTBhO(n);
						t > c && ((c = t), (a = u), (o = d), (s = f), (i = !0));
					}
				}
			}
			return i ? { x: a, y: o, z: s } : null;
		}
	},
	Yh = class extends Gh {
		constructor(e, t) {
			super(),
				(this.theEntityCreature = e),
				(this.speed = t),
				this.setMutexBits(1);
		}
		shouldExecute() {
			if (
				this.theEntityCreature.PGNaIKtsNAH() == null &&
				!this.theEntityCreature.isBurning()
			)
				return !1;
			{
				let e = Jh.EiPJLGusHAWwLNHn(this.theEntityCreature, 5, 4);
				return e == null
					? !1
					: ((this.randPosX = e.x),
						(this.randPosY = e.y),
						(this.randPosZ = e.z),
						!0);
			}
		}
		startExecuting() {
			this.theEntityCreature
				.getNavigator()
				.tryMoveToXYZ(this.randPosX, this.randPosY, this.randPosZ, this.speed);
		}
		continueExecuting() {
			return !this.theEntityCreature.getNavigator().noPath();
		}
	},
	Xh = class extends Gh {
		constructor(e) {
			super(),
				(this.theEntity = e),
				this.setMutexBits(4),
				e.getNavigator().setCanSwim(!0);
		}
		shouldExecute() {
			return this.theEntity.inWater || this.theEntity.inLava;
		}
		updateTask() {
			Math.random() < 0.8 && this.theEntity.gHzcyNGXaHshW().Bfpnnohjuv();
		}
	},
	Zh = class extends Gh {
		constructor(e, t, n, r) {
			if (
				(super(),
				(this.temptedEntity = e),
				(this.speed = t),
				(this.temptItem = n),
				(this.scaredByPlayerMovement = r),
				!(e.getNavigator() instanceof fm))
			)
				throw Error(`Unsupported mob type for TemptGoal`);
		}
		shouldExecute() {
			if (this.delayTemptCounter > 0) return --this.delayTemptCounter, !1;
			if (
				((this.temptingPlayer =
					this.temptedEntity.world.getClosestPlayerToEntity(
						this.temptedEntity,
						10,
					)),
				this.temptingPlayer == null)
			)
				return !1;
			{
				let e = this.temptingPlayer.getActiveItemStack();
				return e ? e.getItem() === this.temptItem : !1;
			}
		}
		continueExecuting() {
			if (this.scaredByPlayerMovement) {
				if (this.temptedEntity.pos.distanceTo(this.temptingPlayer.pos) < 36) {
					if (
						this.temptingPlayer.pos.distanceToSquared(
							new E(this.targetX, this.targetY, this.targetZ),
						) > 0.01 ||
						Math.abs(this.temptingPlayer.pitch - this.pitch) > hm(5) ||
						Math.abs(this.temptingPlayer.yaw - this.yaw) > hm(5)
					)
						return !1;
				} else
					(this.targetX = this.temptingPlayer.pos.x),
						(this.targetY = this.temptingPlayer.pos.y),
						(this.targetZ = this.temptingPlayer.pos.z);
				(this.pitch = this.temptingPlayer.pitch),
					(this.yaw = this.temptingPlayer.yaw);
			}
			return this.shouldExecute();
		}
		startExecuting() {
			(this.targetX = this.temptingPlayer.pos.x),
				(this.targetY = this.temptingPlayer.pos.y),
				(this.targetZ = this.temptingPlayer.pos.z),
				(this.isRunning = !0),
				(this.avoidWater = this.temptedEntity.getNavigator().getAvoidsWater()),
				this.temptedEntity.getNavigator().setAvoidsWater(!1);
		}
		resetTask() {
			(this.temptingPlayer = null),
				this.temptedEntity.getNavigator().clearPathEntity(),
				(this.delayTemptCounter = 100),
				(this.isRunning = !1),
				this.temptedEntity.getNavigator().setAvoidsWater(this.avoidWater);
		}
		updateTask() {
			this.temptedEntity
				.getLookHelper()
				.setLookPositionWithEntity(
					this.temptingPlayer,
					30,
					this.temptedEntity.getVerticalFaceSpeed(),
				),
				this.temptedEntity.pos.distanceToSquared(this.temptingPlayer.pos) < 6.25
					? this.temptedEntity.getNavigator().clearPathEntity()
					: this.temptedEntity
							.getNavigator()
							.tryMoveToEntityLiving(this.temptingPlayer, this.speed);
		}
	},
	Qh = class extends Gh {
		constructor(e, t, n = 120) {
			super(),
				(this.entity = e),
				(this.speed = t),
				(this.executionChance = n),
				this.setMutexBits(1);
		}
		shouldExecute() {
			if (
				!this.mustUpdate &&
				(this.entity.Qzagxx() >= 100 || H(this.executionChance) != 0)
			)
				return !1;
			let e = Jh.EiPJLGusHAWwLNHn(this.entity, 10, 7);
			return e == null
				? !1
				: ((this.xPosition = e.x),
					(this.yPosition = e.y),
					(this.zPosition = e.z),
					(this.mustUpdate = !1),
					!0);
		}
		continueExecuting() {
			return !this.entity.getNavigator().noPath();
		}
		startExecuting() {
			this.entity
				.getNavigator()
				.tryMoveToXYZ(
					this.xPosition,
					this.yPosition,
					this.zPosition,
					this.speed,
				);
		}
		MFRMUAsCks() {
			this.mustUpdate = !0;
		}
		liOQeUiONVvPKJwMdh(e) {
			this.executionChance = e;
		}
	},
	$h = class extends Gh {
		constructor(e, t, n, r = 0.02) {
			super(),
				(this.theWatcher = e),
				(this.watchedClass = t),
				(this.maxDistanceForPlayer = n),
				(this.chance = r),
				this.setMutexBits(2);
		}
		shouldExecute() {
			return Math.random() >= this.chance
				? !1
				: (this.theWatcher.getAttackTarget() &&
						(this.closestEntity = this.theWatcher.getAttackTarget()),
					this.watchedClass === `player`
						? (this.closestEntity =
								this.theWatcher.world.getClosestPlayerToEntity(
									this.theWatcher,
									this.maxDistanceForPlayer,
								))
						: (this.closestEntity =
								this.theWatcher.world.findNearestEntityWithinAABB(
									this.watchedClass,
									this.theWatcher
										.getEntityBoundingBox()
										.expandByVector(
											new E(
												this.maxDistanceForPlayer,
												3,
												this.maxDistanceForPlayer,
											),
										),
									this.theWatcher,
								)),
					!!this.closestEntity);
		}
		continueExecuting() {
			return this.closestEntity.isEntityAlive()
				? this.theWatcher.pos.distanceToSquared(this.closestEntity.pos) >
					this.maxDistanceForPlayer * this.maxDistanceForPlayer
					? !1
					: this.lookTime > 0
				: !1;
		}
		startExecuting() {
			this.lookTime = 40 + H(40);
		}
		resetTask() {
			this.closestEntity = null;
		}
		updateTask() {
			this.theWatcher
				.getLookHelper()
				.BrIxFCQMKwPMCWJ(
					this.closestEntity.pos.x,
					this.closestEntity.pos.y + this.closestEntity.getEyeHeight(),
					this.closestEntity.pos.z,
					10,
					this.theWatcher.getVerticalFaceSpeed(),
				),
				this.lookTime--;
		}
	},
	eg = class extends Gh {
		constructor(e, t) {
			super(),
				(this.theEntity = e),
				(this.LsGnEkwZXokWp = t),
				this.setMutexBits(1);
		}
		shouldExecute() {
			if (this.theEntity.zAkbxZRvdsGfgYZnLmkCWiRULsWmWIXQTYA()) return !1;
			{
				let e = this.theEntity.FIdGqRqRFXZfrrA(),
					t = Jh.tQNFfFMRwfuTQsdoxTNjHRpsOCkM(
						this.theEntity,
						16,
						7,
						new E(e.x, e.y, e.z),
					);
				return t == null
					? !1
					: ((this.movePosX = t.x),
						(this.movePosY = t.y),
						(this.movePosZ = t.z),
						!0);
			}
		}
		continueExecuting() {
			return !this.theEntity.getNavigator().noPath();
		}
		startExecuting() {
			this.theEntity
				.getNavigator()
				.tryMoveToXYZ(
					this.movePosX,
					this.movePosY,
					this.movePosZ,
					this.LsGnEkwZXokWp,
				);
		}
	},
	tg = class extends _m {
		constructor(e) {
			super(e),
				(this.homePosition = I.ORIGIN),
				(this.maximumHomeDistance = -1),
				(this.aiBase = new eg(this, 1)),
				(this.isMovementAITaskSet = !1);
		}
		GLeQIuEvuBkwnFTBhO(e) {
			return 0;
		}
		getCanSpawnHere() {
			return (
				super.getCanSpawnHere() &&
				this.GLeQIuEvuBkwnFTBhO(
					new I(this.pos.x, this.getEntityBoundingBox().min.y, this.pos.z),
				) >= 0
			);
		}
		ZjUWmxZ() {
			return !this.navigator.noPath();
		}
		zAkbxZRvdsGfgYZnLmkCWiRULsWmWIXQTYA() {
			return this.UOdZCwdgVakXLrhdwFWMiCHIFDygafsI(
				new I(this.pos.x, this.pos.y, this.pos.z),
			);
		}
		UOdZCwdgVakXLrhdwFWMiCHIFDygafsI(e) {
			return this.maximumHomeDistance === -1
				? !0
				: this.homePosition.distanceToSquared(e) <
						this.maximumHomeDistance * this.maximumHomeDistance;
		}
		vkhouJxFDaaUtMfxBisMK(e, t) {
			(this.homePosition = e), (this.maximumHomeDistance = t);
		}
		FIdGqRqRFXZfrrA() {
			return this.homePosition;
		}
		vBSsejMsywiJEBhahdtoxD() {
			return this.maximumHomeDistance;
		}
		NepOMMgmVf() {
			this.maximumHomeDistance = -1;
		}
		InDGAmF() {
			return this.maximumHomeDistance !== -1;
		}
		LpsPXPXTHNjTmhDSGR() {}
		SwZwSsglTjRxK(e) {}
	},
	ng = class extends tg {
		constructor(e) {
			super(e),
				(this.growingAge = 0),
				(this.ageDelta = 0),
				(this.ageDelta2 = 0),
				(this.ageWidth = -1);
		}
		interact(e) {
			return !1;
		}
		entityInit() {
			super.entityInit(), this.dataWatcher.addObject(12, 0);
		}
		xuVYmHXTkODHk() {
			return this.world.isClient
				? this.dataWatcher.getWatchableObjectByte(12)
				: this.growingAge;
		}
		gqmkmjFPM(e, t) {
			let n = this.xuVYmHXTkODHk(),
				r = n;
			(n += e * 20), n > 0 && ((n = 0), r < 0 && this.VsuNvROTkGvQtz());
			let i = n - r;
			this.LKceoihwhGlEK(n),
				t &&
					((this.ageDelta += i), this.ageDelta2 === 0 && (this.ageDelta2 = 40)),
				this.xuVYmHXTkODHk() === 0 && this.LKceoihwhGlEK(this.ageDelta);
		}
		kTYvcGRfj(e) {
			this.gqmkmjFPM(e, !1);
		}
		LKceoihwhGlEK(e) {
			this.dataWatcher.updateObject(12, Math.min(Math.max(e, -1), 1)),
				(this.growingAge = e),
				this.lsywrgqKSAbZLd(this.isChild());
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.Age = M.int(this.xuVYmHXTkODHk())),
				(e.ForcedAge = M.int(this.ageDelta));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e),
				this.LKceoihwhGlEK(e.Age),
				(this.ageDelta = e.ForcedAge);
		}
		onLivingUpdate() {
			if ((super.onLivingUpdate(), this.world.isClient))
				this.ageDelta2 > 0 &&
					(this.ageDelta2 % 4 == 0 &&
						this.world.spawnParticle(
							L.VILLAGER_HAPPY,
							this.pos.x + Math.random() * this.width * 2 - this.width,
							this.pos.y + 0.5 + Math.random() * this.height,
							this.pos.z + Math.random() * this.width * 2 - this.width,
							0,
							0,
							0,
						),
					--this.ageDelta2),
					this.lsywrgqKSAbZLd(this.isChild());
			else {
				let e = this.xuVYmHXTkODHk();
				e < 0
					? (++e, this.LKceoihwhGlEK(e), e === 0 && this.VsuNvROTkGvQtz())
					: e > 0 && (--e, this.LKceoihwhGlEK(e));
			}
		}
		VsuNvROTkGvQtz() {}
		isChild() {
			return this.xuVYmHXTkODHk() < 0;
		}
		lsywrgqKSAbZLd(e) {
			this.eWnJJhou(e ? 0.5 : 1);
		}
		setSize(e, t) {
			let n = this.ageWidth > 0;
			(this.ageWidth = e), (this.ageHeight = t), n || this.eWnJJhou(1);
		}
		eWnJJhou(e) {
			super.setSize(this.ageWidth * e, this.ageHeight * e);
		}
	},
	rg = class extends ng {
		constructor(e) {
			super(e),
				(this.spawnableBlock = G.grass_block),
				(this.inLove = 0),
				(this.playerInLove = null),
				(this.creatureClass = `animal`);
		}
		EoojolqHGltQU() {
			this.xuVYmHXTkODHk() !== 0 && (this.inLove = 0), super.EoojolqHGltQU();
		}
		ASXOLyUtfrgXwBtYDVkXm(e) {
			this.tasks.addTask(e.swimmingPriority ?? 0, new Xh(this)),
				this.tasks.addTask(e.panic.priority, new Yh(this, e.panic.speed)),
				this.tasks.addTask(e.mate.priority, new qh(this, e.mate.speed));
			let t = () =>
					this.tasks.addTask(
						e.tempt.priority,
						new Zh(
							this,
							e.tempt.speed,
							e.tempt.item,
							e.tempt.scaredByMovement ?? !1,
						),
					),
				n = () =>
					this.tasks.addTask(
						e.followParent.priority,
						new Vle(this, e.followParent.speed),
					);
			if (
				(e.followParentBeforeTempt ? (n(), t()) : (t(), n()),
				e.afterFollowParent)
			)
				for (let t of e.afterFollowParent)
					this.tasks.addTask(t.priority, t.task);
			this.tasks.addTask(e.wander.priority, new Qh(this, e.wander.speed)),
				this.tasks.addTask(
					e.watchClosest.priority,
					new $h(this, `player`, e.watchClosest.range),
				),
				this.tasks.addTask(e.lookIdle.priority, new Kh(this));
		}
		onLivingUpdate() {
			if (
				(super.onLivingUpdate(),
				this.xuVYmHXTkODHk() !== 0 && (this.inLove = 0),
				this.inLove > 0 && (this.inLove--, this.inLove % 10 == 0))
			) {
				let e = qt() * 0.02,
					t = qt() * 0.02,
					n = qt() * 0.02;
				this.world.spawnParticle(
					L.HEART,
					this.pos.x + Math.random() * this.width * 2 - this.width,
					this.pos.y + 0.5 + Math.random() * this.height,
					this.pos.z + Math.random() * this.width * 2 - this.width,
					e,
					t,
					n,
				);
			}
		}
		attackEntityFrom(e, t) {
			return this.isEntityInvulnerable(e)
				? !1
				: ((this.inLove = 0), super.attackEntityFrom(e, t));
		}
		GLeQIuEvuBkwnFTBhO(e) {
			return this.world.getBlockState(e.down()).getBlock() === G.grass_block
				? 10
				: this.world.getLightBrightness(e) - 0.5;
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e), (e.InLove = M.int(this.inLove));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e), (this.inLove = e.InLove);
		}
		getCanSpawnHere() {
			let e = new I(
				Math.floor(this.pos.x),
				Math.floor(this.getEntityBoundingBox().min.y),
				Math.floor(this.pos.z),
			);
			return (
				this.world.getBlockState(e.down()).getBlock() === this.spawnableBlock &&
				super.getCanSpawnHere()
			);
		}
		kPLKOxHafrcfyxN() {
			return 120;
		}
		ElOYDqhaCq() {
			return !1;
		}
		getExperiencePoints(e) {
			return 1 + H(3);
		}
		isBreedingItem(e) {
			return e ? e.getItem() === W.wheat : !1;
		}
		interact(e) {
			let t = e.inventory.getCurrentItem();
			if (t) {
				if (
					this.isBreedingItem(t) &&
					this.xuVYmHXTkODHk() === 0 &&
					this.inLove <= 0
				)
					return this.NEztbUsLNDbeKnIqiyaI(e, t), this.TSdYDMHBq(e), !0;
				if (this.isChild() && this.isBreedingItem(t))
					return (
						this.NEztbUsLNDbeKnIqiyaI(e, t),
						this.gqmkmjFPM(
							(0, N.toInteger)(-((this.xuVYmHXTkODHk() / 20) * 0.1)),
							!0,
						),
						!0
					);
			}
			return super.interact(e);
		}
		NEztbUsLNDbeKnIqiyaI(e, t) {
			e.abilities.creative ||
				(t &&
					(t.stackSize--,
					t.stackSize <= 0 &&
						e.inventory.setInventorySlotContents(
							e.inventory.currentItem,
							null,
						)));
		}
		TSdYDMHBq(e) {
			(this.inLove = 600),
				(this.playerInLove = e),
				this.world.setEntityState(this, 18);
		}
		XSJwLedZQiLpFBy() {
			return this.playerInLove;
		}
		xIrqKxon() {
			return this.inLove > 0;
		}
		yRnlKCeBAuA() {
			this.inLove = 0;
		}
		JPrCQSKVBOI(e) {
			return e === this
				? !1
				: e.type === this.type
					? this.xIrqKxon() && e.xIrqKxon()
					: !1;
		}
		handleStatusUpdate(e) {
			if (e === 18)
				for (let e = 0; e < 7; e++) {
					let e = qt() * 0.02,
						t = qt() * 0.02,
						n = qt() * 0.02;
					this.world.spawnParticle(
						L.HEART,
						this.pos.x + Math.random() * this.width * 2 - this.width,
						this.pos.y + 0.5 + Math.random() * this.height,
						this.pos.z + Math.random() * this.width * 2 - this.width,
						e,
						t,
						n,
					);
				}
			else super.handleStatusUpdate(e);
		}
	},
	ig = class e extends rg {
		constructor(e) {
			super(e),
				(this.identifier = B.PIG),
				(this.type = `pig`),
				this.setSize(0.9, 0.9),
				this.getNavigator().setAvoidsWater(!0),
				this.ASXOLyUtfrgXwBtYDVkXm({
					panic: { priority: 1, speed: 1.25 },
					mate: { priority: 3, speed: 1 },
					tempt: { priority: 4, speed: 1.2, item: W.carrot },
					followParent: { priority: 5, speed: 1.1 },
					wander: { priority: 6, speed: 1 },
					watchClosest: { priority: 7, range: 6 },
					lookIdle: { priority: 8 },
				});
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 10],
					[Af.LsGnEkwZXokWp, 0.25],
				]);
		}
		entityInit() {
			super.entityInit(), this.dataWatcher.addObject(16, 0);
		}
		getSoundInfo() {
			return {
				living: `mob.pig.say`,
				hurt: `mob.pig.say`,
				death: `mob.pig.death`,
				step: `mob.pig.step`,
			};
		}
		interact(e) {
			return super.interact(e) ? !0 : (this.world.isClient, !1);
		}
		YdFmQublQOY() {
			return this.isBurning() ? W.cooked_porkchop : W.porkchop;
		}
		dropFewItems(e, t) {
			let n = H(3) + 1 + H(1 + t);
			for (let e = 0; e < n; e++)
				this.isBurning()
					? this.dropItem2(W.cooked_porkchop, 1)
					: this.dropItem2(W.porkchop, 1).id;
		}
		ERPrGzLknSEurPUtbPG() {}
		fall(e, t) {
			super.fall(e, t);
		}
		createChild(t) {
			return new e(this.world);
		}
		isBreedingItem(e) {
			return e && e.getItem() === W.carrot;
		}
	},
	Hle = class {
		constructor() {
			(this.flySpeed = 0.05), (this.walkSpeed = 0.1);
		}
		oiEoEBAmQfbgsULscANnyt(e) {
			let t = {};
			(t.invulnerable = M.int(+!!this.invulnerable)),
				(t.flying = M.int(+!!this.flying)),
				(t.mayfly = M.int(+!!this.mayFly)),
				(t.instabuild = M.int(+!!this.creative)),
				(t.mayBuild = M.int(+!!this.mayEdit)),
				(t.flySpeed = M.float(this.flySpeed)),
				(t.walkSpeed = M.float(this.walkSpeed)),
				(e.abilities = M.comp(t));
		}
		FLsqtqGEynpMIbMYNgPgnkC(e) {
			let t = e.abilities;
			t &&
				((this.invulnerable = t.invulnerable),
				(this.flying = t.flying),
				(this.mayFly = t.mayfly),
				(this.creative = t.instabuild),
				(this.mayEdit = t.mayBuild),
				(this.flySpeed = t.flySpeed),
				(this.walkSpeed = t.walkSpeed));
		}
		hujZyGaRKIc() {
			return this.flySpeed;
		}
		juPHkYuEkuD(e) {
			this.flySpeed = e;
		}
		nKPCjaLwDfvu() {
			return this.walkSpeed;
		}
		GuAKiKxwnhjkACmZfO(e) {
			this.walkSpeed = e;
		}
	},
	ag = class e extends A {
		constructor(e) {
			super(),
				(this.main = []),
				(this.armor = []),
				(this.offHand = []),
				(this.extra = []),
				j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketUpdateInventory`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `main`, kind: `message`, T: $d, repeated: !0 },
				{ no: 2, name: `armor`, kind: `message`, T: $d, repeated: !0 },
				{ no: 3, name: `idkWhatThisIs`, kind: `message`, T: $d },
				{ no: 4, name: `offHand`, kind: `message`, T: $d, repeated: !0 },
				{ no: 5, name: `extra`, kind: `message`, T: $d, repeated: !0 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	Ule = 36,
	Wle = 4,
	Gle = 1,
	og = 150,
	sg = 160,
	Kle = class e {
		constructor(e) {
			(this.player = e),
				(this.currentItem = 0),
				(this.main = Array(Ule).fill(null)),
				(this.armor = Array(Wle).fill(null)),
				(this.offHand = Array(Gle).fill(null)),
				(this.extra = Array(fh()).fill(null)),
				(this.itemStack = null),
				(this.inventoryChanged = !1),
				(this.storeItemStack = this.sCEXAqFFXaFtxHmi),
				(this.setInventorySlotContents = this.setSlot);
		}
		get mainInventory() {
			return this.main;
		}
		get DNspTyoCXhAaYk() {
			return this.armor;
		}
		get offHandInventory() {
			return this.offHand;
		}
		get extraInventory() {
			return this.extra;
		}
		resizeExtra(e) {
			if (e === this.extra.length) return;
			let t = Array(e).fill(null);
			for (let n = 0; n < Math.min(e, this.extra.length); n++)
				t[n] = this.extra[n];
			(this.extra = t), this.markDirty();
		}
		ensureFlatCapacity(e) {
			let t = this.main.length + this.armor.length + this.offHand.length,
				n = Math.min(e - t, 1024);
			n > this.extra.length && this.resizeExtra(n);
		}
		getExtraSlot(e) {
			let t = ph(e);
			return t >= 0 && t < this.extra.length ? this.extra[t] : null;
		}
		setExtraSlot(e, t) {
			let n = ph(e);
			n < 0 ||
				(n >= this.extra.length && this.resizeExtra(n + 1),
				(this.extra[n] = t),
				this.markDirty());
		}
		getField(e) {
			return 0;
		}
		setField(e, t) {}
		getFieldCount() {
			return 0;
		}
		getCurrentItem() {
			return this.currentItem < 9 && this.currentItem >= 0
				? this.mainInventory[this.currentItem]
				: null;
		}
		getOffhandItem() {
			return this.offHand[0];
		}
		swapOffhand() {
			if (this.currentItem < 0 || this.currentItem >= 9) return;
			let e = this.mainInventory[this.currentItem];
			(this.mainInventory[this.currentItem] = this.offHand[0]),
				(this.offHand[0] = e),
				this.markDirty();
		}
		sendInventoryToServer() {
			return new ag({
				main: this.main.map((e) =>
					e == null || e.stackSize == 0 ? U.PB_EMPTY : e.toProto(),
				),
				armor: this.armor.map((e) => (e ? e.toProto() : U.PB_EMPTY)),
				offHand: this.offHand.map((e) =>
					e && e.stackSize != 0 ? e.toProto() : U.PB_EMPTY,
				),
				extra: this.extra.map((e) =>
					e && e.stackSize != 0 ? e.toProto() : U.PB_EMPTY,
				),
				idkWhatThisIs: this.itemStack?.toProto() ?? U.PB_EMPTY,
			});
		}
		addItemStackToInventory(e) {
			if (e == null || e.stackSize == 0 || e.item == null) return !1;
			if (e.isItemDamaged()) {
				let t = this.JEXTHfhvZPAzxBMkzu();
				return t >= 0
					? ((this.mainInventory[t] = e.clone()), (e.stackSize = 0), !0)
					: this.player.abilities.creative
						? ((e.stackSize = 0), !0)
						: !1;
			} else {
				let t;
				for (
					;
					(t = e.stackSize),
						(e.stackSize = this.MpZGfDaOVGhfXVFcakyJf(e)),
						!(e.stackSize <= 0 || e.stackSize >= t);
				);
				return e.stackSize == t && this.player.abilities.creative
					? ((e.stackSize = 0), !0)
					: e.stackSize < t;
			}
		}
		MpZGfDaOVGhfXVFcakyJf(e) {
			let t = e.item,
				n = e.stackSize,
				r = this.storeItemStack(e);
			if ((r < 0 && (r = this.JEXTHfhvZPAzxBMkzu()), r < 0)) return n;
			{
				this.mainInventory[r] ??
					((this.mainInventory[r] = new U(t, 0, e.getItemDamage())),
					e.hasTagCompound() &&
						this.mainInventory[r].setTagCompound(
							N.default.cloneDeep(e.getTagCompound()),
						));
				let i = n;
				return (
					n >
						this.mainInventory[r].maxStackSize -
							this.mainInventory[r].stackSize &&
						(i =
							this.mainInventory[r].maxStackSize -
							this.mainInventory[r].stackSize),
					i == 0 ? n : ((n -= i), (this.mainInventory[r].stackSize += i), n)
				);
			}
		}
		sCEXAqFFXaFtxHmi(e) {
			for (let t = 0; t < this.main.length; ++t)
				if (
					this.mainInventory[t] != null &&
					this.mainInventory[t].item == e.item &&
					this.mainInventory[t].isStackable() &&
					this.mainInventory[t].stackSize <
						this.mainInventory[t].maxStackSize &&
					U.areItemStackTagsEqual(this.mainInventory[t], e)
				)
					return t;
			return -1;
		}
		JEXTHfhvZPAzxBMkzu() {
			for (let e = 0; e < this.mainInventory.length; ++e)
				if (this.mainInventory[e] == null) return e;
			return -1;
		}
		qizdVjMmqfxbzAjeuKlhGdosGJl(e) {
			for (let [t, n] of this.main.entries())
				if (n != null && n.item.equals(e)) return t;
			return -1;
		}
		consumeInventoryItem(e, t = 1) {
			let n = t;
			for (let t = 0; t < this.mainInventory.length && n > 0; ++t) {
				let r = this.mainInventory[t];
				r == null ||
					!r.item.equals(e) ||
					(r.stackSize > n
						? ((r.stackSize -= n), (n = 0))
						: ((n -= r.stackSize), (this.mainInventory[t] = null)));
			}
			return t - n;
		}
		consumeFromStack(e, t = 1) {
			if (e == null || e.stackSize <= 0) return 0;
			for (let n of [this.main, this.armor, this.offHand, this.extra]) {
				let r = n.indexOf(e);
				if (r < 0) continue;
				let i = Math.min(t, e.stackSize);
				return (e.stackSize -= i), e.stackSize <= 0 && (n[r] = null), i;
			}
			return this.consumeInventoryItem(e.item, t);
		}
		getInventoryItemCount(e) {
			let t = 0;
			for (let n of this.mainInventory)
				n != null && n.item === e && (t += n.stackSize);
			return t;
		}
		removeStackFromSlot(e) {
			let [t, n] = this.sectionFor(e),
				r = t[n];
			return (t[n] = null), r;
		}
		sectionFor(e) {
			let t = e;
			if (e < this.main.length) return [this.main, e];
			if (((e -= this.main.length), e < this.armor.length))
				return [this.armor, e];
			if (((e -= this.armor.length), e < this.offHand.length))
				return [this.offHand, e];
			if (((e -= this.offHand.length), e < this.extra.length))
				return [this.extra, e];
			throw Error(`Invalid slot ${t} (size ${this.getSizeInventory()})`);
		}
		setSlot(e, t) {
			let [n, r] = this.sectionFor(e);
			n[r] = t;
		}
		getStackInSlot(e) {
			let [t, n] = this.sectionFor(e);
			return t[n];
		}
		*HtvaXYjjeMb() {
			for (let e of this.main) yield e;
			for (let e of this.armor) yield e;
			for (let e of this.offHand) yield e;
			for (let e of this.extra) yield e;
		}
		hasItem(e) {
			return this.qizdVjMmqfxbzAjeuKlhGdosGJl(e) >= 0;
		}
		getItemStack() {
			return this.itemStack;
		}
		setItemStack(e) {
			this.itemStack = e;
		}
		markDirty() {
			this.inventoryChanged = !0;
		}
		getSizeInventory() {
			return (
				this.main.length +
				this.armor.length +
				this.offHand.length +
				this.extra.length
			);
		}
		decrStackSize(e, t) {
			let [n, r] = this.sectionFor(e);
			if (((e = r), n[e] != null))
				if (n[e].stackSize <= t) {
					let t = n[e];
					return (n[e] = null), t;
				} else {
					let r = n[e].splitStack(t);
					return n[e].stackSize == 0 && (n[e] = null), r;
				}
			else return null;
		}
		getInventoryStackLimit() {
			return 64;
		}
		isUseableByPlayer(e) {
			return this.player.dead ? !1 : e.pos.distanceTo(this.player.pos) <= 64;
		}
		clear() {
			for (let e = 0; e < this.mainInventory.length; ++e)
				this.mainInventory[e] = null;
			for (let e = 0; e < this.DNspTyoCXhAaYk.length; ++e)
				this.DNspTyoCXhAaYk[e] = null;
			for (let e = 0; e < this.offHand.length; ++e) this.offHand[e] = null;
			for (let e = 0; e < this.extra.length; ++e) this.extra[e] = null;
		}
		openInventory(e) {}
		closeInventory(e) {}
		clone() {
			let t = new e(this.player);
			for (let e = 0; e < this.mainInventory.length; ++e)
				this.mainInventory[e] != null &&
					(t.mainInventory[e] = this.mainInventory[e].clone());
			for (let e = 0; e < this.DNspTyoCXhAaYk.length; ++e)
				this.DNspTyoCXhAaYk[e] != null &&
					(t.DNspTyoCXhAaYk[e] = this.DNspTyoCXhAaYk[e].clone());
			for (let e = 0; e < this.offHand.length; ++e)
				this.offHand[e] != null && (t.offHand[e] = this.offHand[e].clone());
			t.resizeExtra(this.extra.length);
			for (let e = 0; e < this.extra.length; ++e)
				this.extra[e] != null && (t.extra[e] = this.extra[e].clone());
			return t;
		}
		bAfSrVlggmNjxlDdVC(e) {
			if (e.getMaterial().requiresNoTool) return !0;
			{
				let t = this.getStackInSlot(this.currentItem);
				return t == null ? !1 : t.canHarvestBlock(e);
			}
		}
		getStrVsBlock(e) {
			let t = 1;
			return (
				this.mainInventory[this.currentItem] != null &&
					(t *= this.mainInventory[this.currentItem].getStrVsBlock(e)),
				t
			);
		}
		writeToNBT(e) {
			for (let t = 0; t < this.mainInventory.length; ++t)
				if (this.mainInventory[t] != null) {
					let n = {};
					(n.Slot = M.int(t)),
						this.mainInventory[t].writeToNBT(n),
						U.isSerializableNBT(
							n,
							`inventory slot ${t} (${this.mainInventory[t].item?.name})`,
						) && e.push(n);
				}
			for (let t = 0; t < this.DNspTyoCXhAaYk.length; ++t)
				if (this.DNspTyoCXhAaYk[t] != null) {
					let n = {};
					(n.Slot = M.int(t + 100)),
						this.DNspTyoCXhAaYk[t].writeToNBT(n),
						U.isSerializableNBT(
							n,
							`armor slot ${t} (${this.DNspTyoCXhAaYk[t].item?.name})`,
						) && e.push(n);
				}
			if (this.offHand[0] != null) {
				let t = {};
				(t.Slot = M.int(og)),
					this.offHand[0].writeToNBT(t),
					U.isSerializableNBT(t, `off-hand (${this.offHand[0].item?.name})`) &&
						e.push(t);
			}
			for (let t = 0; t < this.extra.length; ++t)
				if (this.extra[t] != null) {
					let n = {};
					(n.Slot = M.int(sg + t)),
						this.extra[t].writeToNBT(n),
						U.isSerializableNBT(
							n,
							`extra slot ${t} (${this.extra[t].item?.name})`,
						) && e.push(n);
				}
			return e;
		}
		readFromNBT(e) {
			for (let t = 0; t < e.length; ++t) {
				let n = e[t],
					r = n.Slot,
					i = U.readFromNBT(n);
				if (
					i != null &&
					(r >= 0 &&
						r < this.mainInventory.length &&
						(this.mainInventory[r] = i),
					r >= 100 &&
						r < this.DNspTyoCXhAaYk.length + 100 &&
						(this.DNspTyoCXhAaYk[r - 100] = i),
					r === og && (this.offHand[0] = i),
					r >= sg)
				) {
					let e = r - sg;
					e >= this.extra.length && this.resizeExtra(e + 1),
						(this.extra[e] = i);
				}
			}
		}
		okzaNUevyWn(e) {
			(e /= 4), e < 1 && (e = 1);
			for (let t = 0; t < this.DNspTyoCXhAaYk.length; ++t)
				this.DNspTyoCXhAaYk[t] != null &&
					this.DNspTyoCXhAaYk[t].getItem() instanceof Cf &&
					(this.DNspTyoCXhAaYk[t].damageItem(e, this.player),
					this.DNspTyoCXhAaYk[t].stackSize == 0 &&
						(this.DNspTyoCXhAaYk[t] = null));
		}
		wzcjzjZkEgvV() {
			for (let e = 0; e < this.mainInventory.length; ++e)
				this.mainInventory[e] != null &&
					(this.player.dropItem(this.mainInventory[e], !0, !1, !1),
					(this.mainInventory[e] = null));
			for (let e = 0; e < this.DNspTyoCXhAaYk.length; ++e)
				this.DNspTyoCXhAaYk[e] != null &&
					(this.player.dropItem(this.DNspTyoCXhAaYk[e], !0, !1, !1),
					(this.DNspTyoCXhAaYk[e] = null));
			for (let e = 0; e < this.offHand.length; ++e)
				this.offHand[e] != null &&
					(this.player.dropItem(this.offHand[e], !0, !1, !1),
					(this.offHand[e] = null));
			for (let e = 0; e < this.extra.length; ++e)
				this.extra[e] != null &&
					(this.player.dropItem(this.extra[e], !0, !1, !1),
					(this.extra[e] = null));
		}
	},
	qle = 0.1875,
	cg = 0.6,
	lg = 1.8,
	ug = cg,
	Jle = 0.3,
	dg = 3.92;
function Yle(e) {
	if (!(e > 0)) return 0;
	let t = Math.min(e, dg * 0.999),
		n = Math.log(1 - t / dg) / Math.log(0.98);
	return Math.min(dg * n - 49 * t, 250);
}
var Xle = 1e3,
	Zle = 0.7,
	Qle = 0.3,
	$le = 0.8,
	eue = 0.35,
	tue = 0.15,
	nue = 0.9,
	rue = 0.5,
	fg = (function (e) {
		return (
			(e[(e.OK = 0)] = `OK`),
			(e[(e.NOT_POSSIBLE_HERE = 1)] = `NOT_POSSIBLE_HERE`),
			(e[(e.NOT_POSSIBLE_NOW = 2)] = `NOT_POSSIBLE_NOW`),
			(e[(e.TOO_FAR_AWAY = 3)] = `TOO_FAR_AWAY`),
			(e[(e.OTHER_PROBLEM = 4)] = `OTHER_PROBLEM`),
			(e[(e.NOT_SAFE = 5)] = `NOT_SAFE`),
			e
		);
	})({}),
	pg = class e extends vp {
		static {
			this.DEFAULT_HOME_NAME = `default`;
		}
		constructor(e, t) {
			super(t),
				(this.profile = e),
				(this.physRestEligible = !1),
				(this.mode = Wh.SURVIVAL),
				(this.inventory = new Kle(this)),
				(this.inventoryEnderChest = new ple()),
				(this.abilities = new Hle()),
				(this.mobShield = !1),
				(this.sneak = !1),
				(this.punching = !1),
				(this.emote = 0),
				(this.emoteStartMs = 0),
				(this.flySpeed = 0.04),
				(this.speedInAir = 0.02),
				(this.elytraWasJumping = !1),
				(this.fireworkBoostTicks = 0),
				(this.elytraDescentSpeed = 0),
				(this.elytraFallGraceTicks = 0),
				(this.impactRuleFromEnvelope = !1),
				(this.recentFallDistance = 0),
				(this.recentFallDamage = 0),
				(this.recentFallLandAt = 0),
				(this.maceSmashNoFallUntil = 0),
				(this.lastJabAt = 0),
				(this.lastChargeHitAt = 0),
				(this.lastLungeAt = 0),
				(this.itemUseCooldowns = new Map()),
				(this.foodStats = new Ble()),
				(this.actualName = ``),
				(this.teamColorApplied = !1),
				(this.teamPrefixApplied = !1),
				(this.experienceLevel = 0),
				(this.experienceTotal = 0),
				(this.experience = 0),
				(this.xpSeed = 0),
				(this.itemInUseCount = 0),
				(this.fishEntity = null),
				(this.itemInUseSlot = -1),
				(this.itemInUseHand = Dh.MAIN_HAND),
				(this.pendingUseHand = Dh.MAIN_HAND),
				(this.type = `player`),
				(this.identifier = B.PLAYER),
				(this.sleeping = !1),
				(this.sleepTimer = 0),
				(this.homes = {}),
				(this.homeDimensions = {}),
				(this.guideProgress = { counters: {}, claimed: [] }),
				(this.xpCooldown = 0),
				(this.abilityChannels = {}),
				(this.dropPlayerItemWithRandomChoice = this.doDlwbiPXvDnNCYMF),
				e && (this.name = Gt(e.username)),
				this.setSize(0.6, 1.8),
				Wh.CREATIVE.updatePlayerAbilities(this.abilities),
				(this.inventoryContainer = new Eh(this.inventory, !1, this)),
				(this.openContainer = this.inventoryContainer);
		}
		entityInit() {
			super.entityInit(),
				this.dataWatcher.addObject(10, 0),
				this.dataWatcher.addObject(16, 0),
				this.dataWatcher.addObject(17, 0, !0),
				this.dataWatcher.addObject(18, 0),
				this.dataWatcher.addObject(19, ``);
		}
		getModeTrail() {
			return this.dataWatcher.bFyNmznWDTigGAQGqMHWdiee(19) ?? ``;
		}
		setModeTrail(e) {
			this.dataWatcher.updateObject(19, e);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.getAttributeMap()
					.registerAttribute(Af.attackDamage)
					.setBaseValue(1),
				this.getEntityAttribute(Af.LsGnEkwZXokWp).setBaseValue(0.1);
		}
		isAdmin() {
			return (
				this.operator ||
				this.profile.rank === `admin` ||
				this.profile.rank === `owner`
			);
		}
		FHCZqNmzuioa() {
			return this.itemInUse;
		}
		nHNYAFWqnPSTTtFLR() {
			return this.itemInUseCount;
		}
		isUsingItem() {
			return this.itemInUse != null;
		}
		PWgiapTRXTyefRLgkkcx() {
			return this.isUsingItem()
				? this.itemInUse.getMaxItemUseDuration() - this.itemInUseCount
				: 0;
		}
		bjwVQXphZZJQh() {
			this.itemInUse != null &&
				this.itemInUse.onPlayerStoppedUsing(
					this.world,
					this,
					this.itemInUseCount,
				),
				this.BAWTAofSVUCufH();
		}
		BAWTAofSVUCufH() {
			(this.itemInUse = null),
				(this.itemInUseCount = 0),
				(this.itemInUseSlot = -1),
				(this.itemInUseHand = Dh.MAIN_HAND),
				this.world.isServer && (this.SECwxququ(!1), this.setUsingOffHand(!1));
		}
		isBlocking() {
			return (
				this.isUsingItem() &&
				this.itemInUse.getItem().getItemUseAction(this.itemInUse) == Bu.BLOCK
			);
		}
		toJSON() {
			return {
				...super.toJSON(),
				...this,
				fireTick: void 0,
				kills: void 0,
				deaths: void 0,
				inventoryManager: void 0,
				inventory: void 0,
			};
		}
		getHorizontalDirection() {
			let e = -Math.sin(this.yaw),
				t = -Math.cos(this.yaw);
			return Math.abs(e) > Math.abs(t)
				? e > 0
					? F.EAST
					: F.WEST
				: t > 0
					? F.SOUTH
					: F.NORTH;
		}
		getEyeHeight() {
			let e = 1.62;
			return this.isPlayerSleeping() && (e = 0.2), this.sneak && (e -= qle), e;
		}
		canPlayerEdit(e, t, n) {
			return this.abilities.mayEdit;
		}
		getActiveItemStack() {
			return this.inventory.main[this.inventory.currentItem];
		}
		NmGyPDlEVZTTmzBlpiFoIy() {
			return this.inventoryEnderChest;
		}
		getEquipmentInSlot(e) {
			return e == 0
				? this.inventory.getCurrentItem()
				: this.inventory.DNspTyoCXhAaYk[e - 1];
		}
		onDeath(e) {
			super.onDeath(e),
				this.setSize(0.2, 0.2),
				this.setPosition(this.pos.x, this.pos.y, this.pos.z),
				(this.motion.y = 0.1),
				e == null
					? (this.motion.x = this.motion.z = 0)
					: ((this.motion.x = -Math.cos((this.attackedAtYaw + this.yaw) * 0.1)),
						(this.motion.z = -Math.sin((this.attackedAtYaw + this.yaw) * 0.1)));
		}
		isSprinting() {
			return this.YrIychC(3);
		}
		attack(t) {
			if (
				(t instanceof e && this.team && !this.team.canAttack(t.team)) ||
				this.isSpectator() ||
				t === this.ridingEntity ||
				!t.XPcUURwuGbzkRrApE() ||
				t.EoNJrOjIQOp(this) ||
				this.dead ||
				this.getHealth() <= 0
			)
				return;
			let n = this.getHeldItem()?.item,
				r = n ? n.getMinAttackDistance() : 0;
			if (r > 0 && Math.hypot(this.pos.x - t.pos.x, this.pos.z - t.pos.z) < r)
				return;
			let i = n ? n.getAttackCooldownTicks() : 0;
			if (i > 0) {
				if (Date.now() - this.lastJabAt < i * 50) return;
				this.lastJabAt = Date.now();
			}
			let a = this.getEntityAttribute(Af.attackDamage).getAttributeValue(),
				o = 0,
				s = 0;
			if (
				((s =
					t instanceof vp
						? Ep.func_152377_a(this.getHeldItem(), t.mpzLPrBKlLfCiqhttKNL())
						: Ep.func_152377_a(this.getHeldItem(), up.UNDEFINED)),
				(o += Ep.getKnockbackModifier(this)),
				this.isSprinting() && ++o,
				a > 0 || s > 0)
			) {
				let r =
						this.fallDistance > 0 &&
						!this.onGround &&
						!this.isOnLadder() &&
						!this.inWater &&
						t instanceof vp &&
						this.ridingEntity == null,
					i = this.getHeldItem()?.item.isMace() === !0,
					c = 0;
				i &&
					t instanceof vp &&
					(r
						? (c = this.fallDistance)
						: Date.now() - this.recentFallLandAt <= 150 &&
							(c = this.recentFallDistance));
				let l = c > 1.5 && a > 0;
				if (
					(l
						? ((a += mle(c)), (a += 0.5 * Ep.getDensityModifier(this) * c))
						: r && a > 0 && (a *= 1.5),
					n?.isSpear() && a > 0)
				) {
					let e = Math.hypot(this.motion.x, this.motion.z);
					a += Math.min(10, e * 8);
				}
				a += s;
				let u =
					Ep.getFireAspectModifier(this) ||
					+!!this.getHeldItem()?.item.name.includes(`infernium`);
				if (
					(t instanceof vp && u > 0 && t.fire == 0 && t.setFire(1),
					!t.attackEntityFrom(hg.causePlayerDamage(this), a))
				)
					return;
				if (l) {
					(this.fallDistance = 0),
						(this.maceSmashNoFallUntil = Date.now() + Xle),
						this.recentFallDamage > 0 &&
							Date.now() - this.recentFallLandAt <= 150 &&
							(this.setHealth(
								Math.min(
									this.getMaxHealth(),
									this.getHealth() + this.recentFallDamage,
								),
							),
							(this.recentFallDamage = 0));
					let e = Ep.getWindBurstModifier(this);
					if (e > 0) {
						let t = Zle + Qle * (e - 1);
						this.addVelocity(0, t - this.motion.y, 0);
					}
				}
				o > 0 &&
					t.addVelocity(
						-Math.sin(this.yaw) * o * 0.5,
						0.1,
						-Math.cos(this.yaw) * o * 0.5,
					),
					t instanceof e &&
						t.velocityChanged &&
						!t.world.isClient &&
						!t.movementValidatorActive?.() &&
						t.netHandler.sendPacket(
							new df({
								id: t.id,
								motion: { x: t.motion.x, y: t.motion.y, z: t.motion.z },
							}),
						),
					r && this.VRgbQlZYmtfqE(t),
					this.usEiYXasYxIGpMf(t),
					t instanceof vp && Ep.applyThornEnchantments(t, this),
					t instanceof e && t.LtsFvlxFsQBYGOKey() && this.setFire(4),
					Ep.applyArthropodEnchantments(this, t);
				let d = this.getActiveItemStack(),
					f = t;
				d != null &&
					f instanceof vp &&
					(d.hitEntity(f, this),
					d.stackSize <= 0 && this.uASPyDeeEnIBZmXDRRvdsonOSa()),
					t instanceof vp && u > 0 && t.setFire(u * 4),
					this.addExhaustion(0.3);
			}
		}
		trySpearLunge() {
			if (this.isSpectator() || this.dead || this.getHealth() <= 0) return !1;
			let e = this.getHeldItem();
			if (!e?.item.isSpear()) return !1;
			let t = Ep.getLungeModifier(this);
			if (
				t <= 0 ||
				(!this.isHungerFree() && this.foodStats.getFoodLevel() < 6) ||
				Date.now() - this.lastLungeAt < 2e3
			)
				return !1;
			this.lastLungeAt = Date.now();
			let n = this.getLook(),
				r = Math.hypot(n.x, n.z) || 1,
				i = $le + eue * (t - 1);
			return (
				this.addLungeVelocity((n.x / r) * i, tue, (n.z / r) * i),
				e.damageItem(1, this),
				this.addExhaustion(3),
				!0
			);
		}
		tryStartItemUseCooldown(e, t = 0) {
			let n = e?.getUseCooldownTicks() ?? 0;
			if (n <= 0) return !0;
			let r = Date.now();
			return r < (this.itemUseCooldowns.get(e.name) ?? 0) - t * 50
				? !1
				: (this.itemUseCooldowns.set(e.name, r + n * 50), !0);
		}
		addLungeVelocity(e, t, n) {
			super.addVelocity(e, t, n);
		}
		isSpearCharging() {
			return (
				this.isUsingItem() &&
				this.itemInUse.getItem().getItemUseAction(this.itemInUse) == Bu.CHARGE
			);
		}
		chargeAttackEntity(t, n) {
			if (
				this.isSpectator() ||
				this.dead ||
				this.getHealth() <= 0 ||
				(t instanceof e && this.team && !this.team.canAttack(t.team)) ||
				!t.XPcUURwuGbzkRrApE()
			)
				return !1;
			let r = this.getEntityAttribute(Af.attackDamage).getAttributeValue();
			if (n !== `disengaged`) {
				let e = Math.hypot(this.motion.x, this.motion.z);
				r += Math.min(10, e * 8);
			}
			if (
				((r += Ep.func_152377_a(this.getHeldItem(), t.mpzLPrBKlLfCiqhttKNL())),
				r <= 0)
			)
				return !1;
			let i =
				Ep.getFireAspectModifier(this) ||
				+!!this.getHeldItem()?.item.name.includes(`infernium`);
			if (
				(i > 0 && t.fire == 0 && t.setFire(1),
				!t.attackEntityFrom(hg.causePlayerDamage(this), r))
			)
				return !1;
			let a = n === `engaged` ? nue : n === `tired` ? rue : 0;
			a > 0 &&
				(t.addVelocity(-Math.sin(this.yaw) * a, 0.35, -Math.cos(this.yaw) * a),
				t instanceof e &&
					t.velocityChanged &&
					!t.world.isClient &&
					!t.movementValidatorActive?.() &&
					t.netHandler.sendPacket(
						new df({
							id: t.id,
							motion: { x: t.motion.x, y: t.motion.y, z: t.motion.z },
						}),
					)),
				n === `engaged` &&
					(t.ridingEntity && t.mountEntity(null),
					t.riddenByEntity && t.riddenByEntity.mountEntity(null)),
				this.usEiYXasYxIGpMf(t),
				Ep.applyThornEnchantments(t, this),
				t instanceof e && t.LtsFvlxFsQBYGOKey() && this.setFire(4),
				Ep.applyArthropodEnchantments(this, t);
			let o = this.getHeldItem();
			return (
				o != null &&
					(o.hitEntity(t, this),
					o.stackSize <= 0 && this.uASPyDeeEnIBZmXDRRvdsonOSa()),
				i > 0 && t.setFire(i * 4),
				this.addExhaustion(0.3),
				!0
			);
		}
		LtsFvlxFsQBYGOKey() {
			for (let e of this.inventory.armor)
				if (!e || !e.item.name.includes(`infernium`)) return !1;
			return !0;
		}
		VRgbQlZYmtfqE(e) {}
		jump() {
			super.jump(),
				this.isSprinting() ? this.addExhaustion(0.8) : this.addExhaustion(0.2);
		}
		WRZfrTkWtgfwcuHeSZdVi() {
			return this.isSprinting() ? this.speedInAir * 1.3 : this.speedInAir;
		}
		DqujerdrGHxENW() {
			super.onLivingUpdate();
			let e = this.getEntityAttribute(Af.LsGnEkwZXokWp);
			e.setBaseValue(this.abilities.nKPCjaLwDfvu()),
				(this.jumpMovementFactor = this.WRZfrTkWtgfwcuHeSZdVi()),
				this.world.isClient
					? this.mZjuXmHbQNcOyB(
							this.abilities.nKPCjaLwDfvu() *
								zle(this) *
								(this.isSprinting() ? 1.3 : 1) *
								Zm(this, this.world, this.pos, this.onGround),
						)
					: this.mZjuXmHbQNcOyB(
							e.getAttributeValue() *
								Zm(this, this.world, this.pos, this.onGround),
						),
				this.checkCollisionWithEntities();
		}
		checkCollisionWithEntities() {
			if (this.dead || this.mode.isSpectator()) return;
			let e;
			e =
				this.ridingEntity == null
					? this.getEntityBoundingBox()
							.clone()
							.expandByVector(new E(1, 0.5, 1))
					: this.getEntityBoundingBox()
							.union(this.ridingEntity.getEntityBoundingBox())
							.expandByVector(new E(1, 0, 1));
			let t = this.world.getEntitiesWithinAABB(null, e);
			for (let e of t)
				e.dead || (e.id != this.id && e.onCollideWithPlayer(this));
		}
		applyInput(e, t = !1) {
			(this.pFyGAwuiQx = +!!e.right + (e.left ? -1 : 0)),
				(this.EGuzgfDgrXt = (e.up ? -1 : 0) + +!!e.down);
			let n = jt(e.yaw, e.pitch, this.yaw, this.pitch);
			if (
				((this.yaw = n.yaw),
				(this.pitch = n.pitch),
				(this.jumping = e.jump),
				e.sneak)
			) {
				let e = Fce(this);
				(this.pFyGAwuiQx *= e), (this.EGuzgfDgrXt *= e);
			}
			e.usingItem &&
				!this.isRiding() &&
				((this.pFyGAwuiQx *= 0.2), (this.EGuzgfDgrXt *= 0.2)),
				this.PYHYanGrXMxOoxCfHw(this.jumping, this.onGround),
				this.DqujerdrGHxENW(),
				this.setPositionAndRotation(
					this.pos.x,
					this.pos.y,
					this.pos.z,
					e.yaw,
					e.pitch,
				);
		}
		NONsHfyghtqTISMJmjNpG(e, t) {
			if (this.isRiding()) return;
			let n = this.pos.clone();
			if (this.isElytraFlying()) this.sWohqsXUsU();
			else if (this.abilities.flying && this.ridingEntity == null) {
				this.inWater = !1;
				let n = this.motion.y,
					r = this.jumpMovementFactor;
				(this.jumpMovementFactor =
					this.flySpeed * (this.isSprinting() ? 2 : 1)),
					super.NONsHfyghtqTISMJmjNpG(e, t),
					(this.motion.y = n * 0.6),
					(this.jumpMovementFactor = r);
			} else super.NONsHfyghtqTISMJmjNpG(e, t);
			this.HcOiYmpZgDTXiTU(
				this.pos.x - n.x,
				this.pos.y - n.y,
				this.pos.z - n.z,
			);
		}
		isElytraFlying() {
			return this.YrIychC(7);
		}
		TiJNSuuvswDIxfJ() {
			let e = this.inventory.armor[1];
			return e != null && e.getItem()?.name === `elytra`;
		}
		tickEquipmentAbility() {
			let e = !1;
			!this.abilities.flying &&
				!this.isSpectator() &&
				!this.isElytraFlying() &&
				((e = Rle(this, {
					jump: this.jumping,
					sneak: this.sneak,
					sprint: this.isSprinting(),
				})),
				this.world.isClient &&
					(!this.onGround && Hh(this) != null
						? ((this.elytraDescentSpeed = Math.max(0, -this.motion.y)),
							(this.elytraFallGraceTicks = 5),
							(this.impactRuleFromEnvelope = !0),
							(this.fallDistance = 0))
						: this.elytraFallGraceTicks > 0 && this.elytraFallGraceTicks--)),
				this.setFlag(1, e);
		}
		PYHYanGrXMxOoxCfHw(e, t) {
			let n = this.isElytraFlying(),
				r = n;
			r
				? (t ||
						this.inWater ||
						this.abilities.flying ||
						this.isSpectator() ||
						!this.TiJNSuuvswDIxfJ()) &&
					(r = !1)
				: e &&
					!this.elytraWasJumping &&
					!t &&
					!this.inWater &&
					!this.abilities.flying &&
					!this.isSpectator() &&
					!this.isCombatTagged() &&
					this.TiJNSuuvswDIxfJ() &&
					(r = !0),
				(this.elytraWasJumping = e),
				r || (this.fireworkBoostTicks = 0),
				this.setFlag(7, r),
				r === n
					? !r &&
						this.width === 0.6 &&
						this.height === 0.6 &&
						this.setSize(cg, lg)
					: this.setSize(cg, r ? ug : lg);
		}
		sWohqsXUsU() {
			let e = this.motion,
				t = this.getLook(),
				n = Math.sqrt(t.x * t.x + t.z * t.z),
				r = Math.sqrt(e.x * e.x + e.z * e.z),
				i = n * n;
			if (
				(e.y > -0.5 && (this.fallDistance = 1),
				(e.y += 0.08 * (-1 + i * 0.75)),
				e.y < 0 && n > 0)
			) {
				let r = e.y * -0.1 * i;
				(e.y += r), (e.x += (t.x * r) / n), (e.z += (t.z * r) / n);
			}
			if (t.y > 0 && n > 0) {
				let i = r * t.y * 0.04;
				(e.x -= (t.x * i) / n), (e.y += i * 3.2), (e.z -= (t.z * i) / n);
			}
			if (
				(n > 0 &&
					((e.x += ((t.x / n) * r - e.x) * 0.1),
					(e.z += ((t.z / n) * r - e.z) * 0.1)),
				this.fireworkBoostTicks > 0 &&
					(this.fireworkBoostTicks--,
					(e.x += t.x * 0.1 + (t.x * 1.5 - e.x) * 0.5),
					(e.y += t.y * 0.1 + (t.y * 1.5 - e.y) * 0.5),
					(e.z += t.z * 0.1 + (t.z * 1.5 - e.z) * 0.5)),
				(e.x *= 0.99),
				(e.y *= 0.98),
				(e.z *= 0.99),
				this.moveEntity(e.x, e.y, e.z),
				this.isCollidedHorizontally && this.world.isServer)
			) {
				let t = (r - Math.sqrt(e.x * e.x + e.z * e.z) - 2) * 4;
				t > 0 &&
					(this.playSound(this.cLnJUQuaYhugOqtLWe(t), 1, 1),
					this.attackEntityFrom(hg.FLY_INTO_WALL, t));
			}
		}
		addStat(e, t) {}
		HcOiYmpZgDTXiTU(e, t, n) {
			if (this.wYIKQhAGnCKIjOGbRH(R.water)) {
				let r = Math.round(Math.sqrt(e * e + t * t + n * n) * 100);
				r > 0 && this.addExhaustion(0.015 * r * 0.01);
			} else if (this.inWater) {
				let t = Math.round(Math.sqrt(e * e + n * n) * 100);
				t > 0 && this.addExhaustion(0.015 * t * 0.01);
			} else if (!this.isOnLadder())
				if (this.onGround) {
					let t = Math.round(Math.sqrt(e * e + n * n) * 100);
					t > 0 &&
						(this.isSprinting()
							? this.addExhaustion(0.1 * t * 0.01)
							: (this.sneak, this.addExhaustion(0.01 * t * 0.01)));
				} else Math.round(Math.sqrt(e * e + n * n) * 100);
		}
		scEmSvAtsbJDbOu() {
			if (this.itemInUse != null) {
				if (
					this.itemInUseHand === Dh.MAIN_HAND &&
					this.inventory.currentItem !== this.itemInUseSlot
				) {
					if (this.world.isServer && this.itemInUseCount <= 4) {
						this.onItemUseFinish();
						return;
					}
					this.BAWTAofSVUCufH();
					return;
				}
				let e = this.getHeldItem(this.itemInUseHand);
				if (!e) return;
				e.equals(this.itemInUse)
					? (this.itemInUseCount <= 25 &&
							this.itemInUseCount % 4 == 0 &&
							this.IWIhNsYgUCacE(e, 5),
						--this.itemInUseCount == 0 &&
							this.world.isServer &&
							this.onItemUseFinish())
					: this.BAWTAofSVUCufH();
			}
		}
		getExperiencePoints(e) {
			let t = this.experienceLevel * 7;
			return t > 100 ? 100 : t;
		}
		STfzEktb() {
			return !0;
		}
		dXOLHDexxJljp(e) {
			let t = Number.MAX_VALUE - this.experienceTotal;
			for (
				e > t && (e = t),
					this.experience += e / this.UpNwrdEr(),
					this.experienceTotal += e;
				this.experience >= 1;
				this.experience /= this.UpNwrdEr()
			)
				(this.experience = (this.experience - 1) * this.UpNwrdEr()),
					this.cpFKpsKrAcsvxcvvPp(1);
		}
		bFLJHzyTQrayB(e, t) {
			(this.experience = e), (this.experienceTotal = t | 0);
		}
		UpNwrdEr() {
			return this.experienceLevel >= 30
				? 112 + (this.experienceLevel - 30) * 9
				: this.experienceLevel >= 15
					? 37 + (this.experienceLevel - 15) * 5
					: 7 + this.experienceLevel * 2;
		}
		AfsXNdaoUxvEsvfCiMojl(e) {
			(this.experienceLevel -= e),
				this.experienceLevel < 0 &&
					((this.experienceLevel = 0),
					(this.experience = 0),
					(this.experienceTotal = 0)),
				(this.xpSeed = H(1));
		}
		cpFKpsKrAcsvxcvvPp(e) {
			if (
				((this.experienceLevel += e),
				this.experienceLevel < 0 &&
					((this.experienceLevel = 0),
					(this.experience = 0),
					(this.experienceTotal = 0)),
				e > 0 &&
					this.experienceLevel % 5 == 0 &&
					this.lastXPSound < this.ticksExisted - 100)
			) {
				let e = this.experienceLevel > 30 ? 1 : this.experienceLevel / 30;
				this.world.playSoundAtEntity(this, `random.levelup`, e * 0.75, 1),
					(this.lastXPSound = this.ticksExisted);
			}
		}
		update() {
			(this.noPhysics = this.mode.isSpectator()),
				this.mode.isSpectator() && (this.onGround = !1),
				this.scEmSvAtsbJDbOu(),
				this.xpCooldown > 0 && --this.xpCooldown,
				this.isPlayerSleeping()
					? (++this.sleepTimer,
						this.sleepTimer > 100 && (this.sleepTimer = 100),
						this.world.isServer &&
							(this.UNXPxIk()
								? this.world.isDaytime() && this.zmBHOGFZptub(!1, !0, !0)
								: this.zmBHOGFZptub(!0, !0, !1)))
					: this.sleepTimer > 0 &&
						(++this.sleepTimer,
						this.sleepTimer >= 110 && (this.sleepTimer = 0)),
				H(10) == 0 &&
					this.inventory.hasItem(W.infernium_ingot) &&
					this.setFire(1),
				this.LtsFvlxFsQBYGOKey() && (this.fire = 0),
				super.update(),
				this.world.isServer &&
					this.openContainer != null &&
					!this.openContainer.canInteractWith(this) &&
					(this.closeScreen(), (this.openContainer = this.inventoryContainer)),
				this.world.isServer && this.foodStats.onUpdate(this);
		}
		onLivingUpdate() {
			this.world.getDifficulty() == Im.PEACEFUL &&
				this.getHealth() < this.getMaxHealth() &&
				this.ticksExisted % 50 == 0 &&
				(this.heal(1),
				this.foodStats.needFood() &&
					this.ticksExisted % 10 == 0 &&
					this.foodStats.setFoodLevel(this.foodStats.getFoodLevel() + 1));
		}
		setCurrentItemOrArmor(e, t) {
			this.inventory.DNspTyoCXhAaYk[e - 1] = t;
		}
		okzaNUevyWn(e) {
			this.inventory.okzaNUevyWn(e);
		}
		GLOHEbkSQZBIepFrqOOE() {
			this.setSize(0.6, 1.8),
				super.GLOHEbkSQZBIepFrqOOE(),
				this.setHealth(this.getMaxHealth()),
				(this.deathTime = 0);
		}
		GZoxeuwFMpHj(e, t) {
			if (
				this.isEntityInvulnerable(e) ||
				(this.abilities.invulnerable && !e.canHarmInCreative())
			)
				return;
			!e.isUnblockable() && this.isBlocking() && t > 0 && (t = (1 + t) * 0.5),
				(t = this.UtsWYzJeettBgSVXsIpoCi(e, t)),
				(t = this.DnXVJFmJLWEjrnAgcOkCKoHYyUJMZ(e, t));
			let n = t;
			if (
				((t = Math.max(t - this.EBOQScuEAWIAxXupKCH(), 0)),
				this.WmYikUGQXxgYdDaDqNU(this.EBOQScuEAWIAxXupKCH() - (n - t)),
				t != 0)
			) {
				this.addExhaustion(e.getHungerDamage());
				let n = this.getHealth();
				this.setHealth(this.getHealth() - t),
					this.vrKBpTTrHUfoYgDs().trackDamage(e, n, t);
			}
		}
		attackEntityFrom(e, t) {
			if (
				this.isEntityInvulnerable(e) ||
				(this.abilities.invulnerable && !e.canHarmInCreative()) ||
				this.getHealth() <= 0 ||
				t == 0
			)
				return !1;
			this.isPlayerSleeping() &&
				this.world.isServer &&
				this.zmBHOGFZptub(!0, !0, !1);
			let n = e.getEntity();
			return (
				n instanceof yg && n.shootingEntity && (n = n.shootingEntity),
				super.attackEntityFrom(e, t)
			);
		}
		checkTotemDeathProtection(e) {
			if (e.canHarmInCreative()) return !1;
			for (let e of [Dh.MAIN_HAND, Dh.OFF_HAND]) {
				let t = this.getHeldItem(e);
				if (t != null && t.getItem().isTotem())
					return (
						this.world.isServer &&
							(--t.stackSize,
							t.stackSize <= 0 &&
								(e === Dh.OFF_HAND
									? (this.inventory.offHandInventory[0] = null)
									: (this.inventory.mainInventory[this.inventory.currentItem] =
											null)),
							this.setHealth(1),
							this.gIvMHfVXZrsImXysCF(),
							this.addPotionEffect(new Jd(gp.regeneration.getId(), 900, 1)),
							this.addPotionEffect(new Jd(gp.absorption.getId(), 100, 1)),
							this.addPotionEffect(new Jd(gp.fireResistance.getId(), 800, 0)),
							this.world.setEntityState(this, 35)),
						!0
					);
			}
			return !1;
		}
		trackImpactLanding(e, t) {
			this.isElytraFlying() || (!t && Hh(this) != null)
				? ((this.impactRuleFromEnvelope = !this.isElytraFlying()),
					(this.elytraFallGraceTicks = 5),
					t ||
						((this.elytraDescentSpeed = Math.max(0, -e)),
						(this.fallDistance = 0)))
				: this.elytraFallGraceTicks > 0 && this.elytraFallGraceTicks--;
		}
		fall(e, t) {
			if (!this.mode.isSurvival()) return;
			if (Date.now() <= this.maceSmashNoFallUntil) {
				(this.maceSmashNoFallUntil = 0), (this.fallDistance = 0);
				return;
			}
			let n = this.getHealth();
			if (this.elytraFallGraceTicks > 0) {
				let e = this.elytraDescentSpeed,
					n = this.impactRuleFromEnvelope
						? Yle(e)
						: e <= 0.3
							? 0
							: 3 + (e - Jle) * 8;
				super.fall(n, t);
			} else super.fall(e, t);
			(this.recentFallDistance = e),
				(this.recentFallDamage = Math.max(0, n - this.getHealth())),
				(this.recentFallLandAt = Date.now());
		}
		setGamemode(e) {
			let t = new hle(this, e);
			if (this.world) {
				if ((this.world.handleEvent(t), t.cancelled)) return !1;
				this.mode = t.newGameMode;
			} else this.mode = e;
			return (
				e.updatePlayerAbilities(this.abilities), (this.fallDistance = 0), !0
			);
		}
		displayGUIChest(e) {}
		displayVillagerTradeGui(e) {}
		displayGui(e) {}
		openEditSign(e) {}
		openBook(e, t) {}
		openBackpack(e) {}
		displayGUIBackpack(e) {}
		closeScreen() {
			this.openContainer = this.inventoryContainer;
		}
		tAfYQisWrsUy() {
			if (this.world.isServer && this.sneak)
				this.mountEntity(null), (this.sneak = !1);
			else {
				let e = this.yaw,
					t = this.pitch;
				super.tAfYQisWrsUy(),
					this.ridingEntity instanceof ig &&
						((this.pitch = t),
						(this.yaw = e),
						(this.renderYawOffset = this.ridingEntity.renderYawOffset));
			}
		}
		ftJipWYQOWTuwxvfCQuC(e) {}
		IXkwMEOXiZxscOeXd() {
			return this.getHealth() <= 0 || this.isPlayerSleeping();
		}
		doDlwbiPXvDnNCYMF(e, t = !0) {
			return this.dropItem(e, !1, !1);
		}
		dropItem(e, t, n, r = !0) {
			if (e == null || e.stackSize == 0) return null;
			{
				let n = this.pos.y - 0.3 + this.getEyeHeight(),
					i = new kp(this.world, e);
				if (
					(i.setPosition(new E(this.pos.x, n, this.pos.z)),
					(i.world = this.world),
					r ? i.PPLPcGQmyaoNDr(40) : i.PPLPcGQmyaoNDr(0),
					t)
				) {
					let e = Math.random() * 0.5,
						t = Math.random() * Math.PI * 2;
					(i.motion.x = -Math.sin(t) * e),
						(i.motion.z = Math.cos(t) * e),
						(i.motion.y = 0.2);
				} else {
					let e = Math.cos(this.pitch),
						t = 0.3;
					(i.motion.x = -Math.sin(this.yaw) * e * t),
						(i.motion.z = -Math.cos(this.yaw) * e * t),
						(i.motion.y = Math.sin(this.pitch) * t + 0.1);
					let n = Math.random() * Math.PI * 2;
					(t = 0.02 * Math.random()),
						(i.motion.x += Math.cos(n) * t),
						(i.motion.y += (Math.random() - Math.random()) * 0.1),
						(i.motion.z += Math.sin(n) * t);
				}
				return this.rBkaeCfQtSZAyOeLyIAKIZC(i), i;
			}
		}
		rBkaeCfQtSZAyOeLyIAKIZC(e) {
			this.world.spawnEntityInWorld(e);
		}
		canHarvestBlock(e) {
			return this.inventory.bAfSrVlggmNjxlDdVC(e);
		}
		juVTlwCJzIOSYZBCKXOf(e) {
			let t = this.inventory.getStrVsBlock(e);
			if (t > 1) {
				let e = Ep.getEfficiencyModifier(this),
					n = this.inventory.getCurrentItem();
				e > 0 && n != null && (t += e * e + 1);
			}
			if (
				(this.isPotionActive(gp.digSpeed) &&
					(t *=
						1 +
						(this.getActivePotionEffect(gp.digSpeed).getAmplifier() + 1) * 0.2),
				this.isPotionActive(gp.digSlowdown))
			) {
				let e = 1;
				switch (this.getActivePotionEffect(gp.digSlowdown).getAmplifier()) {
					case 0:
						e = 0.3;
						break;
					case 1:
						e = 0.09;
						break;
					case 2:
						e = 0.0027;
						break;
					default:
						e = 81e-5;
				}
				t *= e;
			}
			return (
				this.wYIKQhAGnCKIjOGbRH(R.water) &&
					!Ep.getAquaAffinityModifier(this) &&
					(t /= 5),
				this.onGround || (t /= 5),
				t
			);
		}
		rxGlCcpjjXNGDyULJxEs(e) {
			let t = Ep.getRespiration(this);
			return t > 0 && Math.floor(Math.random() * (t + 1)) > 0
				? e
				: super.rxGlCcpjjXNGDyULJxEs(e);
		}
		addExhaustion(e) {
			this.abilities.invulnerable ||
				(this.world.isServer && this.foodStats.addExhaustion(e));
		}
		getFoodStats() {
			return this.foodStats;
		}
		NyOWxQcDWsdY() {
			return `game.player.hurt`;
		}
		isHungerFree() {
			return !1;
		}
		GbFofo(e) {
			return (
				(e || this.isHungerFree() || this.foodStats.needFood()) &&
				!this.abilities.invulnerable
			);
		}
		UXHBNxtgsz() {
			return this.getHealth() > 0 && this.getHealth() < this.getMaxHealth();
		}
		setItemInUse(e, t, n = this.pendingUseHand) {
			e != this.itemInUse &&
				((this.itemInUse = e),
				(this.itemInUseCount = t),
				(this.itemInUseHand = n),
				(this.itemInUseSlot =
					n === Dh.OFF_HAND ? -1 : this.inventory.currentItem),
				this.world.isServer &&
					(this.SECwxququ(!0), this.setUsingOffHand(n === Dh.OFF_HAND)));
		}
		UNXPxIk() {
			return this.playerLocation
				? this.world.getBlockState(this.playerLocation).getBlock() instanceof Xm
				: !1;
		}
		static async TtigLyYxeCagHMLvvnn(e, t, n) {
			await e.chunkProvider.loadChunk(t.x >> 4, t.z >> 4);
			let r = e.getBlockState(t).getBlock();
			if (r instanceof Xm) return Xm.getSafeExitLocation(e, t, 0);
			if (n) {
				let n = r.isTranslucent(),
					i = e.getBlockState(t.up()).getBlock().isTranslucent();
				return n && i ? t : null;
			} else return null;
		}
		IWIhNsYgUCacE(e, t) {
			e.getItemUseAction() == Bu.DRINK &&
				this.playSound(`random.drink`, 0.5, Math.random() * 0.1 + 0.9),
				e.getItemUseAction() == Bu.EAT &&
					this.playSound(
						`random.eat`,
						0.5 + 0.5 * Math.floor(Math.random() * 2),
						(Math.random() - Math.random()) * 0.2 + 1,
					);
		}
		uASPyDeeEnIBZmXDRRvdsonOSa() {
			this.inventory.setInventorySlotContents(this.inventory.currentItem, null);
		}
		onItemUseFinish() {
			if (this.itemInUse != null) {
				this.IWIhNsYgUCacE(this.itemInUse, 16);
				let e = this.itemInUse.stackSize,
					t = this.itemInUse.onItemUseFinish(this.world, this),
					n =
						this.itemInUseHand === Dh.OFF_HAND
							? this.inventory.offHandInventory
							: this.inventory.mainInventory,
					r =
						this.itemInUseHand === Dh.OFF_HAND
							? 0
							: this.itemInUseSlot >= 0
								? this.itemInUseSlot
								: this.inventory.currentItem;
				(t != this.itemInUse || (t != null && t.stackSize != e)) &&
					((n[r] = t), t.stackSize == 0 && (n[r] = null)),
					this.BAWTAofSVUCufH();
			}
		}
		handleStatusUpdate(e) {
			e == 9
				? this.onItemUseFinish()
				: e == 23 || e == 22 || super.handleStatusUpdate(e);
		}
		EBOQScuEAWIAxXupKCH() {
			return this.getDataWatcher().getWatchableObjectFloat(17);
		}
		WmYikUGQXxgYdDaDqNU(e) {
			e < 0 && (e = 0), this.getDataWatcher().updateObject(17, e);
		}
		getInventory() {
			return this.inventory.DNspTyoCXhAaYk;
		}
		getEquippedChestStack() {
			return this.inventory.armor[1] ?? null;
		}
		getArmorStacks() {
			return this.inventory.armor;
		}
		isHoldingParachute() {
			return (
				cf(this.inventory.getCurrentItem()) ||
				cf(this.inventory.getOffhandItem())
			);
		}
		playSound(e, t, n) {
			this.profile?.vanished
				? this.world.isClient &&
					this.world.playSoundAtPosition(e, t * 0.7, n, this.pos)
				: this.world.playSoundAtPositionClientSidePredicted(
						e,
						t,
						n,
						this.pos,
						this,
					);
		}
		sendMessage(e, t) {}
		isPlayerSleeping() {
			return this.sleeping;
		}
		ctaNvLcnXeRHyEziiax() {
			return this.sleeping && this.sleepTimer >= 100;
		}
		opnoyLYEinceK() {
			return this.sleepTimer;
		}
		BuRaghRljbmiLE() {
			return this.spawnChunk;
		}
		btrWHGfgYiVYw() {
			return this.spawnForced;
		}
		zRuUiDFlPlhCf(e, t) {
			e == null
				? ((this.spawnChunk = null), (this.spawnForced = !1))
				: ((this.spawnChunk = e), (this.spawnForced = t));
		}
		zmBHOGFZptub(e, t, n) {
			if ((this.setSize(0.6, 1.8), this.playerLocation)) {
				let e = this.world.getBlockState(this.playerLocation);
				if (e.getBlock() instanceof Xm) {
					this.world.setBlockState(
						this.playerLocation,
						e.withState(`occupied`, !1),
						4,
					);
					let t = Xm.getSafeExitLocation(this.world, this.playerLocation, 0);
					(t ??= this.playerLocation.up()),
						this.setPosition(t.x + 0.5, t.y + 0.1, t.z + 0.5);
				}
			}
			(this.sleeping = !1),
				this.world.isServer && t && this.world.updateAllPlayersSleepingFlag(),
				(this.sleepTimer = e ? 0 : 100),
				n && this.playerLocation && this.zRuUiDFlPlhCf(this.playerLocation, !1);
		}
		usIEkGbY(e) {
			if (this.world.isServer) {
				if (this.isPlayerSleeping() || !this.isEntityAlive()) return 4;
				if (this.world.isDaytime()) return 2;
				if (
					Math.abs(this.pos.x - e.x) > 3 ||
					Math.abs(this.pos.y - e.y) > 2 ||
					Math.abs(this.pos.z - e.z) > 3
				)
					return 3;
				if (
					this.world.getEntitiesWithinAABB(
						`zombie`,
						new rr(
							new E(e.x - 8, e.y - 5, e.z - 8),
							new E(e.x + 8, e.y + 5, e.z + 8),
						),
					).length > 0
				)
					return 5;
			}
			if (
				(this.isRiding() && this.mountEntity(null),
				this.setSize(0.2, 0.2),
				this.world.isBlockLoaded(e))
			) {
				let t = this.world.getBlockState(e).getProp(`facing`),
					n = 0.5,
					r = 0.5;
				switch (t) {
					case F.SOUTH:
						r = 0.9;
						break;
					case F.NORTH:
						r = 0.1;
						break;
					case F.WEST:
						n = 0.1;
						break;
					case F.EAST:
						n = 0.9;
				}
				this.setPosition(e.x + n, e.y + 0.6875, e.z + r);
			} else this.setPosition(e.x + 0.5, e.y + 0.6875, e.z + 0.5);
			return (
				(this.sleeping = !0),
				(this.sleepTimer = 0),
				(this.playerLocation = e),
				(this.motion.x = this.motion.z = this.motion.y = 0),
				this.world.isServer && this.world.updateAllPlayersSleepingFlag(),
				0
			);
		}
		isSpectator() {
			return this.mode.isSpectator();
		}
		isWmaJEaTApWSSZVg() {
			return !1;
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e);
			let t = Object.keys(this.homes);
			t.length > 0 &&
				(e.Homes = M.list(
					M.comp(
						t.map((e) => ({
							Name: M.string(e),
							X: M.int(this.homes[e].x),
							Y: M.int(this.homes[e].y),
							Z: M.int(this.homes[e].z),
							Dim: M.int(this.homeDimensions[e] ?? 0),
						})),
					),
				));
			let n = Object.keys(this.guideProgress.counters);
			n.length > 0 &&
				(e.GuideProgress = M.list(
					M.comp(
						n.map((e) => ({
							Id: M.string(e),
							Count: M.int(this.guideProgress.counters[e]),
						})),
					),
				)),
				this.guideProgress.claimed.length > 0 &&
					(e.GuideClaimed = M.list(
						M.comp(
							this.guideProgress.claimed.map((e) => ({ Quest: M.string(e) })),
						),
					)),
				this.spawnChunk != null &&
					((e.SpawnX = M.int(this.spawnChunk.x)),
					(e.SpawnY = M.int(this.spawnChunk.y)),
					(e.SpawnZ = M.int(this.spawnChunk.z)),
					(e.SpawnForced = M.int(+!!this.spawnForced))),
				this.foodStats.writeNBT(e),
				(e.EnderItems = this.inventoryEnderChest.saveInventoryToNBT()),
				(e.XpP = M.float(this.experience)),
				(e.XpLevel = M.int(this.experienceLevel)),
				(e.XpTotal = M.int(this.experienceTotal)),
				(e.XpSeed = M.int(this.xpSeed)),
				(e.Inventory = M.list(M.comp(this.inventory.writeToNBT([])))),
				(e.SelectedItemSlot = M.int(this.inventory.currentItem)),
				(e.Sleeping = M.int(+!!this.sleeping)),
				(e.SleepTimer = M.int(this.sleepTimer)),
				this.abilities.oiEoEBAmQfbgsULscANnyt(e);
		}
		readEntityFromNBT(t) {
			super.readEntityFromNBT(t),
				this.inventory.readFromNBT(t.Inventory),
				(this.inventory.currentItem = t.SelectedItemSlot),
				(this.sleeping = t.Sleeping),
				(this.sleepTimer = t.SleepTimer),
				this.inventoryEnderChest.loadInventoryFromNBT(t.EnderItems),
				(this.experience = t.XpP ?? 0),
				(this.experienceLevel = t.XpLevel ?? 0),
				(this.experienceTotal = t.XpTotal ?? 0),
				(this.xpSeed = t.XpSeed ?? 0),
				this.sleeping &&
					((this.playerLocation = new I(this.pos.x, this.pos.y, this.pos.z)),
					this.zmBHOGFZptub(!0, !0, !1)),
				t.SpawnX &&
					t.SpawnY &&
					t.SpawnZ &&
					((this.spawnChunk = new I(t.SpawnX, t.SpawnY, t.SpawnZ)),
					(this.spawnForced = t.SpawnForced)),
				this.foodStats.readNBT(t),
				this.abilities.FLsqtqGEynpMIbMYNgPgnkC(t),
				(this.homes = {}),
				(this.homeDimensions = {});
			let n = t.Homes;
			if (Array.isArray(n))
				for (let e of n)
					e &&
						typeof e.Name == `string` &&
						((this.homes[e.Name] = new I(e.X, e.Y, e.Z)),
						(this.homeDimensions[e.Name] =
							typeof e.Dim == `number` ? e.Dim : 0));
			this.homes[e.DEFAULT_HOME_NAME] == null &&
				t.HomeX != null &&
				t.HomeY != null &&
				t.HomeZ != null &&
				(this.homes[e.DEFAULT_HOME_NAME] = new I(t.HomeX, t.HomeY, t.HomeZ)),
				(this.guideProgress = { counters: {}, claimed: [] });
			let r = t.GuideProgress;
			if (Array.isArray(r))
				for (let e of r)
					e &&
						typeof e.Id == `string` &&
						typeof e.Count == `number` &&
						(this.guideProgress.counters[e.Id] = e.Count);
			let i = t.GuideClaimed;
			if (Array.isArray(i))
				for (let e of i)
					e &&
						typeof e.Quest == `string` &&
						this.guideProgress.claimed.push(e.Quest);
		}
		elmDePoONVgMrBMTkKwGuY() {
			return this.inventory.getCurrentItem();
		}
		interactFirst(e) {
			let t = new pm(e, this, this.pos, null);
			return this.world.handleEvent(t), !1;
		}
		jMaGLVyvYafz(e) {
			if (this.isSpectator()) return !1;
			{
				let t = this.elmDePoONVgMrBMTkKwGuY(),
					n = t == null ? null : t.clone();
				return e.interactFirst(this)
					? (t != null &&
							t == this.elmDePoONVgMrBMTkKwGuY() &&
							(t.stackSize <= 0 && !this.abilities.creative
								? this.uASPyDeeEnIBZmXDRRvdsonOSa()
								: t.stackSize < (n?.stackSize ?? 0) &&
									this.abilities.creative &&
									(t.stackSize = n?.stackSize ?? 0)),
						!0)
					: t != null &&
							e instanceof vp &&
							(this.abilities.creative && (t = n),
							t?.interactWithEntity(this, e))
						? (t.stackSize <= 0 &&
								!this.abilities.creative &&
								this.uASPyDeeEnIBZmXDRRvdsonOSa(),
							!0)
						: !1;
			}
		}
		getHeldItem(e = Dh.MAIN_HAND) {
			return e === Dh.OFF_HAND
				? this.inventory.getOffhandItem()
				: this.inventory.getCurrentItem();
		}
		getOffhandItem() {
			return this.inventory.getOffhandItem();
		}
		getUseHand() {
			return this.itemInUse == null ? this.pendingUseHand : this.itemInUseHand;
		}
		getFishingRodHand() {
			return this.getHeldItem(Dh.MAIN_HAND)?.item?.isFishingRod()
				? Dh.MAIN_HAND
				: this.getHeldItem(Dh.OFF_HAND)?.item?.isFishingRod()
					? Dh.OFF_HAND
					: null;
		}
		swapHandItems() {
			this.inventory.swapOffhand();
		}
		getDisplayName() {
			return this.profile.username;
		}
		get bareName() {
			return this.actualName || this.name;
		}
		get namePrefix() {
			return this.actualName
				? this.name.slice(0, this.name.length - this.actualName.length)
				: ``;
		}
		onTeamChanged() {
			this.team
				? ((this.teamColorApplied ||=
						((this.savedColor = this.profile.cosmetics.color), !0)),
					(this.profile.cosmetics.color = this.team.color),
					this.team.prefix
						? ((this.actualName ||= this.name),
							(this.name = this.team.prefix + ` ` + this.actualName),
							(this.teamPrefixApplied = !0))
						: (this.teamPrefixApplied &&=
								((this.name = this.actualName || this.name), !1)))
				: this.teamColorApplied &&
					((this.profile.cosmetics.color = this.savedColor),
					(this.savedColor = void 0),
					(this.teamColorApplied = !1),
					(this.teamPrefixApplied &&=
						((this.name = this.actualName || this.name), !1)));
		}
		TeBqtQbZjCAuKSkpW() {
			return 10;
		}
		xEJmztWFcCtEJRkqiM() {
			return this.mode.isCreative() || this.mode.isSpectator() ? 0 : 80;
		}
	},
	mg = {
		"death.fell.accident.ladder": `%1$s fell off a ladder`,
		"death.fell.accident.vines": `%1$s fell off some vines`,
		"death.fell.accident.weeping_vines": `%1$s fell off some weeping vines`,
		"death.fell.accident.twisting_vines": `%1$s fell off some twisting vines`,
		"death.fell.accident.scaffolding": `%1$s fell off scaffolding`,
		"death.fell.accident.other_climbable": `%1$s fell while climbing`,
		"death.fell.accident.generic": `%1$s fell from a high place`,
		"death.fell.killer": `%1$s was doomed to fall`,
		"death.fell.assist": `%1$s was doomed to fall by %2$s`,
		"death.fell.assist.item": `%1$s was doomed to fall by %2$s using %3$s`,
		"death.fell.finish": `%1$s fell too far and was finished by %2$s`,
		"death.fell.finish.item": `%1$s fell too far and was finished by %2$s using %3$s`,
		"death.attack.lightningBolt": `%1$s was struck by lightning`,
		"death.attack.lightningBolt.player": `%1$s was struck by lightning whilst fighting %2$s`,
		"death.attack.inFire": `%1$s went up in flames`,
		"death.attack.inFire.player": `%1$s walked into fire whilst fighting %2$s`,
		"death.attack.onFire": `%1$s burned to death`,
		"death.attack.onFire.player": `%1$s was burnt to a crisp whilst fighting %2$s`,
		"death.attack.lava": `%1$s tried to swim in lava`,
		"death.attack.lava.player": `%1$s tried to swim in lava to escape %2$s`,
		"death.attack.hotFloor": `%1$s discovered the floor was lava`,
		"death.attack.hotFloor.player": `%1$s walked into danger zone due to %2$s`,
		"death.attack.inWall": `%1$s suffocated in a wall`,
		"death.attack.inWall.player": `%1$s suffocated in a wall whilst fighting %2$s`,
		"death.attack.cramming": `%1$s was squished too much`,
		"death.attack.cramming.player": `%1$s was squashed by %2$s`,
		"death.attack.drown": `%1$s drowned`,
		"death.attack.drown.player": `%1$s drowned whilst trying to escape %2$s`,
		"death.attack.starve": `%1$s starved to death`,
		"death.attack.starve.player": `%1$s starved to death whilst fighting %2$s`,
		"death.attack.cactus": `%1$s was pricked to death`,
		"death.attack.cactus.player": `%1$s walked into a cactus whilst trying to escape %2$s`,
		"death.attack.generic": `%1$s died`,
		"death.attack.generic.player": `%1$s died because of %2$s`,
		"death.attack.explosion": `%1$s blew up`,
		"death.attack.explosion.player": `%1$s was blown up by %2$s`,
		"death.attack.explosion.player.item": `%1$s was blown up by %2$s using %3$s`,
		"death.attack.magic": `%1$s was killed by magic`,
		"death.attack.magic.player": `%1$s was killed by magic whilst trying to escape %2$s`,
		"death.attack.even_more_magic": `%1$s was killed by even more magic`,
		"death.attack.message_too_long": `Actually, message was too long to deliver fully. Sorry! Here's stripped version: %s`,
		"death.attack.wither": `%1$s withered away`,
		"death.attack.wither.player": `%1$s withered away whilst fighting %2$s`,
		"death.attack.witherSkull": `%1$s was shot by a skull from %2$s`,
		"death.attack.anvil": `%1$s was squashed by a falling anvil`,
		"death.attack.anvil.player": `%1$s was squashed by a falling anvil whilst fighting %2$s`,
		"death.attack.fallingBlock": `%1$s was squashed by a falling block`,
		"death.attack.fallingBlock.player": `%1$s was squashed by a falling block whilst fighting %2$s`,
		"death.attack.mob": `%1$s was slain by %2$s`,
		"death.attack.mob.item": `%1$s was slain by %2$s using %3$s`,
		"death.attack.player": `%1$s was slain by %2$s`,
		"death.attack.player.item": `%1$s was slain by %2$s using %3$s`,
		"death.attack.arrow": `%1$s was shot by %2$s`,
		"death.attack.arrow.item": `%1$s was shot by %2$s using %3$s`,
		"death.attack.fireball": `%1$s was fireballed by %2$s`,
		"death.attack.fireball.item": `%1$s was fireballed by %2$s using %3$s`,
		"death.attack.thrown": `%1$s was pummeled by %2$s`,
		"death.attack.thrown.item": `%1$s was pummeled by %2$s using %3$s`,
		"death.attack.indirectMagic": `%1$s was killed by %2$s using magic`,
		"death.attack.indirectMagic.item": `%1$s was killed by %2$s using %3$s`,
		"death.attack.thorns": `%1$s was killed trying to hurt %2$s`,
		"death.attack.thorns.item": `%1$s was killed by %3$s trying to hurt %2$s`,
		"death.attack.trident": `%1$s was impaled by %2$s`,
		"death.attack.trident.item": `%1$s was impaled by %2$s with %3$s`,
		"death.attack.fall": `%1$s hit the ground too hard`,
		"death.attack.fall.player": `%1$s hit the ground too hard whilst trying to escape %2$s`,
		"death.attack.outOfWorld": `%1$s fell out of the world`,
		"death.attack.outOfWorld.player": `%1$s didn't want to live in the same world as %2$s`,
		"death.attack.dragonBreath": `%1$s was roasted in dragon breath`,
		"death.attack.dragonBreath.player": `%1$s was roasted in dragon breath by %2$s`,
		"death.attack.flyIntoWall": `%1$s experienced kinetic energy`,
		"death.attack.flyIntoWall.player": `%1$s experienced kinetic energy whilst trying to escape %2$s`,
		"death.attack.fireworks": `%1$s went off with a bang`,
		"death.attack.fireworks.player": `%1$s went off with a bang whilst fighting %2$s`,
		"death.attack.fireworks.item": `%1$s went off with a bang due to a firework fired from %3$s by %2$s`,
		"death.attack.badRespawnPoint.message": `%1$s was killed by %2$s`,
		"death.attack.badRespawnPoint.link": `Intentional Game Design`,
		"death.attack.sweetBerryBush": `%1$s was poked to death by a sweet berry bush`,
		"death.attack.sweetBerryBush.player": `%1$s was poked to death by a sweet berry bush whilst trying to escape %2$s`,
		"death.attack.sting": `%1$s was stung to death`,
		"death.attack.sting.player": `%1$s was stung to death by %2$s`,
	},
	hg = class e {
		static {
			this.IN_FIRE = new e(`inFire`).setFireDamage();
		}
		static {
			this.LIGHTNING_BOLT = new e(`lightningBolt`);
		}
		static {
			this.ON_FIRE = new e(`onFire`).setDamageBypassesArmor().setFireDamage();
		}
		static {
			this.LAVA = new e(`lava`).setFireDamage();
		}
		static {
			this.IN_WALL = new e(`inWall`).setDamageBypassesArmor();
		}
		static {
			this.DROWN = new e(`drown`).setDamageBypassesArmor();
		}
		static {
			this.STARVE = new e(`starve`)
				.setDamageBypassesArmor()
				.setDamageIsAbsolute();
		}
		static {
			this.CACTUS = new e(`cactus`);
		}
		static {
			this.HOT_FLOOR = new e(`hotFloor`).setFireDamage();
		}
		static {
			this.FALL = new e(`fall`).setDamageBypassesArmor();
		}
		static {
			this.FLY_INTO_WALL = new e(`flyIntoWall`).setDamageBypassesArmor();
		}
		static {
			this.OUT_OF_WORLD = new e(`outOfWorld`)
				.setDamageBypassesArmor()
				.setDamageAllowedInCreativeMode();
		}
		static {
			this.GENERIC = new e(`generic`).setDamageBypassesArmor();
		}
		static {
			this.MAGIC = new e(`magic`).setDamageBypassesArmor().setMagicDamage();
		}
		static {
			this.WITHER = new e(`wither`).setDamageBypassesArmor();
		}
		static {
			this.FALLING_BLOCK = new e(`fallingBlock`);
		}
		static {
			this.BLOCK_EXPLOSION = new e(`blockExplosion`);
		}
		static {
			this.ENTITY_EXPLOSION = new e(`entityExplosion`);
		}
		static {
			this.POISON = new e(`poison`);
		}
		static {
			this.THORNS = new e(`thorns`);
		}
		static causeMobDamage(t) {
			return new e(`mob`, t);
		}
		static causePlayerDamage(t) {
			return new e(`player`, t);
		}
		static causeArrowDamage(t, n) {
			return new e(`arrow`, t, n).setProjectile();
		}
		static causeFireballDamage(t, n) {
			return n == null
				? new e(`onFire`, t, t).setFireDamage().setProjectile()
				: new e(`fireball`, t, n).setFireDamage().setProjectile();
		}
		static causeThrownDamage(t, n) {
			return new e(`thrown`, t, n).setProjectile();
		}
		static causeIndirectMagicDamage(t, n) {
			return new e(`indirectMagic`, t, n)
				.setDamageBypassesArmor()
				.setMagicDamage();
		}
		static causeThornsDamage(t) {
			return new e(`thorns`, t).setIsThornsDamage();
		}
		static setExplosionSource(t) {
			let n =
				t != null && t.getExplosivePlacedBy() != null
					? new e(`explosion.player`, t.getExplosivePlacedBy())
							.setDifficultyScaled()
							.setExplosion()
					: new e(`explosion`).setDifficultyScaled().setExplosion();
			return t != null && n.setDamageLocation(t.getPosition()), n;
		}
		isProjectile() {
			return this.projectile;
		}
		setProjectile() {
			return (this.projectile = !0), this;
		}
		isNoKnockback() {
			return this.noKnockback;
		}
		setNoKnockback() {
			return (this.noKnockback = !0), this;
		}
		isExplosion() {
			return this.explosion;
		}
		setExplosion() {
			return (this.explosion = !0), this;
		}
		isUnblockable() {
			return this.unblockable;
		}
		getHungerDamage() {
			return this.hungerDamage;
		}
		canHarmInCreative() {
			return this.isDamageAllowedInCreativeMode;
		}
		isDamageAbsolute() {
			return this.damageIsAbsolute;
		}
		constructor(e, t, n) {
			(this.hungerDamage = 0.3),
				(this.isThornsDamage = !1),
				(this.noKnockback = !1),
				(this.damageLocation = null),
				(this.damageType = e),
				(this.damageSourceEntity = t),
				(this.indirectEntity = n);
		}
		setDamageLocation(e) {
			return (this.damageLocation = e), this;
		}
		getDamageLocation() {
			return this.damageLocation;
		}
		getDirectionalOrigin(e) {
			if (this.damageLocation != null) return this.damageLocation;
			let t = this.getEntity();
			return t == null || t === e
				? null
				: { x: t.pos.x, y: t.pos.y + t.getEyeHeight(), z: t.pos.z };
		}
		getSourceOfDamage() {
			return this.getEntity();
		}
		getEntity() {
			return this.indirectEntity || this.damageSourceEntity || null;
		}
		getImmediateEntity() {
			return this.damageSourceEntity || null;
		}
		setDamageBypassesArmor() {
			return (this.unblockable = !0), (this.hungerDamage = 0), this;
		}
		setDamageAllowedInCreativeMode() {
			return (this.isDamageAllowedInCreativeMode = !0), this;
		}
		setDamageIsAbsolute() {
			return (this.damageIsAbsolute = !0), (this.hungerDamage = 0), this;
		}
		setFireDamage() {
			return (this.fireDamage = !0), this;
		}
		getDeathMessage(e) {
			let t = e.lastDamager(),
				n = `death.attack.` + this.damageType,
				r = n + `.player`,
				i = n + `.item`,
				a = t == null ? null : t.getHeldItem(),
				o = ``,
				s = [];
			t != null && a != null && a.hasDisplayName() && mg[i] != null
				? ((o = mg[i]),
					(s = [e.getDisplayName(), t.getDisplayName(), a.getChatComponent()]))
				: t != null && mg[r] != null
					? ((o = mg[r]), (s = [e.getDisplayName(), t.getDisplayName()]))
					: ((o = mg[n]), (s = [e.getDisplayName(), t?.getDisplayName()]));
			for (let e = 0; e < s.length; e++) o = o.replace(`%${e + 1}$s`, s[e]);
			return o;
		}
		isFireDamage() {
			return this.fireDamage;
		}
		getDamageType() {
			return this.damageType;
		}
		setDifficultyScaled() {
			return (this.difficultyScaled = !0), this;
		}
		isDifficultyScaled() {
			return this.difficultyScaled;
		}
		isMagicDamage() {
			return this.magicDamage;
		}
		setMagicDamage() {
			return (this.magicDamage = !0), this;
		}
		isCreativePlayer() {
			let e = this.getEntity();
			return e instanceof pg && e.abilities.creative;
		}
		getIsThornsDamage() {
			return this.isThornsDamage;
		}
		equals(e) {
			return e.damageType === this.damageType;
		}
		setIsThornsDamage() {
			return (this.isThornsDamage = !0), this;
		}
	},
	gg = class e extends tf {
		constructor(e, t, n, r) {
			super(e),
				(this.projectile = e),
				(this.hitEntity = t),
				(this.hitBlock = n),
				(this.hitFace = r),
				(this.cancelled = !1);
		}
		static createHitEntity(t, n) {
			return new e(t, n, null, null);
		}
		static createHitBlock(t, n, r) {
			return new e(t, null, n, r);
		}
		static fireFromRayTrace(t, n, r) {
			let i;
			if (r.typeOfHit === Wf.ENTITY) i = e.createHitEntity(t, r.entity);
			else if (r.typeOfHit === Wf.BLOCK)
				i = e.createHitBlock(t, n.getLiveBlock(r.block), r.side);
			else throw Error(`Invalid movingobjectposition`);
			return n.handleEvent(i), !i.cancelled;
		}
	},
	_g = new I(0, 0, 0),
	vg = class extends lp {
		constructor(...e) {
			super(...e),
				(this.xTile = -1),
				(this.yTile = -1),
				(this.zTile = -1),
				(this.ticksInGround = 0),
				(this.ticksInAir = 0);
		}
		vbxkEetUCeCNUqY() {
			return 0.99;
		}
		kkbkBZjEtJcafNGz() {
			return 0.8;
		}
		ieJQtPWKEnuwmUZJXv() {
			return 0.03;
		}
		zdZhIyhsDMHEtxOuapKQayEIWpQuOxH() {
			return !1;
		}
		cXYvObVluoFHuuTelHRSnJij() {
			return !0;
		}
		updatesInUnloadedAreas() {
			return !0;
		}
		ABIDCMCjrmiaFDVgz() {
			for (let e = 0; e < 4; ++e) {
				let e = 0.25;
				this.world.spawnParticle(
					L.WATER_BUBBLE,
					this.pos.x - this.motion.x * e,
					this.pos.y - this.motion.y * e,
					this.pos.z - this.motion.z * e,
					this.motion.x,
					this.motion.y,
					this.motion.z,
				);
			}
		}
		zglHwyKvacs() {
			let e = new E(this.pos.x, this.pos.y, this.pos.z),
				t = new E(
					this.pos.x + this.motion.x,
					this.pos.y + this.motion.y,
					this.pos.z + this.motion.z,
				);
			return this.traceSegment(e, t);
		}
		canHitEntity(e) {
			return !0;
		}
		traceSegment(e, t) {
			let n = new E(e.x, e.y, e.z),
				r = new E(t.x, t.y, t.z),
				i = this.blockHitIfStartInsideSolid(n, r);
			if (i != null) return i;
			let a = Kf(
				n,
				r,
				!1,
				this.zdZhIyhsDMHEtxOuapKQayEIWpQuOxH(),
				!1,
				this.world,
			);
			if (
				(a != null && (r = new E(a.hitVec.x, a.hitVec.y, a.hitVec.z)),
				!this.cXYvObVluoFHuuTelHRSnJij() || this.world.isServer)
			) {
				let e = null,
					t = this.world.getEntitiesInAABBexcluding(
						this,
						rp(
							this.getEntityBoundingBox(),
							this.motion.x,
							this.motion.y,
							this.motion.z,
						).expandByScalar(1),
					),
					i = 0;
				for (let a = 0; a < t.length; ++a) {
					let o = t[a];
					if (
						!o.noPhysics &&
						o.canBeCollidedWith() &&
						this.canHitEntity(o) &&
						(!this.skbDYVmEp(o) || this.ticksInAir >= 5)
					) {
						let t = o.getEntityBoundingBox().clone().expandByScalar(0.3),
							a = t.containsPoint(n) ? { hitVec: n } : tp(t, n, r);
						if (a != null) {
							let t = n.distanceToSquared(a.hitVec);
							(t < i || i == 0) && ((e = o), (i = t));
						}
					}
				}
				e != null && (a = new Gf(Wf.ENTITY, e.pos, null, null, e));
			}
			return a;
		}
		blockHitIfStartInsideSolid(e, t) {
			_g.set(Math.floor(e.x), Math.floor(e.y), Math.floor(e.z));
			let n = this.world.getBlockState(_g),
				r = n.getBlock();
			if (!r.material.isSolid()) return null;
			let i = r.getCollisionBoundingBox(this.world, _g, n);
			if (i == null) return null;
			let a = 0.001;
			if (
				!(
					e.x > i.min.x + a &&
					e.x < i.max.x - a &&
					e.y > i.min.y + a &&
					e.y < i.max.y - a &&
					e.z > i.min.z + a &&
					e.z < i.max.z - a
				)
			)
				return null;
			let o = t.x - e.x,
				s = t.y - e.y,
				c = t.z - e.z,
				l = F.NORTH,
				u = 1 / 0;
			for (let e of F.VALUES) {
				let t = e.directionVec,
					n = t.x * o + t.y * s + t.z * c;
				n < u && ((u = n), (l = e));
			}
			return new Gf(Wf.BLOCK, e.clone(), _g.clone(), l, null);
		}
		bomIXTgwBiHKFQZW() {
			!isFinite(this.motion.x) ||
			!isFinite(this.motion.y) ||
			!isFinite(this.motion.z)
				? this.motion.set(0, 0, 0)
				: (Math.abs(this.motion.x) > 64 ||
						Math.abs(this.motion.y) > 64 ||
						Math.abs(this.motion.z) > 64) &&
					((this.motion.x = Math.max(-64, Math.min(64, this.motion.x))),
					(this.motion.y = Math.max(-64, Math.min(64, this.motion.y))),
					(this.motion.z = Math.max(-64, Math.min(64, this.motion.z)))),
				(this.pos.x += this.motion.x),
				(this.pos.y += this.motion.y),
				(this.pos.z += this.motion.z);
			let e = Math.sqrt(
				this.motion.x * this.motion.x + this.motion.z * this.motion.z,
			);
			(this.yaw = Math.atan2(this.motion.x, this.motion.z)),
				(this.pitch = Math.atan2(this.motion.y, e));
			let t = this.vbxkEetUCeCNUqY(),
				n = this.ieJQtPWKEnuwmUZJXv();
			this.inWater && (this.ABIDCMCjrmiaFDVgz(), (t = this.kkbkBZjEtJcafNGz())),
				(this.motion.x *= t),
				(this.motion.y *= t),
				(this.motion.z *= t),
				(this.motion.y -= n),
				this.setPosition(this.pos);
		}
	},
	iue = 200,
	yg = class extends vg {
		constructor(e, t, n, r, i) {
			if (
				(super(e),
				(this.type = `arrow`),
				(this.identifier = B.ARROW),
				(this.lastVel = new E()),
				(this.prevVel = new E()),
				(this.vel = new E()),
				(this.acc = new E(0, -9.81, 0)),
				(this.damage = 2),
				(this.knockbackStrength = 0),
				(this.arrowShake = 0),
				(this.lastArrowShake = 0),
				(this.potionEffects = []),
				(this.spectral = !1),
				(this.arrowColor = -1),
				this.setSize(0.5, 0.5),
				!t)
			) {
				this.shootingEntity = this;
				return;
			}
			if (
				((this.shootingEntity = t),
				t instanceof pg && (this.canBePickedUp = 1),
				typeof n == `number`)
			) {
				let e = n;
				this.setLocationAndAngles(
					t.pos.x,
					t.pos.y + t.getEyeHeight(),
					t.pos.z,
					t.yaw,
					t.pitch,
				);
				let r = t instanceof pg && t.getUseHand() === Dh.OFF_HAND ? -1 : 1;
				(this.pos.x += Math.cos(this.yaw) * 0.16 * r),
					(this.pos.y -= 0.1),
					(this.pos.z -= Math.sin(this.yaw) * 0.16 * r),
					this.setPosition(this.pos);
				let i = this.yaw;
				(this.motion.x = -Math.sin(i) * Math.cos(this.pitch)),
					(this.motion.z = -Math.cos(i) * Math.cos(this.pitch)),
					(this.motion.y = Math.sin(this.pitch)),
					this.nNLalXkNPjNUfOgmicQ(
						this.motion.x,
						this.motion.y,
						this.motion.z,
						e * 1.5,
						1,
					);
			} else {
				let e = n,
					a = r;
				this.pos.y = t.pos.y + t.getEyeHeight() - 0.1;
				let o = e.pos.x - t.pos.x,
					s = e.getEntityBoundingBox().min.y + e.height / 3 - this.pos.y,
					c = e.pos.z - t.pos.z,
					l = Math.sqrt(o * o + c * c);
				if (l >= 1e-7) {
					let e = Math.atan2(c, o) - Math.PI / 4,
						n = -Math.atan2(s, l),
						r = o / l,
						u = c / l;
					this.setLocationAndAngles(t.pos.x + r, this.pos.y, t.pos.z + u, e, n);
					let d = l * 0.2;
					this.nNLalXkNPjNUfOgmicQ(o, s + d, c, a, i);
				}
			}
		}
		TXINiBytd(e) {
			this.damage = e;
		}
		nFFRhxzwj() {
			return this.damage;
		}
		RWVWmAbacvYyDGcLmcQS(e) {
			this.knockbackStrength = e;
		}
		entityInit() {
			this.dataWatcher.addObject(16, 0);
		}
		nNLalXkNPjNUfOgmicQ(e, t, n, r, i) {
			let a = Math.sqrt(e * e + t * t + n * n);
			(e /= a),
				(t /= a),
				(n /= a),
				(e += qt() * (Math.random() > 0.5 ? -1 : 1) * 0.0075 * i),
				(t += qt() * (Math.random() > 0.5 ? -1 : 1) * 0.0075 * i),
				(n += qt() * (Math.random() > 0.5 ? -1 : 1) * 0.0075 * i),
				(e *= r),
				(t *= r),
				(n *= r),
				(this.motion.x = e),
				(this.motion.y = t),
				(this.motion.z = n);
			let o = Math.sqrt(e * e + n * n);
			(this.yaw = Math.atan2(e, n)),
				(this.pitch = Math.atan2(t, o)),
				(this.ticksInGround = 0);
		}
		setPositionAndRotation2(e, t, n, r, i, a) {
			this.setPosition(e, t, n), this.RQGWHyCSfxW(r, i);
		}
		skbDYVmEp(e) {
			return e.id === this.shootingEntity.id;
		}
		ieJQtPWKEnuwmUZJXv() {
			return 0.05;
		}
		kkbkBZjEtJcafNGz() {
			return 0.6;
		}
		zdZhIyhsDMHEtxOuapKQayEIWpQuOxH() {
			return !0;
		}
		cXYvObVluoFHuuTelHRSnJij() {
			return !1;
		}
		ABIDCMCjrmiaFDVgz() {}
		update() {
			if (this.dead) return;
			super.update();
			let e = new I(this.xTile, this.yTile, this.zTile),
				t = this.world.getBlockState(e),
				n = t.getBlock();
			if (!n.isAir()) {
				n.setBlockBoundsBasedOnState(this.world, e);
				let r = n.getCollisionBoundingBox(this.world, e, t);
				r != null &&
					r.containsPoint(new E(this.pos.x, this.pos.y, this.pos.z)) &&
					(this.inGround = !0);
			}
			if ((this.arrowShake > 0 && --this.arrowShake, this.inGround))
				n.equals(this.inTile)
					? (++this.ticksInGround, this.ticksInGround >= 1200 && this.setDead())
					: ((this.inGround = !1),
						(this.motion.x *= Math.random() * 0.2),
						(this.motion.y *= Math.random() * 0.2),
						(this.motion.z *= Math.random() * 0.2),
						(this.ticksInGround = 0),
						(this.ticksInAir = 0));
			else {
				++this.ticksInAir;
				let e = this.zglHwyKvacs();
				if (
					(e != null &&
						e.entity != null &&
						e.entity instanceof pg &&
						e.entity.abilities.invulnerable &&
						(e = null),
					e != null)
				) {
					let t;
					if (
						((t =
							e.entity == null
								? gg.createHitBlock(
										this,
										this.world.getLiveBlock(e.block),
										e.side,
									)
								: gg.createHitEntity(this, e.entity)),
						this.world.handleEvent(t),
						t.cancelled)
					)
						this.setDead();
					else if (e.entity != null) {
						let t = this.motion.length(),
							n = Math.ceil(t * this.damage);
						this.VniKmiMlYoonk() &&
							(n += Math.floor(Math.random() * (n / 2 + 2)));
						let r = hg.causeArrowDamage(this, this.shootingEntity || this),
							i = !1;
						if (this.world.isServer) {
							let t = new rf(this, e.entity, r, n);
							this.world.handleEvent(t), (i = t.cancelled), (n = t.damage);
						}
						if (!i)
							if (
								(this.isBurning() && e.entity.setFire(5),
								e.entity.attackEntityFrom(r, n))
							) {
								if (e.entity instanceof vp) {
									if (this.knockbackStrength > 0) {
										let t = Math.sqrt(
											this.motion.x * this.motion.x +
												this.motion.z * this.motion.z,
										);
										t > 0 &&
											e.entity.addVelocity(
												(this.motion.x * this.knockbackStrength * 0.6) / t,
												0.1,
												(this.motion.z * this.knockbackStrength * 0.6) / t,
											);
									}
									this.shootingEntity instanceof vp &&
										(Ep.applyThornEnchantments(e.entity, this.shootingEntity),
										Ep.applyArthropodEnchantments(
											this.shootingEntity,
											e.entity,
										)),
										this.world.isServer && this.applyArrowEffects(e.entity),
										this.shootingEntity instanceof pg &&
											this.world.playSoundToPlayer(
												this.shootingEntity,
												`random.orb`,
												0.6,
												0.5,
											);
								}
								this.world.playSoundAtEntity(
									e.entity,
									`random.bowhit`,
									1,
									1.2 / (Math.random() * 0.2 + 0.9),
								),
									this.setDead();
							} else
								this.world.isServer &&
									((this.motion.x *= -0.1),
									(this.motion.y *= -0.1),
									(this.motion.z *= -0.1),
									(this.yaw += 180),
									(this.ticksInAir = 0));
					} else {
						let t = e.block;
						(this.xTile = t.x), (this.yTile = t.y), (this.zTile = t.z);
						let n = this.world.getBlockState(t);
						(this.inTile = n.getBlock()),
							(this.motion.x = e.hitVec.x - this.pos.x),
							(this.motion.y = e.hitVec.y - this.pos.y),
							(this.motion.z = e.hitVec.z - this.pos.z);
						let r = Math.sqrt(
							this.motion.x * this.motion.x +
								this.motion.y * this.motion.y +
								this.motion.z * this.motion.z,
						);
						r > 0 &&
							((this.pos.x -= (this.motion.x / r) * 0.05),
							(this.pos.y -= (this.motion.y / r) * 0.05),
							(this.pos.z -= (this.motion.z / r) * 0.05)),
							this.world.playSoundAtPosition(
								`random.bowhit`,
								1,
								1.2 / (Math.random() * 0.2 + 0.9),
								this.pos,
							),
							(this.inGround = !0),
							(this.arrowShake = 7),
							this.kYDzvNVavcBBh(!1),
							this.inTile.isAir() ||
								(this.inTile.onEntityCollidedWithBlock(this.world, t, this),
								this.inTile.onProjectileHit(this.world, t, e.hitVec, this));
					}
				}
				if (this.VniKmiMlYoonk() && this.world.isServer)
					for (let e = 0; e < 4; ++e)
						this.world.spawnParticle(
							L.CRIT,
							this.pos.x + (this.motion.x * e) / 4,
							this.pos.y + (this.motion.y * e) / 4,
							this.pos.z + (this.motion.z * e) / 4,
							-this.motion.x,
							-this.motion.y + 0.2,
							-this.motion.z,
							null,
						);
				this.arrowColor >= 0 && this.world.isClient && this.spawnColorTrail(),
					this.bomIXTgwBiHKFQZW(),
					this.JuimXILGpPgwtwstA();
			}
		}
		onCollideWithPlayer(e) {
			if (this.world.isServer && this.inGround && this.arrowShake <= 0) {
				let t =
						this.canBePickedUp == 1 ||
						(this.canBePickedUp == 2 && e.abilities.creative),
					n = new Woe(e);
				if ((this.world.handleEvent(n), n.cancelled)) return;
				this.canBePickedUp == 1 &&
					!e.inventory.addItemStackToInventory(new U(W.arrow, 1)) &&
					(t = !1),
					t &&
						(this.playSound(
							`random.pop`,
							0.2,
							((Math.random() - Math.random()) * 0.7 + 1) * 2,
						),
						e.LBXOjBgYwCru(this, 1),
						this.setDead());
			}
		}
		applyArrowEffects(e) {
			if (e instanceof vp) {
				for (let t of this.potionEffects) {
					let n = qd.potionTypes[t.getPotionID()];
					if (n != null)
						if (n.isInstant())
							n.affectEntity(
								this,
								this.shootingEntity || this,
								e,
								t.getAmplifier(),
								1,
							);
						else {
							let n = Math.max(Math.floor(t.getDuration() / 8), 1);
							e.addPotionEffect(new Jd(t.getPotionID(), n, t.getAmplifier()));
						}
				}
				this.spectral && e.addPotionEffect(new Jd(gp.glowing.id, iue, 0));
			}
		}
		spawnColorTrail() {
			let e = (this.arrowColor >> 16) & 255,
				t = (this.arrowColor >> 8) & 255,
				n = this.arrowColor & 255;
			for (let r = 0; r < 2; ++r)
				this.world.spawnParticle(
					L.COLOR,
					this.pos.x + (this.motion.x * r) / 2,
					this.pos.y + (this.motion.y * r) / 2,
					this.pos.z + (this.motion.z * r) / 2,
					0,
					0,
					0,
					e,
					t,
					n,
				);
		}
		getEyeHeight() {
			return 0;
		}
		kYDzvNVavcBBh(e) {
			let t = this.dataWatcher.getWatchableObjectByte(16);
			e
				? this.dataWatcher.updateObject(16, t | 1)
				: this.dataWatcher.updateObject(16, t & -2);
		}
		VniKmiMlYoonk() {
			return (this.dataWatcher.getWatchableObjectByte(16) & 1) != 0;
		}
	},
	aue = class extends tf {
		constructor(e, t) {
			super(e), (this.arrow = t), (this.cancelled = !1);
		}
	},
	bg = class e extends Wu {
		static {
			this.SUB_POTIONS = null;
		}
		constructor(e = `tipped_arrow`) {
			super(e), this.setHasSubtypes(!0), this.setMaxDamage(0);
		}
		getTextureName() {
			return `tipped_arrow`;
		}
		static getPotionData(e) {
			let t = e?.data?.Potion;
			return typeof t == `number` ? t : 0;
		}
		getColor(t) {
			return hp.getLiquidColor(e.getPotionData(t), !1);
		}
		getEffects(t) {
			return hp.getPotionEffects(e.getPotionData(t), !1) ?? [];
		}
		getRenderLayers(e) {
			return [
				{ texture: `tipped_arrow_head`, tint: this.getColor(e) },
				{ texture: `tipped_arrow_base` },
			];
		}
		getDisplayName(t) {
			let n = this.getEffects(t);
			if (n.length === 0) return `Tipped Arrow`;
			let r = n[0],
				i = r.getAmplifier() > 0 ? ` ` + e.roman(r.getAmplifier() + 1) : ``;
			return `Arrow of ${r.getEffectName()}${i} (${e.formatDuration(r.getDuration())})`;
		}
		static roman(e) {
			return (
				[``, `I`, `II`, `III`, `IV`, `V`, `VI`, `VII`, `VIII`][e] ?? String(e)
			);
		}
		static formatDuration(e) {
			let t = Math.round(e / 20);
			return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
		}
		getSubItems(t, n) {
			if (e.SUB_POTIONS == null) {
				let t = new Set(),
					n = [];
				for (let e = 0; e <= 15; ++e) {
					let r = e | 8192;
					for (let e = 0; e <= 2; ++e) {
						let i = e === 1 ? r | 32 : e === 2 ? r | 64 : r,
							a = hp.getPotionEffects(i, !1);
						if (a == null || a.length === 0) continue;
						let o = a
							.map(
								(e) =>
									`${e.getPotionID()}:${e.getAmplifier()}:${e.getDuration()}`,
							)
							.join(`,`);
						t.has(o) || (t.add(o), n.push(i));
					}
				}
				e.SUB_POTIONS = n;
			}
			for (let r of e.SUB_POTIONS) {
				let e = new U(t, 1, 0);
				(e.data = { Potion: r }), n.push(e);
			}
		}
	},
	oue = 15059307;
function sue(e) {
	if (!e) return !1;
	let t = e.getItem();
	return t === W.arrow || t === W.tipped_arrow || t === W.spectral_arrow;
}
function xg(e) {
	for (let t of e.inventory.mainInventory) if (sue(t)) return t;
	return null;
}
function Sg(e, t) {
	if (!t) return;
	let n = t.getItem();
	n === W.spectral_arrow
		? ((e.spectral = !0),
			(e.arrowColor = oue),
			(e.arrowStack = new U(W.spectral_arrow, 1)))
		: n instanceof bg &&
			((e.potionEffects = n.getEffects(t)),
			(e.arrowColor = n.getColor(t)),
			(e.arrowStack = t.clone()));
}
var Cg = class extends Wu {
		static {
			this.BOW_TEXTURES = [
				`bow`,
				`bow_pulling_0`,
				`bow_pulling_1`,
				`bow_pulling_2`,
			];
		}
		constructor() {
			super(`bow`);
		}
		heldDisplaySize() {
			return 0.8;
		}
		getItemEnchantability() {
			return 1;
		}
		getMaxItemUseDuration(e) {
			return 72e3;
		}
		onPlayerStoppedUsing(e, t, n, r) {
			let i =
					n.abilities.creative ||
					Ep.getEnchantmentLevel(Tp.infinity.effectId, e) > 0,
				a = xg(n);
			if (i || a) {
				let o = (this.getMaxItemUseDuration(e) - r) / 20;
				if (((o = (o * o + o * 2) / 3), o < 0.1)) return;
				o > 1 && (o = 1);
				let s = new yg(t, n, o * 2);
				Sg(s, a), o == 1 && s.kYDzvNVavcBBh(!0);
				let c = new aue(n, s);
				if ((t.handleEvent(c), c.cancelled)) return;
				let l = Ep.getEnchantmentLevel(Tp.power.effectId, e);
				l > 0 && s.TXINiBytd(s.nFFRhxzwj() + l * 0.5 + 0.5);
				let u = Ep.getEnchantmentLevel(Tp.punch.effectId, e);
				u > 0 && s.RWVWmAbacvYyDGcLmcQS(u),
					Ep.getEnchantmentLevel(Tp.flame.effectId, e) > 0 && s.setFire(100),
					e.damageItem(1, n),
					t.isClient &&
						t.playSoundAtEntity(
							n,
							`random.bow`,
							1,
							1 / (Math.random() * 0.4 + 1.2) + o * 0.5,
						);
				let d = !a || a.getItem() === W.arrow;
				n.abilities.creative || (i && d)
					? (s.canBePickedUp = 2)
					: a && n.inventory.consumeInventoryItem(a.getItem()),
					t.isServer && t.spawnEntityInWorld(s);
			}
		}
		onItemRightClick(e, t, n) {
			return (
				(n.abilities.creative || xg(n) != null) &&
					n.setItemInUse(e, this.getMaxItemUseDuration(e)),
				e
			);
		}
		getItemUseAction(e) {
			return Bu.BOW;
		}
	},
	wg = class extends Xp {
		constructor() {
			super(`air`, R.air, null), (this.isReplaceable = !0);
		}
		getRenderType() {
			return Yp.NO_RENDER;
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		canCollideCheck(e, t) {
			return !1;
		}
		hasItemForm() {
			return !1;
		}
		isAir() {
			return !0;
		}
	},
	Tg = class extends Xp {
		getModel(e) {
			if (e.properties.axis === `y`) return new V(this.name);
			let t = e.properties.axis === `x` ? P.Z : P.X;
			return new V(this.name).rotate(Math.PI / 2, t);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(`axis`, n.axis.name);
		}
	},
	Eg = class extends Tg {
		constructor(e) {
			super(`${e}_log`, R.wood, z.wood), (this.type = `log`);
		}
	},
	Dg = class e extends Xp {
		constructor(e) {
			super(`${e}_leaves`, R.leaves, z.grass),
				(this.needsRandomTick = !0),
				(this.type = e);
		}
		dropBlockAsItem(e, t, n, r) {
			if (e.isServer) {
				Math.random() < 0.05 &&
					Xp.spawnAsEntity(
						e,
						t,
						new U(W.getItemByName(`${this.type}_sapling`), 1),
					),
					Math.random() < 0.02 && Xp.spawnAsEntity(e, t, new U(W.stick, 1));
				let n = this.type === `jungle` ? W.banana : W.apple;
				Math.random() < 0.01 && Xp.spawnAsEntity(e, t, new U(n, 1));
			}
		}
		updateTick(e, t, n) {
			e.isClient ||
				n.getProp(`persistent`) ||
				(n.getProp(`distance`) === `7` &&
					(e.setAir(t), this.dropBlockAsItem(e, t, n, 0)));
		}
		static {
			this.MAX_DISTANCE_UPDATES = 8192;
		}
		onNeighborBlockChange(t, n, r, i) {
			t.isClient ||
				r.getProp(`persistent`) ||
				((i instanceof Eg || i instanceof e || i instanceof wg) &&
					e.relaxDistances(t, n));
		}
		static relaxDistances(t, n) {
			let r = [n];
			for (let n = 0; n < r.length && n < e.MAX_DISTANCE_UPDATES; n++) {
				let i = r[n],
					a = t.getBlockState(i),
					o = a.block;
				if (!(o instanceof e) || a.getProp(`persistent`)) continue;
				let s = parseInt(a.getProp(`distance`)),
					c = o.findDistance(t, i);
				if (c !== s) {
					let n = a.withState(`distance`, String(c));
					if (n !== a) {
						t.setBlockState(i, n, 2);
						for (let n of F.VALUES) {
							let a = i.offset(n);
							t.getBlockState(a).block instanceof e && r.push(a);
						}
					}
				}
				c == 7 && t.scheduleUpdate(i, o, s * 5 + (0, N.random)(10, 20));
			}
		}
		findDistance(e, t) {
			let n = 7;
			for (let r of F.VALUES)
				if (
					((n = Math.min(
						n,
						this.QKSgAEYsEnY(e.getBlockState(t.offset(r))) + 1,
					)),
					n == 1)
				)
					break;
			return n;
		}
		QKSgAEYsEnY(t) {
			return t.block instanceof Eg
				? 0
				: t.block instanceof e
					? parseInt(t.getProp(`distance`))
					: 7;
		}
		colorMultiplier(e, t) {
			return { r: 80, g: 180, b: 40 };
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(`persistent`, !0);
		}
	},
	cue = new Map();
function Og() {
	cue.clear();
}
var kg = {
	quartz: `marble`,
	quartz_block: `marble_block`,
	quartz_slab: `marble_slab`,
	quartz_stairs: `marble_stairs`,
	smooth_quartz: `smooth_marble`,
	smooth_quartz_slab: `smooth_marble_slab`,
	smooth_quartz_stairs: `smooth_marble_stairs`,
	quartz_bricks: `marble_bricks`,
	chiseled_quartz_block: `chiseled_marble`,
	quartz_pillar: `marble_pillar`,
	netherrack: `hellstone`,
	crafting_table: `workbench`,
	ancient_debris: `infernium_ore`,
	nether_quartz_ore: `hell_marble_ore`,
	nether_gold_ore: `infernium_ore`,
	nether_marble_ore: `hell_marble_ore`,
	nether_sprouts: `hell_sprouts`,
	nether_brick_slab: `hell_brick_slab`,
	nether_bricks: `hell_bricks`,
	cracked_nether_bricks: `cracked_hell_bricks`,
	chiseled_nether_bricks: `chiseled_hell_bricks`,
	nether_brick_fence: `hell_brick_fence`,
	nether_brick_stairs: `hell_brick_stairs`,
	nether_brick_wall: `hell_brick_wall`,
	red_nether_brick_wall: `red_hell_brick_wall`,
	nether_wart_block: `hell_fungus_block`,
	red_nether_bricks: `red_hell_bricks`,
	red_nether_brick_stairs: `red_hell_brick_stairs`,
	nether_wart: `hell_fungus`,
	nether_star: `hell_star`,
	nether_brick: `hell_brick`,
	mycelium: `muck`,
	prismarine: `aquastone`,
	prismarine_bricks: `aquastone_bricks`,
	dark_prismarine: `dark_aquastone`,
	prismarine_shard: `aquastone_shard`,
	prismarine_crystals: `aquastone_crystals`,
	hell_silica_ore: `hell_marble_ore`,
	silica_slab: `marble_slab`,
	smooth_silica: `smooth_marble`,
	smooth_silica_stairs: `smooth_marble_stairs`,
	smooth_silica_slab: `smooth_marble_slab`,
	silica_bricks: `marble_bricks`,
	silica_block: `marble_block`,
	chiseled_silica_block: `chiseled_marble_block`,
	silica_pillar: `marble_pillar`,
	silica_stairs: `marble_stairs`,
};
function lue(e) {
	if (!Array.isArray(e) || e.length > 50) return null;
	for (let t of e) if (typeof t != `string` || t.length > 256) return null;
	let t = [...e];
	for (; t.length > 0 && t[t.length - 1].length === 0; ) t.pop();
	return t;
}
function uue(e) {
	if (typeof e != `string`) return null;
	let t = e.trim();
	return t.length === 0 || t.length > 32 ? null : t;
}
var U = class e {
	static safeShort(e) {
		return Uf(e);
	}
	set stackSize(e) {
		if (e < 0) {
			S.info(`negative stack size`, this.item.name, e), (this._stackSize = 0);
			return;
		}
		this._stackSize = e;
	}
	get stackSize() {
		return this._stackSize;
	}
	constructor(e = W.getItemByBlock(G.stone), t = 1, n = 0) {
		(this._stackSize = 1),
			(this.itemDamage = 0),
			(this.data = {}),
			(this.stackSize = t),
			(this.item = e),
			(this.itemDamage = n);
	}
	static fromBlock(t, n = 1) {
		let r = W.getItemByBlock(t);
		if (r === void 0) throw Error(`Item form of block ${t.name} not found`);
		return new e(r, n);
	}
	toJSON() {
		return {
			name: this.item.name,
			stackSize: this.stackSize,
			durability: this.itemDamage,
			data: this.data,
		};
	}
	getTextureName() {
		return this.item.getTextureName(this);
	}
	writeToNBT(t) {
		let n = this.item === W.unknownItem ? this.data.orphan : null;
		if (n && typeof n.name == `string`) {
			(t.Count = M.int(this.stackSize)),
				(t.id = M.string(n.name)),
				(t.durability = M.int(n.durability ?? 0));
			let r = e.encodeDataTag(n.data ?? {});
			return Object.keys(r).length > 0 && (t.tag = M.comp(r)), t;
		}
		return (
			(t.Count = M.int(this.stackSize)),
			(t.id = M.string(this.item.name)),
			(t.durability = M.int(this.itemDamage)),
			this.hasTagCompound() && (t.tag = M.comp(e.encodeDataTag(this.data))),
			t
		);
	}
	static encodeDataTag(t) {
		let n = {};
		if (
			(t.ench &&
				(n.ench = M.list(
					M.comp(
						t.ench.map((t) => ({
							id: e.safeShort(t.id),
							lvl: e.safeShort(t.lvl),
						})),
					),
				)),
			e.writeDisplayTags(t, n),
			typeof t.skinOwner == `string` &&
				t.skinOwner.length > 0 &&
				(n.skinOwner = M.string(t.skinOwner)),
			e.writeLodestoneTags(t, n),
			e.writeBookTags(t, n),
			typeof t.fuel == `number` &&
				Number.isFinite(t.fuel) &&
				(n.fuel = M.int(Math.round(t.fuel))),
			typeof t.BackpackItems == `string` &&
				t.BackpackItems.length > 0 &&
				(n.BackpackItems = M.string(t.BackpackItems)),
			t.BlockEntityTag != null)
		)
			try {
				let e =
					typeof t.BlockEntityTag == `string`
						? t.BlockEntityTag
						: JSON.stringify(t.BlockEntityTag);
				e.length > 0 && (n.BlockEntityTag = M.string(e));
			} catch {}
		return e.writeCustomPotionEffects(t, n), n;
	}
	static writeCustomPotionEffects(e, t) {
		let n = e.CustomPotionEffects;
		if (!Array.isArray(n) || n.length === 0) return;
		let r = [];
		for (let e of n) {
			if (typeof e != `object` || !e) continue;
			let t = Number(e.Id),
				n = Number(e.Amplifier),
				i = Number(e.Duration);
			if (!Number.isFinite(t) || !Number.isFinite(n) || !Number.isFinite(i))
				continue;
			let a = {
				Id: M.int(Math.floor(t)),
				Amplifier: M.int(Math.floor(n)),
				Duration: M.int(Math.floor(i)),
			};
			e.Ambient != null && (a.Ambient = M.byte(+!!e.Ambient)),
				e.ShowParticles != null &&
					(a.ShowParticles = M.byte(+!!e.ShowParticles)),
				e.Color != null &&
					Number.isFinite(Number(e.Color)) &&
					(a.Color = M.int(Math.floor(Number(e.Color)))),
				r.push(a);
		}
		r.length > 0 && (t.CustomPotionEffects = M.list(M.comp(r)));
	}
	static writeBookTags(e, t) {
		let n = e.pages;
		Array.isArray(n) &&
			n.length > 0 &&
			(t.pages = M.list(
				M.string(n.slice(0, 50).map((e) => String(e).slice(0, 256))),
			)),
			typeof e.title == `string` &&
				e.title.length > 0 &&
				(t.title = M.string(e.title.slice(0, 32))),
			typeof e.author == `string` &&
				e.author.length > 0 &&
				(t.author = M.string(e.author));
	}
	static writeDisplayTags(e, t) {
		let n = {};
		typeof e.display?.Name == `string` && (n.Name = M.string(e.display.Name));
		let r = e.display?.Lore;
		Array.isArray(r) &&
			r.length > 0 &&
			(n.Lore = M.list(M.string(r.map((e) => String(e))))),
			Object.keys(n).length > 0 && (t.display = M.comp(n));
	}
	static writeLodestoneTags(e, t) {
		let n = e.LodestonePos;
		e.LodestoneTracked && (t.LodestoneTracked = M.byte(1)),
			n &&
				typeof n.x == `number` &&
				typeof n.y == `number` &&
				typeof n.z == `number` &&
				(t.LodestonePos = M.comp({
					x: M.int(n.x),
					y: M.int(n.y),
					z: M.int(n.z),
				}));
	}
	static isSerializableNBT(e, t) {
		return pse(e, t);
	}
	static makeOrphanStack(t, n, r, i) {
		let a = new e(W.unknownItem, n);
		return (
			(a.data = {
				orphan: { name: t, durability: r ?? 0, data: i ?? {} },
				display: {
					Name: `Unknown Item`,
					Lore: [t, `from an uninstalled mod — restores when it returns`],
				},
			}),
			a
		);
	}
	static reviveOrphanStack(t) {
		let n = t.item === W.unknownItem ? t.data?.orphan : null;
		if (!n || typeof n.name != `string`) return null;
		let r = W.getItemByName(n.name);
		if (!r) return null;
		let i = new e(r, t.stackSize, n.durability ?? 0);
		return (i.data = n.data ?? {}), i;
	}
	static readFromNBT(t) {
		if (!t) return null;
		let n = t.Count;
		if (!n || n <= 0) return null;
		let r = t.id;
		if ((kg[r] && (r = kg[r]), !r)) return null;
		let i = W.getItemByName(r);
		if (!i)
			return typeof r == `string` && r.includes(`:`)
				? e.makeOrphanStack(r, n, t.durability ?? 0, t.tag ?? {})
				: null;
		let a = new e(i, n);
		return (
			(a.itemDamage = t.durability),
			t.tag &&
				((a.data = t.tag),
				e.normalizeModernEnchantments(a.data),
				a.item != null && a.item.updateItemStackNBT(a.data)),
			a
		);
	}
	static fromJSON(t) {
		if (!t) return null;
		let n = new e(W.getItemByName(t.name), t.stackSize, t.durability);
		return (n.data = t.data ?? {}), n;
	}
	getEnchantmentTagList() {
		return this.hasTagCompound() ? this.data.ench : null;
	}
	toNBT() {
		let t = this.item === W.unknownItem ? this.data.orphan : null;
		if (t && typeof t.name == `string`) {
			let n = {
					Count: M.int(this.stackSize),
					id: M.string(t.name),
					durability: M.int(t.durability ?? 0),
				},
				r = e.encodeDataTag(t.data ?? {});
			return Object.keys(r).length > 0 && (n.tag = M.comp(r)), n;
		}
		let n = {
			Count: M.int(this.stackSize),
			id: M.string(this.item.name),
			durability: M.int(this.itemDamage),
		};
		return (
			this.hasTagCompound() && (n.tag = M.comp(e.encodeDataTag(this.data))), n
		);
	}
	static fromNBT(t) {
		let n = t.Count,
			r = t.durability,
			i = t.id,
			a = t.tag;
		if (!n || n <= 0 || !i) return null;
		let o = i.replace(`${rn}:`, ``),
			s = W.getItemByName(o);
		if (!s)
			return typeof o == `string` && o.includes(`:`)
				? e.makeOrphanStack(o, n, r ?? 0, a ?? {})
				: null;
		let c = new e(s, n, r);
		return (
			a &&
				((c.data = a ?? {}),
				e.normalizeModernEnchantments(c.data),
				c.item != null && c.item.updateItemStackNBT(c.data)),
			c
		);
	}
	static normalizeModernEnchantments(e) {
		if (typeof e != `object` || !e) return;
		let t = Array.isArray(e.ench) && e.ench.length > 0,
			n = Array.isArray(e.StoredEnchantments) ? e.StoredEnchantments : null,
			r = Array.isArray(e.Enchantments) ? e.Enchantments : null;
		if ((delete e.StoredEnchantments, delete e.Enchantments, t || (!n && !r)))
			return;
		Tp.init();
		let i = n ? (r ? n.concat(r) : n) : r,
			a = [],
			o = new Set();
		for (let e of i) {
			if (typeof e != `object` || !e) continue;
			let t = Number(e.lvl ?? e.Lvl);
			if (!Number.isFinite(t) || t <= 0) continue;
			let n = null,
				r = e.id ?? e.Id;
			if (typeof r == `string`) {
				let e = r.includes(`:`) ? r.substring(r.lastIndexOf(`:`) + 1) : r;
				n = If.getEnchantmentByLocation(e);
			} else
				typeof r == `number` &&
					Number.isFinite(r) &&
					(n = If.getEnchantmentById(Math.floor(r)));
			n != null &&
				(o.has(n.effectId) ||
					(o.add(n.effectId), a.push({ id: n.effectId, lvl: Math.floor(t) })));
		}
		a.length > 0 && (e.ench = a);
	}
	equals(e) {
		return e == null || !e.item
			? !1
			: this.item.name === e.item.name &&
					this.stackSize === e.stackSize &&
					this.itemDamage === e.itemDamage &&
					N.default.isEqual(this.data, e.data);
	}
	static {
		this.PB_EMPTY = new $d({ present: !1 });
	}
	isItemEqual(e) {
		return (
			e != null && this.item.equals(e.item) && this.itemDamage == e.itemDamage
		);
	}
	clone() {
		let t = new e(this.item, this.stackSize, this.itemDamage);
		return (t.data = N.default.cloneDeep(this.data)), t;
	}
	setStackSize(e) {
		this.stackSize = e;
	}
	isStackable() {
		return (
			this.getMaxStackSize() > 1 &&
			(!this.isItemStackDamageable() || !this.isItemDamaged())
		);
	}
	isItemStackDamageable() {
		return this.item == null || this.item.getMaxDamage() <= 0
			? !1
			: !this.hasTagCompound() || !this.getTagCompound().Unbreakable;
	}
	setUnbreakable() {
		return (this.data.Unbreakable = !0), this;
	}
	hasTagCompound() {
		return Object.keys(this.data).length > 0;
	}
	getTagCompound() {
		return this.data;
	}
	getSubCompound(e, t) {
		if (!this.hasTagCompound() && this.data.hasKey(e, 10)) return this.data[e];
		if (t) {
			let t = {};
			return this.setTagInfo(e, t), t;
		} else return null;
	}
	isItemDamaged() {
		return this.isItemStackDamageable() && this.itemDamage > 0;
	}
	getItemDamage() {
		return this.itemDamage;
	}
	getMetadata() {
		return this.itemDamage;
	}
	setItemDamage(e) {
		(this.itemDamage = e), this.itemDamage < 0 && (this.itemDamage = 0);
	}
	getMaxDamage() {
		return this.item.getMaxDamage();
	}
	getStrVsBlock(e) {
		return this.getItem().getStrVsBlock(this, e);
	}
	attemptDamageItem(e) {
		if (!this.isItemStackDamageable()) return !1;
		if (e > 0) {
			let t = Ep.getEnchantmentLevel(Tp.unbreaking.effectId, this),
				n = 0;
			for (let r = 0; t > 0 && r < e; ++r) xp.negateDamage(this, t) && ++n;
			if (((e -= n), e <= 0)) return !1;
		}
		return (this.itemDamage += e), this.itemDamage > this.getMaxDamage();
	}
	damageItem(e, t) {
		if (
			!(t instanceof pg && t.abilities.creative) &&
			this.isItemStackDamageable() &&
			this.attemptDamageItem(e)
		) {
			if ((t.rFqKwyjUPiFgFlQjyNABH(this), --this.stackSize, t instanceof pg)) {
				let e = t;
				this.stackSize == 0 &&
					this.getItem() instanceof Cg &&
					e.uASPyDeeEnIBZmXDRRvdsonOSa();
			}
			this.stackSize < 0 && (this.stackSize = 0), (this.itemDamage = 0);
		}
	}
	hitEntity(e, t) {
		this.item.hitEntity(this, e, t);
	}
	splitStack(t) {
		let n = new e(this.item, t, this.itemDamage);
		return (
			this.hasTagCompound() && (n.data = N.default.cloneDeep(this.data)),
			this.stackSize - t > 0 ? (this.stackSize -= t) : (this.stackSize = 0),
			n
		);
	}
	onItemUse(e, t, n, r, i, a, o) {
		return this.item.onItemUse(this, e, t, n, r, i, a, o);
	}
	useItemRightClick(e, t) {
		return this.item.onItemRightClick(this, e, t);
	}
	onBlockDestroyed(e, t, n, r) {
		this.item.onBlockDestroyed(this, e, t, n, r);
	}
	canHarvestBlock(e) {
		return this.item.canHarvestBlock(e);
	}
	toProto() {
		return new $d({
			present: !0,
			id: this.item.id,
			stackSize: this.stackSize,
			durability: Math.floor(this.itemDamage),
			data: this.hasTagCompound() ? JSON.stringify(this.data) : void 0,
		});
	}
	get maxStackSize() {
		return this.item.maxStackSize;
	}
	static fromProto(t) {
		if (!t.present || !t.id) return null;
		let n = W.getItemById(t.id) ?? W.unknownItem,
			r = new e(n, t.stackSize, t.durability);
		return (
			t.data != null && (r.data = JSON.parse(t.data)),
			n === W.unknownItem &&
				r.data.display == null &&
				(r.data.display = {
					Name: `Unknown Item`,
					Lore: [`from an uninstalled mod`],
				}),
			r
		);
	}
	getMaxStackSize() {
		return this.item.maxStackSize;
	}
	hasDisplayName() {
		return this.data == null
			? !1
			: this.data.display != null && this.data.display.Name != null;
	}
	getItem() {
		return this.item;
	}
	static areItemStacksEqual(e, t) {
		return e == null && t == null
			? !0
			: e != null && t != null
				? e.equals(t)
				: !1;
	}
	static areItemStackTagsEqual(e, t) {
		return e == null && t == null
			? !0
			: e != null && t != null
				? !e.hasTagCompound() && t.hasTagCompound()
					? !1
					: !e.hasTagCompound() || N.default.isEqual(e.data, t.data)
				: !1;
	}
	static areItemsEqual(e, t) {
		return e == null && t == null
			? !0
			: e != null && t != null
				? e.isItemEqual(t)
				: !1;
	}
	isItemStackEqual(e) {
		return this.stackSize == e.stackSize &&
			this.item == e.item &&
			this.itemDamage == e.itemDamage
			? this.data == null && e.data != null
				? !1
				: this.data == null || N.default.isEqual(this.data, e.data)
			: !1;
	}
	onCrafting(e, t, n) {}
	getItemUseAction() {
		return this.getItem().getItemUseAction(this);
	}
	getMaxItemUseDuration() {
		return this.getItem().getMaxItemUseDuration(this);
	}
	onItemUseFinish(e, t) {
		return this.getItem().onItemUseFinish(this, e, t);
	}
	onPlayerStoppedUsing(e, t, n) {
		this.getItem().onPlayerStoppedUsing(this, e, t, n);
	}
	isOnItemFrame() {
		return this.itemFrame != null;
	}
	setItemFrame(e) {
		this.itemFrame = e;
	}
	getDisplayName() {
		return this.data?.display?.Name
			? this.data.display.Name
			: this.item.getDisplayName(this);
	}
	setDisplayName(e) {
		(this.data ||= {}),
			this.data.display || (this.data.display = {}),
			(this.data.display.Name = e);
	}
	getLore() {
		let e = this.data?.display?.Lore;
		return Array.isArray(e) ? e : [];
	}
	setLore(e) {
		(this.data ||= {}),
			this.data.display || (this.data.display = {}),
			e && e.length > 0
				? (this.data.display.Lore = e)
				: this.data.display.Lore && delete this.data.display.Lore;
	}
	getRepairCost() {
		return this.hasTagCompound() && this.data.RepairCost != null
			? this.data.RepairCost
			: 0;
	}
	setRepairCost(e) {
		(this.data ||= {}), (this.data.RepairCost = e);
	}
	clearCustomName() {
		this.data &&
			this.data.display &&
			(delete this.data.display.Name,
			Object.keys(this.data.display).length === 0 && delete this.data.display);
	}
	setStackDisplayName(e) {
		return this.setDisplayName(e), this;
	}
	interactWithEntity(e, t) {
		return this.item.itemInteractionForEntity(this, e, t);
	}
	getChatComponent() {
		return this.data?.display?.Name
			? this.data.display.Name
			: this.item.displayName;
	}
	getHasSubtypes() {
		return this.item.getHasSubtypes();
	}
	getAttributeModifiers() {
		let e,
			t = this.data ? this.data.AttributeModifiers : null;
		if (this.hasTagCompound() && t) {
			e = new zu();
			let n = t;
			for (let e = 0; e < n.length; ++e);
		} else e = this.getItem().getItemAttributeModifiers();
		return e;
	}
	clearEnchantments() {
		this.hasTagCompound() && this.data.ench && delete this.data.ench;
	}
	setEnchantment(e, t) {
		return (
			this.hasTagCompound() &&
				this.data.ench &&
				((this.data.ench = this.data.ench.filter((t) => t.id !== e.effectId)),
				this.data.ench.length === 0 && delete this.data.ench),
			t > 0 && this.addEnchantment(e, t),
			this
		);
	}
	addEnchantment(e, t) {
		(this.data ??= {}), this.data.ench || (this.data.ench = []);
		let n = this.data.ench,
			r = {};
		return (r.id = e.effectId), (r.lvl = t), n.push(r), this;
	}
	isItemEnchantable() {
		return this.getItem().isItemTool(this) ? !this.isItemEnchanted() : !1;
	}
	hasEffect() {
		return this.getItem().hasEffect(this);
	}
	isItemEnchanted() {
		return this.hasTagCompound() && !!this.data.ench;
	}
	setTagInfo(e, t) {
		this.hasTagCompound() || (this.data = {}), this.data.setTag(e, t);
	}
	setTagCompound(e) {
		return (this.data = e), this;
	}
};
globalThis.ItemStack = U;
var Ag = class extends Yd {
		constructor(e, t, n, r) {
			super(e, t, n), this.setHasSubtypes(!0);
		}
		hasEffect(e) {
			return this.name === `enchanted_golden_apple`;
		}
		getTextureName(e) {
			return `golden_apple`;
		}
		onFoodEaten(e, t, n) {
			t.isClient || n.addPotionEffect(new Jd(gp.absorption.id, 2400, 0)),
				this.name === `enchanted_golden_apple`
					? t.isClient ||
						(n.addPotionEffect(new Jd(gp.regeneration.id, 600, 4)),
						n.addPotionEffect(new Jd(gp.resistance.id, 6e3, 0)),
						n.addPotionEffect(new Jd(gp.fireResistance.id, 6e3, 0)))
					: super.onFoodEaten(e, t, n);
		}
	},
	jg = class extends im {
		constructor(e, t) {
			super(e), (this.rows = t);
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(e, t, n) {
			return t.isClient || n.openBackpack(e), e;
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return t.sneak
				? super.onItemUse(e, t, n, r, i, a, o, s)
				: (n.isClient || t.openBackpack(e), !0);
		}
		getBackpackSlots() {
			return this.rows * 9;
		}
	},
	due = class extends Wu {
		onItemUse(e, t, n, r, i, a, o, s) {
			if (n.isClient) return !0;
			if (i != F.UP) return !1;
			{
				let a = n.getBlockState(r).getBlock().isReplaceable;
				a || (r = r.up());
				let o = t.getHorizontalDirection(),
					s = r.offset(o);
				if (t.canPlayerEdit(r, i, e) && t.canPlayerEdit(s, i, e)) {
					let i = n.getBlockState(s).getBlock().isReplaceable,
						c = a || n.isAir(r),
						l = i || n.isAir(s);
					if (
						c &&
						l &&
						qm.doesBlockHaveSolidTopSurface(n, r.down()) &&
						qm.doesBlockHaveSolidTopSurface(n, s.down())
					) {
						let i = G.fromName(this.name)
							.defaultState.withState(`occupied`, !1)
							.withState(`facing`, o)
							.withState(`part`, Ym.FOOT);
						if (n.setBlockState(r, i, 3)) {
							let e = i.withState(`part`, Ym.HEAD);
							n.setBlockState(s, e, 3);
						}
						return t.abilities.creative || --e.stackSize, !0;
					} else return !1;
				} else return !1;
			}
		}
	},
	fue = class e extends Wu {
		constructor() {
			super(`bone_meal`);
		}
		onItemUse(t, n, r, i, a, o, s, c) {
			return n.canPlayerEdit(i.offset(a), a, t) && e.applyBonemeal(t, r, i, n)
				? (r.isServer, !0)
				: !1;
		}
		static applyBonemeal(e, t, n, r) {
			let i = t.getBlockState(n);
			if (i.block.grow) {
				let a = i.block;
				if (a.canGrow(t, n, i, t.isClient))
					return (
						t.isServer &&
							(a.canUseBonemeal(t, n, i) && a.grow(t, n, i),
							r.abilities.creative || --e.stackSize),
						!0
					);
			}
			return !1;
		}
		static spawnBonemealParticles(e, t, n) {
			n == 0 && (n = 15);
			let r = e.getBlockState(t).getBlock();
			if (!r.isAir()) {
				r.setBlockBoundsBasedOnState(e, t);
				for (let i = 0; i < n; ++i) {
					let n = qt() * 0.02,
						i = qt() * 0.02,
						a = qt() * 0.02;
					e.spawnParticle(
						L.VILLAGER_HAPPY,
						t.x + Math.random(),
						t.y + Math.random() * r.bbox.max.y,
						t.z + Math.random(),
						n,
						i,
						a,
						1,
					);
				}
			}
		}
	},
	pue = class extends Wu {
		constructor() {
			super(`cocoa_beans`);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			if (
				!i.getAxis().isHorizontal() ||
				n.getBlockState(r).getBlock() !== G.jungle_log
			)
				return !1;
			let c = r.offset(i);
			return n.getBlockState(c).getBlock().isReplaceable
				? (n.isServer &&
						n.setBlockState(
							c,
							G.cocoa.defaultState
								.withState(`facing`, i.getOpposite())
								.withState(`age`, 0),
						),
					t.abilities.creative || --e.stackSize,
					!0)
				: !1;
		}
	},
	mue = class extends vf {
		constructor(e, t) {
			super(e), (this.exp = t);
		}
	},
	hue = class extends mue {
		constructor(e, t) {
			super(e, 0),
				(this.player = t),
				(this.cancelled = !1),
				(this.dropItems = !0);
		}
	},
	gue = class extends vf {
		constructor(e, t, n, r, i) {
			super(e),
				(this.cancelled = !1),
				(this.placedAgainst = n),
				(this.itemInHand = r),
				(this.player = i),
				(this.replacedBlockState = t);
		}
	},
	Mg = class extends Wu {
		constructor(e, t) {
			super(e), (this.liquid = t);
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(e, t, n) {
			let r = this.liquid == G.air,
				i = qf(n, t, 5, r);
			if (i == null) return e;
			if (i.typeOfHit == Wf.BLOCK) {
				let a = i.block,
					o = t.getBlockState(a);
				if (!n.canPlayerEdit()) return e;
				if (r) {
					let r = !1;
					if (t.isServer) {
						let e = new hue(new _f(o, t, a), n);
						t.handleEvent(e), (r = e.cancelled);
					}
					if (r) t.reconcileBlock(a, n), t.updatePlayerInventory(n.id);
					else {
						if (o.block === G.water && o.getProp(`level`) == 0)
							return (
								t.playSoundAtPositionClientSidePredicted(
									`random.splash`,
									0.3,
									1.7,
									a.toVec3(),
									n,
								),
								t.setAir(a),
								this.fillBucket(e, n, W.water_bucket)
							);
						if (o.block === G.lava && o.getProp(`level`) == 0)
							return t.setAir(a), this.fillBucket(e, n, W.lava_bucket);
					}
				} else {
					if (
						(o.block.isReplaceable || (a = a.offset(i.side)),
						this.liquid === G.water && G.aether_portal.checkForPortal(t, a))
					)
						return (
							t.playSoundAtPositionClientSidePredicted(
								`portal.trigger`,
								1,
								Math.random() * 0.4 + 0.8,
								a.toVec3(),
								n,
							),
							e
						);
					if (
						(this.liquid === G.water &&
							t.playSoundAtPositionClientSidePredicted(
								`random.splash`,
								0.3,
								1.7,
								a.toVec3(),
								n,
							),
						this.tryPlaceContainedLiquid(t, a, n) && !n.abilities.creative)
					)
						return new U(W.bucket);
				}
			}
			return e;
		}
		fillBucket(e, t, n) {
			return t.abilities.creative
				? e
				: --e.stackSize <= 0
					? new U(n)
					: (t.inventory.addItemStackToInventory(new U(n)) ||
							t.dropPlayerItemWithRandomChoice(new U(n, 1, 0), !1),
						e);
		}
		tryPlaceContainedLiquid(e, t, n) {
			if (this.liquid == G.air) return !1;
			let r = e.getBlockState(t),
				i = !r.block.material.isSolid();
			if (!e.isAir(t) && !i) return !1;
			if (e.dimensionId === -1 && this.liquid === G.water) {
				e.playSoundAtPosition(
					`random.fizz`,
					0.5,
					2.6 + (Math.random() - Math.random()) * 0.8,
					new E(t.x + 0.5, t.y + 0.5, t.z + 0.5),
				);
				for (let n = 0; n < 8; ++n)
					e.spawnParticle(
						L.SMOKE_LARGE,
						t.x + Math.random(),
						t.y + Math.random(),
						t.z + Math.random(),
						0,
						0,
						0,
						0,
					);
				return !0;
			}
			if (e.isServer) {
				let i = new gue(
					new _f(this.liquid.defaultState, e, t),
					r,
					null,
					n.getActiveItemStack(),
					n,
				);
				if ((e.handleEvent(i), i.cancelled)) return e.reconcileBlock(t, n), !1;
			}
			return e.setBlockState(t, this.liquid.defaultState, 3), !0;
		}
	},
	Ng = class extends Wu {
		constructor(e) {
			super(e.name), (this.block = e);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return i != F.UP ||
				(n.getBlockState(r).getBlock().isReplaceable || (r = r.offset(i)),
				!t.canPlayerEdit()) ||
				!this.block.canPlaceBlockAt(n, r)
				? !1
				: (n.playPlaceSoundAtPositionClientSidePredicted(
						this.block.sound,
						r.toVec3(),
						t,
					),
					this.placeDoor(n, r, t.getHorizontalDirection()),
					t.abilities.creative || --e.stackSize,
					!0);
		}
		placeDoor(e, t, n) {
			let r = t.offset(n.rotateY()),
				i = t.offset(n.rotateYCCW()),
				a =
					+!!e.getBlockState(i).isFullCube() +
					+!!e.getBlockState(i.up()).isFullCube(),
				o =
					+!!e.getBlockState(r).isFullCube() +
					+!!e.getBlockState(r.up()).isFullCube(),
				s =
					e.getBlockState(i).getBlock() == this.block ||
					e.getBlockState(i.up()).getBlock() == this.block,
				c =
					e.getBlockState(r).getBlock() == this.block ||
					e.getBlockState(r.up()).getBlock() == this.block,
				l = (s && !c) || o > a,
				u = t.up(),
				d = this.block.defaultState
					.withState(`facing`, n)
					.withState(`hinge`, l ? `right` : `left`);
			e.setBlockState(t, d.withState(`half`, `lower`), 4),
				e.setBlockState(u, d.withState(`half`, `upper`)),
				e.notifyNeighborsOfStateChange(t, this.block),
				e.notifyNeighborsOfStateChange(u, this.block);
		}
		getBlockForm() {
			return this.block;
		}
	},
	_ue = class extends Wu {
		constructor(e) {
			(e += `_dye`), super(e);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return t.canPlayerEdit(r.offset(i), i, e), !1;
		}
	},
	vue = class extends tf {
		constructor(e, t, n) {
			super(e),
				(this.velocity = t),
				(this.inaccuracy = n),
				(this.cancelled = !1);
		}
	},
	Pg = class extends vg {
		constructor(e, t) {
			if ((super(e), (this.vel = new E()), this.setSize(0.25, 0.25), !t))
				return;
			(this.thrower = t),
				this.setLocationAndAngles(
					t.pos.x,
					t.pos.y + t.getEyeHeight(),
					t.pos.z,
					t.yaw,
					t.pitch,
				);
			let n = t.getUseHand?.() === Dh.OFF_HAND ? -1 : 1;
			(this.pos.x += Math.cos(this.yaw) * 0.16 * n),
				(this.pos.y -= 0.1),
				(this.pos.z -= Math.sin(this.yaw) * 0.16 * n),
				this.setPosition(this.pos);
			let r = 0.4,
				i = this.yaw;
			(this.motion.x = -Math.sin(i) * Math.cos(this.pitch) * r),
				(this.motion.z = -Math.cos(i) * Math.cos(this.pitch) * r),
				(this.motion.y = Math.sin(this.pitch) * r),
				this.nNLalXkNPjNUfOgmicQ(
					this.motion.x,
					this.motion.y,
					this.motion.z,
					this.BHmZTkhfEuD(),
					1,
				);
		}
		alQvrtswYJ() {
			return this.thrower;
		}
		entityInit() {}
		BHmZTkhfEuD() {
			return 1.5;
		}
		TmVHyvqUvrKbi() {
			return 0;
		}
		nNLalXkNPjNUfOgmicQ(e, t, n, r, i) {
			let a = new vue(this, r, i);
			this.world.handleEvent(a);
			let o = Math.sqrt(e * e + t * t + n * n);
			(e /= o),
				(t /= o),
				(n /= o),
				(e += qt() * 0.0075 * a.inaccuracy),
				(t += qt() * 0.0075 * a.inaccuracy),
				(n += qt() * 0.0075 * a.inaccuracy),
				(e *= a.velocity),
				(t *= a.velocity),
				(n *= a.velocity),
				(this.motion.x = e),
				(this.motion.y = t),
				(this.motion.z = n);
			let s = Math.sqrt(e * e + n * n);
			(this.yaw = Math.atan2(e, n)),
				(this.pitch = Math.atan2(t, s)),
				(this.ticksInGround = 0);
		}
		update() {
			if ((super.update(), this.inGround)) {
				if (
					this.world
						.getBlockState(new I(this.xTile, this.yTile, this.zTile))
						.getBlock()
						.equals(this.inTile)
				) {
					++this.ticksInGround, this.ticksInGround == 1200 && this.setDead();
					return;
				}
			} else ++this.ticksInAir;
			let e = this.zglHwyKvacs();
			if (e != null) {
				if (e.block != null && e.entity == null) {
					let t = this.world.getBlockState(e.block).getBlock();
					t.isAir() || t.onProjectileHit(this.world, e.block, e.hitVec, this);
				}
				this.onImpact(e);
			}
			this.freezeMotionAfterImpact() || this.bomIXTgwBiHKFQZW();
		}
		freezeMotionAfterImpact() {
			return !1;
		}
		skbDYVmEp(e) {
			return e === this.thrower;
		}
		onImpact(e) {
			gg.fireFromRayTrace(this, this.world, e) && this.setDead();
		}
	},
	Fg = class e extends rg {
		constructor(e) {
			super(e),
				(this.identifier = B.CHICKEN),
				(this.type = `chicken`),
				(this.wingRotation = 0),
				(this.destPos = 0),
				(this.wingRotDelta = 1),
				(this.chickenJockey = !1),
				this.setSize(0.4, 0.7),
				(this.timeUntilNextEgg = H(6e3) + 6e3),
				this.ASXOLyUtfrgXwBtYDVkXm({
					panic: { priority: 1, speed: 1.4 },
					mate: { priority: 2, speed: 1 },
					followParentBeforeTempt: !0,
					followParent: { priority: 4, speed: 1.1 },
					tempt: { priority: 3, speed: 1, item: W.wheat_seeds },
					wander: { priority: 5, speed: 1 },
					watchClosest: { priority: 6, range: 6 },
					lookIdle: { priority: 7 },
				});
		}
		getEyeHeight() {
			return this.height;
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 4],
					[Af.LsGnEkwZXokWp, 0.25],
				]);
		}
		onLivingUpdate() {
			super.onLivingUpdate(),
				(this.prevWingRotation = this.wingRotation),
				(this.prevDestPos = this.destPos),
				(this.destPos += (this.onGround ? -1 : 4) * 0.3),
				(this.destPos = (0, N.clamp)(this.destPos, 0, 1)),
				!this.onGround && this.wingRotDelta < 1 && (this.wingRotDelta = 1),
				(this.wingRotDelta *= 0.9),
				!this.onGround && this.motion.y < 0 && (this.motion.y *= 0.6),
				(this.wingRotation += this.wingRotDelta * 2),
				this.world.isServer &&
					!this.isChild() &&
					!this.DWXDYHZrxTugvhB() &&
					!this.wRXRFUqmOEWU() &&
					--this.timeUntilNextEgg <= 0 &&
					(this.playSound(
						`mob.chicken.plop`,
						1,
						(Math.random() - Math.random()) * 0.2 + 1,
					),
					this.dropItem2(W.egg, 1),
					(this.timeUntilNextEgg = H(6e3) + 6e3));
		}
		fall(e, t) {}
		ElOYDqhaCq() {
			return this.DWXDYHZrxTugvhB() && this.riddenByEntity == null;
		}
		fwAkKQSQNgwbmLMmnZR() {
			super.fwAkKQSQNgwbmLMmnZR();
			let e = this.riddenByEntity;
			if (e == null) return;
			let t = 0.1,
				n = Math.sin(this.yaw),
				r = Math.cos(this.yaw);
			e.setPosition(
				this.pos.x + t * n,
				this.pos.y + this.height * 0.5 + e.IwFcnTPyRZ(),
				this.pos.z + t * r,
			),
				e instanceof vp && (e.renderYawOffset = this.renderYawOffset);
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.IsChickenJockey = M.byte(+!!this.chickenJockey));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e), (this.chickenJockey = !!e.IsChickenJockey);
		}
		getSoundInfo() {
			return {
				living: `mob.chicken.say`,
				hurt: `mob.chicken.hurt`,
				death: `mob.chicken.hurt`,
				step: `mob.chicken.step`,
				drop: W.feather,
			};
		}
		dropFewItems(e, t) {
			let n = H(3) + H(1 + t);
			for (let e = 0; e < n; e++) this.dropItem2(W.feather, 1);
			this.isBurning()
				? this.dropItem2(W.cooked_chicken, 1)
				: this.dropItem2(W.chicken, 1);
		}
		createChild(t) {
			return new e(this.world);
		}
		isBreedingItem(e) {
			return e !== null && e.getItem() === W.wheat_seeds;
		}
		DWXDYHZrxTugvhB() {
			return this.chickenJockey;
		}
		tYaMUUvwxnEJBdgM(e) {
			this.chickenJockey = e;
		}
	},
	Ig = class extends Pg {
		constructor(...e) {
			super(...e), (this.identifier = B.EGG), (this.type = `egg`);
		}
		toJSON() {
			return { ...super.toJSON(), type: `$egg` };
		}
		onImpact(e) {
			if (gg.fireFromRayTrace(this, this.world, e)) {
				if (
					(e.entity != null &&
						e.entity.attackEntityFrom(
							hg.causeThrownDamage(this, this.thrower),
							0,
						),
					this.world.isServer && H(8) == 0)
				) {
					let e = 1;
					H(32) == 0 && (e = 4);
					for (let t = 0; t < e; ++t) {
						let e = new Fg(this.world);
						e.LKceoihwhGlEK(-24e3),
							e.setLocationAndAngles(
								this.pos.x,
								this.pos.y,
								this.pos.z,
								this.yaw,
								0,
							),
							this.world.spawnEntityInWorld(e);
					}
				}
				this.world.isServer && this.setDead();
			}
		}
	},
	Lg = class extends Wu {
		hasRightClick() {
			return !0;
		}
		requiresAlive() {
			return !1;
		}
		getClientSoundPitch() {
			return 1 + (0, N.random)(0.2);
		}
		onItemRightClick(e, t, n) {
			return this.requiresAlive() && n.getHealth() <= 0
				? e
				: (n.abilities.creative || --e.stackSize,
					t.isServer
						? (t.spawnEntityInWorld(this.spawnProjectile(t, n)),
							t.playSoundToNearExcept(
								n,
								`random.bow`,
								0.5,
								1 + (0, N.random)(0.2),
							))
						: t.playSound(`random.bow`, 0.5, this.getClientSoundPitch()),
					e);
		}
	},
	yue = class extends Lg {
		constructor() {
			super(`egg`);
		}
		spawnProjectile(e, t) {
			return new Ig(e, t);
		}
		getClientSoundPitch() {
			return 0.5 + (0, N.random)(0.2);
		}
	},
	bue = class extends Wu {
		constructor() {
			super(`enchanted_book`), (this.maxStackSize = 1);
		}
		hasEffect(e) {
			return !0;
		}
		isItemTool(e) {
			return !1;
		}
		getSubItems(e, t) {
			Tp.init(), If.init();
			for (let n of If.enchantmentsBookList)
				if (n != null)
					for (let r = n.getMinLevel(); r <= n.getMaxLevel(); ++r) {
						let i = new U(e, 1);
						i.addEnchantment(n, r), t.push(i);
					}
		}
	},
	Rg = class extends Pg {
		constructor(...e) {
			super(...e),
				(this.identifier = B.ENDER_PEARL),
				(this.type = `ender_pearl`);
		}
		onImpact(e) {
			if (!gg.fireFromRayTrace(this, this.world, e)) return;
			let t = this.thrower;
			if (this.world.isServer) {
				if (t instanceof pg) {
					let e = t;
					t.isRiding() && t.mountEntity(null),
						e.setPositionAndUpdate(this.pos.x, this.pos.y, this.pos.z),
						(e.fallDistance = 0),
						e.attackEntityFrom(hg.FALL, 4);
				} else
					t != null &&
						(t.setPositionAndUpdate(this.pos.x, this.pos.y, this.pos.z),
						(t.fallDistance = 0));
				this.setDead();
			}
		}
		update() {
			this.thrower.getHealth() <= 0 ? this.setDead() : super.update();
		}
		toJSON() {
			return { ...super.toJSON(), type: `$ender_pearl` };
		}
	},
	xue = class extends Lg {
		constructor() {
			super(`ender_pearl`);
		}
		getUseCooldownTicks() {
			return 20;
		}
		spawnProjectile(e, t) {
			return new Rg(e, t);
		}
		requiresAlive() {
			return !0;
		}
	},
	zg = class extends Pg {
		constructor(...e) {
			super(...e), (this.identifier = B.EXP_BOTTLE), (this.type = `xp_bottle`);
		}
		toJSON() {
			return { ...super.toJSON(), type: `$experience_bottle` };
		}
		ieJQtPWKEnuwmUZJXv() {
			return 0.07;
		}
		BHmZTkhfEuD() {
			return 0.7;
		}
		TmVHyvqUvrKbi() {
			return -20;
		}
		onImpact(e) {
			if (gg.fireFromRayTrace(this, this.world, e) && this.world.isServer) {
				this.world.playSoundAtPosition(`game.potion.smash`, 1, 1, this.pos);
				let e = 3 + H(5) + H(5);
				for (; e > 0; ) {
					let t = dp.getXPSplit(e);
					(e -= t),
						this.world.spawnEntityInWorld(
							new dp(this.world, this.pos.x, this.pos.y, this.pos.z, t),
						);
				}
				this.setDead();
			}
		}
	},
	Sue = class extends Lg {
		constructor() {
			super(`experience_bottle`);
		}
		spawnProjectile(e, t) {
			return new zg(e, t);
		}
		getClientSoundPitch() {
			return 0.5 + (0, N.random)(0.2);
		}
	},
	Bg = class extends Lm {
		constructor(e, t, n, r, i) {
			super(e, t, n, r, i), (this.explosionPower = 1);
		}
		onImpact(e) {
			if (this.world.isServer) {
				e.entity != null &&
					e.entity.attackEntityFrom(
						hg.causeFireballDamage(this, this.shootingEntity),
						6,
					);
				let t = this.world.getMobGriefing();
				this.world.newExplosion(
					this,
					this.pos.x,
					this.pos.y,
					this.pos.z,
					this.explosionPower,
					!1,
					t,
				),
					this.setDead();
			}
		}
	},
	Cue = class extends Wu {
		constructor() {
			super(`fire_charge`);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return !1;
		}
		hasRightClick() {
			return !0;
		}
		getUseCooldownTicks() {
			return 20;
		}
		onItemRightClick(e, t, n) {
			if (n.getHealth() <= 0) return e;
			if ((n.abilities.creative || --e.stackSize, t.isServer)) {
				let e = n.getLook();
				t.spawnEntityInWorld(new Bg(t, n, e.x, e.y, e.z));
			}
			return e;
		}
	},
	Vg = [
		{ name: `cod`, weight: 60, quality: 0 },
		{ name: `salmon`, weight: 25, quality: 0 },
		{ name: `pufferfish`, weight: 13, quality: 0 },
		{ name: `tropical_fish`, weight: 2, quality: 0 },
		{ name: `stick`, weight: 5, quality: -1 },
		{ name: `string`, weight: 5, quality: -1 },
		{ name: `bone`, weight: 4, quality: -1 },
		{ name: `lily_pad`, weight: 3, quality: -1 },
		{ name: `rotten_flesh`, weight: 3, quality: -1 },
		{ name: `leather`, weight: 2, quality: -1 },
		{ name: `bowl`, weight: 2, quality: -1 },
		{ name: `name_tag`, weight: 1, quality: 2 },
		{ name: `bow`, weight: 1, quality: 2 },
	];
function wue(e = 0) {
	let t = Vg.map((t) => Math.max(0, t.weight + t.quality * e)),
		n = t.reduce((e, t) => e + t, 0),
		r = Math.random() * n;
	for (let e = 0; e < Vg.length; ++e)
		if (((r -= t[e]), r <= 0 && t[e] > 0))
			return W.getItemStackByName(Vg[e].name, 1);
	return W.getItemStackByName(`cod`, 1);
}
var Hg = class e extends lp {
		constructor(e, t) {
			if (
				(super(e),
				(this.type = `fishing_bobber`),
				(this.identifier = B.FISH_HOOK),
				(this.inTile = -1),
				(this.inGround = !1),
				(this.xTile = -1),
				(this.yTile = -1),
				(this.zTile = -1),
				(this.ticksInGround = 0),
				(this.ticksInAir = 0),
				(this.caughtEntity = null),
				(this.ticksCatchable = 0),
				(this.ticksCatchableDelay = 0),
				(this.ticksCaughtDelay = 0),
				(this.fishApproachAngle = 0),
				this.setSize(0.25, 0.25),
				!t)
			)
				return;
			(this.angler = t),
				(this.angler.fishEntity = this),
				this.setLocationAndAngles(
					t.pos.x,
					t.pos.y + t.getEyeHeight(),
					t.pos.z,
					t.yaw,
					t.pitch,
				);
			let n = t.getUseHand() === Dh.OFF_HAND ? -1 : 1;
			(this.pos.x -= Math.cos(this.yaw) * 0.16 * n),
				(this.pos.y -= 0.1),
				(this.pos.z += Math.sin(this.yaw) * 0.16 * n),
				this.setPosition(this.pos);
			let r = 0.4;
			(this.motion.x = -Math.sin(this.yaw) * Math.cos(this.pitch) * r),
				(this.motion.z = -Math.cos(this.yaw) * Math.cos(this.pitch) * r),
				(this.motion.y = Math.sin(this.pitch) * r),
				this.nNLalXkNPjNUfOgmicQ(
					this.motion.x,
					this.motion.y,
					this.motion.z,
					1.5,
				);
		}
		entityInit() {}
		canBeCollidedWith() {
			return !1;
		}
		getEyeHeight() {
			return 0;
		}
		nNLalXkNPjNUfOgmicQ(e, t, n, r) {
			let i = Math.sqrt(e * e + t * t + n * n) || 1;
			(e = (e / i) * r),
				(t = (t / i) * r),
				(n = (n / i) * r),
				this.motion.set(e, t, n);
			let a = Math.sqrt(e * e + n * n);
			(this.yaw = Math.atan2(e, n)), (this.pitch = Math.atan2(t, a));
		}
		update() {
			if (
				(super.update(),
				this.world.isServer &&
					(!this.angler ||
						this.angler.dead ||
						!this.angler.isEntityAlive() ||
						this.angler.getFishingRodHand() == null ||
						this.getDistanceSqToEntity(this.angler) > 1024))
			) {
				this.setDead(), this.angler && (this.angler.fishEntity = null);
				return;
			}
			if (this.caughtEntity != null) {
				if (!this.caughtEntity.dead) {
					let e = this.caughtEntity.getEntityBoundingBox();
					(this.pos.x = this.caughtEntity.pos.x),
						(this.pos.y = e.min.y + this.caughtEntity.height * 0.8),
						(this.pos.z = this.caughtEntity.pos.z),
						this.setPosition(this.pos);
					return;
				}
				this.caughtEntity = null;
			}
			if (this.inGround) {
				if (
					this.world
						.getBlockState(new I(this.xTile, this.yTile, this.zTile))
						.getBlock().id === this.inTile
				) {
					++this.ticksInGround === 1200 && this.setDead();
					return;
				}
				(this.inGround = !1),
					this.motion.multiplyScalar(Math.random() * 0.2),
					(this.ticksInGround = 0),
					(this.ticksInAir = 0);
			} else ++this.ticksInAir;
			let t = this.zglHwyKvacs();
			if (t != null)
				if (t.entity != null) {
					if (this.world.isServer && t.entity instanceof vp && this.angler) {
						let e = t.entity,
							n = this.angler.pos.x - e.pos.x,
							r = this.angler.pos.z - e.pos.z;
						n * n + r * r < 1e-4 &&
							((n = Math.random() - Math.random()),
							(r = Math.random() - Math.random())),
							e.knockback(this, 0, n, r),
							(e.velocityChanged = !0),
							this.world.playSoundAtEntity(
								this,
								`random.splash`,
								0.25,
								1 + (Math.random() - Math.random()) * 0.4,
							);
					}
					this.caughtEntity = t.entity;
				} else
					(this.inGround = !0),
						(this.xTile = t.block.x),
						(this.yTile = t.block.y),
						(this.zTile = t.block.z),
						(this.inTile = this.world.getBlockState(t.block).getBlock().id);
			if (this.inGround) return;
			this.moveEntity(this.motion.x, this.motion.y, this.motion.z);
			let n = Math.sqrt(
				this.motion.x * this.motion.x + this.motion.z * this.motion.z,
			);
			(this.yaw = Math.atan2(this.motion.x, this.motion.z)),
				(this.pitch = Math.atan2(this.motion.y, n));
			let r = this.getEntityBoundingBox(),
				i = 0;
			for (let t = 0; t < 5; ++t) {
				let n = r.min.y + ((r.max.y - r.min.y) * t) / 5,
					a = r.min.y + ((r.max.y - r.min.y) * (t + 1)) / 5;
				e.sliceBox.min.set(r.min.x, n, r.min.z),
					e.sliceBox.max.set(r.max.x, a, r.max.z),
					this.world.isAABBInMaterial(e.sliceBox, R.water) && (i += 1 / 5);
			}
			i > 0 && this.world.isServer && this.lcxussoubyS(i),
				i > 0 &&
					this.ticksCatchable > 0 &&
					(this.motion.y -=
						Math.random() * Math.random() * Math.random() * 0.2);
			let a = this.onGround || this.isCollidedHorizontally ? 0.5 : 0.92;
			(this.motion.y += 0.04 * (i * 2 - 1)),
				i > 0 && ((a *= 0.9), (this.motion.y *= 0.8)),
				this.motion.multiplyScalar(a),
				this.setPosition(this.pos);
		}
		lcxussoubyS(e) {
			if (this.ticksCatchable > 0) {
				--this.ticksCatchable;
				return;
			}
			if (this.ticksCatchableDelay > 0) {
				--this.ticksCatchableDelay;
				let e = Math.floor(this.getEntityBoundingBox().min.y) + 1;
				if (this.ticksCatchableDelay <= 0) {
					(this.motion.y -= 0.2),
						(this.velocityChanged = !0),
						this.world.playSoundAtEntity(
							this,
							`random.splash`,
							0.25,
							1 + (Math.random() - Math.random()) * 0.4,
						);
					let t = Math.floor(1 + this.width * 20);
					this.world.spawnParticleForced(
						L.WATER_BUBBLE,
						this.pos.x,
						e,
						this.pos.z,
						this.width,
						0,
						this.width,
						0.2,
						t,
					),
						this.world.spawnParticleForced(
							L.WATER_WAKE,
							this.pos.x,
							e,
							this.pos.z,
							this.width,
							0,
							this.width,
							0.2,
							t,
						),
						(this.ticksCatchable = N.default.random(10, 30));
				} else {
					let t = Math.sin(this.fishApproachAngle),
						n = Math.cos(this.fishApproachAngle),
						r = this.pos.x + t * this.ticksCatchableDelay * 0.1,
						i = this.pos.z + n * this.ticksCatchableDelay * 0.1;
					if (
						this.world
							.getBlockState(new I(Math.floor(r), e - 1, Math.floor(i)))
							.getBlock().material === R.water
					) {
						let a = t * 0.04,
							o = n * 0.04;
						this.world.spawnParticleForced(
							L.WATER_WAKE,
							r,
							e,
							i,
							o,
							0.01,
							-a,
							1,
						),
							this.world.spawnParticleForced(
								L.WATER_WAKE,
								r,
								e,
								i,
								-o,
								0.01,
								a,
								1,
							);
					}
				}
				return;
			}
			if (this.ticksCaughtDelay > 0) {
				--this.ticksCaughtDelay,
					this.ticksCaughtDelay > 0 &&
						Math.random() < 0.25 &&
						this.world.isRainingAt(
							new I(this.pos.x, Math.floor(this.pos.y) + 1, this.pos.z),
						) &&
						--this.ticksCaughtDelay,
					this.ticksCaughtDelay <= 0 &&
						((this.fishApproachAngle = Math.random() * Math.PI * 2),
						(this.ticksCatchableDelay = N.default.random(20, 80)));
				return;
			}
			let t = this.angler ? Ep.getLureModifier(this.angler) : 0;
			this.ticksCaughtDelay = Math.max(N.default.random(100, 900) - t * 100, 1);
		}
		zglHwyKvacs() {
			let e = new E(this.pos.x, this.pos.y, this.pos.z),
				t = new E(
					this.pos.x + this.motion.x,
					this.pos.y + this.motion.y,
					this.pos.z + this.motion.z,
				),
				n = Kf(e.clone(), t.clone(), !1, !1, !1, this.world);
			if (
				(n != null && (t = new E(n.hitVec.x, n.hitVec.y, n.hitVec.z)),
				this.world.isServer)
			) {
				let r = null,
					i = 0,
					a = this.world.getEntitiesInAABBexcluding(
						this,
						rp(
							this.getEntityBoundingBox(),
							this.motion.x,
							this.motion.y,
							this.motion.z,
						).expandByScalar(1),
					);
				for (let n of a) {
					if (
						n.noPhysics ||
						!n.canBeCollidedWith() ||
						(n === this.angler && this.ticksInAir < 5)
					)
						continue;
					let a = n.getEntityBoundingBox().clone().expandByScalar(0.3),
						o = a.containsPoint(e) ? { hitVec: e } : tp(a, e, t);
					if (o != null) {
						let t = e.distanceToSquared(o.hitVec);
						(i === 0 || t < i) && ((r = n), (i = t));
					}
				}
				r != null && (n = new Gf(Wf.ENTITY, r.pos, null, null, r));
			}
			return n;
		}
		MzYolzFPkfzZxgianmDI() {
			if (!this.world.isServer) return 0;
			let e = 0;
			if (this.caughtEntity != null) {
				let t = this.angler.pos.x - this.pos.x,
					n = this.angler.pos.y - this.pos.y,
					r = this.angler.pos.z - this.pos.z,
					i = Math.sqrt(t * t + n * n + r * r),
					a = 0.1;
				(this.caughtEntity.motion.x += t * a),
					(this.caughtEntity.motion.y += n * a + Math.sqrt(i) * 0.08),
					(this.caughtEntity.motion.z += r * a),
					(e = 5);
			} else if (this.ticksCatchable > 0) {
				let t = Ep.getLuckOfSeaModifier(this.angler),
					n = new kp(
						this.world,
						wue(t),
						new E(this.pos.x, this.pos.y, this.pos.z),
					),
					r = this.angler.pos.x - this.pos.x,
					i = this.angler.pos.y - this.pos.y,
					a = this.angler.pos.z - this.pos.z,
					o = Math.sqrt(r * r + i * i + a * a),
					s = 0.1;
				n.motion.set(r * s, i * s + Math.sqrt(o) * 0.08, a * s),
					this.world.spawnEntityInWorld(n),
					this.world.spawnEntityInWorld(
						new dp(
							this.world,
							this.angler.pos.x,
							this.angler.pos.y + 0.5,
							this.angler.pos.z + 0.5,
							N.default.random(1, 6),
						),
					),
					(e = 3);
			}
			return (
				this.inGround && (e = 2),
				this.setDead(),
				(this.angler.fishEntity = null),
				e
			);
		}
		setDead() {
			super.setDead(),
				this.angler?.fishEntity === this && (this.angler.fishEntity = null);
		}
		toJSON() {
			return { ...super.toJSON(), type: `$fishing_bobber` };
		}
		static {
			this.sliceBox = new rr();
		}
	},
	Ug = class extends Wu {
		static {
			this.TEXTURE = `fishing_rod`;
		}
		static {
			this.CAST_TEXTURE = `fishing_rod_cast`;
		}
		constructor() {
			super(`fishing_rod`);
		}
		hasRightClick() {
			return !0;
		}
		isFishingRod() {
			return !0;
		}
		getItemEnchantability() {
			return 1;
		}
		heldDisplaySize() {
			return 0.8;
		}
		onItemRightClick(e, t, n) {
			let r = n.fishEntity != null;
			if (r) {
				if (t.isServer) {
					let t = n.fishEntity.MzYolzFPkfzZxgianmDI();
					e.damageItem(t, n);
				}
			} else t.isServer && t.spawnEntityInWorld(new Hg(t, n));
			let i = r ? 1 : 0.5,
				a = 0.4 / (Math.random() * 0.4 + 0.8);
			return (
				t.isServer
					? t.playSoundToNearExcept(n, `random.bow`, i, a)
					: t.playSound(`random.bow`, i, a),
				e
			);
		}
	},
	Wg = class extends Wu {
		constructor() {
			super(`flint_and_steel`);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			if (((r = r.offset(i)), !t.canPlayerEdit())) return !1;
			if (n.getBlock(r).material == R.air) {
				let e = n.getBlock(r.down()),
					c = (
						e === G.soul_sand || e === G.soul_soil ? G.soul_fire : G.fire
					).getStateForPlacement(n, r, i, a, o, s, 0, t);
				n.playSoundAtPositionClientSidePredicted(
					`fire.ignite`,
					1,
					Math.random() * 0.4 + 0.8,
					r.toVec3(),
					t,
				),
					n.setBlockState(r, c);
			}
			return e.damageItem(1, t), !0;
		}
		showInCreativeMenu(e = !1) {
			return e;
		}
	},
	Tue = class extends Wu {
		constructor() {
			super(`glass_bottle`);
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(e, t, n) {
			let r = qf(n, t, 5, !0);
			if (
				r == null ||
				r.typeOfHit != Wf.BLOCK ||
				!n.canPlayerEdit() ||
				t.getBlockState(r.block).block !== G.water
			)
				return e;
			--e.stackSize;
			let i = new U(W.potion, 1, 0);
			return e.stackSize <= 0
				? i
				: (!n.inventory.addItemStackToInventory(i) &&
						t.isServer &&
						n.doDlwbiPXvDnNCYMF(i),
					e);
		}
	};
function Gg(e, t, n, r, i, a) {
	if (!t.canPlayerEdit(r.offset(i), i, e)) return !1;
	let o = n.getBlockState(r).block;
	if (i == F.DOWN || !n.getBlockState(r.up()).block.isAir()) return !1;
	let s = a[o.id];
	return s == null
		? !1
		: (n.playSoundAtPosition(
				s.block.sound.getStepSound(),
				(s.block.sound.volume + 1) / 2,
				s.block.sound.frequency * 0.8,
				new E(r.x + 0.5, r.y + 0.5, r.z + 0.5),
			),
			n.isClient ? !0 : (n.setBlockState(r, s), e.damageItem(1, t), !0));
}
var Kg = class extends Wu {
		constructor(e, t) {
			super(e),
				(this.blockConversions = {
					[G.grass_block.id]: G.farmland.defaultState,
					[G.dirt.id]: G.farmland.defaultState,
					[G.coarse_dirt.id]: G.dirt.defaultState,
					[G.podzol.id]: G.farmland.defaultState,
					[G.muck.id]: G.farmland.defaultState,
				}),
				(this.material = t);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return Gg(e, t, n, r, i, this.blockConversions);
		}
		isFull3D() {
			return !0;
		}
		getMaterialName() {
			return this.material.toString();
		}
	},
	Eue = class extends Wu {
		constructor(e) {
			super(e);
		}
		onItemRightClick(e, t, n) {
			let r = qf(n, t, 5, !0);
			if (r == null) return e;
			if (r.typeOfHit == Wf.BLOCK) {
				let i = r.block;
				if (!n.canPlayerEdit(i.offset(r.side), r.side, e)) return e;
				let a = i.up();
				t.getBlockState(i).getBlock().type === `liquid` &&
					t.isAir(a) &&
					(t.setBlockState(a, G.lily_pad.defaultState),
					n.abilities.creative || --e.stackSize);
			}
			return e;
		}
	},
	Due = class extends jf {
		constructor(e) {
			super(e, Mf.IRON), (this.attackDamage = 5), this.setMaxDamage(500);
		}
		isMace() {
			return !0;
		}
		heldDisplaySize() {
			return 0.85;
		}
	},
	qg = class e extends Nf {
		constructor(e, t) {
			let n = new Set([
				G.chiseled_red_sandstone,
				G.chiseled_sandstone,
				G.coal_ore,
				G.cobblestone,
				G.diamond_block,
				G.diamond_ore,
				G.gold_block,
				G.gold_ore,
				G.ice,
				G.iron_block,
				G.iron_ore,
				G.lapis_block,
				G.lapis_ore,
				G.mossy_cobblestone,
				G.hellstone,
				G.red_sandstone,
				G.red_sandstone,
				G.redstone_ore,
				G.sandstone,
				G.smooth_red_sandstone,
				G.smooth_sandstone,
				G.smooth_stone_slab,
				G.stone,
			]);
			super(e, 2, t, n),
				(this.ironLevel = [
					G.diamond_block,
					G.diamond_ore,
					G.emerald_ore,
					G.emerald_block,
					G.gold_block,
					G.gold_ore,
					G.redstone_ore,
					G.levium_ore,
				]),
				(this.stoneLevel = [
					G.iron_block,
					G.iron_ore,
					G.lapis_block,
					G.lapis_ore,
					G.azurite_ore,
				]);
		}
		canHarvestBlock(e) {
			return e == G.obsidian
				? this.toolMaterial.harvestLevel >= 3
				: this.ironLevel.includes(e)
					? this.toolMaterial.harvestLevel >= 2
					: this.stoneLevel.includes(e)
						? this.toolMaterial.harvestLevel >= 1
						: !0;
		}
		static {
			this.effectiveOnMaterials = [R.iron, R.anvil, R.rock];
		}
		getStrVsBlock(t, n) {
			return e.effectiveOnMaterials.includes(n.material)
				? this.efficiencyFor(t)
				: super.getStrVsBlock(t, n);
		}
	},
	Jg = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketUpdatePlayerHead`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `pos`, kind: `message`, T: of },
				{ no: 2, name: `owner`, kind: `scalar`, T: 9 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	Yg = class extends hf {
		constructor(...e) {
			super(...e), (this.name = `player_head`), (this.skinOwner = `bob`);
		}
		writeToNBT(e) {
			super.writeToNBT(e), (e.SkinOwner = M.string(this.skinOwner || `bob`));
		}
		readFromNBT(e) {
			super.readFromNBT(e),
				typeof e.SkinOwner == `string` &&
					e.SkinOwner.length > 0 &&
					(this.skinOwner = e.SkinOwner);
		}
		setSkinOwner(e) {
			(this.skinOwner = e || `bob`), this.markDirty();
		}
		getDescriptionPacket() {
			return new Jg({
				pos: this.pos.toProto(),
				owner: this.skinOwner || `bob`,
			});
		}
	},
	Xg = class extends Wu {
		constructor() {
			super(`player_head`);
		}
		resolveSkin(e, t) {
			return e.data?.skinOwner || t.profile?.cosmetics?.skin || `bob`;
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			if (
				i == F.DOWN ||
				!n.getBlockState(r).getBlock().material.isSolid() ||
				((r = r.offset(i)), !t.canPlayerEdit(r, i, e)) ||
				!G.player_head.canPlaceBlockAt(n, r)
			)
				return !1;
			if (n.isClient)
				return (
					t.abilities.creative || --e.stackSize,
					n.playPlaceSoundAtPositionClientSidePredicted(
						G.player_head.sound,
						r.toVec3(),
						t,
					),
					!0
				);
			if (i == F.UP) {
				let e = (t.yaw / Math.PI) * 180,
					i = Math.floor(((360 - e) * 16) / 360 + 0.5) & 15;
				n.setBlockState(
					r,
					G.player_head.defaultState.withState(`rotation`, i),
					3,
				);
			} else
				n.setBlockState(
					r,
					G.player_wall_head.defaultState.withState(`facing`, i),
					3,
				);
			n.playPlaceSoundAtPositionClientSidePredicted(
				G.player_head.sound,
				r.toVec3(),
				t,
			),
				t.abilities.creative || --e.stackSize;
			let c = n.getTileEntity(r);
			return (
				c instanceof Yg &&
					(c.setSkinOwner(this.resolveSkin(e, t)),
					n.markTileEntityForUpdate(r)),
				!0
			);
		}
	},
	Oue = class extends im {
		constructor() {
			super(G.redstone_wire, `redstone`);
		}
	},
	kue = class extends Wu {
		constructor() {
			super(`unknown_item`);
		}
		getTextureName(e) {
			return `barrier`;
		}
		showInCreativeMenu() {
			return !1;
		}
	},
	Zg = class extends Yd {
		constructor(e, t, n, r, i) {
			super(e, t, n), (this.crops = r), (this.soilId = i);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return i == F.UP &&
				t.canPlayerEdit(r.offset(i), i, e) &&
				n.getBlockState(r).getBlock().equals(this.soilId) &&
				n.isAir(r.up())
				? (n.setBlockState(r.up(), this.crops.defaultState),
					t.abilities.creative || --e.stackSize,
					!0)
				: !1;
		}
	},
	Qg = class extends Wu {
		constructor(e, t, n) {
			super(e), (this.crops = t), (this.soilBlockID = n);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return i == F.UP &&
				t.canPlayerEdit(r.offset(i), i, e) &&
				n.getBlockState(r).getBlock().equals(this.soilBlockID) &&
				n.isAir(r.up())
				? (n.setBlockState(r.up(), this.crops.defaultState),
					t.abilities.creative || --e.stackSize,
					!0)
				: !1;
		}
	},
	Aue = class extends Wu {
		constructor() {
			super(`shears`);
		}
		canHarvestBlock(e) {
			return e == G.cobweb || e == G.redstone_wire;
		}
		getStrVsBlock(e, t) {
			return t != G.cobweb && !t.name.includes(`_leaves`)
				? t.name.includes(`_wool`)
					? 5
					: super.getStrVsBlock(e, t)
				: 15;
		}
		onBlockDestroyed(e, t, n, r, i) {
			return n.material != R.leaves &&
				n != G.cobweb &&
				n != G.vine &&
				!n.name.includes(`_wool`)
				? super.onBlockDestroyed(e, t, n, r, i)
				: (e.damageItem(1, i), !0);
		}
	},
	$g = class extends Nf {
		constructor(e, t) {
			let n = new Set([
				G.clay,
				G.dirt,
				G.farmland,
				G.grass_block,
				G.gravel,
				G.muck,
				G.sand,
				G.snow,
				G.snow,
				G.soul_sand,
			]);
			super(e, 1, t, n),
				(this.blockConversions = {}),
				(this.blockConversions = {
					[G.grass_block.id]: G.dirt_path.defaultState,
					[G.dirt.id]: G.dirt_path.defaultState,
					[G.coarse_dirt.id]: G.dirt_path.defaultState,
					[G.podzol.id]: G.dirt_path.defaultState,
				});
		}
		canHarvestBlock(e) {
			return e == G.snow ? !0 : e == G.snow_block;
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			return Gg(e, t, n, r, i, this.blockConversions);
		}
	},
	e_ = class e extends A {
		constructor(e) {
			super(), (this.lines = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketUpdateSign`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `pos`, kind: `message`, T: of },
				{ no: 2, name: `lines`, kind: `scalar`, T: 9, repeated: !0 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	t_ = class extends hf {
		constructor(...e) {
			super(...e),
				(this.name = `sign`),
				(this.signText = [``, ``, ``, ``]),
				(this.lineBeingEdited = -1),
				(this.isEditable = !0);
		}
		writeToNBT(e) {
			super.writeToNBT(e);
			for (let t = 0; t < 4; ++t) {
				let n = JSON.stringify({ text: this.signText[t] });
				e[`Text${t}`] = M.string(n);
			}
		}
		readFromNBT(e) {
			super.readFromNBT(e);
			let t = 0;
			e.Text4 && (t = 1);
			for (let n = 0; n < 4; ++n) {
				let r = e[`Text${n + t}`];
				try {
					this.signText[n] = JSON.parse(r).text;
				} catch {
					this.signText[n] = `error loading text`;
				}
			}
		}
		getDescriptionPacket() {
			return new e_({
				pos: this.pos.toProto(),
				lines: this.signText.map((e) => e || ``),
			});
		}
		func_183000_F() {
			return !0;
		}
		getIsEditable() {
			return this.isEditable;
		}
		setEditable(e) {
			(this.isEditable = e), e || (this.player = null);
		}
		setPlayer(e) {
			this.player = e;
		}
		getPlayer() {
			return this.player;
		}
		executeCommand(e) {
			return !0;
		}
	},
	n_ = class extends Wu {
		constructor(e) {
			super(`${e}_sign`), (this.type = e);
		}
		applyCopiedText(e, t) {
			let n = t.data?.signText;
			if (!Array.isArray(n) || !n.some((e) => e)) return !1;
			for (let e of n) if (typeof e != `string` || e.length >= 19) return !1;
			for (let t = 0; t < 4; ++t) e.signText[t] = n[t] ?? ``;
			return e.markDirty(), !0;
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			if (i == F.DOWN) return !1;
			if (n.getBlockState(r).getBlock().material.isSolid()) {
				if (
					((r = r.offset(i)),
					!t.canPlayerEdit(r, i, e) || !G.oak_sign.canPlaceBlockAt(n, r))
				)
					return !1;
				if (n.isClient)
					return (
						t.abilities.creative || --e.stackSize,
						n.playPlaceSoundAtPositionClientSidePredicted(
							G.fromName(this.type + `_sign`).sound,
							r.toVec3(),
							t,
						),
						!0
					);
				{
					if (i == F.UP) {
						let e = (t.yaw / Math.PI) * 180,
							i = Math.floor(((360 - e) * 16) / 360 + 0.5) & 15;
						n.setBlockState(
							r,
							G.fromName(this.type + `_sign`).defaultState.withState(
								`rotation`,
								i,
							),
							3,
						);
					} else
						n.setBlockState(
							r,
							G.fromName(this.type + `_wall_sign`).defaultState.withState(
								`facing`,
								i,
							),
							3,
						);
					n.playPlaceSoundAtPositionClientSidePredicted(
						G.fromName(this.type + `_sign`).sound,
						r.toVec3(),
						t,
					),
						t.abilities.creative || --e.stackSize;
					let a = n.getTileEntity(r);
					if (a instanceof t_) {
						let i = a;
						this.applyCopiedText(i, e)
							? n.markTileEntityForUpdate(r)
							: im.setTileEntityNBT(n, t, r, e) || t.openEditSign(i);
					}
					return !0;
				}
			} else return !1;
		}
	},
	r_ = class extends im {
		constructor(e) {
			super(e);
		}
		canMergeDouble() {
			return !(this.block instanceof em) || this.block.supportsDouble();
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			if (e.stackSize == 0 || !t.canPlayerEdit()) return !1;
			let c = n.getBlockState(r),
				l = c.getProp(`type`);
			if (
				c.getBlock().equals(this.block) &&
				l != `double` &&
				this.canMergeDouble() &&
				((i == F.UP && l == `bottom`) || (i == F.DOWN && l == `top`))
			) {
				let i = this.block.defaultState.withState(`type`, `double`);
				return n.checkNoEntityCollision(i.getCollisionBoundingBox(n, r), t)
					? (n.setBlockState(r, i, 3),
						n.playPlaceSoundAtPositionClientSidePredicted(
							this.block.sound,
							r.toVec3(),
							t,
						),
						t.abilities.creative || --e.stackSize,
						!0)
					: !1;
			}
			return this.tryPlace(e, n, r.offset(i), t)
				? !0
				: super.onItemUse(e, t, n, r, i, a, o, s);
		}
		canPlaceBlockOnSide(e, t, n, r, i) {
			if (this.canMergeDouble()) {
				let r = e.getBlockState(t);
				if (r.getBlock().equals(this.block)) {
					let e = r.getProp(`type`) == `top`;
					if ((n == F.UP && !e) || (n == F.DOWN && e)) return !0;
				}
				if (e.getBlockState(t.offset(n)).getBlock().equals(this.block))
					return !0;
			}
			return super.canPlaceBlockOnSide(e, t, n, r, i);
		}
		tryPlace(e, t, n, r) {
			let i = t.getBlockState(n);
			if (
				i.getBlock().equals(this.block) &&
				this.canMergeDouble() &&
				i.getProp(`type`) != `double`
			) {
				let i = this.block.defaultState.withState(`type`, `double`);
				return (
					t.checkNoEntityCollision(i.getCollisionBoundingBox(t, n), r) &&
						t.setBlockState(n, i, 3) &&
						(t.playPlaceSoundAtPositionClientSidePredicted(
							this.block.sound,
							n.toVec3(),
							r,
						),
						r.abilities.creative || --e.stackSize),
					!0
				);
			}
			return !1;
		}
	},
	i_ = class extends Pg {
		constructor(...e) {
			super(...e), (this.identifier = B.SNOWBALL), (this.type = `snowball`);
		}
		toJSON() {
			return { ...super.toJSON(), type: `$snowball` };
		}
		onImpact(e) {
			gg.fireFromRayTrace(this, this.world, e) &&
				(e.entity != null &&
					e.entity.attackEntityFrom(
						hg.causeThrownDamage(this, this.alQvrtswYJ()),
						0,
					),
				this.world.isServer && this.setDead());
		}
	},
	jue = class extends Lg {
		constructor() {
			super(`snowball`);
		}
		spawnProjectile(e, t) {
			return new i_(e, t);
		}
		getClientSoundPitch() {
			return 0.5;
		}
	},
	a_ = class extends Yd {
		constructor(e, t) {
			super(e, t, 0.6);
		}
	},
	Mue = 4.5,
	Nue = 72e3,
	o_ = class extends jf {
		constructor(e, t) {
			super(e, t), (this.attackDamage = 3 + t.damageVsEntity);
			let n = t.damageVsEntity;
			(this.jabCooldownTicks = 10 + n),
				(this.chargeTireTicks = 300 - n * 24),
				(this.chargeDisengageTicks = this.chargeTireTicks + 60);
		}
		isSpear() {
			return !0;
		}
		getAttackReach() {
			return Mue;
		}
		getMinAttackDistance() {
			return 2;
		}
		getAttackCooldownTicks() {
			return this.jabCooldownTicks;
		}
		getItemUseAction(e) {
			return Bu.CHARGE;
		}
		getMaxItemUseDuration(e) {
			return Nue;
		}
		chargeStage(e) {
			return e < this.chargeTireTicks
				? `engaged`
				: e < this.chargeDisengageTicks
					? `tired`
					: `disengaged`;
		}
		static selectChargeTarget(e, t, n, r, i, a, o) {
			let s = -Math.sin(i),
				c = -Math.cos(i),
				l = null,
				u = 1 / 0;
			for (let i of e) {
				if (i.id === t || i.dead || !(i instanceof vp)) continue;
				let e = i.pos.x - n,
					d = i.pos.z - r,
					f = Math.hypot(e, d);
				f < a ||
					f > o ||
					(f > 0 && (e * s + d * c) / f < 0.5) ||
					(f < u && ((u = f), (l = i)));
			}
			return l;
		}
		heldDisplaySize() {
			return 1;
		}
	},
	s_ = class extends Xp {
		constructor(e) {
			super(e, R.circuits, z.wood);
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		getItemTexture() {
			return this.name;
		}
		useDefaultItemForm() {
			return !1;
		}
		canPlaceOn(e, t) {
			if (qm.doesBlockHaveSolidTopSurface(e, t)) return !0;
			{
				let n = e.getBlockState(t).block;
				return n.type === `glass` || n instanceof om || n instanceof cm;
			}
		}
		static canAttachToWall(e) {
			return e.isFullBlock() || e.type === `glass`;
		}
		canStay(e, t) {
			return this.canPlaceOn(e, t.down());
		}
		canPlaceBlockAt(e, t) {
			return this.canStay(e, t) && super.canPlaceBlockAt(e, t);
		}
		checkForDrop(e, t, n) {
			return this.canStay(e, t)
				? !1
				: (this.dropBlockAsItem(e, t, e.getBlockState(t), 0), e.setAir(t), !0);
		}
		onNeighborBlockChange(e, t, n, r) {
			this.checkForDrop(e, t, n);
		}
		collisionRayTrace(e, t, n, r) {
			let i = 0.1;
			return (
				(this.name === `torch` ||
					this.name === `redstone_torch` ||
					this.name === `soul_torch`) &&
					this.setBlockBounds(0.5 - i, 0, 0.5 - i, 0.6, 0.6, 0.6),
				super.collisionRayTrace(e, t, n, r)
			);
		}
		getFlameParticle() {
			return this.name.startsWith(`soul_`) ? L.SOUL_FIRE_FLAME : L.FLAME;
		}
		randomDisplayTick(e, t, n) {
			let r = t.x + 0.5,
				i = t.y + 0.7,
				a = t.z + 0.5;
			e.spawnParticle(L.SMOKE_NORMAL, r, i, a, 0, 0, 0, null),
				e.spawnParticle(this.getFlameParticle(), r, i, a, 0, 0, 0, null);
		}
	},
	c_ = class extends Wu {
		constructor(e) {
			super(e);
		}
		getBlockForm() {
			return G.fromName(this.name);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			if (i == F.DOWN) return !1;
			if (n.getBlockState(r).getBlock().material.isSolid()) {
				if (
					((r = r.offset(i)),
					!t.canPlayerEdit(r, i, e) || !this.canPlaceTorchAt(n, r, i))
				)
					return !1;
				if (n.canBlockBePlaced(n.getBlockState(r), r, !1, t)) {
					if (i == F.UP) n.setBlockState(r, G.fromName(this.name).defaultState);
					else if (i != F.DOWN) {
						let e =
							this.name === `redstone_torch`
								? `redstone_wall_torch`
								: this.name === `soul_torch`
									? `soul_wall_torch`
									: `wall_torch`;
						n.setBlockState(
							r,
							G.fromName(e).defaultState.withState(`facing`, i),
							3,
						);
					}
					return (
						n.playPlaceSoundAtPositionClientSidePredicted(
							G.fromName(this.name).sound,
							r.toVec3(),
							t,
						),
						t.abilities.creative || --e.stackSize,
						!0
					);
				} else return !1;
			} else return !1;
		}
		canPlaceTorchAt(e, t, n) {
			return n == F.UP
				? G.torch.canPlaceBlockAt(e, t)
				: s_.canAttachToWall(e.getBlock(t.offset(n.getOpposite())));
		}
	},
	Pue = class extends Wu {
		constructor() {
			super(`writable_book`), (this.maxStackSize = 1);
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(e, t, n) {
			return t.isClient && n.openBook(e, !0), e;
		}
	},
	Fue = class extends Wu {
		constructor() {
			super(`written_book`);
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(e, t, n) {
			return t.isClient && n.openBook(e, !1), e;
		}
	},
	Iue = class extends tf {
		constructor(e, t, n) {
			super(e), (this.effect = t), (this.thrower = n), (this.cancelled = !1);
		}
	},
	l_ = class extends Pg {
		constructor(e, t, n) {
			super(e, t),
				(this.identifier = B.POTION),
				(this.type = `potion`),
				n && (this.potionDamage = n);
		}
		ieJQtPWKEnuwmUZJXv() {
			return 0.05;
		}
		BHmZTkhfEuD() {
			return 0.5;
		}
		TmVHyvqUvrKbi() {
			return -20;
		}
		mtlArrJfkWmaTct(e) {
			(this.potionDamage ??= new U(W.potion, 1, 0)),
				this.potionDamage.setItemDamage(e);
		}
		ExgSxUGHCZZEDYS() {
			return (
				(this.potionDamage ??= new U(W.potion, 1, 0)),
				this.potionDamage.getMetadata()
			);
		}
		onImpact(e) {
			if (gg.fireFromRayTrace(this, this.world, e) && !this.world.isClient) {
				let t = W.potion.getEffects(this.potionDamage);
				if (t != null && t.length > 0) {
					let n = this.getEntityBoundingBox()
							.clone()
							.expandByVector(new E(4, 2, 4)),
						r = this.world.getEntitiesWithinAABB(null, n);
					if (r.length > 0)
						for (let n of r) {
							if (!(n instanceof vp)) continue;
							let r = this.getDistanceSqToEntity(n);
							if (r < 16) {
								let i = 1 - Math.sqrt(r) / 4;
								n == e.entity && (i = 1);
								for (let e of t) {
									let t = e.getPotionID();
									if (qd.potionTypes[t].isInstant())
										qd.potionTypes[t].affectEntity(
											this,
											this.thrower,
											n,
											e.getAmplifier(),
											i,
										);
									else {
										let r = (0, N.toInteger)(i * e.getDuration() + 0.5);
										if (r > 20) {
											let i = new Jd(t, r, e.getAmplifier()),
												a = new Iue(n, i, this.thrower ?? null);
											this.world.handleEvent(a),
												a.cancelled || n.addPotionEffect(i);
										}
									}
								}
							}
						}
				}
				this.world.playSoundAtPosition(`game.potion.smash`, 1, 1, this.pos);
				let n = t ?? [];
				if (n.some((e) => qd.potionTypes[e.getPotionID()].isInstant()))
					this.world.spawnParticleForced(
						L.SPELL_INSTANT,
						this.pos.x,
						this.pos.y,
						this.pos.z,
						0.5,
						0.5,
						0.5,
						0.08,
						40,
					);
				else {
					let e = hp.calcPotionLiquidColor(n),
						t = (e >> 16) & 255,
						r = (e >> 8) & 255,
						i = e & 255;
					this.world.spawnParticleForced(
						L.SPELL,
						this.pos.x,
						this.pos.y,
						this.pos.z,
						0.5,
						0.5,
						0.5,
						0.08,
						40,
						t,
						r,
						i,
					);
				}
				this.setDead();
			}
		}
	},
	u_ = class e extends Wu {
		static {
			this.SUB_ITEMS_CACHE = new Map();
		}
		constructor(e) {
			super(e),
				(this.effectCache = new Map()),
				(this.maxStackSize = 1),
				this.setHasSubtypes(!0),
				this.setMaxDamage(0);
		}
		getTextureName(t) {
			return e.isSplash(t.getMetadata()) ? `splash_potion` : `potion`;
		}
		getRenderLayers(e) {
			let t = this.getTextureName(e);
			return [
				{
					texture: `potion_overlay`,
					tint: this.getColorFromDamage(e.getMetadata()),
				},
				{ texture: t },
			];
		}
		getEffects(e) {
			if (e instanceof U)
				if (e.hasTagCompound() && e.getTagCompound().CustomPotionEffects) {
					let t = [],
						n = e.getTagCompound().CustomPotionEffects;
					for (let e = 0; e < n.length; ++e) {
						let r = n[e],
							i = Jd.readCustomPotionEffectFromNBT(r);
						i != null && t.push(i);
					}
					return t;
				} else {
					let t = this.effectCache.get(e.getMetadata());
					return (
						t ??
							((t = hp.getPotionEffects(e.getMetadata(), !1)),
							this.effectCache.set(e.getMetadata(), t)),
						t ?? []
					);
				}
			else {
				let t = this.effectCache.get(e);
				return (
					t ?? ((t = hp.getPotionEffects(e, !1)), this.effectCache.set(e, t)),
					t ?? []
				);
			}
		}
		onItemUseFinish(e, t, n) {
			if ((n.abilities.creative || --e.stackSize, !t.isClient)) {
				let t = this.getEffects(e);
				if (t != null) for (let e of t) n.addPotionEffect(e.clone());
			}
			if (!n.abilities.creative) {
				if (e.stackSize <= 0) return new U(W.glass_bottle);
				n.inventory.addItemStackToInventory(new U(W.glass_bottle));
			}
			return e;
		}
		getMaxItemUseDuration(e) {
			return 32;
		}
		getItemUseAction(e) {
			return Bu.DRINK;
		}
		onItemRightClick(t, n, r) {
			return e.isSplash(t.getMetadata())
				? (r.abilities.creative || --t.stackSize,
					n.playSoundAtEntity(
						r,
						`random.bow`,
						0.5,
						0.4 / (Math.random() * 0.4 + 0.8),
					),
					n.isClient || n.spawnEntityInWorld(new l_(n, r, t)),
					t)
				: (r.setItemInUse(t, this.getMaxItemUseDuration(t)), t);
		}
		static isSplash(e) {
			return (e & 16384) != 0;
		}
		getColorFromDamage(e) {
			return hp.getLiquidColor(e, !1);
		}
		isEffectInstant(e) {
			let t = this.getEffects(e);
			if (t != null && t.length != 0) {
				for (let e of t)
					if (qd.potionTypes[e.getPotionID()].isInstant()) return !0;
				return !1;
			} else return !1;
		}
		getDisplayName(t) {
			if (t.getMetadata() == 0) return `Water Bottle`;
			{
				let n = ``;
				e.isSplash(t.getMetadata()) && (n = `Splash `);
				let r = W.potion.getEffects(t);
				if (r != null && r.length > 0) {
					let e = r[0].getEffectName();
					return n + e + ` Potion`;
				} else return `Potion`;
			}
		}
		hasEffect(e) {
			let t = this.getEffects(e);
			return t != null && t.length > 0;
		}
		getSubItems(t, n) {
			if (
				(super.getSubItems(t, n),
				n.push(new U(t, 1, 0)),
				e.SUB_ITEMS_CACHE.size == 0)
			)
				for (let t = 0; t <= 15; ++t)
					for (let n = 0; n <= 1; ++n) {
						let r;
						r = n == 0 ? t | 8192 : t | 16384;
						for (let t = 0; t <= 2; ++t) {
							let n = r;
							t != 0 && (t == 1 ? (n = r | 32) : t == 2 && (n = r | 64));
							let i = hp.getPotionEffects(n, !1);
							i != null && i.length > 0 && e.SUB_ITEMS_CACHE.set(i, n);
						}
					}
			for (let [, r] of e.SUB_ITEMS_CACHE.entries()) n.push(new U(t, 1, r));
		}
	},
	d_ = class extends _m {
		constructor(e, t, n, r) {
			super(e),
				(this.identifier = B.ARMOR_STAND),
				(this.type = `armor_stand`),
				this.setSize(0.5, 1.975),
				t !== void 0 &&
					n !== void 0 &&
					r !== void 0 &&
					this.setPosition(t, n, r);
		}
		getInventory() {
			return [
				this.getEquipmentInSlot(1),
				this.getEquipmentInSlot(2),
				this.getEquipmentInSlot(3),
				this.getEquipmentInSlot(4),
			];
		}
		ElOYDqhaCq() {
			return !1;
		}
		muQkUWGEGwV() {
			return !1;
		}
		aAYkEYYzCqiHDnTDn(e) {}
		TVFiYVEBoOChKG() {
			return null;
		}
		hasTouchInteraction() {
			return !0;
		}
		interactFirst(e) {
			return this.ItTWCVwuyG(e, new E(this.pos.x, this.pos.y + 1, this.pos.z));
		}
		ItTWCVwuyG(e, t) {
			if (!this.world.isServer || e.isSpectator()) return !0;
			let n = e.elmDePoONVgMrBMTkKwGuY();
			if (n != null && n.stackSize > 0) {
				if (n.getItem()?.name === `name_tag` && n.hasDisplayName())
					return (
						this.GQMIEHPnSrQYtKul(n.getDisplayName()),
						this.cyjichQhFNiEVgNyT(),
						!e.abilities.creative &&
							--n.stackSize <= 0 &&
							e.inventory.setInventorySlotContents(
								e.inventory.currentItem,
								null,
							),
						!0
					);
				let t = n.getItem(),
					r = t instanceof Cf ? t.armorType + 1 : +(t?.name === `player_head`),
					i = this.getEquipmentInSlot(r),
					a = n.clone();
				return (
					(a.stackSize = 1),
					this.setCurrentItemOrArmor(r, a),
					e.abilities.creative ||
						(--n.stackSize <= 0 &&
							e.inventory.setInventorySlotContents(
								e.inventory.currentItem,
								null,
							),
						i != null && this.SWBXDMTbQPpZCKTcYY(e, i)),
					!0
				);
			}
			let r = this.PXStLZAdYuACWpHTa(t.y - this.pos.y),
				i = this.getEquipmentInSlot(r);
			return (
				(i ??= ((r = 0), this.getEquipmentInSlot(0))),
				i != null &&
					(this.setCurrentItemOrArmor(r, null), this.SWBXDMTbQPpZCKTcYY(e, i)),
				!0
			);
		}
		PXStLZAdYuACWpHTa(e) {
			return e >= 1.5 ? 1 : e >= 0.9 ? 2 : e >= 0.5 ? 3 : 4;
		}
		SWBXDMTbQPpZCKTcYY(e, t) {
			e.inventory.addItemStackToInventory(t) || this.entityDropItem(t, 0);
		}
		attackEntityFrom(e, t) {
			if (!this.world.isServer || this.dead || this.isEntityInvulnerable(e))
				return !1;
			let n = e.getEntity(),
				r = n instanceof pg && n.abilities.creative;
			return (
				!r && !e.isExplosion() && this.entityDropItem(new U(W.armor_stand), 0),
				r || this.EXlHcyLJggTl(),
				this.setDead(),
				!0
			);
		}
		EXlHcyLJggTl() {
			for (let e = 0; e <= 4; ++e) {
				let t = this.getEquipmentInSlot(e);
				t != null &&
					(this.entityDropItem(t, 0), this.setCurrentItemOrArmor(e, null));
			}
		}
	},
	Lue = class extends Wu {
		onItemUse(e, t, n, r, i, a, o, s) {
			if (i === F.DOWN) return !1;
			let c = (e) => {
					let t = n.getBlockState(e).getBlock();
					return t === G.air || t.isReplaceable;
				},
				l = c(r) ? r : r.offset(i),
				u = l.up();
			if (!c(l) || !c(u)) return !1;
			let d = new rr(
				new E(l.getX(), l.getY(), l.getZ()),
				new E(l.getX() + 1, l.getY() + 2, l.getZ() + 1),
			);
			if (n.getEntitiesWithinAABB(null, d).length > 0) return !1;
			if (n.isServer) {
				let e = l.getX() + 0.5,
					r = l.getY(),
					i = l.getZ() + 0.5,
					a = new d_(n, e, r, i),
					o = Math.PI / 4,
					s = Math.round(t.yaw / o) * o;
				a.setLocationAndAngles(e, r, i, s, 0), n.spawnEntityInWorld(a);
			}
			return t.abilities.creative || --e.stackSize, !0;
		}
	};
function f_(e) {
	return vee(e);
}

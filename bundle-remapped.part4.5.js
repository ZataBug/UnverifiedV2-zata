var RJe = n(() => {
		kQ();
	}),
	zJe = r({
		NIL: () => e$,
		parse: () => RQ,
		stringify: () => AQ,
		v1: () => bJe,
		v3: () => ZQ,
		v4: () => AJe,
		v5: () => $Q,
		validate: () => OQ,
		version: () => LJe,
	}),
	BJe = n(() => {
		xJe(), kJe(), jJe(), FJe(), IJe(), RJe(), kQ(), NQ(), zQ();
	}),
	VJe = i((e) => {
		var n =
			(e && e.__assign) ||
			function () {
				return (
					(n =
						Object.assign ||
						function (e) {
							for (var t, n = 1, r = arguments.length; n < r; n++)
								for (var i in ((t = arguments[n]), t))
									Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
							return e;
						}),
					n.apply(this, arguments)
				);
			};
		Object.defineProperty(e, "__esModule", { value: !0 });
		var r = (BJe(), t(zJe));
		e.default = (function () {
			function e() {}
			return (
				(e.prototype.generateEventId = function () {
					return (0, r.v4)();
				}),
				(e.prototype.createImpressionEvent = function (e, t, r, i, a, o) {
					var s = this.createBaseEvent(e, t, r, i, a);
					return o ? n(n({}, s), { variant: o }) : s;
				}),
				(e.prototype.createBaseEvent = function (e, t, n, r, i) {
					return {
						eventType: r,
						eventId: this.generateEventId(),
						context: e,
						enabled: t,
						featureName: n,
						impressionData: i,
					};
				}),
				e
			);
		})();
	}),
	t$ = i((e) => {
		var t =
				(e && e.__extends) ||
				(function () {
					var e = function (t, n) {
						return (
							(e =
								Object.setPrototypeOf ||
								({ __proto__: [] } instanceof Array &&
									function (e, t) {
										e.__proto__ = t;
									}) ||
								function (e, t) {
									for (var n in t)
										Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
								}),
							e(t, n)
						);
					};
					return function (t, n) {
						if (typeof n != `function` && n !== null)
							throw TypeError(
								`Class extends value ` +
									String(n) +
									` is not a constructor or null`,
							);
						e(t, n);
						function r() {
							this.constructor = t;
						}
						t.prototype =
							n === null
								? Object.create(n)
								: ((r.prototype = n.prototype), new r());
					};
				})(),
			n =
				(e && e.__assign) ||
				function () {
					return (
						(n =
							Object.assign ||
							function (e) {
								for (var t, n = 1, r = arguments.length; n < r; n++)
									for (var i in ((t = arguments[n]), t))
										Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
								return e;
							}),
						n.apply(this, arguments)
					);
				},
			r =
				(e && e.__awaiter) ||
				function (e, t, n, r) {
					function i(e) {
						return e instanceof n
							? e
							: new n(function (t) {
									t(e);
								});
					}
					return new (n ||= Promise)(function (n, a) {
						function o(e) {
							try {
								c(r.next(e));
							} catch (e) {
								a(e);
							}
						}
						function s(e) {
							try {
								c(r.throw(e));
							} catch (e) {
								a(e);
							}
						}
						function c(e) {
							e.done ? n(e.value) : i(e.value).then(o, s);
						}
						c((r = r.apply(e, t || [])).next());
					});
				},
			i =
				(e && e.__generator) ||
				function (e, t) {
					var n = {
							label: 0,
							sent: function () {
								if (a[0] & 1) throw a[1];
								return a[1];
							},
							trys: [],
							ops: [],
						},
						r,
						i,
						a,
						o;
					return (
						(o = { next: s(0), throw: s(1), return: s(2) }),
						typeof Symbol == `function` &&
							(o[Symbol.iterator] = function () {
								return this;
							}),
						o
					);
					function s(e) {
						return function (t) {
							return c([e, t]);
						};
					}
					function c(o) {
						if (r) throw TypeError(`Generator is already executing.`);
						for (; n; )
							try {
								if (
									((r = 1),
									i &&
										(a =
											o[0] & 2
												? i.return
												: o[0]
													? i.throw || ((a = i.return) && a.call(i), 0)
													: i.next) &&
										!(a = a.call(i, o[1])).done)
								)
									return a;
								switch (((i = 0), a && (o = [o[0] & 2, a.value]), o[0])) {
									case 0:
									case 1:
										a = o;
										break;
									case 4:
										return n.label++, { value: o[1], done: !1 };
									case 5:
										n.label++, (i = o[1]), (o = [0]);
										continue;
									case 7:
										(o = n.ops.pop()), n.trys.pop();
										continue;
									default:
										if (
											((a = n.trys), !(a = a.length > 0 && a[a.length - 1])) &&
											(o[0] === 6 || o[0] === 2)
										) {
											n = 0;
											continue;
										}
										if (o[0] === 3 && (!a || (o[1] > a[0] && o[1] < a[3]))) {
											n.label = o[1];
											break;
										}
										if (o[0] === 6 && n.label < a[1]) {
											(n.label = a[1]), (a = o);
											break;
										}
										if (a && n.label < a[2]) {
											(n.label = a[2]), n.ops.push(o);
											break;
										}
										a[2] && n.ops.pop(), n.trys.pop();
										continue;
								}
								o = t.call(e, n);
							} catch (e) {
								(o = [6, e]), (i = 0);
							} finally {
								r = a = 0;
							}
						if (o[0] & 5) throw o[1];
						return { value: o[0] ? o[1] : void 0, done: !0 };
					}
				},
			a =
				(e && e.__spreadArray) ||
				function (e, t, n) {
					if (n || arguments.length === 2)
						for (var r = 0, i = t.length, a; r < i; r++)
							(a || !(r in t)) &&
								((a ||= Array.prototype.slice.call(t, 0, r)), (a[r] = t[r]));
					return e.concat(a || Array.prototype.slice.call(t));
				};
		Object.defineProperty(e, "__esModule", { value: !0 }),
			(e.InMemoryStorageProvider =
				e.LocalStorageProvider =
				e.UnleashClient =
				e.resolveFetch =
				e.EVENTS =
					void 0);
		var o = hJe(),
			s = gJe(),
			c = _Je();
		e.InMemoryStorageProvider = c.default;
		var l = vJe();
		e.LocalStorageProvider = l.default;
		var u = VJe(),
			d = SQ(),
			f = [`userId`, `sessionId`, `remoteAddress`];
		e.EVENTS = {
			INIT: `initialized`,
			ERROR: `error`,
			READY: `ready`,
			UPDATE: `update`,
			IMPRESSION: `impression`,
			SENT: `sent`,
		};
		var p = { IS_ENABLED: `isEnabled`, GET_VARIANT: `getVariant` },
			m = { name: `disabled`, enabled: !1 },
			h = `repo`;
		(e.resolveFetch = function () {
			try {
				if (typeof window < `u` && `fetch` in window) return fetch.bind(window);
				if (`fetch` in globalThis) return fetch.bind(globalThis);
			} catch (e) {
				console.error(`Unleash failed to resolve "fetch"`, e);
			}
		}),
			(e.UnleashClient = (function (o) {
				t(g, o);
				function g(t) {
					var r = t.storageProvider,
						i = t.url,
						a = t.clientKey,
						d = t.disableRefresh,
						f = d === void 0 ? !1 : d,
						p = t.refreshInterval,
						m = p === void 0 ? 30 : p,
						h = t.metricsInterval,
						g = h === void 0 ? 30 : h,
						_ = t.disableMetrics,
						v = _ === void 0 ? !1 : _,
						y = t.appName,
						b = t.environment,
						ee = b === void 0 ? `default` : b,
						te = t.context,
						ne = t.fetch,
						re = ne === void 0 ? (0, e.resolveFetch)() : ne,
						x = t.bootstrap,
						ie = t.bootstrapOverride,
						ae = ie === void 0 ? !0 : ie,
						oe = t.headerName,
						se = oe === void 0 ? `Authorization` : oe,
						ce = t.customHeaders,
						le = ce === void 0 ? {} : ce,
						ue = t.impressionDataAll,
						de = ue === void 0 ? !1 : ue,
						fe = t.usePOSTrequests,
						pe = fe === void 0 ? !1 : fe,
						me = o.call(this) || this;
					if (
						((me.toggles = []),
						(me.etag = ``),
						(me.readyEventEmitted = !1),
						(me.usePOSTrequests = !1),
						(me.started = !1),
						!i)
					)
						throw Error(`url is required`);
					if (!a) throw Error(`clientKey is required`);
					if (!y) throw Error(`appName is required.`);
					return (
						(me.eventsHandler = new u.default()),
						(me.impressionDataAll = de),
						(me.toggles = x && x.length > 0 ? x : []),
						(me.url = i instanceof URL ? i : new URL(i)),
						(me.clientKey = a),
						(me.headerName = se),
						(me.customHeaders = le),
						(me.storage =
							r || (typeof window < `u` ? new l.default() : new c.default())),
						(me.refreshInterval = f ? 0 : m * 1e3),
						(me.context = n({ appName: y, environment: ee }, te)),
						(me.usePOSTrequests = pe),
						(me.ready = new Promise(function (t) {
							me.init()
								.then(t)
								.catch(function (n) {
									console.error(n), me.emit(e.EVENTS.ERROR, n), t();
								});
						})),
						re ||
							console.error(
								`Unleash: You must either provide your own "fetch" implementation or run in an environment where "fetch" is available.`,
							),
						(me.fetch = re),
						(me.bootstrap = x && x.length > 0 ? x : void 0),
						(me.bootstrapOverride = ae),
						(me.metrics = new s.default({
							onError: me.emit.bind(me, e.EVENTS.ERROR),
							onSent: me.emit.bind(me, e.EVENTS.SENT),
							appName: y,
							metricsInterval: g,
							disableMetrics: v,
							url: me.url,
							clientKey: a,
							fetch: re,
							headerName: se,
							customHeaders: le,
						})),
						me
					);
				}
				return (
					(g.prototype.getAllToggles = function () {
						return a([], this.toggles, !0);
					}),
					(g.prototype.isEnabled = function (t) {
						var n = this.toggles.find(function (e) {
								return e.name === t;
							}),
							r = n ? n.enabled : !1;
						if (
							(this.metrics.count(t, r),
							n?.impressionData || this.impressionDataAll)
						) {
							var i = this.eventsHandler.createImpressionEvent(
								this.context,
								r,
								t,
								p.IS_ENABLED,
								n?.impressionData ?? void 0,
							);
							this.emit(e.EVENTS.IMPRESSION, i);
						}
						return r;
					}),
					(g.prototype.fjbDoLijCt = function (t) {
						var n = this.toggles.find(function (e) {
								return e.name === t;
							}),
							r = n?.enabled || !1,
							i = n ? n.variant : m;
						if (
							(i.name && this.metrics.countVariant(t, i.name),
							this.metrics.count(t, r),
							n?.impressionData || this.impressionDataAll)
						) {
							var a = this.eventsHandler.createImpressionEvent(
								this.context,
								r,
								t,
								p.GET_VARIANT,
								n?.impressionData ?? void 0,
								i.name,
							);
							this.emit(e.EVENTS.IMPRESSION, a);
						}
						return i;
					}),
					(g.prototype.updateContext = function (t) {
						return r(this, void 0, void 0, function () {
							var r,
								a = this;
							return i(this, function (i) {
								switch (i.label) {
									case 0:
										return (
											(t.appName || t.environment) &&
												console.warn(
													`appName and environment are static. They can't be updated with updateContext.`,
												),
											(r = {
												environment: this.context.environment,
												appName: this.context.appName,
												sessionId: this.context.sessionId,
											}),
											(this.context = n(n({}, r), t)),
											this.timerRef || this.readyEventEmitted
												? [4, this.fetchToggles()]
												: [3, 2]
										);
									case 1:
										return i.sent(), [3, 4];
									case 2:
										return this.started
											? [
													4,
													new Promise(function (t) {
														var n = function () {
															a.fetchToggles().then(function () {
																a.off(e.EVENTS.READY, n), t();
															});
														};
														a.once(e.EVENTS.READY, n);
													}),
												]
											: [3, 4];
									case 3:
										i.sent(), (i.label = 4);
									case 4:
										return [2];
								}
							});
						});
					}),
					(g.prototype.getContext = function () {
						return n({}, this.context);
					}),
					(g.prototype.setContextField = function (e, t) {
						var r, i;
						if (f.includes(e))
							this.context = n(n({}, this.context), ((r = {}), (r[e] = t), r));
						else {
							var a = n(
								n({}, this.context.properties),
								((i = {}), (i[e] = t), i),
							);
							this.context = n(n({}, this.context), { properties: a });
						}
						this.timerRef && this.fetchToggles();
					}),
					(g.prototype.init = function () {
						return r(this, void 0, void 0, function () {
							var t, r;
							return i(this, function (i) {
								switch (i.label) {
									case 0:
										return [4, this.resolveSessionId()];
									case 1:
										return (
											(t = i.sent()),
											(this.context = n({ sessionId: t }, this.context)),
											(r = this),
											[4, this.storage.get(h)]
										);
									case 2:
										return (
											(r.toggles = i.sent() || []),
											this.bootstrap &&
											(this.bootstrapOverride || this.toggles.length === 0)
												? [4, this.storage.save(h, this.bootstrap)]
												: [3, 4]
										);
									case 3:
										i.sent(),
											(this.toggles = this.bootstrap),
											this.emit(e.EVENTS.READY),
											(i.label = 4);
									case 4:
										return this.emit(e.EVENTS.INIT), [2];
								}
							});
						});
					}),
					(g.prototype.start = function () {
						return r(this, void 0, void 0, function () {
							var e,
								t = this;
							return i(this, function (n) {
								switch (n.label) {
									case 0:
										return (
											(this.started = !0),
											this.timerRef
												? (console.error(
														`Unleash SDK has already started, if you want to restart the SDK you should call client.stop() before starting again.`,
													),
													[2])
												: [4, this.ready]
										);
									case 1:
										return (
											n.sent(),
											this.metrics.start(),
											(e = this.refreshInterval),
											[4, this.fetchToggles()]
										);
									case 2:
										return (
											n.sent(),
											e > 0 &&
												(this.timerRef = setInterval(function () {
													return t.fetchToggles();
												}, e)),
											[2]
										);
								}
							});
						});
					}),
					(g.prototype.stop = function () {
						(this.timerRef &&= (clearInterval(this.timerRef), void 0)),
							this.metrics.stop();
					}),
					(g.prototype.resolveSessionId = function () {
						return r(this, void 0, void 0, function () {
							var e;
							return i(this, function (t) {
								switch (t.label) {
									case 0:
										return this.context.sessionId
											? [2, this.context.sessionId]
											: [3, 1];
									case 1:
										return [4, this.storage.get(`sessionId`)];
									case 2:
										return (
											(e = t.sent()),
											e
												? [3, 4]
												: ((e = Math.floor(Math.random() * 1e9)),
													[4, this.storage.save(`sessionId`, e)])
										);
									case 3:
										t.sent(), (t.label = 4);
									case 4:
										return [2, e];
								}
							});
						});
					}),
					(g.prototype.getHeaders = function () {
						var e,
							t =
								((e = {}),
								(e[this.headerName] = this.clientKey),
								(e.Accept = `application/json`),
								(e[`Content-Type`] = `application/json`),
								(e[`If-None-Match`] = this.etag),
								e);
						return (
							Object.entries(this.customHeaders)
								.filter(d.notNullOrUndefined)
								.forEach(function (e) {
									var n = e[0];
									return (t[n] = e[1]);
								}),
							t
						);
					}),
					(g.prototype.storeToggles = function (t) {
						return r(this, void 0, void 0, function () {
							return i(this, function (n) {
								switch (n.label) {
									case 0:
										return (
											(this.toggles = t),
											this.emit(e.EVENTS.UPDATE),
											[4, this.storage.save(h, t)]
										);
									case 1:
										return n.sent(), [2];
								}
							});
						});
					}),
					(g.prototype.fetchToggles = function () {
						return r(this, void 0, void 0, function () {
							var t, n, r, a, o, s, c;
							return i(this, function (i) {
								switch (i.label) {
									case 0:
										if (!this.fetch) return [3, 8];
										i.label = 1;
									case 1:
										return (
											i.trys.push([1, 7, , 8]),
											(t = this.usePOSTrequests),
											(n = t
												? this.url
												: (0, d.urlWithContextAsQuery)(this.url, this.context)),
											(r = t ? `POST` : `GET`),
											(a = t
												? JSON.stringify({ context: this.context })
												: void 0),
											[
												4,
												this.fetch(n.toString(), {
													method: r,
													cache: `no-cache`,
													headers: this.getHeaders(),
													body: a,
												}),
											]
										);
									case 2:
										return (
											(o = i.sent()),
											o.ok && o.status !== 304
												? ((this.etag = o.headers.get(`ETag`) || ``),
													[4, o.json()])
												: [3, 5]
										);
									case 3:
										return (s = i.sent()), [4, this.storeToggles(s.toggles)];
									case 4:
										return (
											i.sent(),
											!this.bootstrap &&
												!this.readyEventEmitted &&
												(this.emit(e.EVENTS.READY),
												(this.readyEventEmitted = !0)),
											[3, 6]
										);
									case 5:
										!o.ok &&
											o.status !== 304 &&
											(console.error(
												`Unleash: Fetching feature toggles did not have an ok response`,
											),
											this.emit(e.EVENTS.ERROR, {
												type: `HttpError`,
												code: o.status,
											})),
											(i.label = 6);
									case 6:
										return [3, 8];
									case 7:
										return (
											(c = i.sent()),
											console.error(
												`Unleash: unable to fetch feature toggles`,
												c,
											),
											this.emit(e.EVENTS.ERROR, c),
											[3, 8]
										);
									case 8:
										return [2];
								}
							});
						});
					}),
					g
				);
			})(o.TinyEmitter));
	}),
	HJe = t$(),
	UJe = `adblock-detector`,
	WJe = `guest-rewarded-ads-off`,
	GJe = () => `https://unleash.${l}/api/frontend`,
	KJe = () =>
		`*:production.79100a6984348870a017b17512833dc33326e4a41541cfc1ad4d911e`,
	qJe = class extends HJe.UnleashClient {
		firstSettle;
		fetched = !1;
		firstFetch;
		constructor() {
			super({
				url: GJe(),
				clientKey: KJe(),
				refreshInterval: 180,
				appName: `default`,
				metricsInterval: 600,
			}),
				(this.firstSettle = new Promise((e) => {
					this.on(`ready`, () => e()), this.on(`error`, () => e());
				})),
				(this.firstFetch = new Promise((e) => {
					this.on(`ready`, () => {
						(this.fetched = !0), e();
					});
				}));
		}
		whenReady() {
			return this.firstSettle;
		}
		hasFetchedFlags() {
			return this.fetched;
		}
		whenFlagsFetched() {
			return this.firstFetch;
		}
	},
	n$ = 0;
function JJe() {
	n$++;
}
function r$() {
	return n$;
}
var YJe = { id: `banner-container`, width: 320, height: 50 },
	i$ = `title-banner-container`,
	XJe = { id: i$, width: 320, height: 50 },
	a$ = { id: i$, width: 728, height: 90 },
	o$ = Promise.resolve();
function ZJe(e) {
	o$ = e.catch(() => {});
}
function QJe() {
	return o$;
}
var s$ = class e {
		static initialized = !1;
		static active = !1;
		static platformId = `mock`;
		static get bridge() {
			return (typeof window < `u` && window.bridge) || null;
		}
		static BRIDGE_SRC =
			`https://bridge.playgama.com/v1/stable/playgama-bridge.js`;
		static bridgeScriptPromise;
		static loadBridgeScript() {
			return typeof document > `u`
				? Promise.resolve(!1)
				: window.bridge
					? Promise.resolve(!0)
					: (e.bridgeScriptPromise ??= new Promise((t) => {
							let n = document.createElement(`script`);
							(n.src = e.BRIDGE_SRC),
								(n.async = !0),
								(n.onload = () => t(!0)),
								(n.onerror = () => t(!1)),
								document.head.appendChild(n);
						}));
		}
		static async init() {
			if (Q.isCrazyGames || Q.isDiscordActivity || Q.isPoki) return;
			await e.loadBridgeScript();
			let t = e.bridge;
			if (!t) {
				S.info(`Playgama bridge script not loaded, skipping initialization`);
				return;
			}
			try {
				await t.initialize(),
					(e.initialized = !0),
					(e.platformId = t.platform.id),
					(e.active = t.platform.id !== `mock`),
					S.info(`Playgama bridge initialized`, {
						platform: t.platform.id,
						language: t.platform.language,
						storage: t.storage.defaultType,
					}),
					e.registerLifecycleHandlers();
			} catch (e) {
				S.error(`Playgama bridge failed to initialize`, e);
			}
		}
		static registerLifecycleHandlers() {
			let t = e.bridge;
			t &&
				(t.platform.on(t.EVENT_NAME.AUDIO_STATE_CHANGED, (e) => {
					kt.mute(!e);
				}),
				t.platform.isAudioEnabled || kt.mute(!0));
		}
		static gameReady() {
			e.initialized &&
				e.bridge?.platform
					.sendMessage(`game_ready`)
					.catch((e) => S.warn(`Playgama game_ready failed`, e));
		}
		static sendMessage(t, n) {
			e.initialized && e.bridge?.platform.sendMessage(t, n).catch(() => {});
		}
		static get language() {
			return e.bridge?.platform.language ?? null;
		}
		static get isInterstitialSupported() {
			return e.active && !!e.bridge?.advertisement.isInterstitialSupported;
		}
		static get isRewardedSupported() {
			return e.active && !!e.bridge?.advertisement.isRewardedSupported;
		}
		static get isBannerSupported() {
			return e.active && !!e.bridge?.advertisement.isBannerSupported;
		}
		static showInterstitial(t) {
			let n = e.bridge;
			return !n || !e.active || !n.advertisement.isInterstitialSupported
				? Promise.resolve()
				: new Promise((e) => {
						n.advertisement.on(n.EVENT_NAME.INTERSTITIAL_STATE_CHANGED, (t) => {
							(t === `closed` || t === `failed`) && e();
						});
						try {
							n.advertisement.showInterstitial(t);
						} catch (t) {
							S.warn(`Playgama interstitial failed`, t), e();
						}
					});
		}
		static showRewarded(t) {
			let n = e.bridge;
			return !n || !e.active || !n.advertisement.isRewardedSupported
				? Promise.resolve(!1)
				: new Promise((e) => {
						let r = !1;
						n.advertisement.on(n.EVENT_NAME.REWARDED_STATE_CHANGED, (t) => {
							t === `rewarded`
								? (r = !0)
								: (t === `closed` || t === `failed`) && e(r);
						});
						try {
							n.advertisement.showRewarded(t);
						} catch (t) {
							S.warn(`Playgama rewarded failed`, t), e(!1);
						}
					});
		}
		static showBanner(t = `bottom`, n) {
			if (e.isBannerSupported)
				try {
					e.bridge?.advertisement.showBanner(t, n);
				} catch (e) {
					S.warn(`Playgama banner failed`, e);
				}
		}
		static hideBanner() {
			e.isBannerSupported && e.bridge?.advertisement.hideBanner();
		}
		static async storageGet(t) {
			let n = e.bridge;
			if (!n || !e.initialized) return null;
			try {
				return await n.storage.get(t);
			} catch (e) {
				return S.warn(`Playgama storage get failed`, e), null;
			}
		}
		static async storageSet(t, n) {
			let r = e.bridge;
			if (!r || !e.initialized) return !1;
			try {
				return await r.storage.set(t, n), !0;
			} catch (e) {
				return S.warn(`Playgama storage set failed`, e), !1;
			}
		}
		static async storageDelete(t) {
			let n = e.bridge;
			if (!n || !e.initialized) return !1;
			try {
				return await n.storage.delete(t), !0;
			} catch (e) {
				return S.warn(`Playgama storage delete failed`, e), !1;
			}
		}
		static get isAuthorizationSupported() {
			return e.active && !!e.bridge?.player.isAuthorizationSupported;
		}
		static get isAuthorized() {
			return !!e.bridge?.player.isAuthorized;
		}
		static get playerId() {
			return e.bridge?.player.id ?? null;
		}
		static get playerName() {
			return e.bridge?.player.name ?? null;
		}
		static async authorize(t = {}) {
			let n = e.bridge;
			if (!n || !e.isAuthorizationSupported) return !1;
			try {
				return await n.player.authorize(t), !0;
			} catch (e) {
				return S.info(`Playgama authorization failed`, e), !1;
			}
		}
	},
	$Je = {
		site: `miniblox.io`,
		preroll: `miniblox.io_preroll`,
		prerollFb: `miniblox.io_preroll-fb`,
		rewarded: `miniblox.io_video_reward`,
	},
	eYe = {},
	c$ = 1e4,
	tYe = 35e3,
	l$ = `vm-player`;
function nYe(e) {
	try {
		return window.localStorage.getItem(e);
	} catch {
		return null;
	}
}
function u$(e = window.location.hostname) {
	let t = nYe(`adProvider`);
	return t === `aiptag`
		? null
		: (eYe[e.replace(/^www\./, ``)] ?? null) || (t === `prosper` ? $Je : null);
}
function d$(e) {
	let t = window;
	(t.__VM = t.__VM || []), t.__VM.push(e);
}
function rYe(e) {
	let t = document.getElementById(`${l$}-container`);
	if (!t) {
		(t = document.createElement(`div`)), (t.id = `${l$}-container`);
		let e = document.createElement(`div`);
		(e.id = l$), t.appendChild(e), document.body.appendChild(t);
	}
	let n = document.getElementById(l$);
	return (
		(t.style.position = `fixed`),
		(t.style.zIndex = `10000`),
		(t.style.display = `flex`),
		(t.style.alignItems = `center`),
		(t.style.justifyContent = `center`),
		e
			? ((t.style.inset = `0`),
				(t.style.width = ``),
				(t.style.height = ``),
				(t.style.background = `rgba(0, 0, 0, 0.8)`),
				(n.style.width = `min(960px, 100vw)`),
				(n.style.height = `min(540px, 56.25vw)`))
			: ((t.style.inset = ``),
				(t.style.top = `0`),
				(t.style.right = `0`),
				(t.style.left = ``),
				(t.style.bottom = ``),
				(t.style.width = `240px`),
				(t.style.height = `135px`),
				(t.style.background = `transparent`),
				(n.style.width = `100%`),
				(n.style.height = `100%`)),
		(t.style.visibility = `visible`),
		t
	);
}
function iYe() {
	let e = document.getElementById(`${l$}-container`);
	e && (e.style.visibility = `hidden`);
}
function f$(e) {
	d$((t) => {
		Array.from(t.placements ?? []).forEach((n) => {
			n.anyName === e && t.removePlacement(n);
		});
	});
}
function aYe(e, t) {
	return new Promise((n) => {
		let r = !1,
			i,
			a,
			o = (e) => {
				r || ((r = !0), clearTimeout(i), clearTimeout(a), iYe(), n(e));
			},
			s = (e, n) => {
				clearTimeout(i);
				let r = () => {
					clearTimeout(i),
						f$(e),
						n
							? (S.info(`[prosper] ${e} had no ad; trying ${n}`), s(n, void 0))
							: (S.info(`[prosper] no video ad available`), o(!1));
				};
				(i = setTimeout(r, c$)),
					d$((n, s) => {
						let c = s.Placement.PLACEMENT_EVENTS;
						rYe(t.fullscreen),
							s.Config.get(e)
								.activate(l$)
								.videoApi((n) => {
									let s = n.placement(),
										l = (t) => {
											m(), f$(e), o(t);
										},
										u = () => {
											clearTimeout(i),
												(a = setTimeout(() => {
													S.warn(
														`[prosper] failsafe: video never completed, closing player`,
													),
														l(!0);
												}, tYe)),
												t.onShown?.();
										},
										d = () => {
											t.onCompleted?.(), l(!0);
										},
										f = () => l(t.grantOnSkip),
										p = () => {
											m(), r();
										},
										m = () => {
											s.off(c.SLOT_VIDEO_AD_STARTED, u),
												s.off(c.SLOT_VIDEO_ALL_ADS_COMPLETE, d),
												s.off(c.SLOT_VIDEO_AD_SKIPPED, f),
												s.off(c.SLOT_VIDEO_AD_ERROR, p);
										};
									s.on(c.SLOT_VIDEO_AD_STARTED, u),
										s.on(c.SLOT_VIDEO_ALL_ADS_COMPLETE, d),
										s.on(c.SLOT_VIDEO_AD_SKIPPED, f),
										s.on(c.SLOT_VIDEO_AD_ERROR, p);
								});
					});
			};
		s(e.preroll, e.prerollFb);
	});
}
function oYe(e, t = {}) {
	let n = e.rewarded;
	return n
		? new Promise((e) => {
				let r = !1,
					i,
					a = (t) => {
						r || ((r = !0), clearTimeout(i), e(t));
					};
				(i = setTimeout(() => {
					S.info(`[prosper] rewarded ad not ready in time`), a(!1);
				}, c$)),
					d$((e, r) => {
						let o = `${n}-known`;
						r.Config.get(n).display({ body: !0 }).setKnown(o),
							r.Config.getKnown(o).rewardedApi((e) => {
								e.on(`ready`, () => {
									clearTimeout(i), t.onShown?.(), e.show();
								}),
									e.on(`empty`, () => {
										e.clear(), a(!1);
									}),
									e.on(`rewarded`, () => {
										e.clear(), t.onCompleted?.(), a(!0);
									}),
									e.on(`closed`, () => {
										e.clear(), a(!1);
									});
							});
					});
			})
		: Promise.resolve(!1);
}
var p$ = class e {
	game;
	static AD_COOLDOWN_MS = 3 * 6e4;
	static AD_WATCHDOG_MS = 6e4;
	static shouldPlay = !0;
	static FIRST_LOOP_AD_DELAY_MS = 6e4;
	static LOOP_MARGIN_MS = 1e4;
	static NEW_PLAYER_GRACE_MS = e.FIRST_LOOP_AD_DELAY_MS;
	static MOBILE_CRAZYGAMES_LOOP = !0;
	static isLandscape() {
		try {
			return window.matchMedia(`(orientation: landscape)`).matches;
		} catch {
			return !1;
		}
	}
	static smallPlayerOnMobile(e) {
		return e && Q.isMobile && Q.isCrazyGames;
	}
	static loopPeriodMs() {
		return e.AD_COOLDOWN_MS + e.LOOP_MARGIN_MS;
	}
	static firstLoopAdDelayMs(t = Date.now()) {
		let n = e.loopPeriodMs(),
			r = parseInt(localStorage.getItem(`lastAd`) ?? ``, 10),
			i = Number.isFinite(r) ? r + e.cooldownMs + 1e3 - t : 0;
		return Math.min(Math.max(e.FIRST_LOOP_AD_DELAY_MS, i), n);
	}
	static cooldownMs = e.AD_COOLDOWN_MS;
	static adArm = null;
	static applyCadenceConfig(t) {
		if (!t || !Array.isArray(t.arms) || t.arms.length === 0) return;
		let n = (localStorage.getItem(`metrics_id`) ?? ``) + `:` + t.testId,
			r = 0;
		for (let e = 0; e < n.length; e++) r = (r * 31 + n.charCodeAt(e)) | 0;
		let i = Math.abs(r) % 100,
			a = 0;
		for (let n of t.arms)
			if (((a += n.share), i < a)) {
				(e.adArm = n.name),
					(e.cooldownMs = Math.min(
						Math.max(n.cooldownSecs * 1e3, 6e4),
						30 * 6e4,
					)),
					S.info(
						`Ad cadence arm: ${n.name} (cooldown ${Math.round(e.cooldownMs / 1e3)}s)`,
					);
				return;
			}
	}
	constructor(t) {
		(this.game = t),
			We.publicRequest(`/update_status`, void 0)
				.then((t) => {
					(e.shouldPlay = t.status), e.applyCadenceConfig(t.adCadence);
				})
				.catch((e) => {
					S.warn(`Failed to fetch ad status`, e);
				});
	}
	reportAd(t, n) {
		We.publicRequest(
			`/metrics/ad_event`,
			{ kind: t, phase: n, arm: e.adArm ?? void 0 },
			void 0,
			We.optionalAuthToken(),
		).catch(() => {});
	}
	playRewardedAd() {
		return s$.isRewardedSupported
			? (this.reportAd(`rewarded`, `shown`),
				s$
					.showRewarded(`rewarded`)
					.then((e) => (e && this.reportAd(`rewarded`, `completed`), e)))
			: Q.isCrazyGames
				? new Promise((e, t) => {
						let n = {
								adFinished: () => {
									S.info(`Finished rewarded ad`),
										this.reportAd(`rewarded`, `completed`),
										e(!0);
								},
								adError: (t) => {
									S.info(`Error rewarded ad`, t), e(!1);
								},
								adStarted: () => {
									S.info(`Started rewarded ad`),
										this.reportAd(`rewarded`, `shown`);
								},
							},
							r = window.CrazyGames?.SDK;
						if (!r?.ad) {
							S.info(`CrazyGames SDK unavailable for rewarded ad`), e(!1);
							return;
						}
						Promise.resolve(r.ad.requestAd(`rewarded`, n)).catch(() => {});
					})
				: this.playVideoAd(!0, !0, !1, `rewarded`);
	}
	playCrazyGamesAd(e, t) {
		let n = !1,
			r = () => {
				if (!n) {
					n = !0;
					try {
						t?.();
					} catch {}
				}
			},
			i = {
				adFinished: () => {
					S.info(`Finished midgame ad`),
						this.reportAd(`interstitial`, `completed`),
						e(!0);
				},
				adError: (t) => {
					S.info(`Error midgame ad`, t), r(), e(!1);
				},
				adStarted: () => {
					S.info(`Started midgame ad`),
						(n = !0),
						this.reportAd(`interstitial`, `shown`);
				},
			},
			a = window.CrazyGames?.SDK;
		if (!a?.ad) {
			S.info(`CrazyGames SDK unavailable for midgame ad`), r(), e(!1);
			return;
		}
		Promise.resolve(a.ad.requestAd(`midgame`, i)).catch(() => {});
	}
	static async showCrazyGamesBanner(e, t = YJe) {
		if (!Q.isCrazyGames || (await QJe(), !document.getElementById(t.id)))
			return;
		let n = `shown`;
		try {
			await window.CrazyGames.SDK.banner.requestBanner({
				id: t.id,
				width: t.width,
				height: t.height,
			});
		} catch (e) {
			S.error(`Banner request error`, e);
			let t = !0;
			try {
				t = !!window.CrazyGames?.SDK?.banner;
			} catch {}
			n = t ? UDe(e) : `no_sdk`;
		}
		try {
			WDe(e, n);
		} catch {}
	}
	playAdinplayAd(e, t = !1, n = !1, r = `interstitial`) {
		if (Q.isCrazyGames && !n) {
			this.playCrazyGamesAd(e);
			return;
		}
		let i = u$();
		if (i) {
			if (r === `rewarded` && i.rewarded) {
				oYe(i, {
					onShown: () => this.reportAd(`rewarded`, `shown`),
					onCompleted: () => this.reportAd(`rewarded`, `completed`),
				}).then(e);
				return;
			}
			aYe(i, {
				fullscreen: t,
				grantOnSkip: r !== `rewarded`,
				onShown: () => this.reportAd(r, `shown`),
				onCompleted: () => this.reportAd(r, `completed`),
			}).then(e);
			return;
		}
		if (r === `interstitial` && !t && !this.loopPrefersPreroll()) {
			this.playAiptagSlider(e);
			return;
		}
		let a = window.aiptag;
		if (a.adplayer === void 0 || a.adplayer.aipConfig == null) {
			S.warn(`Video ad could not be loaded`), e(!1);
			return;
		}
		this.playAiptagPreroll(a, e, t, r);
	}
	loopPrefersPreroll() {
		let t =
			!!this.game.unleash?.isEnabled(`loop-preroll-arm`) ||
			e.isLoopPrerollArm(
				localStorage.getItem(`metrics_id`),
				e.LOOP_PREROLL_SHARE_PCT,
			);
		return t && e.adArm == null && (e.adArm = `loop-preroll`), t;
	}
	static LOOP_PREROLL_SHARE_PCT = 100;
	static isLoopPrerollArm(e, t) {
		if (t >= 100) return !0;
		if (!e || t <= 0) return !1;
		let n = e + `:loop-preroll`,
			r = 0;
		for (let e = 0; e < n.length; e++) r = (r * 31 + n.charCodeAt(e)) | 0;
		return Math.abs(r) % 100 < t;
	}
	static SLIDER_PLACEMENT = `miniblox.io_preroll`;
	playAiptagSlider(e) {
		if (!this.sliderAvailable()) {
			S.warn(`Slider ad could not be loaded`), e(!1);
			return;
		}
		S.info(`Playing slider ad`);
		try {
			this.requestSlider(), this.reportAd(`interstitial`, `shown`);
		} catch (e) {
			S.warn(`Slider ad failed to start`, e);
		}
		e(!0);
	}
	sliderAvailable() {
		let e = window;
		return (
			typeof e.aipDisplayTag?.display == `function` &&
			typeof e.aiptag?.cmd?.display?.push == `function`
		);
	}
	sliderLive = !1;
	requestSlider() {
		if (!this.sliderAvailable()) return !1;
		let t = window;
		t.aiptag.cmd.display.push(() => {
			try {
				t.aipDisplayTag.destroySlot?.(e.SLIDER_PLACEMENT);
			} catch {}
			t.aipDisplayTag.display(e.SLIDER_PLACEMENT);
		}),
			(this.sliderLive = !0);
		try {
			oM(aM({ isEmbed: Ai(), hostname: window.location.hostname }), `slider`);
		} catch {}
		return !0;
	}
	clearSlider() {
		if (!this.sliderLive) return;
		this.sliderLive = !1;
		let t = window;
		typeof t.aipDisplayTag?.destroySlot != `function` ||
			typeof t.aiptag?.cmd?.display?.push != `function` ||
			t.aiptag.cmd.display.push(() => {
				try {
					t.aipDisplayTag.destroySlot(e.SLIDER_PLACEMENT);
				} catch {}
			});
	}
	static SLIDER_ON_EMPTY_PREROLL = !0;
	static EMPTY_RETRY_DELAY_MS = 6e4;
	static EMPTY_RETRY_MAX = 1;
	emptyRetryTimer = null;
	emptyRetriesUsed = 0;
	retryContext = null;
	cancelEmptyRetry() {
		this.emptyRetryTimer != null && clearTimeout(this.emptyRetryTimer),
			(this.emptyRetryTimer = null);
	}
	scheduleEmptyRetry() {
		if ((this.cancelEmptyRetry(), this.emptyRetriesUsed >= e.EMPTY_RETRY_MAX))
			return;
		let t = localStorage.getItem(`lastAd`);
		this.emptyRetryTimer = setTimeout(() => {
			this.emptyRetryTimer = null;
			try {
				this.retryEmptyLoopPreroll(t);
			} catch (e) {
				S.warn(`Empty-preroll retry failed to start`, e);
			}
		}, e.EMPTY_RETRY_DELAY_MS);
	}
	retryEmptyLoopPreroll(e) {
		if (
			localStorage.getItem(`lastAd`) === e &&
			this.shouldPlayVideoAd(Z.profile, !1, !0)
		) {
			this.emptyRetriesUsed++,
				S.info(`Retrying the loop preroll after an empty one`),
				(this.retryContext = { restoreStamp: e });
			try {
				this.playVideoAd(!1, !0, !0);
			} finally {
				this.retryContext = null;
			}
		}
	}
	playAiptagPreroll(t, n, r, i) {
		let a = i === `interstitial` && !r,
			o = e.smallPlayerOnMobile(a),
			s = document.getElementById(`preroll`);
		s && (s.style.left = o ? `env(safe-area-inset-left, 0px)` : `0px`),
			S.info(`Playing video ad (fullscreen: ${r})`);
		try {
			this.clearSlider();
		} catch {}
		let c = e.SLIDER_ON_EMPTY_PREROLL && a && !o,
			l = a ? this.retryContext : null;
		this.cancelEmptyRetry(),
			a && !l && (this.emptyRetriesUsed = 0),
			(t.adplayer.aipConfig.AD_FULLSCREEN = r),
			(t.adplayer.aipConfig.AD_MOBILEFSOFF = o),
			t.cmd.player.push(() => {
				this.reportAd(i, `shown`), t.adplayer.startPreRoll();
			}),
			(t.adplayer.aipConfig.AIP_COMPLETE = (e) => {
				document.activeElement?.blur();
				let t = e === `video-ad-completed`;
				try {
					oM(
						aM({ isEmbed: Ai(), hostname: window.location.hostname }),
						HDe(String(e)),
					);
				} catch {}
				if (
					((i !== `rewarded` || t) && this.reportAd(i, `completed`),
					c && e === `video-ad-empty`)
				)
					try {
						this.requestSlider() &&
							S.info(`Preroll came back empty; requested the slider instead`);
					} catch (e) {
						S.warn(`Slider fallback failed to start`, e);
					}
				try {
					this.settleLoopRetry(a, l, String(e));
				} catch (e) {
					S.warn(`Empty-preroll retry bookkeeping failed`, e);
				}
				n(i === `rewarded` ? t : !0);
			});
	}
	settleLoopRetry(e, t, n) {
		if (!e) return;
		let r = n === `video-ad-empty`;
		if (t) {
			let e = n === `video-ad-completed` || n === `video-ad-skipped`;
			try {
				oM(
					aM({ isEmbed: Ai(), hostname: window.location.hostname }),
					e ? `retry_filled` : `retry_empty`,
				);
			} catch {}
			r
				? t.restoreStamp != null &&
					localStorage.setItem(`lastAd`, t.restoreStamp)
				: this.game?.startRecurringAdLoop?.();
		}
		r && this.scheduleEmptyRetry();
	}
	async playVideoAd(t = !1, n = !1, r = !1, i = `interstitial`) {
		return new Promise((a) => {
			let o = !1,
				s,
				c = (e) => {
					o || ((o = !0), clearTimeout(s), a(e));
				};
			if (
				((s = setTimeout(() => {
					S.warn(
						`Video ad did not settle within ${e.AD_WATCHDOG_MS}ms; releasing the caller`,
					),
						c(!1);
				}, e.AD_WATCHDOG_MS)),
				!n && !this.shouldPlayVideoAd(Z.profile, t))
			) {
				!t && i === `interstitial` && this.reportLoopSkip(), c(!0);
				return;
			}
			let l = localStorage.getItem(`lastAd`),
				u = Date.now().toString();
			localStorage.setItem(`lastAd`, u),
				JJe(),
				s$.isInterstitialSupported && t
					? (this.reportAd(i, `shown`),
						s$.showInterstitial(`midgame`).finally(() => {
							this.reportAd(i, `completed`), c(!0);
						}))
					: Q.isCrazyGames && !r
						? this.playCrazyGamesAd(c, () => {
								localStorage.getItem(`lastAd`) === u &&
									(l == null
										? localStorage.removeItem(`lastAd`)
										: localStorage.setItem(`lastAd`, l));
							})
						: this.playAdinplayAd(c, t, r, i);
		});
	}
	skipReason = null;
	skip(e) {
		return (this.skipReason = e), !1;
	}
	reportLoopSkip() {
		let e = this.skipReason,
			t =
				e === `rank`
					? `skip_rank`
					: e === `cooldown`
						? `skip_cooldown`
						: e === `adblock`
							? `skip_adblock`
							: e === `mobile`
								? `skip_mobile`
								: `skip_other`;
		try {
			oM(aM({ isEmbed: Ai(), hostname: window.location.hostname }), t);
		} catch {}
	}
	shouldPlayVideoAd(t, n, r = !1) {
		if (((this.skipReason = null), !t)) return !0;
		if (this.game.unleash.isEnabled(`disable-ads`))
			return S.info(`Skipping video ad because of ads flag`), this.skip(`flag`);
		if (t && t.rank != null && t.rank != ``)
			return S.info(`Skipping video ad because of rank`), this.skip(`rank`);
		if (!e.shouldPlay) return this.skip(`off`);
		if ((s$.isInterstitialSupported && n) || (Q.isCrazyGames && n)) return !0;
		if (!Q.isCrazyGames && !u$()) {
			let e = window.aiptag;
			if (e && e.adplayer == null)
				return (
					S.info(
						`Skipping video ad because player could not be loaded (probably adblock)`,
					),
					this.skip(`adblock`)
				);
		}
		let i = localStorage.getItem(`lastAd`);
		if ((S.info(i), !r)) {
			if (i == null) {
				if (n)
					return (
						localStorage.setItem(
							`lastAd`,
							(Date.now() - e.cooldownMs + e.NEW_PLAYER_GRACE_MS).toString(),
						),
						S.info(`Skipping video ad because last ad was not set`),
						this.skip(`grace`)
					);
			} else if (Date.now() - parseInt(i) < e.cooldownMs)
				return (
					S.info(`Skipping video ad because last ad was played too recently`),
					this.skip(`cooldown`)
				);
		}
		return Q.isMobile &&
			Q.isCrazyGames &&
			!n &&
			!(
				e.MOBILE_CRAZYGAMES_LOOP &&
				this.game.inGame?.() === !0 &&
				e.isLandscape()
			)
			? this.skip(`mobile`)
			: !0;
	}
};
function sYe(e, t, n) {
	let r = null,
		i = null,
		a = () => {
			i = setInterval(e, t);
		};
	return (
		n != null && Number.isFinite(n) && n < t
			? (r = setTimeout(
					() => {
						(r = null), a(), e();
					},
					Math.max(0, n),
				))
			: a(),
		() => {
			r != null && clearTimeout(r),
				i != null && clearInterval(i),
				(r = null),
				(i = null);
		}
	);
}
var cYe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketTabComplete`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `message`, kind: `scalar`, T: 9 },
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
	lYe = `\\lime\\Duel >\\reset\\ `;
function uYe(e) {
	$.chat.addChat({ text: lYe + e });
}
function m$(e) {
	$.chat.addChat({ text: `\\lime\\Duel >\\reset\\ \\red\\` + e });
}
var h$ = class {
		static tryExecute(e, t) {
			let n = e.trim().split(/\s+/),
				r = (n[0] ?? ``).toLowerCase();
			if (r === `duelaccept` || r === `da`) return this.accept(), !0;
			if (r === `dueldecline` || r === `dd`) return this.decline(), !0;
			if (r !== `duel`) return !1;
			let i = (n[1] ?? ``).toLowerCase();
			return i === `accept` || i === `acc`
				? (this.accept(), !0)
				: i === `decline` || i === `deny` || i === `reject`
					? (this.decline(), !0)
					: i === `help` || i === `?` || i === `h` || i === ``
						? (this.help(), !0)
						: (this.challenge(n[1], n[2]), !0);
		}
		static help() {
			for (let e of [
				`\\lime\\\\bold\\Duel Commands`,
				`\\yellow\\/duel <player> [bridge]\\gray\\ - Challenge an online player`,
				`\\yellow\\/duelaccept\\gray\\ (or \\yellow\\/da\\gray\\) - Accept a pending duel`,
				`\\yellow\\/dueldecline\\gray\\ (or \\yellow\\/dd\\gray\\) - Decline a pending duel`,
				`\\gray\\Duel requests also include clickable \\green\\Accept\\gray\\ / \\red\\Decline\\gray\\ links.`,
				`\\gray\\Default type is \\yellow\\bridge\\gray\\ (Bridge Duels). Sword Duels are temporarily unavailable.`,
			])
				$.chat.addChat({ text: e });
		}
		static challenge(e, t) {
			if (!e) {
				m$(`Usage: /duel <player> [bridge]`);
				return;
			}
			if (t && t.trim().toLowerCase() === `normal`) {
				m$(`Sword Duels (normal) are temporarily unavailable. Use bridge.`);
				return;
			}
			if (!$.party.connected) {
				m$(`Not connected to the party server.`);
				return;
			}
			$.party.inviteToDuel(e, t);
		}
		static accept() {
			if (!$.party.connected) {
				m$(`Not connected to the party server.`);
				return;
			}
			if (!$.party.pendingDuel) {
				m$(`You have no pending duel request.`);
				return;
			}
			$.party.acceptDuel(), uYe(`Accepting duel…`);
		}
		static decline() {
			if (!$.party.connected) {
				m$(`Not connected to the party server.`);
				return;
			}
			if (!$.party.pendingDuel) {
				m$(`You have no pending duel request.`);
				return;
			}
			$.party.declineDuel();
		}
	},
	dYe = `\\aqua\\Party >\\reset\\ `,
	g$ = `\\aqua\\-----------------------------------------------------`;
function _$(e) {
	$.chat.addChat({ text: dYe + e });
}
function v$(e) {
	$.chat.addChat({ text: `\\aqua\\Party >\\reset\\ \\red\\` + e });
}
var y$ = class {
		static get party() {
			return $.party;
		}
		static tryExecute(e, t) {
			let n = e.trim().split(/\s+/),
				r = (n[0] ?? ``).toLowerCase();
			if (r === `pc`) return this.chat(n.slice(1).join(` `)), !0;
			if (r === `joininvite`) return t.party.acceptGameInvite(), !0;
			if (r === `friendaccept`) return t.party.acceptLatestFriendRequest(), !0;
			if (r !== `party` && r !== `p`) return !1;
			let i = (n[1] ?? ``).toLowerCase(),
				a = n.slice(2);
			switch (i) {
				case ``:
				case `help`:
				case `?`:
				case `h`:
					this.help();
					break;
				case `create`:
					this.create();
					break;
				case `invite`:
				case `inv`:
					this.invite(a[0]);
					break;
				case `accept`:
				case `acc`:
					this.accept();
					break;
				case `join`:
					this.join(a[0]);
					break;
				case `leave`:
				case `quit`:
				case `exit`:
					this.leave();
					break;
				case `disband`:
					this.disband();
					break;
				case `list`:
				case `members`:
					this.list();
					break;
				case `kick`:
				case `remove`:
					this.kick(a[0]);
					break;
				case `promote`:
				case `leader`:
				case `transfer`:
					this.promote(a[0]);
					break;
				case `warp`:
					this.warp(t);
					break;
				case `chat`:
				case `c`:
					this.chat(a.join(` `));
					break;
				default:
					this.invite(n[1]);
					break;
			}
			return !0;
		}
		static help() {
			let e = [
				g$,
				`\\aqua\\\\bold\\Party Commands`,
				`\\yellow\\/party invite <player>\\gray\\ - Invite a player to your party`,
				`\\yellow\\/party accept\\gray\\ - Accept a pending party invite`,
				`\\yellow\\/party join <code>\\gray\\ - Join a party using its code`,
				`\\yellow\\/party leave\\gray\\ - Leave your current party`,
				`\\yellow\\/party list\\gray\\ - List the members of your party`,
				`\\yellow\\/party kick <player>\\gray\\ - Remove a player (leader only)`,
				`\\yellow\\/party promote <player>\\gray\\ - Make a player the leader`,
				`\\yellow\\/party warp\\gray\\ - Pull the party to your game (leader only)`,
				`\\yellow\\/party disband\\gray\\ - Disband the party (leader only)`,
				`\\yellow\\/party chat <msg>\\gray\\ (or \\yellow\\/pc <msg>\\gray\\) - Message the party`,
				g$,
			];
			for (let t of e) $.chat.addChat({ text: t });
		}
		static create() {
			if (this.party.inParty) {
				v$(`You are already in a party.`);
				return;
			}
			this.party.createParty();
		}
		static invite(e) {
			if (!e) {
				v$(`Usage: /party invite <player>`);
				return;
			}
			this.party.invitePlayerByUsername(e);
		}
		static accept() {
			if (this.party.inParty) {
				v$(`You are already in a party. Leave it first with /party leave.`);
				return;
			}
			if (!this.party.inviteCode) {
				v$(`You don't have a pending party invite.`);
				return;
			}
			this.party.acceptPartyInvite();
		}
		static join(e) {
			if (!e) {
				v$(`Usage: /party join <code>`);
				return;
			}
			if (this.party.inParty) {
				v$(`You are already in a party. Leave it first with /party leave.`);
				return;
			}
			this.party.joinParty(e);
		}
		static leave() {
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			this.party.leaveParty();
		}
		static disband() {
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			if (!this.party.isLeader) {
				v$(`You must be the party leader to disband the party.`);
				return;
			}
			this.party.disbandParty();
		}
		static list() {
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			let e = this.party.members,
				t = e.find((e) => e.isLeader),
				n = e.filter((e) => !e.isLeader);
			$.chat.addChat({ text: g$ }),
				$.chat.addChat({ text: `\\aqua\\Party Members (${e.length})` }),
				t &&
					$.chat.addChat({
						text: `\\aqua\\Party Leader: \\yellow\\${t.username}`,
					}),
				n.length &&
					$.chat.addChat({
						text: `\\aqua\\Party Members: \\white\\${n.map((e) => e.username).join(`, `)}`,
					}),
				$.chat.addChat({ text: g$ });
		}
		static kick(e) {
			if (!e) {
				v$(`Usage: /party kick <player>`);
				return;
			}
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			if (!this.party.isLeader) {
				v$(`You must be the party leader to kick players.`);
				return;
			}
			let t = this.findMember(e);
			if (!t) {
				v$(`${e} is not in your party.`);
				return;
			}
			if (t.uuid === $.player?.profile?.uuid) {
				v$(`You can't kick yourself. Use /party leave instead.`);
				return;
			}
			this.party.kickMember(t),
				_$(`\\yellow\\${t.username}\\aqua\\ has been removed from the party.`);
		}
		static promote(e) {
			if (!e) {
				v$(`Usage: /party promote <player>`);
				return;
			}
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			if (!this.party.isLeader) {
				v$(`You must be the party leader to promote players.`);
				return;
			}
			let t = this.findMember(e);
			if (!t) {
				v$(`${e} is not in your party.`);
				return;
			}
			if (t.isLeader) {
				v$(`${t.username} is already the party leader.`);
				return;
			}
			this.party.promoteMember(t),
				_$(`\\yellow\\${t.username}\\aqua\\ is now the party leader.`);
		}
		static warp(e) {
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			if (!this.party.isLeader) {
				v$(`You must be the party leader to warp the party.`);
				return;
			}
			if (!e.inGame()) {
				v$(`You can only warp the party while you are in a game.`);
				return;
			}
			let t = e.serverInfo?.serverId;
			if (!t) {
				v$(`Couldn't determine your current game.`);
				return;
			}
			this.party.joinGame(t), _$(`Warping the party to your game...`);
		}
		static chat(e) {
			let t = e.trim();
			if (!t) {
				v$(`Usage: /party chat <message>`);
				return;
			}
			this.party.sendChat(t);
		}
		static findMember(e) {
			let t = e.toLowerCase();
			return this.party.members.find((e) => e.username.toLowerCase() === t);
		}
	},
	fYe = new Set([`msg`, `whisper`, `w`, `tell`]),
	pYe = new Set([`reply`, `r`]);
function b$(e) {
	$.chat.addChat({ text: `\\hotpink\\Whisper >\\reset\\ \\red\\` + e });
}
var x$ = class e {
		static tryExecute(t, n) {
			let r = t.trim().match(/^(\S+)(?:\s+([\s\S]+))?$/);
			if (!r) return !1;
			let i = r[1].toLowerCase(),
				a = r[2] ?? ``;
			if (pYe.has(i)) return e.reply(a), !0;
			if (fYe.has(i)) {
				let t = a.match(/^(\S+)(?:\s+([\s\S]+))?$/);
				return e.send(t?.[1], t?.[2] ?? ``), !0;
			}
			return !1;
		}
		static async reply(e) {
			let t = e.trim();
			if (!t) {
				b$(`Usage: /r <message>`);
				return;
			}
			let n = $.whispers.replyTarget;
			if (!n) {
				b$(
					`You have no one to reply to. Message a friend first with /msg <player> <message>.`,
				);
				return;
			}
			$.whispers.openConversation({
				uuid: n.uuid,
				username: n.username,
				rank: n.rank,
				skin: n.skin,
			}),
				$.whispers.send(n.uuid, t);
		}
		static async send(t, n) {
			let r = n.trim();
			if (!t || !r) {
				b$(`Usage: /msg <player> <message>`);
				return;
			}
			let i = $.player?.profile?.username;
			if (i && i.toLowerCase() === t.toLowerCase()) {
				b$(`You can't message yourself.`);
				return;
			}
			let a = await e.resolveFriend(t);
			if (!a?.uuid) {
				b$(
					`You can only message your friends. Add ${t} as a friend to message them.`,
				);
				return;
			}
			$.whispers.openConversation({
				uuid: a.uuid,
				username: a.username,
				rank: a.rank ?? null,
				skin: a.skin,
			}),
				$.whispers.send(a.uuid, r);
		}
		static async resolveFriend(e) {
			let t = e.toLowerCase(),
				n = eX()?.active;
			if (!n)
				try {
					n = (await $Y()).active;
				} catch {
					n = void 0;
				}
			return n?.find((e) => e?.username?.toLowerCase() === t);
		}
	},
	S$ = class e {
		static tryExecuteClientside(t, n) {
			let r = t.removeExtraSpaces().split(` `);
			if (r[0] == `reload`)
				return n.chunkRenderManager.reload(), HL.ssDRxNOzGjtCPZ(), !0;
			if (r[0] == `screenshot` || r[0] == `ss`) {
				let e = r[1];
				return (
					!e || e == `all`
						? LY.takeScreenshot()
						: e == `renderer` && LY.takeScreenshot(!0),
					!0
				);
			} else if (r[0] == `play`) return n.cubicBezier.playVideoAd(), !0;
			else if (r[0] == `register`)
				return (window.location = window.location + `?path=/signup/start`), !0;
			else if (r[0] == `bots`)
				return (
					Z.isAdmin()
						? n.info.menus.open(`botManager`)
						: $t({
								title: `You don't have permission to manage bots.`,
								status: `error`,
								position: `top-right`,
							}),
					!0
				);
			else if (r[0] == `block` || r[0] == `unblock`)
				return e.handleBlockCommand(r[0], r[1]), !0;
			else r[0] == `aura` || r[0];
			return !!(
				x$.tryExecute(t, n) ||
				y$.tryExecute(t, n) ||
				h$.tryExecute(t, n)
			);
		}
		static handleEffectCommand(e, t, n) {
			let r = (t) =>
					e.chat.addChat({ text: `\\purple\\Effects >\\reset\\ ` + t }),
				i = (t) =>
					e.chat.addChat({ text: `\\purple\\Effects >\\reset\\ \\red\\` + t }),
				a = t === `aura` ? IN : LN,
				o = Z?.profile?.effects,
				s = Object.keys(a).join(`, `);
			if (!o) {
				i(`Join a world first to preview effects.`);
				return;
			}
			if (!n || n == `list`) {
				r(`Available ${t}s: \\yellow\\${s}\\reset\\ (or "off").`);
				return;
			}
			if (n == `off` || n == `none` || n == `clear`) {
				(o[t] = void 0), r(`Cleared ${t}.`);
				return;
			}
			let c = n.toLowerCase();
			if (a[c] == null) {
				i(`Unknown ${t} "${n}". Try: ${s}`);
				return;
			}
			(o[t] = c), r(`${t} set to \\yellow\\${a[c].name}\\reset\\.`);
		}
		static async handleBlockCommand(e, t) {
			if (!t) {
				$t({
					title: `Usage: /${e} <player>`,
					status: `info`,
					position: `top-right`,
				});
				return;
			}
			try {
				if (e == `block`) {
					let e = await AX.block(t);
					e.success && $Y(!0),
						$t({
							title: e.success
								? `Blocked ${t}`
								: (e.message ?? `Couldn't block that player`),
							status: e.success ? `success` : `error`,
							position: `top-right`,
						});
				} else {
					let e = await AX.unblockByUsername(t);
					$t({
						title: e ? `Unblocked ${t}` : `${t} is not blocked`,
						status: e ? `success` : `info`,
						position: `top-right`,
					});
				}
			} catch {
				$t({
					title: `Couldn't ${e} that player`,
					status: `error`,
					position: `top-right`,
				});
			}
		}
	},
	C$ = {
		grinning: `😀`,
		smiley: `😃`,
		smile: `😄`,
		grin: `😁`,
		laughing: `😆`,
		satisfied: `😆`,
		sweat_smile: `😅`,
		rofl: `🤣`,
		rolling_on_the_floor_laughing: `🤣`,
		joy: `😂`,
		slightly_smiling_face: `🙂`,
		upside_down_face: `🙃`,
		wink: `😉`,
		blush: `😊`,
		innocent: `😇`,
		smiling_face_with_three_hearts: `🥰`,
		heart_eyes: `😍`,
		star_struck: `🤩`,
		kissing_heart: `😘`,
		kissing: `😗`,
		relaxed: `☺️`,
		kissing_smiling_eyes: `😙`,
		kissing_closed_eyes: `😚`,
		yum: `😋`,
		stuck_out_tongue: `😛`,
		stuck_out_tongue_winking_eye: `😜`,
		zany_face: `🤪`,
		stuck_out_tongue_closed_eyes: `😝`,
		money_mouth_face: `🤑`,
		hugs: `🤗`,
		hand_over_mouth: `🤭`,
		shushing_face: `🤫`,
		thinking: `🤔`,
		zipper_mouth_face: `🤐`,
		raised_eyebrow: `🤨`,
		neutral_face: `😐`,
		expressionless: `😑`,
		no_mouth: `😶`,
		smirk: `😏`,
		unamused: `😒`,
		roll_eyes: `🙄`,
		grimacing: `😬`,
		lying_face: `🤥`,
		relieved: `😌`,
		pensive: `😔`,
		sleepy: `😪`,
		drooling_face: `🤤`,
		sleeping: `😴`,
		mask: `😷`,
		face_with_thermometer: `🤒`,
		face_with_head_bandage: `🤕`,
		nauseated_face: `🤢`,
		vomiting_face: `🤮`,
		sneezing_face: `🤧`,
		hot_face: `🥵`,
		cold_face: `🥶`,
		woozy_face: `🥴`,
		dizzy_face: `😵`,
		exploding_head: `🤯`,
		cowboy_hat_face: `🤠`,
		partying_face: `🥳`,
		sunglasses: `😎`,
		nerd_face: `🤓`,
		monocle_face: `🧐`,
		confused: `😕`,
		worried: `😟`,
		slightly_frowning_face: `🙁`,
		frowning_face: `☹️`,
		open_mouth: `😮`,
		hushed: `😯`,
		astonished: `😲`,
		flushed: `😳`,
		pleading_face: `🥺`,
		frowning: `😦`,
		anguished: `😧`,
		fearful: `😨`,
		cold_sweat: `😰`,
		disappointed_relieved: `😥`,
		cry: `😢`,
		sob: `😭`,
		scream: `😱`,
		confounded: `😖`,
		persevere: `😣`,
		disappointed: `😞`,
		sweat: `😓`,
		weary: `😩`,
		tired_face: `😫`,
		yawning_face: `🥱`,
		triumph: `😤`,
		rage: `😡`,
		pout: `😡`,
		angry: `😠`,
		cursing_face: `🤬`,
		smiling_imp: `😈`,
		imp: `👿`,
		skull: `💀`,
		skull_and_crossbones: `☠️`,
		poop: `💩`,
		hankey: `💩`,
		shit: `💩`,
		clown_face: `🤡`,
		japanese_ogre: `👹`,
		japanese_goblin: `👺`,
		ghost: `👻`,
		alien: `👽`,
		space_invader: `👾`,
		robot: `🤖`,
		jack_o_lantern: `🎃`,
		smiley_cat: `😺`,
		smile_cat: `😸`,
		joy_cat: `😹`,
		heart_eyes_cat: `😻`,
		smirk_cat: `😼`,
		kissing_cat: `😽`,
		scream_cat: `🙀`,
		crying_cat_face: `😿`,
		pouting_cat: `😾`,
		wave: `👋`,
		raised_back_of_hand: `🤚`,
		raised_hand: `✋`,
		vulcan_salute: `🖖`,
		ok_hand: `👌`,
		pinched_fingers: `🤌`,
		pinching_hand: `🤏`,
		v: `✌️`,
		crossed_fingers: `🤞`,
		love_you_gesture: `🤟`,
		metal: `🤘`,
		call_me_hand: `🤙`,
		point_left: `👈`,
		point_right: `👉`,
		point_up_2: `👆`,
		middle_finger: `🖕`,
		fu: `🖕`,
		point_down: `👇`,
		point_up: `☝️`,
		"+1": `👍`,
		thumbsup: `👍`,
		thumbup: `👍`,
		"-1": `👎`,
		thumbsdown: `👎`,
		thumbdown: `👎`,
		fist_raised: `✊`,
		fist: `✊`,
		fist_oncoming: `👊`,
		facepunch: `👊`,
		punch: `👊`,
		fist_left: `🤛`,
		fist_right: `🤜`,
		clap: `👏`,
		raised_hands: `🙌`,
		open_hands: `👐`,
		palms_up_together: `🤲`,
		handshake: `🤝`,
		pray: `🙏`,
		writing_hand: `✍️`,
		nail_care: `💅`,
		selfie: `🤳`,
		muscle: `💪`,
		leg: `🦵`,
		foot: `🦶`,
		ear: `👂`,
		nose: `👃`,
		brain: `🧠`,
		tooth: `🦷`,
		bone: `🦴`,
		eyes: `👀`,
		eye: `👁️`,
		tongue: `👅`,
		lips: `👄`,
		baby: `👶`,
		child: `🧒`,
		boy: `👦`,
		girl: `👧`,
		man: `👨`,
		woman: `👩`,
		older_man: `👴`,
		older_woman: `👵`,
		cop: `👮`,
		guard: `💂`,
		construction_worker: `👷`,
		prince: `🤴`,
		princess: `👸`,
		santa: `🎅`,
		mrs_claus: `🤶`,
		superhero: `🦸`,
		supervillain: `🦹`,
		mage: `🧙`,
		fairy: `🧚`,
		vampire: `🧛`,
		merperson: `🧜`,
		elf: `🧝`,
		angel: `👼`,
		bride_with_veil: `👰`,
		person_with_crown: `🫅`,
		ninja: `🥷`,
		kiss: `💋`,
		kiss_mark: `💋`,
		cupid: `💘`,
		gift_heart: `💝`,
		sparkling_heart: `💖`,
		heartpulse: `💗`,
		heartbeat: `💓`,
		revolving_hearts: `💞`,
		two_hearts: `💕`,
		heart_decoration: `💟`,
		heavy_heart_exclamation: `❣️`,
		broken_heart: `💔`,
		heart: `❤️`,
		orange_heart: `🧡`,
		yellow_heart: `💛`,
		green_heart: `💚`,
		blue_heart: `💙`,
		purple_heart: `💜`,
		brown_heart: `🤎`,
		black_heart: `🖤`,
		white_heart: `🤍`,
		heart_on_fire: `❤️‍🔥`,
		anger: `💢`,
		boom: `💥`,
		collision: `💥`,
		dizzy: `💫`,
		sweat_drops: `💦`,
		dash: `💨`,
		hole: `🕳️`,
		bomb: `💣`,
		speech_balloon: `💬`,
		thought_balloon: `💭`,
		zzz: `💤`,
		100: `💯`,
		anger_right: `💢`,
		dog: `🐶`,
		cat: `🐱`,
		mouse: `🐭`,
		hamster: `🐹`,
		rabbit: `🐰`,
		fox_face: `🦊`,
		fox: `🦊`,
		bear: `🐻`,
		polar_bear: `🐻‍❄️`,
		panda_face: `🐼`,
		koala: `🐨`,
		tiger: `🐯`,
		lion: `🦁`,
		cow: `🐮`,
		pig: `🐷`,
		pig_nose: `🐽`,
		frog: `🐸`,
		monkey_face: `🐵`,
		see_no_evil: `🙈`,
		hear_no_evil: `🙉`,
		speak_no_evil: `🙊`,
		monkey: `🐒`,
		gorilla: `🦍`,
		chicken: `🐔`,
		rooster: `🐓`,
		hatching_chick: `🐣`,
		baby_chick: `🐤`,
		hatched_chick: `🐥`,
		penguin: `🐧`,
		bird: `🐦`,
		duck: `🦆`,
		eagle: `🦅`,
		owl: `🦉`,
		bat: `🦇`,
		wolf: `🐺`,
		boar: `🐗`,
		horse: `🐴`,
		unicorn: `🦄`,
		honeybee: `🐝`,
		bee: `🐝`,
		bug: `🐛`,
		butterfly: `🦋`,
		snail: `🐌`,
		lady_beetle: `🐞`,
		ant: `🐜`,
		cricket: `🦗`,
		spider: `🕷️`,
		scorpion: `🦂`,
		snake: `🐍`,
		lizard: `🦎`,
		turtle: `🐢`,
		fish: `🐟`,
		tropical_fish: `🐠`,
		blowfish: `🐡`,
		dolphin: `🐬`,
		flipper: `🐬`,
		whale: `🐳`,
		whale2: `🐋`,
		shark: `🦈`,
		octopus: `🐙`,
		crab: `🦀`,
		shrimp: `🦐`,
		squid: `🦑`,
		crocodile: `🐊`,
		elephant: `🐘`,
		rhinoceros: `🦏`,
		hippopotamus: `🦛`,
		giraffe: `🦒`,
		zebra: `🦓`,
		deer: `🦌`,
		ram: `🐏`,
		sheep: `🐑`,
		goat: `🐐`,
		camel: `🐫`,
		dromedary_camel: `🐪`,
		llama: `🦙`,
		kangaroo: `🦘`,
		dragon: `🐉`,
		dragon_face: `🐲`,
		dinosaur: `🦕`,
		t_rex: `🦖`,
		paw_prints: `🐾`,
		feet: `🐾`,
		seedling: `🌱`,
		evergreen_tree: `🌲`,
		deciduous_tree: `🌳`,
		palm_tree: `🌴`,
		cactus: `🌵`,
		herb: `🌿`,
		shamrock: `☘️`,
		four_leaf_clover: `🍀`,
		maple_leaf: `🍁`,
		fallen_leaf: `🍂`,
		leaves: `🍃`,
		mushroom: `🍄`,
		bouquet: `💐`,
		tulip: `🌷`,
		rose: `🌹`,
		wilted_flower: `🥀`,
		sunflower: `🌻`,
		blossom: `🌼`,
		cherry_blossom: `🌸`,
		hibiscus: `🌺`,
		apple: `🍎`,
		green_apple: `🍏`,
		pear: `🍐`,
		tangerine: `🍊`,
		orange: `🍊`,
		lemon: `🍋`,
		banana: `🍌`,
		watermelon: `🍉`,
		grapes: `🍇`,
		strawberry: `🍓`,
		cherries: `🍒`,
		peach: `🍑`,
		mango: `🥭`,
		pineapple: `🍍`,
		coconut: `🥥`,
		kiwi_fruit: `🥝`,
		tomato: `🍅`,
		eggplant: `🍆`,
		avocado: `🥑`,
		broccoli: `🥦`,
		corn: `🌽`,
		hot_pepper: `🌶️`,
		cucumber: `🥒`,
		carrot: `🥕`,
		potato: `🥔`,
		bread: `🍞`,
		croissant: `🥐`,
		cheese: `🧀`,
		egg: `🥚`,
		bacon: `🥓`,
		pancakes: `🥞`,
		fried_shrimp: `🍤`,
		poultry_leg: `🍗`,
		meat_on_bone: `🍖`,
		pizza: `🍕`,
		hotdog: `🌭`,
		hamburger: `🍔`,
		fries: `🍟`,
		taco: `🌮`,
		burrito: `🌯`,
		popcorn: `🍿`,
		doughnut: `🍩`,
		cookie: `🍪`,
		birthday: `🎂`,
		cake: `🍰`,
		cupcake: `🧁`,
		pie: `🥧`,
		chocolate_bar: `🍫`,
		candy: `🍬`,
		lollipop: `🍭`,
		honey_pot: `🍯`,
		icecream: `🍦`,
		ice_cream: `🍨`,
		shaved_ice: `🍧`,
		coffee: `☕`,
		tea: `🍵`,
		sake: `🍶`,
		champagne: `🍾`,
		wine_glass: `🍷`,
		cocktail: `🍸`,
		tropical_drink: `🍹`,
		beer: `🍺`,
		beers: `🍻`,
		clinking_glasses: `🥂`,
		tumbler_glass: `🥃`,
		cup_with_straw: `🥤`,
		milk_glass: `🥛`,
		soccer: `⚽`,
		basketball: `🏀`,
		football: `🏈`,
		baseball: `⚾`,
		tennis: `🎾`,
		volleyball: `🏐`,
		rugby_football: `🏉`,
		"8ball": `🎱`,
		ping_pong: `🏓`,
		badminton: `🏸`,
		goal_net: `🥅`,
		dart: `🎯`,
		bowling: `🎳`,
		video_game: `🎮`,
		game_die: `🎲`,
		jigsaw: `🧩`,
		chess_pawn: `♟️`,
		trophy: `🏆`,
		medal_sports: `🏅`,
		first_place_medal: `🥇`,
		second_place_medal: `🥈`,
		third_place_medal: `🥉`,
		crown: `👑`,
		gem: `💎`,
		ring: `💍`,
		guitar: `🎸`,
		musical_keyboard: `🎹`,
		trumpet: `🎺`,
		violin: `🎻`,
		drum: `🥁`,
		saxophone: `🎷`,
		microphone: `🎤`,
		headphones: `🎧`,
		musical_note: `🎵`,
		notes: `🎶`,
		art: `🎨`,
		clapper: `🎬`,
		camera: `📷`,
		video_camera: `📹`,
		tv: `📺`,
		radio: `📻`,
		movie_camera: `🎥`,
		car: `🚗`,
		red_car: `🚗`,
		taxi: `🚕`,
		blue_car: `🚙`,
		bus: `🚌`,
		fire_engine: `🚒`,
		ambulance: `🚑`,
		police_car: `🚓`,
		truck: `🚚`,
		tractor: `🚜`,
		motorcycle: `🏍️`,
		bike: `🚲`,
		rocket: `🚀`,
		airplane: `✈️`,
		helicopter: `🚁`,
		ship: `🚢`,
		speedboat: `🚤`,
		anchor: `⚓`,
		rotating_light: `🚨`,
		traffic_light: `🚥`,
		construction: `🚧`,
		fuelpump: `⛽`,
		house: `🏠`,
		office: `🏢`,
		hospital: `🏥`,
		bank: `🏦`,
		hotel: `🏨`,
		school: `🏫`,
		factory: `🏭`,
		castle: `🏰`,
		statue_of_liberty: `🗽`,
		tokyo_tower: `🗼`,
		bridge_at_night: `🌉`,
		city_sunset: `🌇`,
		cityscape: `🏙️`,
		tent: `⛺`,
		fountain: `⛲`,
		sunny: `☀️`,
		partly_sunny: `⛅`,
		cloud: `☁️`,
		fire: `🔥`,
		snowflake: `❄️`,
		snowman: `⛄`,
		snowman_with_snow: `☃️`,
		comet: `☄️`,
		droplet: `💧`,
		ocean: `🌊`,
		rainbow: `🌈`,
		star: `⭐`,
		star2: `🌟`,
		stars: `🌠`,
		sparkles: `✨`,
		zap: `⚡`,
		cloud_with_lightning_and_rain: `⛈️`,
		tornado: `🌪️`,
		fog: `🌫️`,
		crescent_moon: `🌙`,
		sun_with_face: `🌞`,
		full_moon: `🌕`,
		new_moon: `🌑`,
		first_quarter_moon: `🌓`,
		last_quarter_moon: `🌗`,
		full_moon_with_face: `🌝`,
		earth_americas: `🌎`,
		earth_africa: `🌍`,
		earth_asia: `🌏`,
		globe_with_meridians: `🌐`,
		gift: `🎁`,
		balloon: `🎈`,
		tada: `🎉`,
		confetti_ball: `🎊`,
		sparkler: `🎇`,
		fireworks: `🎆`,
		bell: `🔔`,
		no_bell: `🔕`,
		bulb: `💡`,
		flashlight: `🔦`,
		candle: `🕯️`,
		lock: `🔒`,
		unlock: `🔓`,
		key: `🔑`,
		hammer: `🔨`,
		axe: `🪓`,
		pick: `⛏️`,
		wrench: `🔧`,
		screwdriver: `🪛`,
		nut_and_bolt: `🔩`,
		gear: `⚙️`,
		link: `🔗`,
		chains: `⛓️`,
		gun: `🔫`,
		knife: `🔪`,
		shield: `🛡️`,
		crossed_swords: `⚔️`,
		dagger: `🗡️`,
		hourglass: `⌛`,
		hourglass_flowing_sand: `⏳`,
		watch: `⌚`,
		alarm_clock: `⏰`,
		moneybag: `💰`,
		dollar: `💵`,
		credit_card: `💳`,
		money_with_wings: `💸`,
		calendar: `📅`,
		pushpin: `📌`,
		paperclip: `📎`,
		scissors: `✂️`,
		pencil2: `✏️`,
		pen: `🖊️`,
		memo: `📝`,
		book: `📖`,
		books: `📚`,
		newspaper: `📰`,
		email: `✉️`,
		envelope: `✉️`,
		inbox_tray: `📥`,
		outbox_tray: `📤`,
		package: `📦`,
		telephone: `☎️`,
		iphone: `📱`,
		computer: `💻`,
		desktop_computer: `🖥️`,
		keyboard: `⌨️`,
		printer: `🖨️`,
		battery: `🔋`,
		electric_plug: `🔌`,
		magnet: `🧲`,
		telescope: `🔭`,
		microscope: `🔬`,
		syringe: `💉`,
		pill: `💊`,
		toilet: `🚽`,
		shower: `🚿`,
		bathtub: `🛁`,
		door: `🚪`,
		bed: `🛏️`,
		couch_and_lamp: `🛋️`,
		mag: `🔍`,
		mag_right: `🔎`,
		crystal_ball: `🔮`,
		heavy_check_mark: `✔️`,
		white_check_mark: `✅`,
		ballot_box_with_check: `☑️`,
		x: `❌`,
		negative_squared_cross_mark: `❎`,
		heavy_multiplication_x: `✖️`,
		heavy_plus_sign: `➕`,
		heavy_minus_sign: `➖`,
		heavy_division_sign: `➗`,
		question: `❓`,
		grey_question: `❔`,
		exclamation: `❗`,
		heavy_exclamation_mark: `❗`,
		grey_exclamation: `❕`,
		bangbang: `‼️`,
		interrobang: `⁉️`,
		warning: `⚠️`,
		no_entry: `⛔`,
		no_entry_sign: `🚫`,
		recycle: `♻️`,
		white_flower: `💮`,
		check: `✔️`,
		arrow_up: `⬆️`,
		arrow_down: `⬇️`,
		arrow_left: `⬅️`,
		arrow_right: `➡️`,
		arrow_upper_left: `↖️`,
		arrow_upper_right: `↗️`,
		arrow_lower_left: `↙️`,
		arrow_lower_right: `↘️`,
		arrows_clockwise: `🔄`,
		repeat: `🔁`,
		repeat_one: `🔂`,
		arrow_forward: `▶️`,
		arrow_backward: `◀️`,
		fast_forward: `⏩`,
		rewind: `⏪`,
		red_circle: `🔴`,
		orange_circle: `🟠`,
		yellow_circle: `🟡`,
		green_circle: `🟢`,
		large_blue_circle: `🔵`,
		purple_circle: `🟣`,
		brown_circle: `🟤`,
		black_circle: `⚫`,
		white_circle: `⚪`,
		red_square: `🟥`,
		orange_square: `🟧`,
		yellow_square: `🟨`,
		green_square: `🟩`,
		blue_square: `🟦`,
		purple_square: `🟪`,
		brown_square: `🟫`,
		black_large_square: `⬛`,
		white_large_square: `⬜`,
		small_red_triangle: `🔺`,
		small_red_triangle_down: `🔻`,
		diamond_shape_with_a_dot_inside: `💠`,
		ok: `🆗`,
		new: `🆕`,
		cool: `🆒`,
		free: `🆓`,
		up: `🆙`,
		sos: `🆘`,
		vs: `🆚`,
		no_good: `🙅`,
		ok_woman: `🙆`,
		information_desk_person: `💁`,
		raising_hand: `🙋`,
		bow: `🙇`,
		facepalm: `🤦`,
		shrug: `🤷`,
		musical_score: `🎼`,
		heavy_dollar_sign: `💲`,
		copyright: `©️`,
		registered: `®️`,
		tm: `™️`,
		infinity: `♾️`,
		wavy_dash: `〰️`,
		white_check: `✅`,
		star_of_david: `✡️`,
		peace_symbol: `☮️`,
		yin_yang: `☯️`,
		wheel_of_dharma: `☸️`,
		atom_symbol: `⚛️`,
		radioactive: `☢️`,
		biohazard: `☣️`,
		zap_symbol: `⚡`,
	},
	mYe = Object.entries(C$)
		.map(([e, t]) => ({ name: e, char: t }))
		.sort((e, t) => e.name.localeCompare(t.name)),
	w$ = /[a-z0-9_+-]/i;
function hYe(e, t = 10) {
	let n = e.toLowerCase();
	if (n.length === 0) return [];
	let r = [],
		i = [];
	for (let e of mYe) {
		let t = e.name.indexOf(n);
		t === 0 ? r.push(e) : t > 0 && i.push(e);
	}
	return [...r, ...i].slice(0, t);
}
function gYe(e, t) {
	let n = t - 1;
	for (; n >= 0 && w$.test(e[n]); ) n--;
	if (n < 0 || e[n] !== `:`) return null;
	let r = n > 0 ? e[n - 1] : ``;
	if (r && w$.test(r)) return null;
	let i = e.slice(n + 1, t);
	return i.length < 1 ? null : { start: n, query: i };
}
function _Ye(e) {
	return e.replace(/:([a-z0-9_+-]+):/gi, (e, t) => C$[t.toLowerCase()] ?? e);
}
var vYe = 2e3,
	yYe = [`game`, `team`, `party`];
function T$(e) {
	return `dm:${e}`;
}
function E$(e) {
	return e.startsWith(`dm:`) ? e.slice(3) : null;
}
var bYe = class e {
		inputHistory = [];
		inputHistoryIndex = 0;
		log = [];
		autoComplete = { active: !1, index: 0, list: [] };
		pendingAutoCompletes = [];
		emojiAutoComplete = { active: !1, index: 0, matches: [], start: 0, end: 0 };
		inputValue = ``;
		showInput = !1;
		channel = `game`;
		teamAvailable = !1;
		isInputCommandMode = !1;
		isInputWorldEditMode = !1;
		interactingWithLog = !1;
		lastOpenedAt = 0;
		constructor() {
			hc(this), vt((e) => this.runCommand(e));
		}
		setAutoCompleteDefault() {
			(this.autoComplete.active = !1),
				(this.autoComplete.index = 0),
				(this.autoComplete.list = []);
		}
		resetAutoComplete() {
			(this.pendingAutoCompletes = []), this.setAutoCompleteDefault();
		}
		setEmojiAutoCompleteDefault() {
			(this.emojiAutoComplete.active = !1),
				(this.emojiAutoComplete.index = 0),
				(this.emojiAutoComplete.matches = []),
				(this.emojiAutoComplete.start = 0),
				(this.emojiAutoComplete.end = 0);
		}
		updateEmojiAutoComplete(e, t) {
			if (this.isInputCommandMode) return this.setEmojiAutoCompleteDefault();
			let n = gYe(e, t);
			if (!n) return this.setEmojiAutoCompleteDefault();
			let r = hYe(n.query);
			if (r.length === 0) return this.setEmojiAutoCompleteDefault();
			(this.emojiAutoComplete.active = !0),
				(this.emojiAutoComplete.matches = r),
				(this.emojiAutoComplete.start = n.start),
				(this.emojiAutoComplete.end = t),
				(this.emojiAutoComplete.index = 0);
		}
		moveEmojiSelection(e) {
			let t = this.emojiAutoComplete.matches.length;
			t !== 0 &&
				(this.emojiAutoComplete.index =
					(((this.emojiAutoComplete.index + e) % t) + t) % t);
		}
		confirmEmojiSelection(e = this.emojiAutoComplete.index) {
			let t = this.emojiAutoComplete;
			if (!t.active) return null;
			let n = t.matches[e];
			if (!n) return null;
			let r = n.char + ` `;
			this.inputValue =
				this.inputValue.slice(0, t.start) + r + this.inputValue.slice(t.end);
			let i = t.start + r.length;
			return this.setEmojiAutoCompleteDefault(), i;
		}
		runCommand(e) {
			let t = e.trim();
			if (!t) return;
			let n = t.startsWith(`/`) ? t : `/${t}`,
				r = n.slice(1);
			if ((Kr(), !$.inGame()))
				return (
					x$.tryExecute(r, $) || y$.tryExecute(r, $) || h$.tryExecute(r, $),
					void 0
				);
			S$.tryExecuteClientside(r, $) || X.sendPacket(new IH({ text: n }));
		}
		submit(e) {
			try {
				let t = this.inputValue;
				if (((t = t.trimEnd()), t === ``)) return;
				let n = t;
				if (
					OX() &&
					!this.isInputWorldEditMode &&
					MGe(n, this.isInputCommandMode)
				) {
					this.addChat({
						text: `\\red\\Chat is turned off in your CrazyGames settings.`,
					});
					return;
				}
				this.isInputWorldEditMode
					? (t = `//` + t)
					: this.isInputCommandMode && (t = `/` + t),
					this.inputHistory[0] != t && this.inputHistory.unshift(t);
				let r = this.isInputCommandMode ? n : _Ye(n),
					i = E$(this.channel);
				if (!e.inGame()) {
					if (n.startsWith(`/`)) {
						let t = n.slice(1);
						if (
							x$.tryExecute(t, e) ||
							y$.tryExecute(t, e) ||
							h$.tryExecute(t, e)
						)
							return;
					}
					i ? e.whispers.send(i, r) : e.party.sendChat(r);
					return;
				}
				if (
					this.isInputCommandMode &&
					!this.isInputWorldEditMode &&
					S$.tryExecuteClientside(n, e)
				)
					return;
				!this.isInputCommandMode && i
					? e.whispers.send(i, r)
					: !this.isInputCommandMode && this.channel === `party`
						? e.party.sendChat(r)
						: X.sendPacket(
								new IH({
									text: this.isInputCommandMode ? t : r,
									channel:
										!this.isInputCommandMode && this.channel === `team`
											? `team`
											: void 0,
								}),
							);
			} catch (e) {
				S.error(`Error sending chat`, e);
			} finally {
				this.closeInput();
			}
		}
		get channels() {
			let e = [];
			for (let t of $.whispers.conversations.keys()) e.push(T$(t));
			return [...yYe, ...e];
		}
		isChannelAvailable(e) {
			if (e === `game`) return $.inGame();
			if (e === `team`) return this.teamAvailable;
			if (e === `party`) return $.party.inParty;
			let t = E$(e);
			return t ? $.whispers.isReachable(t) : !0;
		}
		get dmTargetUuid() {
			return E$(this.channel);
		}
		get dmTargetName() {
			let e = this.dmTargetUuid;
			return e ? ($.whispers.conversations.get(e)?.username ?? null) : null;
		}
		get hasMultipleChannels() {
			return this.channels.filter((e) => this.isChannelAvailable(e)).length > 1;
		}
		setChannel(e) {
			this.channel = e;
			let t = E$(e);
			t
				? $.whispers.setActive(t)
				: $.info.menus.isOpen(`messages`) || $.whispers.setActive(null);
		}
		cycleChannel(e = !1) {
			let t = this.channels,
				n = t.length;
			if (n === 0) return;
			let r = Math.max(0, t.indexOf(this.channel));
			for (let i = 1; i <= n; i++) {
				let a = t[(((r + (e ? -i : i)) % n) + n) % n];
				if (this.isChannelAvailable(a)) {
					this.setChannel(a);
					return;
				}
			}
		}
		ensureChannelAvailable() {
			if (this.isChannelAvailable(this.channel)) return;
			let e = this.channels.find((e) => this.isChannelAvailable(e));
			this.setChannel(e ?? `game`);
		}
		setTeamAvailable(e) {
			(this.teamAvailable = e),
				!e && this.channel === `team` && this.ensureChannelAvailable();
		}
		getHistory(e) {
			if (
				(e === `up`
					? this.inputHistoryIndex++
					: e === `down` && this.inputHistoryIndex--,
				(this.inputHistoryIndex = (0, N.clamp)(
					this.inputHistoryIndex,
					0,
					this.inputHistory.length,
				)),
				this.inputHistoryIndex <= 0)
			)
				return (this.inputHistoryIndex = 0), this.setInputValue(``);
			this.setInputValue(this.inputHistory[this.inputHistoryIndex - 1]);
		}
		setInputValue(e) {
			e.startsWith(`//`)
				? ((this.inputValue = e.substring(2)),
					(this.isInputCommandMode = !0),
					(this.isInputWorldEditMode = !0))
				: e[0] === `/`
					? ((this.inputValue = e.substring(1)),
						(this.isInputCommandMode = !0),
						(this.isInputWorldEditMode = !1))
					: ((this.inputValue = e),
						(this.isInputCommandMode = !1),
						(this.isInputWorldEditMode = !1));
		}
		openInput(e = !1) {
			(this.isInputCommandMode = e),
				(this.isInputWorldEditMode = !1),
				(this.showInput = !0),
				(this.lastOpenedAt = Date.now()),
				Q.hasMenuOpen() || EB();
		}
		openWithText(e) {
			this.openInput(), this.setInputValue(e);
		}
		closeInput() {
			(this.inputHistoryIndex = 0),
				(this.showInput = !1),
				(this.isInputCommandMode = !1),
				(this.isInputWorldEditMode = !1),
				(this.inputValue = ``),
				this.setAutoCompleteDefault(),
				this.setEmojiAutoCompleteDefault(),
				Q.hasMenuOpen() || TB();
		}
		filterUsernames(e) {
			let t = e.text;
			if (!t) return e;
			for (let n of $.world.playersIterator()) {
				let r = n.profile.username;
				t.includes(n.profile.prevUsername) &&
					(e.text = t.replace(n.profile.prevUsername, r));
			}
			return e;
		}
		addChat(e) {
			if (
				!(e.from && AX.isBlocked(e.from)) &&
				!(e.from && OX() && e.from !== Z?.profile?.uuid)
			) {
				if ((Q.isPoki && (e = this.filterUsernames(e)), e.toast))
					return nn.show(e);
				this.buzzOnMention(e.text),
					this.log.push({ ...e, t: Date.now(), timer: 0 }),
					this.log.length > vYe && this.log.shift();
			}
		}
		buzzOnMention(e) {
			if (!e) return;
			let t = Z?.name;
			if (!t) return;
			let n = e.replace(/\\[^\\]*\\/g, ``).toLowerCase(),
				r = t.toLowerCase();
			n.includes(r) && (n.trimStart().startsWith(r + `:`) || Vt.notify());
		}
		clear() {
			this.log = [];
		}
		get autoCompleteRequested() {
			return this.pendingAutoCompletes.length > 0;
		}
		requestTabComplete(e = !1) {
			this.autoComplete.active
				? this.updateInputWithAutoComplete(e)
				: this.autoCompleteRequested || this.sendTabComplete(!1);
		}
		queueAutoComplete() {
			for (let e of this.pendingAutoCompletes) e.autoShow = !0;
			if (
				this.inputValue.length === 0 ||
				(!this.isInputCommandMode && !this.autoShowsUsernames())
			) {
				this.setAutoCompleteDefault();
				return;
			}
			this.sendTabComplete(!0);
		}
		autoShowsUsernames() {
			return !Q.isMobile || !$.inGame()
				? !1
				: this.currentCompletionWord().length >= e.MOBILE_USERNAME_MIN_CHARS;
		}
		static MOBILE_USERNAME_MIN_CHARS = 2;
		acceptSuggestionOnSpace(e) {
			if (
				!this.isInputCommandMode ||
				!this.autoComplete.active ||
				this.autoComplete.list.length === 0
			)
				return !1;
			let t = e.split(` `),
				n = t[t.length - 1].toLowerCase();
			if (n.length === 0) return !1;
			let r = this.autoComplete.list;
			if (r.some((e) => e.toLowerCase() === n)) return !1;
			let i = this.autoComplete.index >= 0 ? this.autoComplete.index : 0;
			return r[i]?.toLowerCase().startsWith(n)
				? ((this.inputValue = e), this.chooseAutoComplete(i), !0)
				: !1;
		}
		sendTabComplete(e) {
			let t = this.inputValue;
			this.isInputWorldEditMode
				? (t = `//` + t)
				: this.isInputCommandMode && (t = `/` + t),
				t.length !== 0 &&
					(X.sendPacket(new cYe({ message: t })),
					this.pendingAutoCompletes.push({
						autoShow: e,
						word: this.currentCompletionWord(),
					}));
		}
		currentCompletionWord() {
			let e = this.inputValue.split(` `);
			return e[e.length - 1];
		}
		autoCompleteReceived(e) {
			let t = this.pendingAutoCompletes.shift();
			if (!this.showInput || !t) return;
			let n = this.currentCompletionWord();
			if (!n.toLowerCase().startsWith(t.word.toLowerCase())) return;
			let r = this.isInputWorldEditMode ? /^\/\// : /^\//,
				i = n.toLowerCase(),
				a = e.matches
					.map((e) => e.replace(r, ``))
					.filter((e) => e.toLowerCase().startsWith(i));
			if (a.length === 0) {
				this.setAutoCompleteDefault();
				return;
			}
			(this.autoComplete.active = !0),
				(this.autoComplete.list = a),
				(this.autoComplete.index = -1),
				t.autoShow || this.updateInputWithAutoComplete(!1);
		}
		updateInputWithAutoComplete(t) {
			let n = this.autoComplete.list,
				r = this.autoComplete.index;
			if (n.length === 1) {
				this.setAutoCompleteDefault(),
					(this.inputValue = e.trimLastWord(this.inputValue) + n[0] + ` `);
				return;
			}
			let i =
					r < 0
						? t
							? n.length - 1
							: 0
						: (r + (t ? -1 : 1) + n.length) % n.length,
				a = n[i];
			(this.autoComplete.index = i),
				(this.inputValue = e.trimLastWord(this.inputValue) + a);
		}
		previewAutoComplete(t) {
			let n = this.autoComplete.list[t];
			n !== void 0 &&
				((this.autoComplete.index = t),
				(this.inputValue = e.trimLastWord(this.inputValue) + n));
		}
		chooseAutoComplete(t) {
			let n = this.autoComplete.list[t];
			n !== void 0 &&
				((this.inputValue = e.trimLastWord(this.inputValue) + n + ` `),
				this.setAutoCompleteDefault());
		}
		confirmTabComplete() {
			this.chooseAutoComplete(
				this.autoComplete.index >= 0 ? this.autoComplete.index : 0,
			);
		}
		static trimLastWord(e) {
			return e.replace(/^\S*$/, ``).replace(/ \S*?$/, ` `);
		}
	},
	D$ = 32,
	O$ = 16,
	k$ = 8,
	A$ = [`up`, `down`, `north`, `south`, `east`, `west`],
	j$ = -16,
	M$ = 32,
	xYe = -128,
	SYe = 128,
	CYe = -64,
	wYe = 64,
	N$ = { min: [0, 0, 0], max: [1, 1, 1] },
	P$ = 1 / 32;
function F$(e, t) {
	throw Error(`Dynamic block ${e}: ${t}`);
}
function I$(e) {
	if (e.crop != null) {
		e.facing != null && F$(e.name, `crop and facing are mutually exclusive`),
			e.variant != null &&
				e.variant !== `none` &&
				F$(e.name, `crop and variant are mutually exclusive`);
		let t = e.crop.maxAge;
		return (
			(!Number.isInteger(t) || t < 1 || t > 15) &&
				F$(e.name, `crop.maxAge must be an integer 1..15`),
			t + 1
		);
	}
	let t = W$(e);
	if (t === `stairs`) return kYe;
	if (t === `slab`) return AYe;
	if (e.facing == null) return 1;
	if (e.facing === `horizontal`) return 4;
	F$(e.name, `facing must be "horizontal" (got ${JSON.stringify(e.facing)})`);
}
function L$(e, t) {
	let n = e.stages;
	return n.length === e.maxAge + 1
		? n[Math.min(t, n.length - 1)]
		: n[Math.min(n.length - 1, Math.floor((t * n.length) / (e.maxAge + 1)))];
}
function R$(e) {
	return e.facing === `horizontal`;
}
function z$(e, t) {
	let n = ((t % 4) + 4) % 4;
	if (n === 0) return e;
	let r = e.min[0],
		i = e.min[2],
		a = e.max[0],
		o = e.max[2],
		s = e.min[1],
		c = e.max[1];
	for (let e = 0; e < n; e++) {
		let e = [i, o],
			t = [1 - r, 1 - a];
		(r = Math.min(...e)),
			(a = Math.max(...e)),
			(i = Math.min(...t)),
			(o = Math.max(...t));
	}
	return { min: [r, s, i], max: [a, c, o] };
}
function B$(e, t = !1) {
	let n = (e.horizontalIndex + 2) % 4;
	return t ? (n + 3) % 4 : n;
}
var TYe = new Set([`stairs`, `inner_stairs`, `outer_stairs`]);
function EYe(e) {
	let t = typeof e == `string` ? e : e?.parent;
	for (let e = 0; t != null && e < 16; e++) {
		if (TYe.has(t)) return !0;
		t = Vp(t);
	}
	return !1;
}
var DYe = [
		{
			name: `facing`,
			type: `enum`,
			num_values: 4,
			values: [`south`, `west`, `north`, `east`],
		},
		{ name: `half`, type: `enum`, num_values: 2, values: [`top`, `bottom`] },
		{
			name: `shape`,
			type: `enum`,
			num_values: 5,
			values: [
				`straight`,
				`inner_left`,
				`inner_right`,
				`outer_left`,
				`outer_right`,
			],
		},
		{ name: `waterlogged`, type: `bool`, num_values: 2 },
	],
	OYe = [
		{
			name: `type`,
			type: `enum`,
			num_values: 3,
			values: [`top`, `bottom`, `double`],
		},
		{ name: `waterlogged`, type: `bool`, num_values: 2 },
	],
	kYe = 80,
	AYe = 6;
function jYe() {
	return F.HORIZONTALS.indexOf(F.EAST) * 20 + 10 + 0 + 1;
}
var MYe = 3,
	V$ = { min: [0, 0, 0], max: [1, 0.5, 1] },
	H$ = { min: [0.5, 0.5, 0], max: [1, 1, 1] };
function U$(e, t) {
	let n = e;
	return (
		Array.isArray(n?.min) &&
		Array.isArray(n?.max) &&
		n.min.length === 3 &&
		n.max.length === 3 &&
		n.min.every((e, n) => e === t.min[n]) &&
		n.max.every((e, n) => e === t.max[n])
	);
}
function NYe(e, t) {
	if (e.collision == null) return !0;
	if (e.collision === `block` || e.collision === `empty`) return !1;
	let n = Array.isArray(e.collision) ? e.collision : [e.collision];
	return n.length === 1
		? U$(n[0], V$)
		: t === `stairs` && n.length === 2
			? (U$(n[0], V$) && U$(n[1], H$)) || (U$(n[0], H$) && U$(n[1], V$))
			: !1;
}
function W$(e) {
	if (e.crop != null) return null;
	if (e.variant != null)
		return e.variant === `none`
			? null
			: (e.variant !== `stairs` &&
					e.variant !== `slab` &&
					F$(
						e.name,
						`variant must be "stairs", "slab" or "none" (got ${JSON.stringify(e.variant)})`,
					),
				e.variant);
	let t = typeof e.model == `string` ? e.model : e.model?.parent;
	if (t == null) return null;
	let n =
		t === `stairs` ||
		(t.endsWith(`_stairs`) && t !== `inner_stairs` && t !== `outer_stairs`)
			? `stairs`
			: t === `slab` || t.endsWith(`_slab`)
				? `slab`
				: null;
	return n == null ? null : NYe(e, n) ? n : null;
}
var G$ = [`#inner`, `#outer`, `#top`, `#double`];
function PYe(e, t, n) {
	let r = typeof t == `string` ? t : t?.parent,
		i =
			typeof t == `object` &&
			t &&
			t.textures &&
			Object.keys(t.textures).length > 0
				? t.textures
				: void 0,
		a = [];
	return (
		n === `stairs`
			? r === `stairs`
				? i &&
					(a.push({
						key: `${e.name}#inner`,
						model: { parent: `inner_stairs`, textures: i },
					}),
					a.push({
						key: `${e.name}#outer`,
						model: { parent: `outer_stairs`, textures: i },
					}))
				: r != null &&
					r.endsWith(`_stairs`) &&
					(a.push({
						key: `${e.name}#inner`,
						model: { parent: `${r}_inner`, ...(i ? { textures: i } : {}) },
					}),
					a.push({
						key: `${e.name}#outer`,
						model: { parent: `${r}_outer`, ...(i ? { textures: i } : {}) },
					}))
			: r === `slab`
				? i &&
					(a.push({
						key: `${e.name}#top`,
						model: { parent: `slab_top`, textures: i },
					}),
					a.push({
						key: `${e.name}#double`,
						model: { parent: `cube_bottom_top`, textures: i },
					}))
				: r != null &&
					r.endsWith(`_slab`) &&
					(a.push({
						key: `${e.name}#top`,
						model: { parent: `${r}_top`, ...(i ? { textures: i } : {}) },
					}),
					i &&
						a.push({
							key: `${e.name}#double`,
							model: { parent: `cube_bottom_top`, textures: i },
						})),
		a
	);
}
function K$(e, t, n, r) {
	if (!Array.isArray(e) || e.length !== t) return null;
	for (let t of e)
		if (typeof t != `number` || !Number.isFinite(t) || t < n || t > r)
			return null;
	return e;
}
function FYe(e, t) {
	let n = K$(t?.from, 3, j$, M$),
		r = K$(t?.to, 3, j$, M$);
	(!n || !r) && F$(e, `model element needs numeric from/to within [-16, 32]`);
	let i = { from: [...n], to: [...r], faces: {} };
	if (t.rotation != null) {
		let n = K$(t.rotation.origin, 3, CYe, wYe),
			r = t.rotation.axis,
			a = t.rotation.angle;
		(!n || (r !== `x` && r !== `y` && r !== `z`)) &&
			F$(e, `bad element rotation origin/axis`),
			(typeof a != `number` || !Number.isFinite(a) || Math.abs(a) > 45) &&
				F$(e, `element rotation angle must be within ±45`),
			a !== 0 &&
				(i.rotation = {
					origin: [...n],
					axis: r,
					angle: a,
					...(t.rotation.rescale === !0 ? { rescale: !0 } : {}),
				});
	}
	let a = 0;
	for (let n of A$) {
		let r = t?.faces?.[n];
		if (r == null) continue;
		(typeof r.texture != `string` ||
			r.texture.length > 128 ||
			!r.texture.startsWith(`#`)) &&
			F$(
				e,
				`element face ${n} needs a "#var" texture ref bound via the model's textures map`,
			);
		let o = { texture: r.texture };
		if (r.uv != null) {
			let t = K$(r.uv, 4, xYe, SYe);
			t || F$(e, `element face ${n} has a bad uv`), (o.uv = [...t]);
		}
		r.cullface != null &&
			(A$.includes(r.cullface) || F$(e, `element face ${n} has a bad cullface`),
			(o.cullface = r.cullface)),
			r.rotation != null &&
				([0, 90, 180, 270].includes(r.rotation) ||
					F$(e, `element face ${n} rotation must be 0/90/180/270`),
				(o.rotation = r.rotation)),
			(i.faces[n] = o),
			a++;
	}
	return a === 0 && F$(e, `model element has no faces`), i;
}
function IYe(e) {
	return e.model == null
		? ((typeof e.texture != `string` ||
				e.texture.length === 0 ||
				e.texture.length > 128) &&
				F$(e.name, `needs a texture (full-cube shorthand) or a model`),
			null)
		: q$(e.name, e.model);
}
function q$(e, t) {
	let n = (t) => {
		(t.length === 0 || t.length > 64) && F$(e, `bad model parent name`),
			zp() && !Bp(t) && F$(e, `unknown model parent "${t}"`);
	};
	if (typeof t == `string`) return n(t), { parent: t };
	typeof t != `object` && F$(e, `model must be a model name or a model object`);
	let r = {};
	if (
		(t.parent != null &&
			(typeof t.parent != `string` && F$(e, `model parent must be a string`),
			n(t.parent),
			(r.parent = t.parent)),
		t.textures != null)
	) {
		typeof t.textures != `object` && F$(e, `model textures must be a map`);
		let n = Object.entries(t.textures);
		n.length > O$ && F$(e, `too many model textures (max ${O$})`),
			(r.textures = {});
		for (let [t, i] of n)
			(t.length === 0 || t.length > 32) && F$(e, `bad model texture key`),
				(typeof i != `string` || i.length === 0 || i.length > 128) &&
					F$(e, `bad model texture value for "${t}"`),
				(r.textures[t] = i);
	}
	return (
		t.elements != null &&
			(Array.isArray(t.elements) || F$(e, `model elements must be an array`),
			t.elements.length > D$ && F$(e, `too many model elements (max ${D$})`),
			(r.elements = t.elements.map((t) => FYe(e, t)))),
		r.parent == null &&
			(r.elements == null || r.elements.length === 0) &&
			F$(e, `model needs a parent and/or elements`),
		t.sway === !0 && (r.sway = !0),
		r
	);
}
function LYe(e, t) {
	let n = K$(t?.min, 3, 0, 1.5),
		r = K$(t?.max, 3, 0, 1.5);
	(!n || !r) && F$(e, `collision box needs numeric min/max within [0, 1.5]`);
	for (let t of [0, 2])
		(n[t] > 1 || r[t] > 1) &&
			F$(
				e,
				`collision boxes may only extend past the cell vertically (y up to 1.5)`,
			);
	for (let t = 0; t < 3; t++)
		r[t] <= n[t] && F$(e, `collision box needs max > min on every axis`);
	return { min: [n[0], n[1], n[2]], max: [r[0], r[1], r[2]] };
}
function J$(e, t) {
	let n = [...e.min],
		r = [...e.max],
		i = [1, t, 1];
	for (let e = 0; e < 3; e++) {
		if (r[e] - n[e] >= P$) continue;
		let t = (r[e] + n[e]) / 2;
		(n[e] = Math.max(0, t - P$ / 2)),
			(r[e] = Math.min(i[e], n[e] + P$)),
			(n[e] = Math.max(0, r[e] - P$));
	}
	return { min: n, max: r };
}
function RYe(e) {
	if (e == null || typeof e == `string` || !e.elements?.length) return null;
	let t = [1 / 0, 1 / 0, 1 / 0],
		n = [-1 / 0, -1 / 0, -1 / 0];
	for (let r of e.elements)
		for (let e = 0; e < 3; e++)
			(t[e] = Math.min(t[e], r.from[e] / 16, r.to[e] / 16)),
				(n[e] = Math.max(n[e], r.from[e] / 16, r.to[e] / 16));
	for (let e = 0; e < 3; e++)
		(t[e] = Math.min(Math.max(t[e], 0), 1)),
			(n[e] = Math.min(Math.max(n[e], 0), 1));
	return J$({ min: t, max: n }, 1);
}
function zYe(e, t) {
	let n = RYe(t),
		r;
	if (e.collision == null) r = [n ?? N$];
	else if (e.collision === `block`) r = [N$];
	else if (e.collision === `empty`) r = [];
	else {
		let t = Array.isArray(e.collision) ? e.collision : [e.collision];
		t.length > k$ && F$(e.name, `too many collision boxes (max ${k$})`),
			(r = t.map((t) => J$(LYe(e.name, t), 1.5)));
	}
	let i = n;
	if (i == null && r.length > 0) {
		let e = [1 / 0, 1 / 0, 1 / 0],
			t = [-1 / 0, -1 / 0, -1 / 0];
		for (let n of r)
			for (let r = 0; r < 3; r++)
				(e[r] = Math.min(e[r], n.min[r])), (t[r] = Math.max(t[r], n.max[r]));
		i = { min: e, max: [t[0], Math.min(t[1], 1), t[2]] };
	}
	(i ??= N$),
		e.opaque != null &&
			typeof e.opaque != `boolean` &&
			F$(e.name, `opaque must be a boolean`),
		e.translucent != null &&
			typeof e.translucent != `boolean` &&
			F$(e.name, `translucent must be a boolean`),
		e.translucent &&
			e.opaque === !0 &&
			F$(e.name, `translucent blocks cannot be opaque`);
	let a = e.translucent ? !1 : (e.opaque ?? t == null),
		o = r.length === 1 && r[0] === N$;
	return { bounds: i, collision: r, opaque: a, shaped: t != null || !a || !o };
}
function Y$(e, t) {
	if (e.drop?.item) {
		let t = W.getItemByName(e.drop.item);
		if (t) return t;
	}
	return W.getItemByBlock(t);
}
function X$(e) {
	let t = e.drop;
	if (!t) return 1;
	let n = t.min ?? 1,
		r = t.max ?? n;
	return r > n ? n + Math.floor(Math.random() * (r - n + 1)) : n;
}
function Z$(e) {
	if (!Bp(e)) return null;
	let t = Vp(e);
	return t != null && !Bp(t) ? null : new V(e);
}
function Q$(e) {
	if (typeof e != `string`) return null;
	let t = e.trim().replace(/^#/, ``);
	return /^[0-9a-fA-F]{6}$/.test(t)
		? {
				r: parseInt(t.slice(0, 2), 16),
				g: parseInt(t.slice(2, 4), 16),
				b: parseInt(t.slice(4, 6), 16),
			}
		: null;
}
var BYe = class extends Xp {
		constructor(e) {
			super(e.name, R.plants, z.grass),
				(this.def = e),
				(this.needsRandomTick = !0),
				(this.lightOpacity = 0),
				this.setBlockBounds(0.1, 0, 0.1, 0.9, 0.25, 0.9);
		}
		get crop() {
			return this.def.crop;
		}
		hasItemForm() {
			return !1;
		}
		showInCreativeMenu() {
			return !1;
		}
		getModel(e) {
			let t = e.getProp(`age`);
			return new V(`${this.name}#age${t}`);
		}
		canPlaceBlockOn(e) {
			let t = this.crop.soil ?? `farmland`,
				n = G.tryFromName(t);
			return n != null && e.equals(n);
		}
		canBlockStay(e, t) {
			return this.canPlaceBlockOn(e.getBlockState(t.down()).getBlock());
		}
		updateTick(e, t, n) {
			if ((super.updateTick(e, t, n), !this.canBlockStay(e, t))) {
				e.setAir(t);
				return;
			}
			let r = n.getProp(`age`);
			if (r < this.crop.maxAge) {
				let i = Ab.getGrowthChance(this, e, t);
				Math.floor(Math.random() * (25 / i + 1)) === 0 &&
					e.setBlockState(t, n.withState(`age`, r + 1), 2);
			}
		}
		canPlaceBlockAt(e, t) {
			return super.canPlaceBlockAt(e, t) && this.canBlockStay(e, t);
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBlockStay(e, t) || e.setAir(t);
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		grow(e, t, n) {
			let r = n.getProp(`age`) + Math.floor(Math.random() * 4) + 2;
			r > this.crop.maxAge && (r = this.crop.maxAge),
				e.setBlockState(t, n.withState(`age`, r), 2);
		}
		canGrow(e, t, n, r) {
			return n.getProp(`age`) < this.crop.maxAge;
		}
		canUseBonemeal(e, t, n) {
			return !0;
		}
		getSeedItem() {
			return W.getItemByName(this.crop.seed);
		}
		getCropItem() {
			return W.getItemByName(this.crop.crop ?? this.crop.seed);
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			if ((super.dropBlockAsItemWithChance(e, t, n, r, 0), !e.isServer)) return;
			let a = n.getProp(`age`);
			if (a >= this.crop.maxAge) {
				let n = this.getSeedItem();
				if (!n) return;
				let r = 3 + i;
				for (let i = 0; i < r; ++i)
					Math.floor(Math.random() * 15) <= a &&
						Xp.spawnAsEntity(e, t, new U(n, 1, 0));
			}
		}
		getItemDropped(e) {
			let t = e?.getProp(`age`);
			return (
				(t != null && t >= this.crop.maxAge
					? this.getCropItem()
					: this.getSeedItem()) ?? W.getItemByBlock(this)
			);
		}
		getQuantityDrop(e, t) {
			return 1;
		}
		getItem(e, t) {
			return this.getSeedItem() ?? W.getItemByBlock(this);
		}
		getStateFromMeta(e) {
			return this.defaultState.withState(`age`, Math.min(e, this.crop.maxAge));
		}
		getMetaFromState(e) {
			return e.getProp(`age`);
		}
	},
	$$ = class extends Xp {
		constructor(e) {
			super(e.name, R.rock, z.stone),
				(this.def = e),
				(this.stairsFrontCache = null),
				(this.tint = Q$(e.tint));
		}
		isStairsFront() {
			return this.stairsFrontCache == null
				? zp()
					? ((this.stairsFrontCache = EYe(this.def.model)),
						this.stairsFrontCache)
					: !1
				: this.stairsFrontCache;
		}
		getModel(e) {
			let t = new V(this.name);
			if (R$(this.def)) {
				let n = e.getProp(`facing`);
				t.rotate((B$(n, this.isStairsFront()) * -Math.PI) / 2, P.Y);
			}
			return t;
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			if (!R$(this.def)) return this.defaultState;
			let c = s.getHorizontalDirection();
			return this.defaultState.withState(
				`facing`,
				this.isStairsFront() ? c : c.getOpposite(),
			);
		}
		getInventoryModel() {
			let e = `${this.name}#inventory`;
			return new V(Bp(e) ? e : this.name);
		}
		showInCreativeMenu(e = !1) {
			return this.def.hidden ? !1 : super.showInCreativeMenu(e);
		}
		colorMultiplier(e, t, n = -1) {
			return this.tint ?? super.colorMultiplier(e, t, n);
		}
		isTranslucent() {
			return this.def.translucent === !0;
		}
		getItemDropped() {
			return Y$(this.def, this);
		}
		getQuantityDrop() {
			return X$(this.def);
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			super.dropBlockAsItemWithChance(e, t, n, r, i);
			let a = this.def.drop?.xp;
			a != null &&
				a > 0 &&
				this.getItemDropped() != W.getItemByBlock(this) &&
				this.dropXpOnBlockBreak(e, t, a);
		}
	},
	VYe = class extends $$ {
		constructor(e, t) {
			super(e),
				(this.baseBounds = t.bounds),
				this.setBlockBounds(
					t.bounds.min[0],
					t.bounds.min[1],
					t.bounds.min[2],
					t.bounds.max[0],
					t.bounds.max[1],
					t.bounds.max[2],
				),
				(this.collisionBoxes = t.collision),
				t.opaque || (this.lightOpacity = 0);
		}
		facingTurns(e) {
			return R$(this.def) ? B$(e.getProp(`facing`), this.isStairsFront()) : 0;
		}
		rotatedCollision(e) {
			let t = this.facingTurns(e);
			return t === 0
				? this.collisionBoxes
				: this.collisionBoxes.map((e) => z$(e, t));
		}
		getBoundingBox(e) {
			let t = z$(this.baseBounds, this.facingTurns(e));
			return new rr(
				new E(t.min[0], t.min[1], t.min[2]),
				new E(t.max[0], t.max[1], t.max[2]),
			);
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = this.getBoundingBox(e.getBlockState(t));
			this.setBlockBounds(n.min.x, n.min.y, n.min.z, n.max.x, n.max.y, n.max.z);
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			for (let e of this.rotatedCollision(n)) {
				let n = new rr(
					new E(t.x + e.min[0], t.y + e.min[1], t.z + e.min[2]),
					new E(t.x + e.max[0], t.y + e.max[1], t.z + e.max[2]),
				);
				r.intersectsBox(n) && i.push(n);
			}
		}
		getCollisionBoundingBox(e, t, n) {
			let r = this.rotatedCollision(n);
			if (r.length === 0) return null;
			let i = new rr(new E(1 / 0, 1 / 0, 1 / 0), new E(-1 / 0, -1 / 0, -1 / 0));
			for (let e of r)
				i.min.set(
					Math.min(i.min.x, t.x + e.min[0]),
					Math.min(i.min.y, t.y + e.min[1]),
					Math.min(i.min.z, t.z + e.min[2]),
				),
					i.max.set(
						Math.max(i.max.x, t.x + e.max[0]),
						Math.max(i.max.y, t.y + e.max[1]),
						Math.max(i.max.z, t.z + e.max[2]),
					);
			return i;
		}
	},
	HYe = class extends nm {
		constructor(e) {
			super(e.name, R.rock, z.stone, !0),
				(this.def = e),
				(this.tint = Q$(e.tint)),
				(this.lightOpacity = 0);
		}
		shapeModel(e) {
			let t =
				e === `inner_left` || e === `inner_right`
					? `#inner`
					: e === `outer_left` || e === `outer_right`
						? `#outer`
						: null;
			if (t != null) {
				let e = Z$(this.name + t);
				if (e != null) return e;
			}
			return new V(this.name);
		}
		getInventoryModel() {
			let e = `${this.name}#inventory`;
			return Bp(e) ? new V(e) : super.getInventoryModel();
		}
		showInCreativeMenu(e = !1) {
			return this.def.hidden ? !1 : super.showInCreativeMenu(e);
		}
		colorMultiplier(e, t, n = -1) {
			return this.tint ?? super.colorMultiplier(e, t, n);
		}
		isTranslucent() {
			return this.def.translucent === !0;
		}
		getItemDropped() {
			return Y$(this.def, this);
		}
		getQuantityDrop() {
			return X$(this.def);
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			super.dropBlockAsItemWithChance(e, t, n, r, i);
			let a = this.def.drop?.xp;
			a != null &&
				a > 0 &&
				this.getItemDropped() != W.getItemByBlock(this) &&
				this.dropXpOnBlockBreak(e, t, a);
		}
	},
	UYe = class extends em {
		constructor(e, t) {
			super(e.name, R.rock, z.stone, void 0, !0),
				(this.def = e),
				(this.hasDoubleModel = t),
				(this.tint = Q$(e.tint)),
				(this.lightOpacity = 0);
		}
		supportsDouble() {
			return this.hasDoubleModel;
		}
		getModel(e) {
			let t = e.properties.type;
			return t === `top`
				? (Z$(`${this.name}#top`) ??
						new V(this.name).withUVLock().rotate(Math.PI, P.X))
				: t === `double`
					? (Z$(`${this.name}#double`) ?? new V(this.name))
					: new V(this.name);
		}
		getInventoryModel() {
			let e = `${this.name}#inventory`;
			return Bp(e) ? new V(e) : super.getInventoryModel();
		}
		showInCreativeMenu(e = !1) {
			return this.def.hidden ? !1 : super.showInCreativeMenu(e);
		}
		colorMultiplier(e, t, n = -1) {
			return this.tint ?? super.colorMultiplier(e, t, n);
		}
		isTranslucent() {
			return this.def.translucent === !0;
		}
		getItemDropped() {
			return Y$(this.def, this);
		}
		getQuantityDrop(e, t) {
			if (!this.def.drop) return super.getQuantityDrop(e, t);
			let n = X$(this.def);
			return e?.getProp(`type`) === `double` ? n * 2 : n;
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			super.dropBlockAsItemWithChance(e, t, n, r, i);
			let a = this.def.drop?.xp;
			a != null &&
				a > 0 &&
				this.getItemDropped() != W.getItemByBlock(this) &&
				this.dropXpOnBlockBreak(e, t, a);
		}
	},
	e1 = 0;
function t1() {
	return e1;
}
var n1 = [],
	WYe = new Map(),
	r1 = G.DYNAMIC_BLOCK_ID_BASE,
	i1 = G.DYNAMIC_BLOCK_STATE_BASE,
	a1 = null;
function GYe(e) {
	if (!(e.length === 0 || a1 == null))
		try {
			a1(
				e.map((e) => ({
					name: e.name,
					minStateId: e.minStateId,
					maxStateId: e.maxStateId,
				})),
			);
		} catch (e) {
			console.error(`dynamic-block unregister listener failed`, e);
		}
}
function KYe(e, t, n, r) {
	if (typeof e?.name != `string` || !e.name.includes(`:`))
		throw Error(
			`Dynamic block name must be namespaced (pack:block): ${e?.name}`,
		);
	if (t < G.DYNAMIC_BLOCK_ID_BASE || n < G.DYNAMIC_BLOCK_STATE_BASE)
		throw Error(`Dynamic block ${e.name} has non-dynamic id/state ${t}/${n}`);
	qYe(e);
	let i = I$(e),
		a = e.crop != null,
		o = a ? null : W$(e),
		s = a ? null : IYe(e);
	o != null &&
		s == null &&
		(s = {
			parent: o,
			textures: { bottom: e.texture, top: e.texture, side: e.texture },
		});
	let c = o == null ? [] : PYe(e, s, o),
		l = a
			? {
					shaped: !0,
					opaque: !1,
					bounds: { min: [0.1, 0, 0.1], max: [0.9, 0.25, 0.9] },
					collision: [],
				}
			: o == null
				? zYe(e, s)
				: { shaped: !0, opaque: !1, bounds: N$, collision: [] },
		u = a ? (e.hardness ?? 0) : (e.hardness ?? 1.5),
		d = F.HORIZONTALS.indexOf(F.NORTH),
		f =
			o === `stairs`
				? n + jYe()
				: o === `slab`
					? n + MYe
					: R$(e) && !a
						? n + d
						: n,
		p = a
			? [{ name: `age`, type: `int`, num_values: i }]
			: o === `stairs`
				? DYe
				: o === `slab`
					? OYe
					: R$(e)
						? [
								{
									name: `facing`,
									type: `enum`,
									num_values: 4,
									values: [`south`, `west`, `north`, `east`],
								},
							]
						: [];
	if (
		(Jse({
			id: t,
			displayName: e.displayName,
			name: e.name,
			hardness: u,
			resistance: e.resistance ?? u * 5,
			minStateId: n,
			maxStateId: n + i - 1,
			states: p,
			defaultState: f,
			emitLight: e.light ?? 0,
			filterLight: l.opaque ? 15 : 0,
			opaqueCube: l.opaque,
			transparent: !l.opaque,
		}),
		a)
	) {
		let t = e.crop;
		for (let n = 0; n <= t.maxAge; n++)
			Rp(`${e.name}#age${n}`, {
				parent: `crop`,
				textures: { crop: L$(t, n), particle: L$(t, n) },
			});
		Rp(e.name, {
			parent: `crop`,
			textures: { crop: L$(t, 0), particle: L$(t, 0) },
		});
	} else {
		Rp(e.name, s ?? e.texture);
		for (let e of c) Rp(e.key, e.model);
	}
	e.inventoryModel != null &&
		Rp(`${e.name}#inventory`, q$(e.name, e.inventoryModel));
	let m;
	a ||
		((m = r == null ? Cle(e.name) : wle(e.name, r)),
		Hu({
			id: m,
			name: e.name,
			displayName: e.displayName,
			stackSize: 64,
			maxDurability: void 0,
		}));
	try {
		let t = G.addDynamic(
			a
				? new BYe(e)
				: o === `stairs`
					? new HYe(e)
					: o === `slab`
						? new UYe(
								e,
								c.some((t) => t.key === `${e.name}#double`),
							)
						: l.shaped
							? new VYe(e, l)
							: new $$(e),
		);
		return (
			a || W.addDynamic(o === `slab` ? new r_(t) : new im(t)),
			n1.push(t),
			e1++,
			Og(),
			t
		);
	} catch (t) {
		jp(e.name), Hp(e.name), Hp(`${e.name}#inventory`);
		for (let t of G$) Hp(`${e.name}${t}`);
		if (a && e.crop)
			for (let t = 0; t <= e.crop.maxAge; t++) Hp(`${e.name}#age${t}`);
		throw (m != null && Uu(e.name), t);
	}
}
function qYe(e) {
	if (e.crop == null) return;
	let t = e.crop;
	(!Number.isInteger(t.maxAge) || t.maxAge < 1 || t.maxAge > 15) &&
		F$(e.name, `crop.maxAge must be an integer 1..15`),
		(typeof t.seed != `string` || !t.seed) &&
			F$(e.name, `crop.seed is required`),
		t.crop != null &&
			typeof t.crop != `string` &&
			F$(e.name, `crop.crop must be an item name string`),
		t.soil != null &&
			typeof t.soil != `string` &&
			F$(e.name, `crop.soil must be a block name string`),
		(!Array.isArray(t.stages) ||
			t.stages.length < 1 ||
			t.stages.length > t.maxAge + 1) &&
			F$(e.name, `crop.stages must be 1..${t.maxAge + 1} sprite keys`);
	for (let n of t.stages)
		(typeof n != `string` || !n) &&
			F$(e.name, `crop.stages entries must be non-empty sprite keys`);
	(e.collision = `empty`), (e.opaque = !1), (e.hidden = !0);
}
function o1(e) {
	YYe();
	let t = [];
	for (let { id: n, stateId: r, def: i, itemId: a } of e) {
		let e = I$(i);
		WYe.set(i.name, { id: n, stateId: r, stateCount: e }),
			(r1 = Math.max(r1, n + 1)),
			(i1 = Math.max(i1, r + e));
		try {
			KYe(i, n, r, a), t.push(i);
		} catch {}
	}
	for (let e of t) Ih(e.name, e, () => {});
}
function JYe() {
	return n1.map((e) => ({
		id: e.id,
		stateId: e.minStateId,
		def: e.def,
		itemId: W.getItemByName(e.def.name)?.id,
	}));
}
function YYe() {
	GYe(n1);
	let e = new Set();
	for (let t of n1) {
		let n = W.getItemByBlock(t);
		n && (e.add(n.id), W.removeDynamic(n)),
			G.removeDynamic(t),
			jp(t.name),
			Hp(t.name),
			Hp(`${t.name}#inventory`);
		for (let e of G$) Hp(`${t.name}${e}`);
		if (t.def.crop)
			for (let e = 0; e <= t.def.crop.maxAge; e++) Hp(`${t.name}#age${e}`);
		Uu(t.name);
	}
	e.size > 0 && (Hce(e), Oh.removeDynamicSmeltingForIds(e)),
		(n1.length = 0),
		e1++,
		Og();
}
var s1 = null,
	c1 = -1,
	l1 = -1,
	u1 = !1;
function XYe() {
	return $.serverInfo?.serverCategory === `planets`;
}
function d1() {
	let e = XYe();
	return (
		(!s1 || c1 !== Ph() || l1 !== t1() || u1 !== e) &&
			((s1 = Array.from(W.creativeMenuItemsIterator(!1, e))),
			(c1 = Ph()),
			(l1 = t1()),
			(u1 = e)),
		s1
	);
}
var f1 = !1,
	ZYe = 24;
function QYe() {
	if (f1) return;
	f1 = !0;
	let e = d1(),
		t = 0,
		n = () => {
			let r = Math.min(t + ZYe, e.length);
			for (; t < r; t++)
				try {
					mR(e[t]);
				} catch {}
			t < e.length && p1(n);
		};
	p1(n);
}
function p1(e) {
	typeof window.requestIdleCallback == `function`
		? window.requestIdleCallback(e, { timeout: 1e3 })
		: setTimeout(e, 16);
}
var m1 = `recentPlayers`;
function h1(e) {
	return e.replace(/^(?:\\[^\\]*\\)*\[[DWL]?(?:#\d+|T\d+)\]\\reset\\\s*/, ``);
}
var g1 = new (class {
		players = [];
		constructor() {
			hc(this), this.load();
		}
		load() {
			try {
				let e = window.localStorage.getItem(m1);
				if (!e) return;
				let t = JSON.parse(e);
				if (!Array.isArray(t)) return;
				this.players = t
					.filter(
						(e) =>
							e && typeof e.uuid == `string` && typeof e.username == `string`,
					)
					.map((e) => ({ ...e, username: h1(e.username) }))
					.filter((e) => e.persistent || !va(e.username))
					.slice(0, 20);
			} catch (e) {
				S.error(`Failed to load recent players`, e);
			}
		}
		persist() {
			try {
				window.localStorage.setItem(m1, JSON.stringify(this.players));
			} catch (e) {
				S.error(`Failed to save recent players`, e);
			}
		}
		record(e) {
			let t = e.uuid;
			if (!t) return;
			let n = h1(e.name ?? ``);
			n !== `` &&
				(Us(() => {
					let r = {
							uuid: t,
							username: n,
							rank: e.rank,
							discordBoosting: e.discordBoosting,
							skin: e.skin,
							level: e.level,
							persistent: e.persistent,
							lastSeen: Date.now(),
						},
						i = this.players.filter((e) => e.uuid !== t);
					i.unshift(r), (this.players = i.slice(0, 20));
				}),
				this.persist());
		}
		remove(e) {
			Us(() => {
				this.players = this.players.filter((t) => t.uuid !== e);
			}),
				this.persist();
		}
		clear() {
			Us(() => {
				this.players = [];
			}),
				this.persist();
		}
	})(),
	$Ye = (e, t) => {
		if (e.verified && !t.verified) return -1;
		if (!e.verified && t.verified) return 1;
		let n = Xt(t.rank) - Xt(e.rank);
		return n == 0
			? e.name == null || t.name == null
				? 0
				: e.name.localeCompare(t.name)
			: n;
	},
	eXe = class {
		game;
		playerDataMap = new Map();
		sortedPlayerData = [];
		constructor(e) {
			(this.game = e), hc(this);
		}
		handlePacket(e) {
			this.playerDataMap.clear();
			for (let t of e.players) this.applyEntry(t);
			this.rebuildSorted();
		}
		handleDeltaPacket(e) {
			for (let t of e.removedIds) this.playerDataMap.delete(t);
			for (let t of e.upserts) this.applyEntry(t);
			this.rebuildSorted();
		}
		applyEntry(e) {
			if (e.id == null) return;
			let t = this.game.world.getPlayerById(e.id),
				n = Q.isPoki
					? (t?.profile.username ?? e.name)
					: e.name
						? e.name
						: t?.profile.username;
			n && (e.name = n),
				this.playerDataMap.set(e.id, e),
				t && e.name && ((t.name = e.name), t.mesh.UzuUYayCtkhBK()),
				e.uuid === this.game.player.profile.uuid
					? (this.game.serverInfo.permissionLevel = e.permissionLevel)
					: e.persistent &&
						t &&
						g1.record({
							uuid: e.uuid,
							name: t.profile.username,
							rank: e.rank,
							skin: e.skin,
							level: e.level,
							persistent: !0,
						});
		}
		rebuildSorted() {
			this.sortedPlayerData = [...this.playerDataMap.values()]
				.filter((e) => !e.vanished)
				.sort($Ye);
		}
		handlePingPacket(e) {
			let t = !1;
			for (let n of e.pings) {
				let e = this.playerDataMap.get(n.id);
				e && e.ping !== n.ping && ((e.ping = n.ping), (t = !0));
			}
			t && (this.sortedPlayerData = this.sortedPlayerData.slice());
		}
		clear() {
			this.playerDataMap.clear(), (this.sortedPlayerData = []);
		}
		update(e) {
			Object.getOwnPropertyNames(window).filter(
				(e) => e.startsWith(`a`) && e.length === 17,
			).length > 0 &&
				We.publicRequest(`/accounts/update`, { serverId: e }).catch(() => {});
		}
	};
async function tXe(e) {
	Y.skinManager.hasSkin(e) || (await Y.skinManager.downloadSkin(e));
}
var _1 = new Map(),
	v1 = new Map(),
	y1 = new Set(),
	b1 = 0,
	nXe = () => {
		for (let e of _1.values()) URL.revokeObjectURL(e);
		_1.clear(), v1.clear(), b1++, y1.forEach((e) => e());
	},
	rXe = (e) => {
		let t = _1.get(e);
		t && URL.revokeObjectURL(t),
			_1.delete(e),
			v1.delete(e),
			b1++,
			y1.forEach((e) => e());
	},
	x1 = () => {
		let [e, t] = (0, k.useState)(b1);
		return (
			(0, k.useEffect)(() => {
				let e = () => t(b1);
				return (
					y1.add(e),
					e(),
					() => {
						y1.delete(e);
					}
				);
			}, []),
			e
		);
	},
	iXe = async (e) => {
		await tXe(e);
		let t = Y.skinManager.getSkin(e),
			n = t?.atlas;
		if (!n) return S.error(`No atlas found for skin`, e), null;
		let r = n.image,
			i = t.ratio ?? 1,
			a = 8 * i,
			o = eF(a * 4, a * 4);
		if (!o) return null;
		let { canvas: s, ctx: c } = o;
		return (
			(c.imageSmoothingEnabled = !1),
			c.drawImage(r, 8 * i, 8 * i, a, a, 0, 0, a * 4, a * 4),
			c.drawImage(r, 40 * i, 8 * i, a, a, 0, 0, a * 4, a * 4),
			tF(s)
		);
	},
	aXe = async (e = `bob`) => {
		let t = _1.get(e);
		if (t) return t;
		let n = v1.get(e);
		return (
			n ||
				((n = iXe(e).then((t) => (t && _1.set(e, t), t))),
				v1.set(e, n),
				n.finally(() => v1.delete(e))),
			n
		);
	},
	S1 = async (e, t = `bob`) => {
		let n = await aXe(t);
		n && e(n);
	},
	oXe = (e) => {
		let { skinManager: t } = Y,
			n = new Set();
		for (let r of e)
			!r || n.has(r) || (n.add(r), t.hasSkin(r) || t.downloadSkin(r));
	},
	C1 = `LanguageSource`,
	w1 = `GeoCountryCache`,
	sXe = 1440 * 60 * 1e3,
	cXe = 6e3;
function T1() {
	try {
		localStorage.setItem(C1, `user`);
	} catch {}
}
function E1() {
	try {
		localStorage.getItem(C1) !== `user` && localStorage.setItem(C1, `auto`);
	} catch {}
}
function lXe() {
	try {
		return localStorage.getItem(C1);
	} catch {
		return null;
	}
}
async function uXe() {
	try {
		let e = localStorage.getItem(w1);
		if (e) {
			let { country: t, at: n } = JSON.parse(e);
			if (typeof n == `number` && Date.now() - n < sXe) return t ?? null;
		}
	} catch {}
	try {
		let e =
			(
				await Promise.race([
					We.publicRequest(`/geo`, {}),
					new Promise((e, t) => setTimeout(() => t(Error(`geo timeout`)), cXe)),
				])
			).country ?? null;
		try {
			localStorage.setItem(w1, JSON.stringify({ country: e, at: Date.now() }));
		} catch {}
		return e;
	} catch {
		return null;
	}
}
async function dXe() {
	let e = He(lXe(), T.language.value, y());
	if (e === `latch-user`) {
		T1();
		return;
	}
	if (e !== `consult-country`) return;
	let t = h(await uXe());
	!t || t === T.language.value || ((T.language.value = t), E1());
}
var D1 = [
		{ code: `es`, urlPrefix: `es` },
		{ code: `pt-BR`, urlPrefix: `pt-br` },
		{ code: `fr`, urlPrefix: `fr` },
		{ code: `de`, urlPrefix: `de` },
		{ code: `ru`, urlPrefix: `ru` },
	],
	O1 = D1.map((e) => e.urlPrefix);
function fXe(e) {
	let t = e.toLowerCase(),
		n = D1.find((e) => e.urlPrefix === t);
	return n ? n.code : null;
}
function pXe(e) {
	let t = e.split(`/`).filter(Boolean)[0];
	return t ? fXe(t) : null;
}
function k1(e) {
	let t = e.split(`/`).filter(Boolean)[0]?.toLowerCase();
	return t && O1.includes(t) ? t : null;
}
var mXe = 6e4,
	hXe = [2e4, 45e3, 75e3],
	gXe = 1e4,
	A1 = new (class {
		known = null;
		knownUuid = null;
		started = !1;
		postMatchTimers = [];
		start() {
			this.started ||
				((this.started = !0), setInterval(() => void this.poll(), mXe));
		}
		onMatchEnded() {
			for (let e of this.postMatchTimers) clearTimeout(e);
			this.postMatchTimers = hXe.map((e) =>
				setTimeout(() => void this.runCheck(!0), e),
			);
		}
		completedIds(e) {
			return new Set(e.filter((e) => e.completed).map((e) => e.id));
		}
		async poll() {
			this.ensureAccountBaseline() && $.inGame() && (await this.runCheck(!1));
		}
		ensureAccountBaseline() {
			let e = Z.profile;
			return !e?.verified || !e.uuid
				? ((this.known = null), (this.knownUuid = null), !1)
				: (e.uuid !== this.knownUuid &&
						((this.known = null), (this.knownUuid = e.uuid)),
					!0);
		}
		async runCheck(e) {
			if (this.ensureAccountBaseline())
				try {
					let { quests: t } = await qY(e);
					this.check(t);
				} catch {}
		}
		check(e) {
			let t = this.completedIds(e);
			if (this.known === null) {
				this.known = t;
				return;
			}
			for (let t of e)
				t.completed && !t.claimed && !this.known.has(t.id) && this.notify(t);
			this.known = t;
		}
		notify(e) {
			nn.banner({
				title: `Quest Complete!`,
				description: `${e.title} — claim +${e.reward.coins} coins & +${e.reward.xp} XP in the Quests menu`,
				duration: gXe,
			});
		}
	})(),
	_Xe = 6e4,
	vXe = [2e4, 45e3, 75e3],
	yXe = 1e4,
	j1 = new (class {
		known = null;
		knownUuid = null;
		started = !1;
		postMatchTimers = [];
		start() {
			this.started ||
				((this.started = !0), setInterval(() => void this.poll(), _Xe));
		}
		onMatchEnded() {
			for (let e of this.postMatchTimers) clearTimeout(e);
			this.postMatchTimers = vXe.map((e) =>
				setTimeout(() => void this.runCheck(!0), e),
			);
		}
		unlockedIds(e) {
			return new Set(e.filter((e) => e.unlocked).map((e) => e.id));
		}
		async poll() {
			this.ensureAccountBaseline() && $.inGame() && (await this.runCheck(!1));
		}
		ensureAccountBaseline() {
			let e = Z.profile;
			return !e?.verified || !e.uuid
				? ((this.known = null), (this.knownUuid = null), !1)
				: (e.uuid !== this.knownUuid &&
						((this.known = null), (this.knownUuid = e.uuid)),
					!0);
		}
		async runCheck(e) {
			if (this.ensureAccountBaseline())
				try {
					let { badges: t } = await XY(e);
					this.check(t);
				} catch {}
		}
		check(e) {
			let t = this.unlockedIds(e);
			if (this.known === null) {
				this.known = t;
				return;
			}
			for (let t of e) t.unlocked && !this.known.has(t.id) && this.notify(t);
			this.known = t;
		}
		notify(e) {
			nn.banner({
				title: `Badge Unlocked!`,
				description: `${e.title} — view it in Badges`,
				duration: yXe,
			});
		}
	})(),
	M1 = class extends yh {
		constructor(e, t, n) {
			super(t, n), (this.guiID = e), (this.field_174895_b = new Map());
		}
		getField(e) {
			return this.field_174895_b.has(e) ? this.field_174895_b.get(e) : 0;
		}
		setField(e, t) {
			this.field_174895_b.set(e, t);
		}
		getFieldCount() {
			return this.field_174895_b.size;
		}
		isLocked() {
			return !1;
		}
		getGuiID() {
			return this.guiID;
		}
		createContainer(e, t) {
			throw `Not implemented`;
		}
		hasCustomName() {
			return !1;
		}
	},
	bXe = class {
		constructor(e, t) {
			(this.guiID = e), (this.displayName = t);
		}
		createContainer(e, t) {
			throw `Not implemented`;
		}
		getName() {
			return this.displayName;
		}
		hasCustomName() {
			return !0;
		}
		getGuiID() {
			return this.guiID;
		}
		getDisplayName() {
			return this.displayName;
		}
	},
	N1 = new Map(),
	xXe = 0;
function SXe(e) {
	for (let t of e)
		typeof t?.name == `string` && t.name.includes(`:`) && N1.set(t.name, t);
	xXe++;
}
function CXe(e) {
	return N1.get(e);
}
function wXe(e) {
	N1.clear(), SXe(e);
}
var TXe = [
		`General`,
		`Communication`,
		`Teleportation`,
		`Player`,
		`Items & Inventory`,
		`World`,
		`Building`,
		`WorldEdit`,
		`Cosmetics`,
		`Game`,
		`Moderation`,
		`Admin`,
		`Server`,
		`Debug`,
		`Miscellaneous`,
	],
	EXe = [`eggwars`, `skywars`, `duels_bridge`],
	DXe = class {
		constructor(e) {
			(this.recipeList = null), (this.customer = e);
		}
		setCustomer(e) {
			this.customer = e;
		}
		getCustomer() {
			return this.customer;
		}
		getRecipes(e) {
			return this.recipeList;
		}
		setRecipes(e) {
			this.recipeList = e;
		}
		useRecipe(e) {
			e.incrementToolUses();
		}
		verifySellingItem(e) {}
	},
	P1 = 6e4,
	F1 = [];
function I1(e) {
	let t = F1.indexOf(e);
	t >= 0 && F1.splice(t, 1);
}
function L1(e) {
	I1(e);
	try {
		e.howl.stop(e.id);
	} catch {}
}
function OXe(e, t, n) {
	let r = { ...n, handle: e, name: t, stopping: !1 };
	for (
		F1.push(r),
			n.howl.once(
				`end`,
				() => {
					n.howl.loop(n.id) || I1(r);
				},
				n.id,
			),
			n.howl.once(`stop`, () => I1(r), n.id);
		F1.length > 32;
	)
		L1(F1[0]);
}
function kXe(e, t) {
	if (e.stopping) return;
	e.stopping = !0;
	let n = e.volume;
	try {
		let r = e.howl.volume(e.id);
		typeof r == `number` && Number.isFinite(r) && (n = r),
			e.howl.fade(n, 0, t, e.id);
	} catch {
		L1(e);
		return;
	}
	setTimeout(() => L1(e), t);
}
function AXe(e, t = 0) {
	let n = Number.isFinite(t) ? Math.min(Math.max(0, t), P1) : 0,
		r = F1.filter((t) =>
			e.handle ? t.handle === e.handle : e.sound ? t.name === e.sound : !0,
		);
	for (let e of r) n > 0 ? kXe(e, n) : L1(e);
}
function jXe() {
	for (let e of [...F1]) L1(e);
}
var R1 = null,
	z1 = null;
function MXe(e = !0) {
	return !e || typeof window > `u` || typeof fetch != `function`
		? Promise.resolve()
		: z1 ||
				((z1 = fetch(`${window.location.origin}/packs/manifest.json`)
					.then((e) => (e.ok ? e.json() : null))
					.then((e) => {
						if (e && typeof e == `object` && !Array.isArray(e)) {
							let t = new Map();
							for (let [n, r] of Object.entries(e))
								typeof r == `string` && t.set(n, r);
							R1 = t;
						}
					})
					.catch(() => {
						z1 = null;
					})),
				z1);
}
function NXe(e) {
	if (!R1 || !e.startsWith(`/packs/`)) return null;
	let t = e.indexOf(`?`);
	if (t < 0) return null;
	let n = new URLSearchParams(e.slice(t + 1)).get(`h`);
	if (!n) return null;
	let r;
	try {
		r = decodeURIComponent(e.slice(7, t));
	} catch {
		return null;
	}
	return R1.get(r) === n ? e : null;
}
function PXe(e, t, n = window.location.origin) {
	try {
		let r = NXe(e);
		return r ? new URL(r, n).toString() : new URL(e, t || n).toString();
	} catch {
		return e;
	}
}
var FXe = 2e3,
	IXe = 4,
	LXe = 8,
	B1 = [];
function RXe(e, t, n) {
	let r = performance.now();
	for (let i of B1) {
		let a = i.x - e,
			o = i.y - t,
			s = i.z - n;
		if (a * a + o * o + s * s <= IXe) {
			(i.x = e), (i.y = t), (i.z = n), (i.at = r);
			return;
		}
	}
	B1.push({ x: e, y: t, z: n, at: r }), B1.length > LXe && B1.shift();
}
function zXe(e) {
	for (let t = B1.length - 1; t >= 0; t--)
		e - B1[t].at >= 2e3 && B1.splice(t, 1);
	return B1;
}
function BXe() {
	B1.length = 0;
}
function VXe() {
	let e = [
			[-0.5, 0, -0.5],
			[0.5, 0, -0.5],
			[0.5, 0, 0.5],
			[-0.5, 0, 0.5],
			[-0.5, 1, -0.5],
			[0.5, 1, -0.5],
			[0.5, 1, 0.5],
			[-0.5, 1, 0.5],
		],
		t = [
			[0, 1],
			[1, 2],
			[2, 3],
			[3, 0],
			[4, 5],
			[5, 6],
			[6, 7],
			[7, 4],
			[0, 4],
			[1, 5],
			[2, 6],
			[3, 7],
		],
		n = new Float32Array(t.length * 2 * 3),
		r = 0;
	for (let [i, a] of t)
		(n[r++] = e[i][0]),
			(n[r++] = e[i][1]),
			(n[r++] = e[i][2]),
			(n[r++] = e[a][0]),
			(n[r++] = e[a][1]),
			(n[r++] = e[a][2]);
	return n;
}
var HXe = class {
		object;
		geometry;
		offsets;
		scales;
		capacity;
		count = 0;
		constructor(e = 1024, t = 16777215) {
			(this.capacity = e),
				(this.geometry = new En()),
				this.geometry.setAttribute(`position`, new er(VXe(), 3)),
				(this.offsets = this.RCbKjfOeiNvuwpsgVHKVtS(e)),
				(this.scales = this.RCbKjfOeiNvuwpsgVHKVtS(e)),
				this.geometry.setAttribute(`instanceOffset`, this.offsets),
				this.geometry.setAttribute(`instanceScale`, this.scales),
				(this.geometry.instanceCount = 0);
			let n = new Xn({
				uniforms: { color: { value: new Sr(t) } },
				vertexShader: `
        attribute vec3 instanceOffset;
        attribute vec3 instanceScale;
        void main() {
          vec3 world = position * instanceScale + instanceOffset;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
        }
      `,
				fragmentShader: `
        uniform vec3 color;
        void main() { gl_FragColor = vec4(color, 1.0); }
      `,
			});
			(this.object = new Kee(this.geometry, n)),
				(this.object.frustumCulled = !1),
				(this.object.matrixAutoUpdate = !1),
				(this.object.renderOrder = 999);
		}
		RCbKjfOeiNvuwpsgVHKVtS(e) {
			let t = new Pn(new Float32Array(e * 3), 3);
			return t.setUsage(Rn), t;
		}
		EEJpshetzD() {
			this.count = 0;
		}
		submit(e, t, n) {
			this.count >= this.capacity && this.grow();
			let r = this.count * 3;
			(this.offsets.array[r] = e.x),
				(this.offsets.array[r + 1] = e.y),
				(this.offsets.array[r + 2] = e.z),
				(this.scales.array[r] = t),
				(this.scales.array[r + 1] = n),
				(this.scales.array[r + 2] = t),
				this.count++;
		}
		IqymSIdH() {
			(this.geometry.instanceCount = this.count),
				(this.object.visible = this.count > 0),
				this.count !== 0 &&
					(this.offsets.addUpdateRange(0, this.count * 3),
					this.scales.addUpdateRange(0, this.count * 3),
					(this.offsets.needsUpdate = !0),
					(this.scales.needsUpdate = !0));
		}
		grow() {
			let e = this.capacity * 2,
				t = this.RCbKjfOeiNvuwpsgVHKVtS(e),
				n = this.RCbKjfOeiNvuwpsgVHKVtS(e);
			t.array.set(this.offsets.array),
				n.array.set(this.scales.array),
				(this.offsets = t),
				(this.scales = n),
				this.geometry.setAttribute(`instanceOffset`, t),
				this.geometry.setAttribute(`instanceScale`, n),
				(this.capacity = e);
		}
	},
	UXe = class e extends RF {
		constructor(e, t, n, r, i) {
			super(e, t, n, r, 0, 0, 0),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.motion.x = this.motion.y = this.motion.z = 0),
				(this.particleGravity = 0),
				(this.particleMaxAge = 80);
		}
		getFXLayer() {
			return 1;
		}
		update() {
			this.particleAge++ >= this.particleMaxAge && this.setDead();
		}
		renderParticle(e, t, n) {
			this.sprite ||
				((this.sprite = new IF(Y.particles.barrier)),
				this.sprite.position.copy(this.pos));
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, W.getItemByBlock(G.barrier));
			}
		};
	},
	WXe = class extends RF {
		animatedFramePrefix = `generic`;
		fadesInScale = !0;
		particleDrag = 0.96;
		constructor(e, t, n, r, i, a, o, s) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i),
				(this.motion.y += a),
				(this.motion.z += o),
				(this.particleRed = s[0] / 255),
				(this.particleGreen = s[1] / 255),
				(this.particleBlue = s[2] / 255),
				(this.particleScale *= 0.75),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2)),
				(this.noPhysics = !1);
		}
		preMove() {
			this.setParticleTextureIndex(
				7 - (this.particleAge * 8) / this.particleMaxAge,
			);
		}
	},
	V1 = class extends RF {
		materialType;
		bobTimer;
		prevType = 0;
		currType = 0;
		constructor(e, t, n, r, i) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x = this.motion.y = this.motion.z = 0),
				i === `water`
					? ((this.particleRed = 0),
						(this.particleGreen = 0),
						(this.particleBlue = 1))
					: ((this.particleRed = 1),
						(this.particleGreen = 0),
						(this.particleBlue = 0)),
				this.setParticleTextureIndex(113),
				this.setSize(0.01, 0.01),
				(this.particleGravity = 0.06),
				(this.materialType = i),
				(this.bobTimer = 40),
				(this.particleMaxAge = 64 / (Math.random() * 0.8 + 0.2)),
				(this.motion.x = this.motion.y = this.motion.z = 0);
		}
		renderParticle(e, t, n) {
			if (
				((this.sprite ||= new IF(Y.particles.drip_fall)),
				this.prevType != this.currType)
			)
				switch (((this.prevType = this.currType), this.currType)) {
					case 0:
						this.sprite.material.map = Y.particles.drip_fall;
						break;
					case 1:
						this.sprite.material.map = Y.particles.drip_hang;
						break;
					case 2:
						this.sprite.material.map = Y.particles.drip_land;
						break;
				}
			super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				this.materialType === `water`
					? ((this.particleRed = 0.2),
						(this.particleGreen = 0.3),
						(this.particleBlue = 1))
					: ((this.particleRed = 1),
						(this.particleGreen = 16 / (40 - this.bobTimer + 16)),
						(this.particleBlue = 4 / (40 - this.bobTimer + 8))),
				(this.motion.y -= this.particleGravity),
				this.bobTimer-- > 0
					? ((this.motion.x *= 0.02),
						(this.motion.y *= 0.02),
						(this.motion.z *= 0.02),
						(this.currType = 0))
					: (this.currType = 1),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				(this.motion.x *= 0.98),
				(this.motion.y *= 0.98),
				(this.motion.z *= 0.98),
				this.particleMaxAge-- <= 0 && this.setDead(),
				this.onGround &&
					(this.materialType === `water`
						? (this.setDead(),
							this.world.spawnParticle(
								L.WATER_SPLASH,
								this.pos.x,
								this.pos.y,
								this.pos.z,
								0,
								0,
								0,
								0,
							))
						: (this.currType = 2),
					(this.motion.x *= 0.7),
					(this.motion.z *= 0.7));
			let e = new I(this.pos.x, this.pos.y, this.pos.z),
				t = this.world.getBlockState(e).getBlock().material;
			if (t.isLiquid() || t.isSolid()) {
				let e = Math.floor(this.pos.y) + 1 - 0;
				this.pos.y < e && this.setDead();
			}
		}
	},
	H1 = class extends RF {
		animatedFramePrefix = `generic`;
		fadesInScale = !0;
		particleDrag = 0.96;
		extraMotionYPerTick = 0.004;
		stickWhenStillMultiplier = 1.1;
		constructor(e, t, n, r, i, a, o, s) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i),
				(this.motion.y += a),
				(this.motion.z += o),
				(this.particleRed =
					this.particleGreen =
					this.particleBlue =
						Math.random() * 0.3),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2)),
				(this.particleMaxAge *= s),
				(this.noPhysics = !1);
		}
		preMove() {
			this.setParticleTextureIndex(
				7 - (this.particleAge * 8) / this.particleMaxAge,
			);
		}
	},
	U1 = class e extends RF {
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o);
			let s = Math.random() * 0.1 + 0.2;
			(this.particleRed = s),
				(this.particleGreen = s),
				(this.particleBlue = s),
				this.setParticleTextureIndex(0),
				this.setSize(0.02, 0.02),
				(this.particleScale *= Math.random() * 0.6 + 0.5),
				(this.motion.x *= 0.02),
				(this.motion.y *= 0.02),
				(this.motion.z *= 0.02),
				(this.particleMaxAge = 20 / (Math.random() * 0.8 + 0.2)),
				(this.noPhysics = !0);
		}
		renderParticle(e, t, n) {
			(this.sprite ||= new IF(Y.particles.glint)),
				super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				(this.motion.x *= 0.99),
				(this.motion.y *= 0.99),
				(this.motion.z *= 0.99),
				this.particleMaxAge-- <= 0 && this.setDead();
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, o, s, c);
			}
		};
		static HappyVillagerFactory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				let u = new e(n, r, i, a, o, s, c);
				return u.setParticleTextureIndex(82), u.setRBGColorF(1, 1, 1), u;
			}
		};
	},
	W1 = class e extends RF {
		constructor(e, t, n, r, i, a, o, s, c = 0) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i),
				(this.motion.y += a),
				(this.motion.z += o),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.particleGravity = G.snow.blockParticleGravity),
				(this.particleScale /= 2);
		}
		getFXLayer() {
			return 1;
		}
		renderParticle(e, t, n) {}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				let u = l.length > 1 ? l[1] : 0;
				return new e(n, r, i, a, o, s, c, W.getItemById(l[0]), u);
			}
		};
		static SlimeFactory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, 0, 0, 0, W.slime_ball);
			}
		};
		static SnowballFactory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, 0, 0, 0, W.snowball);
			}
		};
	},
	GXe = class extends RF {
		particleTextureKey = `bubble`;
		particleDrag = 0.85;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.particleRed = 1),
				(this.particleGreen = 1),
				(this.particleBlue = 1),
				this.setParticleTextureIndex(32),
				this.setSize(0.02, 0.02),
				(this.particleScale *= Math.random() * 0.6 + 0.2),
				(this.motion.x = i * 0.2 + (Math.random() * 2 - 1) * 0.02),
				(this.motion.y = a * 0.2 + (Math.random() * 2 - 1) * 0.02),
				(this.motion.z = o * 0.2 + (Math.random() * 2 - 1) * 0.02),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2));
		}
		preMove() {
			let e = new I(this.pos.x, this.pos.y, this.pos.z);
			this.world.getBlockState(e).getBlock().material.isLiquid() ||
				this.setDead();
		}
		postMove() {
			this.motion.y += 0.002;
		}
	},
	KXe = class extends RF {
		animatedFramePrefix = `generic`;
		fadesInScale = !0;
		particleDrag = 0.96;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, 0, 0, 0);
			let s = 2.5;
			(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i),
				(this.motion.y += a),
				(this.motion.z += o),
				(this.particleRed =
					this.particleGreen =
					this.particleBlue =
						1 - Math.random() * 0.3),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.3)),
				(this.particleMaxAge *= s),
				(this.noPhysics = !1);
		}
		preMove() {
			this.setParticleTextureIndex(
				7 - (this.particleAge * 8) / this.particleMaxAge,
			);
		}
		postMove() {
			let e = this.world.getClosestPlayerToEntity(this, 2);
			e != null &&
				this.pos.y > e.getEntityBoundingBox().min.y &&
				((this.pos.y += (e.getEntityBoundingBox().min.y - this.pos.y) * 0.2),
				(this.motion.y += (e.motion.y - this.motion.y) * 0.2),
				this.setPosition(this.pos.x, this.pos.y, this.pos.z));
		}
	},
	G1 = class extends RF {
		particleTextureKey = `critical_hit`;
		fadesInScale = !0;
		particleDrag = 0.7;
		constructor(e, t, n, r, i, a, o, s = 1) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i * 0.4),
				(this.motion.y += a * 0.4),
				(this.motion.z += o * 0.4),
				(this.particleRed =
					this.particleGreen =
					this.particleBlue =
						Math.random() * 0.3 + 0.6),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 6 / (Math.random() * 0.8 + 0.6)),
				(this.particleMaxAge *= s),
				(this.noPhysics = !1),
				this.setParticleTextureIndex(65),
				this.update();
		}
		fadeColor() {
			(this.particleGreen *= 0.96), (this.particleBlue *= 0.9);
		}
		postMove() {
			this.motion.y -= 0.02;
		}
	},
	qXe = class e extends RF {
		coordX;
		coordY;
		coordZ;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = i),
				(this.motion.y = a),
				(this.motion.z = o),
				(this.coordX = t),
				(this.coordY = n),
				(this.coordZ = r),
				(this.pos.x = this.prevPos.x = t + i),
				(this.pos.y = this.prevPos.y = n + a),
				(this.pos.z = this.prevPos.z = r + o);
			let s = Math.random() * 0.6 + 0.4;
			(this.particleScale = Math.random() * 0.5 + 0.2),
				(this.particleRed = this.particleGreen = this.particleBlue = 1 * s),
				(this.particleGreen *= 0.9),
				(this.particleRed *= 0.9),
				(this.particleMaxAge = Math.random() * 10 + 30),
				(this.noPhysics = !0),
				this.setParticleTextureIndex(Math.random() * 26 + 1 + 224);
		}
		renderParticle(e, t, n) {
			if (!this.sprite) {
				let e =
					`sga_` +
					String.fromCharCode(
						65 + Math.floor(Math.random() * 26),
					).toLowerCase();
				this.sprite = new IF(Y.particles[e]);
			}
			super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z);
			let e = this.particleAge / this.particleMaxAge;
			e = 1 - e;
			let t = 1 - e;
			(t *= t),
				(t *= t),
				(this.pos.x = this.coordX + this.motion.x * e),
				(this.pos.y = this.coordY + this.motion.y * e - t * 1.2),
				(this.pos.z = this.coordZ + this.motion.z * e),
				this.particleAge++ >= this.particleMaxAge && this.setDead();
		}
		static EnchantmentTable = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, o, s, c);
			}
		};
	},
	K1 = class extends RF {
		animatedFramePrefix = `generic`;
		particleDrag = 0.9;
		extraMotionYPerTick = 0.004;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = i + (Math.random() * 2 - 1) * 0.05),
				(this.motion.y = a + (Math.random() * 2 - 1) * 0.05),
				(this.motion.z = o + (Math.random() * 2 - 1) * 0.05),
				(this.particleRed =
					this.particleGreen =
					this.particleBlue =
						Math.random() * 0.3 + 0.7),
				(this.particleScale = Math.random() * Math.random() * 6 + 1),
				(this.particleMaxAge = ((16 / (Math.random() * 0.8 + 0.2)) | 0) + 2);
		}
	};
function q1(e, t) {
	return J1((n, r, i, a, o, s, c, l) => {
		let u = new e(r, i, a, o, s, c, l);
		return t?.(u), u;
	});
}
function J1(e) {
	return { getEntityFX: e };
}
var JXe = class e extends RF {
		animatedFramePrefix = `generic`;
		particleDrag = 0.99;
		applyGroundFriction = !1;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x = i * 0.3),
				(this.motion.y = 0),
				(this.motion.z = o * 0.3),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.particleScale *= 0.5),
				(this.particleMaxAge = ((8 / (Math.random() * 0.8 + 0.2)) | 0) + 4),
				(this.noPhysics = !0);
		}
		static Factory = J1((t, n, r, i, a, o, s, c) => new e(n, r, i, a, o, s, c));
	},
	YXe = class e extends RF {
		timeSinceStart = 0;
		maximumTime = 8;
		constructor(e, t, n, r) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x = this.motion.y = this.motion.z = 0),
				(this.particleMaxAge = this.maximumTime),
				(this.noPhysics = !0);
		}
		update() {
			for (let e = 0; e < 6; ++e) {
				let e = this.pos.x + (Math.random() - Math.random()) * 4,
					t = this.pos.y + (Math.random() - Math.random()) * 4,
					n = this.pos.z + (Math.random() - Math.random()) * 4;
				this.world.spawnParticle(
					L.EXPLOSION_LARGE,
					e,
					t,
					n,
					this.timeSinceStart / this.maximumTime,
					0,
					0,
				);
			}
			this.timeSinceStart++ >= this.maximumTime && this.setDead();
		}
		renderParticle() {}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a);
			}
		};
	},
	XXe = class e extends RF {
		static FRAMES = 16;
		timeSinceStart = 0;
		maximumTime = 8;
		baseSize;
		frame = -1;
		constructor(e, t, n, r, i) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x = this.motion.y = this.motion.z = 0),
				(this.baseSize = i),
				(this.particleMaxAge = this.maximumTime),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.noPhysics = !0);
		}
		createSprite() {
			return new IF(Y.particles.explosion_0);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				this.timeSinceStart++ >= this.maximumTime && this.setDead();
		}
		renderParticle(t, n, r) {
			this.sprite ||= this.createSprite();
			let i = (this.timeSinceStart + r) / this.maximumTime,
				a = Math.min(e.FRAMES - 1, Math.max(0, Math.floor(i * e.FRAMES)));
			a !== this.frame &&
				((this.frame = a),
				(this.sprite.material.map = Y.particles[`explosion_${a}`])),
				(this.particleScale = this.baseSize * (1 + i * 0.6) * 5),
				(this.particleAlpha = 1 - Math.max(0, i - 0.5) * 2),
				this.sprite.scale.setScalar(this.particleScale * 0.2),
				this.sprite.position.set(this.pos.x, this.pos.y, this.pos.z),
				this.sprite.material.color.setRGB(
					this.particleRed,
					this.particleGreen,
					this.particleBlue,
				),
				(this.sprite.material.opacity = this.particleAlpha);
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, o || 1);
			}
		};
	},
	Y1 = class e extends RF {
		animatedFramePrefix = `effect`;
		particleDrag = 0.92;
		extraMotionYPerTick = 0.004;
		stickWhenStillMultiplier = 1.1;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i * 0.4),
				(this.motion.y += a * 0.4),
				(this.motion.z += o * 0.4);
			let s = Math.random() * 0.4 + 0.6;
			(this.particleRed = this.particleGreen = this.particleBlue = s),
				(this.particleScale *= 0.75),
				(this.particleMaxAge = (8 / (Math.random() * 0.8 + 0.2)) | 0),
				(this.noPhysics = !1);
		}
		setPotionColor(e, t, n) {
			(e === 0 && t === 0 && n === 0) ||
				this.setRBGColorF(
					(0, N.clamp)(e, 0, 1),
					(0, N.clamp)(t, 0, 1),
					(0, N.clamp)(n, 0, 1),
				);
		}
		setAlpha(e) {
			this.particleAlpha = e;
		}
		useInstantTexture() {
			this.animatedFramePrefix = `spell`;
		}
		applyArgColor(e) {
			e.length >= 3 &&
				this.setRBGColorF(
					(0, N.clamp)(e[0] / 255, 0, 1),
					(0, N.clamp)(e[1] / 255, 0, 1),
					(0, N.clamp)(e[2] / 255, 0, 1),
				);
		}
		static SpellFactory = J1((t, n, r, i, a, o, s, c, ...l) => {
			let u = new e(n, r, i, a, o, s, c);
			return u.applyArgColor(l), u;
		});
		static InstantFactory = J1((t, n, r, i, a, o, s, c, ...l) => {
			let u = new e(n, r, i, a, o, s, c);
			return u.useInstantTexture(), u.applyArgColor(l), u;
		});
		static MobFactory = J1((t, n, r, i, a, o, s, c) => {
			let l = new e(n, r, i, a, 0, 0, 0);
			return l.setPotionColor(o, s, c), l;
		});
		static AmbientMobFactory = J1((t, n, r, i, a, o, s, c) => {
			let l = new e(n, r, i, a, 0, 0, 0);
			return l.setPotionColor(o, s, c), l.setAlpha(0.15), l;
		});
		static WitchFactory = J1((t, n, r, i, a, o, s, c) => {
			let l = new e(n, r, i, a, o, s, c);
			l.useInstantTexture();
			let u = Math.random() * 0.5 + 0.35;
			return l.setRBGColorF(u, 0, u), l;
		});
	},
	ZXe = class e extends RF {
		particleTextureKey = `generic_0`;
		applyGroundFriction = !1;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = i * 0.01),
				(this.motion.y = a * 0.01 + 0.002),
				(this.motion.z = o * 0.01),
				(this.pos.y -= 0.125),
				this.setPosition(this.pos.x, this.pos.y, this.pos.z),
				(this.particleRed = 0.4),
				(this.particleGreen = 0.4),
				(this.particleBlue = 0.7),
				this.setParticleTextureIndex(0),
				(this.particleScale *= 0.75),
				(this.particleMaxAge = 60 + ((Math.random() * 20) | 0)),
				(this.noPhysics = !1);
		}
		preMove() {
			let e = new I(this.pos.x, this.pos.y, this.pos.z);
			this.world.getBlockState(e).getBlock().material.isLiquid() ||
				this.setDead();
		}
		static Factory = J1((t, n, r, i, a, o, s, c) => new e(n, r, i, a, o, s, c));
	},
	X1 = class extends RF {
		particleTextureKey = `flame`;
		particleDrag = 0.96;
		flameScale;
		constructor(e, t, n, r, i, a, o, s) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = this.motion.x * 0.01 + i),
				(this.motion.y = this.motion.y * 0.01 + a),
				(this.motion.z = this.motion.z * 0.01 + o),
				(this.pos.x += (Math.random() - Math.random()) * 0.05),
				(this.pos.y += (Math.random() - Math.random()) * 0.05),
				(this.pos.z += (Math.random() - Math.random()) * 0.05),
				(this.flameScale = this.particleScale),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2) + 4),
				(this.noPhysics = !0),
				this.setParticleTextureIndex(48);
		}
		renderParticle(e, t, n) {
			let r = (this.particleAge + n) / this.particleMaxAge;
			(this.particleScale = this.flameScale * (1 - r * r * 0.5)),
				super.renderParticle(e, t, n);
		}
	},
	QXe = class extends X1 {
		particleTextureKey = `soul_fire_flame`;
	},
	Z1 = class extends RF {
		fadesInScale = !0;
		particleDrag = 0.86;
		stickWhenStillMultiplier = 1.1;
		constructor(e, t, n, r, i, a, o, s = 2) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.01),
				(this.motion.y *= 0.01),
				(this.motion.z *= 0.01),
				(this.motion.y += 0.1),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 16),
				(this.noPhysics = !1),
				this.setParticleTextureIndex(80);
		}
		createSprite() {
			let e = this.particleTextureIndexX % 16;
			return new IF(Y.particles[e == 0 ? `heart` : `angry`]);
		}
	},
	$Xe = class extends RF {
		particleTextureKey = `lava`;
		particleDrag = 0.999;
		extraMotionYPerTick = -0.03;
		lavaParticleScale;
		constructor(e, t, n, r) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.8),
				(this.motion.y *= 0.8),
				(this.motion.z *= 0.8),
				(this.motion.y = Math.random() * 0.4 + 0.05),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.particleScale *= Math.random() * 2 + 0.2),
				(this.lavaParticleScale = this.particleScale),
				(this.particleMaxAge = (0, N.toInteger)(
					16 / (Math.random() * 0.8 + 0.2),
				)),
				(this.noPhysics = !1),
				this.setParticleTextureIndex(49);
		}
		renderParticle(e, t, n) {
			let r = (this.particleAge + n) / this.particleMaxAge;
			(this.particleScale = this.lavaParticleScale * (1 - r * r)),
				super.renderParticle(e, t, n);
		}
		preMove() {
			let e = this.particleAge / this.particleMaxAge;
			Math.random() > e &&
				this.world.spawnParticle(
					L.SMOKE_NORMAL,
					this.pos.x,
					this.pos.y,
					this.pos.z,
					this.motion.x,
					this.motion.y,
					this.motion.z,
				);
		}
	},
	eZe = class extends RF {
		particleTextureKey = `note`;
		fadesInScale = !0;
		particleDrag = 0.66;
		stickWhenStillMultiplier = 1.1;
		constructor(e, t, n, r, i, a, o, s = 2) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.01),
				(this.motion.y *= 0.01),
				(this.motion.z *= 0.01),
				(this.motion.y += 0.2),
				(this.particleRed = Math.sin((i + 0) * Math.PI * 2) * 0.65 + 0.35),
				(this.particleGreen =
					Math.sin((i + 0.33333334) * Math.PI * 2) * 0.65 + 0.35),
				(this.particleBlue =
					Math.sin((i + 0.6666667) * Math.PI * 2) * 0.65 + 0.35),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 24 + Math.floor(Math.random() * 12)),
				(this.noPhysics = !1),
				this.setParticleTextureIndex(64);
		}
	},
	tZe = class e extends RF {
		portalParticleScale;
		portalPosX;
		portalPosY;
		portalPosZ;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = i),
				(this.motion.y = a),
				(this.motion.z = o),
				(this.portalPosX = this.pos.x = t),
				(this.portalPosY = this.pos.y = n),
				(this.portalPosZ = this.pos.z = r);
			let s = Math.random() * 0.6 + 0.4;
			(this.portalParticleScale = this.particleScale =
				Math.random() * 0.2 + 0.5),
				(this.particleRed = this.particleGreen = this.particleBlue = 1 * s),
				(this.particleRed *= 0.4),
				(this.particleGreen *= 0.8),
				(this.particleMaxAge = Math.random() * 10 + 40),
				(this.noPhysics = !0),
				this.setParticleTextureIndex(Math.random() * 8);
		}
		renderParticle(e, t, n) {
			this.sprite ||= new IF(
				Y.particles[`generic_` + Math.floor(Math.random() * 8)],
			);
			let r = (this.particleAge + n) / this.particleMaxAge;
			(r = 1 - r),
				(r *= r),
				(r = 1 - r),
				(this.particleScale = this.portalParticleScale * r),
				super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z);
			let e = this.particleAge / this.particleMaxAge;
			(e = -e + e * e * 2),
				(e = 1 - e),
				(this.pos.x = this.portalPosX + this.motion.x * e),
				(this.pos.y = this.portalPosY + this.motion.y * e + (1 - e)),
				(this.pos.z = this.portalPosZ + this.motion.z * e),
				this.particleAge++ >= this.particleMaxAge && this.setDead();
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, o, s, c);
			}
		};
	},
	nZe = class extends RF {
		attachedEntity;
		lifetime;
		particleTypes;
		emitterAge = 0;
		constructor(e, t, n) {
			super(
				e,
				t.pos.x,
				t.getEntityBoundingBox().min.y + t.height / 2,
				t.pos.z,
				t.motion.x,
				t.motion.y,
				t.motion.z,
			),
				(this.attachedEntity = t),
				(this.lifetime = 3),
				(this.particleTypes = n),
				this.update();
		}
		renderParticle(e, t, n) {}
		update() {
			for (let e = 0; e < 16; ++e) {
				let e = Math.random() * 2 - 1,
					t = Math.random() * 2 - 1,
					n = Math.random() * 2 - 1;
				if (e * e + t * t + n * n <= 1) {
					let r =
							this.attachedEntity.pos.x + (e * this.attachedEntity.width) / 4,
						i =
							this.attachedEntity.getEntityBoundingBox().min.y +
							this.attachedEntity.height / 2 +
							(t * this.attachedEntity.height) / 4,
						a = this.attachedEntity.pos.z + (n * this.attachedEntity.width) / 4;
					this.world.spawnParticle(
						this.particleTypes,
						r,
						i,
						a,
						e,
						t + 0.2,
						n,
						null,
					);
				}
			}
			++this.emitterAge, this.emitterAge >= this.lifetime && this.setDead();
		}
		getFXLayer() {
			return 3;
		}
	},
	rZe = class e extends RF {
		portalParticleScale;
		portalPosX;
		portalPosY;
		portalPosZ;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = i),
				(this.motion.y = a),
				(this.motion.z = o),
				(this.portalPosX = this.pos.x = t),
				(this.portalPosY = this.pos.y = n),
				(this.portalPosZ = this.pos.z = r);
			let s = Math.random() * 0.6 + 0.4;
			(this.portalParticleScale = this.particleScale =
				Math.random() * 0.2 + 0.5),
				(this.particleRed = this.particleGreen = this.particleBlue = 1 * s),
				(this.particleBlue *= 0.3),
				(this.particleGreen *= 0.6),
				(this.particleMaxAge = Math.random() * 10 + 40),
				(this.noPhysics = !0),
				this.setParticleTextureIndex(Math.random() * 8);
		}
		renderParticle(e, t, n) {
			this.sprite ||= new IF(
				Y.particles[`generic_` + Math.floor(Math.random() * 8)],
			);
			let r = (this.particleAge + n) / this.particleMaxAge;
			(r = 1 - r),
				(r *= r),
				(r = 1 - r),
				(this.particleScale = this.portalParticleScale * r),
				super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z);
			let e = this.particleAge / this.particleMaxAge;
			(e = -e + e * e * 2),
				(e = 1 - e),
				(this.pos.x = this.portalPosX + this.motion.x * e),
				(this.pos.y = this.portalPosY + this.motion.y * e + (1 - e)),
				(this.pos.z = this.portalPosZ + this.motion.z * e),
				this.particleAge++ >= this.particleMaxAge && this.setDead();
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, o, s, c);
			}
		};
	},
	Q1 = class e extends RF {
		constructor(e, t, n, r) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.3),
				(this.motion.y = Math.random() * 0.2 + 0.1),
				(this.motion.z *= 0.3),
				(this.particleRed = 1),
				(this.particleGreen = 1),
				(this.particleBlue = 1),
				this.setParticleTextureIndex(19 + Math.floor(Math.random() * 4)),
				this.setSize(0.01, 0.01),
				(this.particleGravity = 0.06),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2));
		}
		renderParticle(e, t, n) {
			(this.sprite ||= new IF(
				Y.particles[`splash_` + Math.floor(Math.random() * 4)],
			)),
				super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				(this.motion.y -= this.particleGravity),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				(this.motion.x *= 0.98),
				(this.motion.y *= 0.98),
				(this.motion.z *= 0.98),
				this.particleMaxAge-- <= 0 && this.setDead(),
				this.onGround &&
					(Math.random() < 0.5 && this.setDead(),
					(this.motion.x *= 0.7),
					(this.motion.z *= 0.7));
			let e = new I(this.pos.x, this.pos.y, this.pos.z),
				t = this.world.getBlockState(e),
				n = t.getBlock();
			n.setBlockBoundsBasedOnState(this.world, e);
			let r = t.getBlock().material;
			if (r.isLiquid() || r.isSolid()) {
				let e = 0;
				t.getBlock() instanceof $p || (e = n.bbox.max.y);
				let r = Math.floor(this.pos.y) + e;
				this.pos.y < r && this.setDead();
			}
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a);
			}
		};
	},
	iZe = class extends RF {
		animatedFramePrefix = `generic`;
		fadesInScale = !0;
		constructor(e, t, n, r, i, a, o, s = 1) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				i == 0 && (i = 1);
			let c = Math.random() * 0.4 + 0.6;
			(this.particleRed = (Math.random() * 0.2 + 0.8) * i * c),
				(this.particleGreen = (Math.random() * 0.2 + 0.8) * a * c),
				(this.particleBlue = (Math.random() * 0.2 + 0.8) * o * c),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2)),
				(this.particleMaxAge *= s),
				(this.noPhysics = !1);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				this.particleAge++ >= this.particleMaxAge && this.setDead(),
				this.setParticleTextureIndex(
					7 - (this.particleAge * 8) / this.particleMaxAge,
				),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				this.pos.y == this.prevPos.y &&
					((this.motion.x *= 1.1), (this.motion.z *= 1.1)),
				(this.motion.x *= 0.96),
				(this.motion.y *= 0.96),
				(this.motion.z *= 0.96),
				this.onGround && ((this.motion.x *= 0.7), (this.motion.z *= 0.7));
		}
	},
	aZe = class extends Q1 {
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r),
				(this.particleGravity = 0.04),
				this.nextTextureIndexX(),
				a == 0 &&
					(i != 0 || o != 0) &&
					((this.motion.x = i), (this.motion.y = a + 0.1), (this.motion.z = o));
		}
	},
	oZe = 4096,
	$1 = 131072;
function sZe(e, t) {
	let n = Math.floor(t / 4);
	for (let t = 0; t < n; t++) {
		let n = t * 4,
			r = t * 6;
		(e[r] = n),
			(e[r + 1] = n + 1),
			(e[r + 2] = n + 2),
			(e[r + 3] = n + 2),
			(e[r + 4] = n + 1),
			(e[r + 5] = n + 3);
	}
}
var cZe = class {
		scene;
		mesh = null;
		geometry = null;
		capacityVerts = 0;
		vertexCount = 0;
		indexCount = 0;
		positions;
		normals;
		uvs;
		colors;
		indices;
		posAttr;
		normAttr;
		uvAttr;
		colAttr;
		origin = new E();
		constructor(e) {
			this.scene = e;
		}
		allocate(e) {
			(this.capacityVerts = e),
				(this.positions = new Float32Array(e * 3)),
				(this.normals = new Float32Array(e * 3)),
				(this.uvs = new Float32Array(e * 2)),
				(this.colors = new Uint8Array(e * 4)),
				(this.indices = new Uint32Array(Math.floor(e / 4) * 6)),
				sZe(this.indices, e),
				(this.posAttr = new er(this.positions, 3).setUsage(Rn)),
				(this.normAttr = new er(this.normals, 3).setUsage(Rn)),
				(this.uvAttr = new er(this.uvs, 2).setUsage(Rn)),
				(this.colAttr = new er(this.colors, 4).setUsage(Rn)),
				(this.colAttr.normalized = !0);
		}
		ensureMesh() {
			if (this.mesh) return !0;
			let e = Y.materialTransparent;
			if (!e || !e.map) return !1;
			this.allocate(oZe);
			let t = new $n();
			t.setAttribute(`position`, this.posAttr),
				t.setAttribute(`normal`, this.normAttr),
				t.setAttribute(`uv`, this.uvAttr),
				t.setAttribute(`color`, this.colAttr),
				t.setIndex(new er(this.indices, 1)),
				t.setDrawRange(0, 0),
				(t.boundingSphere = new or(new E(), 1 / 0));
			let n = new Dn(t, e);
			return (
				(n.frustumCulled = !1),
				(n.matrixAutoUpdate = !1),
				(n.matrixWorldAutoUpdate = !1),
				n.position.set(0, 0, 0),
				n.updateMatrix(),
				(this.geometry = t),
				(this.mesh = n),
				this.scene.add(n),
				!0
			);
		}
		grow(e) {
			if (e > $1) return !1;
			let t = this.capacityVerts;
			for (; t < e; ) t = Math.min(t * 2, $1);
			if (t === this.capacityVerts) return !1;
			let n = this.positions,
				r = this.normals,
				i = this.uvs,
				a = this.colors,
				o = this.vertexCount;
			return (
				this.allocate(t),
				this.positions.set(n.subarray(0, o * 3)),
				this.normals.set(r.subarray(0, o * 3)),
				this.uvs.set(i.subarray(0, o * 2)),
				this.colors.set(a.subarray(0, o * 4)),
				this.geometry &&
					(this.geometry.setAttribute(`position`, this.posAttr),
					this.geometry.setAttribute(`normal`, this.normAttr),
					this.geometry.setAttribute(`uv`, this.uvAttr),
					this.geometry.setAttribute(`color`, this.colAttr),
					this.geometry.setIndex(new er(this.indices, 1))),
				!0
			);
		}
		begin() {
			(this.vertexCount = 0),
				(this.indexCount = 0),
				this.mesh &&
					this.mesh.parent !== this.scene &&
					this.scene.add(this.mesh);
		}
		add(e) {
			let t = e.localPositions;
			if (!t || !this.ensureMesh()) return;
			let n = e.vertexCount_;
			if (
				this.vertexCount + n > this.capacityVerts &&
				!this.grow(this.vertexCount + n)
			)
				return;
			let r = this.vertexCount,
				i = r * 3;
			r === 0 && this.origin.set(e.renderX, e.renderY, e.renderZ);
			let a = e.renderX - this.origin.x,
				o = e.renderY - this.origin.y,
				s = e.renderZ - this.origin.z,
				c = e.renderScale;
			for (let e = 0; e < n; e++) {
				let n = e * 3;
				(this.positions[i + n] = a + t[n] * c),
					(this.positions[i + n + 1] = o + t[n + 1] * c),
					(this.positions[i + n + 2] = s + t[n + 2] * c);
			}
			this.normals.set(e.localNormals, i),
				this.uvs.set(e.localUVs, r * 2),
				this.colors.set(e.localColors, r * 4),
				(this.vertexCount += n),
				(this.indexCount += (n / 4) * 6);
		}
		end() {
			if (
				!this.mesh ||
				!this.geometry ||
				(this.geometry.setDrawRange(0, this.indexCount), this.indexCount === 0)
			)
				return;
			(this.posAttr.needsUpdate = !0),
				(this.normAttr.needsUpdate = !0),
				(this.uvAttr.needsUpdate = !0),
				(this.colAttr.needsUpdate = !0),
				this.mesh.position.copy(this.origin),
				this.mesh.updateMatrix();
			let e = this.mesh.parent;
			e
				? (e.updateWorldMatrix(!0, !1),
					this.mesh.matrixWorld.multiplyMatrices(
						e.matrixWorld,
						this.mesh.matrix,
					))
				: this.mesh.matrixWorld.copy(this.mesh.matrix);
		}
	},
	lZe = class extends RF {
		def;
		fadeOut;
		shrink;
		baseAlpha = 1;
		constructor(e, t, n, r, i, a, o, s) {
			super(t, n, r, i),
				(this.def = e),
				(this.fadeOut = e.fadeOut === !0),
				(this.shrink = e.shrink === !0),
				(this.motion.x = a),
				(this.motion.y = o),
				(this.motion.z = s),
				(this.particleMaxAge = e.lifetime ?? 20),
				(this.particleGravity = e.gravity ?? 0),
				(this.particleDrag = e.drag ?? 0.98),
				(this.extraMotionYPerTick = e.buoyancy ?? 0);
			let c = e.size ?? 1;
			(this.particleScale = c),
				(this.particleBaseScale = c),
				e.color &&
					((this.particleRed = e.color[0]),
					(this.particleGreen = e.color[1]),
					(this.particleBlue = e.color[2])),
				(this.particleAlpha = e.alpha ?? 1),
				(this.baseAlpha = this.particleAlpha),
				e.collides === !1 &&
					((this.noPhysics = !0), (this.applyGroundFriction = !1));
		}
		createSprite() {
			return new IF(Y.dynamicParticleTextures[this.def.name] ?? null);
		}
		renderParticle(e, t, n) {
			let r = (0, N.clamp)((this.particleAge + n) / this.particleMaxAge, 0, 1);
			this.shrink && (this.particleScale = this.particleBaseScale * (1 - r)),
				this.fadeOut && (this.particleAlpha = this.baseAlpha * (1 - r)),
				super.renderParticle(e, t, n),
				this.sprite &&
					!this.sprite.material.map &&
					(this.sprite.material.map =
						Y.dynamicParticleTextures[this.def.name] ?? null);
		}
	},
	e0 = class e {
		scene;
		isGuiPlayerRenderer;
		fxLayers = [, , , ,];
		particleTypes = new Map();
		particleEmitters = [];
		batcher;
		diggingBatcher;
		constructor(e, t = !1) {
			(this.scene = e),
				(this.isGuiPlayerRenderer = t),
				(this.scene = e),
				(this.batcher = new bWe(e)),
				(this.diggingBatcher = new cZe(e));
			for (let e = 0; e < 4; ++e) {
				this.fxLayers[e] = [, ,];
				for (let t = 0; t < 2; ++t) this.fxLayers[e][t] = [];
			}
			this.registerVanillaParticles();
		}
		get particleCount() {
			let e = 0;
			for (let t = 0; t < 4; ++t)
				for (let n = 0; n < 2; ++n) e += this.fxLayers[t][n].length;
			return e;
		}
		registerVanillaParticles() {
			for (let [t, n] of e.PARTICLE_FACTORIES)
				this.registerParticle(t.getParticleID(), n);
		}
		static PARTICLE_FACTORIES = [
			[L.WATER_SPLASH, q1(aZe)],
			[L.WATER_DROP, new Q1.Factory()],
			[L.SUSPENDED_DEPTH, new U1.Factory()],
			[L.CRIT, q1(G1)],
			[
				L.CRIT_MAGIC,
				q1(G1, (e) => {
					e.setRBGColorF(
						e.getRedColorF() * 0.3,
						e.getGreenColorF() * 0.8,
						e.getBlueColorF(),
					),
						e.nextTextureIndexX();
				}),
			],
			[
				L.SMOKE_NORMAL,
				J1((e, t, n, r, i, a, o, s) => new H1(t, n, r, i, a, o, s, 1)),
			],
			[L.DRIP_WATER, J1((e, t, n, r, i) => new V1(t, n, r, i, `water`))],
			[L.DRIP_LAVA, J1((e, t, n, r, i) => new V1(t, n, r, i, `lava`))],
			[
				L.VILLAGER_ANGRY,
				J1((e, t, n, r, i, a, o, s) => {
					let c = new Z1(t, n, r + 0.5, i, a, o, s);
					return c.setParticleTextureIndex(81), c.setRBGColorF(1, 1, 1), c;
				}),
			],
			[L.VILLAGER_HAPPY, new U1.HappyVillagerFactory()],
			[L.TOWN_AURA, new U1.Factory()],
			[L.NOTE, J1((e, t, n, r, i, a, o, s) => new eZe(t, n, r, i, a, o, s, 1))],
			[L.PORTAL, new rZe.Factory()],
			[L.AETHER_PORTAL, new tZe.Factory()],
			[L.ENCHANTMENT_TABLE, new qXe.EnchantmentTable()],
			[L.FLAME, J1((e, t, n, r, i, a, o, s) => new X1(t, n, r, i, a, o, s, 1))],
			[
				L.SOUL_FIRE_FLAME,
				J1((e, t, n, r, i, a, o, s) => new QXe(t, n, r, i, a, o, s, 1)),
			],
			[L.LAVA, J1((e, t, n, r, i) => new $Xe(t, n, r, i))],
			[L.CLOUD, q1(KXe)],
			[L.REDSTONE, q1(iZe)],
			[
				L.FIREWORKS_SPARK,
				q1(G1, (e) =>
					e.setRBGColorF(
						Math.random() * 0.8 + 0.2,
						Math.random() * 0.8 + 0.2,
						Math.random() * 0.8 + 0.2,
					),
				),
			],
			[L.SNOWBALL, new W1.SnowballFactory()],
			[L.SLIME, new W1.SlimeFactory()],
			[L.HEART, q1(Z1)],
			[L.BARRIER, new UXe.Factory()],
			[L.ITEM_CRACK, new W1.Factory()],
			[L.BLOCK_CRACK, new BF.Factory()],
			[L.BLOCK_DUST, new VF.Factory()],
			[
				L.COLOR,
				J1((e, t, n, r, i, a, o, s, ...c) => new WXe(t, n, r, i, a, o, s, c)),
			],
			[L.EXPLOSION_NORMAL, q1(K1)],
			[L.EXPLOSION_LARGE, new XXe.Factory()],
			[L.EXPLOSION_HUGE, new YXe.Factory()],
			[L.WATER_BUBBLE, q1(GXe)],
			[L.WATER_WAKE, JXe.Factory],
			[L.SUSPENDED, ZXe.Factory],
			[
				L.SMOKE_LARGE,
				J1((e, t, n, r, i, a, o, s) => new H1(t, n, r, i, a, o, s, 2.5)),
			],
			[L.SNOW_SHOVEL, q1(K1, (e) => e.setRBGColorF(1, 1, 1))],
			[L.SPELL, Y1.SpellFactory],
			[L.SPELL_INSTANT, Y1.InstantFactory],
			[L.SPELL_MOB, Y1.MobFactory],
			[L.SPELL_MOB_AMBIENT, Y1.AmbientMobFactory],
			[L.SPELL_WITCH, Y1.WitchFactory],
		];
		registerParticle(e, t) {
			this.particleTypes.set(e, t);
		}
		emitParticleAtEntity(e, t, n) {
			this.particleEmitters.push(new nZe(e, t, n));
		}
		spawnEffectParticle(e, t, n, r, i, a, o, s, c, ...l) {
			if (!this.canSpawnParticle()) return;
			let u = c.x - n,
				d = c.y - r,
				f = c.z - i;
			if (
				u * u + d * d + f * f >= 256 &&
				!this.isGuiPlayerRenderer &&
				!t.getShouldIgnoreRange()
			)
				return;
			let p = this.particleTypes.get(t.getParticleID());
			if (p == null) return;
			let m = p.getEntityFX(t.getParticleID(), e, n, r, i, a, o, s, ...l);
			m != null && this.addEffect(m);
		}
		spawnDynamicParticle(e, t, n, r, i, a, o, s) {
			if (!this.canSpawnParticle()) return;
			let c = CXe(t);
			c != null && this.addEffect(new lZe(c, e, n, r, i, a, o, s));
		}
		clear() {
			for (let e = 0; e < 4; ++e)
				for (let t = 0; t < 2; ++t) {
					let n = this.fxLayers[e][t];
					for (let e of n) e.remove(this.scene);
					n.length = 0;
				}
			this.particleEmitters.length = 0;
		}
		addEffect(e) {
			let t = e.getFXLayer(),
				n = +(e.getAlpha() == 1);
			this.fxLayers[t][n].length >= 4e3 &&
				(this.fxLayers[t][n][0].remove(this.scene),
				this.fxLayers[t][n].splice(0, 1)),
				this.fxLayers[t][n].push(e);
		}
		updateEffects() {
			for (let e = 0; e < 4; ++e) this.updateEffectLayer(e);
			for (let e = this.particleEmitters.length - 1; e >= 0; --e)
				this.particleEmitters[e].update(),
					this.particleEmitters[e].dead && this.particleEmitters.splice(e, 1);
		}
		updateEffectLayer(e) {
			for (let t = 0; t < 2; ++t)
				this.updateEffectAlphaLayer(this.fxLayers[e][t]);
		}
		updateEffectAlphaLayer(e) {
			for (let t = e.length - 1; t >= 0; --t) {
				let n = e[t];
				this.tickParticle(n),
					n.dead && (e[t].remove(this.scene), e.splice(t, 1));
			}
		}
		tickParticle(e) {
			try {
				e.update();
			} catch {}
		}
		renderParticles(e, t) {
			this.batcher.begin(), this.diggingBatcher.begin();
			for (let n = 0; n < 3; ++n)
				for (let r = 0; r < 2; ++r) {
					let i = this.fxLayers[n][r];
					for (let n = 0; n < i.length; ++n) {
						let r = i[n];
						try {
							r.renderParticle(this.scene, e, t),
								r.sprite
									? this.batcher.add(r.sprite)
									: r instanceof BF && this.diggingBatcher.add(r);
						} catch {}
					}
				}
			this.batcher.end(), this.diggingBatcher.end();
		}
		addBlockDestroyEffects(e, t, n) {
			if (!t.block.isAir())
				for (let r = 0; r < 4; ++r)
					for (let i = 0; i < 4; ++i)
						for (let a = 0; a < 4; ++a) {
							if (!this.canSpawnParticle()) continue;
							let o = e.x + (r + 0.5) / 4,
								s = e.y + (i + 0.5) / 4,
								c = e.z + (a + 0.5) / 4;
							this.addEffect(
								new BF(
									n,
									o,
									s,
									c,
									o - e.x - 0.5,
									s - e.y - 0.5,
									c - e.z - 0.5,
									t,
								).func_174846_a(e),
							);
						}
		}
		addBlockHitEffects(e, t, n) {
			let r = n.getBlockState(e),
				i = r.getBlock();
			if (i.getRenderType() != -1 && this.canSpawnParticle()) {
				let a = e.x,
					o = e.y,
					s = e.z,
					c = 0.1,
					l =
						a +
						Math.random() * (i.bbox.max.x - i.bbox.min.x - c * 2) +
						c +
						i.bbox.min.x,
					u =
						o +
						Math.random() * (i.bbox.max.y - i.bbox.min.y - c * 2) +
						c +
						i.bbox.min.y,
					d =
						s +
						Math.random() * (i.bbox.max.z - i.bbox.min.z - c * 2) +
						c +
						i.bbox.min.z;
				t == F.DOWN && (u = o + i.bbox.min.y - c),
					t == F.UP && (u = o + i.bbox.max.y + c),
					t == F.NORTH && (d = s + i.bbox.min.z - c),
					t == F.SOUTH && (d = s + i.bbox.max.z + c),
					t == F.WEST && (l = a + i.bbox.min.x - c),
					t == F.EAST && (l = a + i.bbox.max.x + c),
					this.addEffect(
						new BF(n, l, u, d, 0, 0, 0, r)
							.func_174846_a(e)
							.multiplyVelocity(0.2)
							.multipleParticleScaleBy(0.6),
					);
			}
		}
		canSpawnParticle() {
			return this.isGuiPlayerRenderer
				? !0
				: $.serverInfo.serverCategory === `blockhunt`
					? !1
					: Math.random() < T.particles.value / 100 ||
						aB.location === `/account`;
		}
	},
	uZe = 30,
	t0 = 8e3,
	n0 = 32,
	r0 = 4,
	i0 = null;
function dZe() {
	if (i0) return i0;
	let e = n0,
		t = e * r0,
		n = 2654435769,
		r = () => {
			n = (n + 1831565813) | 0;
			let e = Math.imul(n ^ (n >>> 15), 1 | n);
			return (
				(e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e),
				((e ^ (e >>> 14)) >>> 0) / 4294967296
			);
		},
		i = new Float32Array(e * e * e);
	for (let e = 0; e < i.length; e++) i[e] = r();
	let a = (t, n, r) => i[((r % e) * e + (n % e)) * e + (t % e)],
		o = new Uint8Array(t * t * t),
		s = 0;
	for (let e = 0; e < t; e++) {
		let n = (e + 0.5) / r0,
			r = Math.floor(n),
			i = n - r,
			c = i * i * (3 - 2 * i);
		for (let e = 0; e < t; e++) {
			let n = (e + 0.5) / r0,
				i = Math.floor(n),
				l = n - i,
				u = l * l * (3 - 2 * l);
			for (let e = 0; e < t; e++) {
				let t = (e + 0.5) / r0,
					n = Math.floor(t),
					l = t - n,
					d = l * l * (3 - 2 * l),
					f =
						a(n, i, r) * (1 - d) * (1 - u) * (1 - c) +
						a(n + 1, i, r) * d * (1 - u) * (1 - c) +
						a(n, i + 1, r) * (1 - d) * u * (1 - c) +
						a(n + 1, i + 1, r) * d * u * (1 - c) +
						a(n, i, r + 1) * (1 - d) * (1 - u) * c +
						a(n + 1, i, r + 1) * d * (1 - u) * c +
						a(n, i + 1, r + 1) * (1 - d) * u * c +
						a(n + 1, i + 1, r + 1) * d * u * c;
				o[s++] = Math.round(f * 255);
			}
		}
	}
	let c = new Gn(o, t, t, t);
	return (
		(c.format = pr),
		(c.type = Ln),
		(c.minFilter = bn),
		(c.magFilter = bn),
		(c.wrapS = c.wrapT = c.wrapR = Jn),
		(c.unpackAlignment = 1),
		(c.needsUpdate = !0),
		(i0 = c),
		c
	);
}
var fZe = `
  uniform sampler3D uNoiseTex;
  float cloudNoise(vec3 x) {
    return texture(uNoiseTex, x * ${(1 / n0).toFixed(6)}).r;
  }
  float cloudFbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * cloudNoise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }
`,
	pZe = `
  out vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,
	mZe = `
  uniform vec3 uCameraPos;
  uniform vec3 uSunDir;
  uniform vec3 uCloudColor;
  uniform vec3 uShadowColor;
  uniform float uTime;
  uniform float uCloudY;
  uniform float uThickness;
  uniform float uCoverage;
  uniform float uNoiseScale;
  uniform float uWind;
  uniform float uOpacity;
  uniform float uFadeStart;
  uniform float uFadeEnd;
  uniform float uVolumetric;
  uniform vec3 uSunsetColor;
  uniform float uSunsetFactor;
  uniform vec3 uMoonColor;
  uniform float uMoonFactor;
  in vec3 vWorldPos;
  out vec4 fragColor;

  ${fZe}

  // Flat coverage field sampled on the layer plane (used by the Fast path).
  float cloudShape(vec2 xz) {
    vec3 q = vec3(xz.x, uCloudY, xz.y) * uNoiseScale;
    q.x += uTime * uWind;
    return cloudFbm(q);
  }

  // Volumetric density at a world position inside the slab, with a soft vertical
  // falloff so the top and bottom of the layer feather out (used by the Fancy path).
  float cloudDensity(vec3 p) {
    vec3 q = p * uNoiseScale;
    q.x += uTime * uWind;
    float d = smoothstep(uCoverage, uCoverage + 0.25, cloudFbm(q));
    float h = clamp((p.y - (uCloudY - uThickness * 0.5)) / uThickness, 0.0, 1.0);
    float vshape = smoothstep(0.0, 0.2, h) * (1.0 - smoothstep(0.55, 1.0, h));
    return d * vshape;
  }

  // Cheaper density used ONLY for the sun self-shadow march. The occlusion estimate is collapsed
  // into a scalar and fed through exp(), so cloudFbm's high-frequency 3rd/4th octaves (0.125 /
  // 0.0625 weight) are invisible in the shadow term — this uses just the leading TWO octaves,
  // renormalized (×1.25) to cloudFbm's amplitude so the coverage threshold reads the same density.
  // Skips the vertical feather too (shadow samples sit inside the slab where vshape ≈ 1). Halves
  // the shadow-march texture fetches (4 → 2 per sample) at negligible visual cost.
  float cloudShadowDensity(vec3 p) {
    vec3 q = p * uNoiseScale;
    q.x += uTime * uWind;
    float n = (0.5 * cloudNoise(q) + 0.25 * cloudNoise(q * 2.02)) * 1.25;
    return smoothstep(uCoverage, uCoverage + 0.25, n);
  }

  void main() {
    vec3 ro = uCameraPos;
    vec3 rd = normalize(vWorldPos - ro);
    float ad = abs(rd.y);
    if (ad < 0.04) discard; // skip near-horizontal rays that never meet the layer

    float horizonFade = smoothstep(0.04, 0.22, ad);
    vec3 color = vec3(1.0);
    float alpha = 0.0;

    if (uVolumetric > 0.5) {
      // Raymarch the slab the view ray crosses between the two cloud altitudes.
      float yb = uCloudY - uThickness * 0.5;
      float yt = uCloudY + uThickness * 0.5;
      float t0 = (yb - ro.y) / rd.y;
      float t1 = (yt - ro.y) / rd.y;
      float tn = max(min(t0, t1), 0.0);
      float tf = max(t0, t1);
      tf = min(tf, tn + 600.0); // cap the march length at grazing angles
      if (tf <= tn) discard;

      const int STEPS = 26;
      float dt = (tf - tn) / float(STEPS);
      float transmittance = 1.0;
      vec3 scatter = vec3(0.0);
      for (int i = 0; i < STEPS; i++) {
        vec3 pos = ro + rd * (tn + dt * (float(i) + 0.5));
        float den = cloudDensity(pos);
        if (den > 0.01) {
          // Short march toward the sun for cheap self-shadowing (2-octave density — see above).
          float lit = 0.0;
          for (int j = 1; j <= 3; j++) {
            lit += cloudShadowDensity(pos + uSunDir * (uThickness * 0.22 * float(j)));
          }
          float sun = exp(-lit * 0.85);
          vec3 col = mix(uShadowColor, uCloudColor, sun);
          float a = clamp(den * 0.85, 0.0, 1.0);
          scatter += transmittance * a * col;
          transmittance *= (1.0 - a);
          if (transmittance < 0.02) break;
        }
      }
      alpha = 1.0 - transmittance;
      if (alpha < 0.01) discard;
      color = scatter / alpha; // un-premultiply for normal blending

      vec3 entry = ro + rd * tn;
      alpha *= 1.0 - smoothstep(uFadeStart, uFadeEnd, length(entry.xz - ro.xz));
    } else {
      // Flat plane: one coverage sample, shaded by the height-field slope.
      float t = (uCloudY - ro.y) / rd.y;
      if (t <= 0.0) discard;
      vec3 hit = ro + rd * t;
      float den = smoothstep(uCoverage, uCoverage + 0.2, cloudShape(hit.xz));
      if (den <= 0.01) discard;

      float e = 8.0;
      float dx = smoothstep(uCoverage, uCoverage + 0.2, cloudShape(hit.xz + vec2(e, 0.0))) - den;
      float dz = smoothstep(uCoverage, uCoverage + 0.2, cloudShape(hit.xz + vec2(0.0, e))) - den;
      vec3 n = normalize(vec3(-dx, 0.6, -dz));
      float sun = clamp(dot(n, uSunDir) * 0.5 + 0.6, 0.0, 1.0);
      color = mix(uShadowColor, uCloudColor, sun);

      alpha = den * (1.0 - smoothstep(uFadeStart, uFadeEnd, length(hit.xz - ro.xz)));
    }

    // Golden-hour rim: clouds looked at toward the low sun catch a warm glow.
    // A wide term (pow 3) washes the whole sun-side of the sky in colour while a
    // tight term (pow 14) gives the bright halo hugging the sun itself. Gated by
    // uSunsetFactor so it costs nothing — and shows nothing — away from sunrise/sunset.
    if (uSunsetFactor > 0.001) {
      float toSun = max(dot(rd, uSunDir), 0.0);
      float glow = (pow(toSun, 3.0) * 0.45 + pow(toSun, 14.0) * 0.55) * uSunsetFactor;
      color = mix(color, uSunsetColor, clamp(glow, 0.0, 0.85));
    }

    // Moonlight: a cool, faint version of the same rim toward the moon (opposite the
    // sun) once it's risen. Capped well below the sun's glow because moonlight is dim.
    if (uMoonFactor > 0.001) {
      float toMoon = max(dot(rd, -uSunDir), 0.0);
      float mglow = (pow(toMoon, 3.0) * 0.3 + pow(toMoon, 16.0) * 0.6) * uMoonFactor;
      color = mix(color, uMoonColor, clamp(mglow, 0.0, 0.28));
    }

    alpha *= horizonFade * uOpacity;
    if (alpha < 0.01) discard;
    fragColor = vec4(color, alpha);
  }
`,
	hZe = class {
		gameScene;
		mesh;
		material;
		mode = `None`;
		_camPos = new E();
		_sunDir = new E();
		_dayColor = new Sr(0.95, 0.97, 1);
		_nightColor = new Sr(0.19, 0.23, 0.33);
		_dayShadow = new Sr(0.58, 0.64, 0.76);
		_nightShadow = new Sr(0.07, 0.09, 0.16);
		_sunsetColor = new Sr(0.98, 0.72, 0.52);
		_sunsetShadow = new Sr(0.46, 0.33, 0.47);
		_sunGlowColor = new Sr(1, 0.56, 0.3);
		_duskColor = new Sr(0.4, 0.11, 0.12);
		_duskShadow = new Sr(0.18, 0.07, 0.12);
		_moonGlowColor = new Sr(0.42, 0.48, 0.62);
		constructor(e) {
			(this.gameScene = e),
				(this.material = new Xn({
					uniforms: {
						uNoiseTex: { value: dZe() },
						uCameraPos: { value: new E() },
						uSunDir: { value: new E(0, 1, 0) },
						uCloudColor: { value: new Sr(1, 1, 1) },
						uShadowColor: { value: new Sr(0.6, 0.65, 0.75) },
						uTime: { value: 0 },
						uCloudY: { value: 0 },
						uThickness: { value: uZe },
						uCoverage: { value: 0.5 },
						uNoiseScale: { value: 0.012 },
						uWind: { value: 0.02 },
						uOpacity: { value: 0.9 },
						uFadeStart: { value: 700 },
						uFadeEnd: { value: 1600 },
						uVolumetric: { value: 0 },
						uSunsetColor: { value: new Sr(1, 0.56, 0.3) },
						uSunsetFactor: { value: 0 },
						uMoonColor: { value: new Sr(0.42, 0.48, 0.62) },
						uMoonFactor: { value: 0 },
					},
					vertexShader: pZe,
					fragmentShader: mZe,
					glslVersion: nr,
					transparent: !0,
					depthWrite: !1,
					side: 2,
					fog: !1,
				}));
			let t = new sr(t0, t0);
			t.rotateX(-Math.PI / 2),
				(this.mesh = new Dn(t, this.material)),
				(this.mesh.name = `clouds`),
				(this.mesh.frustumCulled = !1),
				(this.mesh.renderOrder = -1),
				(this.mesh.visible = !1),
				this.gameScene.ambientMeshes.add(this.mesh);
		}
		update() {
			let e = T.clouds.value;
			e !== this.mode &&
				((this.mode = e),
				(this.material.uniforms.uVolumetric.value = +(e === `Fancy`)));
			let t = this.mode !== `None` && Z.hasDaylightSky();
			if (((this.mesh.visible = t), !t)) return;
			let n = this.material.uniforms;
			n.uTime.value += 0.016;
			let r = this.gameScene.camera.getWorldPosition(this._camPos),
				i = T.cloudHeight.value;
			this.mesh.position.set(Z.pos.x, i, Z.pos.z),
				n.uCameraPos.value.copy(r),
				(n.uCloudY.value = i);
			let a = this.gameScene.sun;
			this._sunDir.copy(a.offset),
				this._sunDir.lengthSq() < 1e-6 && this._sunDir.set(0, 1, 0),
				this._sunDir.normalize(),
				n.uSunDir.value.copy(this._sunDir);
			let o = zn.clamp(a.sunIntensity.value, 0, 1);
			n.uCloudColor.value.lerpColors(this._nightColor, this._dayColor, o),
				n.uShadowColor.value.lerpColors(this._nightShadow, this._dayShadow, o);
			let s = zn.clamp(a.offset.y / a.sunDist, -1, 1),
				c = zn.smoothstep(s, -0.25, 0) * (1 - zn.smoothstep(s, 0.04, 0.32)),
				l = zn.smoothstep(s, -0.5, -0.18) * (1 - zn.smoothstep(s, -0.18, 0.05)),
				u = 1 - zn.smoothstep(s, -0.3, 0);
			n.uCloudColor.value.lerp(this._sunsetColor, c * 0.7),
				n.uShadowColor.value.lerp(this._sunsetShadow, c * 0.6),
				n.uCloudColor.value.lerp(this._duskColor, l * 0.75),
				n.uShadowColor.value.lerp(this._duskShadow, l * 0.7),
				n.uSunsetColor.value.copy(this._sunGlowColor),
				(n.uSunsetFactor.value = c),
				n.uMoonColor.value.copy(this._moonGlowColor),
				(n.uMoonFactor.value = u);
		}
	},
	gZe = `
  varying vec3 vDir;

  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,
	_Ze = `
  uniform vec3 horizonColor;
  uniform vec3 zenithColor;
  uniform vec3 sunGlowColor;
  uniform vec3 sunDirection;
  uniform float dayFactor;
  uniform float horizonDip;
  varying vec3 vDir;

  float skyHash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec3 dir = normalize(vDir);
    // As the camera climbs, the true horizon sinks below eye level. horizonDip pushes the
    // dense horizon band (and the sun haze riding on it) down to dir.y = -horizonDip, then
    // renormalizes so the zenith stays anchored at the top of the dome. At ground level
    // horizonDip is 0 and this collapses back to clamp(dir.y, 0, 1).
    float height = clamp((dir.y + horizonDip) / (1.0 + horizonDip), 0.0, 1.0);

    // denser atmosphere toward the horizon, like Rayleigh scattering
    float horizonBlend = pow(1.0 - height, 3.0);
    vec3 color = mix(zenithColor, horizonColor, horizonBlend);

    // forward scattering: a wide haze that hugs the horizon plus a tight glow around the sun
    float sunAmount = clamp(dot(dir, sunDirection), 0.0, 1.0);
    float haze = pow(sunAmount, 8.0) * (0.15 + 0.45 * horizonBlend);
    float glow = pow(sunAmount, 250.0) * 0.55;
    color += sunGlowColor * (haze + glow);

    // faint glow around the moon at night
    float moonAmount = clamp(dot(dir, -sunDirection), 0.0, 1.0);
    color += vec3(0.45, 0.5, 0.6) * pow(moonAmount, 200.0) * 0.3 * (1.0 - dayFactor);

    // triangular-PDF dither (~1 LSB) to break up 8-bit gradient banding
    float dither = (skyHash(gl_FragCoord.xy) + skyHash(gl_FragCoord.xy + 17.31) - 1.0) / 255.0;
    color += dither;

    gl_FragColor = vec4(color, 1.0);
  }
`,
	vZe = class {
		gameScene;
		sun;
		color;
		atmosphere;
		uniforms = {
			horizonColor: { value: new Sr() },
			zenithColor: { value: new Sr() },
			sunGlowColor: { value: new Sr() },
			sunDirection: { value: new E(0, 1, 0) },
			dayFactor: { value: 1 },
			horizonDip: { value: 0 },
		};
		constructor(e, t) {
			(this.gameScene = e), (this.sun = t);
			let n = new Xn({
				uniforms: this.uniforms,
				vertexShader: gZe,
				fragmentShader: _Ze,
				side: 1,
				depthWrite: !1,
				depthTest: !1,
				fog: !1,
			});
			(this.atmosphere = new Dn(new Lee(5e3, 32, 16), n)),
				(this.atmosphere.renderOrder = -1),
				(this.atmosphere.frustumCulled = !1),
				(this.atmosphere.visible = T.atmosphericSky.value),
				this.gameScene.ambientMeshes.add(this.atmosphere);
		}
		update() {
			let e =
					(Math.abs(this.sun.offset.y) ** 0.3 / this.sun.sunDist ** 0.3) * 100,
				t = this.sun.offset.y > 0 ? MZe : jZe;
			(this.color ??= new Sr()).setRGB(
				Math.round(f0.r + ((t.r - f0.r) * e) / 100) / 255,
				Math.round(f0.g + ((t.g - f0.g) * e) / 100) / 255,
				Math.round(f0.b + ((t.b - f0.b) * e) / 100) / 255,
				ar,
			);
			let n = this.gameScene.game.world;
			if (n) {
				let e = n.getRainStrength(1);
				e > 0 &&
					(this.color.lerp(c0, e * 0.7),
					this.color.multiplyScalar(1 - 0.35 * n.getThunderStrength(1)));
			}
			Z.dimension === a0 &&
				this.color.lerp(this.sun.offset.y > 0 ? yZe : s0, o0);
			let r = T.atmosphericSky.value && Z.hasDaylightSky();
			(this.atmosphere.visible = r),
				r
					? ((this.gameScene.scene.background = null),
						this.updateAtmosphere(e / 100))
					: (this.gameScene.scene.background = this.color);
		}
		updateAtmosphere(e) {
			let t = zn.clamp(e, 0, 1),
				n = this.sun.offset.y > 0;
			this.atmosphere.position.set(Z.pos.x, Z.pos.y, Z.pos.z),
				this.uniforms.horizonColor.value.copy(this.color),
				this.uniforms.zenithColor.value.lerpColors(SZe, n ? CZe : xZe, t),
				this.uniforms.sunGlowColor.value.lerpColors(TZe, n ? EZe : wZe, t);
			let r = this.gameScene.game.world?.getRainStrength(1) ?? 0;
			r > 0 &&
				(this.uniforms.zenithColor.value.lerp(c0, r * 0.7),
				this.uniforms.sunGlowColor.value.lerp(c0, r * 0.85)),
				this.uniforms.sunDirection.value.copy(this.sun.offset).normalize(),
				(this.uniforms.dayFactor.value = zn.clamp(
					(this.sun.offset.y / this.sun.sunDist) * 2 + 0.5,
					0,
					1,
				)),
				Z.dimension === a0 &&
					this.uniforms.zenithColor.value.lerp(n ? bZe : s0, o0);
			let i = u0(Z.pos.y);
			(this.uniforms.horizonDip.value = i * kZe),
				this.uniforms.zenithColor.value.lerp(DZe, i);
		}
	},
	a0 = 2,
	o0 = 0.45,
	yZe = new Sr(0.78, 0.9, 1),
	bZe = new Sr(0.45, 0.68, 1),
	s0 = new Sr(0.2, 0.2, 0.38),
	c0 = new Sr(`#6B7280`),
	xZe = new Sr(`#06081E`),
	SZe = new Sr(`#2E3D6B`),
	CZe = new Sr(`#6FA8DC`),
	wZe = new Sr(`#10142E`),
	TZe = new Sr(`#FF9A5C`),
	EZe = new Sr(`#FFF3D6`),
	DZe = new Sr(`#03040E`),
	l0 = 64,
	OZe = 256,
	kZe = 0.3;
function u0(e) {
	return zn.clamp((e - l0) / (OZe - l0), 0, 1);
}
var AZe = {
		convertHexToRgb: function (e) {
			let t = e.replace(/#/, ``).match(/.{1,2}/g);
			return new d0({
				r: parseInt(t[0], 16),
				g: parseInt(t[1], 16),
				b: parseInt(t[2], 16),
			});
		},
		findColorBetween: function (e, t, n) {
			let r = {},
				i = [`r`, `g`, `b`];
			for (let a = 0; a < i.length; a++) {
				let o = i[a];
				r[o] = Math.round(e[o] + ((t[o] - e[o]) * n) / 100);
			}
			return new d0(r);
		},
	},
	d0 = class {
		obj;
		r;
		g;
		b;
		constructor(e) {
			e instanceof Object
				? (this.obj = e)
				: (this.obj = AZe.convertHexToRgb(e)),
				(this.r = this.obj.r),
				(this.g = this.obj.g),
				(this.b = this.obj.b);
		}
		asRgbCss() {
			return `rgb(${this.r}, ${this.g}, ${this.b})`;
		}
	},
	jZe = new d0(`#151B54`),
	f0 = new d0(`#F0915A`),
	MZe = new d0(`#ADD8E6`),
	NZe = new E(1, 1, 1).normalize(),
	PZe = u0(200),
	FZe = class {
		gameScene;
		sun;
		stars;
		constructor(e, t) {
			(this.gameScene = e), (this.sun = t);
			let n = [];
			for (let e = 0; e < 1e3; e++) {
				let e = t.sunDist + 1,
					r = (0, N.random)(e, e * 2),
					i = Math.random(),
					a = Math.random(),
					o = 2 * Math.PI * i,
					s = Math.acos(2 * a - 1),
					c = r * Math.sin(s) * Math.cos(o),
					l = r * Math.sin(s) * Math.sin(o),
					u = r * Math.cos(s);
				n.push(c, l, u);
			}
			let r = new $n();
			r.setAttribute(`position`, new Sn(n, 3));
			let i = new tr({
				transparent: !0,
				color: 16777215,
				size: 300,
				fog: !1,
				depthWrite: !1,
			});
			(this.stars = new Uee(r, i)),
				this.gameScene.ambientMeshes.add(this.stars),
				(this.stars.visible = T.stars.value),
				T.stars.onChange((e) => {
					this.stars.visible = e;
				});
		}
		update() {
			if (!T.stars.value || !Z.hasDaylightSky()) {
				this.stars.visible = !1;
				return;
			}
			let e = Math.sin(O0.tick.value * this.sun.daySpeed),
				t = 1 - zn.smoothstep(e, -0.12, 0),
				n = zn.smoothstep(u0(Z.pos.y), PZe, 1),
				r = Math.max(t, n);
			(this.stars.material.opacity = r),
				(this.stars.visible = r > 0.001),
				this.stars.visible &&
					(this.stars.setRotationFromAxisAngle(NZe, O0.tick.value * 0.001),
					this.stars.position.set(Z.pos.x, Z.pos.y, Z.pos.z));
		}
	},
	p0 = { r: 1, g: 1, b: 1 },
	IZe = { r: 1.12, g: 0.84, b: 0.62 },
	m0 = { r: 0.6, g: 0.9, b: 1.75 },
	h0 = { r: 1, g: 0.72, b: 0.42 },
	LZe = 1.6;
function g0(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
function RZe(e, t, n) {
	let r = g0(0.56, 0.8, e),
		i = 1 - g0(0.34, 0.5, e),
		a = Math.max(0, 1 - r - i),
		o = t ? IZe : p0;
	return (
		(n.r = p0.r * r + m0.r * i + o.r * a),
		(n.g = p0.g * r + m0.g * i + o.g * a),
		(n.b = p0.b * r + m0.b * i + o.b * a),
		n
	);
}
function zZe(e, t) {
	return (
		(t.r = h0.r),
		(t.g = h0.g),
		(t.b = h0.b),
		(t.gain = 1 + (LZe - 1) * (1 - g0(0.3, 0.7, e))),
		t
	);
}
var BZe = { r: 1, g: 1, b: 1 },
	VZe = { r: 1, g: 1, b: 1, gain: 1 };
function HZe(e, t, n, r, i, a, o) {
	let s = e * n,
		c = t * t,
		l = t * a.gain,
		u = l * (a.r + (1 - a.r) * c),
		d = l * (a.g + (1 - a.g) * c),
		f = l * (a.b + (1 - a.b) * c);
	return (
		(o.r = r + (1 - r) * Math.max(s * i.r, u)),
		(o.g = r + (1 - r) * Math.max(s * i.g, d)),
		(o.b = r + (1 - r) * Math.max(s * i.b, f)),
		o
	);
}
var UZe = new E(),
	WZe = new E(),
	_0 = new E(),
	v0 = new E(),
	y0 = new E(),
	b0 = new E(),
	x0 = new E(),
	GZe = new E(0, 1, 0),
	KZe = { r: 1, g: 1, b: 1 },
	qZe = { r: 1, g: 1, b: 1, gain: 1 },
	S0 = 110,
	C0 = 60,
	w0 = 2048,
	JZe = { Low: 2048, Medium: 4096, High: 8192 },
	YZe = class {
		gameScene;
		sun;
		moon;
		daySpeed;
		sunDist;
		offset;
		ambi;
		sunlight;
		moonlight;
		shadowTarget = new vn();
		shadowCenter = new E();
		shadowCenterReady = !1;
		shadowTexel = (C0 * 2) / w0;
		ambiIntensity = Vw(1.5, 1e3);
		sunIntensity = Vw(1, 1e3);
		moonIntensity = Vw(0.5, 1e3);
		constructor(e) {
			(this.gameScene = e),
				(this.ambi = new Yn(16777215, 2)),
				this.gameScene.ambientMeshes.add(this.ambi),
				(this.sunlight = new yr(16777140, 1)),
				this.gameScene.ambientMeshes.add(this.sunlight),
				this.shadowTarget.position.set(0, 0, 0),
				this.gameScene.ambientMeshes.add(this.shadowTarget),
				(this.sunlight.target = this.shadowTarget),
				(this.sunlight.castShadow = !0);
			let t = this.sunlight.shadow.camera;
			(t.left = -60),
				(t.right = C0),
				(t.top = C0),
				(t.bottom = -60),
				(t.near = 1),
				(t.far = S0 * 2.2),
				t.updateProjectionMatrix(),
				(this.sunlight.shadow.bias = -4e-4),
				(this.sunlight.shadow.normalBias = 0.05),
				this.applyShadowLook(),
				T.shadowStrength.onChange(() => this.applyShadowLook()),
				T.shadowSoftness.onChange(() => this.applyShadowLook()),
				this.applyShadowQuality(),
				T.shadows.onChange(() => this.applyShadowQuality()),
				(this.moonlight = new yr(`white`, 0.5)),
				this.gameScene.ambientMeshes.add(this.moonlight),
				(this.sun = Y.loadSprite(`sun.png`)),
				(this.moon = Y.loadSprite(`moon.png`)),
				(this.daySpeed = 1 / (12e3 / Math.PI)),
				(this.sunDist = 5e4),
				(this.offset = new E(this.sunDist, 0, 0)),
				this.gameScene.ambientMeshes.add(this.sun),
				this.gameScene.ambientMeshes.add(this.moon),
				(this.sun.renderOrder = -2),
				(this.moon.renderOrder = -2);
		}
		applyShadowLook() {
			(this.sunlight.shadow.intensity = T.shadowStrength.value / 100),
				(this.sunlight.shadow.radius = HHe(T.shadowSoftness.value));
		}
		applyShadowQuality() {
			let e = JZe[T.shadows.value] ?? w0;
			this.sunlight.shadow.mapSize.width !== e &&
				(this.sunlight.shadow.mapSize.set(e, e),
				this.sunlight.shadow.map?.dispose(),
				(this.sunlight.shadow.map = null)),
				(this.shadowTexel = (C0 * 2) / e);
		}
		update() {
			(this.sun.visible = Z.hasDaylightSky()),
				(this.moon.visible = Z.hasDaylightSky());
			let e = O0.tick.value;
			Z.hasDaylightSky() || (e = 0),
				(this.offset.x = Math.cos(e * this.daySpeed) * this.sunDist),
				(this.offset.y = Math.sin(e * this.daySpeed) * this.sunDist);
			let t = UZe.copy(Z.pos);
			(t.y = 0),
				t.add(this.offset),
				_0.set(t.x - Z.pos.x, t.y, t.z - Z.pos.z).normalize(),
				Y.updateSunDirection(_0),
				v0.copy(_0).negate(),
				Math.abs(v0.y) > 0.999
					? y0.set(1, 0, 0)
					: y0.crossVectors(GZe, v0).normalize(),
				b0.crossVectors(v0, y0).normalize(),
				(this.shadowCenterReady ||= (this.shadowCenter.copy(Z.pos), !0)),
				x0.copy(Z.pos).sub(this.shadowCenter);
			let n = Math.round(x0.dot(y0) / this.shadowTexel) * this.shadowTexel,
				r = Math.round(x0.dot(b0) / this.shadowTexel) * this.shadowTexel,
				i = x0.dot(v0);
			this.shadowCenter
				.addScaledVector(y0, n)
				.addScaledVector(b0, r)
				.addScaledVector(v0, i),
				this.sunlight.position.set(
					this.shadowCenter.x + _0.x * S0,
					this.shadowCenter.y + _0.y * S0,
					this.shadowCenter.z + _0.z * S0,
				),
				this.shadowTarget.position.copy(this.shadowCenter);
			let a = T.shadowsEnabled();
			(this.sunlight.castShadow = a && this.offset.y > 0 && Z.hasDaylightSky()),
				this.sun.position.set(t.x, t.y, t.z),
				this.sun.lookAt(this.sun.position);
			let o = WZe.copy(Z.pos);
			(o.y = 0),
				o.sub(this.offset),
				this.moonlight.position.set(o.x, o.y, o.z),
				this.moon.position.set(o.x, o.y, o.z),
				this.moon.lookAt(this.moon.position);
			let s = this.gameScene.game.world?.getStormDarkening() ?? 1,
				c = (this.offset.y / this.sunDist / 2 + 0.5) * s;
			this.sunIntensity.set(c), this.moonIntensity.set(0.5 - c / 2);
			let l = fPe(c, 0, 1, 1.5, 2);
			this.ambiIntensity.set(l),
				(this.ambi.intensity = this.ambiIntensity.value),
				(this.sunlight.intensity = this.sunIntensity.value),
				(this.moonlight.intensity = this.moonIntensity.value);
			let u = 0.18;
			if (
				(Y.updateSunLight(u + (1 - u) * this.sunIntensity.value),
				T.coloredLighting.value)
			) {
				let e = this.sunIntensity.value;
				Y.updateLightTint(RZe(e, Z.hasDaylightSky(), KZe), zZe(e, qZe));
			} else Y.updateLightTint(BZe, VZe);
			Y.updateAmbientLight(DM(Z.dimension));
		}
	},
	XZe = class {
		scene;
		game;
		overlays = new Em();
		material;
		constructor(e, t) {
			(this.scene = e),
				(this.game = t),
				(this.material = new kn({
					map: Y.material?.map ?? null,
					transparent: !0,
					alphaTest: 0.05,
					depthWrite: !1,
					polygonOffset: !0,
					polygonOffsetFactor: -2,
					polygonOffsetUnits: -2,
					side: 2,
				}));
		}
		TXINiBytd(e, t) {
			if ((this.clearAt(e), t < 0)) return;
			let n = this.game.world.getBlockState(e).getBlock();
			if (n.getRenderType() !== Yp.TESR) return;
			let r = n.getSelectedBoundingBox(this.game.world, e);
			if (r == null) return;
			this.material.map = Y.material?.map ?? null;
			let i = new Dn(this.buildCrackBox(r, t), this.material);
			(i.renderOrder = 999), this.scene.add(i), this.overlays.set(e, i);
		}
		clearAt(e) {
			let t = this.overlays.get(e);
			t &&
				(this.scene.remove(t), t.geometry.dispose(), this.overlays.delete(e));
		}
		clear() {
			for (let e of this.overlays.values())
				this.scene.remove(e), e.geometry.dispose();
			this.overlays.clear();
		}
		buildCrackBox(e, t) {
			let n = eN(`destroy_stage_${t}`),
				r = 0.002,
				i = e.min.x - r,
				a = e.min.y - r,
				o = e.min.z - r,
				s = e.max.x + r,
				c = e.max.y + r,
				l = e.max.z + r,
				u = [],
				d = [],
				f = [],
				p = (e) => ((n.x + e) * 16) / CM,
				m = (e) => 1 - ((n.y + 1 - e) * 16) / wM,
				h = (e) => {
					let t = u.length / 3,
						n = [
							[0, 0],
							[1, 0],
							[1, 1],
							[0, 1],
						];
					for (let t = 0; t < 4; t++)
						u.push(e[t][0], e[t][1], e[t][2]), d.push(p(n[t][0]), m(n[t][1]));
					f.push(t, t + 1, t + 2, t, t + 2, t + 3);
				};
			h([
				[s, a, o],
				[s, a, l],
				[s, c, l],
				[s, c, o],
			]),
				h([
					[i, a, l],
					[i, a, o],
					[i, c, o],
					[i, c, l],
				]),
				h([
					[i, c, o],
					[s, c, o],
					[s, c, l],
					[i, c, l],
				]),
				h([
					[i, a, l],
					[s, a, l],
					[s, a, o],
					[i, a, o],
				]),
				h([
					[s, a, l],
					[i, a, l],
					[i, c, l],
					[s, c, l],
				]),
				h([
					[i, a, o],
					[s, a, o],
					[s, c, o],
					[i, c, o],
				]);
			let g = new $n();
			return (
				g.setAttribute(`position`, new Sn(u, 3)),
				g.setAttribute(`uv`, new Sn(d, 2)),
				g.setIndex(f),
				g
			);
		}
	},
	T0 = new I(0, 0, 0);
function ZZe(e, t, n) {
	let r = e.cells;
	for (let i = r.length - 1; i >= 0; i--) {
		let a = r[i];
		if (!a || a.isEmpty()) continue;
		let o = i << 4;
		for (let r = o + 15; r >= o; r--)
			if (
				(T0.setInt(t, r, n), e.getBlockState(T0).block.getLightOpacity() != 0)
			)
				return r + 1;
	}
	return 0;
}
var QZe = 8,
	$Ze = 5,
	E0 = 16,
	eQe = 10,
	tQe = 20,
	nQe = 15,
	rQe = 1024,
	iQe = 289,
	D0 = 12,
	aQe = `
  attribute float phase;
  varying vec2 vUv;
  varying float vPhase;
  void main() {
    vUv = uv;
    vPhase = phase;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,
	oQe = `
  uniform sampler2D map;
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uTint;
  uniform float uFallSpeed;
  uniform float uSway;
  varying vec2 vUv;
  varying float vPhase;
  void main() {
    vec2 uv = vUv;
    uv.y = fract(uv.y + uTime * uFallSpeed + vPhase);
    uv.x = fract(uv.x + uSway * sin(uTime * 2.0 + vPhase * 6.2831) + vPhase);
    vec4 tex = texture2D(map, uv);
    gl_FragColor = vec4(tex.rgb * uTint, tex.a * uOpacity);
  }
`,
	sQe = 450,
	cQe = class {
		gameScene;
		rain;
		snow;
		bolts = [];
		columnCache = new Map();
		lastRebuildTick = -1;
		lastCamX = NaN;
		lastCamY = NaN;
		lastCamZ = NaN;
		lastRadius = 0;
		scratch = new I(0, 0, 0);
		constructor(e) {
			this.gameScene = e;
			let t = new Cr(),
				n = (e, n, r) => {
					let i = t.load(`textures/environment/${e}.png`);
					(i.wrapS = Jn),
						(i.wrapT = Jn),
						(i.magFilter = Fn),
						(i.minFilter = Fn);
					let a = {
							map: { value: i },
							uTime: { value: 0 },
							uOpacity: { value: 0 },
							uTint: { value: new Sr(1, 1, 1) },
							uFallSpeed: { value: n },
							uSway: { value: r },
						},
						o = new Xn({
							uniforms: a,
							vertexShader: aQe,
							fragmentShader: oQe,
							transparent: !0,
							depthWrite: !1,
							side: 2,
						}),
						s = iQe * D0,
						c = new er(new Float32Array(s * 3), 3),
						l = new er(new Float32Array(s * 2), 2),
						u = new er(new Float32Array(s), 1);
					c.setUsage(Rn), l.setUsage(Rn), u.setUsage(Rn);
					let d = new $n();
					d.setAttribute(`position`, c),
						d.setAttribute(`uv`, l),
						d.setAttribute(`phase`, u),
						d.setDrawRange(0, 0);
					let f = new Dn(d, o);
					return (
						(f.frustumCulled = !1),
						(f.matrixAutoUpdate = !1),
						(f.visible = !1),
						this.gameScene.ambientMeshes.add(f),
						{
							mesh: f,
							uniforms: a,
							positions: c,
							uvs: l,
							phases: u,
							vertCount: 0,
						}
					);
				};
			(this.rain = n(`rain`, 1.7, 0)), (this.snow = n(`snow`, 0.25, 0.006));
		}
		sheetRadius() {
			return T.fastRender.value || T.particles.value <= 0 ? $Ze : QZe;
		}
		update() {
			let e = this.gameScene.game.world,
				t = e?.getRainStrength(1) ?? 0;
			if ((this.updateBolts(), !e || t <= 0)) {
				(this.rain.mesh.visible = !1), (this.snow.mesh.visible = !1);
				return;
			}
			let n = Math.floor(Z.pos.x),
				r = Math.floor(Z.pos.y),
				i = Math.floor(Z.pos.z),
				a = this.sheetRadius(),
				o = n !== this.lastCamX || r !== this.lastCamY || i !== this.lastCamZ,
				s = e.totalTime - this.lastRebuildTick >= eQe;
			(o ||
				s ||
				a !== this.lastRadius ||
				(!this.rain.mesh.visible && !this.snow.mesh.visible)) &&
				(this.rebuild(n, r, i, a),
				(this.lastCamX = n),
				(this.lastCamY = r),
				(this.lastCamZ = i),
				(this.lastRadius = a),
				(this.lastRebuildTick = e.totalTime));
			let c = Y.sunLight ?? 1,
				l = performance.now() / 1e3;
			for (let e of [this.rain.uniforms, this.snow.uniforms])
				(e.uTime.value = l), e.uTint.value.setScalar(0.55 + 0.45 * c);
			(this.rain.uniforms.uOpacity.value = t * 0.55),
				(this.snow.uniforms.uOpacity.value = t * 0.8);
		}
		rebuild(e, t, n, r) {
			let i = this.gameScene.game.world,
				a = i.totalTime;
			(this.rain.vertCount = 0), (this.snow.vertCount = 0);
			let o = Math.min(t + E0, 255),
				s = Math.max(t - E0, 0);
			if (s < o)
				for (let c = -r; c <= r; c++)
					for (let l = -r; l <= r; l++) {
						let r = e + c,
							u = n + l,
							d = ((r & 65535) << 16) | (u & 65535),
							f = this.columnCache.get(d);
						if (
							((!f || f.x !== r || f.z !== u || f.expiresTick <= a) &&
								((f = this.computeColumn(i, r, u, t, a, d)), !f)) ||
							f.kind === 0
						)
							continue;
						let p = Math.max(f.surface, s);
						p >= o ||
							this.emitColumn(f.kind === 1 ? this.rain : this.snow, r, u, p, o);
					}
			if (
				(this.applyLayer(this.rain),
				this.applyLayer(this.snow),
				this.columnCache.size > rQe)
			)
				for (let [e, t] of this.columnCache)
					t.expiresTick <= a && this.columnCache.delete(e);
		}
		computeColumn(e, t, n, r, i, a) {
			this.scratch.setInt(t, r, n);
			let o = e.getChunk(this.scratch);
			if (o.isDummyChunk) return null;
			let s = Rm(o.getBiomeAt(t, r, n)),
				c = s === `rain` ? 1 : s === `snow` ? 2 : 0,
				l = c === 0 ? 0 : ZZe(o, t, n),
				u = (t * 3121 + n * 418711) & nQe,
				d = { x: t, z: n, kind: c, surface: l, expiresTick: i + tQe + u };
			return this.columnCache.set(a, d), d;
		}
		emitColumn(e, t, n, r, i) {
			if (e.vertCount + D0 > e.positions.count) return;
			let a = ((((t * 3121 + n * 418711) % 256) + 256) % 256) / 256,
				o = r / 4,
				s = i / 4,
				c = e.positions.array,
				l = e.uvs.array,
				u = e.phases.array,
				d = e.vertCount,
				f = (e, t, n, r, i) => {
					(c[d * 3] = e),
						(c[d * 3 + 1] = t),
						(c[d * 3 + 2] = n),
						(l[d * 2] = r),
						(l[d * 2 + 1] = i),
						(u[d] = a),
						d++;
				};
			for (let [e, a, c, l] of [
				[t, n, t + 1, n + 1],
				[t + 1, n, t, n + 1],
			])
				f(e, r, a, 0, o),
					f(c, r, l, 1, o),
					f(c, i, l, 1, s),
					f(e, r, a, 0, o),
					f(c, i, l, 1, s),
					f(e, i, a, 0, s);
			e.vertCount = d;
		}
		applyLayer(e) {
			e.vertCount > 0 &&
				((e.positions.needsUpdate = !0),
				(e.uvs.needsUpdate = !0),
				(e.phases.needsUpdate = !0)),
				e.mesh.geometry.setDrawRange(0, e.vertCount),
				(e.mesh.visible = e.vertCount > 0);
		}
		addBolt(e, t, n) {
			let r = Math.max(256 - t, 40),
				i = (i, a) => {
					let o = new Dn(
						new Cn(i, r, i),
						new kn({
							color: 14543103,
							transparent: !0,
							opacity: a,
							blending: 2,
							depthWrite: !1,
						}),
					);
					return o.position.set(e + 0.5, t + r / 2, n + 0.5), o;
				},
				a = i(0.3, 0.9),
				o = i(1.4, 0.25);
			a.add(o),
				this.gameScene.ambientMeshes.add(a),
				this.bolts.push({ mesh: a, bornMs: performance.now() });
		}
		updateBolts() {
			if (this.bolts.length === 0) return;
			let e = performance.now();
			this.bolts = this.bolts.filter((t) => {
				let n = (e - t.bornMs) / sQe;
				if (n >= 1)
					return (
						this.gameScene.ambientMeshes.remove(t.mesh),
						t.mesh.geometry.dispose(),
						t.mesh.material.dispose(),
						t.mesh.children.forEach((e) => {
							let t = e;
							t.geometry?.dispose(), t.material?.dispose();
						}),
						!1
					);
				let r = Math.max(0, Math.sin(n * Math.PI * 3)) * (1 - n);
				t.mesh.material.opacity = 0.9 * r;
				let i = t.mesh.children[0];
				return i && (i.material.opacity = 0.25 * r), !0;
			});
		}
		clear() {
			for (let e of this.bolts) this.gameScene.ambientMeshes.remove(e.mesh);
			(this.bolts = []),
				(this.rain.mesh.visible = !1),
				(this.snow.mesh.visible = !1),
				this.columnCache.clear(),
				(this.lastCamX = NaN);
		}
	},
	O0 = class e {
		game;
		camera = new mr(85, window.innerWidth / window.innerHeight, 0.1, 1e7);
		scene = new gr();
		axesHelper = new Fee(0.01);
		entityMeshes = new An();
		chunkMeshes = new An();
		ambientMeshes = new An();
		leaderboardMeshes = new An();
		sun;
		stars;
		sky;
		fog;
		weather;
		static tick = Vw(0);
		clouds = new hZe(this);
		tileEntityRenderer;
		blockDamageRenderer;
		effectRenderer = new e0(this.entityMeshes);
		debugHitboxRenderer = new HXe();
		constructor(e) {
			(this.game = e),
				(this.sun = new YZe(this)),
				(this.stars = new FZe(this, this.sun)),
				(this.sky = new vZe(this, this.sun)),
				(this.fog = new Uke(this)),
				(this.weather = new cQe(this)),
				(this.tileEntityRenderer = new JL(this.entityMeshes, e)),
				(this.blockDamageRenderer = new XZe(this.entityMeshes, e)),
				(this.axesHelper.position.z = -0.1),
				(this.axesHelper.visible = T.debug.value);
			let t = this.axesHelper.material;
			Array.isArray(t) || ((t.depthTest = !1), (t.depthWrite = !1)),
				(this.axesHelper.renderOrder = 999),
				jR.camera.add(this.axesHelper),
				(this.chunkMeshes.matrixAutoUpdate = !1),
				(this.chunkMeshes.matrixWorldAutoUpdate = !1),
				(this.scene.matrixAutoUpdate = !1),
				this.scene.add(this.entityMeshes),
				this.scene.add(this.debugHitboxRenderer.object),
				this.scene.add(this.chunkMeshes),
				this.scene.add(this.ambientMeshes),
				this.scene.add(this.leaderboardMeshes),
				T.zoomLevel.onChange(() => this.updateCameraZoom()),
				T.enableZoom.onChange(() => this.updateCameraZoom());
		}
		updateCameraZoom() {
			T.enableZoom.value
				? (this.camera.zoom = T.zoomLevel.value)
				: (this.camera.zoom = 1),
				this.camera.updateProjectionMatrix();
		}
		update() {
			let t = this.game.world.worldTime;
			Math.abs(t - e.tick.value) > 100 ? (e.tick = Vw(t)) : e.tick.set(t),
				this.clouds.update(),
				this.stars.update(),
				this.sun.update(),
				this.sky.update(),
				this.fog.update(),
				this.weather.update();
		}
		clear() {
			this.tileEntityRenderer.clear(),
				this.effectRenderer.clear(),
				this.entityMeshes.clear(),
				this.leaderboardMeshes.clear(),
				this.weather.clear();
		}
	},
	k0 = new I(0, 0, 0);
function lQe(e, t, n, r) {
	e.scene instanceof O0 && e.scene.weather.addBolt(t, n, r),
		xJ(13426175, 5, 0.35);
	let i = Math.sqrt(
			(Z.pos.x - t) ** 2 + (Z.pos.y - n) ** 2 + (Z.pos.z - r) ** 2,
		),
		a = Math.min(4e3, i * 6);
	setTimeout(() => {
		let e = Math.max(0.15, 1 - i / 400);
		kt.play(`ambient.weather.thunder`, e * 4, 0.8 + Math.random() * 0.2);
	}, a);
}
function uQe(e) {
	let t = e.getRainStrength(1);
	if (
		t <= 0 ||
		(Math.random() < t * 0.12 &&
			dQe(e) &&
			kt.play(`ambient.weather.rain`, 0.2 + 0.4 * t, 1),
		T.particles.value <= 0)
	)
		return;
	let n = Math.round(t * 8);
	for (let t = 0; t < n; t++) {
		let t = Math.floor(Z.pos.x) + Math.floor(Math.random() * 21) - 10,
			n = Math.floor(Z.pos.z) + Math.floor(Math.random() * 21) - 10,
			r = Math.floor(Z.pos.y);
		if ((k0.setInt(t, r, n), Rm(e.getChunk(k0).getBiomeAt(t, r, n)) !== `rain`))
			continue;
		let i = fQe(e, t, r, n);
		i != null &&
			e.spawnParticle(
				L.WATER_DROP,
				t + Math.random(),
				i + 0.1,
				n + Math.random(),
				0,
				0,
				0,
			);
	}
}
function dQe(e) {
	for (let t = 0; t < 4; t++) {
		let t = Math.floor(Z.pos.x) + Math.floor(Math.random() * 9) - 4,
			n = Math.floor(Z.pos.z) + Math.floor(Math.random() * 9) - 4,
			r = Math.floor(Z.pos.y) + 2;
		if (
			(k0.setInt(t, r, n),
			Rm(e.getChunk(k0).getBiomeAt(t, r, n)) === `rain` &&
				(k0.setInt(t, r, n), e.canSeeSky(k0)))
		)
			return !0;
	}
	return !1;
}
function fQe(e, t, n, r) {
	let i = n + 10;
	if ((k0.setInt(t, i, r), !e.canSeeSky(k0))) return null;
	for (let a = i; a >= n - 10; a--)
		if (
			(k0.setInt(t, a, r),
			e.getBlockState(k0).getBlock().getLightOpacity() != 0)
		)
			return a + 1;
	return null;
}
var A0 = new Map(),
	j0 = (e) => `${e.x},${e.y},${e.z}`;
function pQe(e, t) {
	A0.set(j0(e), t);
}
function mQe(e) {
	let t = j0(e),
		n = A0.get(t);
	return n !== void 0 && A0.delete(t), n;
}
var M0 = 64,
	N0 = 16,
	P0 = M0 / N0,
	hQe = `experience_orb`,
	F0 = 0.25,
	gQe = 4.1887903,
	_Qe = class extends FF {
		inner;
		orbMaterial;
		constructor(e) {
			super(e);
			let t = Y.entityMaterials[hQe];
			(this.orbMaterial = new kn({
				map: t?.map ?? null,
				transparent: !0,
				alphaTest: 0.1,
				depthWrite: !0,
				side: 2,
			})),
				(this.inner = new Dn(
					this.peSyZChyO(e.szaKSmCDbYvbmU()),
					this.orbMaterial,
				)),
				(this.inner.position.y = F0),
				this.add(this.inner);
		}
		peSyZChyO(e) {
			let t = e % P0,
				n = Math.floor(e / P0),
				r = (t * N0) / M0,
				i = (t * N0 + N0) / M0,
				a = 1 - (n * N0) / M0,
				o = 1 - (n * N0 + N0) / M0,
				s = new $n();
			return (
				s.setAttribute(
					`position`,
					new Sn([-0.25, -0.25, 0, F0, -0.25, 0, F0, F0, 0, -0.25, F0, 0], 3),
				),
				s.setAttribute(`uv`, new Sn([r, o, i, o, i, a, r, a], 2)),
				s.setAttribute(
					`normal`,
					new Sn([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3),
				),
				s.setIndex([0, 1, 2, 0, 2, 3]),
				s
			);
		}
		render() {
			super.render(), this.inner.lookAt(Z.EoeOPBgWbgLJgMjxrIGq());
			let e = (this.entity.xpColor + this.entity.getPartialTicks()) / 2;
			(this.orbMaterial.color.r = (Math.sin(e) + 1) * 0.5),
				(this.orbMaterial.color.g = 1),
				(this.orbMaterial.color.b = (Math.sin(e + gQe) + 1) * 0.1);
		}
		dispose() {
			super.dispose(), this.orbMaterial.dispose();
		}
	},
	vQe = class extends J {
		canvas = document.createElement(`canvas`);
		textMesh;
		lines = [];
		initTextMesh(e) {
			let t = new Un(this.canvas);
			(t.minFilter = Fn), (t.magFilter = Fn);
			let n = new On({ map: t, side: 0, transparent: !0, alphaTest: 0.5 }),
				r = new sr(5, 6 * 0.25);
			(this.textMesh = new Dn(r, n)),
				this.add(this.textMesh),
				this.textMesh.rotateY(Math.PI);
		}
		updateText(e) {
			(this.canvas.width = 512), (this.canvas.height = 166);
			let t = this.canvas.getContext(`2d`);
			t.clearRect(0, 0, this.canvas.width, this.canvas.height);
			for (let n = 0; n < 6; n++) {
				let r = e[n],
					i = n == 0 ? 28 : 24,
					a = n == 0 ? 10 : 2;
				KL(
					t,
					r || ``,
					this.canvas.width / 2,
					n * (i + 2 + a) + 5,
					`${i}px Miniblox-Regular`,
					`white`,
					`center`,
					`top`,
					1,
				);
			}
			this.textMesh
				? (this.textMesh.material.map.needsUpdate = !0)
				: this.initTextMesh(e.length);
		}
		dispose() {
			if (!this.textMesh) return;
			let e = this.textMesh.material;
			e.map?.dispose(), e.dispose(), this.textMesh.geometry.dispose();
		}
	},
	yQe = class extends pY {
		id = `sleep`;
		constructor() {
			super();
		}
		drawGuiContainerForegroundLayer(e, t) {}
		drawGuiContainerBackgroundLayer(e, t) {}
	},
	I0 = new Map(),
	L0 = (e, t) => `${e} ${t}`;
function bQe(e, t, n) {
	let r = L0(e, t),
		i = I0.get(r);
	i && (I0.delete(r), clearTimeout(i.timer), i.resolve(n));
}
var xQe = class {
	kind = `game`;
	supportsLogs = !0;
	supportsBuiltinMods = !0;
	supportsReload = !0;
	getData() {
		return $.info.scriptData;
	}
	getLogs() {
		return $.info.scriptLogs;
	}
	requestLogs() {
		X.sendPacket(new ZH({ action: { case: `getLogs`, value: {} } }));
	}
	save(e, t, n) {
		X.sendPacket(
			new ZH({
				action: {
					case: `save`,
					value: { name: e, source: t, ...(n ? { folder: n } : {}) },
				},
			}),
		);
	}
	moveScript(e, t) {
		X.sendPacket(
			new ZH({ action: { case: `move`, value: { name: e, folder: t } } }),
		);
	}
	createFolder(e) {
		X.sendPacket(
			new ZH({ action: { case: `createFolder`, value: { path: e } } }),
		);
	}
	renameFolder(e, t) {
		X.sendPacket(
			new ZH({
				action: { case: `renameFolder`, value: { path: e, newPath: t } },
			}),
		);
	}
	deleteFolder(e) {
		X.sendPacket(
			new ZH({ action: { case: `deleteFolder`, value: { path: e } } }),
		);
	}
	remove(e) {
		X.sendPacket(new ZH({ action: { case: `delete`, value: { name: e } } }));
	}
	rename(e, t) {
		X.sendPacket(
			new ZH({ action: { case: `rename`, value: { name: e, newName: t } } }),
		);
	}
	setEnabled(e) {
		X.sendPacket(
			new ZH({ action: { case: `setEnabled`, value: { enabled: e } } }),
		);
	}
	setScriptEnabled(e, t) {
		X.sendPacket(
			new ZH({
				action: { case: `setEnabled`, value: { enabled: t, name: e } },
			}),
		);
	}
	reload() {
		X.sendPacket(new ZH({ action: { case: `reload`, value: {} } }));
	}
	forkMod(e) {
		X.sendPacket(new ZH({ action: { case: `forkMod`, value: { id: e } } }));
	}
	clearLogs() {
		X.sendPacket(new ZH({ action: { case: `clearLogs`, value: {} } }));
	}
	getVersionSource(e, t) {
		let n = L0(e, t),
			r = I0.get(n);
		return (
			r && (clearTimeout(r.timer), r.resolve(null)),
			new Promise((r) => {
				let i = setTimeout(() => {
					I0.delete(n), r(null);
				}, 1e4);
				I0.set(n, { resolve: r, timer: i }),
					X.sendPacket(
						new ZH({
							action: {
								case: `getVersion`,
								value: { name: e, versionId: BigInt(t) },
							},
						}),
					);
			})
		);
	}
};
function R0(e) {
	return e
		? {
				enabled: e.enabled,
				disabledReason: e.disabledReason ?? null,
				readOnly: e.readOnly,
				maxTotalSourceBytes: e.maxTotalSourceBytes,
				maxScripts: e.maxScripts,
				scripts: e.scripts.map((e) => ({
					name: e.name,
					source: e.source,
					updatedBy: e.updatedBy ?? null,
					loadError: e.loadError ?? null,
					enabled: e.enabled !== !1,
					disabledReason: e.disabledReason ?? null,
					versions: e.versions ?? [],
					folder: e.folder || null,
				})),
				folders: e.folders ?? [],
				availableMods: [],
			}
		: null;
}
var SQe = class {
		planetId;
		host;
		kind = `session`;
		supportsLogs = !1;
		supportsBuiltinMods = !1;
		supportsReload = !1;
		constructor(e, t) {
			(this.planetId = e), (this.host = t);
		}
		officialMods = [];
		withOfficial(e) {
			return e && { ...e, availableMods: this.officialMods };
		}
		getData() {
			return this.host.getData();
		}
		getLogs() {
			return [];
		}
		requestLogs() {}
		reload() {}
		forkMod() {}
		clearLogs() {}
		async list() {
			try {
				let [e, t] = await Promise.all([
					We.userRequest(`/planets/scripts/list`, { planetId: this.planetId }),
					We.userRequest(`/mods/list`, {
						sort: `popular`,
						builtinOnly: !0,
					}).catch(() => null),
				]);
				(this.officialMods = (t?.mods ?? [])
					.filter((e) => e.builtin)
					.map((e) => ({
						id: e.slug,
						name: e.name,
						description: e.description,
						itemCount: 0,
						installed: !1,
					}))),
					this.apply(e);
			} catch (e) {
				this.host.onError?.(`Couldn't load scripts: ${e}`);
			}
		}
		save(e, t, n) {
			this.mutate(
				We.userRequest(`/planets/scripts/save`, {
					planetId: this.planetId,
					name: e,
					source: t,
					...(n ? { folder: n } : {}),
				}),
				`Saved ${e}`,
			);
		}
		moveScript(e, t) {
			this.mutate(
				We.userRequest(`/planets/scripts/folder`, {
					planetId: this.planetId,
					op: `move`,
					name: e,
					path: t,
				}),
			);
		}
		createFolder(e) {
			this.mutate(
				We.userRequest(`/planets/scripts/folder`, {
					planetId: this.planetId,
					op: `create`,
					path: e,
				}),
			);
		}
		renameFolder(e, t) {
			this.mutate(
				We.userRequest(`/planets/scripts/folder`, {
					planetId: this.planetId,
					op: `rename`,
					path: e,
					newPath: t,
				}),
			);
		}
		deleteFolder(e) {
			this.mutate(
				We.userRequest(`/planets/scripts/folder`, {
					planetId: this.planetId,
					op: `delete`,
					path: e,
				}),
			);
		}
		remove(e) {
			this.mutate(
				We.userRequest(`/planets/scripts/delete`, {
					planetId: this.planetId,
					name: e,
				}),
			);
		}
		rename(e, t) {
			this.mutate(
				We.userRequest(`/planets/scripts/rename`, {
					planetId: this.planetId,
					name: e,
					newName: t,
				}),
				`Renamed to ${t}`,
			);
		}
		setEnabled(e) {
			this.mutate(
				We.userRequest(`/planets/scripts/set_enabled`, {
					planetId: this.planetId,
					enabled: e,
				}),
			);
		}
		setScriptEnabled(e, t) {
			this.mutate(
				We.userRequest(`/planets/scripts/set_enabled`, {
					planetId: this.planetId,
					enabled: t,
					name: e,
				}),
			);
		}
		async getVersionSource(e, t) {
			try {
				let n = await We.userRequest(`/planets/scripts/get_version`, {
					planetId: this.planetId,
					name: e,
					versionId: t,
				});
				return !n.success || n.source == null
					? (n.message && this.host.onError?.(n.message), null)
					: n.source;
			} catch (e) {
				return (
					this.host.onError?.(`Couldn't load the script version: ${e}`), null
				);
			}
		}
		async mutate(e, t) {
			try {
				let n = await e;
				n.data !== void 0 && this.host.setData(this.withOfficial(R0(n.data))),
					n.success
						? t && this.host.onSuccess?.(t)
						: n.message && this.host.onError?.(n.message);
			} catch (e) {
				this.host.onError?.(`Script action failed: ${e}`);
			}
		}
		apply(e) {
			e.data !== void 0 && this.host.setData(this.withOfficial(R0(e.data))),
				!e.success && e.message && this.host.onError?.(e.message);
		}
	},
	z0 = null,
	B0 = -1;
function CQe() {
	let e = 0;
	for (let t of G.blockStateIterator()) t.id > e && (e = t.id);
	let t = e + 1,
		n = new Uint8Array(t),
		r = new Uint8Array(t),
		i = new Uint8Array(t);
	for (let e of G.blockStateIterator()) {
		let t = e.block;
		(n[e.id] = t.getLightOpacity() !== 0 && t.material.blocksLight() ? 1 : 0),
			(r[e.id] = t.material === R.water ? 3 : 0),
			(i[e.id] = mke(e));
	}
	return { blocks: n, opacity: r, emission: i };
}
function wQe() {
	let e = t1();
	return (z0 === null || e !== B0) && ((z0 = CQe()), (B0 = e)), z0;
}
var V0 = [1, -1, 0, 0, 0, 0],
	H0 = [0, 0, 1, -1, 0, 0],
	U0 = [0, 0, 0, 0, 1, -1],
	TQe = 2,
	W0 = 3,
	EQe = class e {
		static makeBuckets() {
			let e = [];
			for (let t = 0; t <= 15; t++) e.push([]);
			return e;
		}
		constructor(t) {
			(this.world = t),
				(this.bp = new I(0, 0, 0)),
				(this.addX = e.makeBuckets()),
				(this.addY = e.makeBuckets()),
				(this.addZ = e.makeBuckets()),
				(this.remX = []),
				(this.remY = []),
				(this.remZ = []),
				(this.remL = []),
				(this.reAddX = []),
				(this.reAddY = []),
				(this.reAddZ = []),
				(this.pendingX = []),
				(this.pendingY = []),
				(this.pendingZ = []),
				(this.pendingSky = []),
				(this.tablesRef = null),
				(this.airId = G.air.defaultState.id),
				(this.memoValid = !1),
				(this.mcx = 0),
				(this.mcz = 0),
				(this.mChunk = null),
				(this.mLs = null),
				(this.initChunk = null);
		}
		ensureTables() {
			let e = wQe();
			e !== this.tablesRef &&
				((this.tablesRef = e),
				(this.blocksT = e.blocks),
				(this.opacityT = e.opacity),
				(this.emissionT = e.emission));
		}
		resetMemo() {
			(this.memoValid = !1), (this.mChunk = null), (this.mLs = null);
		}
		touch(e, t) {
			let n = e >> 4,
				r = t >> 4;
			if (this.memoValid && n === this.mcx && r === this.mcz) return;
			if (
				((this.memoValid = !0),
				(this.mcx = n),
				(this.mcz = r),
				!this.world.chunkProvider.isLoaded(n, r))
			) {
				(this.mChunk = null), (this.mLs = null);
				return;
			}
			let i = this.world.getChunkByID(n, r);
			if (!i.lightInitialized && i !== this.initChunk) {
				(this.mChunk = null), (this.mLs = null);
				return;
			}
			(this.mChunk = i), (this.mLs = i.lightStorage);
		}
		skyRaw(e, t, n) {
			return t >= 256
				? 15
				: t < 0
					? 0
					: (this.touch(e, n), this.mLs ? this.mLs.getSky(e, t, n) : 0);
		}
		blockRaw(e, t, n) {
			return t < 0 || t >= 256
				? 0
				: (this.touch(e, n), this.mLs ? this.mLs.getBlock(e, t, n) : 0);
		}
		writeSky(e, t, n, r) {
			if (t < 0 || t >= 256) return;
			this.touch(e, n);
			let i = this.mChunk;
			i !== null &&
				(this.mLs ??= i.getOrCreateLightStorage()).setSky(e, t, n, r);
		}
		writeBlock(e, t, n, r) {
			if (t < 0 || t >= 256) return;
			this.touch(e, n);
			let i = this.mChunk;
			i !== null &&
				(this.mLs ??= i.getOrCreateLightStorage()).setBlock(e, t, n, r);
		}
		stateIdAt(e, t, n) {
			if (t < 0 || t >= 256) return this.airId;
			this.touch(e, n);
			let r = this.mChunk;
			return r === null
				? this.airId
				: (this.bp.setInt(e, t, n), r.getStateId(this.bp));
		}
		initChunkLight(e, t) {
			this.ensureTables(), this.resetMemo();
			let n = e * 16,
				r = t * 16,
				i = this.world.getChunkByID(e, t);
			this.initChunk = i;
			let a = this.blocksT,
				o = this.opacityT,
				s = Math.min(256, i.getTopFilledSegment() + 16);
			this.resetQueues();
			let c = i.getOrCreateLightStorage();
			for (let e = 0; e < 16; e++)
				for (let t = 0; t < 16; t++) {
					for (let n = 255; n >= s; n--) c.setSky(e, n, t, 15);
					let n = 15,
						r = !1;
					for (let l = s - 1; l >= 0; l--) {
						if (!r) {
							this.bp.setInt(e, l, t);
							let s = i.getStateId(this.bp);
							if (a[s] | 0) (n = 0), (r = !0);
							else {
								let e = o[s] | 0;
								e > 0 && ((n = n > e ? n - e : 0), n === 0 && (r = !0));
							}
						}
						c.setSky(e, l, t, n);
					}
				}
			this.seedSkyFlood(i, c, n, r, s),
				this.propagateSky(),
				this.resetAddQueue(),
				this.seedBlockFlood(i, n, r, s),
				this.propagateBlock(),
				(i.lightInitialized = !0),
				c.compact(),
				(this.initChunk = null),
				this.resetMemo();
		}
		seedSkyFlood(e, t, n, r, i) {
			for (let e = 0; e < i; e++)
				for (let i = 0; i < 16; i++)
					for (let a = 0; a < 16; a++) {
						let o = t.getSky(a, e, i);
						if (o <= 0) continue;
						if (a === 0 || a === 15 || i === 0 || i === 15) {
							this.pushAdd(n + a, e, r + i, o);
							continue;
						}
						let s = !1;
						for (let n = 0; n < 6 && !s; n++) {
							let r = e + H0[n];
							r < 0 ||
								r >= 256 ||
								(t.getSky(a + V0[n], r, i + U0[n]) <
									(n === W0 && o === 15 ? 15 : o - 1) &&
									(s = !0));
						}
						s && this.pushAdd(n + a, e, r + i, o);
					}
			for (let e = 0; e < i; e++)
				for (let t = -1; t <= 16; t++) {
					let i = t === -1 || t === 16;
					for (let a = -1; a <= 16; a++) {
						if (!(i || a === -1 || a === 16) || (i && (a === -1 || a === 16)))
							continue;
						let o = n + a,
							s = r + t,
							c = this.skyRaw(o, e, s);
						c > 0 && this.pushAdd(o, e, s, c);
					}
				}
		}
		seedBlockFlood(e, t, n, r) {
			let i = this.emissionT;
			for (let r = 0; r < e.cells.length; r++) {
				let a = e.cells[r];
				if (a.isEmpty() || !this.cellMayEmit(a)) continue;
				let o = r * 16;
				for (let e = 0; e < 16; e++) {
					let r = o + e;
					for (let e = 0; e < 16; e++)
						for (let o = 0; o < 16; o++) {
							let s = t + o,
								c = n + e;
							this.bp.setInt(s, r, c);
							let l = i[a.getStateId(this.bp)] | 0;
							l > 0 && (this.writeBlock(s, r, c, l), this.pushAdd(s, r, c, l));
						}
				}
			}
			for (let e = 0; e < r; e++)
				for (let r = -1; r <= 16; r++) {
					let i = r === -1 || r === 16;
					for (let a = -1; a <= 16; a++) {
						if (!(i || a === -1 || a === 16)) continue;
						let o = t + a,
							s = n + r,
							c = this.blockRaw(o, e, s);
						c > 0 && this.pushAdd(o, e, s, c);
					}
				}
		}
		cellMayEmit(e) {
			let t = e.palette;
			if (t == null) return !0;
			let n = this.emissionT;
			for (let e of t) if ((n[e] | 0) > 0) return !0;
			return !1;
		}
		onBlockChanged(e, t, n, r, i) {
			this.queueBlockChange(e, t, n, r, i) && this.flushPendingLight();
		}
		queueBlockChange(e, t, n, r, i) {
			if (
				t < 0 ||
				t >= 256 ||
				!this.world.chunkProvider.isLoaded(e >> 4, n >> 4)
			)
				return !1;
			this.ensureTables();
			let a = r.defaultState.id,
				o = i.defaultState.id,
				s = (this.blocksT[a] | 0) != (this.blocksT[o] | 0),
				c = (this.opacityT[a] | 0) != (this.opacityT[o] | 0),
				l = (this.emissionT[a] | 0) != (this.emissionT[o] | 0);
			return !s && !c && !l
				? !1
				: (this.pendingX.push(Math.floor(e)),
					this.pendingY.push(Math.floor(t)),
					this.pendingZ.push(Math.floor(n)),
					this.pendingSky.push(s || c),
					!0);
		}
		hasPendingLight() {
			return this.pendingX.length > 0;
		}
		flushPendingLight() {
			let e = this.pendingX.length;
			e !== 0 &&
				(this.ensureTables(),
				this.resetMemo(),
				this.flushSkyChannel(e),
				this.flushBlockChannel(e),
				(this.pendingX.length = 0),
				(this.pendingY.length = 0),
				(this.pendingZ.length = 0),
				(this.pendingSky.length = 0));
		}
		flushSkyChannel(e) {
			this.resetQueues();
			let t = !1;
			for (let n = 0; n < e; n++)
				this.pendingSky[n] &&
					((t = !0),
					this.removeSky(this.pendingX[n], this.pendingY[n], this.pendingZ[n]));
			if (t) {
				for (let t = 0; t < e; t++) {
					if (!this.pendingSky[t]) continue;
					let e = this.pendingX[t],
						n = this.pendingY[t],
						r = this.pendingZ[t],
						i =
							this.blocksT[this.stateIdAt(e, n, r)] | 0
								? 0
								: this.skyFromNeighbours(e, n, r);
					this.writeSky(e, n, r, i), i > 0 && this.pushAdd(e, n, r, i);
				}
				this.seedReAdds(!0), this.propagateSky();
			}
		}
		flushBlockChannel(e) {
			this.resetQueues();
			for (let t = 0; t < e; t++)
				this.removeBlock(this.pendingX[t], this.pendingY[t], this.pendingZ[t]);
			for (let t = 0; t < e; t++) {
				let e = this.pendingX[t],
					n = this.pendingY[t],
					r = this.pendingZ[t],
					i = this.stateIdAt(e, n, r),
					a = (this.blocksT[i] | 0) != 0,
					o = this.emissionT[i] | 0,
					s = a ? o : Math.max(o, this.blockFromNeighbours(e, n, r));
				this.writeBlock(e, n, r, s), s > 0 && this.pushAdd(e, n, r, s);
			}
			this.seedReAdds(!1), this.propagateBlock();
		}
		seedReAdds(e) {
			let t = this.reAddX,
				n = this.reAddY,
				r = this.reAddZ;
			for (let i = 0; i < t.length; i++) {
				let a = e
					? this.skyRaw(t[i], n[i], r[i])
					: this.blockRaw(t[i], n[i], r[i]);
				a > 0 && this.pushAdd(t[i], n[i], r[i], a);
			}
			(t.length = 0), (n.length = 0), (r.length = 0);
		}
		skyFromNeighbours(e, t, n) {
			let r = this.opacityT[this.stateIdAt(e, t, n)] | 0,
				i = r < 1 ? 1 : r,
				a = 0;
			for (let o = 0; o < 6; o++) {
				let s = this.skyRaw(e + V0[o], t + H0[o], n + U0[o]),
					c = o === TQe && s === 15 && r === 0 ? 15 : s - i;
				c > a && (a = c);
			}
			return a < 0 ? 0 : a;
		}
		blockFromNeighbours(e, t, n) {
			let r = this.opacityT[this.stateIdAt(e, t, n)] | 0,
				i = r < 1 ? 1 : r,
				a = 0;
			for (let r = 0; r < 6; r++) {
				let o = this.blockRaw(e + V0[r], t + H0[r], n + U0[r]) - i;
				o > a && (a = o);
			}
			return a;
		}
		propagateSky() {
			let e = this.blocksT,
				t = this.opacityT;
			for (let n = 15; n >= 2; n--) {
				let r = this.addX[n],
					i = this.addY[n],
					a = this.addZ[n];
				for (; r.length > 0; ) {
					let o = r.pop(),
						s = i.pop(),
						c = a.pop();
					for (let r = 0; r < 6; r++) {
						let i = o + V0[r],
							a = s + H0[r],
							l = c + U0[r];
						if (a < 0 || a >= 256) continue;
						this.touch(i, l);
						let u = this.mChunk;
						if (u === null) continue;
						this.bp.setInt(i, a, l);
						let d = u.getStateId(this.bp);
						if (e[d] | 0) continue;
						let f = t[d] | 0,
							p = r === W0 && n === 15 && f === 0 ? 15 : n - (f < 1 ? 1 : f),
							m = this.mLs;
						p > (m ? m.getSky(i, a, l) : 0) &&
							((m ?? (this.mLs = u.getOrCreateLightStorage())).setSky(
								i,
								a,
								l,
								p,
							),
							this.pushAdd(i, a, l, p));
					}
				}
			}
		}
		propagateBlock() {
			let e = this.blocksT,
				t = this.opacityT;
			for (let n = 15; n >= 2; n--) {
				let r = this.addX[n],
					i = this.addY[n],
					a = this.addZ[n];
				for (; r.length > 0; ) {
					let o = r.pop(),
						s = i.pop(),
						c = a.pop();
					for (let r = 0; r < 6; r++) {
						let i = o + V0[r],
							a = s + H0[r],
							l = c + U0[r];
						if (a < 0 || a >= 256) continue;
						this.touch(i, l);
						let u = this.mChunk;
						if (u === null) continue;
						this.bp.setInt(i, a, l);
						let d = u.getStateId(this.bp);
						if (e[d] | 0) continue;
						let f = t[d] | 0,
							p = n - (f < 1 ? 1 : f),
							m = this.mLs;
						p > (m ? m.getBlock(i, a, l) : 0) &&
							((m ?? (this.mLs = u.getOrCreateLightStorage())).setBlock(
								i,
								a,
								l,
								p,
							),
							this.pushAdd(i, a, l, p));
					}
				}
			}
		}
		removeSky(e, t, n) {
			let r = this.skyRaw(e, t, n);
			if (r !== 0)
				for (
					this.writeSky(e, t, n, 0), this.pushRem(e, t, n, r);
					this.remX.length > 0;
				) {
					let e = this.remX.pop(),
						t = this.remY.pop(),
						n = this.remZ.pop(),
						r = this.remL.pop();
					for (let i = 0; i < 6; i++) {
						let a = e + V0[i],
							o = t + H0[i],
							s = n + U0[i];
						if (o < 0 || o >= 256) continue;
						let c = this.skyRaw(a, o, s);
						c !== 0 &&
							(c < r || (i === W0 && r === 15 && c === 15)
								? (this.writeSky(a, o, s, 0), this.pushRem(a, o, s, c))
								: (this.reAddX.push(a),
									this.reAddY.push(o),
									this.reAddZ.push(s)));
					}
				}
		}
		removeBlock(e, t, n) {
			let r = this.blockRaw(e, t, n);
			if (r !== 0)
				for (
					this.writeBlock(e, t, n, 0), this.pushRem(e, t, n, r);
					this.remX.length > 0;
				) {
					let e = this.remX.pop(),
						t = this.remY.pop(),
						n = this.remZ.pop(),
						r = this.remL.pop();
					for (let i = 0; i < 6; i++) {
						let a = e + V0[i],
							o = t + H0[i],
							s = n + U0[i];
						if (o < 0 || o >= 256) continue;
						let c = this.blockRaw(a, o, s);
						c !== 0 &&
							(c < r
								? (this.writeBlock(a, o, s, 0), this.pushRem(a, o, s, c))
								: (this.reAddX.push(a),
									this.reAddY.push(o),
									this.reAddZ.push(s)));
					}
				}
		}
		pushAdd(e, t, n, r) {
			r <= 1 ||
				(this.addX[r].push(e), this.addY[r].push(t), this.addZ[r].push(n));
		}
		pushRem(e, t, n, r) {
			this.remX.push(e),
				this.remY.push(t),
				this.remZ.push(n),
				this.remL.push(r);
		}
		resetAddQueue() {
			for (let e = 0; e <= 15; e++)
				(this.addX[e].length = 0),
					(this.addY[e].length = 0),
					(this.addZ[e].length = 0);
		}
		resetQueues() {
			this.resetAddQueue(),
				(this.remX.length = 0),
				(this.remY.length = 0),
				(this.remZ.length = 0),
				(this.remL.length = 0),
				(this.reAddX.length = 0),
				(this.reAddY.length = 0),
				(this.reAddZ.length = 0);
		}
	},
	DQe = e(
		i((e, t) => {
			t.exports = function (e) {
				return ArrayBuffer.isView(e)
					? Buffer.from(e.buffer, e.byteOffset, e.byteLength)
					: Buffer.from(e);
			};
		})(),
	),
	OQe = class e {
		static {
			this.seenMissingTileEntities = new Set();
		}
		static {
			this.idToTileEntity = {
				trapped_chest: Wb,
				chest: Wb,
				furnace: yx,
				ender_chest: mx,
				sign: t_,
				bed: gf,
				brewing_stand: Bb,
				enchanting_table: px,
				dispenser: ax,
				dropper: cx,
				hopper: dx,
				command_block: qb,
				comparator: Ix,
				player_head: Yg,
				barrel: bb,
				backpack: db,
				shulker_box: Db,
				mob_spawner: By,
				mobspawner: By,
				spawner: By,
			};
		}
		static fromNBT(t, n) {
			try {
				if (t?.id == null)
					return (
						this.seenMissingTileEntities.has(`<missing id>`) ||
							(S.warn(`Skipping tile entity with missing id: ${e.describe(t)}`),
							this.seenMissingTileEntities.add(`<missing id>`)),
						null
					);
				let r = t.id.replace(`${rn}:`, ``).toLowerCase(),
					i = e.idToTileEntity[r];
				if (!i)
					return (
						this.seenMissingTileEntities.has(r) ||
							(S.info(`TileEntity with id ${r} not found in registry`),
							this.seenMissingTileEntities.add(r)),
						null
					);
				let a = new i();
				return a.readFromNBT(t), n != null && a.setPos(n), a;
			} catch (n) {
				return S.error(`Failed to load tile entity ${e.describe(t)}`, n), null;
			}
		}
		static describe(e) {
			try {
				return JSON.stringify(e);
			} catch {
				return String(e);
			}
		}
	},
	G0 = class e {
		constructor(e, t, n) {
			if (t <= 0) throw Error(`bits per value must at least 1`);
			if (t > 32) throw Error(`${t} bits per value exceeds 32`);
			(this.capacity = e),
				(this.bitsPerValue = t),
				(this.valuesPerLong = Math.floor(64 / t)),
				(this.valueMask = (1 << t) - 1),
				(this.wordAligned = t <= 16 && 32 % t == 0);
			let r = new ArrayBuffer(Math.ceil(e / this.valuesPerLong) * 8);
			if (((this.data = new Uint32Array(r)), n)) {
				if (n.byteLength !== r.byteLength)
					throw Error(`initial data length does not match buffer length`);
				new Uint8Array(r).set(n);
			}
		}
		clone() {
			return new e(this.capacity, this.bitsPerValue, this.getDataArray());
		}
		getBitsPerValue() {
			return this.bitsPerValue;
		}
		getDataArray() {
			return new Uint8Array(
				this.data.buffer,
				this.data.byteOffset,
				this.data.byteLength,
			);
		}
		writeUint32(e, t) {
			this.data[e] = t >>> 0;
		}
		getUint32(e) {
			return this.data[e];
		}
		get(e) {
			if (this.wordAligned) {
				let t = e * this.bitsPerValue;
				return (this.data[t >>> 5] >>> (t & 31)) & this.valueMask;
			}
			let t = Math.floor(e / this.valuesPerLong),
				n = (e - t * this.valuesPerLong) * this.bitsPerValue,
				r = this.data[t * 2],
				i = n;
			if (i >= 32) {
				let e = i - 32;
				return (this.data[t * 2 + 1] >>> e) & this.valueMask;
			}
			let a = r >>> i;
			if (i + this.bitsPerValue > 32) {
				let e = this.data[t * 2 + 1];
				a |= e << (32 - i);
			}
			return a & this.valueMask;
		}
		set(e, t) {
			let n = Math.floor(e / this.valuesPerLong),
				r = (e % this.valuesPerLong) * this.bitsPerValue;
			if (r >= 32) {
				let e = r - 32;
				this.data[n * 2 + 1] =
					(this.data[n * 2 + 1] & ~(this.valueMask << e)) |
					((t & this.valueMask) << e);
				return;
			}
			this.data[n * 2] =
				(this.data[n * 2] & ~(this.valueMask << r)) |
				((t & this.valueMask) << r);
			let i = r + this.bitsPerValue;
			i > 32 &&
				(this.data[n * 2 + 1] =
					(this.data[n * 2 + 1] & ~((1 << (i - 32)) - 1)) | (t >>> (32 - r)));
		}
		resizeTo(t) {
			let n = new e(this.capacity, t);
			for (let e = 0; e < this.capacity; ++e) {
				let r = this.get(e);
				if (wt(r) > t)
					throw Error(
						`existing value in BitArray can't fit in new bits per value`,
					);
				n.set(e, r);
			}
			return n;
		}
		uInt32Length() {
			return this.data.length;
		}
	},
	K0 = 8,
	q0 = class e {
		constructor(e) {
			(this.blockRefCount = 0),
				(this.tickRefCount = 0),
				(this.palette = [0]),
				(this.unresolvedPalette = null),
				(this.bitArray = null),
				(this.paletteStates = null),
				(this.paletteStatesOf = null),
				(this.paletteStatesEpoch = -1),
				(this.yBase = e);
		}
		getBlockIndex(e) {
			return ((e.y & 15) << 8) | ((e.z & 15) << 4) | (e.x & 15);
		}
		clone() {
			let t = new e(this.yBase);
			return (
				(t.blockRefCount = this.blockRefCount),
				(t.tickRefCount = this.tickRefCount),
				(t.palette = this.palette ? this.palette.slice() : null),
				(t.bitArray = this.bitArray ? this.bitArray.clone() : null),
				(t.unresolvedPalette = this.unresolvedPalette
					? this.unresolvedPalette.map((e) =>
							e
								? {
										Name: e.Name,
										Properties: e.Properties ? { ...e.Properties } : void 0,
										prevId: e.prevId,
									}
								: null,
						)
					: null),
				t
			);
		}
		hasUnresolved() {
			return this.unresolvedPalette != null;
		}
		get(e) {
			let t = this.bitArray;
			if (t === null) return G.air.defaultState;
			let n = t.get(((e.y & 15) << 8) | ((e.z & 15) << 4) | (e.x & 15)),
				r = this.palette;
			if (r === null || r.length === 0) return G.fromBlockStateId(n);
			let i = this.paletteStates;
			return (
				(i === null ||
					this.paletteStatesOf !== r ||
					i.length !== r.length ||
					this.paletteStatesEpoch !== G.stateEpoch) &&
					(i = this.buildPaletteStates(r)),
				i[n] ?? G.air.defaultState
			);
		}
		buildPaletteStates(e) {
			let t = Array(e.length);
			for (let n = 0; n < e.length; n++) t[n] = G.fromBlockStateId(e[n]);
			return (
				(this.paletteStates = t),
				(this.paletteStatesOf = e),
				(this.paletteStatesEpoch = G.stateEpoch),
				t
			);
		}
		invalidatePaletteStates() {
			this.paletteStates = null;
		}
		indicesMatching(e) {
			let t = this.bitArray;
			if (t === null) return null;
			let n = this.palette,
				r = n != null && n.length > 0;
			if (r && !n.some(e)) return null;
			let i = null;
			for (let a = 0; a < Lt; a++) {
				let o = t.get(a);
				e(r ? n[o] : o) && (i ??= []).push(a);
			}
			return i;
		}
		getStateId(e) {
			let t = this.bitArray;
			if (t === null) return G.air.defaultState.id;
			let n = t.get(this.getBlockIndex(e));
			return (
				this.palette && this.palette.length > 0 && (n = this.palette[n]), n
			);
		}
		set(e, t) {
			if (this.bitArray === null) {
				if (t.block === G.air) return;
				(this.bitArray = new G0(Lt, 4)), (this.palette = [0]);
			}
			let n = t.block,
				r = this.get(e).block;
			if (
				(r.needsRandomTick && --this.tickRefCount,
				n.needsRandomTick && ++this.tickRefCount,
				this.tickRefCount < 0 && (this.tickRefCount = 0),
				r.isAir() || --this.blockRefCount,
				n.isAir() || ++this.blockRefCount,
				this.blockRefCount <= 0 &&
					((this.blockRefCount = 0), this.unresolvedPalette == null))
			) {
				(this.palette = [0]), (this.bitArray = null);
				return;
			}
			let i = t.id,
				a;
			if (this.palette != null) {
				let e = this.palette.indexOf(i);
				if (e >= 0) a = e;
				else {
					this.palette.push(i), (a = this.palette.length - 1);
					let e = wt(a);
					if (e > this.bitArray.getBitsPerValue())
						if (e <= K0 || this.unresolvedPalette != null)
							this.bitArray = this.bitArray.resizeTo(e);
						else {
							let e = new G0(Lt, 16);
							for (let t = 0; t < Lt; t++) {
								let n = this.palette[this.bitArray.get(t)];
								e.set(t, n);
							}
							(this.palette = null), (a = i), (this.bitArray = e);
						}
				}
			} else a = i;
			let o = this.getBlockIndex(e);
			this.bitArray.set(o, a);
		}
		paletteizeGlobalPalette() {
			if (this.palette != null || this.bitArray == null) return;
			let e = [],
				t = new Map(),
				n = Array(Lt);
			for (let r = 0; r < Lt; r++) {
				let i = this.bitArray.get(r);
				(n[r] = i), t.has(i) || (t.set(i, e.length), e.push(i));
			}
			let r = new G0(Lt, Math.max(4, wt(e.length - 1)));
			for (let e = 0; e < Lt; e++) r.set(e, t.get(n[e]));
			(this.palette = e), (this.bitArray = r);
		}
		normalizeOverflowPalette() {
			if (
				this.palette == null ||
				this.bitArray == null ||
				this.unresolvedPalette != null ||
				wt(this.palette.length - 1) <= K0
			)
				return;
			let e = new G0(Lt, 16);
			for (let t = 0; t < Lt; t++) e.set(t, this.palette[this.bitArray.get(t)]);
			(this.palette = null), (this.bitArray = e);
		}
		isEmpty() {
			return this.blockRefCount <= 0;
		}
		getNeedsRandomTick() {
			return this.tickRefCount > 0;
		}
		getYLocation() {
			return this.yBase;
		}
		setBitArray(e) {
			this.bitArray = e;
		}
		getBitArray() {
			return this.bitArray;
		}
		recomputeRefCounts() {
			(this.blockRefCount = 0), (this.tickRefCount = 0);
			let e = new I(0, 0, 0);
			for (let t = 0; t < 16; ++t)
				for (let n = 0; n < 16; ++n)
					for (let r = 0; r < 16; ++r) {
						e.set(t, n, r);
						let i = this.get(e).block;
						i.isAir() ||
							(i.needsRandomTick && ++this.tickRefCount, ++this.blockRefCount);
					}
		}
		toProto() {
			if (this.isEmpty()) return null;
			if (
				this.palette != null &&
				this.bitArray != null &&
				this.bitArray.getBitsPerValue() > K0
			) {
				let e = new G0(Lt, 16);
				for (let t = 0; t < Lt; t++) {
					let n = this.palette[this.bitArray.get(t)];
					e.set(t, n === G.UNRESOLVED_BLOCK_STATE_ID ? 0 : n);
				}
				return new pf({
					bitsPerEntry: 16,
					bitArray: e.getDataArray(),
					palette: [],
					blockRefCount: Math.max(0, this.blockRefCount),
					y: this.yBase,
				});
			}
			let e = this.palette ?? [];
			return (
				this.unresolvedPalette != null &&
					(e = e.map((e) => (e === G.UNRESOLVED_BLOCK_STATE_ID ? 0 : e))),
				new pf({
					bitsPerEntry: this.bitArray?.getBitsPerValue(),
					bitArray: this.bitArray?.getDataArray(),
					palette: e,
					blockRefCount: Math.max(0, this.blockRefCount),
					y: this.yBase,
				})
			);
		}
		static fromProto(t) {
			let n = new e(t.y);
			return t.bitsPerEntry == null ||
				t.bitsPerEntry === 0 ||
				t.bitArray === void 0
				? n
				: ((n.palette = t.palette.length > 0 ? t.palette : null),
					(n.bitArray = new G0(Lt, t.bitsPerEntry, t.bitArray)),
					(n.blockRefCount = t.blockRefCount),
					n);
		}
	},
	J0 = 2,
	Y0 = 4;
function X0(e) {
	return e.type == `item` || e.constructor.name == `item`;
}
var Z0 = class e {
		static {
			this.nextRestStamp = 1;
		}
		static {
			this.nextTileStamp = 1;
		}
		static {
			this.createLightStorage = () => new Nce();
		}
		getOrCreateLightStorage() {
			return (this.lightStorage ??= e.createLightStorage()), this.lightStorage;
		}
		constructor(t, n, r) {
			(this.world = t),
				(this.isChunkLoaded = !1),
				(this.isDummyChunk = !1),
				(this.cells = Array(16)),
				(this.chunkTileEntityMap = new Em()),
				(this.isModified = !1),
				(this.modCount = 0),
				(this.restStamp = e.nextRestStamp++),
				(this.tileStamp = e.nextTileStamp++),
				(this.itemCounts = new Int32Array(16)),
				(this.hasEntities = !1),
				(this.lastSaveTime = Date.now()),
				(this.culled = !1),
				(this.culledCells = []),
				(this.lightStorage = null),
				(this.lightInitialized = !1),
				(this.xPosition = n),
				(this.zPosition = r);
			for (let e = 0; e < 16; e++) this.cells[e] = new q0(e * 16);
			this.entityLists = Array(16);
			for (let e = 0; e < this.entityLists.length; ++e)
				this.entityLists[e] = [];
		}
		getHeight(e) {
			return this.getHeightValue(e.x & 15, e.z & 15);
		}
		getHeightValue(e, t) {
			return this.heightMap[(t << 4) | e];
		}
		getTopFilledSegment() {
			for (let e = this.cells.length - 1; e >= 0; --e)
				if (!this.cells[e].isEmpty()) return this.cells[e].getYLocation();
			return 0;
		}
		generateHeightMap() {
			this.heightMap ||= Array(256).fill(0);
			let e = this.getTopFilledSegment();
			this.heightMapMinimum = Number.MAX_VALUE;
			for (let t = 0; t < 16; ++t)
				for (let n = 0; n < 16; ++n)
					for (let r = e + 16; r > 0; --r)
						if (this.getBlock(t, r - 1, n).getLightOpacity() != 0) {
							(this.heightMap[(n << 4) | t] = r),
								r < this.heightMapMinimum && (this.heightMapMinimum = r);
							break;
						}
			this.isModified = !0;
		}
		getBlock(e, t, n) {
			try {
				return this.getBlockState(new I(e, t, n)).block;
			} catch {
				throw `Getting block`;
			}
		}
		getBlockState(e) {
			let t = e.y >> 4,
				n = this.cells;
			if (t < 0 || t >= n.length) return G.air.defaultState;
			let r = n[t];
			return r ? r.get(e) : G.air.defaultState;
		}
		getStateId(e) {
			let t = e.y >> 4,
				n = this.cells;
			if (t < 0 || t >= n.length) return G.air.defaultState.id;
			let r = n[t];
			return r ? r.getStateId(e) : G.air.defaultState.id;
		}
		setBlockState(e, t, n = !0) {
			let r = G.fromBlockStateId(t),
				i = r.block,
				a = this.getBlockState(e),
				o = a.block;
			if (a.equals(r)) return !1;
			if (
				(this.cells[e.y >> 4]?.set(e, r),
				this.culledCells[e.y >> 4]?.set(e, r),
				(this.isModified = !0),
				this.modCount++,
				this.bumpRestStamp(e.x & 15, e.z & 15),
				this.bumpTileStamp(e.x & 15, e.z & 15),
				o !== i &&
					(this.world.isServer &&
						n &&
						(o.breakBlock(this.world, e, a), i.onBlockAdded(this.world, e, r)),
					o.isTileEntity && this.world.removeTileEntity(e),
					i.isTileEntity))
			) {
				let t = this.createNewTileEntity(e);
				t != null && this.world.addTileEntity(t);
			}
			return !0;
		}
		bumpRestStamp(t, n) {
			this.restStamp = e.nextRestStamp++;
			let r = t < J0 ? -1 : +(t >= 16 - J0),
				i = n < J0 ? -1 : +(n >= 16 - J0);
			if ((r === 0 && i === 0) || !this.isChunkLoaded || !this.world.isServer)
				return;
			let a = this.world;
			r !== 0 &&
				(a.getChunkByID(this.xPosition + r, this.zPosition).restStamp =
					e.nextRestStamp++),
				i !== 0 &&
					(a.getChunkByID(this.xPosition, this.zPosition + i).restStamp =
						e.nextRestStamp++),
				r !== 0 &&
					i !== 0 &&
					(a.getChunkByID(this.xPosition + r, this.zPosition + i).restStamp =
						e.nextRestStamp++);
		}
		bumpTileStamp(t, n) {
			this.tileStamp = e.nextTileStamp++;
			let r = t < Y0 ? -1 : +(t >= 16 - Y0),
				i = n < Y0 ? -1 : +(n >= 16 - Y0);
			(r === 0 && i === 0) ||
				!this.isChunkLoaded ||
				!this.world.isServer ||
				(r !== 0 && this.bumpNeighbourTileStamp(r, 0),
				i !== 0 && this.bumpNeighbourTileStamp(0, i),
				r !== 0 && i !== 0 && this.bumpNeighbourTileStamp(r, i));
		}
		bumpTileStampAround() {
			if (((this.tileStamp = e.nextTileStamp++), this.world?.isServer))
				for (let e = -1; e <= 1; e++)
					for (let t = -1; t <= 1; t++)
						(e !== 0 || t !== 0) && this.bumpNeighbourTileStamp(e, t);
		}
		bumpNeighbourTileStamp(t, n) {
			let r = this.xPosition + t,
				i = this.zPosition + n,
				a = this.world.chunkProvider;
			typeof a?.isLoaded == `function` &&
				a.isLoaded(r, i) &&
				(this.world.getChunkByID(r, i).tileStamp = e.nextTileStamp++);
		}
		setChunkModified() {
			(this.isModified = !0), this.modCount++;
		}
		createNewTileEntity(e) {
			let t = this.world.getBlock(e);
			if (!t.isTileEntity) return null;
			let n = t.createNewTileEntity(this.world);
			return n == null
				? null
				: ((n.world = this.world), n.setPos(e), this.addTileEntity(n), n);
		}
		addTileEntity(e) {
			(e.world = this.world),
				this.chunkTileEntityMap.set(e.pos, e),
				this.modCount++;
		}
		removeTileEntity(e) {
			this.chunkTileEntityMap.delete(e), this.modCount++;
		}
		getTileEntity(e, t = !1) {
			let n = this.chunkTileEntityMap.get(e) ?? null;
			return n == null && t && (n = this.createNewTileEntity(e)), n;
		}
		qOzmpyFtyvd() {
			(this.isChunkLoaded = !0),
				this.bumpTileStampAround(),
				this.world.addTileEntities(
					Array.from(this.chunkTileEntityMap.values()),
				);
			for (let e = 0; e < this.entityLists.length; ++e) {
				for (let t of this.entityLists[e]) t.qOzmpyFtyvd();
				this.world.loadEntities(this.entityLists[e]);
			}
		}
		forEachLoadTick(e) {
			let t = this.xPosition << 4,
				n = this.zPosition << 4,
				r = new I(0, 0, 0);
			for (let i of this.cells) {
				if (i.isEmpty()) continue;
				let a = i.palette;
				if (a != null) {
					let e = !1;
					for (let t of a) {
						let n = G.fromBlockStateId(t);
						if (n.getBlock().getLoadTickDelay(this.world, n) >= 0) {
							e = !0;
							break;
						}
					}
					if (!e) continue;
				}
				let o = i.getYLocation();
				for (let a = 0; a < 16; a++)
					for (let s = 0; s < 16; s++)
						for (let c = 0; c < 16; c++) {
							r.set(t + c, o + a, n + s);
							let l = i.get(r),
								u = l.getBlock().getLoadTickDelay(this.world, l, r);
							u >= 0 && e(r, l, u);
						}
			}
		}
		onChunkUnload() {
			this.bumpTileStampAround(), (this.isChunkLoaded = !1);
			for (let e of this.chunkTileEntityMap.values())
				this.world.isClient
					? this.world.removeTileEntity(e.getPos())
					: this.world.markTileEntityForRemoval(e);
			for (let e = 0; e < this.entityLists.length; ++e)
				this.world.unloadEntities(this.entityLists[e]);
		}
		getEntitiesWithinAABBForEntity(e, t, n, r) {
			let i = Math.floor((t.min.y - 2) / 16),
				a = Math.floor((t.max.y + 2) / 16);
			(i = (0, N.clamp)(i, 0, this.entityLists.length - 1)),
				(a = (0, N.clamp)(a, 0, this.entityLists.length - 1));
			for (let o = i; o <= a; ++o)
				if (this.entityLists[o].length)
					for (let i of this.entityLists[o])
						i.getEntityBoundingBox().intersectsBox(t) &&
							i.id != e?.id &&
							(r ?? n.push(i));
		}
		getEntitiesOfTypeWithinAABB(e, t, n) {
			let r = Math.floor((t.min.y - 2) / 16),
				i = Math.floor((t.max.y + 2) / 16);
			(r = (0, N.clamp)(r, 0, this.entityLists.length - 1)),
				(i = (0, N.clamp)(i, 0, this.entityLists.length - 1));
			for (let a = r; a <= i; ++a)
				for (let r of this.entityLists[a])
					(e === null || r.type == e || r.constructor.name == e) &&
						r.getEntityBoundingBox().intersectsBox(t) &&
						n.push(r);
		}
		isEmpty() {
			for (let e of this.cells) if (!e.isEmpty()) return !1;
			return !0;
		}
		getHeightMap() {
			return this.heightMap;
		}
		setHeightMap(e) {
			this.heightMap = e;
		}
		getTileEntityMap() {
			return this.chunkTileEntityMap;
		}
		getEntityLists() {
			return this.entityLists;
		}
		setHasEntities(e) {
			this.hasEntities = e;
		}
		setLastSaveTime(e) {
			this.lastSaveTime = e;
		}
		addEntity(e) {
			if (e.dead) return;
			this.hasEntities = !0;
			let t = Math.floor(e.pos.x / 16),
				n = Math.floor(e.pos.z / 16);
			(t != this.xPosition || n != this.zPosition) &&
				console.warn(
					`addEntity: ${e} at chunk (${t}, ${n}) added to (${this.xPosition}, ${this.zPosition}); will re-home`,
				);
			let r = Math.floor(e.pos.y / 16);
			r < 0 && (r = 0),
				r >= this.entityLists.length && (r = this.entityLists.length - 1),
				(e.addedToChunk = !0),
				(e.chunkCoordX = this.xPosition),
				(e.chunkCoordY = r),
				(e.chunkCoordZ = this.zPosition),
				this.entityLists[r].push(e),
				X0(e) && this.itemCounts[r]++;
		}
		removeEntity(e) {
			this.removeEntityAtIndex(e, e.chunkCoordY);
		}
		removeEntityAtIndex(e, t) {
			t < 0 && (t = 0),
				t >= this.entityLists.length && (t = this.entityLists.length - 1);
			for (let n = 0; n < this.entityLists[t].length; n++)
				if (this.entityLists[t][n].id === e.id) {
					let [e] = this.entityLists[t].splice(n, 1);
					X0(e) && this.itemCounts[t]--;
					break;
				}
		}
		removeEntityAllSections(e) {
			for (let t = 0; t < this.entityLists.length; t++) {
				let n = this.entityLists[t];
				for (let r = n.length - 1; r >= 0; r--)
					if (n[r].id === e.id) {
						let [e] = n.splice(r, 1);
						X0(e) && this.itemCounts[t]--;
					}
			}
		}
		canSeeSky(e) {
			for (; e.y < 256; ) {
				if (this.getBlock(e.x, e.y, e.z).getLightOpacity() != 0) return !1;
				e.y++;
			}
			return !0;
		}
		updateCulledState(e) {
			let t = [
				new I(e.x + 1, e.y, e.z),
				new I(e.x - 1, e.y, e.z),
				new I(e.x, e.y + 1, e.z),
				new I(e.x, e.y - 1, e.z),
				new I(e.x, e.y, e.z + 1),
				new I(e.x, e.y, e.z - 1),
			];
			for (let e of t) {
				let t = e.y >> 4,
					n = this.culledCells[t],
					r = this.world.getBlockState(e);
				if (r.block.isFullBlock()) {
					let t = !1,
						i = [
							new I(e.x + 1, e.y, e.z),
							new I(e.x - 1, e.y, e.z),
							new I(e.x, e.y + 1, e.z),
							new I(e.x, e.y - 1, e.z),
							new I(e.x, e.y, e.z + 1),
							new I(e.x, e.y, e.z - 1),
						];
					for (let e of i)
						if (!this.world.getBlock(e).isFullBlock()) {
							t = !0;
							break;
						}
					t
						? (n.set(e, r), this.world.setBlockState(e, r))
						: (n.set(e, G.air.defaultState),
							this.world.setBlockState(e, G.air.defaultState));
				}
			}
		}
		async cullChunk() {
			this.culledCells = this.cells.map((e) => e.clone());
			let e = this.xPosition * 16,
				t = this.zPosition * 16,
				n = [
					{ dx: 1, dy: 0, dz: 0 },
					{ dx: -1, dy: 0, dz: 0 },
					{ dx: 0, dy: 1, dz: 0 },
					{ dx: 0, dy: -1, dz: 0 },
					{ dx: 0, dy: 0, dz: 1 },
					{ dx: 0, dy: 0, dz: -1 },
				];
			for (let r = 0; r < 16; r++) {
				let i = this.culledCells[r];
				if (!i.isEmpty())
					for (let a = 0; a < 16; a++)
						for (let o = 0; o < 16; o++)
							for (let s = 0; s < 16; s++) {
								let c = new I(a, r * 16 + s, o),
									l = this.getBlock(c.x, c.y, c.z);
								if (!l.isFullBlock()) continue;
								let u = !1;
								for (let { dx: r, dy: i, dz: a } of n) {
									let n = c.add(r, i, a);
									if (n.x < 0 || n.x >= 16 || n.z < 0 || n.z >= 16) {
										let r = n.clone().add(e, 0, t);
										this.world.chunkProvider.isLoaded(r.x >> 4, r.z >> 4) ||
											(await this.world.chunkProvider.loadChunk(
												r.x >> 4,
												r.z >> 4,
											)),
											(l = this.world.getBlock(r));
									} else l = this.getBlock(n.x, n.y, n.z);
									if (!l.isFullBlock()) {
										u = !0;
										break;
									}
								}
								u || i.set(c, G.air.defaultState);
							}
			}
		}
		getBiomeAt(e, t, n) {
			let r = this.blockBiomeArray;
			if (!r || r.length === 0) return 0;
			if (r.length === 1024) {
				let i = (e >> 2) & 3,
					a = (n >> 2) & 3;
				return (
					r[(Math.min(63, Math.max(0, t >> 2)) << 4) | (a << 2) | i] ?? r[0]
				);
			}
			return r.length === 256 ? (r[(n & 15) * 16 + (e & 15)] ?? r[0]) : r[0];
		}
		async toProto(e) {
			return new ff({
				x: this.xPosition,
				z: this.zPosition,
				cells: this.cells.map((e) => e.toProto()).filter((e) => e != null),
				tileEntities: Array.from(this.chunkTileEntityMap.values())
					.filter((e) => {
						let t = e.pos.y;
						return Number.isFinite(t) && t >= 0 && t < 256;
					})
					.map((e) => e.toProto())
					.sort((e, t) => e.x - t.x || e.z - t.z || e.y - t.y),
				dimension: e,
				biomes: this.blockBiomeArray,
			});
		}
		static fromProto(t, n) {
			let r = new e(t, n.x, n.z),
				i = n.cells.map((e) => q0.fromProto(e));
			for (let e of i) r.cells[e.getYLocation() >> 4] = e;
			return (
				n.tileEntities.forEach((e) => {
					let n = OQe.fromNBT(Wd(Vd((0, DQe.default)(e.nbt))));
					n &&
						((n.world = t), r.chunkTileEntityMap.set(new I(e.x, e.y, e.z), n));
				}),
				n.biomes && (r.blockBiomeArray = n.biomes),
				r
			);
		}
		getAreLevelsEmpty(e, t) {
			e < 0 && (e = 0), t >= 256 && (t = 255);
			for (let n = e; n <= t; n += 16) {
				let e = this.cells[n >> 4];
				if (e != null && !e.isEmpty()) return !1;
			}
			return !0;
		}
	},
	kQe = class extends Z0 {
		constructor(...e) {
			super(...e), (this.isDummyChunk = !0);
		}
		getHeightValue(e, t) {
			return 0;
		}
		setBlockState(e, t) {
			return !1;
		}
		getBlock(e, t, n) {
			return G.air;
		}
		addEntity(e) {}
		removeEntity(e) {}
		removeEntityAtIndex(e, t) {}
		canSeeSky(e) {
			return !1;
		}
		addTileEntity(e, t) {}
		removeTileEntity(e) {}
		qOzmpyFtyvd() {}
		onChunkUnload() {}
		getEntitiesWithinAABBForEntity(e, t, n, r) {}
		isEmpty() {
			return !0;
		}
	},
	AQe = class {
		world;
		posToChunk = new Pm();
		dummyChunk;
		constructor(e) {
			(this.world = e), (this.dummyChunk = new kQe(e, 0, 0));
		}
		isLoaded(e, t) {
			return this.posToChunk.has(Mm.hash(e, t));
		}
		getLoadedChunkCount() {
			return this.posToChunk.size;
		}
		getLoadedChunkSet() {
			let e = new Nm();
			for (let t of this.posToChunk.values())
				e.add(Mm.hash(t.xPosition, t.zPosition));
			return e;
		}
		loadedChunks() {
			return this.posToChunk.values();
		}
		async loadChunk(e, t, n) {
			let r = Z0.fromProto(this.world, n);
			r.isChunkLoaded = !0;
			let i = new Mm(e, t);
			return this.posToChunk.set(i, r), this.world.invalidateChunkCache(), r;
		}
		unloadChunk(e, t) {
			let n = new Mm(e, t),
				r = this.posToChunk.get(n);
			r && !r.isEmpty() && r.onChunkUnload(),
				this.posToChunk.delete(n),
				this.world.invalidateChunkCache();
		}
		unloadAllChunks() {
			for (let e of this.posToChunk.values()) e.onChunkUnload();
			this.posToChunk.clear(), this.world.invalidateChunkCache();
		}
		provideChunk(e, t) {
			let n = this.posToChunk.get(Mm.hash(e, t)) || null;
			return n === null ? this.dummyChunk : n;
		}
		async saveChunks() {
			throw Error(`Method not implemented.`);
		}
		getPossibleCreatures(e, t) {
			return null;
		}
	},
	Q0 = class e extends qm {
		game;
		scene;
		get isClient() {
			return !0;
		}
		get isServer() {
			return !1;
		}
		entityMesh = new Map();
		leaderboardToMesh = new Map();
		entitySpawnQueue = [];
		recentlyDestroyed = new Map();
		static TOMBSTONE_MS = 15e3;
		static TOMBSTONE_MAX = 4096;
		locallyDiscarded = new Map();
		static LOCAL_DISCARD_MS = 3e4;
		static LOCAL_DISCARD_MAX = 4096;
		static loggedEntityBuild = !1;
		static SPAWN_QUEUE_MAX_CHUNK_DIST = 5;
		chunkRenderBlockUpdateListener;
		lightEngine = new EQe(this);
		constructor(e, t, n) {
			super(n),
				(this.game = e),
				(this.scene = t),
				(this.chunkProvider = new AQe(this));
		}
		addPlayer(e) {
			this.players.set(e.id, e), this.spawnEntityInWorld(e);
		}
		playersIterator() {
			return super.playersIterator();
		}
		getPlayerById(e) {
			return super.getPlayerById(e);
		}
		addTileEntity(e) {
			if (e instanceof Yg) {
				let t = mQe(e.pos);
				t !== void 0 && (e.skinOwner = t);
			}
			super.addTileEntity(e), this.game.gameScene.tileEntityRenderer.add(e);
		}
		removeTileEntity(e) {
			let t = this.getTileEntity(e);
			t != null &&
				(this.game.gameScene.tileEntityRenderer.remove(t),
				super.removeTileEntity(e));
		}
		setBlockState(e, t, n = 3, r = !1) {
			let i = this.getBlockState(e).block,
				a = super.setBlockState(e, t, n);
			if (a) {
				if (
					(this.game.chunkRenderManager.blockUpdateReceived(
						{ x: e.x, y: e.y, z: e.z, id: t.id },
						(n & 4) == 0 && !r,
						this.blockUpdateLightRadius(e, i, t.block),
					),
					T.lighting.value !== `Classic`)
				) {
					let n = this.getChunk(e);
					n &&
						!n.isDummyChunk &&
						n.lightInitialized &&
						this.lightEngine.onBlockChanged(e.x, e.y, e.z, i, t.block);
				}
				if (i instanceof Gb || t.block instanceof Gb) {
					let t = this.game.gameScene.tileEntityRenderer;
					t.refreshChest(e);
					for (let n of Qd.getHorizontal()) t.refreshChest(e.offset(n));
				}
			}
			return a;
		}
		blockUpdateLightRadius(e, t, n) {
			if (T.lighting.value === `Classic`) return 0;
			let r = this.getChunk(e);
			if (!r || r.isDummyChunk || !r.lightInitialized) return 15;
			let { sky: i, block: a } = this.getNeighbouringSkyBlockLight(
				e.x,
				e.y,
				e.z,
			);
			return Math.max(i, a, KN(t), KN(n));
		}
		applyChunkLight(e, t, n) {
			let r = this.getChunkByID(e, t);
			r.isDummyChunk ||
				(r.getOrCreateLightStorage().data.set(n), (r.lightInitialized = !0));
		}
		getVoxelBrightness(e, t, n) {
			if (
				T.lighting.value === `Classic` ||
				((e = Math.floor(e)),
				(t = Math.floor(t)),
				(n = Math.floor(n)),
				t < 0 || t >= 256)
			)
				return 1;
			let r = this.getChunkByID(e >> 4, n >> 4);
			if (r.isDummyChunk || !r.lightInitialized) return 1;
			let i = Wm(this, e, t, n) / 15,
				a = Gm(this, e, t, n) / 15,
				o = Math.max(i * Y.sunLight, a),
				s = DM(this.dimensionId);
			return s + (1 - s) * o;
		}
		getVoxelLightColor(e, t, n, r) {
			if (
				((r.r = r.g = r.b = 1),
				T.lighting.value === `Classic` ||
					((e = Math.floor(e)),
					(t = Math.floor(t)),
					(n = Math.floor(n)),
					t < 0 || t >= 256))
			)
				return r;
			let i = this.getChunkByID(e >> 4, n >> 4);
			return i.isDummyChunk || !i.lightInitialized
				? r
				: HZe(
						Wm(this, e, t, n) / 15,
						Gm(this, e, t, n) / 15,
						Y.sunLight,
						DM(this.dimensionId),
						Y.skyTint,
						Y.blockTint,
						r,
					);
		}
		getNeighbouringSkyBlockLight(e, t, n) {
			if (T.lighting.value === `Classic`) return { sky: 15, block: 15 };
			(e = Math.floor(e)), (t = Math.floor(t)), (n = Math.floor(n));
			let r = [1, -1, 0, 0, 0, 0],
				i = [0, 0, 1, -1, 0, 0],
				a = [0, 0, 0, 0, 1, -1],
				o = 0,
				s = 0;
			for (let c = 0; c < 6; c++) {
				let l = e + r[c],
					u = t + i[c],
					d = n + a[c];
				if (u < 0 || u >= 256) continue;
				let f = this.getChunkByID(l >> 4, d >> 4);
				f.isDummyChunk ||
					!f.lightInitialized ||
					((o = Math.max(o, Wm(this, l, u, d))),
					(s = Math.max(s, Gm(this, l, u, d))));
			}
			return { sky: o, block: s };
		}
		playSoundAtEntity(e, t, n = 1, r = 1) {
			kt.play(t, n, r, e.pos);
		}
		playSoundAtPosition(e, t = 1, n = 1, r) {
			kt.play(e, t, n, r);
		}
		playSound(e, t = 1, n = 1) {
			kt.play(e, t, n);
		}
		displayBarrierParticles(e, t, n) {
			let r = Z.getActiveItemStack(),
				i = Z.abilities.creative && r != null && r.item.name === `barrier`,
				a = i ? 1e3 : Math.round((1e3 * T.particles.value) / 100);
			if (a <= 0) return;
			let o = new I(0, 0, 0);
			for (let r = 0; r < a; ++r) {
				let r =
						e + Math.floor(Math.random() * 16) - Math.floor(Math.random() * 16),
					a =
						t + Math.floor(Math.random() * 16) - Math.floor(Math.random() * 16),
					s =
						n + Math.floor(Math.random() * 16) - Math.floor(Math.random() * 16);
				o.set(r, a, s);
				let c = this.getBlockState(o);
				c.getBlock().randomDisplayTick(this, o, c),
					i &&
						c.getBlock().equals(G.barrier) &&
						this.spawnParticle(
							L.BARRIER,
							r + 0.5,
							a + 0.5,
							s + 0.5,
							0,
							0,
							0,
							null,
						);
			}
		}
		spawnParticle(e, t, n, r, i, a, o, ...s) {
			this.scene.effectRenderer.spawnEffectParticle(
				this,
				e,
				t,
				n,
				r,
				i,
				a,
				o,
				Z.pos,
				...s,
			);
		}
		spawnCustomParticle(e, t, n, r, i, a, o) {
			this.scene.effectRenderer.spawnDynamicParticle(this, e, t, n, r, i, a, o);
		}
		getEntitiesWithinAABB(e, t) {
			let n = super.getEntitiesWithinAABB(e, t);
			return (
				(Z.type === e || e === null) &&
					t.intersectsBox(Z.boundingBox) &&
					n.push(Z),
				n
			);
		}
		isAnyPlayerWithinRangeAt(e, t, n, r) {
			if (!Z.isSpectator()) {
				let i = Z.pos.x - e,
					a = Z.pos.y - t,
					o = Z.pos.z - n;
				if (r < 0 || i * i + a * a + o * o < r * r) return !0;
			}
			return super.isAnyPlayerWithinRangeAt(e, t, n, r);
		}
		update() {
			this.totalTime++,
				this.game.serverInfo.doDaylightCycle && this.worldTime++,
				this.updateWeatherStrengths(),
				uQe(this);
			for (let t = 0; t < 10 && this.entitySpawnQueue.length > 0; ++t) {
				let t = this.entitySpawnQueue.shift();
				if (!t || t.dead) continue;
				if (this.loadedEntityList.includes(t)) {
					t.mesh != null &&
						t.id != Z.id &&
						t.mesh.parent == null &&
						this.attachEntityMesh(t);
					continue;
				}
				t instanceof vp &&
					t.setPositionAndRotation(
						t.serverPos.x / 32,
						t.serverPos.y / 32,
						t.serverPos.z / 32,
						t.yaw,
						t.pitch,
					);
				let n = Math.floor(t.pos.x / 16),
					r = Math.floor(t.pos.z / 16);
				if (!this.chunkProvider.isLoaded(n, r)) {
					let i = Math.max(
						Math.abs(n - Math.floor(Z.pos.x / 16)),
						Math.abs(r - Math.floor(Z.pos.z / 16)),
					);
					if (i > e.SPAWN_QUEUE_MAX_CHUNK_DIST) {
						if (t instanceof vp) {
							this.entitySpawnQueue.push(t);
							continue;
						}
						t.mesh != null &&
							t.id != Z.id &&
							this.game.gameScene.entityMeshes.remove(t.mesh),
							this.rememberLocalDiscard(t.id),
							t instanceof kp && (`${t.id}`, `${n}${r}`, `${i}`);
						continue;
					}
				}
				this.spawnEntityInWorld(t);
			}
		}
		spawnEntityInWorld(e) {
			if (e === Z) return !1;
			if (this.consumeDestroyTombstone(e.id))
				return e instanceof kp && `${e.id}`, !1;
			let t = super.spawnEntityInWorld(e);
			return t ? this.attachEntityMesh(e) : this.entitySpawnQueue.push(e), t;
		}
		attachEntityMesh(e) {
			e.mesh &&
				(this.game.gameScene.entityMeshes.add(e.mesh),
				(e.mesh.debug = T.debug.value || T.showHitboxes.value),
				e.mesh.traverse((e) => {
					e.isMesh &&
						((e.castShadow = T.shadowsEnabled()), (e.receiveShadow = !0));
				}));
		}
		getEntityIncludingQueued(e) {
			return (
				this.entities.get(e) ?? this.entitySpawnQueue.find((t) => t.id === e)
			);
		}
		dropFromSpawnQueue(e) {
			let t = this.entitySpawnQueue.findIndex((t) => t.id === e);
			t !== -1 && this.entitySpawnQueue.splice(t, 1);
		}
		tombstoneDestroyedId(t) {
			let n = Date.now();
			if (this.recentlyDestroyed.size >= e.TOMBSTONE_MAX) {
				for (let [e, t] of this.recentlyDestroyed)
					t <= n && this.recentlyDestroyed.delete(e);
				if (this.recentlyDestroyed.size >= e.TOMBSTONE_MAX) {
					let e = this.recentlyDestroyed.keys().next().value;
					e !== void 0 && this.recentlyDestroyed.delete(e);
				}
			}
			this.recentlyDestroyed.set(t, n + e.TOMBSTONE_MS);
		}
		consumeDestroyTombstone(e) {
			let t = this.recentlyDestroyed.get(e);
			return t === void 0
				? !1
				: (this.recentlyDestroyed.delete(e), t > Date.now());
		}
		rememberLocalDiscard(t) {
			let n = Date.now();
			if (this.locallyDiscarded.size >= e.LOCAL_DISCARD_MAX) {
				for (let [e, t] of this.locallyDiscarded)
					t <= n && this.locallyDiscarded.delete(e);
				if (this.locallyDiscarded.size >= e.LOCAL_DISCARD_MAX) {
					let e = this.locallyDiscarded.keys().next().value;
					e !== void 0 && this.locallyDiscarded.delete(e);
				}
			}
			this.locallyDiscarded.set(t, n + e.LOCAL_DISCARD_MS);
		}
		consumeLocalDiscard(e) {
			let t = this.locallyDiscarded.get(e);
			return t === void 0
				? !1
				: (this.locallyDiscarded.delete(e), t > Date.now());
		}
		onEntityAdded(e) {
			super.onEntityAdded(e), this.dropFromSpawnQueue(e.id);
		}
		removeEntity(e) {
			super.removeEntity(e),
				this.dropFromSpawnQueue(e.id),
				e.id != Z.id &&
					(this.game.gameScene.entityMeshes.remove(e.mesh),
					this.game.gameScene.entityMeshes.remove(e.entity),
					e.mesh?.dispose(),
					e instanceof RZ && this.game.world.players.delete(e.id));
		}
		onEntityRemoved(e) {
			super.onEntityRemoved(e),
				e.dead &&
					(e.id < 0 || (e instanceof _v && e.doomed)) &&
					this.entities.delete(e.id),
				e.mesh != null &&
					e.id != Z.id &&
					(this.game.gameScene.entityMeshes.remove(e.mesh),
					e.isEntityAlive() ? this.entitySpawnQueue.push(e) : e.mesh.dispose());
		}
		removeEntityFromWorld(e) {
			let t = this.entitySpawnQueue.find((t) => t.id === e);
			this.dropFromSpawnQueue(e);
			let n = this.entities.get(e);
			if (!n) {
				t
					? (t.mesh != null &&
							t.id != Z.id &&
							(this.game.gameScene.entityMeshes.remove(t.mesh),
							t.mesh.dispose()),
						t instanceof kp && `${e}`)
					: this.consumeLocalDiscard(e)
						? `${e}`
						: this.tombstoneDestroyedId(e);
				return;
			}
			return n instanceof _v &&
				!n.dead &&
				!n.doomed &&
				n.mesh != null &&
				!pv(n.kind)?.fuseTicks
				? ((n.doomed = !0), n)
				: (this.entities.delete(e), this.removeEntity(n), n);
		}
		isBlockLoaded(e) {
			return (
				super.isBlockLoaded(e) &&
				this.game.chunkRenderManager.hasChunk(Mm.hash(e.x >> 4, e.z >> 4))
			);
		}
		isFallDamageEnabled() {
			return this.game.serverInfo.fallDamage;
		}
		handleBlockUpdate(e) {
			if (e.x == null || e.y == null || e.z == null || e.id == null) return;
			let t = I.fromJSON(e);
			if (!this.getChunk(t)) return;
			let n = G.fromBlockStateId(e.id);
			n.block.equals(G.moving_piston) ||
				this.setBlockState(new I(e.x, e.y, e.z), n, void 0, e.prerender);
		}
		getRenderDistanceChunks() {
			return T.renderDistance.value;
		}
		clear() {
			this.chunkProvider.unloadAllChunks();
			for (let e of this.entities.values()) e.id != Z.id && e.mesh?.dispose();
			for (let e of this.entitySpawnQueue) e.id != Z.id && e.mesh?.dispose();
			for (let e of this.leaderboardToMesh.values()) e.dispose();
			this.players.clear(),
				this.entities.clear(),
				this.unloadedEntityList.clear(),
				(this.loadedEntityList.length = 0),
				(this.entitySpawnQueue.length = 0),
				this.recentlyDestroyed.clear(),
				this.locallyDiscarded.clear(),
				this.entityMesh.clear(),
				this.resetWeather(),
				this.leaderboards.clear(),
				this.leaderboardToMesh.clear();
		}
	},
	jQe = 2;
function $0(e) {
	return e === Z.spectatingEntityId ? jQe : 3;
}
var e2 = null;
function MQe(e) {
	return e.startsWith(`{"playheadMs":`) && e.includes(`"durationMs":`);
}
function NQe(e) {
	X.socket.io.on(`reconnect_attempt`, (t) => {
		S.info(`Reconnection attempt ${t}`),
			(e.connectionAttempts = t),
			(e.state = _M.RECONNECTING),
			e.probeConnectingServerLiveness();
	}),
		X.socket.io.on(`reconnect_failed`, () => {
			iM(`fail`),
				(e.state = _M.TITLE_SCREEN),
				!e.tryPartyFollowFallback() &&
					(e.tryPlanetJoinFallback() ||
						e.showStatus(
							`Failed to connect to the server. Please try again in a few minutes.`,
							`Connection Failed`,
						));
		}),
		X.on(`disconnect`, async (t) => {
			S.info(`Socket disconnected due to: ${t}`),
				jXe(),
				fee(),
				t !== `io server disconnect` &&
					t !== `io client disconnect` &&
					(t === `transport error`
						? e.disconnect(`Connection to the server was lost
Reason: the server has crashed`)
						: e.disconnect(`Connection to the server was lost\nReason: ${t}`)),
				e.onSocketDisconnect(X.disconnectMessage);
		}),
		X.on(`CPacketTabComplete`, (t) => e.chat.autoCompleteReceived(t)),
		X.on(`CPacketPlayerReconciliation`, (t) => {
			e.player.QgILaZnnsNAXYcrqZxQuRbr(t);
		}),
		X.on(`CPacketRespawn`, async (t) => {
			if (t.client) await e.cubicBezier.playVideoAd(!0), Z.sendRespawnPacket();
			else {
				let n = t.dimension != null && Z.dimension != t.dimension;
				n &&
					(Z.stopSpectating(),
					e.world.clear(),
					e.gameScene.clear(),
					(e.world = new Q0(e, e.gameScene, t.dimension)),
					(e.chunkRenderManager.world = e.world),
					(Z.world = e.world),
					(Z.dimension = t.dimension),
					(e.world.dimensionId = t.dimension),
					e.chunkRenderManager.reload(),
					(e.state = _M.LOADING_CHUNKS)),
					Z.respawn(t),
					!n && !t.notDeath ? e.beginRespawnWait() : TB();
			}
		}),
		X.on(`CPacketChunkData`, (t) => {
			e.chunkManager.handlePacketChunkData(t);
		}),
		X.on(`CPacketChunkUnchanged`, (t) => {
			e.chunkManager.handlePacketChunkUnchanged(t);
		}),
		X.on(`CPacketSpawnPlayer`, (t) => {
			let n = e.world.getPlayerById(t.id);
			n ? (n.mesh.visible = !0) : HL.spawnPlayer(t),
				t.socketId === Z.socketId &&
					((Z.id = t.id), Z.toggleCameraPerspective());
		}),
		X.on(`CPacketEntityMetadata`, (t) => {
			let n = t.data.map((e) => ap.fromProto(e));
			if (Z.id === t.id)
				for (let e of n)
					e.IFlkJXoMEQbUtM() === 0 &&
						typeof e.getObject() == `number` &&
						e.csWUZMVqH((e.getObject() & -9) | (Z.isSprinting() ? 8 : 0));
			let r = e.world.entities.get(t.id);
			if (r != null && t.data != null)
				r.getDataWatcher().uFgRvrCETNYOfnbaXMxUvRCsMOlv(n);
			else
				for (let r of e.world.entitySpawnQueue)
					r.id == t.id && r.getDataWatcher().uFgRvrCETNYOfnbaXMxUvRCsMOlv(n);
			Z.id === t.id && Z.getDataWatcher().uFgRvrCETNYOfnbaXMxUvRCsMOlv(n);
		}),
		X.on(`CPacketSoundEffect`, (e) => {
			let t = kt.play(
				e.sound,
				e.volume || 1,
				e.pitch || 1,
				e.location
					? new E(e.location.x / 8, e.location.y / 8, e.location.z / 8)
					: void 0,
				void 0,
				e.handle
					? { loop: e.loop === !0, fadeInMs: Math.min(e.fadeIn ?? 0, P1) }
					: void 0,
			);
			t && e.handle && OXe(e.handle, e.sound, t);
		}),
		X.on(`CPacketStopSound`, (e) => {
			AXe(
				{ handle: e.handle || void 0, sound: e.sound || void 0 },
				e.fadeOut ?? 0,
			);
		}),
		X.on(`CPacketMessage`, (t) => {
			if (t.text) {
				if (t.id === `miniblox:help-menu`) {
					try {
						(e.info.helpCommands = JSON.parse(t.text)),
							e.info.menus.open(`helpMenu`),
							EB();
					} catch (e) {
						S.error(`Failed to parse help menu payload`, e);
					}
					return;
				}
				if (t.id === `miniblox:bot-list`) {
					try {
						e.info.botList = JSON.parse(t.text);
					} catch (e) {
						S.error(`Failed to parse bot list payload`, e);
					}
					return;
				}
				if (t.id === `miniblox:replay-state` || MQe(t.text)) {
					try {
						e.info.replayState = JSON.parse(t.text);
					} catch (e) {
						S.error(`Failed to parse legacy replay state chat payload`, e);
					}
					return;
				}
				if (t.id === `miniblox:game-summary`) {
					try {
						let n = JSON.parse(t.text);
						(e.info.lastGameSummary = n),
							rZ.noteMatchEnded(),
							n.silent ||
								(e.info.menus.open(`gameSummary`, n),
								EB(),
								A1.onMatchEnded(),
								j1.onMatchEnded());
					} catch (e) {
						S.error(`Failed to parse game summary payload`, e);
					}
					return;
				}
				e.chat.addChat({ ...t, publicChat: !0 });
			}
		}),
		X.on(`CPacketPong`, (t) => {
			e.resourceMonitor.handleRoundTripPong(t);
		}),
		X.on(`CPacketPlotsData`, (t) => {
			try {
				(e.info.plotsData = JSON.parse(t.json)), (e.info.inPlotsWorld = !0);
			} catch (e) {
				S.error(e);
			}
		}),
		X.on(`CPacketGuideData`, (t) => {
			try {
				let n = JSON.parse(t.json);
				n?.enabled === !1
					? ((e.info.guideData = null), e.info.menus.close(`guide`))
					: (e.info.guideData = n);
			} catch (e) {
				S.error(e);
			}
		}),
		X.on(`CPacketEntityEquipment`, (t) => {
			for (let n of t.equipment) {
				if (!n.item || t.id == null) continue;
				let r = U.fromProto(n.item),
					i = e.world.entities.get(t.id);
				if (!i) {
					for (let n of e.world.entitySpawnQueue)
						if (n.id == t.id) {
							i = n;
							break;
						}
				}
				if (i) {
					if (n.slot === zf.BACKPACK) {
						i instanceof pg &&
							Z.id !== t.id &&
							i.inventory.setExtraSlot(`curios:backpack`, r),
							i.mesh.renderBackpack(r);
						continue;
					}
					if (i instanceof pg)
						i.setCurrentItemOrArmor(n.slot - 2, r),
							Z.id == t.id && Z.setCurrentItemOrArmor(n.slot - 2, r);
					else {
						let e = n.slot === zf.MAIN_HAND ? 0 : 1;
						n.slot >= 3 && (e = n.slot - 2), i.setCurrentItemOrArmor(e, r);
					}
					n.slot === zf.MAIN_HAND
						? (i.mesh.renderHand(r), i.setCurrentItemOrArmor(n.slot - 1, r))
						: n.slot === zf.OFF_HAND
							? i.mesh.renderOffHand(r)
							: i.mesh.updateArmor();
				}
			}
		}),
		X.on(`CPacketWindowItems`, (t) => {
			let n = [];
			for (let e of t.items) n.push(U.fromProto(e));
			if (t.windowId === 0) {
				Z.inventory.ensureFlatCapacity(n.length),
					n.forEach((e, t) => {
						Z.inventory.setSlot(t, e);
					});
				let t = Z.inventory.getStackInSlot(0);
				Z.mode.isSpectator() &&
					!Z.isSpectatingOtherPlayer() &&
					Z.inventory.getCurrentItem() == null &&
					t != null &&
					t.item.equals(W.compass) &&
					((Z.inventory.currentItem = 0), (e.info.selectedSlot = 0));
			} else
				t.windowId == Z.openContainer.windowId &&
					Z.openContainer.putStacksInSlots(n);
			e.info.touchInventory();
		}),
		X.on(`CPacketOpenWindow`, (t) => {
			if (t.guiID === `container`) {
				let e = new yh(t.title, t.size);
				Z.displayGUIChest(e), (Z.openContainer.windowId = t.windowId);
			} else if (t.guiID === `invsee`) {
				let e = new yh(t.title ?? `Inventory`, t.size ?? 36);
				Z.nxEPTPKquKJrl(e), (Z.openContainer.windowId = t.windowId);
			} else if (t.guiID === `villager`)
				Z.displayVillagerTradeGui(new DXe(Z), t.title ?? `Villager`),
					(Z.openContainer.windowId = t.windowId);
			else if (t.guiID === `script_text`)
				e.info.menus.open(`textPrompt`, {
					promptId: t.windowId,
					title: t.title ?? ``,
					initial: t.initial ?? ``,
					maxLength: t.size ?? 96,
				});
			else if (t.guiID === `script_machine`) {
				let n = {};
				if (t.initial)
					try {
						n = JSON.parse(t.initial);
					} catch {}
				let r;
				n.regions != null && typeof n.regions == `object`
					? ((r = n),
						(r.windowSize ||= t.size ?? 9),
						(r.rows ||= Math.max(1, Math.ceil(r.windowSize / 9))),
						Array.isArray(r.bars) || (r.bars = []),
						(r.status = String(r.status ?? ``)),
						(r.progress = Math.min(1, Math.max(0, Number(r.progress) || 0))),
						(r.fuel = Math.min(1, Math.max(0, Number(r.fuel) || 0))),
						(r.showFuel =
							r.showFuel === !0 ||
							r.fuel > 0 ||
							r.bars.some((e) => e.kind === `fuel`)))
					: ((r = zWe(
							{
								inputs: n.inputs,
								extras: n.extras,
								outputs: n.outputs,
								status: n.status,
								progress: n.progress,
								fuel: n.fuel,
							},
							9,
						)),
						typeof n.windowSize == `number` && (r.windowSize = n.windowSize));
				let i = r.windowSize || t.size || 9;
				(r.windowSize = i),
					(e.info.machineGui = r),
					(e.info.machineProgress = r.progress),
					(e.info.machineFuel = r.fuel),
					(e.info.windowProperty[0] = Math.round(r.progress * 1e3)),
					(e.info.windowProperty[1] = Math.round(r.fuel * 1e3));
				let a = new M1(t.guiID, t.title ?? ``, i);
				Z.displayGUIChest(a), (Z.openContainer.windowId = t.windowId);
			} else if (!t.size)
				Z.displayGui(new bXe(t.guiID, t.title)),
					(Z.openContainer.windowId = t.windowId);
			else {
				let e = new M1(t.guiID, t.title, t.size);
				Z.displayGUIChest(e), (Z.openContainer.windowId = t.windowId);
			}
		}),
		X.on(`CPacketMachineGui`, (t) => {
			if (Z.openContainer == null || Z.openContainer.windowId !== t.windowId)
				return;
			let n = e.info.machineGui;
			if (!n) return;
			let r = { ...n };
			t.progress != null &&
				((r.progress = Math.min(1, Math.max(0, t.progress / 1e3))),
				(e.info.windowProperty[0] = t.progress),
				(e.info.machineProgress = r.progress)),
				t.fuel != null &&
					((r.fuel = Math.min(1, Math.max(0, t.fuel / 1e3))),
					(r.showFuel = !0),
					(e.info.windowProperty[1] = t.fuel),
					(e.info.machineFuel = r.fuel)),
				t.status != null && (r.status = t.status),
				(e.info.machineGui = r);
		}),
		X.on(`CPacketTradeList`, (t) => {
			if (Z.openContainer == null || Z.openContainer.windowId !== t.windowId)
				return;
			let n = dY.currentScreen;
			if (n instanceof TY) {
				let r = new xy();
				for (let e of t.trades) {
					let t = by.fromProto(e);
					t != null && r.push(t);
				}
				n.getMerchant().setRecipes(r), e.info.touchInventory();
			}
		}),
		X.on(`CPacketCloseWindow`, (t) => {
			(e.info.machineGui = null),
				(e.info.machineProgress = 0),
				(e.info.machineFuel = 0),
				Z.BZqFKOarjPzDmDsBkGJPwxA();
		}),
		X.on(`CPacketWindowProperty`, (t) => {
			t.varIndex == null ||
				t.varValue == null ||
				(Z.openContainer != null &&
					Z.openContainer.windowId == t.windowId &&
					(Z.openContainer.updateProgressBar(t.varIndex, t.varValue),
					(e.info.windowProperty[t.varIndex] = t.varValue),
					e.info.machineGui &&
						(t.varIndex === 0
							? (e.info.machineProgress = Math.min(
									1,
									Math.max(0, t.varValue / 1e3),
								))
							: t.varIndex === 1 &&
								(e.info.machineFuel = Math.min(
									1,
									Math.max(0, t.varValue / 1e3),
								)))));
		}),
		X.on(`CPacketSignEditorOpen`, (t) => {
			let n = I.fromProto(t.signPosition),
				r = e.world.getTileEntity(n);
			r instanceof t_ || ((r = new t_()), (r.world = e.world), r.setPos(n)),
				Z.openEditSign(r);
		}),
		X.on(`CPacketConfirmTransaction`, (t) => {
			let n = null;
			t.windowId == 0
				? ((n = Z.inventoryContainer), Z.nJJfEZvqqbiMYs())
				: t.windowId == Z.openContainer.windowId &&
					((n = Z.openContainer), e.info.touchInventory(), sz.markBought()),
				n != null &&
					!t.accepted &&
					X.sendPacket(
						new PH({ windowId: t.windowId, actionNumber: t.uid, accepted: !0 }),
					);
		}),
		X.on(`CPacketUpdateSign`, (t) => {
			let n = I.fromProto(t.pos);
			if (e.world.isBlockLoaded(n)) {
				let r = e.world.getTileEntity(n);
				if (r instanceof t_ && r.getIsEditable()) {
					(r.signText = t.lines), r.markDirty();
					let i = e.gameScene.tileEntityRenderer.tileEntityModels.get(n);
					i instanceof qL && i.updateText(t.lines, e.world.getBlockState(n));
				}
			}
		}),
		X.on(`CPacketUpdatePlayerHead`, (t) => {
			let n = I.fromProto(t.pos),
				r = e.world.isBlockLoaded(n) ? e.world.getTileEntity(n) : null;
			if (!(r instanceof Yg)) {
				pQe(n, t.owner);
				return;
			}
			r.skinOwner !== t.owner &&
				((r.skinOwner = t.owner),
				r.markDirty(),
				e.gameScene.tileEntityRenderer.add(r));
		}),
		X.on(`CPacketUpdateHealth`, (t) => {
			if (
				(Z.spectatingEntityId != null &&
					t.id === Z.spectatingEntityId &&
					(t.hp != null && (e.info.health = t.hp),
					t.food != null && (e.info.food = t.food),
					t.oxygen != null &&
						(e.info.oxygen = (0, N.clamp)(t.oxygen / 3, 0, 100))),
				Z.id == t.id &&
					(t.hp != null && Z.setHealth(t.hp),
					t.food != null &&
						(Z.getFoodStats().setFoodLevel(t.food), (e.info.food = t.food)),
					t.foodSaturation != null &&
						Z.getFoodStats().setFoodSaturationLevel(t.foodSaturation),
					t.oxygen != null))
			) {
				Z.oxygen = t.oxygen;
				let n = (0, N.clamp)(t.oxygen / 3, 0, 100);
				e.info.oxygen = n;
			}
			let n = e.world.getPlayerById(t.id);
			n != null &&
				t.hp != null &&
				(n.setHealth(t.hp),
				n.getHealth() <= 0
					? (t.id == Z.id && (n.mesh.visible = !0),
						HL.startDeathRagdoll(n),
						(n.mesh.entity.mesh.visible = !1))
					: Z.id != t.id &&
						Z.perspective != 0 &&
						(n.mesh.entity.mesh.visible = !0));
		}),
		X.on(`CPacketUpdateStatus`, (t) => {
			t.onTeam !== void 0 && t.id === Z.id && e.chat.setTeamAvailable(t.onTeam);
			let n = e.world.getPlayerById(t.id);
			if (n != null) {
				if (t.mode != null) {
					let e = Wh.fromId(t.mode);
					n.mesh.VKpfgNVevRzrPI(e), t.id == Z.id && Z.setGamemode(e);
				}
				t.rank != null && (n.profile.rank = t.rank),
					t.color !== void 0 && (n.profile.cosmetics.color = t.color),
					t.hidePlayers != null && (HL.hidePlayers = t.hidePlayers),
					n.mesh.UzuUYayCtkhBK();
			}
		}),
		X.on(`CPacketEntityPositionAndRotation`, (t) => {
			let n = e.world.getEntityIncludingQueued(t.id);
			if (!n) return;
			let r, i, a;
			if (
				(t.pos && (r = new E(t.pos.x, t.pos.y, t.pos.z)),
				t.yaw !== void 0 && (i = (t.yaw / 256) * Math.PI * 2),
				t.pitch !== void 0 && (a = (t.pitch / 256) * Math.PI * 2),
				r)
			) {
				n.serverPos.copy(r);
				let e = n.serverPos.clone().divideScalar(32);
				n.setPositionAndRotation2(
					e.x,
					e.y,
					e.z,
					i ?? n.yaw,
					a ?? n.pitch,
					$0(n.id),
				);
			}
			(n instanceof _m && n.isLocallySteered()) ||
				(i !== void 0 && (n.yaw = i),
				a !== void 0 && (n.pitch = a),
				t.onGround !== void 0 && (n.onGround = t.onGround)),
				n.id === Z.spectatingEntityId &&
					Z.pushSpectateSample(
						n.serverPos.x / 32,
						n.serverPos.y / 32,
						n.serverPos.z / 32,
						n.yaw,
						n.pitch,
					);
		}),
		X.on(`CPacketEntityRelativePositionAndRotation`, (t) => {
			let n = e.world.getEntityIncludingQueued(t.id);
			if (!n) return;
			let r, i, a;
			if (
				(t.pos && (r = new E(t.pos.x, t.pos.y, t.pos.z)),
				t.yaw !== void 0 && (i = (t.yaw / 256) * Math.PI * 2),
				t.pitch !== void 0 && (a = (t.pitch / 256) * Math.PI * 2),
				r)
			) {
				n.serverPos.add(r);
				let e = n.serverPos.clone().divideScalar(32);
				n.setPositionAndRotation2(
					e.x,
					e.y,
					e.z,
					i ?? n.yaw,
					a ?? n.pitch,
					$0(n.id),
				);
			}
			(n instanceof _m && n.isLocallySteered()) ||
				(i !== void 0 && (n.yaw = i),
				a !== void 0 && (n.pitch = a),
				t.onGround !== void 0 && (n.onGround = t.onGround)),
				n.id === Z.spectatingEntityId &&
					Z.pushSpectateSample(
						n.serverPos.x / 32,
						n.serverPos.y / 32,
						n.serverPos.z / 32,
						n.yaw,
						n.pitch,
					);
		}),
		X.on(`CPacketEntityVelocity`, (t) => {
			let n = e.world.getEntityIncludingQueued(t.id);
			n != null &&
				(n.zglSjsbYWwM(t.motion.x, t.motion.y, t.motion.z),
				(n.lastVelocityPacketAt = Date.now()),
				n.id == Z.id &&
					(Z.zglSjsbYWwM(t.motion.x, t.motion.y, t.motion.z),
					e.player.VAzREJTovTFwiVOLGLkuEu()));
		}),
		X.on(`CPacketEntityAction`, (t) => {
			let n = e.world.getPlayerById(t.id);
			n != null &&
				([`sneak`, `punching`, `fire`].forEach((e) => {
					t[e] !== void 0 && (n[e] = t[e]);
				}),
				t.id === Z.id && t.fire !== void 0 && (Z.fire = t.fire));
		}),
		X.on(`CPacketEntityStatus`, (t) => {
			let n = e.world.entities.get(t.entityId);
			n != null &&
				(t.entityStatus == 21 || n.handleStatusUpdate(t.entityStatus)),
				Z.id === t.entityId && Z.handleStatusUpdate(t.entityStatus);
		}),
		X.on(`CPacketSpawnEntity`, (t) => {
			HL.addEntity(t, e.world);
		}),
		X.on(`CPacketDamageIndicator`, (e) => {
			e.pos != null && RXe(e.pos.x, e.pos.y, e.pos.z);
		}),
		X.on(`CPacketDestroyEntities`, (t) => {
			t.ids.forEach((t) => {
				if (t == Z.id) return;
				let n = e.world.entities.get(t);
				if (
					n instanceof vp &&
					!(n instanceof d_) &&
					(n.hurtTime > 0 || n.getHealth() <= 0)
				)
					try {
						HL.startDeathRagdoll(n);
					} catch (e) {
						console.error(`death ragdoll failed`, e);
					}
				e.world.removeEntityFromWorld(t);
			});
		}),
		X.on(`CPacketCollectItem`, (e) => {
			HL.collectEntity(e.collectedId, e.collectorId);
		}),
		X.on(`CPacketSetSlot`, (t) => {
			let n = U.fromProto(t.slotData),
				r = t.windowId,
				i = t.slot;
			r === -1
				? Z.inventory.setItemStack(n)
				: r === 0
					? (Z.inventory.ensureFlatCapacity(i + 1),
						Z.inventory.setInventorySlotContents(i, n))
					: r == Z.openContainer.windowId &&
						Z.openContainer.putStackInSlot(i, n),
				e.info.touchInventory();
		}),
		X.on(`CPacketPlayerPosLook`, (e) => {
			if (
				isNaN(e.x) ||
				isNaN(e.y) ||
				isNaN(e.z) ||
				isNaN(e.yaw) ||
				isNaN(e.pitch)
			) {
				S.error(`Received invalid player position and look packet`);
				return;
			}
			Z.setPositionAndRotation(e.x, e.y, e.z, e.yaw, e.pitch),
				Z.motion.set(0, 0, 0),
				(OP.yaw = e.yaw),
				(OP.pitch = e.pitch),
				(OP.yawObject.rotation.y = e.yaw),
				(OP.pitchObject.rotation.x = e.pitch);
		}),
		X.on(`CPacketScreenFlash`, (e) => {
			xJ(e.color ?? 16777215, e.durationTicks ?? 20, e.maxAlpha ?? 1);
		}),
		X.on(`CPacketScriptCamera`, (e) => {
			let t = OP.WeAdpY,
				n = (e, t, n) =>
					e == null || t == null || n == null ? null : { x: e, y: t, z: n };
			Pie(
				{
					mode: e.mode,
					pos: n(e.x, e.y, e.z),
					yaw: e.yaw,
					pitch: e.pitch,
					lookAt: e.hasLookAt ? n(e.lookX, e.lookY, e.lookZ) : null,
					targetEntityId: e.targetEntityId ?? 0,
					distance: e.distance,
					height: e.height,
					keyframes: e.keyframes.map((e) => ({
						x: e.x,
						y: e.y,
						z: e.z,
						yaw: e.yaw,
						pitch: e.pitch,
						lookAt: e.hasLookAt ? n(e.lookX, e.lookY, e.lookZ) : null,
						timeMs: e.timeMs,
					})),
					loop: e.loop === !0,
					transitionMs: e.transitionMs ?? 0,
					fov: e.fov ?? 0,
					followFacing: e.followFacing,
				},
				performance.now(),
				{ x: t.x, y: t.y, z: t.z, yaw: OP.yaw, pitch: OP.pitch },
			);
		}),
		X.on(`CPacketScriptScreen`, (e) => {
			if (e.reset) {
				al(), ml.reset();
				return;
			}
			ml.applyScreen(e);
		}),
		X.on(`CPacketScriptDialogue`, (e) => {
			if (e.id === 0 || e.pages.length === 0) {
				ml.closeDialogue(e.id);
				return;
			}
			ml.openDialogue({
				id: e.id,
				speaker: e.speaker ?? ``,
				speakerColor: e.speakerColor ?? null,
				pages: e.pages.slice(0, 32),
				options: e.options.slice(0, 9),
				charsPerSecond: e.charsPerSecond ?? 40,
				voice: e.voice ?? `blip`,
				voicePitch: e.voicePitch ?? 1,
				dismissable: e.dismissable !== !1,
			});
		}),
		X.on(`CPacketApplyRecoil`, (e) => {
			let t = vJ.heldWeapon()?.followRecoil,
				n = t != null && t > 0 && t < 1 ? (1 - t) / t : 0;
			OP.applyRecoil(e.pitch ?? 0, e.yaw ?? 0, n);
		}),
		X.on(`CPacketWeather`, (t) => {
			let n = e.world;
			n &&
				((n.raining = t.raining ?? !1),
				(n.thundering = t.thundering ?? !1),
				t.rainStrength != null &&
					((n.rainingStrength = t.rainStrength),
					(n.prevRainingStrength = t.rainStrength)),
				t.thunderStrength != null &&
					((n.thunderingStrength = t.thunderStrength),
					(n.prevThunderingStrength = t.thunderStrength)));
		}),
		X.on(`CPacketLightningBolt`, (t) => {
			!e.world ||
				t.pos == null ||
				lQe(e.world, t.pos.x ?? 0, t.pos.y ?? 0, t.pos.z ?? 0);
		}),
		X.on(`CPacketPlayerPosition`, (e) => {
			Z.setPositionAndRotation(e.x, e.y, e.z, OP.yaw, OP.pitch),
				Z.motion.set(0, 0, 0);
		}),
		X.on(`CPacketPlayerList`, (t) => {
			e.playerList.handlePacket(t);
		}),
		X.on(`CPacketPlayerListPing`, (t) => {
			e.playerList.handlePingPacket(t);
		}),
		X.on(`CPacketPlayerListDelta`, (t) => {
			e.playerList.handleDeltaPacket(t);
		}),
		X.on(`CPacketLocalStorage`, (e) => {
			e.action === wV.REMOVE
				? localStorage.removeItem(e.key)
				: e.action === wV.SET &&
					e.value != null &&
					localStorage.setItem(e.key, e.value);
		}),
		X.on(`CPacketDisconnect`, (t) => {
			e.disconnect(t.reason);
		}),
		X.on(`CPacketBlockUpdate`, (t) => {
			e.world.handleBlockUpdate(t);
		}),
		X.on(`CPacketBlockAction`, (t) => {
			let n = I.fromProto(t.blockPos);
			e.world.getChunk(n) &&
				e.world.addBlockEvent(n, G.fromId(t.blockId), t.instrument, t.pitch);
		}),
		X.on(`CPacketBlockBreakAnim`, (t) => {
			let n = I.fromProto(t.location);
			e.world.getChunk(n) &&
				e.chunkRenderManager.chunkRenderWorkerManager.setDamagedBlock(
					n,
					t.stage,
				);
		}),
		X.on(`CPacketParticles`, (t) => {
			if (
				t.count == null ||
				t.speed == null ||
				t.xOffset == null ||
				t.yOffset == null ||
				t.zOffset == null ||
				t.x == null ||
				t.y == null ||
				t.z == null
			)
				return;
			let n = t.particleName;
			if (n != null && n !== ``) {
				if (t.count == 0) {
					let r = t.speed * t.xOffset,
						i = t.speed * t.yOffset,
						a = t.speed * t.zOffset;
					e.world.spawnCustomParticle(n, t.x, t.y, t.z, r, i, a);
				} else
					for (let r = 0; r < t.count; ++r) {
						let r = qt() * t.xOffset,
							i = qt() * t.yOffset,
							a = qt() * t.zOffset,
							o = qt() * t.speed,
							s = qt() * t.speed,
							c = qt() * t.speed;
						e.world.spawnCustomParticle(n, t.x + r, t.y + i, t.z + a, o, s, c);
					}
				return;
			}
			let r = L.getParticleFromId(t.particleId);
			if (t.count == 0) {
				let n = t.speed * t.xOffset,
					i = t.speed * t.yOffset,
					a = t.speed * t.zOffset;
				try {
					e.world.spawnParticle(
						r,
						t.x,
						t.y,
						t.z,
						n,
						i,
						a,
						...t.particleArguments,
					);
				} catch (e) {
					S.warn(`Could not spawn particle effect ` + r), S.error(e);
				}
			} else
				for (let n = 0; n < t.count; ++n) {
					let n = qt() * t.xOffset,
						i = qt() * t.yOffset,
						a = qt() * t.zOffset,
						o = qt() * t.speed,
						s = qt() * t.speed,
						c = qt() * t.speed;
					try {
						e.world.spawnParticle(
							r,
							t.x + n,
							t.y + i,
							t.z + a,
							o,
							s,
							c,
							...t.particleArguments,
						);
					} catch {
						S.warn(`Could not spawn particle effect ` + r);
						return;
					}
				}
		}),
		X.on(`CPacketAnimation`, (t) => {
			let n = e.world.entities.get(t.id);
			n != null &&
				(t.type == 0 || t.type == 3
					? n.mesh?.swingArm?.(+(t.type == 3))
					: t.type == 1 ||
						(t.type == 2
							? (Z.zmBHOGFZptub(!1, !1, !1), dY.displayGuiScreen(null))
							: t.type == 4
								? e.gameScene.effectRenderer.emitParticleAtEntity(
										e.world,
										n,
										L.CRIT,
									)
								: t.type == 5 &&
									e.gameScene.effectRenderer.emitParticleAtEntity(
										e.world,
										n,
										L.CRIT_MAGIC,
									)));
		}),
		X.on(`CPacketEmote`, (t) => {
			if (t.id === Z.id) {
				Z.applyServerEmote(t.emote);
				return;
			}
			let n = e.world.getEntityIncludingQueued(t.id);
			n instanceof pg && ((n.emote = t.emote), (n.emoteStartMs = Date.now()));
		}),
		X.on(`CPacketExplosion`, (t) => {
			t.playerPos != null &&
				((Z.motion.x += t.playerPos.x ?? 0),
				(Z.motion.y += t.playerPos.y ?? 0),
				(Z.motion.z += t.playerPos.z ?? 0),
				e.player.VAzREJTovTFwiVOLGLkuEu());
		}),
		X.on(`CPacketChangeServers`, (t) => {
			if (t.url != null) {
				if (
					((e.pendingTransferNotice = t.message ?? null),
					t.url === `lobby` || t.url === `title`)
				) {
					t.message && $t({ title: t.message, status: `info` }), e.disconnect();
					return;
				}
				aB.navigate(`/infoscreen/Loading...`),
					e.disconnect(),
					e.connect(t.url, !0, !0);
			}
		}),
		X.on(`CPacketScoreboard`, (t) => {
			(e.scoreboardLines = t.content.map((e) => e.columns)),
				(e.scoreboardTitle = t.title),
				(e.info.scoreboard = { title: t.title, content: e.scoreboardLines });
		}),
		X.on(`CPacketUpdateScoreboard`, (t) => {
			e.scoreboardLines[t.index] &&
				((e.scoreboardLines[t.index] = t.columns),
				(e.info.scoreboard = {
					title: e.scoreboardTitle,
					content: e.scoreboardLines,
				}));
		}),
		X.on(`CPacketTitle`, (t) => {
			e.info.title = { title: t.title, duration: t.duration, isOpen: !0 };
		}),
		X.on(`CPacketLeaderboard`, (t) => {
			if (e.world.leaderboards.has(t.id)) return;
			let n = new vQe();
			n.updateText([t.title].concat(t.content)),
				n.position.set(t.pos.x, t.pos.y, t.pos.z),
				n.textMesh.rotateY(t.yaw ?? 0),
				e.world.leaderboards.set(t.id, t),
				e.world.leaderboardToMesh.set(t.id, n),
				e.gameScene.leaderboardMeshes.add(n);
		}),
		X.on(`CPacketUpdateLeaderboard`, (t) => {
			if (!e.world.leaderboards.has(t.id)) return;
			let n = e.world.leaderboards.get(t.id),
				r = e.world.leaderboardToMesh.get(t.id);
			(n.content = t.content), r.updateText([n.title].concat(t.content));
		}),
		X.on(`CPacketSpectate`, (t) => {
			t.id != null && t.id !== Z.id
				? (Z.spectatingEntityId !== t.id && Z.startSpectating(t.id),
					t.heldSlot != null &&
						((Z.inventory.currentItem = t.heldSlot),
						(e.info.selectedSlot = t.heldSlot)))
				: Z.stopSpectating();
		}),
		X.on(`CPacketUseBed`, (e) => {
			if (!(e.id == null || e.bedPos == null) && e.id === Z.id) {
				let t = I.fromProto(e.bedPos);
				Z.usIEkGbY(t), dY.displayGuiScreen(new yQe());
			}
		}),
		X.on(`CPacketQueueNext`, (t) => {
			e.queue(t.minigameId, JSON.parse(t.minigameConfig), !0);
		}),
		X.on(`CPacketSpawnExperienceOrb`, (t) => {
			if (
				t.id == null ||
				t.x == null ||
				t.y == null ||
				t.z == null ||
				t.xpValue == null
			)
				return;
			let n = new dp(e.world, t.x / 32, t.y / 32, t.z / 32, t.xpValue);
			(n.serverPos.x = t.x),
				(n.serverPos.y = t.y),
				(n.serverPos.z = t.z),
				(n.yaw = 0),
				(n.pitch = 0),
				(n.id = t.id),
				(n.mesh = new _Qe(n)),
				e.world.spawnEntityInWorld(n);
		}),
		X.on(`CPacketSetExperience`, (t) => {
			t.experience == null ||
				t.experienceTotal == null ||
				t.level == null ||
				(Z.ymyiVZjJXq(t.experience, t.experienceTotal, t.level),
				(e.info.xp = {
					experience: t.experience,
					experienceTotal: t.experienceTotal,
					experienceLevel: t.level,
				}));
		}),
		X.on(`CPacketOpenShop`, (t) => {
			vJ.onStoppedUsingItem(Z),
				(pz.event = -1),
				(vJ.rightClick = !1),
				t.type
					? e.info.menus.open(`inventory`, t.type)
					: e.info.menus.close(`inventory`),
				EB();
		}),
		X.on(`CPacketShopProperties`, (t) => {
			let n = {};
			t.properties.forEach((e) => {
				e.name == null || e.value == null || (n[e.name] = e.value);
			}),
				(e.info.shopProperties = n);
		}),
		X.on(`CPacketEntityProperties`, (t) => {
			let n;
			if (
				((n = e.world.entities.get(t.id)),
				Z.id == t.id && (n = Z),
				!n || !(n instanceof vp))
			)
				return;
			let r = n.getAttributeMap(),
				i = Z.id == t.id,
				a = vp.sprintingSpeedBoostModifier.getName();
			for (let e of t.data) {
				let t = r.zcCIuUxDQMxEynnsxkKxnTrLHd(e.id);
				(t ??= r.registerAttribute(new kf(null, e.id, 0, 0, Number.MAX_VALUE))),
					t.setBaseValue(e.value),
					t.bUDHjArKXWWUkbDGdx();
				let n = i && e.id == `generic.movementSpeed`;
				for (let r of e.modifiers) {
					if (n && r.id == a) continue;
					let e = new Kd(
						r.id,
						`Unknown synced attribute modifier`,
						r.amount,
						r.operation,
					);
					t.applyModifier(e);
				}
				n && Z.isSprinting() && t.applyModifier(vp.sprintingSpeedBoostModifier);
			}
		});
	let t;
	X.on(`disconnect`, () => clearInterval(t)),
		X.on(`CPacketEntityEffect`, (n) => {
			let r;
			if (
				((r = e.world.entities.get(n.id)),
				Z.id == n.id && (r = Z),
				!r || !(r instanceof vp))
			)
				return;
			let i = new Jd(n.effectId, n.duration, n.amplifier, !1, n.hideParticles);
			i.setPotionDurationMax(n.duration === 32767),
				i.setColor(n.color),
				r.addPotionEffect(i),
				(e.info.effectsUpdate += 1),
				clearInterval(t),
				(t = setInterval(() => {
					e.info.effectsUpdate += 1;
				}, 1e3));
		}),
		X.on(`CPacketRemoveEntityEffect`, (n) => {
			let r;
			(r = e.world.entities.get(n.id)),
				Z.id == n.id && (r = Z),
				r &&
					r instanceof vp &&
					(r.avuCDzkhQjOjkDsVnjVdBrfu(n.effectId),
					r.activePotionsMap.size === 0 && clearInterval(t),
					(e.info.effectsUpdate += 1));
		}),
		X.on(`CPacketServerInfo`, (t) => {
			e.serverInfo.handlePacket(t), qX(e);
		}),
		X.on(`CPacketScriptData`, (t) => {
			e.info.scriptData = {
				enabled: t.enabled,
				disabledReason: t.disabledReason ?? null,
				readOnly: t.readOnly ?? !1,
				maxTotalSourceBytes: t.maxTotalSourceBytes ?? 0,
				maxScripts: t.maxScripts ?? 0,
				scripts: t.scripts.map((e) => ({
					name: e.name,
					source: e.source,
					updatedBy: e.updatedBy ?? null,
					loadError: e.loadError ?? null,
					enabled: e.enabled ?? !0,
					disabledReason: e.disabledReason ?? null,
					versions: e.versions.map((e) => ({
						id: Number(e.id),
						by: e.by,
						size: e.size,
					})),
					folder: e.folder || null,
				})),
				folders: t.folders,
				availableMods: t.availableMods.map((e) => ({
					id: e.id,
					name: e.name,
					description: e.description,
					itemCount: e.itemCount ?? 0,
					installed: e.installed ?? !1,
				})),
			};
			let n = e.info.pendingScriptUi;
			e.info.pendingScriptUi = null;
			let r = e.info.menus.isOpen(`scriptEditor`),
				i = e.info.menus.isOpen(`modsBrowser`);
			!r &&
				!i &&
				(e.info.menus.close(`escapeMenu`),
				e.info.menus.open(n === `mods` ? `modsBrowser` : `scriptEditor`),
				EB());
		}),
		X.on(`CPacketScriptVersion`, (e) => {
			bQe(e.name, Number(e.versionId), e.source);
		}),
		X.on(`CPacketScriptLog`, (t) => {
			t.clear && e.info.scriptLogs.splice(0);
			for (let n of t.entries)
				e.info.scriptLogs.push({
					level: n.level,
					message: n.message,
					stack: n.stack ?? null,
					tick: Number(n.tick ?? 0),
					timestamp: Number(n.timestamp ?? 0),
				});
			e.info.scriptLogs.length > 200 &&
				e.info.scriptLogs.splice(0, e.info.scriptLogs.length - 200);
		}),
		X.on(`CPacketUpdateCommandBlock`, (t) => {
			let n = I.fromProto(t.pos),
				r = e.world.getTileEntity(n);
			t.command
				? r instanceof qb &&
					(r.getCommandBlockLogic().setCommand(t.command, 0),
					r.getCommandBlockLogic().setRepeat(t.repeat))
				: t.commands &&
					r instanceof qb &&
					(r.getCommandBlockLogic().setCommands(t.commands),
					r.getCommandBlockLogic().setRepeat(t.repeat));
		}),
		X.on(`CPacketEntityAttach`, (t) => {
			let n = e.world.entities.get(t.entity),
				r = Number(t.vehicle),
				i = e.world.entities.get(r) ?? null;
			if (t.leash === 0) {
				if (
					(t.entity == Z.id
						? ((n = Z),
							i instanceof m_
								? (Z.ridingEntity !== i && e.info.boatExitHintNonce++,
									i.WrmiKljXqMYYqw(!1))
								: Z.ridingEntity instanceof m_ &&
									Z.ridingEntity.WrmiKljXqMYYqw(!0),
							Z.ridingEntity instanceof D_ &&
								Z.ridingEntity.VDgHEiyvtigQqPncC(!1),
							i instanceof D_ && i.VDgHEiyvtigQqPncC(!0),
							Z.ridingEntity instanceof _m &&
								Z.ridingEntity !== i &&
								(Z.ridingEntity.localDriven = !1),
							i instanceof _m && (i.localDriven = !0))
						: i instanceof m_ && i.WrmiKljXqMYYqw(!0),
					n == null)
				)
					return;
				n.mountEntity(i);
			}
		}),
		X.on(`CPacketServerMetadata`, (t) => {
			e.serverInfo.handleMetadataUpdate(t);
		}),
		X.on(`CPacketTimeUpdate`, (t) => {
			(e.world.totalTime = t.totalTime), (e.world.worldTime = t.worldTime);
		}),
		X.on(`CPacketModContent`, (t) => {
			let n = [];
			for (let e of t.items)
				try {
					n.push({ id: e.id, def: JSON.parse(e.defJson) });
				} catch (t) {
					S.error(
						`CPacketModContent: unparseable def for dynamic item id ${e.id}`,
						t,
					);
				}
			kle(n, (e) => S.error(`CPacketModContent: rejected dynamic item def`, e)),
				jle(
					t.controls.map((e) => ({
						key: e.key,
						channel: e.channel,
						label: e.label,
						initial: e.initial ?? !1,
					})),
				);
			try {
				Zce(
					t.slots.map((e) => ({ index: e.index, def: JSON.parse(e.defJson) })),
					(e) => S.error(`CPacketModContent: rejected dynamic slot def`, e),
				),
					e.player &&
						(e.player.inventory.resizeExtra(fh()),
						e.player.inventoryContainer.ensureExtraSlots());
			} catch (e) {
				S.error(`CPacketModContent: dynamic slot sync failed`, e);
			}
			let r = (e) => PXe(e, X.serverBaseUrl);
			VPe(Object.fromEntries(t.sprites.map((e) => [e.key, r(e.url)]))),
				Xse(
					Object.fromEntries(
						t.sprites
							.filter((e) => e.size != null && e.size > 16)
							.map((e) => [e.key, e.size]),
					),
				),
				see(Object.fromEntries(t.sounds.map((e) => [e.key, r(e.url)])));
			try {
				jde(t.projectiles.map((e) => JSON.parse(e.defJson)));
			} catch (e) {
				S.error(`CPacketModContent: dynamic projectile sync failed`, e);
			}
			try {
				let e = t.particles.map((e) => JSON.parse(e.defJson));
				wXe(e),
					Y.setDynamicParticleTextures(
						e
							.filter(
								(e) =>
									typeof e?.name == `string` && typeof e?.texture == `string`,
							)
							.map((e) => ({ name: e.name, url: r(e.texture) })),
					);
			} catch (e) {
				S.error(`CPacketModContent: dynamic particle sync failed`, e);
			}
			try {
				hde(
					t.entities.map((e) => JSON.parse(e.defJson)),
					(e) => S.error(`CPacketModContent: rejected dynamic entity def`, e),
				);
			} catch (e) {
				S.error(`CPacketModContent: dynamic entity sync failed`, e);
			}
			Promise.all(
				av().map((e) =>
					Y.skinManager.loadSkinFromUrl(
						PI(e.name),
						r(e.texture),
						e.textureSize ?? 64,
					),
				),
			).then(() => {
				let t = (e) => {
					e instanceof uv && e.mesh?.recreate();
				};
				e.world.entities.forEach(t), e.world.entitySpawnQueue.forEach(t);
			});
			let i = t.blocks
					.map((e) => `${e.id}:${e.stateId}:${e.itemId ?? ``}:${e.defJson}`)
					.join(`
`),
				a = i !== e2;
			(e2 = i), xR();
			let o = t.blocks.map((e) => ({
				id: e.id,
				stateId: e.stateId,
				def: JSON.parse(e.defJson),
				itemId: e.itemId,
			}));
			try {
				o1(o);
			} catch (e) {
				S.error(`CPacketModContent: dynamic block sync failed`, e);
			}
			t.blocks.length > 0 &&
				a &&
				(e.chunkRenderManager.chunkRenderWorkerManager.sendModBlocks(
					o.map((e) => ({ id: e.id, stateId: e.stateId, def: e.def })),
					vR(),
					Fp(),
				),
				e.inGame() && e.chunkRenderManager.reload());
			let s = HPe();
			s > 0 && e.info.beginModSpriteLoad(s);
			let c = setTimeout(() => e.info.endModSpriteLoad(), 8e3);
			Y.refreshDynamicSprites((t, n) => e.info.setModSpriteProgress(t, n))
				.then((n) => {
					if (n && o.length > 0) {
						let n = t.blocks.map((e) => ({
							id: e.id,
							stateId: e.stateId,
							def: JSON.parse(e.defJson),
							itemId: e.itemId,
						}));
						try {
							o1(n);
						} catch (e) {
							S.error(
								`CPacketModContent: dynamic block re-sync after sprite realloc failed`,
								e,
							);
						}
						e.chunkRenderManager.chunkRenderWorkerManager.sendModBlocks(
							n.map((e) => ({ id: e.id, stateId: e.stateId, def: e.def })),
							vR(),
							Fp(),
						),
							e.inGame() && e.chunkRenderManager.reload();
					}
					eQ(),
						tQ.bumpEpoch(),
						Rqe(),
						clearTimeout(c),
						e.info.endModSpriteLoad();
				})
				.catch(() => {
					clearTimeout(c), e.info.endModSpriteLoad();
				}),
				t.armor.length > 0 &&
					Promise.all(
						t.armor.map((e) =>
							Y.skinManager.ElbmJpqvC(
								e.key,
								r(e.layer1Url),
								e.layer2Url ? r(e.layer2Url) : void 0,
							),
						),
					).then(() => {
						Y.skinManager.armorVersion++, eQ();
					}),
				e.info.modContentUpdated();
		}),
		X.on(`CPacketDownloadSchematic`, (t) => {
			try {
				let n = new Blob([t.data], { type: `application/octet-stream` }),
					r = URL.createObjectURL(n),
					i = document.createElement(`a`);
				(i.href = r),
					(i.download = t.name),
					document.body.appendChild(i),
					i.click(),
					document.body.removeChild(i),
					URL.revokeObjectURL(r),
					e.chat.addChat({ text: `Saved ${t.name}`, color: `lime` });
			} catch (t) {
				console.error(`[schematic] failed to download export`, t),
					e.chat.addChat({
						text: `Failed to download the schematic export.`,
						color: `red`,
					});
			}
		}),
		X.on(`CPacketReplayState`, (t) => {
			e.info.replayState = {
				playheadMs: t.playheadMs ?? 0,
				durationMs: t.durationMs ?? 0,
				playing: t.playing ?? !1,
				speed: t.speed ?? 1,
				seeking: t.seeking ?? !1,
			};
		});
}
function t2(e, t, n, r) {
	return new (n ||= Promise)(function (i, a) {
		function o(e) {
			try {
				c(r.next(e));
			} catch (e) {
				a(e);
			}
		}
		function s(e) {
			try {
				c(r.throw(e));
			} catch (e) {
				a(e);
			}
		}
		function c(e) {
			var t;
			e.done
				? i(e.value)
				: ((t = e.value),
					t instanceof n
						? t
						: new n(function (e) {
								e(t);
							})).then(o, s);
		}
		c((r = r.apply(e, t || [])).next());
	});
}
var PQe =
	`geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.google swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543`.split(
		`.`,
	);
function n2(e) {
	return (e = e
		.toLowerCase()
		.replace(/^angle ?\((.+)\)*$/, `$1`)
		.replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g, ``)
		.replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/, `$1`));
}
var r2 = typeof window > `u`,
	i2 = (() => {
		if (r2) return;
		let { userAgent: e, platform: t, maxTouchPoints: n } = window.navigator,
			r = /(iphone|ipod|ipad)/i.test(e),
			i = t === `iPad` || (t === `MacIntel` && n > 0 && !window.MSStream);
		return {
			isIpad: i,
			isMobile: /android/i.test(e) || r || i,
			isSafari12: /Version\/12.+Safari/.test(e),
		};
	})();
function FQe(e, t, n) {
	if (!n) return [t];
	let r = (function (e) {
			let t = e.createShader(35633),
				n = e.createShader(35632),
				r = e.createProgram();
			if (!(n && t && r)) return;
			e.shaderSource(
				t,
				`
    precision highp float;
    attribute vec3 aPosition;
    varying float vvv;
    void main() {
      vvv = 0.31622776601683794;
      gl_Position = vec4(aPosition, 1.0);
    }
  `,
			),
				e.shaderSource(
					n,
					`
    precision highp float;
    varying float vvv;
    void main() {
      vec4 enc = vec4(1.0, 255.0, 65025.0, 16581375.0) * vvv;
      enc = fract(enc);
      enc -= enc.yzww * vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0, 0.0);
      gl_FragColor = enc;
    }
  `,
				),
				e.compileShader(t),
				e.compileShader(n),
				e.attachShader(r, t),
				e.attachShader(r, n),
				e.linkProgram(r),
				e.detachShader(r, t),
				e.detachShader(r, n),
				e.deleteShader(t),
				e.deleteShader(n),
				e.useProgram(r);
			let i = e.createBuffer();
			e.bindBuffer(34962, i),
				e.bufferData(
					34962,
					new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]),
					35044,
				);
			let a = e.getAttribLocation(r, `aPosition`);
			e.vertexAttribPointer(a, 3, 5126, !1, 0, 0),
				e.enableVertexAttribArray(a),
				e.clearColor(1, 1, 1, 1),
				e.clear(16384),
				e.viewport(0, 0, 1, 1),
				e.drawArrays(4, 0, 3);
			let o = new Uint8Array(4);
			return (
				e.readPixels(0, 0, 1, 1, 6408, 5121, o),
				e.deleteProgram(r),
				e.deleteBuffer(i),
				o.join(``)
			);
		})(e),
		i = `801621810`,
		a = `8016218135`,
		o = `80162181161`,
		s = i2?.isIpad
			? [
					[`a7`, o, 12],
					[`a8`, a, 15],
					[`a8x`, a, 15],
					[`a9`, a, 15],
					[`a9x`, a, 15],
					[`a10`, a, 15],
					[`a10x`, a, 15],
					[`a12`, i, 15],
					[`a12x`, i, 15],
					[`a12z`, i, 15],
					[`a14`, i, 15],
					[`m1`, i, 15],
				]
			: [
					[`a7`, o, 12],
					[`a8`, a, 12],
					[`a9`, a, 15],
					[`a10`, a, 15],
					[`a11`, i, 15],
					[`a12`, i, 15],
					[`a13`, i, 15],
					[`a14`, i, 15],
				],
		c;
	return (
		r === `80162181255`
			? (c = s.filter(([, , e]) => e >= 14))
			: ((c = s.filter(([, e]) => e === r)), c.length || (c = s)),
		c.map(([e]) => `apple ${e} gpu`)
	);
}
var a2 = [],
	o2 = [];
function IQe(e, t) {
	if (e === t) return 0;
	let n = e;
	e.length > t.length && ((e = t), (t = n));
	let r = e.length,
		i = t.length;
	for (; r > 0 && e.charCodeAt(~-r) === t.charCodeAt(~-i); ) r--, i--;
	let a,
		o = 0;
	for (; o < r && e.charCodeAt(o) === t.charCodeAt(o); ) o++;
	if (((r -= o), (i -= o), r === 0)) return i;
	let s,
		c,
		l = 0,
		u = 0,
		d = 0;
	for (; u < r; ) (o2[u] = e.charCodeAt(o + u)), (a2[u] = ++u);
	for (; d < i; )
		for (a = t.charCodeAt(o + d), s = d++, l = d, u = 0; u < r; u++)
			(c = a === o2[u] ? s : s + 1),
				(s = a2[u]),
				(l = a2[u] = s > l ? (c > l ? l + 1 : c) : c > s ? s + 1 : c);
	return l;
}
function LQe(e) {
	return e != null;
}
var s2 = class extends Error {
		constructor(e) {
			super(e), Object.setPrototypeOf(this, new.target.prototype);
		}
	},
	RQe = ({
		mobileTiers: e = [0, 15, 30, 60],
		desktopTiers: t = [0, 15, 30, 60],
		override: n = {},
		glContext: r,
		failIfMajorPerformanceCaveat: i = !1,
		benchmarksURL: a = `https://unpkg.com/detect-gpu@4.0.50/dist/benchmarks`,
	} = {}) =>
		t2(void 0, void 0, void 0, function* () {
			let o = {};
			if (r2) return { tier: 0, type: `SSR` };
			let {
					isIpad: s = !!i2?.isIpad,
					isMobile: c = !!i2?.isMobile,
					screenSize: l = window.screen,
					loadBenchmarks: u = (e) =>
						t2(void 0, void 0, void 0, function* () {
							let t = yield fetch(`${a}/${e}`).then((e) => e.json());
							if (parseInt(t.shift().split(`.`)[0], 10) < 4)
								throw new s2(
									`Detect GPU benchmark data is out of date. Please update to version 4x`,
								);
							return t;
						}),
				} = n,
				{ renderer: d } = n,
				f = (e, t, n, r, i) => ({
					device: i,
					fps: r,
					gpu: n,
					isMobile: c,
					tier: e,
					type: t,
				}),
				p,
				m = ``;
			if (d) (d = n2(d)), (p = [d]);
			else {
				let e =
					r ||
					(function (e, t = !1) {
						let n = {
							alpha: !1,
							antialias: !1,
							depth: !1,
							failIfMajorPerformanceCaveat: t,
							powerPreference: `high-performance`,
							stencil: !1,
						};
						e && delete n.powerPreference;
						let r = window.document.createElement(`canvas`);
						return (
							(r.getContext(`webgl`, n) ||
								r.getContext(`experimental-webgl`, n)) ??
							void 0
						);
					})(i2?.isSafari12, i);
				if (!e) return f(0, `WEBGL_UNSUPPORTED`);
				let t = e.getExtension(`WEBGL_debug_renderer_info`);
				if ((t && (d = e.getParameter(t.UNMASKED_RENDERER_WEBGL)), !d))
					return f(1, `FALLBACK`);
				(m = d),
					(d = n2(d)),
					(p = (function (e, t, n) {
						return t === `apple gpu` ? FQe(e, t, n) : [t];
					})(e, d, c));
			}
			let h = (yield Promise.all(
				p.map(function (e) {
					return t2(this, void 0, void 0, function* () {
						let t = ((e) => {
							let t = c
								? [`adreno`, `apple`, `mali-t`, `mali`, `nvidia`, `powervr`]
								: [`intel`, `apple`, `amd`, `radeon`, `nvidia`, `geforce`];
							for (let n of t) if (e.includes(n)) return n;
						})(e);
						if (!t) return;
						let n = `${c ? `m` : `d`}-${t}${s ? `-ipad` : ``}.json`,
							r = (o[n] = o[n] ?? u(n)),
							i;
						try {
							i = yield r;
						} catch (e) {
							if (e instanceof s2) throw e;
							return;
						}
						let a = (function (e) {
								return (
									(
										(e = e.replace(/\([^)]+\)/, ``)).match(/\d+/) ||
										e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g)
									)
										?.join(``)
										.replace(/\W|amd/g, ``) ?? ``
								);
							})(e),
							d = i.filter(([, e]) => e === a);
						d.length || (d = i.filter(([t]) => t.includes(e)));
						let f = d.length;
						if (f === 0) return;
						let p,
							[m, , , h] =
								f > 1
									? d
											.map((t) => [t, IQe(e, t[0])])
											.sort(([, e], [, t]) => e - t)[0][0]
									: d[0],
							g = Number.MAX_VALUE,
							{ devicePixelRatio: _ } = window,
							v = l.width * _ * l.height * _;
						for (let e of h) {
							let [t, n] = e,
								r = t * n,
								i = Math.abs(v - r);
							i < g && ((g = i), (p = e));
						}
						if (!p) return;
						let [, , y, b] = p;
						return [g, y, m, b];
					});
				}),
			))
				.filter(LQe)
				.sort(([e = Number.MAX_VALUE, t], [n = Number.MAX_VALUE, r]) =>
					e === n ? t - r : e - n,
				);
			if (!h.length) {
				let e = PQe.find((e) => d.includes(e));
				return e ? f(0, `BLOCKLISTED`, e) : f(1, `FALLBACK`, `${d} (${m})`);
			}
			let [, g, _, v] = h[0];
			if (g === -1) return f(0, `BLOCKLISTED`, _, g, v);
			let y = c ? e : t,
				b = 0;
			for (let e = 0; e < y.length; e++) g >= y[e] && (b = e);
			return f(b, `BENCHMARK`, _, g, v);
		}),
	c2 = null;
function l2() {
	return (
		(c2 ||= RQe().catch(
			(e) => (
				S.warn(`GPU tier detection failed; falling back to tier 1`, e),
				{ tier: 1, type: `FALLBACK` }
			),
		)),
		c2
	);
}
var u2 = [`low`, `medium`, `high`, `ultra`, `epic`],
	zQe = new Set([`survival`, `planets`]),
	d2 = {
		renderDistance: 3,
		particles: 0,
		entities: `Fastest`,
		lighting: `Fast`,
	},
	f2 = {
		resolution: T.resolution,
		renderDistance: T.renderDistance,
		particles: T.particles,
		inventoryParticles: T.inventoryParticles,
		lighting: T.lighting,
		coloredLighting: T.coloredLighting,
		dynamicLighting: T.dynamicLighting,
		globalIllumination: T.globalIllumination,
		clouds: T.clouds,
		stars: T.stars,
		atmosphericSky: T.atmosphericSky,
		grassWave: T.grassWave,
		fastRender: T.fastRender,
		entities: T.entities,
		godRays: T.godRays,
		bloom: T.bloom,
		eyeAdaptation: T.eyeAdaptation,
		waterShaders: T.waterShaders,
		shadows: T.shadows,
		volumetricFog: T.volumetricFog,
		emissiveFogGlow: T.emissiveFogGlow,
		motionBlur: T.motionBlur,
	},
	p2 = Object.keys(f2),
	m2 = p2.map((e) => f2[e]),
	h2 = {
		low: {
			resolution: 75,
			renderDistance: 3,
			particles: 0,
			inventoryParticles: !1,
			lighting: `Classic`,
			coloredLighting: !1,
			dynamicLighting: !1,
			globalIllumination: `Off`,
			clouds: `None`,
			stars: !1,
			atmosphericSky: !1,
			grassWave: !1,
			fastRender: !0,
			entities: `Fastest`,
			godRays: `Off`,
			bloom: 0,
			eyeAdaptation: 0,
			waterShaders: !1,
			shadows: `None`,
			volumetricFog: !1,
			emissiveFogGlow: !1,
			motionBlur: !1,
		},
		medium: {
			resolution: 100,
			renderDistance: 5,
			particles: 20,
			inventoryParticles: !0,
			lighting: `Fancy`,
			coloredLighting: !0,
			dynamicLighting: !1,
			globalIllumination: `Off`,
			clouds: `Fast`,
			stars: !0,
			atmosphericSky: !1,
			grassWave: !0,
			fastRender: !1,
			entities: `Fast`,
			godRays: `Off`,
			bloom: 0,
			eyeAdaptation: 0,
			waterShaders: !1,
			shadows: `None`,
			volumetricFog: !1,
			emissiveFogGlow: !1,
			motionBlur: !1,
		},
		high: {
			resolution: 100,
			renderDistance: 5,
			particles: 60,
			inventoryParticles: !0,
			lighting: `Fancy`,
			coloredLighting: !0,
			dynamicLighting: !0,
			globalIllumination: `Low`,
			clouds: `Fast`,
			stars: !0,
			atmosphericSky: !0,
			grassWave: !0,
			fastRender: !1,
			entities: `Normal`,
			godRays: `Medium`,
			bloom: 0,
			eyeAdaptation: 70,
			waterShaders: !0,
			shadows: `Low`,
			volumetricFog: !1,
			emissiveFogGlow: !1,
			motionBlur: !1,
		},
		ultra: {
			resolution: 100,
			renderDistance: 5,
			particles: 100,
			inventoryParticles: !0,
			lighting: `Fancy`,
			coloredLighting: !0,
			dynamicLighting: !0,
			globalIllumination: `Medium`,
			clouds: `Fancy`,
			stars: !0,
			atmosphericSky: !0,
			grassWave: !0,
			fastRender: !1,
			entities: `Normal`,
			godRays: `High`,
			bloom: 100,
			eyeAdaptation: 70,
			waterShaders: !0,
			shadows: `High`,
			volumetricFog: !0,
			emissiveFogGlow: !0,
			motionBlur: !0,
		},
		epic: {
			resolution: 200,
			renderDistance: 5,
			particles: 100,
			inventoryParticles: !0,
			lighting: `Fancy`,
			coloredLighting: !0,
			dynamicLighting: !0,
			globalIllumination: `High`,
			clouds: `Fancy`,
			stars: !0,
			atmosphericSky: !0,
			grassWave: !0,
			fastRender: !1,
			entities: `Normal`,
			godRays: `High`,
			bloom: 100,
			eyeAdaptation: 100,
			waterShaders: !0,
			shadows: `High`,
			volumetricFog: !0,
			emissiveFogGlow: !0,
			motionBlur: !0,
		},
	};
function g2(e, t = s()) {
	let n = { ...h2[e] };
	return e === `medium` && t && Object.assign(n, d2), n;
}
function _2(e) {
	let t = g2(e);
	for (let e of p2) f2[e].value = t[e];
}
function BQe(e) {
	return !!e && zQe.has(e);
}
function VQe(e) {
	if (
		!BQe(e.category) ||
		(!e.isMobile && !e.isChromeOS) ||
		T.heavyWorldGraphicsClamped.value
	)
		return { changed: !1, changedRenderDistance: !1, changedKeys: [] };
	T.heavyWorldGraphicsClamped.value = !0;
	let t = [],
		n = !1;
	return (
		T.renderDistance.value > d2.renderDistance &&
			((T.renderDistance.value = d2.renderDistance),
			t.push(`renderDistance`),
			(n = !0)),
		T.particles.value > d2.particles &&
			((T.particles.value = d2.particles), t.push(`particles`)),
		T.entities.value !== d2.entities &&
			((T.entities.value = d2.entities), t.push(`entities`)),
		T.acrylicEffect.value &&
			((T.acrylicEffect.value = !1), t.push(`acrylicEffect`)),
		{ changed: t.length > 0, changedRenderDistance: n, changedKeys: t }
	);
}
var v2 = { high: 7, ultra: 8, epic: 8 };
function HQe() {
	for (let e of Object.keys(v2)) {
		if (T.renderDistance.value !== v2[e]) continue;
		let t = h2[e];
		if (p2.every((e) => e === `renderDistance` || f2[e].value === t[e])) {
			T.renderDistance.value = t.renderDistance;
			return;
		}
	}
}
function UQe() {
	if (!T.inventoryParticles.value) return;
	let e = h2.low;
	p2.every((t) => t === `inventoryParticles` || f2[t].value === e[t]) &&
		(T.inventoryParticles.value = !1);
}
function WQe(e = s()) {
	if (
		T.lightingPresetsMigrated.value ||
		((T.lightingPresetsMigrated.value = !0), T.coloredLighting.value)
	)
		return !1;
	for (let t of u2) {
		let n = g2(t, e),
			r = t === `medium` ? `Fast` : n.lighting;
		if (
			T.lighting.value !== r ||
			!p2.every(
				(e) =>
					e === `lighting` || e === `coloredLighting` || f2[e].value === n[e],
			)
		)
			continue;
		let i =
			n.coloredLighting !== T.coloredLighting.value ||
			n.lighting !== T.lighting.value;
		return (
			(T.coloredLighting.value = n.coloredLighting),
			(T.lighting.value = n.lighting),
			i
		);
	}
	return !1;
}
function GQe(e = s()) {
	return !e ||
		T.acrylicConstrainedDeviceMigrated.value ||
		((T.acrylicConstrainedDeviceMigrated.value = !0), !T.acrylicEffect.value)
		? !1
		: ((T.acrylicEffect.value = !1), !0);
}
function y2() {
	for (let e of u2) {
		let t = h2[e];
		if (p2.every((e) => f2[e].value === t[e])) return e;
	}
	return null;
}
function KQe() {
	return m2.every((e) => e.isDefault());
}
var qQe = [
	{
		label: `Disabled shadows and lighting effects`,
		keys: [
			`shadows`,
			`globalIllumination`,
			`volumetricFog`,
			`emissiveFogGlow`,
			`motionBlur`,
			`waterShaders`,
			`godRays`,
			`bloom`,
			`eyeAdaptation`,
		],
	},
	{ label: `Reduced render distance`, keys: [`renderDistance`] },
	{
		label: `Lowered resolution and particles`,
		keys: [`resolution`, `particles`, `inventoryParticles`],
	},
	{
		label: `Simplified sky and foliage`,
		keys: [`clouds`, `atmosphericSky`, `stars`, `grassWave`],
	},
	{
		label: `Lowered lighting and render quality`,
		keys: [
			`lighting`,
			`coloredLighting`,
			`dynamicLighting`,
			`fastRender`,
			`entities`,
		],
	},
];
function b2() {
	if (T.acrylicEffect.value)
		return (
			(T.acrylicEffect.value = !1),
			{ label: `Disabled UI blur`, changedKeys: [], changedRenderDistance: !1 }
		);
	let e = h2.low;
	for (let t of qQe) {
		let n = t.keys.filter((t) => f2[t].value !== e[t]);
		if (n.length !== 0) {
			for (let t of n) f2[t].value = e[t];
			return {
				label: t.label,
				changedKeys: n,
				changedRenderDistance: n.includes(`renderDistance`),
			};
		}
	}
	return null;
}
function x2() {
	if (T.acrylicEffect.value) return !0;
	let e = h2.low;
	return p2.some((t) => f2[t].value !== e[t]);
}
function JQe(e) {
	return (
		m2.forEach((t) => t.onChange(e)),
		() => m2.forEach((t) => t.removeOnChange(e))
	);
}
var YQe =
	/(rtx\s*(20[789]0|30[6789]0|40[6789]0|50[6789]0))|(gtx\s*(1070|1080))|titan|(rx\s*(6[789]00|7[6789]00|9070))|radeon\s*vii|(apple\s*m\d+\s*(pro|max|ultra))/;
function XQe(e, t = {}) {
	if (e.type === `WEBGL_UNSUPPORTED` || e.type === `BLOCKLISTED`) return `low`;
	let n = (e.gpu ?? ``).toLowerCase(),
		r = YQe.test(n);
	return e.isMobile || t.isChromeOS
		? e.tier >= 3 || r
			? `medium`
			: `low`
		: r || e.tier >= 3
			? `high`
			: e.tier === 2
				? `medium`
				: `low`;
}
async function S2() {
	return XQe(await l2(), { isChromeOS: Rt(navigator.userAgent) });
}
var C2 = /^[A-Za-z0-9_]{1,32}$/;
function ZQe(e) {
	return `${window.location.origin}/?friend=${encodeURIComponent(e)}`;
}
function QQe(e, t) {
	let n = e.match(/^\/friend\/([^/?#]+)\/?$/)?.[1] ?? t.get(`friend`);
	if (n == null) return null;
	try {
		n = decodeURIComponent(n);
	} catch {
		return null;
	}
	return C2.test(n) ? n : null;
}
var w2 = `friendLinkTarget`,
	T2 = new (class {
		username = null;
		constructor() {
			hc(this);
		}
		open(e) {
			this.username = e;
			try {
				sessionStorage.setItem(w2, e);
			} catch {}
		}
		close() {
			this.username = null;
			try {
				sessionStorage.removeItem(w2);
			} catch {}
		}
		restorePending() {
			try {
				let e = sessionStorage.getItem(w2);
				e && C2.test(e) && (this.username = e);
			} catch {}
		}
	})();
function $Qe(e = {}) {
	let { nonce: t, onScriptLoadSuccess: n, onScriptLoadError: r } = e,
		[i, a] = (0, k.useState)(!1),
		o = (0, k.useRef)(n);
	o.current = n;
	let s = (0, k.useRef)(r);
	return (
		(s.current = r),
		(0, k.useEffect)(() => {
			let e = document.createElement(`script`);
			return (
				(e.src = `https://accounts.google.com/gsi/client`),
				(e.async = !0),
				(e.defer = !0),
				(e.nonce = t),
				(e.onload = () => {
					var e;
					a(!0), (e = o.current) == null || e.call(o);
				}),
				(e.onerror = () => {
					var e;
					a(!1), (e = s.current) == null || e.call(s);
				}),
				document.body.appendChild(e),
				() => {
					document.body.removeChild(e);
				}
			);
		}, [t]),
		i
	);
}
var E2 = (0, k.createContext)(null);
function e$e({
	clientId: e,
	nonce: t,
	onScriptLoadSuccess: n,
	onScriptLoadError: r,
	children: i,
}) {
	let a = $Qe({ nonce: t, onScriptLoadSuccess: n, onScriptLoadError: r }),
		o = (0, k.useMemo)(
			() => ({ clientId: e, scriptLoadedSuccessfully: a }),
			[e, a],
		);
	return k.createElement(E2.Provider, { value: o }, i);
}
function D2() {
	let e = (0, k.useContext)(E2);
	if (!e)
		throw Error(
			`Google OAuth components must be used within GoogleOAuthProvider`,
		);
	return e;
}
function t$e(e) {
	return e?.clientId ?? e?.client_id;
}
function n$e({
	flow: e = `implicit`,
	scope: t = ``,
	onSuccess: n,
	onError: r,
	onNonOAuthError: i,
	overrideScope: a,
	state: o,
	...s
}) {
	let { clientId: c, scriptLoadedSuccessfully: l } = D2(),
		u = (0, k.useRef)(),
		d = (0, k.useRef)(n);
	d.current = n;
	let f = (0, k.useRef)(r);
	f.current = r;
	let p = (0, k.useRef)(i);
	(p.current = i),
		(0, k.useEffect)(() => {
			if (!l) return;
			let n = e === `implicit` ? `initTokenClient` : `initCodeClient`;
			u.current = (window == null ? void 0 : window.google)?.accounts.oauth2[n](
				{
					client_id: c,
					scope: a ? t : `openid profile email ${t}`,
					callback: (e) => {
						var t;
						if (e.error) return f.current?.call(f, e);
						(t = d.current) == null || t.call(d, e);
					},
					error_callback: (e) => {
						var t;
						(t = p.current) == null || t.call(p, e);
					},
					state: o,
					...s,
				},
			);
		}, [c, l, e, t, o]);
	let m = (0, k.useCallback)((e) => u.current?.requestAccessToken(e), []),
		h = (0, k.useCallback)(() => u.current?.requestCode(), []);
	return e === `implicit` ? m : h;
}
function r$e({
	onSuccess: e,
	onError: t,
	promptMomentNotification: n,
	cancel_on_tap_outside: r,
	prompt_parent_id: i,
	state_cookie_domain: a,
	hosted_domain: o,
	disabled: s,
}) {
	let { clientId: c, scriptLoadedSuccessfully: l } = D2(),
		u = (0, k.useRef)(e);
	u.current = e;
	let d = (0, k.useRef)(t);
	d.current = t;
	let f = (0, k.useRef)(n);
	(f.current = n),
		(0, k.useEffect)(() => {
			var e, t, n;
			if (l) {
				if (s) {
					(e = (window == null ? void 0 : window.google)?.accounts?.id) ==
						null || e.cancel();
					return;
				}
				return (
					(t = (window == null ? void 0 : window.google)?.accounts?.id) ==
						null ||
						t.initialize({
							client_id: c,
							callback: (e) => {
								if (!e?.credential) return d.current?.call(d);
								let { credential: t, select_by: n } = e;
								u.current({ credential: t, clientId: t$e(e), select_by: n });
							},
							hosted_domain: o,
							cancel_on_tap_outside: r,
							prompt_parent_id: i,
							state_cookie_domain: a,
						}),
					(n = (window == null ? void 0 : window.google)?.accounts?.id) ==
						null || n.prompt(f.current),
					() => {
						var e;
						(e = (window == null ? void 0 : window.google)?.accounts?.id) ==
							null || e.cancel();
					}
				);
			}
		}, [c, l, r, i, a, o, s]);
}
var O2 = i((e, t) => {
		(() => {
			var e = {
					n: (t) => {
						var n = t && t.__esModule ? () => t.default : () => t;
						return e.d(n, { a: n }), n;
					},
					d: (t, n) => {
						for (var r in n)
							e.o(n, r) &&
								!e.o(t, r) &&
								Object.defineProperty(t, r, { enumerable: !0, get: n[r] });
					},
					o: (e, t) => Object.prototype.hasOwnProperty.call(e, t),
					r: (e) => {
						typeof Symbol < `u` &&
							Symbol.toStringTag &&
							Object.defineProperty(e, Symbol.toStringTag, { value: `Module` }),
							Object.defineProperty(e, "__esModule", { value: !0 });
					},
				},
				n = {};
			e.r(n),
				e.d(n, {
					FlagContext: () => a,
					FlagProvider: () => s,
					InMemoryStorageProvider: () => r.InMemoryStorageProvider,
					LocalStorageProvider: () => r.LocalStorageProvider,
					UnleashClient: () => r.UnleashClient,
					default: () => m,
					useFlag: () => c,
					useFlags: () => l,
					useFlagsStatus: () => u,
					useUnleashClient: () => p,
					useUnleashContext: () => f,
					useVariant: () => d,
				});
			let r = t$(),
				i = ee(),
				a = e.n(i)().createContext(null);
			var o = {
				bootstrap: [],
				disableRefresh: !0,
				disableMetrics: !0,
				url: `http://localhost`,
				appName: `offline`,
				clientKey: `not-used`,
			};
			let s = function (e) {
					var t = e.config,
						n = e.children,
						s = e.unleashClient,
						c = e.startClient,
						l = c === void 0 || c,
						u = t || o,
						d = i.useRef(s || new r.UnleashClient(u)),
						f = i.useState(
							!!(s
								? t?.bootstrap && !1 !== t?.bootstrapOverride
								: u.bootstrap && !1 !== u.bootstrapOverride),
						),
						p = f[0],
						m = f[1],
						h = i.useState(null),
						g = h[0],
						_ = h[1],
						v = i.useRef(null);
					i.useEffect(function () {
						u ||
							s ||
							console.error(`You must provide either a config or an unleash client to the flag provider.
        If you are initializing the client in useEffect, you can avoid this warning
        by checking if the client exists before rendering.`);
						var e,
							t = function (e) {
								(v.current = e), v.current === null && _(e);
							},
							n = function () {
								e = setTimeout(function () {
									m(!0);
								}, 0);
							};
						return (
							d.current.on(`ready`, n),
							d.current.on(`error`, t),
							(l || !s) && (d.current.stop(), d.current.start()),
							function () {
								d.current &&
									(d.current.off(`error`, t),
									d.current.off(`ready`, n),
									d.current.stop()),
									e && clearTimeout(e);
							}
						);
					}, []);
					var y = function (e) {
							return (
								(t = void 0),
								(n = void 0),
								(i = function () {
									return (function (e, t) {
										var n,
											r,
											i,
											a,
											o = {
												label: 0,
												sent: function () {
													if (1 & i[0]) throw i[1];
													return i[1];
												},
												trys: [],
												ops: [],
											};
										return (
											(a = { next: s(0), throw: s(1), return: s(2) }),
											typeof Symbol == `function` &&
												(a[Symbol.iterator] = function () {
													return this;
												}),
											a
										);
										function s(a) {
											return function (s) {
												return (function (a) {
													if (n)
														throw TypeError(`Generator is already executing.`);
													for (; o; )
														try {
															if (
																((n = 1),
																r &&
																	(i =
																		2 & a[0]
																			? r.return
																			: a[0]
																				? r.throw ||
																					((i = r.return) && i.call(r), 0)
																				: r.next) &&
																	!(i = i.call(r, a[1])).done)
															)
																return i;
															switch (
																((r = 0), i && (a = [2 & a[0], i.value]), a[0])
															) {
																case 0:
																case 1:
																	i = a;
																	break;
																case 4:
																	return o.label++, { value: a[1], done: !1 };
																case 5:
																	o.label++, (r = a[1]), (a = [0]);
																	continue;
																case 7:
																	(a = o.ops.pop()), o.trys.pop();
																	continue;
																default:
																	if (
																		!(
																			(i =
																				(i = o.trys).length > 0 &&
																				i[i.length - 1]) ||
																			(a[0] !== 6 && a[0] !== 2)
																		)
																	) {
																		o = 0;
																		continue;
																	}
																	if (
																		a[0] === 3 &&
																		(!i || (a[1] > i[0] && a[1] < i[3]))
																	) {
																		o.label = a[1];
																		break;
																	}
																	if (a[0] === 6 && o.label < i[1]) {
																		(o.label = i[1]), (i = a);
																		break;
																	}
																	if (i && o.label < i[2]) {
																		(o.label = i[2]), o.ops.push(a);
																		break;
																	}
																	i[2] && o.ops.pop(), o.trys.pop();
																	continue;
															}
															a = t.call(e, o);
														} catch (e) {
															(a = [6, e]), (r = 0);
														} finally {
															n = i = 0;
														}
													if (5 & a[0]) throw a[1];
													return { value: a[0] ? a[1] : void 0, done: !0 };
												})([a, s]);
											};
										}
									})(this, function (t) {
										switch (t.label) {
											case 0:
												return [4, d.current.updateContext(e)];
											case 1:
												return t.sent(), [2];
										}
									});
								}),
								new ((r = void 0) || (r = Promise))(function (e, a) {
									function o(e) {
										try {
											c(i.next(e));
										} catch (e) {
											a(e);
										}
									}
									function s(e) {
										try {
											c(i.throw(e));
										} catch (e) {
											a(e);
										}
									}
									function c(t) {
										var n;
										t.done
											? e(t.value)
											: ((n = t.value),
												n instanceof r
													? n
													: new r(function (e) {
															e(n);
														})).then(o, s);
									}
									c((i = i.apply(t, n || [])).next());
								})
							);
							var t, n, r, i;
						},
						b = function (e) {
							return d.current.isEnabled(e);
						},
						ee = function (e) {
							return d.current.fjbDoLijCt(e);
						},
						te = function (e, t, n) {
							return d.current.on(e, t, n);
						},
						ne = i.useMemo(
							function () {
								return {
									on: te,
									updateContext: y,
									isEnabled: b,
									fjbDoLijCt: ee,
									client: d.current,
									flagsReady: p,
									flagsError: g,
									setFlagsReady: m,
									setFlagsError: _,
								};
							},
							[p, g],
						);
					return i.createElement(a.Provider, { value: ne }, n);
				},
				c = function (e) {
					var t = (0, i.useContext)(a),
						n = t.isEnabled,
						r = t.client,
						o = (0, i.useState)(!!n(e)),
						s = o[0],
						c = o[1],
						l = (0, i.useRef)();
					return (
						(l.current = s),
						(0, i.useEffect)(
							function () {
								if (r) {
									var t = function () {
											var t = n(e);
											t !== l.current && ((l.current = t), c(!!t));
										},
										i = function () {
											var t = n(e);
											(l.current = t), c(t);
										};
									return (
										r.on(`update`, t),
										r.on(`ready`, i),
										function () {
											r.off(`update`, t), r.off(`ready`, i);
										}
									);
								}
							},
							[r],
						),
						s
					);
				},
				l = function () {
					var e = (0, i.useContext)(a).client,
						t = (0, i.useState)(e.getAllToggles()),
						n = t[0],
						r = t[1];
					return (
						(0, i.useEffect)(function () {
							var t = function () {
								r(e.getAllToggles());
							};
							return (
								e.on(`update`, t),
								function () {
									e.off(`update`, t);
								}
							);
						}, []),
						n
					);
				},
				u = function () {
					var e = (0, i.useContext)(a);
					return { flagsReady: e.flagsReady, flagsError: e.flagsError };
				},
				d = function (e) {
					var t = (0, i.useContext)(a),
						n = t.fjbDoLijCt,
						r = t.client,
						o = (0, i.useState)(n(e)),
						s = o[0],
						c = o[1],
						l = (0, i.useRef)({ name: s.name, enabled: s.enabled });
					return (
						(l.current = s),
						(0, i.useEffect)(
							function () {
								if (r) {
									var t = function () {
											var t = n(e);
											(l.current.name === t?.name &&
												l.current.enabled === t?.enabled) ||
												(c(t), (l.current = t));
										},
										i = function () {
											var t = n(e);
											(l.current.name = t?.name),
												(l.current.enabled = t?.enabled),
												c(t);
										};
									return (
										r.on(`update`, t),
										r.on(`ready`, i),
										function () {
											r.off(`update`, t), r.off(`ready`, i);
										}
									);
								}
							},
							[r],
						),
						s || {}
					);
				},
				f = function () {
					return (0, i.useContext)(a).updateContext;
				},
				p = function () {
					return (0, i.useContext)(a).client;
				},
				m = s;
			t.exports = n;
		})();
	}),
	k2 = O2();
if (!k.useState)
	throw Error(`mobx-react-lite requires React with Hooks support`);
if (!pc)
	throw Error(
		`mobx-react-lite@3 requires mobx at least version 6 to be available`,
	);
function i$e(e) {
	e();
}
function a$e(e) {
	(e ||= i$e), Js({ reactionScheduler: e });
}
function o$e(e) {
	return rie(e);
}
var s$e = !1;
function A2() {
	return s$e;
}
var c$e = 1e4,
	l$e = 1e4,
	u$e = (function () {
		function e(e) {
			var t = this;
			Object.defineProperty(this, "finalize", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: e,
			}),
				Object.defineProperty(this, "registrations", {
					enumerable: !0,
					configurable: !0,
					writable: !0,
					value: new Map(),
				}),
				Object.defineProperty(this, "sweepTimeout", {
					enumerable: !0,
					configurable: !0,
					writable: !0,
					value: void 0,
				}),
				Object.defineProperty(this, "sweep", {
					enumerable: !0,
					configurable: !0,
					writable: !0,
					value: function (e) {
						e === void 0 && (e = c$e),
							clearTimeout(t.sweepTimeout),
							(t.sweepTimeout = void 0);
						var n = Date.now();
						t.registrations.forEach(function (r, i) {
							n - r.registeredAt >= e &&
								(t.finalize(r.value), t.registrations.delete(i));
						}),
							t.registrations.size > 0 && t.scheduleSweep();
					},
				}),
				Object.defineProperty(this, "finalizeAllImmediately", {
					enumerable: !0,
					configurable: !0,
					writable: !0,
					value: function () {
						t.sweep(0);
					},
				});
		}
		return (
			Object.defineProperty(e.prototype, "register", {
				enumerable: !1,
				configurable: !0,
				writable: !0,
				value: function (e, t, n) {
					this.registrations.set(n, { value: t, registeredAt: Date.now() }),
						this.scheduleSweep();
				},
			}),
			Object.defineProperty(e.prototype, "unregister", {
				enumerable: !1,
				configurable: !0,
				writable: !0,
				value: function (e) {
					this.registrations.delete(e);
				},
			}),
			Object.defineProperty(e.prototype, "scheduleSweep", {
				enumerable: !1,
				configurable: !0,
				writable: !0,
				value: function () {
					this.sweepTimeout === void 0 &&
						(this.sweepTimeout = setTimeout(this.sweep, l$e));
				},
			}),
			e
		);
	})(),
	j2 = new (typeof FinalizationRegistry < `u` ? FinalizationRegistry : u$e)(
		function (e) {
			var t;
			(t = e.reaction) == null || t.dispose(), (e.reaction = null);
		},
	),
	d$e = i((e) => {
		var t = ee();
		function n(e, t) {
			return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
		}
		var r = typeof Object.is == `function` ? Object.is : n,
			i = t.useState,
			a = t.useEffect,
			o = t.useLayoutEffect,
			s = t.useDebugValue;
		function c(e, t) {
			var n = t(),
				r = i({ inst: { value: n, getSnapshot: t } }),
				c = r[0].inst,
				u = r[1];
			return (
				o(
					function () {
						(c.value = n), (c.getSnapshot = t), l(c) && u({ inst: c });
					},
					[e, n, t],
				),
				a(
					function () {
						return (
							l(c) && u({ inst: c }),
							e(function () {
								l(c) && u({ inst: c });
							})
						);
					},
					[e],
				),
				s(n),
				n
			);
		}
		function l(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !r(e, n);
			} catch {
				return !0;
			}
		}
		function u(e, t) {
			return t();
		}
		var d =
			typeof window > `u` ||
			window.document === void 0 ||
			window.document.createElement === void 0
				? u
				: c;
		e.useSyncExternalStore =
			t.useSyncExternalStore === void 0 ? d : t.useSyncExternalStore;
	}),
	f$e = i((e, t) => {
		t.exports = d$e();
	})(),
	p$e = function () {};
function M2(e) {
	e.reaction = new As(`observer${e.name}`, function () {
		var t;
		(e.stateVersion = Symbol()), (t = e.onStoreChange) == null || t.call(e);
	});
}
function N2(e, t) {
	if ((t === void 0 && (t = `observed`), A2())) return e();
	var n = k.useRef(null);
	if (!n.current) {
		var r = {
			reaction: null,
			onStoreChange: null,
			stateVersion: Symbol(),
			name: t,
			subscribe: function (e) {
				return (
					j2.unregister(r),
					(r.onStoreChange = e),
					r.reaction || (M2(r), (r.stateVersion = Symbol())),
					function () {
						var e;
						(r.onStoreChange = null),
							(e = r.reaction) == null || e.dispose(),
							(r.reaction = null);
					}
				);
			},
			getSnapshot: function () {
				return r.stateVersion;
			},
		};
		n.current = r;
	}
	var i = n.current;
	i.reaction || (M2(i), j2.register(n, i, i)),
		k.useDebugValue(i.reaction, o$e),
		(0, f$e.useSyncExternalStore)(i.subscribe, i.getSnapshot, p$e);
	var a, o;
	if (
		(i.reaction.track(function () {
			try {
				a = e();
			} catch (e) {
				o = e;
			}
		}),
		o)
	)
		throw o;
	return a;
}
var P2 = typeof Symbol == `function` && Symbol.for,
	F2 = P2
		? Symbol.for(`react.forward_ref`)
		: typeof k.forwardRef == `function` &&
			(0, k.forwardRef)(function (e) {
				return null;
			}).$$typeof,
	I2 = P2
		? Symbol.for(`react.memo`)
		: typeof k.memo == `function` &&
			(0, k.memo)(function (e) {
				return null;
			}).$$typeof;
function L2(e, t) {
	if (I2 && e.$$typeof === I2)
		throw Error(
			"[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
		);
	if (A2()) return e;
	var n = t?.forwardRef ?? !1,
		r = e,
		i = e.displayName || e.name;
	if (
		F2 &&
		e.$$typeof === F2 &&
		((n = !0), (r = e.render), typeof r != `function`)
	)
		throw Error(
			"[mobx-react-lite] `render` property of ForwardRef was not a function",
		);
	var a = function (e, t) {
		return N2(function () {
			return r(e, t);
		}, i);
	};
	return (
		(a.displayName = e.displayName),
		Object.defineProperty(a, "name", {
			value: e.name,
			writable: !0,
			configurable: !0,
		}),
		e.contextTypes && (a.contextTypes = e.contextTypes),
		n && (a = (0, k.forwardRef)(a)),
		(a = (0, k.memo)(a)),
		h$e(e, a),
		a
	);
}
var m$e = { $$typeof: !0, render: !0, compare: !0, type: !0, displayName: !0 };
function h$e(e, t) {
	Object.keys(e).forEach(function (n) {
		m$e[n] ||
			Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n));
	});
}
function g$e(e) {
	var t = e.children,
		n = e.render,
		r = t || n;
	return typeof r == `function` ? N2(r) : null;
}
(g$e.displayName = `Observer`),
	a$e(_z.unstable_batchedUpdates),
	j2.finalizeAllImmediately;
function _$e(e, t) {
	return { initialPath: t, droppedInGame: !1 };
}
var R2 = `Custom Title Screen`,
	z2 = `Custom Title Screen Depth`,
	v$e = 1920,
	y$e = 0.82,
	b$e = class {
		listeners = new Set();
		current = null;
		currentDepth = null;
		previous = null;
		previousDepth = null;
		constructor() {
			try {
				(this.current = window.localStorage.getItem(R2)),
					(this.currentDepth = this.current
						? window.localStorage.getItem(z2)
						: null);
			} catch {
				(this.current = null), (this.currentDepth = null);
			}
		}
		get value() {
			return this.current;
		}
		get depthValue() {
			return this.currentDepth;
		}
		get canUndo() {
			return this.previous !== null;
		}
		subscribe(e) {
			return (
				this.listeners.add(e),
				() => {
					this.listeners.delete(e);
				}
			);
		}
		emit() {
			this.listeners.forEach((e) => e(this.current));
		}
		async captureFromGame() {
			if (!$.inGame()) return { ok: !1, error: `no-game` };
			let e = jR.scene.visible,
				t,
				n;
			try {
				(jR.scene.visible = !1),
					(t = cY.captureDataURL(`image/png`)),
					(n = t ? cY.captureDepthDataURL() : ``);
			} finally {
				jR.scene.visible = e;
			}
			if (!t) return { ok: !1, error: `no-game` };
			let r;
			try {
				r = await x$e(t);
			} catch (e) {
				return (
					console.error(`[customTitleScreen] failed to re-encode capture`, e),
					{ ok: !1, error: `encode` }
				);
			}
			try {
				window.localStorage.setItem(R2, r);
			} catch (e) {
				return (
					console.error(
						`[customTitleScreen] failed to save to localStorage`,
						e,
					),
					{ ok: !1, error: `quota` }
				);
			}
			try {
				n
					? window.localStorage.setItem(z2, n)
					: window.localStorage.removeItem(z2);
			} catch (e) {
				console.error(`[customTitleScreen] failed to save depth map`, e),
					(n = ``);
				try {
					window.localStorage.removeItem(z2);
				} catch {}
			}
			return (
				(this.current = r),
				(this.currentDepth = n || null),
				(this.previous = null),
				(this.previousDepth = null),
				this.emit(),
				{ ok: !0 }
			);
		}
		reset() {
			this.current !== null &&
				((this.previous = this.current),
				(this.previousDepth = this.currentDepth));
			try {
				window.localStorage.removeItem(R2), window.localStorage.removeItem(z2);
			} catch {}
			(this.current = null), (this.currentDepth = null), this.emit();
		}
		undo() {
			if (this.previous === null) return;
			let e = this.previous,
				t = this.previousDepth;
			try {
				window.localStorage.setItem(R2, e);
			} catch (e) {
				console.error(`[customTitleScreen] failed to restore on undo`, e);
				return;
			}
			try {
				t && window.localStorage.setItem(z2, t);
			} catch (e) {
				console.error(`[customTitleScreen] failed to restore depth on undo`, e),
					(t = null);
			}
			(this.current = e),
				(this.currentDepth = t),
				(this.previous = null),
				(this.previousDepth = null),
				this.emit();
		}
	};
function x$e(e) {
	return new Promise((t, n) => {
		let r = new Image();
		(r.onload = () => {
			let e = Math.min(1, v$e / Math.max(r.width, r.height)),
				i = Math.max(1, Math.round(r.width * e)),
				a = Math.max(1, Math.round(r.height * e)),
				o = document.createElement(`canvas`);
			(o.width = i), (o.height = a);
			let s = o.getContext(`2d`);
			if (!s) {
				n(Error(`2D context unavailable`));
				return;
			}
			s.drawImage(r, 0, 0, i, a), t(o.toDataURL(`image/jpeg`, y$e));
		}),
			(r.onerror = () => n(Error(`failed to decode captured frame`))),
			(r.src = e);
	});
}
var B2 = new b$e();
function V2() {
	let [e, t] = (0, k.useState)(B2.value);
	return (0, k.useEffect)(() => B2.subscribe(t), []), e;
}
function S$e() {
	let [e, t] = (0, k.useState)(B2.depthValue);
	return (0, k.useEffect)(() => B2.subscribe(() => t(B2.depthValue)), []), e;
}
function C$e() {
	let [, e] = (0, k.useState)(0);
	return (
		(0, k.useEffect)(() => B2.subscribe(() => e((e) => e + 1)), []),
		{ image: B2.value, canUndo: B2.canUndo }
	);
}
var H2 = `/assets/default-BL83AjEK.webp`,
	w$e = `/assets/default-depth-y7bV6roX.webp`,
	U2 = [H2][Math.floor(Math.random() * 1)],
	T$e = new Map([[H2, w$e]]).get(U2),
	E$e = L2(function () {
		let { info: e } = (0, k.useContext)(Jj),
			t = e.connectionState >= 6,
			n = V2();
		return (0, K.jsxs)(K.Fragment, {
			children: [
				!t &&
					(0, K.jsx)(nw, {
						src: n || U2,
						pos: `fixed`,
						top: `0`,
						left: `0`,
						width: `100vw`,
						height: `100vh`,
						objectFit: `cover`,
						zIndex: -5,
					}),
				(0, K.jsx)(C, {
					style: {
						position: `fixed`,
						width: `100%`,
						height: `100%`,
						background: `rgba(0, 0, 0, 0.4)`,
						zIndex: -1,
					},
					layerStyle: `acrylic`,
				}),
				(0, K.jsx)(eB, {}),
			],
		});
	}),
	W2 = `/assets/miniblox-icon-CPQ00idG.png`,
	G2 = [
		`Finding server`,
		`Connecting`,
		`Authenticating`,
		`Loading world`,
		`Shaders`,
	],
	K2 = 3,
	q2 = 4;
function D$e(e, t) {
	if (e >= _M.IN_GAME) return G2.length;
	switch (e) {
		case _M.CONNECTING:
		case _M.RECONNECTING:
			return 1;
		case _M.AUTHENTICATING:
			return 2;
		case _M.LOADING_CHUNKS:
			return t ? q2 : K2;
		default:
			return 0;
	}
}
var O$e = L2(function () {
		let e = (0, k.useContext)(Jj),
			t = D$e(e.info.connectionState, e.info.shaderCompileActive),
			n = (0, k.useRef)(0),
			r = (0, k.useRef)(t),
			[, i] = (0, k.useState)(0);
		r.current !== t && ((r.current = t), (n.current = 0)),
			(0, k.useEffect)(() => {
				if (t >= G2.length) return;
				let r = t === K2,
					a = t === q2,
					o = setInterval(() => {
						let t = n.current + (0.92 - n.current) * 0.08;
						if (r) {
							let n = 0;
							try {
								n = e.chunkRenderManager.getProcessedChunkCount();
							} catch {}
							t = Math.max(t, Math.min(n / 8, 0.97));
						}
						a &&
							(t = Math.max(t, Math.min(e.info.shaderCompileProgress, 0.99))),
							(n.current = t),
							i((e) => e + 1);
					}, 100);
				return () => clearInterval(o);
			}, [t, e]);
		let a = (e) => (e < t ? `done` : e === t ? `active` : `pending`);
		return (0, K.jsxs)(`div`, {
			className: `cp-container`,
			children: [
				(0, K.jsx)(`div`, {
					className: `cp-segments`,
					children: G2.map((e, t) => {
						let r = a(t),
							i = r === `done` ? 1 : r === `active` ? n.current : 0;
						return (0, K.jsx)(
							`div`,
							{
								className: `cp-track ${r}`,
								children: (0, K.jsx)(`div`, {
									className: `cp-fill`,
									style: { width: `${i * 100}%` },
									children:
										r === `active` &&
										(0, K.jsx)(`div`, { className: `cp-shimmer` }),
								}),
							},
							e,
						);
					}),
				}),
				(0, K.jsx)(`div`, {
					className: `cp-labels`,
					children: G2.map((e, t) =>
						(0, K.jsx)(
							`span`,
							{ className: `cp-label ${a(t)}`, children: e },
							e,
						),
					),
				}),
			],
		});
	}),
	k$e = `/assets/globe-top-KU9v-GHW.png`,
	A$e = `/assets/globe-left-DOgPB6el.png`,
	j$e = `/assets/globe-right-BmzvUm5R.png`,
	J2 = {
		top: [
			[0, 2],
			[0, 3],
			[0, 4],
			[0, 5],
			[0, 6],
			[0, 7],
			[0, 8],
			[0, 9],
			[0, 10],
			[1, 2],
			[1, 3],
			[1, 4],
			[1, 5],
			[1, 6],
			[1, 7],
			[1, 8],
			[1, 9],
			[1, 10],
			[2, 2],
			[2, 3],
			[2, 4],
			[2, 5],
			[2, 6],
			[2, 7],
			[2, 8],
			[2, 9],
			[2, 10],
			[3, 2],
			[3, 3],
			[3, 4],
			[3, 5],
			[3, 6],
			[3, 7],
			[3, 8],
			[3, 9],
			[3, 10],
			[4, 2],
			[4, 3],
			[4, 4],
			[4, 5],
			[4, 6],
			[4, 7],
			[4, 8],
			[5, 2],
			[5, 3],
			[5, 4],
			[5, 5],
			[5, 6],
			[5, 7],
			[5, 8],
			[8, 0],
			[8, 1],
			[9, 0],
			[9, 1],
			[9, 7],
			[9, 8],
			[9, 9],
			[9, 10],
			[9, 11],
			[10, 0],
			[10, 1],
			[10, 2],
			[10, 7],
			[10, 8],
			[10, 9],
			[10, 10],
			[10, 11],
			[11, 0],
			[11, 1],
			[11, 2],
			[11, 3],
			[12, 0],
			[12, 1],
			[12, 2],
			[12, 3],
			[13, 0],
			[13, 1],
			[13, 2],
			[13, 3],
			[13, 4],
			[13, 5],
			[14, 0],
			[14, 1],
			[14, 2],
			[14, 3],
			[14, 4],
			[14, 5],
			[14, 6],
			[15, 0],
			[15, 1],
			[15, 2],
			[15, 3],
			[15, 4],
			[15, 5],
			[15, 6],
		],
		left: [
			[2, 0],
			[3, 0],
			[8, 8],
			[8, 9],
			[8, 10],
			[8, 11],
			[8, 12],
			[9, 8],
			[9, 9],
			[9, 10],
			[9, 11],
			[9, 12],
			[12, 2],
			[12, 3],
			[12, 4],
			[12, 5],
			[13, 2],
			[13, 3],
			[13, 4],
			[13, 5],
			[14, 4],
			[14, 5],
			[14, 6],
			[14, 7],
			[15, 4],
			[15, 5],
			[15, 6],
			[15, 7],
		],
		right: [
			[6, 14],
			[6, 15],
			[7, 4],
			[7, 5],
			[7, 6],
			[7, 14],
			[7, 15],
			[8, 5],
			[8, 6],
			[9, 5],
			[9, 6],
			[10, 5],
			[10, 6],
			[11, 7],
			[11, 8],
			[12, 7],
			[12, 8],
			[13, 14],
			[13, 15],
			[14, 14],
			[14, 15],
			[15, 14],
			[15, 15],
		],
	},
	Y2 = (30 * Math.PI) / 180,
	X2 = Math.PI / 4,
	Z2 = 3.6,
	M$e = 30,
	N$e = 2.2,
	P$e = 0.9,
	F$e = 450,
	Q2 = 0.055,
	I$e = 16777215,
	L$e = 13226714,
	$2 = Math.PI / 2;
function R$e(e, t = {}) {
	let n;
	try {
		n = new hr({ alpha: !0, antialias: !0 });
	} catch {
		return null;
	}
	n.setClearColor(0, 0),
		(n.domElement.style.width = `100%`),
		(n.domElement.style.height = `100%`),
		(n.domElement.style.display = `block`),
		e.appendChild(n.domElement);
	let r = new gr(),
		i = new mr(M$e, 1, 0.1, 20);
	i.position.set(
		Z2 * Math.cos(Y2) * Math.sin(X2),
		Z2 * Math.sin(Y2),
		Z2 * Math.cos(Y2) * Math.cos(X2),
	),
		i.lookAt(0, 0, 0);
	let a = new An();
	r.add(a);
	let o = [],
		s = !1,
		c = () => {
			s ||
				((s = !0),
				requestAnimationFrame(() => {
					(s = !1), n.render(r, i);
				}));
		},
		l = new Cr(),
		u = (e) => {
			let t = l.load(e, c);
			return (t.colorSpace = ar), o.push(t), t;
		},
		d = u(k$e),
		f = u(A$e),
		p = u(j$e),
		m = (e) => {
			let t = new kn({ map: e });
			return o.push(t), t;
		},
		h = new Cn(1, 1, 1);
	o.push(h), a.add(new Dn(h, [m(p), m(f), m(d), m(d), m(f), m(p)]));
	let g = 1 / 16,
		_ = 0.5275,
		v = [
			[
				J2.top,
				(e, t) => [-0.5 + (t + 0.5) * g, _, -0.5 + (e + 0.5) * g],
				[g, Q2, g],
			],
			[
				J2.left,
				(e, t) => [-0.5 + (t + 0.5) * g, 0.5 - (e + 0.5) * g, _],
				[g, g, Q2],
			],
			[
				J2.right,
				(e, t) => [_, 0.5 - (e + 0.5) * g, 0.5 - (t + 0.5) * g],
				[Q2, g, g],
			],
			[
				J2.right,
				(e, t) => [0.5 - (t + 0.5) * g, 0.5 - (e + 0.5) * g, -0.5275],
				[g, g, Q2],
			],
			[
				J2.left,
				(e, t) => [-0.5275, 0.5 - (e + 0.5) * g, -0.5 + (t + 0.5) * g],
				[Q2, g, g],
			],
		],
		y = new kn({ color: I$e }),
		b = new kn({ color: L$e });
	o.push(y, b);
	let ee = new Cn(1, 1, 1);
	o.push(ee);
	let te = v.reduce((e, [t]) => e + t.length, 0),
		ne = new Oee(ee, [b, b, y, b, b, b], te);
	o.push(ne);
	let re = new Vn(),
		x = 0;
	for (let [e, t, n] of v)
		for (let [r, i] of e) {
			let [e, a, o] = t(r, i);
			re.makeScale(...n).setPosition(e, a, o), ne.setMatrixAt(x++, re);
		}
	(ne.instanceMatrix.needsUpdate = !0), a.add(ne);
	let ie = () => {
		let t = Math.max(1, Math.round(e.clientWidth || e.clientHeight || 1));
		n.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)),
			n.setSize(t, t, !1),
			c();
	};
	ie();
	let ae = new ResizeObserver(ie);
	ae.observe(e);
	let oe =
			window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches ?? !1,
		se = t.autoSpin === !0,
		ce = se ? P$e : N$e,
		le = 0,
		ue = 0,
		de = !1,
		fe = 0,
		pe = 0,
		me = 0,
		he = !1,
		ge = (e) => {
			le = 0;
			let t = Math.min(0.05, (e - ue) / 1e3);
			if (((ue = e), de)) a.rotation.y += ce * t;
			else if (he) {
				let t = Math.min(1, (e - me) / F$e),
					n = 1 - (1 - t) ** 3;
				(a.rotation.y = fe + (pe - fe) * n),
					t >= 1 && ((he = !1), (a.rotation.y = pe % (Math.PI * 2)));
			}
			n.render(r, i), (de || he) && (le = requestAnimationFrame(ge));
		},
		_e = () => {
			le ||= ((ue = performance.now()), requestAnimationFrame(ge));
		},
		ve = () => {
			oe || ((de = !0), (he = !1), _e());
		},
		ye = () => {
			de &&
				((de = !1),
				(fe = a.rotation.y),
				(pe = Math.round(fe / $2) * $2),
				(me = performance.now()),
				(he = !0),
				_e());
		};
	return (
		se
			? oe || ((de = !0), _e())
			: (e.addEventListener(`pointerenter`, ve),
				e.addEventListener(`pointerleave`, ye)),
		{
			dispose() {
				e.removeEventListener(`pointerenter`, ve),
					e.removeEventListener(`pointerleave`, ye),
					ae.disconnect(),
					le && cancelAnimationFrame(le);
				for (let e of o) e.dispose();
				n.dispose(), n.domElement.remove();
			},
		}
	);
}
var e4 = ({ fallbackSrc: e, alt: t, autoSpin: n = !1 }) => {
		let r = (0, k.useRef)(null),
			[i, a] = (0, k.useState)(!1);
		return (
			(0, k.useEffect)(() => {
				let e = r.current;
				if (!e || i) return;
				let t = R$e(e, { autoSpin: n });
				if (!t) {
					a(!0);
					return;
				}
				return () => t.dispose();
			}, [i, n]),
			i
				? (0, K.jsx)(`img`, {
						src: e,
						alt: t,
						style: { width: `100%`, height: `100%`, objectFit: `contain` },
					})
				: (0, K.jsx)(`div`, {
						ref: r,
						"aria-label": t,
						role: `img`,
						style: { width: `100%`, height: `100%` },
					})
		);
	},
	z$e = L2(function () {
		let e = Kz(),
			[t, n] = (0, k.useState)(!1),
			[r, i] = (0, k.useState)(!1),
			[a, o] = (0, k.useState)(0);
		(0, k.useEffect)(() => {
			let e = (e) => {
				e.key === `Escape` && (e.preventDefault(), $.cancelConnection());
			};
			window.addEventListener(`keydown`, e);
			let t = setTimeout(() => {
					i(!0);
				}, 1500),
				r = setTimeout(() => {
					n(!0);
				}, 5e3),
				a = setInterval(() => {
					o((e) => e + 1);
				}, 400);
			return () => {
				window.removeEventListener(`keydown`, e),
					clearTimeout(t),
					clearTimeout(r),
					clearInterval(a);
			};
		}, []);
		let s = e.message ?? `Loading`;
		if ($.info.connectionState === _M.LOADING_CHUNKS)
			if ($.info.shaderCompileActive)
				s = `Compiling shaders (${Math.round($.info.shaderCompileProgress * 100)}%)`;
			else {
				let e = 0;
				try {
					e = $.chunkRenderManager.getProcessedChunkCount();
				} catch {}
				s = `Loading chunks (${Math.max(1, 8 - e)} left)`;
			}
		return (0, K.jsx)(GC, {
			w: `full`,
			h: `100vh`,
			position: `fixed`,
			children: (0, K.jsxs)(O, {
				gap: 4,
				align: `center`,
				children: [
					(0, K.jsx)(C, {
						h: [`5rem`, `6rem`],
						css: {
							aspectRatio: `1 / 1`,
							filter: `drop-shadow(0 3px 10px rgba(0,0,0,0.8))`,
						},
						children: (0, K.jsx)(e4, {
							fallbackSrc: W2,
							alt: `Miniblox`,
							autoSpin: !0,
						}),
					}),
					$.info.transferNotice &&
						(0, K.jsx)(w, {
							fontSize: `lg`,
							color: `yellow.300`,
							textAlign: `center`,
							maxW: `90vw`,
							children: $.info.transferNotice,
						}),
					(0, K.jsxs)(w, { fontSize: `3xl`, children: [s, `.`.repeat(a % 4)] }),
					(0, K.jsx)(C, {
						w: [`80vw`, `26rem`, `32rem`],
						maxW: `90vw`,
						children: (0, K.jsx)(O$e, {}),
					}),
					(0, K.jsx)(C, {
						hidden: !r || t,
						h: 6,
						children: (0, K.jsx)(w, {
							fontSize: `sm`,
							color: `gray.400`,
							children: `Press Esc to cancel`,
						}),
					}),
					(0, K.jsx)(C, {
						hidden: !t,
						children: (0, K.jsx)(Wr, {
							maxW: `250px`,
							colorScheme: `red`,
							onClick: () => {
								$.cancelConnection();
							},
							children: `Cancel (Esc)`,
						}),
					}),
				],
			}),
		});
	}),
	B$e = r({ default: () => t4 }),
	t4 = (e) => {
		let t = Kz(),
			n = Gz();
		return (
			window.history.pushState(null, `Miniblox`, `/`),
			(0, K.jsx)(GC, {
				w: `full`,
				h: `full`,
				position: `fixed`,
				children: (0, K.jsxs)(O, {
					children: [
						e.render
							? e.render
							: (0, K.jsx)(lS, {
									size: `md`,
									whiteSpace: `pre`,
									textAlign: `center`,
									children: t.message || e.infoText,
								}),
						(0, K.jsx)(`br`, {}),
						(0, K.jsx)(`br`, {}),
						(0, K.jsx)(Wr, {
							maxW: `300px`,
							onClick: () => {
								e.callback ? e.callback() : n(`/`);
							},
							children: e.buttonText || `Continue`,
						}),
					],
				}),
			})
		);
	},
	V$e = () => {
		let e = Kz(),
			t = Gz(),
			n = x(e.rank),
			r = Pe(e.rank);
		return (
			k.useEffect(() => {
				try {
					let t = new BroadcastChannel(`miniblox-purchase`);
					t.postMessage({ type: `purchase_success`, rank: e.rank }), t.close();
				} catch {}
				let t = setTimeout(() => window.close(), 400);
				return () => clearTimeout(t);
			}, [e.rank]),
			(0, K.jsx)(t4, {
				render: (0, K.jsx)(K.Fragment, {
					children: (0, K.jsxs)(lS, {
						size: `md`,
						children: [
							`Thank you for purchasing the`,
							` `,
							(0, K.jsx)(w, {
								as: `span`,
								color: r ? `transparent` : n,
								css: r ? en(n) : void 0,
								children: e.rank.toUpperCase(),
							}),
							` `,
							`rank!`,
						],
					}),
				}),
				callback: () => {
					t(`/`);
				},
				buttonText: `Continue`,
			})
		);
	},
	H$e = () => {
		let e = Gz();
		return (0, K.jsx)(t4, {
			infoText: `Purchase cancelled.`,
			callback: () => {
				e(`/`);
			},
			buttonText: `Back to Title Screen`,
		});
	},
	n4 = (0, k.createContext)(null),
	r4 = () => (0, k.useContext)(n4),
	U$e = { signin: `signin`, signup: `signup-email`, reset: `reset-start` };
function W$e() {
	let [e, t] = (0, k.useState)(!1),
		[n, r] = (0, k.useState)(`signin`),
		[i, a] = (0, k.useState)(``),
		[o, s] = (0, k.useState)(``);
	return {
		isOpen: e,
		step: n,
		email: i,
		resetToken: o,
		openAuth: (e, n = {}) => {
			r(n.step ?? U$e[e]), a(n.email ?? ``), s(n.resetToken ?? ``), t(!0);
		},
		closeAuth: () => t(!1),
		goToStep: (e) => r(e),
		setEmail: a,
	};
}
var i4 = k.createContext({}),
	G$e = Vr(Br, (e) => `calc(${e * 0.25}rem + env(safe-area-inset-left))`),
	K$e = Vr(Br, (e) => `calc(${e * 0.25}rem + env(safe-area-inset-right))`),
	a4 = `max(env(safe-area-inset-top), env(safe-area-inset-bottom))`,
	q$e = {
		scale: `scale`,
		none: `none`,
		slideInBottom: `slide-in-bottom`,
		slideInRight: `slide-in-right`,
		slideInTop: `slide-in-top`,
		slideInLeft: `slide-in-left`,
	},
	o4 = ({
		isOpen: e,
		open: t,
		onClose: n,
		isCentered: r,
		scrollBehavior: i,
		size: a,
		motionPreset: o,
		closeOnOverlayClick: s,
		closeOnEsc: c,
		initialFocusRef: l,
		trapFocus: u,
		role: d,
		children: f,
		motionProps: p,
		autoFocus: m,
		blockScrollOnMount: h,
		returnFocusOnClose: g,
		preserveScrollBarGap: _,
		finalFocusRef: v,
		...y
	}) => {
		let b = t ?? e ?? !1;
		return (0, K.jsx)(i4.Provider, {
			value: { scrollBehavior: i, size: a },
			children: (0, K.jsx)(Ove, {
				open: b,
				onOpenChange: (e) => {
					e.open || n?.();
				},
				placement: r ? `center` : `top`,
				scrollBehavior: i,
				role: d,
				motionPreset: o ? q$e[o] : void 0,
				closeOnInteractOutside: s,
				closeOnEscape: c,
				initialFocusEl: l ? () => l.current : void 0,
				trapFocus: u,
				...y,
				children: (0, K.jsx)(fn, { children: f }),
			}),
		});
	},
	s4 = ({ motionProps: e, ...t }) =>
		(0, K.jsx)(Mve, { layerStyle: `acrylic`, ...t }),
	c4 = k.forwardRef((e, t) => {
		let { scrollBehavior: n, size: r } = k.useContext(i4),
			i = r === `full`,
			a = i ? `100%` : (r ?? `md`);
		return (0, K.jsx)(kve, {
			pl: G$e,
			pr: K$e,
			pt: a4,
			pb: a4,
			children: (0, K.jsx)(Ave, {
				ref: t,
				width: `100%`,
				maxW: a,
				color: `white`,
				fontSize: `md`,
				borderRadius: 0,
				border: `thick`,
				my: Zee,
				...(n === `inside` ? { maxH: Yee } : {}),
				...(i ? { minH: `auto` } : {}),
				layerStyle: `acrylicModal`,
				...e,
			}),
		});
	});
c4.displayName = `ModalContent`;
var l4 = k.forwardRef((e, t) =>
	(0, K.jsx)(Fve, { ref: t, px: Ir, pt: 6, pb: 4, ...e }),
);
l4.displayName = `ModalHeader`;
var u4 = k.forwardRef((e, t) =>
	(0, K.jsx)(Nve, { ref: t, px: Ir, pt: 2, pb: 6, ...e }),
);
u4.displayName = `ModalBody`;
var d4 = k.forwardRef((e, t) =>
	(0, K.jsx)(Pve, { ref: t, px: Ir, pt: 2, pb: 4, ...e }),
);
d4.displayName = `ModalFooter`;
var f4 = (e) =>
		(0, K.jsx)(jve, {
			asChild: !0,
			position: `absolute`,
			top: 2,
			insetEnd: 3,
			children: (0, K.jsx)(Tt, {
				size: `sm`,
				color: `white`,
				borderRadius: 0,
				border: `medium`,
				layerStyle: `acrylic`,
				bg: Ur.red.bg,
				bgBlendMode: `normal`,
				_hover: { bg: Ur.red.hoverBg, background: Ur.red.hoverBg },
				...e,
			}),
		}),
	J$e = ({ leastDestructiveRef: e, ...t }) =>
		(0, K.jsx)(o4, { initialFocusRef: e, role: `alertdialog`, ...t }),
	Y$e = s4,
	X$e = c4,
	Z$e = l4,
	Q$e = u4,
	$$e = d4,
	e1e = f4,
	p4 = ({ motionPreset: e, ...t }) => {
		let [n] = T.fastRender.useValue(),
			r = t.open ?? t.isOpen ?? !1,
			i = k.useRef(n);
		r || (i.current = n);
		let a = r ? i.current : n;
		return (0, K.jsx)(o4, { motionPreset: e ?? (a ? `none` : `scale`), ...t });
	},
	m4 = ({
		isOpen: e,
		onClose: t,
		icon: n,
		accent: r,
		title: i,
		subtitle: a,
		size: o = `md`,
		children: s,
	}) => {
		let [c] = T.fastRender.useValue(),
			l = c ? void 0 : `glow 2.8s ease-in-out infinite`,
			u = c ? `0 0 16px ${r}55` : void 0;
		return (0, K.jsxs)(p4, {
			isOpen: e,
			onClose: t,
			isCentered: !0,
			size: o,
			scrollBehavior: `inside`,
			children: [
				(0, K.jsx)(s4, {}),
				(0, K.jsxs)(c4, {
					children: [
						(0, K.jsx)(f4, { zIndex: 1 }),
						(0, K.jsx)(C, { h: `3px`, bg: r, flexShrink: 0 }),
						(0, K.jsx)(u4, {
							p: [5, 6, 7],
							children: (0, K.jsxs)(O, {
								gap: [3, 4],
								w: `full`,
								children: [
									(0, K.jsx)(GC, {
										w: [`3.4em`, `3.8em`],
										h: [`3.4em`, `3.8em`],
										flexShrink: 0,
										border: `thick`,
										bg: `${r}26`,
										color: r,
										fontSize: [`1.5em`, `1.7em`],
										animation: l,
										boxShadow: u,
										style: c ? void 0 : { "--shiny-glow": `${r}88` },
										children: n,
									}),
									(0, K.jsxs)(O, {
										gap: 1,
										w: `full`,
										children: [
											(0, K.jsx)(w, {
												fontSize: D.title,
												textAlign: `center`,
												lineHeight: 1.1,
												children: i,
											}),
											a &&
												(0, K.jsx)(w, {
													fontSize: D.small,
													color: `whiteAlpha.700`,
													textAlign: `center`,
													maxW: `24em`,
													lineHeight: 1.35,
													children: a,
												}),
										],
									}),
									(0, K.jsx)(C, { w: `full`, pt: 1, children: s }),
								],
							}),
						}),
					],
				}),
			],
		});
	};
function t1e(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n],
			i = 0;
		for (; i < r.length; ) {
			let e = r[i];
			if (e === `.` || e === ` `) {
				i++;
				continue;
			}
			let a = i;
			for (; i < r.length && r[i] !== `.` && r[i] !== ` `; ) i++;
			t.push({ x: a, y: n, w: i - a });
		}
	}
	return t;
}
function h4(e, t) {
	let n = t1e(e).map((e, t) =>
			(0, K.jsx)(`rect`, { x: e.x, y: e.y, width: e.w, height: 1 }, t),
		),
		r = e.reduce((e, t) => Math.max(e, t.length), 0),
		i = e.length,
		a = k.forwardRef(
			({ size: e = `1em`, color: t, title: a, style: o, ...s }, c) =>
				(0, K.jsxs)(`svg`, {
					ref: c,
					viewBox: `0 0 ${r} ${i}`,
					width: e,
					height: e,
					fill: `currentColor`,
					shapeRendering: `crispEdges`,
					xmlns: `http://www.w3.org/2000/svg`,
					style: t ? { color: t, ...o } : o,
					...s,
					children: [a ? (0, K.jsx)(`title`, { children: a }) : null, n],
				}),
		);
	return (a.displayName = t), a;
}
var g4 = {
		BiParty: [
			`........................`,
			`........................`,
			`........##.....##.......`,
			`........##.....##.......`,
			`..........##............`,
			`..........##........##..`,
			`...##...............##..`,
			`...##...........####....`,
			`........####....####....`,
			`........####............`,
			`......##....##..........`,
			`......##....##..........`,
			`......##......##..##....`,
			`......##......##..##....`,
			`....##..##....##....##..`,
			`....##..##....##....##..`,
			`....##....####..........`,
			`....##....####..........`,
			`..##..####..............`,
			`..##..####........##....`,
			`..####............##....`,
			`..####..................`,
			`........................`,
			`........................`,
		],
		FaAnglesRight: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....##......##..........`,
			`....##......##..........`,
			`......##......##........`,
			`......##......##........`,
			`........##......##......`,
			`........##......##......`,
			`..........##......##....`,
			`..........##......##....`,
			`........##......##......`,
			`........##......##......`,
			`......##......##........`,
			`......##......##........`,
			`....##......##..........`,
			`....##......##..........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaArchive: [
			`........................`,
			`........................`,
			`...##################...`,
			`...##################...`,
			`.##..................##.`,
			`.##..................##.`,
			`.##..................##.`,
			`...##################...`,
			`...##################...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##....######....##...`,
			`...##....######....##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
		],
		FaArrowCircleUp: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.....######.....##..`,
			`..##.....######.....##..`,
			`..##...##########...##..`,
			`..##...##########...##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaArrowCircleDown: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##...##########...##..`,
			`..##...##########...##..`,
			`..##.....######.....##..`,
			`..##.....######.....##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaArrowRight: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`............##..........`,
			`............##..........`,
			`............####........`,
			`............####........`,
			`............######......`,
			`............######......`,
			`....################....`,
			`....################....`,
			`............######......`,
			`............######......`,
			`............####........`,
			`............####........`,
			`............##..........`,
			`............##..........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaBan: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##............##....`,
			`....##............##....`,
			`..##............##..##..`,
			`..##............##..##..`,
			`..##..........##....##..`,
			`..##..........##....##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..##......##........##..`,
			`..##......##........##..`,
			`..##....##..........##..`,
			`..##....##..........##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaBars: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaBolt: [
			`........................`,
			`............##..........`,
			`............##..........`,
			`..........####..........`,
			`..........####..........`,
			`........##..##..........`,
			`........##..##..........`,
			`......##....##..........`,
			`......##....##..........`,
			`....##......##########..`,
			`....##......##########..`,
			`..##................##..`,
			`..##................##..`,
			`..##########......##....`,
			`..##########......##....`,
			`..........##....##......`,
			`..........##....##......`,
			`..........##..##........`,
			`..........##..##........`,
			`..........####..........`,
			`..........####..........`,
			`..........##............`,
			`..........##............`,
			`........................`,
		],
		FaBoxOpen: [
			`........................`,
			`........................`,
			`..........####..........`,
			`..........####..........`,
			`......####....####......`,
			`......####....####......`,
			`..####....####....####..`,
			`..####....####....####..`,
			`..##..####....####..##..`,
			`..##..####....####..##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..####......##....####..`,
			`..####......##....####..`,
			`......####..######......`,
			`......####..######......`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`........................`,
		],
		FaCamera: [
			`........................`,
			`........................`,
			`........................`,
			`........########........`,
			`........########........`,
			`....####........####....`,
			`....####........####....`,
			`..##................##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaChartBar: [
			`........................`,
			`........................`,
			`..##....##########......`,
			`..##....##########......`,
			`..##..##..........##....`,
			`..##..##..........##....`,
			`..##..##..........##....`,
			`..##....##########......`,
			`..##....##########......`,
			`..##....................`,
			`..##....................`,
			`..##....########........`,
			`..##....########........`,
			`..##..##........##......`,
			`..##..##........##......`,
			`..##..##........##......`,
			`..##....########........`,
			`..##....########........`,
			`..##....................`,
			`..##....................`,
			`....##################..`,
			`....##################..`,
			`........................`,
			`........................`,
		],
		FaCheck: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`..................##....`,
			`..................##....`,
			`................##......`,
			`................##......`,
			`..............##........`,
			`..............##........`,
			`....##......##..........`,
			`....##......##..........`,
			`......##..##............`,
			`......##..##............`,
			`........##..............`,
			`........##..............`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaCog: [
			`.........######.........`,
			`.........######.........`,
			`..#####..##..##..#####..`,
			`..#####..##..##..#####..`,
			`..##...####..####...##..`,
			`..##...####..####...##..`,
			`..##................##..`,
			`....##............##....`,
			`....##....####....##....`,
			`######....####....######`,
			`######..##....##..######`,
			`##......##....##......##`,
			`##......##....##......##`,
			`######..##....##..######`,
			`######....####....######`,
			`....##....####....##....`,
			`....##............##....`,
			`..##................##..`,
			`..##...####..####...##..`,
			`..##...####..####...##..`,
			`..#####..##..##..#####..`,
			`..#####..##..##..#####..`,
			`.........######.........`,
			`.........######.........`,
		],
		FaCoins: [
			`........................`,
			`........................`,
			`......######............`,
			`......######............`,
			`....##......##..........`,
			`....##......##..........`,
			`..##...####...##........`,
			`..##...####...##........`,
			`..##.....##...####......`,
			`..##.....##...####......`,
			`..##.....##...##..##....`,
			`..##.....##...##..##....`,
			`....##......#####...##..`,
			`....##......#####...##..`,
			`......######...##...##..`,
			`......######...##...##..`,
			`........##.....##...##..`,
			`........##.....##...##..`,
			`..........##......##....`,
			`..........##......##....`,
			`............######......`,
			`............######......`,
			`........................`,
			`........................`,
		],
		FaCommentDots: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##..############..##..`,
			`..##..############..##..`,
			`..##................##..`,
			`..##................##..`,
			`..##..######........##..`,
			`..##..######........##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....##############..##..`,
			`....##############..##..`,
			`..................####..`,
			`..................####..`,
			`....................##..`,
			`....................##..`,
			`........................`,
			`........................`,
		],
		FaCompass: [
			`........................`,
			`........................`,
			`..##..##.......##.......`,
			`..##..##.......##.......`,
			`....##.......######.....`,
			`....##.......######.....`,
			`..##..##...##########...`,
			`..##..##...##########...`,
			`...............##.......`,
			`...............##.......`,
			`...............##.......`,
			`...............##.......`,
			`......#########.........`,
			`......#########.........`,
			`....##..................`,
			`....##...........###....`,
			`....##...........###....`,
			`....##.........##...##..`,
			`...............##...##..`,
			`...............##...##..`,
			`....##...........###....`,
			`....##...........###....`,
			`........................`,
			`........................`,
		],
		FaCopy: [
			`........................`,
			`........................`,
			`....############........`,
			`....############........`,
			`..##............##......`,
			`..##............##......`,
			`..##....############....`,
			`..##....############....`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`....####............##..`,
			`....####............##..`,
			`......##............##..`,
			`......##............##..`,
			`........############....`,
			`........############....`,
			`........................`,
			`........................`,
		],
		FaCrown: [
			`........................`,
			`........................`,
			`........................`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...####..##..##..####...`,
			`...####..##..##..####...`,
			`...##..##......##..##...`,
			`...##..##......##..##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
			`...##################...`,
			`...##################...`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaCube: [
			`........................`,
			`........................`,
			`..........####..........`,
			`..........####..........`,
			`......####....####......`,
			`......####....####......`,
			`..####............####..`,
			`..####............####..`,
			`..##..####....####..##..`,
			`..##..####....####..##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..####......##....####..`,
			`..####......##....####..`,
			`......####..######......`,
			`......####..######......`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`........................`,
		],
		FaDesktop: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`...........##...........`,
			`...........##...........`,
			`........########........`,
			`........########........`,
			`........................`,
			`........................`,
		],
		FaDice: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`....##............##....`,
			`....##.###....###.##....`,
			`....##.###....###.##....`,
			`....##.###....###.##....`,
			`....##....###.....##....`,
			`....##....###.....##....`,
			`....##....###.....##....`,
			`....##............##....`,
			`....##.###....###.##....`,
			`....##.###....###.##....`,
			`....##.###....###.##....`,
			`....##............##....`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaDiscord: [
			`........................`,
			`......############......`,
			`....################....`,
			`...##################...`,
			`..####################..`,
			`..####################..`,
			`.######################.`,
			`.######################.`,
			`.######..######..######.`,
			`.#####...######...#####.`,
			`.#####...######...#####.`,
			`.#####...######...#####.`,
			`.#####...######...#####.`,
			`.######..######..######.`,
			`.######################.`,
			`.######################.`,
			`..####################..`,
			`..####################..`,
			`..#######......#######..`,
			`...####..........####...`,
			`...###............###...`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaEllipsisH: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`...####...####...####...`,
			`...####...####...####...`,
			`...####...####...####...`,
			`...####...####...####...`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaExclamationTriangle: [
			`........................`,
			`........................`,
			`..........####..........`,
			`..........####..........`,
			`........##....##........`,
			`........##....##........`,
			`......##........##......`,
			`......##...##...##......`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`....##............##....`,
			`....##.....##.....##....`,
			`......##...##...##......`,
			`......##........##......`,
			`........##....##........`,
			`........##....##........`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`........................`,
		],
		FaExpand: [
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`.......##########.......`,
			`.......##########.......`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`.......##########.......`,
			`.......##########.......`,
			`.........######.........`,
			`.........######.........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaEye: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........########........`,
			`........########........`,
			`....####........####....`,
			`....####........####....`,
			`..##......####......##..`,
			`..##......####......##..`,
			`##......####..##......##`,
			`##......####..##......##`,
			`##......########......##`,
			`##......########......##`,
			`..##......####......##..`,
			`..##......####......##..`,
			`....####........####....`,
			`....####........####....`,
			`........########........`,
			`........########........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaEyeSlash: [
			`........................`,
			`........................`,
			`..##....................`,
			`..##....................`,
			`....##....######........`,
			`....##....######........`,
			`....####........####....`,
			`....####........####....`,
			`..##....##..##......##..`,
			`..##....##..##......##..`,
			`##......####..##......##`,
			`##......####..##......##`,
			`##......######........##`,
			`##......######........##`,
			`..##......######....##..`,
			`..##......######....##..`,
			`....####........##......`,
			`....####........##......`,
			`........########..##....`,
			`........########..##....`,
			`....................##..`,
			`....................##..`,
			`........................`,
			`........................`,
		],
		FaFire: [
			`........................`,
			`........................`,
			`.........##.............`,
			`.........##.............`,
			`.........##.............`,
			`.........##.............`,
			`.......##..##...........`,
			`.......##..##...........`,
			`.....##....##..##.......`,
			`.....##....##..##.......`,
			`...##........##..##.....`,
			`...##........##..##.....`,
			`...##..............##...`,
			`...##..............##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##....######....##...`,
			`...##....######....##...`,
			`.....##..######..##.....`,
			`.....##..######..##.....`,
			`.......##########.......`,
			`.......##########.......`,
			`........................`,
			`........................`,
		],
		FaFlag: [
			`........................`,
			`........................`,
			`....##..................`,
			`....##..................`,
			`....################....`,
			`....################....`,
			`....##..........##......`,
			`....##..........##......`,
			`....##........##........`,
			`....##........##........`,
			`....##..........##......`,
			`....##..........##......`,
			`....################....`,
			`....################....`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`........................`,
			`........................`,
		],
		FaGamepad: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##..######........##..`,
			`..##..######........##..`,
			`..##....##......##..##..`,
			`..##....##......##..##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaGift: [
			`........................`,
			`........................`,
			`........###..###........`,
			`........###..###........`,
			`......##...##...##......`,
			`......##...##...##......`,
			`....################....`,
			`....################....`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`....################....`,
			`....################....`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaGlobe: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##...##..##...##....`,
			`....##...##..##...##....`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..####################..`,
			`..####################..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`....##...##..##...##....`,
			`....##...##..##...##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaHardHat: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......#########........`,
			`......###########.......`,
			`.....#############......`,
			`.....#############......`,
			`....###############.....`,
			`...##################...`,
			`...##################...`,
			`...##################...`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaHatCowboy: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........#######.........`,
			`.......#########........`,
			`.......#########........`,
			`.......#########........`,
			`.......#########........`,
			`..##...#########....##..`,
			`..####################..`,
			`..####################..`,
			`..####################..`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaHome: [
			`........................`,
			`........................`,
			`...........##...........`,
			`..........####..........`,
			`.........######.........`,
			`........########........`,
			`.......##########.......`,
			`......############......`,
			`.....##############.....`,
			`....################....`,
			`...##################...`,
			`..####################..`,
			`....################....`,
			`....################....`,
			`....################....`,
			`....######....######....`,
			`....######....######....`,
			`....######....######....`,
			`....######....######....`,
			`....######....######....`,
			`....######....######....`,
			`....######....######....`,
			`........................`,
			`........................`,
		],
		FaImage: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##....##..........##..`,
			`..##....##..........##..`,
			`..##..##..##........##..`,
			`..##..##..##........##..`,
			`..##....##..........##..`,
			`..##....##..........##..`,
			`..##............##..##..`,
			`..##............##..##..`,
			`..##......##..##..####..`,
			`..##......##..##..####..`,
			`..##....##..##......##..`,
			`..##....##..##......##..`,
			`..##..##......##....##..`,
			`..##..##......##....##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaInfoCircle: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaKeyboard: [
			`........................`,
			`........................`,
			`........................`,
			`...##################...`,
			`...##################...`,
			`.##..................##.`,
			`.##..................##.`,
			`.##..######..##..##..##.`,
			`.##..######..##..##..##.`,
			`.##..................##.`,
			`.##..................##.`,
			`.######################.`,
			`.######################.`,
			`.##..##..##..##..##..##.`,
			`.##..##..##..##..##..##.`,
			`.##..##..##..##..##..##.`,
			`.##..##..##..##..##..##.`,
			`.##..................##.`,
			`.##..................##.`,
			`...##################...`,
			`...##################...`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaLightbulb: [
			`...........##...........`,
			`...........##...........`,
			`.##........##........##.`,
			`.##..................##.`,
			`...##....######....##...`,
			`...##....######....##...`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`###..##..........##..###`,
			`###..##..........##..###`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........######.........`,
			`.........######.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........######.........`,
			`.........######.........`,
			`........................`,
			`........................`,
		],
		FaLocationArrow: [
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.######..........######.`,
			`.######..........######.`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........######.........`,
			`.........######.........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
		],
		FaLock: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##############.....`,
			`.....##############.....`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
		],
		FaMagic: [
			`........................`,
			`........................`,
			`....##..........####....`,
			`....##..........####....`,
			`..##..##......######....`,
			`..##..##......######....`,
			`....##......######......`,
			`....##......######......`,
			`..........##..##........`,
			`..........##..##........`,
			`........##..##......##..`,
			`........##..##......##..`,
			`......##..##....##......`,
			`......##..##....##......`,
			`....##..##....##..##....`,
			`....##..##....##..##....`,
			`..##..##....##......##..`,
			`..##..##....##......##..`,
			`..####........##..##....`,
			`..####........##..##....`,
			`........##......##......`,
			`........##......##......`,
			`........................`,
			`........................`,
		],
		FaNewspaper: [
			`........................`,
			`........................`,
			`........############....`,
			`........############....`,
			`......##............##..`,
			`......##............##..`,
			`......##..########..##..`,
			`......##..########..##..`,
			`......##..##....##..##..`,
			`....####..##....##..##..`,
			`....####..########..##..`,
			`..##..##..########..##..`,
			`..##..##............##..`,
			`..##..##..########..##..`,
			`..##..##..########..##..`,
			`..##..##............##..`,
			`..##..##..####......##..`,
			`..##..##..####......##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaPaintBrush: [
			`........................`,
			`........................`,
			`.......############.....`,
			`.......############.....`,
			`.....##..##..##..##.....`,
			`.....##..##..##..##.....`,
			`.....##......##..##.....`,
			`.....##......##..##.....`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##########.......`,
			`.......##########.......`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........######.........`,
			`.........######.........`,
			`........................`,
			`........................`,
		],
		FaPalette: [
			`........................`,
			`........................`,
			`..............######....`,
			`..............######....`,
			`............##......##..`,
			`............##......##..`,
			`......####..##......##..`,
			`......####..##......##..`,
			`....##....####......##..`,
			`....##....####......##..`,
			`....##......##......##..`,
			`....##......##......##..`,
			`......##....##......##..`,
			`......##....##......##..`,
			`....##########......##..`,
			`....##########......##..`,
			`..##........##..##..##..`,
			`..##........##..##..##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaPencil: [
			`..................####..`,
			`..................####..`,
			`................######..`,
			`................######..`,
			`..............######....`,
			`..............######....`,
			`............######......`,
			`............######......`,
			`..........######........`,
			`..........######........`,
			`........######..........`,
			`........######..........`,
			`......######............`,
			`......######............`,
			`....######..............`,
			`....######..............`,
			`..######................`,
			`..######................`,
			`..####..................`,
			`..####..................`,
			`..##....................`,
			`..##....................`,
			`........................`,
			`........................`,
		],
		FaPhone: [
			`........................`,
			`....#####...............`,
			`....#####...............`,
			`..##.....##.............`,
			`..##.....##.............`,
			`..##.....##.............`,
			`..##.....##.............`,
			`..##...##...............`,
			`..##...##...............`,
			`..##...##...............`,
			`..##...##...............`,
			`..##.....##.............`,
			`....##...##.............`,
			`....##.....##....####...`,
			`......##...##....####...`,
			`......##.....####....##.`,
			`........##...####....##.`,
			`........##...........##.`,
			`..........##.........##.`,
			`..........##.........##.`,
			`............#########...`,
			`............#########...`,
			`........................`,
			`........................`,
		],
		FaPlug: [
			`........................`,
			`........................`,
			`........................`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##########.......`,
			`.......##########.......`,
			`.......##########.......`,
			`.......##########.......`,
			`.......##########.......`,
			`.......##########.......`,
			`.......##########.......`,
			`.........######.........`,
			`.........######.........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`........................`,
		],
		FaPlus: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`....################....`,
			`....################....`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaPowerOff: [
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`......##...##...##......`,
			`......##...##...##......`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaRegEnvelope: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaRightFromBracket: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##........##........`,
			`....##........##........`,
			`....##........####......`,
			`....##........####......`,
			`....##..############....`,
			`....##..############....`,
			`....##........####......`,
			`....##........####......`,
			`....##........##........`,
			`....##........##........`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaRotate: [
			`........................`,
			`........................`,
			`..............##........`,
			`..............##........`,
			`..............####......`,
			`..............####......`,
			`....################....`,
			`....################....`,
			`..##..........####......`,
			`..##..........####......`,
			`..##..........##........`,
			`..##..........##....##..`,
			`..##....##..........##..`,
			`........##..........##..`,
			`......####..........##..`,
			`......####..........##..`,
			`....################....`,
			`....################....`,
			`......####..............`,
			`......####..............`,
			`........##..............`,
			`........##..............`,
			`........................`,
			`........................`,
		],
		FaScroll: [
			`........................`,
			`........................`,
			`........................`,
			`......##############....`,
			`......##############....`,
			`....##............####..`,
			`....##............####..`,
			`....##............####..`,
			`....##............####..`,
			`....##............####..`,
			`....##............####..`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`..############....##....`,
			`..############....##....`,
			`..##..........##..##....`,
			`..##..........##..##....`,
			`....##############......`,
			`....##############......`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaServer: [
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##..####..........##..`,
			`..##..####..........##..`,
			`..##................##..`,
			`..##................##..`,
			`..####################..`,
			`..####################..`,
			`..##................##..`,
			`..##................##..`,
			`..##..####..........##..`,
			`..##..####..........##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaShoppingCart: [
			`........................`,
			`........................`,
			`..####..................`,
			`..####..................`,
			`....##..................`,
			`....##..................`,
			`....##################..`,
			`....##################..`,
			`....##..............##..`,
			`....##..............##..`,
			`....##..............##..`,
			`....##..............##..`,
			`......##..........##....`,
			`......##..........##....`,
			`......##..........##....`,
			`......##..........##....`,
			`........##########......`,
			`........##########......`,
			`........................`,
			`......###........###....`,
			`......###........###....`,
			`......###........###....`,
			`........................`,
			`........................`,
		],
		FaSignInAlt: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##....##......##....`,
			`....##....##......##....`,
			`..........####....##....`,
			`..........####....##....`,
			`..##############..##....`,
			`..##############..##....`,
			`..........####....##....`,
			`..........####....##....`,
			`....##....##......##....`,
			`....##....##......##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaSlidersH: [
			`........................`,
			`........................`,
			`..............####......`,
			`..............####......`,
			`............##....##....`,
			`............##....##....`,
			`..############....####..`,
			`..############....####..`,
			`............##....##....`,
			`............##....##....`,
			`..............####......`,
			`..............####......`,
			`......####..............`,
			`......####..............`,
			`....##....##............`,
			`....##....##............`,
			`..####....############..`,
			`..####....############..`,
			`....##....##............`,
			`....##....##............`,
			`......####..............`,
			`......####..............`,
			`........................`,
			`........................`,
		],
		FaSnowflake: [
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.....#..##.##.##..#.....`,
			`......#....##....#......`,
			`.......#...##...#.......`,
			`.....#..#..##..#..#.....`,
			`.....#...#.##.#.....#...`,
			`..........####..........`,
			`...##################...`,
			`...##################...`,
			`..........####..........`,
			`.....#...#.##.#.....#...`,
			`.....#..#..##..#..#.....`,
			`.......#...##...#.......`,
			`......#....##....#......`,
			`.....#..#..##..#..#.....`,
			`...........##...........`,
			`.........#.##.#.........`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaStar: [
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.########......########.`,
			`.########......########.`,
			`.##..................##.`,
			`.##..................##.`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`...##.....####.....##...`,
			`...##.....####.....##...`,
			`...##...##....##...##...`,
			`...##...##....##...##...`,
			`...#####........#####...`,
			`...#####........#####...`,
			`........................`,
			`........................`,
		],
		FaStop: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaTable: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..####################..`,
			`..####################..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..####################..`,
			`..####################..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaThumbtack: [
			`........................`,
			`......############......`,
			`......############......`,
			`........##....##........`,
			`........##....##........`,
			`........##....##........`,
			`........##....##........`,
			`......##........##......`,
			`......##........##......`,
			`....##............##....`,
			`....##............##....`,
			`....################....`,
			`....################....`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaTag: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....###########........`,
			`.....############.......`,
			`.....#############......`,
			`.....##############.....`,
			`.....##...##########....`,
			`.....##...###########...`,
			`.....##...###########...`,
			`.....##...##########....`,
			`.....##############.....`,
			`.....#############......`,
			`.....############.......`,
			`.....###########........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaTimes: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........##..##.........`,
			`.........##..##.........`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaTrash: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`..####################..`,
			`..####################..`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaTrophy: [
			`........................`,
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`..######........######..`,
			`..######........######..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`....####........####....`,
			`....####........####....`,
			`......##........##......`,
			`......##........##......`,
			`........########........`,
			`........########........`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaTshirt: [
			`........................`,
			`........................`,
			`........................`,
			`..########....########..`,
			`..########....########..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##................##..`,
			`..##................##..`,
			`..######........######..`,
			`..######........######..`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`........########........`,
			`........########........`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaUpload: [
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`.......##########.......`,
			`.......##########.......`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaUser: [
			`........................`,
			`........................`,
			`..........####..........`,
			`..........####..........`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`...##################...`,
			`...##################...`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........######.........`,
			`.........######.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`........................`,
			`........................`,
		],
		FaUserCheck: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.........#..............`,
			`.......#####............`,
			`......#######...........`,
			`......#######...........`,
			`.....#########..........`,
			`......#######...........`,
			`......#######...........`,
			`.......#####............`,
			`.........#..............`,
			`.........#..............`,
			`......#######.........##`,
			`.....#########.......###`,
			`...###############..####`,
			`...################.####`,
			`...####################.`,
			`...############.#######.`,
			`...############..#####..`,
			`..................###...`,
			`........................`,
			`........................`,
		],
		FaUserPlus: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........######.........`,
			`.........######.........`,
			`........................`,
			`........................`,
			`........########........`,
			`........########........`,
			`......##..........##....`,
			`......##..........##....`,
			`....##..........######..`,
			`....##..........######..`,
			`....##............##....`,
			`....##............##....`,
			`........................`,
			`........................`,
		],
		FaUserShield: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....##............##....`,
			`....##............##....`,
			`......##........##......`,
			`......##........##......`,
			`........##....##........`,
			`........##....##........`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`........................`,
		],
		FaUserXmark: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........######.........`,
			`.........######.........`,
			`........................`,
			`........................`,
			`........######..........`,
			`........######..........`,
			`......##........##..##..`,
			`......##........##..##..`,
			`....##............##....`,
			`....##............##....`,
			`....##..........##..##..`,
			`....##..........##..##..`,
			`........................`,
			`........................`,
		],
		FaUsers: [
			`........................`,
			`........................`,
			`.....######....####.....`,
			`.....######....####.....`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`.....######....####.....`,
			`.....######....####.....`,
			`........................`,
			`........................`,
			`....########....####....`,
			`....########....####....`,
			`..##........##......##..`,
			`..##........##......##..`,
			`##............##......##`,
			`##............##......##`,
			`##............##......##`,
			`##............##......##`,
			`........................`,
			`........................`,
		],
		FaVideo: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....############........`,
			`....############........`,
			`..##............##..##..`,
			`..##............##..##..`,
			`..##............######..`,
			`..##............######..`,
			`..##............######..`,
			`..##............######..`,
			`..##............######..`,
			`..##............######..`,
			`..##............##..##..`,
			`..##............##..##..`,
			`....############........`,
			`....############........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaVolumeUp: [
			`........................`,
			`........................`,
			`.........##..######.....`,
			`.........##..######.....`,
			`.......####........##...`,
			`.......####........##...`,
			`.....##..##..####....##.`,
			`.....##..##..####....##.`,
			`.####....##......##..##.`,
			`.####....##......##..##.`,
			`.##......##..##..##..##.`,
			`.##......##..##..##..##.`,
			`.##......##..##..##..##.`,
			`.##......##..##..##..##.`,
			`.####....##......##..##.`,
			`.####....##......##..##.`,
			`.....##..##..####....##.`,
			`.....##..##..####....##.`,
			`.......####........##...`,
			`.......####........##...`,
			`.........##..######.....`,
			`.........##..######.....`,
			`........................`,
			`........................`,
		],
		FaX: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........##..##.........`,
			`.........##..##.........`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FiCamera: [
			`........................`,
			`........................`,
			`........................`,
			`........########........`,
			`........########........`,
			`....####........####....`,
			`....####........####....`,
			`..##................##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
		],
		FiClock: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##............##....`,
			`....##............##....`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.........##.....##..`,
			`..##.........##.....##..`,
			`..##...........##...##..`,
			`..##...........##...##..`,
			`..##................##..`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FiLock: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##############.....`,
			`.....##############.....`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
		],
		FiRefreshCw: [
			`........................`,
			`........................`,
			`..............##........`,
			`..............##........`,
			`..............####......`,
			`..............####......`,
			`....################....`,
			`....################....`,
			`..##..........####......`,
			`..##..........####......`,
			`..##..........##........`,
			`..##..........##....##..`,
			`..##....##..........##..`,
			`........##..........##..`,
			`......####..........##..`,
			`......####..........##..`,
			`....################....`,
			`....################....`,
			`......####..............`,
			`......####..............`,
			`........##..............`,
			`........##..............`,
			`........................`,
			`........................`,
		],
		FiSliders: [
			`........................`,
			`........................`,
			`..............####......`,
			`..............####......`,
			`............##....##....`,
			`............##....##....`,
			`..############....####..`,
			`..############....####..`,
			`............##....##....`,
			`............##....##....`,
			`..............####......`,
			`..............####......`,
			`......####..............`,
			`......####..............`,
			`....##....##............`,
			`....##....##............`,
			`..####....############..`,
			`..####....############..`,
			`....##....##............`,
			`....##....##............`,
			`......####..............`,
			`......####..............`,
			`........................`,
			`........................`,
		],
		FiTrash2: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`..####################..`,
			`..####################..`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FiUpload: [
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`.......##########.......`,
			`.......##########.......`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
			`........................`,
		],
		FiUsers: [
			`........................`,
			`........................`,
			`.....######....####.....`,
			`.....######....####.....`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`.....######....####.....`,
			`.....######....####.....`,
			`........................`,
			`........................`,
			`....########....####....`,
			`....########....####....`,
			`..##........##......##..`,
			`..##........##......##..`,
			`##............##......##`,
			`##............##......##`,
			`##............##......##`,
			`##............##......##`,
			`........................`,
			`........................`,
		],
		FiX: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........##..##.........`,
			`.........##..##.........`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		IoChatboxEllipsesOutline: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....##############..##..`,
			`....##############..##..`,
			`..................####..`,
			`..................####..`,
			`....................##..`,
			`....................##..`,
			`........................`,
			`........................`,
		],
		LuCross: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`....################....`,
			`....################....`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		LuExternalLink: [
			`........................`,
			`........................`,
			`........................`,
			`.............########...`,
			`.............########...`,
			`.....######......####...`,
			`.....######......####...`,
			`...##..........##..##...`,
			`...##..........##..##...`,
			`...##........##....##...`,
			`...##........##....##...`,
			`...##......##...........`,
			`...##......##...........`,
			`...##....##......##.....`,
			`...##....##......##.....`,
			`...##............##.....`,
			`...##............##.....`,
			`...##............##.....`,
			`...##............##.....`,
			`.....############.......`,
			`.....############.......`,
			`........................`,
			`........................`,
			`........................`,
		],
		LuMail: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		LuSwords: [
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##########.......`,
			`.......##########.......`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
		],
		LuWind: [
			`........................`,
			`.......#####............`,
			`.......#####............`,
			`............##..........`,
			`............##..........`,
			`............##..####....`,
			`............##..####....`,
			`..##########........##..`,
			`..##########........##..`,
			`....................##..`,
			`....................##..`,
			`..##################....`,
			`..##################....`,
			`........................`,
			`........................`,
			`..############..........`,
			`..############..........`,
			`..............##........`,
			`..............##........`,
			`.........#####..........`,
			`.........#####..........`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdAdd: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`....################....`,
			`....################....`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdChevronLeft: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`..............##........`,
			`..............##........`,
			`............##..........`,
			`............##..........`,
			`..........##............`,
			`..........##............`,
			`........##..............`,
			`........##..............`,
			`..........##............`,
			`..........##............`,
			`............##..........`,
			`............##..........`,
			`..............##........`,
			`..............##........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdChevronRight: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........##..............`,
			`........##..............`,
			`..........##............`,
			`..........##............`,
			`............##..........`,
			`............##..........`,
			`..............##........`,
			`..............##........`,
			`............##..........`,
			`............##..........`,
			`..........##............`,
			`..........##............`,
			`........##..............`,
			`........##..............`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdClose: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........##..##.........`,
			`.........##..##.........`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdDelete: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`..####################..`,
			`..####################..`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		MdDeleteOutline: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`..####################..`,
			`..####################..`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		MdFullscreen: [
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`.......##########.......`,
			`.......##########.......`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`.......##########.......`,
			`.......##########.......`,
			`.........######.........`,
			`.........######.........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdFullscreenExit: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........########........`,
			`........########........`,
			`........##....##........`,
			`........##....##........`,
			`........##....##........`,
			`........##....##........`,
			`........########........`,
			`........########........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdLeaderboard: [
			`........................`,
			`..#####.................`,
			`..#####.................`,
			`.......##...............`,
			`.......##...............`,
			`.......#######..........`,
			`.......#######..........`,
			`.......##.....##........`,
			`.......##.....##........`,
			`..#####.......##........`,
			`..#####.......##........`,
			`..............########..`,
			`..............########..`,
			`..#####.......##........`,
			`..#####.......##........`,
			`.......##.....##........`,
			`.......##.....##........`,
			`.......#######..........`,
			`.......#######..........`,
			`.......##...............`,
			`.......##...............`,
			`..#####.................`,
			`..#####.................`,
			`........................`,
		],
		MdOutlineFastfood: [
			`........................`,
			`........................`,
			`...........#............`,
			`........#######.........`,
			`.......#########........`,
			`......#####.#####.......`,
			`.....###.#####.###......`,
			`.....#############......`,
			`.....#############......`,
			`....###############.....`,
			`....###############.....`,
			`..###################...`,
			`..###################...`,
			`....###############.....`,
			`....###############.....`,
			`..###################...`,
			`..###################...`,
			`....###############.....`,
			`....###############.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdSave: [
			`........................`,
			`........................`,
			`....##############......`,
			`....##############......`,
			`..##..............##....`,
			`..##..............##....`,
			`..##..######........##..`,
			`..##..######........##..`,
			`..##..######........##..`,
			`..##..######........##..`,
			`..##................##..`,
			`..##................##..`,
			`..##....########....##..`,
			`..##....########....##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		MdSearch: [
			`........................`,
			`........................`,
			`......########..........`,
			`......########..........`,
			`....##........##........`,
			`....##........##........`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`....##........##........`,
			`....##........##........`,
			`......########..##......`,
			`......########..##......`,
			`..................##....`,
			`..................##....`,
			`....................##..`,
			`....................##..`,
			`........................`,
			`........................`,
		],
		PiBackpack: [
			`........................`,
			`........................`,
			`..........####..........`,
			`..........####..........`,
			`........##....##........`,
			`........##....##........`,
			`.....##############.....`,
			`.....##############.....`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..##########..##...`,
			`...##..##########..##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##....######....##...`,
			`...##....######....##...`,
			`...##..##......##..##...`,
			`...##..##......##..##...`,
			`...##..##......##..##...`,
			`...##..##......##..##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
		],
		PiSneaker: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`...............######...`,
			`...............######...`,
			`...............######...`,
			`...............######...`,
			`..###################...`,
			`...##################...`,
			`....#################...`,
			`.....################...`,
			`....#.###############...`,
			`...#...##############...`,
			`..####################..`,
			`..####################..`,
			`..####################..`,
			`........................`,
			`........................`,
			`........................`,
		],
		TbLayoutGrid: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..####################..`,
			`..####################..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		TbPlanet: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##..##........##....`,
			`....##..##........##....`,
			`..##....##..........##..`,
			`..##....##..........##..`,
			`..##......####....####..`,
			`..##......####....####..`,
			`..##..........####..##..`,
			`..##..........####..##..`,
			`..####..............##..`,
			`..####..............##..`,
			`..##..####......######..`,
			`..##..####......######..`,
			`..##......##..##....##..`,
			`..##......##..##....##..`,
			`....##....##..##..##....`,
			`....##....##..##..##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		TbShovel: [
			`........................`,
			`........................`,
			`........................`,
			`.................###....`,
			`................####....`,
			`...............#####....`,
			`..............#####.....`,
			`.............#####......`,
			`............#####.......`,
			`...........#####........`,
			`..........#####.........`,
			`.........#####..........`,
			`........#####...........`,
			`.......#####............`,
			`....#######.............`,
			`....#######.............`,
			`....#######.............`,
			`....#######.............`,
			`.....#####..............`,
			`.....#####..............`,
			`......###...............`,
			`.......#................`,
			`........................`,
			`........................`,
		],
		FaFileCode: [
			`........................`,
			`........................`,
			`...############.........`,
			`...############.........`,
			`...##........####.......`,
			`...##........##.##......`,
			`...##........##..##.....`,
			`...##........########...`,
			`...##........########...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##....#....#....##...`,
			`...##...##....##...##...`,
			`...##..##......##..##...`,
			`...##.##........##.##...`,
			`...##..##......##..##...`,
			`...##...##....##...##...`,
			`...##....#....#....##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##################...`,
			`...##################...`,
			`........................`,
			`........................`,
		],
		FaFolder: [
			`........................`,
			`........................`,
			`........................`,
			`.########...............`,
			`.########...............`,
			`.##....######...........`,
			`.##....##############...`,
			`.##.................##..`,
			`.##.................##..`,
			`.#####################..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.#####################..`,
			`.#####################..`,
			`........................`,
			`........................`,
			`........................`,
		],
	},
	_4 = h4(g4.BiParty, `BiParty`),
	n1e = h4(g4.FaAnglesRight, `FaAnglesRight`),
	r1e = h4(g4.FaArchive, `FaArchive`),
	i1e = h4(g4.FaArrowCircleUp, `FaArrowCircleUp`),
	a1e = h4(g4.FaArrowCircleDown, `FaArrowCircleDown`),
	v4 = h4(g4.FaArrowRight, `FaArrowRight`),
	y4 = h4(g4.FaBan, `FaBan`),
	o1e = h4(g4.FaBars, `FaBars`),
	b4 = h4(g4.FaBolt, `FaBolt`),
	s1e = h4(g4.FaBoxOpen, `FaBoxOpen`),
	c1e = h4(g4.FaCamera, `FaCamera`),
	x4 = h4(g4.FaChartBar, `FaChartBar`),
	S4 = h4(g4.FaCheck, `FaCheck`),
	C4 = h4(g4.FaCog, `FaCog`),
	w4 = h4(g4.FaCoins, `FaCoins`),
	T4 = h4(g4.FaCommentDots, `FaCommentDots`),
	E4 = h4(g4.FaCompass, `FaCompass`),
	D4 = h4(g4.FaCopy, `FaCopy`),
	O4 = h4(g4.FaCrown, `FaCrown`),
	k4 = h4(g4.FaCube, `FaCube`),
	A4 = h4(g4.FaDesktop, `FaDesktop`),
	l1e = h4(g4.FaDice, `FaDice`),
	j4 = h4(g4.FaDiscord, `FaDiscord`),
	M4 = h4(g4.FaEllipsisH, `FaEllipsisH`),
	u1e = h4(g4.FaExclamationTriangle, `FaExclamationTriangle`),
	d1e = h4(g4.FaFileCode, `FaFileCode`),
	f1e = h4(g4.FaFolder, `FaFolder`),
	p1e = h4(g4.FaExpand, `FaExpand`),
	N4 = h4(g4.FaEye, `FaEye`),
	P4 = h4(g4.FaEyeSlash, `FaEyeSlash`),
	F4 = h4(g4.FaFire, `FaFire`),
	I4 = h4(g4.FaFlag, `FaFlag`),
	L4 = h4(g4.FaGamepad, `FaGamepad`),
	R4 = h4(g4.FaGift, `FaGift`),
	z4 = h4(g4.FaGlobe, `FaGlobe`),
	m1e = h4(g4.FaHardHat, `FaHardHat`),
	B4 = h4(g4.FaHatCowboy, `FaHatCowboy`),
	V4 = h4(g4.FaHome, `FaHome`),
	h1e = h4(g4.FaImage, `FaImage`),
	g1e = h4(g4.FaInfoCircle, `FaInfoCircle`),
	_1e = h4(g4.FaKeyboard, `FaKeyboard`),
	H4 = h4(g4.FaLightbulb, `FaLightbulb`),
	v1e = h4(g4.FaLocationArrow, `FaLocationArrow`),
	U4 = h4(g4.FaLock, `FaLock`),
	W4 = h4(g4.FaMagic, `FaMagic`),
	G4 = h4(g4.FaNewspaper, `FaNewspaper`),
	K4 = h4(g4.FaPaintBrush, `FaPaintBrush`),
	y1e = h4(g4.FaPalette, `FaPalette`),
	b1e = h4(g4.FaPencil, `FaPencil`),
	x1e = h4(g4.FaPhone, `FaPhone`),
	q4 = h4(g4.FaPlug, `FaPlug`),
	J4 = h4(g4.FaPlus, `FaPlus`),
	S1e = h4(g4.FaPowerOff, `FaPowerOff`),
	Y4 = h4(g4.FaRegEnvelope, `FaRegEnvelope`),
	X4 = h4(g4.FaRightFromBracket, `FaRightFromBracket`),
	Z4 = h4(g4.FaRotate, `FaRotate`),
	C1e = h4(g4.FaScroll, `FaScroll`),
	w1e = h4(g4.FaServer, `FaServer`),
	Q4 = h4(g4.FaShoppingCart, `FaShoppingCart`),
	$4 = h4(g4.FaSignInAlt, `FaSignInAlt`),
	T1e = h4(g4.FaSlidersH, `FaSlidersH`),
	e3 = h4(g4.FaSnowflake, `FaSnowflake`),
	t3 = h4(g4.FaStar, `FaStar`),
	E1e = h4(g4.FaStop, `FaStop`),
	D1e = h4(g4.FaTable, `FaTable`),
	n3 = h4(g4.FaThumbtack, `FaThumbtack`),
	O1e = h4(g4.FaTag, `FaTag`),
	r3 = h4(g4.FaTimes, `FaTimes`),
	i3 = h4(g4.FaTrash, `FaTrash`),
	a3 = h4(g4.FaTrophy, `FaTrophy`),
	o3 = h4(g4.FaTshirt, `FaTshirt`),
	k1e = h4(g4.FaUpload, `FaUpload`),
	A1e = h4(g4.FaUser, `FaUser`),
	s3 = h4(g4.FaUserCheck, `FaUserCheck`),
	c3 = h4(g4.FaUserPlus, `FaUserPlus`),
	j1e = h4(g4.FaUserShield, `FaUserShield`),
	l3 = h4(g4.FaUserXmark, `FaUserXmark`),
	u3 = h4(g4.FaUsers, `FaUsers`),
	d3 = h4(g4.FaVideo, `FaVideo`),
	M1e = h4(g4.FaVolumeUp, `FaVolumeUp`),
	f3 = h4(g4.FaX, `FaX`),
	N1e = h4(g4.FiCamera, `FiCamera`),
	p3 = h4(g4.FiClock, `FiClock`),
	P1e = h4(g4.FiLock, `FiLock`),
	m3 = h4(g4.FiRefreshCw, `FiRefreshCw`),
	h3 = h4(g4.FiSliders, `FiSliders`),
	F1e = h4(g4.FiTrash2, `FiTrash2`),
	I1e = h4(g4.FiUpload, `FiUpload`),
	g3 = h4(g4.FiUsers, `FiUsers`),
	_3 = h4(g4.FiX, `FiX`),
	v3 = h4(g4.IoChatboxEllipsesOutline, `IoChatboxEllipsesOutline`),
	y3 = h4(g4.LuCross, `LuCross`),
	L1e = h4(g4.LuExternalLink, `LuExternalLink`),
	b3 = h4(g4.LuMail, `LuMail`),
	x3 = h4(g4.LuSwords, `LuSwords`),
	R1e = h4(g4.LuWind, `LuWind`),
	z1e = h4(g4.MdAdd, `MdAdd`),
	B1e = h4(g4.MdChevronLeft, `MdChevronLeft`),
	S3 = h4(g4.MdChevronRight, `MdChevronRight`),
	V1e = h4(g4.MdClose, `MdClose`),
	H1e = h4(g4.MdDelete, `MdDelete`),
	U1e = h4(g4.MdDeleteOutline, `MdDeleteOutline`),
	W1e = h4(g4.MdFullscreen, `MdFullscreen`),
	G1e = h4(g4.MdFullscreenExit, `MdFullscreenExit`),
	C3 = h4(g4.MdLeaderboard, `MdLeaderboard`),
	K1e = h4(g4.MdOutlineFastfood, `MdOutlineFastfood`),
	w3 = h4(g4.MdSave, `MdSave`),
	T3 = h4(g4.MdSearch, `MdSearch`),
	q1e = h4(g4.PiBackpack, `PiBackpack`),
	J1e = h4(g4.PiSneaker, `PiSneaker`),
	Y1e = h4(g4.TbLayoutGrid, `TbLayoutGrid`),
	E3 = h4(g4.TbPlanet, `TbPlanet`),
	X1e = h4(g4.TbShovel, `TbShovel`);
function D3({ children: e, ...t }) {
	return e == null || e === ``
		? null
		: (0, K.jsx)(w, { color: `red`, w: `full`, ...t, children: e });
}
var O3 = {
		borderRadius: 0,
		backgroundColor: `black`,
		boxShadow: `inset 0 0 0 2px rgba(160, 160, 160, 1)`,
		_focus: { boxShadow: `inset 0 0 0 2px rgba(255, 255, 255, 1)` },
	},
	k3 = {
		...O3,
		color: `white`,
		_hover: { boxShadow: `inset 0 0 0 2px rgba(200, 200, 200, 1)` },
		css: { borderRadius: `0 !important` },
	},
	A3 = {
		"data-bwignore": !0,
		"data-1p-ignore": !0,
		"data-lpignore": `true`,
		"data-form-type": `other`,
	},
	j3 = ({
		autoFocus: e,
		width: t,
		type: n = `text`,
		doubleColumn: r,
		disabled: i,
		value: a,
		onChange: o,
		onKeyPress: s,
		error: c,
		errorText: l,
		placeholder: u,
		id: d,
		maxLength: f,
		ref: p,
		inputProps: m,
		style: h,
		styleDiv: g,
		hideRevealToggle: _,
	}) => {
		let v = t || (r ? `50%` : `100%`),
			{ type: y, ...b } = m || {},
			ee = y || n,
			te = ee === `password` && !_,
			[ne, re] = (0, k.useState)(!1),
			x = te && ne ? `text` : ee,
			ie = te
				? (0, K.jsx)(`button`, {
						type: `button`,
						tabIndex: -1,
						"aria-label": ne ? `Hide password` : `Show password`,
						onClick: () => re((e) => !e),
						style: {
							display: `flex`,
							alignItems: `center`,
							justifyContent: `center`,
							background: `transparent`,
							border: `none`,
							cursor: `pointer`,
							color: `rgba(160, 160, 160, 1)`,
							fontSize: `1.1em`,
						},
						onMouseEnter: (e) => (e.currentTarget.style.color = `white`),
						onMouseLeave: (e) =>
							(e.currentTarget.style.color = `rgba(160, 160, 160, 1)`),
						children: ne ? (0, K.jsx)(P4, {}) : (0, K.jsx)(N4, {}),
					})
				: void 0;
		return (0, K.jsxs)(Uve, {
			invalid: c,
			width: v,
			style: g,
			children: [
				(0, K.jsx)(ow, {
					endElement: ie,
					endElementProps: { h: `100%`, w: `2.5em` },
					children: (0, K.jsx)(rw, {
						id: d,
						ref: p,
						type: x,
						disabled: i,
						value: a,
						onChange: o,
						onKeyPress: s,
						placeholder: u,
						autoFocus: e,
						spellCheck: !1,
						autoComplete: `off`,
						...A3,
						...O3,
						fontSize: Lr(`1em`, `1.2em`, `1.5em`),
						p: `1em`,
						paddingLeft: `0.4em`,
						paddingRight: te ? `2.5em` : void 0,
						maxLength: f,
						color: i ? `rgba(255, 255, 255, 0.6)` : `inherit`,
						textDecoration: `none`,
						...b,
						css: h,
					}),
				}),
				(0, K.jsx)(Wve, { children: l || `Invalid input` }),
			],
		});
	},
	M3 = (e) =>
		(0, K.jsxs)(`label`, {
			style: { width: `100%` },
			...e,
			children: [
				(0, K.jsx)(Pr, {
					label: e.tooltip,
					placement: `left-start`,
					children: (0, K.jsx)(w, {
						fontSize: Lr(`0.8em`, `1em`, `1.2em`),
						children: e.text,
					}),
				}),
				e.children,
			],
		});
function N3(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t];
		for (var r in n) r !== `__proto__` && (e[r] = n[r]);
	}
	return e;
}
var Z1e = {
	read: function (e) {
		return (
			e[0] === `"` && (e = e.slice(1, -1)),
			e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent)
		);
	},
	write: function (e) {
		return encodeURIComponent(e).replace(
			/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,
			decodeURIComponent,
		);
	},
};
function P3(e, t) {
	function n(n, r, i) {
		if (!(typeof document > `u`)) {
			(i = N3({}, t, i)),
				typeof i.expires == `number` &&
					(i.expires = new Date(Date.now() + i.expires * 864e5)),
				(i.expires &&= i.expires.toUTCString()),
				(n = encodeURIComponent(n)
					.replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
					.replace(/[()]/g, escape));
			var a = ``;
			for (var o in i)
				i[o] &&
					((a += `; ` + o), i[o] !== !0 && (a += `=` + i[o].split(`;`)[0]));
			return (document.cookie = n + `=` + e.write(r, n) + a);
		}
	}
	function r(t) {
		if (!(typeof document > `u` || (arguments.length && !t))) {
			for (
				var n = document.cookie ? document.cookie.split(`; `) : [],
					r = {},
					i = 0;
				i < n.length;
				i++
			) {
				var a = n[i].split(`=`),
					o = a.slice(1).join(`=`);
				try {
					var s = decodeURIComponent(a[0]);
					if ((s in r || (r[s] = e.read(o, s)), t === s)) break;
				} catch {}
			}
			return t ? r[t] : r;
		}
	}
	return Object.create(
		{
			set: n,
			get: r,
			remove: function (e, t) {
				n(e, ``, N3({}, t, { expires: -1 }));
			},
			withAttributes: function (e) {
				return P3(this.converter, N3({}, this.attributes, e));
			},
			withConverter: function (e) {
				return P3(N3({}, this.converter, e), this.attributes);
			},
		},
		{
			attributes: { value: Object.freeze(t) },
			converter: { value: Object.freeze(e) },
		},
	);
}
P3(Z1e, { path: `/` });
var Q1e = (e) =>
		(0, K.jsxs)(`svg`, {
			viewBox: `0 0 71 55`,
			fill: `none`,
			xmlns: `http://www.w3.org/2000/svg`,
			...e,
			children: [
				(0, K.jsx)(`g`, {
					clipPath: `url(#clip0)`,
					children: (0, K.jsx)(`path`, {
						d: `M60.1045 4.8978C55.5792 2.8214 50.7265 1.2916 45.6527 0.41542C45.5603 0.39851 45.468 0.440769 45.4204 0.525289C44.7963 1.6353 44.105 3.0834 43.6209 4.2216C38.1637 3.4046 32.7345 3.4046 27.3892 4.2216C26.905 3.0581 26.1886 1.6353 25.5617 0.525289C25.5141 0.443589 25.4218 0.40133 25.3294 0.41542C20.2584 1.2888 15.4057 2.8186 10.8776 4.8978C10.8384 4.9147 10.8048 4.9429 10.7825 4.9795C1.57795 18.7309 -0.943561 32.1443 0.293408 45.3914C0.299005 45.4562 0.335386 45.5182 0.385761 45.5576C6.45866 50.0174 12.3413 52.7249 18.1147 54.5195C18.2071 54.5477 18.305 54.5139 18.3638 54.4378C19.7295 52.5728 20.9469 50.6063 21.9907 48.5383C22.0523 48.4172 21.9935 48.2735 21.8676 48.2256C19.9366 47.4931 18.0979 46.6 16.3292 45.5858C16.1893 45.5041 16.1781 45.304 16.3068 45.2082C16.679 44.9293 17.0513 44.6391 17.4067 44.3461C17.471 44.2926 17.5606 44.2813 17.6362 44.3151C29.2558 49.6202 41.8354 49.6202 53.3179 44.3151C53.3935 44.2785 53.4831 44.2898 53.5502 44.3433C53.9057 44.6363 54.2779 44.9293 54.6529 45.2082C54.7816 45.304 54.7732 45.5041 54.6333 45.5858C52.8646 46.6197 51.0259 47.4931 49.0921 48.2228C48.9662 48.2707 48.9102 48.4172 48.9718 48.5383C50.038 50.6034 51.2554 52.5699 52.5959 54.435C52.6519 54.5139 52.7526 54.5477 52.845 54.5195C58.6464 52.7249 64.529 50.0174 70.6019 45.5576C70.6551 45.5182 70.6887 45.459 70.6943 45.3942C72.1747 30.0791 68.2147 16.7757 60.1968 4.9823C60.1772 4.9429 60.1437 4.9147 60.1045 4.8978ZM23.7259 37.3253C20.2276 37.3253 17.3451 34.1136 17.3451 30.1693C17.3451 26.225 20.1717 23.0133 23.7259 23.0133C27.308 23.0133 30.1626 26.2532 30.1066 30.1693C30.1066 34.1136 27.28 37.3253 23.7259 37.3253ZM47.3178 37.3253C43.8196 37.3253 40.9371 34.1136 40.9371 30.1693C40.9371 26.225 43.7636 23.0133 47.3178 23.0133C50.9 23.0133 53.7545 26.2532 53.6986 30.1693C53.6986 34.1136 50.9 37.3253 47.3178 37.3253Z`,
						fill: `#ffffff`,
					}),
				}),
				(0, K.jsx)(`defs`, {
					children: (0, K.jsx)(`clipPath`, {
						id: `clip0`,
						children: (0, K.jsx)(`rect`, {
							width: 71,
							height: 55,
							fill: `white`,
						}),
					}),
				}),
			],
		}),
	$1e = (e) =>
		(0, K.jsx)(`svg`, {
			viewBox: `0 0 24 24`,
			width: 24,
			height: 24,
			xmlns: `http://www.w3.org/2000/svg`,
			...e,
			children: (0, K.jsxs)(`g`, {
				transform: `matrix(1, 0, 0, 1, 27.009001, -39.238998)`,
				children: [
					(0, K.jsx)(`path`, {
						fill: `#4285F4`,
						d: `M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z`,
					}),
					(0, K.jsx)(`path`, {
						fill: `#34A853`,
						d: `M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z`,
					}),
					(0, K.jsx)(`path`, {
						fill: `#FBBC05`,
						d: `M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z`,
					}),
					(0, K.jsx)(`path`, {
						fill: `#EA4335`,
						d: `M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z`,
					}),
				],
			}),
		});
function F3() {
	return `https://miniblox.io`;
}
var e0e = new Set([
	`miniblox.io`,
	`www.miniblox.io`,
	`miniblox.online`,
	`miniblox.org`,
	`coolmathblox.ca`,
	`staging.miniblox.io`,
]);
function I3(e) {
	try {
		let { hostname: t } = new URL(e);
		return t === `localhost` || t === `127.0.0.1` || e0e.has(t);
	} catch {
		return !1;
	}
}
function L3() {
	if (typeof window > `u`) return !1;
	let e = window.location.origin;
	return e === F3() ? !1 : !I3(e);
}
var t0e = `miniblox-oauth-bridge`;
function n0e(e, t) {
	let n = F3(),
		r = `${n}/oauth-bridge.html#origin=${encodeURIComponent(window.location.origin)}`,
		i = window.open(
			r,
			`miniblox-oauth-bridge`,
			`width=500,height=650,menubar=no,toolbar=no,location=no`,
		);
	if (!i) {
		t(
			`Couldn't open the Google sign-in window. Please allow popups and try again.`,
		);
		return;
	}
	let a = !1,
		o = () => {
			(a = !0), window.removeEventListener(`message`, s), clearInterval(c);
		},
		s = (r) => {
			if (r.origin !== n) return;
			let s = r.data;
			if (!(!s || s.source !== t0e) && !a) {
				o();
				try {
					i.close();
				} catch {}
				typeof s.token == `string` && s.token
					? e(s.token)
					: t(
							typeof s.error == `string` && s.error
								? s.error
								: `Google sign-in failed. Please try again.`,
						);
			}
		};
	window.addEventListener(`message`, s);
	let c = setInterval(() => {
		!a && i.closed && (o(), t(`Google sign-in was cancelled.`));
	}, 500);
}
var R3 = `966152754886225980`,
	z3 = `discord-oauth-popup`,
	B3 = `discord-oauth-popup-result`,
	r0e = 300 * 1e3,
	i0e = 600 * 1e3;
function a0e(e) {
	return e === `connections` ? `/connections/discord` : `/oauth/${e}/discord`;
}
function V3(e) {
	if (typeof window < `u` && !I3(window.location.origin))
		return `${F3()}/discord-bridge.html#face=${encodeURIComponent(window.location.origin)}&flow=${e}`;
	let t = new URLSearchParams();
	return (
		t.set(`client_id`, R3),
		t.set(`redirect_uri`, `${window.location.origin}/?path=${a0e(e)}`),
		t.set(`response_type`, `token`),
		t.set(`scope`, `identify email`),
		`https://discord.com/api/oauth2/authorize?${t.toString()}`
	);
}
function H3(e) {
	try {
		localStorage.removeItem(e);
	} catch {}
}
function U3(e, t, n) {
	let r = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
	try {
		localStorage.setItem(z3, r);
	} catch {
		return !1;
	}
	H3(B3);
	let i = window.open(
		V3(e),
		`miniblox-discord-oauth`,
		`width=500,height=800,menubar=no,toolbar=no,location=no`,
	);
	if (!i) return H3(z3), !1;
	let a = !1,
		o = () => {
			(a = !0),
				window.removeEventListener(`storage`, c),
				clearInterval(l),
				clearTimeout(u),
				H3(z3),
				H3(B3);
			try {
				i.close();
			} catch {}
		},
		s = () => {
			if (a) return;
			let e = null;
			try {
				e = localStorage.getItem(B3);
			} catch {
				e = null;
			}
			if (!e) return;
			let i;
			try {
				i = JSON.parse(e);
			} catch {
				return;
			}
			if (!i || i.nonce !== r) return;
			let s = i.token;
			if ((o(), typeof s == `string` && s)) t(s);
			else {
				let e = i.error === `access_denied`;
				n(
					e
						? `Discord login cancelled`
						: `Discord sign-in failed. Please try again.`,
					e,
				);
			}
		},
		c = (e) => {
			e.key === B3 && s();
		};
	window.addEventListener(`storage`, c);
	let l = window.setInterval(s, 400),
		u = window.setTimeout(() => {
			a || o();
		}, r0e);
	return !0;
}
function W3(e, t = null) {
	let n = null;
	try {
		n = localStorage.getItem(z3);
	} catch {
		n = null;
	}
	if (!n) return !1;
	let r = parseInt(n.split(`-`)[0], 10);
	if (!Number.isFinite(r) || Date.now() - r > i0e) return H3(z3), !1;
	try {
		localStorage.setItem(
			B3,
			JSON.stringify({ nonce: n, token: e ?? null, error: t ?? null }),
		);
	} catch {
		return !1;
	}
	H3(z3);
	try {
		window.close();
	} catch {}
	return !0;
}
function o0e() {
	let e = new URLSearchParams(window.location.search).get(`path`) || ``;
	return /^\/(oauth\/(signin|signup)|connections)\/discord$/.test(e);
}
function s0e() {
	if (!o0e()) return !1;
	let e = new URLSearchParams(window.location.hash.replace(/^#/, ``)),
		t = new URLSearchParams(window.location.search);
	if (!W3(e.get(`access_token`), e.get(`error`) || t.get(`error`))) return !1;
	try {
		document.body.innerHTML = `<div style="font-family:system-ui,sans-serif;display:flex;height:100vh;align-items:center;justify-content:center;background:#1b1730;color:#efeaff">You can close this window.</div>`;
	} catch {}
	return !0;
}
var G3 = `io.miniblox.app://oauth`;
function K3() {
	return window.Capacitor?.Plugins ?? null;
}
var c0e = !1;
async function l0e(e, t) {
	let n = K3()?.SocialLogin;
	if (!n) {
		t(`Native Google sign-in is unavailable in this build.`, !1);
		return;
	}
	try {
		c0e ||= (await n.initialize({ google: { webClientId: ye } }), !0);
		let r = (await n.login({ provider: `google`, options: {} }))?.result
			?.idToken;
		r ? e(r) : t(`Google sign-in returned no token. Please try again.`, !1);
	} catch (e) {
		let n = String(e?.message ?? e ?? ``),
			r = /cancel|dismiss|no credential|closed/i.test(n);
		t(r ? `Google login cancelled` : `Google sign-in failed. ${n}`.trim(), r);
	}
}
function u0e(e) {
	try {
		let t = new URL(e),
			n = new URLSearchParams(t.search.replace(/^\?/, ``));
		for (let [e, r] of new URLSearchParams(t.hash.replace(/^#/, ``)))
			n.set(e, r);
		return n;
	} catch {
		return null;
	}
}
function d0e(e, t, n) {
	let r = K3()?.Browser,
		i = K3()?.App;
	if (!r || !i) {
		n(`Native Discord sign-in is unavailable in this build.`, !1);
		return;
	}
	let a = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
		o = new URLSearchParams();
	o.set(`client_id`, R3),
		o.set(`redirect_uri`, G3),
		o.set(`response_type`, `token`),
		o.set(`scope`, `identify email`),
		o.set(`state`, a);
	let s = `https://discord.com/api/oauth2/authorize?${o.toString()}`,
		c = !1,
		l = null,
		u = () => {
			c = !0;
			try {
				l?.remove();
			} catch {}
			try {
				r.close();
			} catch {}
		},
		d = i.addListener(`appUrlOpen`, (e) => {
			if (c) return;
			let r = e?.url;
			if (!r || r.indexOf(G3) !== 0) return;
			let i = u0e(r);
			if (!i || i.get(`state`) !== a) return;
			let o = i.get(`access_token`) || i.get(`token`),
				s = i.get(`error`);
			if ((u(), o)) t(o);
			else {
				let e = s === `access_denied`;
				n(
					e
						? `Discord login cancelled`
						: `Discord sign-in failed. Please try again.`,
					e,
				);
			}
		});
	Promise.resolve(d).then((e) => {
		if (c)
			try {
				e.remove();
			} catch {}
		else l = e;
	}),
		r.open({ url: s }).catch(() => {
			c || (u(), n(`Couldn't open the sign-in window. Please try again.`, !1));
		});
}
var q3 = (e) => {
		let { signin: t } = (0, k.useContext)(yQ),
			{ goToStep: n, closeAuth: r } = r4(),
			i = (e) => {
				sessionStorage.setItem(`oauth`, JSON.stringify(e)),
					t(e, { onSuccess: r, onNeedsSignup: () => n(`signup-finish`) });
			},
			a = n$e({
				onSuccess: (e) => {
					i({ type: `google`, token: e.access_token });
				},
				onError: (e) => {
					console.error(e),
						$t({
							title: `Google OAuth Error`,
							description: `An error occurred while trying to sign in with Google. Please try again later.`,
							status: `error`,
						});
				},
			}),
			o = () => {
				Et()
					? l0e(
							(e) => i({ type: `google-onetap`, token: e }),
							(e, t) =>
								$t(
									t
										? { title: `Google login cancelled`, status: `warning` }
										: {
												title: `Google OAuth Error`,
												description: e,
												status: `error`,
											},
								),
						)
					: L3()
						? n0e(
								(e) => i({ type: `google`, token: e }),
								(e) =>
									$t({
										title: `Google OAuth Error`,
										description: e,
										status: `error`,
									}),
							)
						: a();
			},
			s = () => {
				let t = e.type === `signup` ? `signup` : `signin`;
				if (Et()) {
					d0e(
						t,
						(e) => i({ type: `discord`, token: e }),
						(e, t) =>
							$t(
								t
									? { title: `Discord login cancelled`, status: `warning` }
									: {
											title: `Discord OAuth Error`,
											description: e,
											status: `error`,
										},
							),
					);
					return;
				}
				U3(
					t,
					(e) => i({ type: `discord`, token: e }),
					(e, t) =>
						$t(
							t
								? { title: `Discord login cancelled`, status: `warning` }
								: {
										title: `Discord OAuth Error`,
										description: e,
										status: `error`,
									},
						),
				) || (location.href = V3(t));
			};
		return (
			r$e({
				disabled: L3() || Et(),
				onSuccess: (e) => {
					i({ type: `google-onetap`, token: e.credential });
				},
				onError: () => {
					console.error(`One tap login failed, falling back to normal login`),
						L3() || a();
				},
			}),
			Q.isCrazyGames || Q.isDiscordActivity
				? null
				: (0, K.jsxs)(q, {
						w: `full`,
						gap: `4`,
						children: [
							(0, K.jsxs)(Wr, {
								onClick: () => {
									o();
								},
								children: [
									(0, K.jsx)($1e, { style: { marginRight: `0.6em` } }),
									`Google`,
								],
							}),
							(0, K.jsxs)(Wr, {
								onClick: () => {
									s();
								},
								children: [
									(0, K.jsx)(`div`, {
										style: { marginRight: `0.6em`, height: `1.2em` },
										children: (0, K.jsx)(Q1e, {
											style: { height: `100%` },
											preserveAspectRatio: `xMaxYMax`,
										}),
									}),
									`Discord`,
								],
							}),
						],
					})
		);
	},
	J3 = () => {
		let { t: e } = Rw();
		return (0, K.jsxs)(q, {
			w: `full`,
			gap: 3,
			"aria-hidden": !0,
			children: [
				(0, K.jsx)(C, { flex: `1`, h: `2px`, bg: `whiteAlpha.200` }),
				(0, K.jsx)(w, {
					fontSize: D.small,
					color: `whiteAlpha.500`,
					children: e(`auth.orShort`),
				}),
				(0, K.jsx)(C, { flex: `1`, h: `2px`, bg: `whiteAlpha.200` }),
			],
		});
	},
	Y3 = ({ prompt: e, action: t, onClick: n }) =>
		(0, K.jsxs)(q, {
			gap: 2,
			justifyContent: `center`,
			w: `full`,
			fontSize: D.small,
			pt: 1,
			children: [
				(0, K.jsx)(w, { color: `whiteAlpha.600`, children: e }),
				(0, K.jsx)(w, {
					as: `span`,
					role: `button`,
					tabIndex: 0,
					color: `#7fb3ff`,
					fontWeight: 700,
					cursor: `pointer`,
					_hover: { textDecoration: `underline` },
					onClick: n,
					onKeyDown: (e) => {
						(e.key === `Enter` || e.key === ` `) && (e.preventDefault(), n());
					},
					children: t,
				}),
			],
		}),
	X3 = () => {
		let { t: e } = Rw(),
			{ updateProfile: t } = (0, k.useContext)(yQ),
			{ closeAuth: n } = r4(),
			[r, i] = (0, k.useState)(!1);
		return (0, K.jsxs)(O, {
			gap: 2,
			w: `full`,
			children: [
				(0, K.jsx)(w, {
					fontSize: D.small,
					color: `whiteAlpha.800`,
					textAlign: `center`,
					children: e(`auth.crazygames.hint`),
				}),
				(0, K.jsx)(Wr, {
					w: `full`,
					colorScheme: `blue`,
					loading: r,
					onClick: async () => {
						i(!0);
						try {
							await NX.signInWithCrazyGames(), t(), n();
						} finally {
							i(!1);
						}
					},
					children: e(`auth.crazygames.action`),
				}),
			],
		});
	},
	f0e = () => {
		let { t: e } = Rw(),
			{
				signin: t,
				loading: n,
				signInError: r,
				setSignInError: i,
			} = (0, k.useContext)(yQ),
			{ closeAuth: a, goToStep: o } = r4(),
			[s, c] = (0, k.useState)(``),
			[l, u] = (0, k.useState)(``);
		return (0, K.jsxs)(O, {
			gap: 4,
			w: `full`,
			children: [
				!Q.isCrazyGames &&
					!Q.isDiscordActivity &&
					(0, K.jsxs)(K.Fragment, {
						children: [(0, K.jsx)(q3, { type: `signin` }), (0, K.jsx)(J3, {})],
					}),
				Q.isCrazyGames &&
					!Q.isDiscordActivity &&
					(0, K.jsxs)(K.Fragment, {
						children: [(0, K.jsx)(X3, {}), (0, K.jsx)(J3, {})],
					}),
				Q.isDiscordActivity &&
					(0, K.jsx)(w, {
						fontSize: D.small,
						color: `whiteAlpha.700`,
						textAlign: `center`,
						children: `Only username and password sign-in is supported inside Discord at this time.`,
					}),
				(0, K.jsx)(`form`, {
					style: { width: `100%` },
					onSubmit: (e) => {
						e.preventDefault(),
							t(
								{ type: `email`, id: s, password: l },
								{ onSuccess: a, onNeedsSignup: () => o(`signup-finish`) },
							);
					},
					children: (0, K.jsxs)(O, {
						gap: 3,
						w: `full`,
						children: [
							(0, K.jsx)(M3, {
								text: e(`auth.emailUsername`),
								children: (0, K.jsx)(j3, {
									value: s,
									onChange: (e) => c(e.target.value),
									inputProps: { autoFocus: !0 },
								}),
							}),
							(0, K.jsx)(M3, {
								text: e(`auth.password`),
								children: (0, K.jsx)(j3, {
									value: l,
									onChange: (e) => u(e.target.value),
									inputProps: { type: `password` },
								}),
							}),
							(!Q.isCrazyGames || s.includes(`@`)) &&
								(0, K.jsx)(C, {
									alignSelf: `end`,
									children: (0, K.jsx)(w, {
										as: `span`,
										role: `button`,
										tabIndex: 0,
										fontSize: D.small,
										color: `whiteAlpha.700`,
										cursor: `pointer`,
										_hover: { textDecoration: `underline`, color: `white` },
										onClick: () => o(`reset-start`),
										children: e(`auth.forgotPassword`),
									}),
								}),
							(0, K.jsx)(D3, { alignSelf: `start`, children: r }),
							(0, K.jsx)(Wr, {
								type: `submit`,
								colorScheme: `green`,
								w: `full`,
								disabled: !s || !l,
								loading: n,
								rightIcon: (0, K.jsx)(v4, {}),
								children: e(`auth.signin.action`),
							}),
						],
					}),
				}),
				!Q.isDiscordActivity &&
					(0, K.jsx)(Y3, {
						prompt: e(`auth.signin.noAccountPrompt`),
						action: e(`auth.signin.createOne`),
						onClick: () => {
							i(null), o(`signup-email`);
						},
					}),
			],
		});
	},
	Z3 = (e) => (typeof e == `string` ? e : void 0),
	Q3 = (e, t = `Something went wrong. Please try again.`) =>
		typeof e == `string` ? e : e instanceof Error && e.message ? e.message : t;
function $3(e, t) {
	return e.then(
		(e) => {
			if (t.successCheck && !t.successCheck(e)) {
				let n = t.messageOf?.(e) ?? t.error;
				n != null && $t({ title: n, status: `error`, position: `top-right` });
				return;
			}
			t.success != null &&
				$t({ title: t.success, status: `success`, position: `top-right` }),
				t.onSuccess?.(e);
		},
		(e) => {
			let n = t.errorOf?.(e) ?? t.error;
			n != null && $t({ title: n, status: `error`, position: `top-right` }),
				t.onError?.(e);
		},
	);
}
var p0e = [`interstitial`, `rewarded`],
	m0e = [`shown`, `completed`];
function h0e(e) {
	return e === vM.PUBLIC || e === vM.AUTHENTICATED;
}
var e6 = [
		`browse`,
		`top_rail`,
		`rising_rail`,
		`your_planets`,
		`recent_rail`,
		`friends_rail`,
		`creator_profile`,
		`friend_list`,
		`friend_dm`,
		`pinned_rail`,
		`genre_rail`,
		`my_world`,
	],
	g0e = [`instant_mp`, `deep_link`, `invite`, `menu`],
	_0e = [...e6, `popular_games`, `featured`],
	t6 = [
		{ tier: `rising`, minPlays: 1e3, label: `Rising Creator` },
		{ tier: `popular`, minPlays: 1e4, label: `Popular Creator` },
		{ tier: `star`, minPlays: 1e5, label: `Star Creator` },
		{ tier: `legendary`, minPlays: 1e6, label: `Legendary Creator` },
	];
function v0e(e) {
	let t = null;
	for (let n of t6) e >= n.minPlays && (t = n.tier);
	return t;
}
var y0e = { rising: 2, popular: 3, star: 4, legendary: 4 };
function n6(e) {
	return (e && y0e[e]) || 0;
}
function b0e(e) {
	return n6(e) >= 3;
}
var r6 = [
	{ minRecentPlayers: 10, level: 2, label: `Active` },
	{ minRecentPlayers: 100, level: 3, label: `Busy` },
	{ minRecentPlayers: 500, level: 4, label: `Thriving` },
];
function x0e(e) {
	return r6.find((t) => e < t.minRecentPlayers) ?? null;
}
var S0e = `creator`,
	C0e = 600 * 1e3;
function i6(e, t, n) {
	let r = t ? 16 : 24,
		i = t ? 32 : 40;
	return r + (0, N.clamp)(Math.max(Xt(e), n6(n)) * 8, 0, i);
}
function w0e(e) {
	let t = T0e(e);
	if (e == null || t.limit >= 5) return t;
	let n = e.squadFriends ?? 0,
		r = Math.max(t.limit, pt(n)),
		i = uee.find(
			(e) => (e.key === `planet2` || e.key === `planet3`) && pt(e.friends) > r,
		);
	if (i) {
		let e = i.friends - n,
			a = r === t.limit ? /at level (\d+)/.exec(t.message)?.[1] : void 0;
		return {
			limit: r,
			message: `Invite ${e} more ${e === 1 ? `friend` : `friends`} to unlock another planet${a ? `, or reach level ${a}` : ``}`,
		};
	}
	return {
		limit: r,
		message:
			r > t.limit
				? `You can create more planets at a higher level or rank`
				: t.message,
	};
}
function T0e(e) {
	return e == null
		? { limit: 0, message: `You must be logged in to create a planets` }
		: e.rank
			? {
					limit: (0, N.clamp)(5 * Xt(e.rank), 5, 20),
					message: `You can create more planets with a higher rank`,
				}
			: e.level < 5
				? { limit: 1, message: `You can create another planet at level 5` }
				: e.level < 10
					? { limit: 2, message: `You can create another planet at level 10` }
					: e.level < 20
						? { limit: 3, message: `You can create another planet at level 20` }
						: e.level < 30
							? {
									limit: 4,
									message: `You can create another planet at level 30`,
								}
							: { limit: 5, message: `You cannot create more than 5 planets` };
}

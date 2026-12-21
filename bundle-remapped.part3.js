function LEe(e, t, n) {
	let r = aD(t);
	function i() {
		try {
			let e = Number(r.data?.[`sentry.sample_rate`] ?? n.dsc?.sample_rate);
			return Number.isNaN(e) ? 0 : e;
		} catch {
			return 0;
		}
	}
	let a = {
		spanContext: t.spanContext(),
		startTimestamp: r.start_timestamp,
		sampleRate: i(),
		sampleRand: n.sampleRand,
	};
	if (!e) return a;
	let o = e.spanContext;
	return o.traceId === r.trace_id
		? e
		: (Date.now() / 1e3 - e.startTimestamp <= 3600 &&
				(cj &&
					$w.log(
						`Adding previous_trace \`${JSON.stringify(o)}\` link to span \`${JSON.stringify({ op: r.op, ...t.spanContext() })}\``,
					),
				t.addLink({ context: o, attributes: { [Dbe]: `previous_trace` } }),
				t.setAttribute(FEe, `${o.traceId}-${o.spanId}-${+!!Tj(o)}`)),
			a);
}
function REe(e) {
	try {
		Mk.sessionStorage.setItem(wj, JSON.stringify(e));
	} catch (e) {
		cj && $w.warn(`Could not store previous trace in sessionStorage`, e);
	}
}
function zEe() {
	try {
		let e = Mk.sessionStorage?.getItem(wj);
		return JSON.parse(e);
	} catch {
		return;
	}
}
function Tj(e) {
	return e.traceFlags === 1;
}
var BEe = `BrowserTracing`,
	VEe =
		/Googlebot|Google-InspectionTool|Storebot-Google|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Facebot|facebookexternalhit|LinkedInBot|Twitterbot|Applebot/i;
function HEe() {
	let e = Mk.navigator;
	return e?.userAgent ? VEe.test(e.userAgent) : !1;
}
var UEe = {
		...tO,
		instrumentNavigation: !0,
		instrumentPageLoad: !0,
		markBackgroundSpan: !0,
		enableLongTask: !0,
		enableLongAnimationFrame: !0,
		enableInp: !0,
		ignoreResourceSpans: [],
		ignorePerformanceApiSpans: [],
		detectRedirects: !0,
		linkPreviousTrace: `in-memory`,
		consistentTraceSampling: !1,
		enableReportPageLoaded: !1,
		_experiments: {},
		...bj,
	},
	WEe = (e = {}) => {
		`enableElementTiming` in e &&
			Yw(() => {
				console.warn(
					"[Sentry] `enableElementTiming` is deprecated and no longer has any effect. Use the standalone `elementTimingIntegration` instead.",
				);
			});
		let t = { name: void 0, source: void 0 },
			n = Mk.document,
			{
				enableInp: r,
				enableLongTask: i,
				enableLongAnimationFrame: a,
				_experiments: {
					enableInteractions: o,
					enableStandaloneClsSpans: s,
					enableStandaloneLcpSpans: c,
				},
				beforeStartSpan: l,
				idleTimeout: u,
				finalTimeout: d,
				childSpanTimeout: f,
				markBackgroundSpan: p,
				traceFetch: m,
				traceXHR: h,
				trackFetchStreamPerformance: g,
				shouldCreateSpanForRequest: _,
				enableHTTPTimings: v,
				ignoreResourceSpans: y,
				ignorePerformanceApiSpans: b,
				instrumentPageLoad: ee,
				instrumentNavigation: te,
				detectRedirects: ne,
				linkPreviousTrace: re,
				consistentTraceSampling: x,
				enableReportPageLoaded: ie,
				onRequestSpanStart: ae,
				onRequestSpanEnd: oe,
			} = { ...UEe, ...e },
			se = HEe(),
			ce,
			le;
		function ue(e, r, i = !0) {
			let a = r.op === `pageload`,
				o = r.name,
				s = l ? l(r) : r,
				c = s.attributes || {};
			if ((o !== s.name && ((c[kE] = `custom`), (s.attributes = c)), !i)) {
				let e = iE();
				XD({ ...s, startTime: e }).end(e);
				return;
			}
			(t.name = s.name), (t.source = c[kE]);
			let p = nO(s, {
				idleTimeout: u,
				finalTimeout: d,
				childSpanTimeout: f,
				disableAutoFinish: a,
				beforeSpanEnd: (t) => {
					Bwe(t, {
						ignoreResourceSpans: y,
						ignorePerformanceApiSpans: b,
						spanStreamingEnabled: GD(e),
					}),
						Aj(e, void 0);
					let n = TE(),
						r = n.getPropagationContext();
					n.setPropagationContext({
						...r,
						traceId: p.spanContext().traceId,
						sampled: uD(p),
						dsc: ND(t),
					}),
						a && (le = void 0);
				},
				trimIdleSpanEndTimestamp: !ie,
			});
			a && ie && (le = p), Aj(e, p);
			function m() {
				n &&
					[`interactive`, `complete`].includes(n.readyState) &&
					(e.emit(`idleSpanEnableAutoFinish`, p),
					n.removeEventListener(`readystatechange`, m));
			}
			a && !ie && n && (n.addEventListener(`readystatechange`, m), m());
		}
		return {
			name: BEe,
			setup(e) {
				if (se) {
					cj &&
						$w.log(
							`[Tracing] Skipping browserTracingIntegration setup for bot user agent.`,
						);
					return;
				}
				if (
					(exe(),
					a &&
					Uw.PerformanceObserver &&
					PerformanceObserver.supportedEntryTypes?.includes(
						`long-animation-frame`,
					)
						? Pwe()
						: i && Nwe(),
					o && Fwe(),
					ne && n)
				) {
					let e = () => {
						ce = aE();
					};
					addEventListener(`click`, e, { capture: !0 }),
						addEventListener(`keydown`, e, { capture: !0, passive: !0 });
				}
				function t() {
					let t = kj(e);
					t &&
						!aD(t).timestamp &&
						(cj &&
							$w.log(
								`[Tracing] Finishing current active span with op: ${aD(t).op}`,
							),
						t.setAttribute(ME, `cancelled`),
						t.end());
				}
				e.on(`startNavigationSpan`, (n, r) => {
					if (OE() !== e) return;
					if (r?.isRedirect) {
						cj &&
							$w.warn(
								`[Tracing] Detected redirect, navigation span will not be the root span, but a child span.`,
							),
							ue(e, { op: `navigation.redirect`, ...n }, !1);
						return;
					}
					(ce = void 0),
						t(),
						EE().setPropagationContext({
							traceId: uE(),
							sampleRand: Math.random(),
							propagationSpanId: CD() ? void 0 : dE(),
						});
					let i = TE();
					i.setPropagationContext({
						traceId: uE(),
						sampleRand: Math.random(),
						propagationSpanId: CD() ? void 0 : dE(),
					}),
						i.setSDKProcessingMetadata({ normalizedRequest: void 0 }),
						ue(e, {
							op: `navigation`,
							...n,
							parentSpan: null,
							forceTransaction: !0,
						});
				}),
					e.on(`startPageLoadSpan`, (n, r = {}) => {
						if (OE() !== e) return;
						t();
						let i = Gbe(
								r.sentryTrace || Ej(`sentry-trace`) || Dj(`sentry-trace`),
								r.baggage || Ej(`baggage`) || Dj(`baggage`),
							),
							a = TE();
						a.setPropagationContext(i),
							CD() || (a.getPropagationContext().propagationSpanId = dE()),
							a.setSDKProcessingMetadata({ normalizedRequest: Ik() }),
							ue(e, { op: `pageload`, ...n });
					}),
					e.on(`endPageloadSpan`, () => {
						ie && le && (le.setAttribute(ME, `reportPageLoaded`), le.end());
					});
			},
			afterAllSetup(e) {
				if (se) return;
				e.addIntegration &&
					!e.getIntegrationByName?.(`WebVitals`) &&
					e.addIntegration(
						NEe({
							ignore: r ? [] : [`inp`],
							_experiments: {
								enableStandaloneClsSpans: s,
								enableStandaloneLcpSpans: c,
							},
						}),
					);
				let n = Ak();
				if (
					(re !== `off` &&
						IEe(e, { linkPreviousTrace: re, consistentTraceSampling: x }),
					Mk.location)
				) {
					if (ee) {
						let t = sE();
						GEe(e, {
							name: Mk.location.pathname,
							startTime: t ? t / 1e3 : void 0,
							attributes: { [kE]: `url`, [jE]: `auto.pageload.browser` },
						});
					}
					te &&
						ij(({ to: t, from: r }) => {
							if (r === void 0 && n?.indexOf(t) !== -1) {
								n = void 0;
								return;
							}
							n = void 0;
							let i = ek(t),
								a = kj(e),
								o = a && ne && JEe(a, ce);
							KEe(
								e,
								{
									name: i?.pathname || Mk.location.pathname,
									attributes: { [kE]: `url`, [jE]: `auto.navigation.browser` },
								},
								{ url: t, isRedirect: o },
							);
						});
				}
				p && PEe(),
					o && qEe(e, u, d, f, t),
					CEe(e, {
						traceFetch: m,
						traceXHR: h,
						tracePropagationTargets: e.getOptions().tracePropagationTargets,
						shouldCreateSpanForRequest: _,
						enableHTTPTimings: v,
						onRequestSpanStart: ae,
						onRequestSpanEnd: oe,
					}),
					g && e.addIntegration(jEe());
			},
		};
	};
function GEe(e, t, n) {
	e.emit(`startPageLoadSpan`, t, n), TE().setTransactionName(t.name);
	let r = kj(e);
	return r && e.emit(`afterStartPageLoadSpan`, r), r;
}
function KEe(e, t, n) {
	let { url: r, isRedirect: i } = n || {};
	e.emit(`beforeStartNavigationSpan`, t, { isRedirect: i }),
		e.emit(`startNavigationSpan`, t, { isRedirect: i });
	let a = TE();
	return (
		a.setTransactionName(t.name),
		r &&
			!i &&
			a.setSDKProcessingMetadata({ normalizedRequest: { ...Ik(), url: r } }),
		kj(e)
	);
}
function Ej(e) {
	return (
		Mk.document?.querySelector(`meta[name=${e}]`)?.getAttribute(`content`) ||
		void 0
	);
}
function Dj(e) {
	return Mk.performance
		?.getEntriesByType?.(`navigation`)[0]
		?.serverTiming?.find((t) => t.name === e)?.description;
}
function qEe(e, t, n, r, i) {
	let a = Mk.document,
		o;
	a &&
		addEventListener(
			`click`,
			() => {
				let a = `ui.action.click`,
					s = kj(e);
				if (s) {
					let e = aD(s).op;
					if ([`navigation`, `pageload`].includes(e)) {
						cj &&
							$w.warn(
								`[Tracing] Did not create ${a} span because a pageload or navigation span is in progress.`,
							);
						return;
					}
				}
				if (
					((o &&=
						(o.setAttribute(ME, `interactionInterrupted`), o.end(), void 0)),
					!i.name)
				) {
					cj &&
						$w.warn(
							`[Tracing] Did not create ${a} transaction because _latestRouteName is missing.`,
						);
					return;
				}
				o = nO(
					{ name: i.name, op: a, attributes: { [kE]: i.source || `url` } },
					{ idleTimeout: t, finalTimeout: n, childSpanTimeout: r },
				);
			},
			{ capture: !0 },
		);
}
var Oj = `_sentry_idleSpan`;
function kj(e) {
	return e[Oj];
}
function Aj(e, t) {
	jT(e, Oj, t);
}
var jj = 1.5;
function JEe(e, t) {
	let n = aD(e),
		r = iE();
	return !(r - n.start_timestamp > jj || (t && r - t <= jj));
}
function YEe(e) {
	return (
		TT(e) &&
		`nativeEvent` in e &&
		`preventDefault` in e &&
		`stopPropagation` in e
	);
}
function XEe(e) {
	let t = { ...e };
	ik(t, `react`), $xe(`react`, { version: k.version });
	let n = bEe(t);
	return VT(ZEe), n;
}
function ZEe(e) {
	return YEe(e) ? `[SyntheticEvent]` : gj(e);
}
function QEe(e) {
	let t = e.match(/^([^.]+)/);
	return t !== null && parseInt(t[0]) >= 17;
}
function $Ee(e, t) {
	let n = new WeakSet();
	function r(e, t) {
		if (!n.has(e)) {
			if (e.cause) return n.add(e), r(e.cause, t);
			e.cause = t;
		}
	}
	r(e, t);
}
function eDe(e, { componentStack: t }, n) {
	if (QEe(k.version) && vT(e) && t) {
		let n = Error(e.message);
		(n.name = `React ErrorBoundary ${e.name}`), (n.stack = t), $Ee(e, n);
	}
	return vO(e, n);
}
var tDe = `ui.react.render`,
	nDe = `ui.react.update`,
	rDe = `ui.react.mount`,
	iDe = {
		childContextTypes: !0,
		contextType: !0,
		contextTypes: !0,
		defaultProps: !0,
		displayName: !0,
		getDefaultProps: !0,
		getDerivedStateFromError: !0,
		getDerivedStateFromProps: !0,
		mixins: !0,
		propTypes: !0,
		type: !0,
	},
	aDe = {
		name: !0,
		length: !0,
		prototype: !0,
		caller: !0,
		callee: !0,
		arguments: !0,
		arity: !0,
	},
	oDe = {
		$$typeof: !0,
		render: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0,
	},
	Mj = {
		$$typeof: !0,
		compare: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0,
		type: !0,
	},
	sDe = Symbol.for(`react.forward_ref`),
	Nj = Symbol.for(`react.memo`);
function cDe(e) {
	return typeof e == `object` && !!e && e.$$typeof === Nj;
}
var Pj = {};
(Pj[sDe] = oDe), (Pj[Nj] = Mj);
function Fj(e) {
	if (cDe(e)) return Mj;
	let t = e.$$typeof;
	return (t && Pj[t]) || iDe;
}
var lDe = Object.defineProperty.bind(Object),
	uDe = Object.getOwnPropertyNames.bind(Object),
	Ij = Object.getOwnPropertySymbols?.bind(Object),
	Lj = Object.getOwnPropertyDescriptor.bind(Object),
	dDe = Object.getPrototypeOf.bind(Object),
	Rj = Object.prototype;
function zj(e, t, n) {
	if (typeof t != `string`) {
		if (Rj) {
			let n = dDe(t);
			n && n !== Rj && zj(e, n);
		}
		let n = uDe(t);
		Ij && (n = n.concat(Ij(t)));
		let r = Fj(e),
			i = Fj(t);
		for (let a of n)
			if (!aDe[a] && !i?.[a] && !r?.[a] && !Lj(e, a)) {
				let n = Lj(t, a);
				if (n)
					try {
						lDe(e, a, n);
					} catch {}
			}
	}
	return e;
}
var Bj = class extends k.Component {
	constructor(e) {
		super(e);
		let { name: t, disabled: n = !1 } = this.props;
		n ||
			(this._mountSpan = XD({
				name: `<${t}>`,
				onlyIfParent: !0,
				op: rDe,
				attributes: { [jE]: `auto.ui.react.profiler`, "ui.component_name": t },
			}));
	}
	componentDidMount() {
		this._mountSpan && this._mountSpan.end();
	}
	shouldComponentUpdate({ updateProps: e, includeUpdates: t = !0 }) {
		if (t && this._mountSpan && e !== this.props.updateProps) {
			let t = Object.keys(e).filter((t) => e[t] !== this.props.updateProps[t]);
			if (t.length > 0) {
				let e = aE();
				this._updateSpan = ZD(this._mountSpan, () =>
					XD({
						name: `<${this.props.name}>`,
						onlyIfParent: !0,
						op: nDe,
						startTime: e,
						attributes: {
							[jE]: `auto.ui.react.profiler`,
							"ui.component_name": this.props.name,
							"ui.react.changed_props": t,
						},
					}),
				);
			}
		}
		return !0;
	}
	componentDidUpdate() {
		this._updateSpan &&= (this._updateSpan.end(), void 0);
	}
	componentWillUnmount() {
		let e = aE(),
			{ name: t, includeRender: n = !0 } = this.props;
		if (this._mountSpan && n) {
			let n = aD(this._mountSpan).timestamp;
			ZD(this._mountSpan, () => {
				let r = XD({
					onlyIfParent: !0,
					name: `<${t}>`,
					op: tDe,
					startTime: n,
					attributes: {
						[jE]: `auto.ui.react.profiler`,
						"ui.component_name": t,
					},
				});
				r && r.end(e);
			});
		}
	}
	render() {
		return this.props.children;
	}
};
Object.assign(Bj, {
	defaultProps: { disabled: !1, includeRender: !0, includeUpdates: !0 },
});
function fDe(e, t) {
	let n = t?.name || e.displayName || e.name || `unknown`,
		r = (r) =>
			k.createElement(
				Bj,
				{ ...t, name: n, updateProps: r },
				k.createElement(e, { ...r }),
			);
	return (r.displayName = `profiler(${n})`), zj(r, e), r;
}
var pDe = typeof __SENTRY_DEBUG__ > `u` || __SENTRY_DEBUG__,
	Vj = { componentStack: null, error: null, eventId: null },
	mDe = class extends k.Component {
		constructor(e) {
			super(e), (this.state = Vj), (this._openFallbackReportDialog = !0);
			let t = OE();
			t &&
				e.showDialog &&
				((this._openFallbackReportDialog = !1),
				(this._cleanupHook = t.on(`afterSendEvent`, (t) => {
					!t.type &&
						this._lastEventId &&
						t.event_id === this._lastEventId &&
						_j({ ...e.dialogOptions, eventId: this._lastEventId });
				})));
		}
		componentDidCatch(e, t) {
			let { componentStack: n } = t,
				{
					beforeCapture: r,
					onError: i,
					showDialog: a,
					dialogOptions: o,
				} = this.props;
			DE((s) => {
				r && r(s, e, n);
				let c = eDe(e, t, {
					mechanism: {
						handled:
							this.props.handled == null
								? !!this.props.fallback
								: this.props.handled,
						type: `auto.function.react.error_boundary`,
					},
				});
				i && i(e, n, c),
					a &&
						((this._lastEventId = c),
						this._openFallbackReportDialog && _j({ ...o, eventId: c })),
					this.setState({ error: e, componentStack: n, eventId: c });
			});
		}
		componentDidMount() {
			let { onMount: e } = this.props;
			e && e();
		}
		componentWillUnmount() {
			let { error: e, componentStack: t, eventId: n } = this.state,
				{ onUnmount: r } = this.props;
			r && (this.state === Vj ? r(null, null, null) : r(e, t, n)),
				(this._cleanupHook &&= (this._cleanupHook(), void 0));
		}
		resetErrorBoundary() {
			let { onReset: e } = this.props,
				{ error: t, componentStack: n, eventId: r } = this.state;
			e && e(t, n, r), this.setState(Vj);
		}
		render() {
			let { fallback: e, children: t } = this.props,
				n = this.state;
			if (n.componentStack === null) return typeof t == `function` ? t() : t;
			let r =
				typeof e == `function`
					? k.createElement(e, {
							error: n.error,
							componentStack: n.componentStack,
							resetError: () => this.resetErrorBoundary(),
							eventId: n.eventId,
						})
					: e;
			return k.isValidElement(r)
				? r
				: (e && pDe && $w.warn(`fallback did not produce a valid ReactElement`),
					null);
		}
	};
function hDe(e, t) {
	let n = e.displayName || e.name || `unknown`,
		r = k.memo((n) =>
			k.createElement(mDe, { ...t }, k.createElement(e, { ...n })),
		);
	return (r.displayName = `errorBoundary(${n})`), zj(r, e), r;
}
var Hj = i((e, t) => {
		t.exports =
			typeof process == `object` &&
			{}.NODE_DEBUG &&
			/\bsemver\b/i.test({}.NODE_DEBUG)
				? (...e) => console.error(`SEMVER`, ...e)
				: () => {};
	}),
	Uj = i((e, t) => {
		var n = `2.0.0`,
			r = 256;
		t.exports = {
			MAX_LENGTH: r,
			MAX_SAFE_COMPONENT_LENGTH: 16,
			MAX_SAFE_BUILD_LENGTH: r - 6,
			MAX_SAFE_INTEGER: 2 ** 53 - 1 || 9007199254740991,
			RELEASE_TYPES: [
				`major`,
				`premajor`,
				`minor`,
				`preminor`,
				`patch`,
				`prepatch`,
				`prerelease`,
			],
			SEMVER_SPEC_VERSION: n,
			FLAG_INCLUDE_PRERELEASE: 1,
			FLAG_LOOSE: 2,
		};
	}),
	gDe = i((e, t) => {
		var {
				MAX_SAFE_COMPONENT_LENGTH: n,
				MAX_SAFE_BUILD_LENGTH: r,
				MAX_LENGTH: i,
			} = Uj(),
			a = Hj();
		e = t.exports = {};
		var o = (e.re = []),
			s = (e.safeRe = []),
			c = (e.src = []),
			l = (e.safeSrc = []),
			u = (e.t = {}),
			d = 0,
			f = `[a-zA-Z0-9-]`,
			p = [
				[`\\s`, 1],
				[`\\d`, i],
				[f, r],
			],
			m = (e) => {
				for (let [t, n] of p)
					e = e
						.split(`${t}*`)
						.join(`${t}{0,${n}}`)
						.split(`${t}+`)
						.join(`${t}{1,${n}}`);
				return e;
			},
			h = (e, t, n) => {
				let r = m(t),
					i = d++;
				a(e, i, t),
					(u[e] = i),
					(c[i] = t),
					(l[i] = r),
					(o[i] = new RegExp(t, n ? `g` : void 0)),
					(s[i] = new RegExp(r, n ? `g` : void 0));
			};
		h(`NUMERICIDENTIFIER`, `0|[1-9]\\d*`),
			h(`NUMERICIDENTIFIERLOOSE`, `\\d+`),
			h(`NONNUMERICIDENTIFIER`, `\\d*[a-zA-Z-]${f}*`),
			h(
				`MAINVERSION`,
				`(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})`,
			),
			h(
				`MAINVERSIONLOOSE`,
				`(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})`,
			),
			h(
				`PRERELEASEIDENTIFIER`,
				`(?:${c[u.NONNUMERICIDENTIFIER]}|${c[u.NUMERICIDENTIFIER]})`,
			),
			h(
				`PRERELEASEIDENTIFIERLOOSE`,
				`(?:${c[u.NONNUMERICIDENTIFIER]}|${c[u.NUMERICIDENTIFIERLOOSE]})`,
			),
			h(
				`PRERELEASE`,
				`(?:-(${c[u.PRERELEASEIDENTIFIER]}(?:\\.${c[u.PRERELEASEIDENTIFIER]})*))`,
			),
			h(
				`PRERELEASELOOSE`,
				`(?:-?(${c[u.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[u.PRERELEASEIDENTIFIERLOOSE]})*))`,
			),
			h(`BUILDIDENTIFIER`, `${f}+`),
			h(
				`BUILD`,
				`(?:\\+(${c[u.BUILDIDENTIFIER]}(?:\\.${c[u.BUILDIDENTIFIER]})*))`,
			),
			h(`FULLPLAIN`, `v?${c[u.MAINVERSION]}${c[u.PRERELEASE]}?${c[u.BUILD]}?`),
			h(`FULL`, `^${c[u.FULLPLAIN]}$`),
			h(
				`LOOSEPLAIN`,
				`[v=\\s]*${c[u.MAINVERSIONLOOSE]}${c[u.PRERELEASELOOSE]}?${c[u.BUILD]}?`,
			),
			h(`LOOSE`, `^${c[u.LOOSEPLAIN]}$`),
			h(`GTLT`, `((?:<|>)?=?)`),
			h(`XRANGEIDENTIFIERLOOSE`, `${c[u.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`),
			h(`XRANGEIDENTIFIER`, `${c[u.NUMERICIDENTIFIER]}|x|X|\\*`),
			h(
				`XRANGEPLAIN`,
				`[v=\\s]*(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:${c[u.PRERELEASE]})?${c[u.BUILD]}?)?)?`,
			),
			h(
				`XRANGEPLAINLOOSE`,
				`[v=\\s]*(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:${c[u.PRERELEASELOOSE]})?${c[u.BUILD]}?)?)?`,
			),
			h(`XRANGE`, `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAIN]}$`),
			h(`XRANGELOOSE`, `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAINLOOSE]}$`),
			h(
				`COERCEPLAIN`,
				`(^|[^\\d])(\\d{1,${n}})(?:\\.(\\d{1,${n}}))?(?:\\.(\\d{1,${n}}))?`,
			),
			h(`COERCE`, `${c[u.COERCEPLAIN]}(?:$|[^\\d])`),
			h(
				`COERCEFULL`,
				c[u.COERCEPLAIN] +
					`(?:${c[u.PRERELEASE]})?(?:${c[u.BUILD]})?(?:$|[^\\d])`,
			),
			h(`COERCERTL`, c[u.COERCE], !0),
			h(`COERCERTLFULL`, c[u.COERCEFULL], !0),
			h(`LONETILDE`, `(?:~>?)`),
			h(`TILDETRIM`, `(\\s*)${c[u.LONETILDE]}\\s+`, !0),
			(e.tildeTrimReplace = `$1~`),
			h(`TILDE`, `^${c[u.LONETILDE]}${c[u.XRANGEPLAIN]}$`),
			h(`TILDELOOSE`, `^${c[u.LONETILDE]}${c[u.XRANGEPLAINLOOSE]}$`),
			h(`LONECARET`, `(?:\\^)`),
			h(`CARETTRIM`, `(\\s*)${c[u.LONECARET]}\\s+`, !0),
			(e.caretTrimReplace = `$1^`),
			h(`CARET`, `^${c[u.LONECARET]}${c[u.XRANGEPLAIN]}$`),
			h(`CARETLOOSE`, `^${c[u.LONECARET]}${c[u.XRANGEPLAINLOOSE]}$`),
			h(`COMPARATORLOOSE`, `^${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]})$|^$`),
			h(`COMPARATOR`, `^${c[u.GTLT]}\\s*(${c[u.FULLPLAIN]})$|^$`),
			h(
				`COMPARATORTRIM`,
				`(\\s*)${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]}|${c[u.XRANGEPLAIN]})`,
				!0,
			),
			(e.comparatorTrimReplace = `$1$2$3`),
			h(
				`HYPHENRANGE`,
				`^\\s*(${c[u.XRANGEPLAIN]})\\s+-\\s+(${c[u.XRANGEPLAIN]})\\s*$`,
			),
			h(
				`HYPHENRANGELOOSE`,
				`^\\s*(${c[u.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[u.XRANGEPLAINLOOSE]})\\s*$`,
			),
			h(`STAR`, `(<|>)?=?\\s*\\*`),
			h(`GTE0`, `^\\s*>=\\s*0\\.0\\.0\\s*$`),
			h(`GTE0PRE`, `^\\s*>=\\s*0\\.0\\.0-0\\s*$`);
	}),
	_De = i((e, t) => {
		var n = Object.freeze({ loose: !0 }),
			r = Object.freeze({});
		t.exports = (e) => (e ? (typeof e == `object` ? e : n) : r);
	}),
	vDe = i((e, t) => {
		var n = /^[0-9]+$/,
			r = (e, t) => {
				if (typeof e == `number` && typeof t == `number`)
					return e === t ? 0 : e < t ? -1 : 1;
				let r = n.test(e),
					i = n.test(t);
				return (
					r && i && ((e = +e), (t = +t)),
					e === t ? 0 : r && !i ? -1 : i && !r ? 1 : e < t ? -1 : 1
				);
			};
		t.exports = {
			compareIdentifiers: r,
			rcompareIdentifiers: (e, t) => r(t, e),
		};
	}),
	Wj = i((e, t) => {
		var n = Hj(),
			{ MAX_LENGTH: r, MAX_SAFE_INTEGER: i } = Uj(),
			{ safeRe: a, t: o } = gDe(),
			s = _De(),
			{ compareIdentifiers: c } = vDe(),
			l = (e, t) => {
				let n = t.split(`.`);
				if (n.length > e.length) return !1;
				for (let t = 0; t < n.length; t++) if (c(e[t], n[t]) !== 0) return !1;
				return !0;
			};
		t.exports = class e {
			constructor(t, c) {
				if (((c = s(c)), t instanceof e)) {
					if (
						t.loose === !!c.loose &&
						t.includePrerelease === !!c.includePrerelease
					)
						return t;
					t = t.version;
				} else if (typeof t != `string`)
					throw TypeError(
						`Invalid version. Must be a string. Got type "${typeof t}".`,
					);
				if (t.length > r)
					throw TypeError(`version is longer than ${r} characters`);
				n(`SemVer`, t, c),
					(this.options = c),
					(this.loose = !!c.loose),
					(this.includePrerelease = !!c.includePrerelease);
				let l = t.trim().match(c.loose ? a[o.LOOSE] : a[o.FULL]);
				if (!l) throw TypeError(`Invalid Version: ${t}`);
				if (
					((this.raw = t),
					(this.major = +l[1]),
					(this.minor = +l[2]),
					(this.patch = +l[3]),
					this.major > i || this.major < 0)
				)
					throw TypeError(`Invalid major version`);
				if (this.minor > i || this.minor < 0)
					throw TypeError(`Invalid minor version`);
				if (this.patch > i || this.patch < 0)
					throw TypeError(`Invalid patch version`);
				l[4]
					? (this.prerelease = l[4].split(`.`).map((e) => {
							if (/^[0-9]+$/.test(e)) {
								let t = +e;
								if (t >= 0 && t < i) return t;
							}
							return e;
						}))
					: (this.prerelease = []),
					(this.build = l[5] ? l[5].split(`.`) : []),
					this.format();
			}
			format() {
				return (
					(this.version = `${this.major}.${this.minor}.${this.patch}`),
					this.prerelease.length &&
						(this.version += `-${this.prerelease.join(`.`)}`),
					this.version
				);
			}
			toString() {
				return this.version;
			}
			compare(t) {
				if (
					(n(`SemVer.compare`, this.version, this.options, t),
					!(t instanceof e))
				) {
					if (typeof t == `string` && t === this.version) return 0;
					t = new e(t, this.options);
				}
				return t.version === this.version
					? 0
					: this.compareMain(t) || this.comparePre(t);
			}
			compareMain(t) {
				return (
					t instanceof e || (t = new e(t, this.options)),
					this.major < t.major
						? -1
						: this.major > t.major
							? 1
							: this.minor < t.minor
								? -1
								: this.minor > t.minor
									? 1
									: this.patch < t.patch
										? -1
										: +(this.patch > t.patch)
				);
			}
			comparePre(t) {
				if (
					(t instanceof e || (t = new e(t, this.options)),
					this.prerelease.length && !t.prerelease.length)
				)
					return -1;
				if (!this.prerelease.length && t.prerelease.length) return 1;
				if (!this.prerelease.length && !t.prerelease.length) return 0;
				let r = 0;
				do {
					let e = this.prerelease[r],
						i = t.prerelease[r];
					if ((n(`prerelease compare`, r, e, i), e === void 0 && i === void 0))
						return 0;
					if (i === void 0) return 1;
					if (e === void 0) return -1;
					if (e === i) continue;
					return c(e, i);
				} while (++r);
			}
			compareBuild(t) {
				t instanceof e || (t = new e(t, this.options));
				let r = 0;
				do {
					let e = this.build[r],
						i = t.build[r];
					if ((n(`build compare`, r, e, i), e === void 0 && i === void 0))
						return 0;
					if (i === void 0) return 1;
					if (e === void 0) return -1;
					if (e === i) continue;
					return c(e, i);
				} while (++r);
			}
			inc(e, t, n) {
				if (e.startsWith(`pre`)) {
					if (!t && n === !1)
						throw Error(`invalid increment argument: identifier is empty`);
					if (t) {
						let e = `-${t}`.match(
							this.options.loose ? a[o.PRERELEASELOOSE] : a[o.PRERELEASE],
						);
						if (!e || e[1] !== t) throw Error(`invalid identifier: ${t}`);
					}
				}
				switch (e) {
					case `premajor`:
						(this.prerelease.length = 0),
							(this.patch = 0),
							(this.minor = 0),
							this.major++,
							this.inc(`pre`, t, n);
						break;
					case `preminor`:
						(this.prerelease.length = 0),
							(this.patch = 0),
							this.minor++,
							this.inc(`pre`, t, n);
						break;
					case `prepatch`:
						(this.prerelease.length = 0),
							this.inc(`patch`, t, n),
							this.inc(`pre`, t, n);
						break;
					case `prerelease`:
						this.prerelease.length === 0 && this.inc(`patch`, t, n),
							this.inc(`pre`, t, n);
						break;
					case `release`:
						if (this.prerelease.length === 0)
							throw Error(`version ${this.raw} is not a prerelease`);
						this.prerelease.length = 0;
						break;
					case `major`:
						(this.minor !== 0 ||
							this.patch !== 0 ||
							this.prerelease.length === 0) &&
							this.major++,
							(this.minor = 0),
							(this.patch = 0),
							(this.prerelease = []);
						break;
					case `minor`:
						(this.patch !== 0 || this.prerelease.length === 0) && this.minor++,
							(this.patch = 0),
							(this.prerelease = []);
						break;
					case `patch`:
						this.prerelease.length === 0 && this.patch++,
							(this.prerelease = []);
						break;
					case `pre`: {
						let e = +!!Number(n);
						if (this.prerelease.length === 0) this.prerelease = [e];
						else {
							let r = this.prerelease.length;
							for (; --r >= 0; )
								typeof this.prerelease[r] == `number` &&
									(this.prerelease[r]++, (r = -2));
							if (r === -1) {
								if (t === this.prerelease.join(`.`) && n === !1)
									throw Error(
										`invalid increment argument: identifier already exists`,
									);
								this.prerelease.push(e);
							}
						}
						if (t) {
							let r = [t, e];
							if ((n === !1 && (r = [t]), l(this.prerelease, t))) {
								let e = this.prerelease[t.split(`.`).length];
								isNaN(e) && (this.prerelease = r);
							} else this.prerelease = r;
						}
						break;
					}
					default:
						throw Error(`invalid increment argument: ${e}`);
				}
				return (
					(this.raw = this.format()),
					this.build.length && (this.raw += `+${this.build.join(`.`)}`),
					this
				);
			}
		};
	}),
	yDe = i((e, t) => {
		var n = Wj();
		t.exports = (e, t) => new n(e, t).major;
	}),
	bDe = i((e, t) => {
		var n = Wj();
		t.exports = (e, t) => new n(e, t).minor;
	}),
	xDe = i((e, t) => {
		var n = Wj();
		t.exports = (e, t, r = !1) => {
			if (e instanceof n) return e;
			try {
				return new n(e, t);
			} catch (e) {
				if (!r) return null;
				throw e;
			}
		};
	}),
	SDe = i((e, t) => {
		var n = xDe();
		t.exports = (e, t) => {
			let r = n(e, t);
			return r ? r.version : null;
		};
	}),
	Gj = e(yDe(), 1),
	Kj = e(bDe(), 1),
	qj = e(SDe(), 1),
	Jj = (0, k.createContext)(null),
	Yj = {
		inventory: { blocksGameplay: !0, suppressesEscapeMenu: !0 },
		escapeMenu: { blocksGameplay: !0 },
		settings: { hidesChat: !0 },
		social: { hidesChat: !0 },
		reportPlayer: { hidesChat: !0 },
		achievements: { hidesChat: !0 },
		wardrobe: { hidesChat: !0 },
		manageServer: { blocksGameplay: !0, hidesChat: !0 },
		plotsDashboard: { blocksGameplay: !0, suppressesEscapeMenu: !0 },
		optimizationSuggestion: { blocksGameplay: !0, suppressesEscapeMenu: !0 },
		fullscreenSuggestion: { blocksGameplay: !0, suppressesEscapeMenu: !0 },
		signEditor: { blocksGameplay: !0, suppressesEscapeMenu: !0 },
		textPrompt: { blocksGameplay: !0, suppressesEscapeMenu: !0 },
		commandBlockEditor: { blocksGameplay: !0, suppressesEscapeMenu: !0 },
		bookScreen: { blocksGameplay: !0, suppressesEscapeMenu: !0 },
		scriptEditor: {
			blocksGameplay: !0,
			hidesChat: !0,
			suppressesEscapeMenu: !0,
		},
		modsBrowser: {
			blocksGameplay: !0,
			hidesChat: !0,
			suppressesEscapeMenu: !0,
		},
		helpMenu: { blocksGameplay: !0 },
		botManager: { blocksGameplay: !0 },
		messages: { blocksGameplay: !0 },
		guide: { blocksGameplay: !0, suppressesEscapeMenu: !0 },
		gameSummary: { blocksGameplay: !0 },
		replayControls: { suppressesEscapeMenu: !0 },
		scriptDialogue: { blocksGameplay: !0, suppressesEscapeMenu: !0 },
	},
	CDe = class {
		stack = [];
		constructor() {
			hc(this, { isOpen: !1, payload: !1 });
		}
		open(e, ...t) {
			let n = t.length ? t[0] : void 0,
				r = this.stack.find((t) => t.id === e);
			if (r) {
				r.payload = n;
				return;
			}
			this.stack.push({ id: e, payload: n });
		}
		close(e) {
			let t = this.stack.findIndex((t) => t.id === e);
			t !== -1 && this.stack.splice(t, 1);
		}
		closeMany(e) {
			for (let t of e) this.close(t);
		}
		isOpen(e) {
			return this.stack.some((t) => t.id === e);
		}
		payload(e) {
			let t = this.stack.find((t) => t.id === e);
			return t ? t.payload : null;
		}
		get blocksGameplay() {
			return this.stack.some((e) => Yj[e.id].blocksGameplay === !0);
		}
		get hidesChat() {
			return this.stack.some((e) => Yj[e.id].hidesChat === !0);
		}
		get suppressesEscapeMenu() {
			return this.stack.some((e) => Yj[e.id].suppressesEscapeMenu === !0);
		}
	},
	Xj = [
		`escapeMenu`,
		`manageServer`,
		`settings`,
		`social`,
		`reportPlayer`,
		`achievements`,
		`messages`,
		`inventory`,
	],
	wDe = class {
		menus = new CDe();
		connectionState = 0;
		shaderCompileActive = !1;
		shaderCompileProgress = 0;
		modSpriteLoadActive = !1;
		modSpriteLoaded = 0;
		modSpriteTotal = 0;
		gameAudioLoadActive = !1;
		inLoadedChunk = !1;
		scriptData = null;
		scriptLogs = [];
		pendingScriptUi = null;
		helpCommands = [];
		botList = [];
		showDeathScreen = !1;
		awaitingRespawn = !1;
		returningToGame = !1;
		shiftDown = !1;
		altDown = !1;
		showDiscordSignup = null;
		inPlotsWorld = !1;
		plotsData = null;
		guideData = null;
		statusModal = null;
		transferNotice = null;
		lastGameSummary = null;
		health = 0;
		absorption = 0;
		oxygen = 0;
		food = 0;
		armor = 0;
		modGauge = null;
		gamemode = Wh.SURVIVAL;
		showVitals = !0;
		boatExitHintNonce = 0;
		xp = { experience: 0, experienceLevel: 0, experienceTotal: 0 };
		inventoryRevision = 0;
		selectedSlot = 0;
		modContentRevision = 0;
		spectating = !1;
		replayState = null;
		windowProperty = Array(90);
		shopProperties = {};
		machineGui = null;
		machineProgress = 0;
		machineFuel = 0;
		displayPlayerTab = !1;
		showCrosshair = !0;
		scoreboard = null;
		displayScoreboard = !1;
		title = null;
		statsOverlayHeight = 0;
		effectsUpdate = 0;
		constructor() {
			hc(this);
		}
		touchInventory() {
			this.inventoryRevision++;
		}
		modContentUpdated() {
			this.modContentRevision++;
		}
		beginModSpriteLoad(e) {
			if (e <= 0) {
				this.endModSpriteLoad();
				return;
			}
			(this.modSpriteLoadActive = !0),
				(this.modSpriteLoaded = 0),
				(this.modSpriteTotal = e);
		}
		setModSpriteProgress(e, t) {
			(!this.modSpriteLoadActive && this.modSpriteTotal === 0) ||
				((this.modSpriteLoaded = e),
				(this.modSpriteTotal = t),
				(this.modSpriteLoadActive = t > 0 && e < t));
		}
		endModSpriteLoad() {
			(this.modSpriteLoadActive = !1),
				(this.modSpriteLoaded = 0),
				(this.modSpriteTotal = 0);
		}
		beginGameAudioLoad() {
			this.gameAudioLoadActive = !0;
		}
		endGameAudioLoad() {
			this.gameAudioLoadActive = !1;
		}
	},
	TDe = [{ host: `miniblox.io` }, { host: `miniblox.org` }],
	Zj = `mb_mirrors_v1`,
	EDe = 5e3,
	DDe = `/favicon.png`;
function Qj(e) {
	return String(e)
		.trim()
		.replace(/^[a-z]+:\/\//i, ``)
		.replace(/[/?#].*$/, ``)
		.replace(/:\d+$/, ``)
		.replace(/\.$/, ``)
		.toLowerCase();
}
function ODe(e, t, n, r) {
	let i = Qj(r),
		a = [],
		o = new Set([i]);
	for (let r of [...e, ...t, ...n]) {
		let e = Qj(r.host);
		!e || o.has(e) || (o.add(e), a.push({ host: e, label: r.label }));
	}
	return a;
}
function $j(e) {
	let t = Array.isArray(e)
			? e
			: e && typeof e == `object` && Array.isArray(e.mirrors)
				? e.mirrors
				: [],
		n = [];
	for (let e of t) {
		let t = Qj(typeof e == `string` ? e : (e?.host ?? ``));
		t && n.push({ host: t, label: typeof e == `object` ? e?.label : void 0 });
	}
	return n;
}
function kDe(e, t) {
	let n = new Map(t.map((e) => [e.host, e]));
	return e
		.map((e, t) => ({ m: e, i: t, p: n.get(e.host) }))
		.sort((e, t) => {
			let n = +!e.p?.reachable,
				r = +!t.p?.reachable;
			return n === r
				? e.p?.reachable && t.p?.reachable
					? (e.p.ms || 0) - (t.p.ms || 0)
					: e.i - t.i
				: n - r;
		})
		.map((e) => e.m);
}
function ADe() {
	try {
		return $j(JSON.parse(localStorage.getItem(Zj) || `[]`));
	} catch {
		return [];
	}
}
function jDe(e) {
	try {
		localStorage.setItem(Zj, JSON.stringify(e));
	} catch {}
}
async function MDe() {
	let e = typeof window < `u` ? window.location.hostname : ``,
		t = [];
	try {
		let e = await fetch(`${Zt}/mirrors`, { credentials: `omit` });
		e.ok && ((t = $j(await e.json())), t.length && jDe(t));
	} catch {}
	return ODe(t, ADe(), TDe, e);
}
function NDe(e, t = EDe) {
	return new Promise((n) => {
		let r = Qj(e),
			i = typeof performance < `u` ? performance.now() : Date.now(),
			a = new Image(),
			o = !1,
			s = (e) => {
				if (o) return;
				(o = !0), clearTimeout(c), (a.onload = a.onerror = null);
				let t = typeof performance < `u` ? performance.now() : Date.now();
				n({ host: r, reachable: e, ms: e ? Math.round(t - i) : -1 });
			},
			c = setTimeout(() => s(!1), t);
		(a.onload = () => s(!0)),
			(a.onerror = () => s(!1)),
			(a.src = `https://${r}${DDe}?_mp=${i}`);
	});
}
var eM = `text/plain`;
function tM(e, t) {
	let n = JSON.stringify(t);
	try {
		typeof navigator < `u` && navigator.sendBeacon
			? navigator.sendBeacon(e, new Blob([n], { type: eM }))
			: fetch(e, {
					method: `POST`,
					body: n,
					headers: { "Content-Type": eM },
					keepalive: !0,
					credentials: `omit`,
				}).catch(() => {});
	} catch {}
}
function PDe(e, t = !1) {
	if (typeof window > `u`) return;
	let n = window.location.hostname;
	if (!n) return;
	let r = {};
	try {
		let { src: e, refHost: i } = zDe(document.referrer ?? ``, n),
			a = aM({ isEmbed: Ai(), hostname: n }),
			o = a === `embed` ? nM() : null;
		r = {
			src: e,
			face: a,
			fresh: t,
			...(i ? { refHost: i } : {}),
			...(o ? { frameHost: o } : {}),
		};
	} catch {
		r = {};
	}
	tM(`${Zt}/mirrors/visit`, { host: n, id: e, ...r });
}
function nM() {
	try {
		if (window.self === window.top) return null;
	} catch {}
	try {
		let e = window.location.ancestorOrigins,
			t = e && e.length > 0 ? e[e.length - 1] : document.referrer;
		return t ? new URL(t).hostname.toLowerCase().replace(/^www\./, ``) : null;
	} catch {
		return null;
	}
}
function FDe() {
	let e = nM();
	e && tM(`${Zt}/mirrors/framed`, { frameHost: e });
}
var IDe = /(^|\.)miniblox\.(io|online|org)$/,
	LDe = /^(?:(.+)\.)?google\.[a-z]{2,3}(?:\.[a-z]{2})?$/,
	RDe = new Set([
		`classroom`,
		`docs`,
		`drive`,
		`mail`,
		`meet`,
		`chat`,
		`calendar`,
	]);
function zDe(e, t) {
	let n = ``;
	try {
		n = e ? new URL(e).hostname.toLowerCase().replace(/^www\./, ``) : ``;
	} catch {
		n = ``;
	}
	if (!n) return { src: `direct` };
	if (n === t.toLowerCase().replace(/^www\./, ``) || IDe.test(n))
		return { src: `self` };
	let r = (...e) => e.some((e) => n === e || n.endsWith(`.${e}`)),
		i = LDe.exec(n);
	if (i) {
		let e = (i[1] ?? ``).split(`.`).pop() ?? ``;
		return e === `sites`
			? { src: `google_sites` }
			: e === `accounts`
				? { src: `signin` }
				: RDe.has(e)
					? { src: `google_apps` }
					: { src: `google` };
	}
	return r(`googleusercontent.com`)
		? { src: `google_sites` }
		: r(`bing.com`)
			? { src: `bing` }
			: r(
						`duckduckgo.com`,
						`yahoo.com`,
						`baidu.com`,
						`ecosia.org`,
						`brave.com`,
						`startpage.com`,
						`naver.com`,
					) || /(^|\.)yandex\.[a-z.]+$/.test(n)
				? { src: `search_other` }
				: r(`youtube.com`, `youtu.be`)
					? { src: `youtube` }
					: r(`tiktok.com`)
						? { src: `tiktok` }
						: r(`discord.com`, `discordapp.com`, `discord.gg`)
							? { src: `discord` }
							: r(`reddit.com`)
								? { src: `reddit` }
								: r(
											`instagram.com`,
											`facebook.com`,
											`x.com`,
											`twitter.com`,
											`t.co`,
											`snapchat.com`,
											`pinterest.com`,
										)
									? { src: `social` }
									: /(^|\.)crazygames\.[a-z.]+$/.test(n)
										? { src: `crazygames` }
										: r(`poki.com`, `poki-gdn.com`)
											? { src: `poki` }
											: { src: `other`, refHost: n };
}
var rM = !1;
function iM(e) {
	if (typeof window > `u`) return;
	if (e === `ok`) {
		if (rM) return;
		rM = !0;
	}
	let t = window.location.hostname;
	if (!t) return;
	let n = localStorage.getItem(`metrics_id`) ?? ``;
	tM(`${Zt}/mirrors/sock`, { host: t, outcome: e, id: n });
}
function BDe(e) {
	typeof window > `u` || !e || tM(`${Zt}/mirrors/title_presence`, { id: e });
}
function VDe(e) {
	if (typeof window > `u`) return;
	let t = localStorage.getItem(`metrics_id`) ?? ``;
	tM(`${Zt}/mirrors/nav`, { key: e, id: t });
}
function HDe(e) {
	switch (e) {
		case `video-ad-completed`:
			return `completed`;
		case `video-ad-empty`:
			return `empty`;
		case `video-ad-error`:
			return `error`;
		case `video-ad-skipped`:
			return `skipped`;
		default:
			return `other`;
	}
}
function aM(e) {
	if (e.isEmbed) return `embed`;
	let t = e.hostname.replace(/^www\./, ``);
	return t === `miniblox.io`
		? `io`
		: t === `miniblox.online`
			? `online`
			: t === `miniblox.org`
				? `org`
				: `other`;
}
function oM(e, t) {
	if (typeof window > `u`) return;
	let n = localStorage.getItem(`metrics_id`) ?? ``;
	tM(`${Zt}/mirrors/ad_outcome`, { face: e, outcome: t, id: n });
}
function UDe(e) {
	let t = String(e?.code ?? ``);
	switch (t) {
		case `unfilled`:
			return `unfilled`;
		case `notVisible`:
			return `not_visible`;
		case `bannerCooldown`:
			return `cooldown`;
		case `maxRefreshReached`:
			return `max_refresh`;
		case `videoAdPlaying`:
			return `video_playing`;
		case `notCreated`:
			return `not_created`;
		case `bannersDisabled`:
		case `bannersDisabledBasicLaunch`:
		case `bannersDisabledMobileApp`:
			return `disabled`;
	}
	let n = String(e?.message ?? e ?? ``);
	return /init/i.test(`${t} ${n}`) ? `not_ready` : `other`;
}
function WDe(e, t) {
	if (typeof window > `u`) return;
	let n = localStorage.getItem(`metrics_id`) ?? ``;
	tM(`${Zt}/mirrors/banner`, { key: `${e}:${t}`, id: n });
}
function GDe(e) {
	if (typeof window > `u`) return;
	let t = localStorage.getItem(`metrics_id`) ?? ``;
	tM(`${Zt}/mirrors/rail`, { key: e, id: t });
}
function sM(e) {
	if (typeof window > `u`) return;
	let t = localStorage.getItem(`metrics_id`) ?? ``;
	tM(`${Zt}/mirrors/pin`, { key: e, id: t });
}
function cM(e) {
	if (typeof window > `u`) return;
	let t = localStorage.getItem(`metrics_id`) ?? ``;
	tM(`${Zt}/mirrors/nudge`, { key: e, id: t });
}
function lM(e) {
	return e === `survival` || e === `planets` || e === `parkour` ? e : `other`;
}
function uM(e, t) {
	dM(e, lM(t));
}
function dM(e, t) {
	if (typeof window > `u`) return;
	let n = localStorage.getItem(`metrics_id`) ?? ``;
	tM(`${Zt}/mirrors/mem`, { key: `${e}:${t}`, id: n });
}
function KDe(e, t) {
	typeof window > `u` || tM(`${Zt}/mirrors/promo`, { blocked: t, id: e });
}
function qDe(e) {
	e.length &&
		tM(`${Zt}/mirrors/report`, {
			from: typeof window < `u` ? window.location.hostname : ``,
			results: e,
		});
}
var fM = `mb_dirty_exit_sentinel`,
	JDe = 15e3,
	pM = Math.random().toString(36).slice(2),
	mM = null;
function hM() {
	try {
		let e = localStorage.getItem(fM);
		if (!e) return null;
		let t = JSON.parse(e);
		return typeof t.t != `number` || typeof t.mode != `string` ? null : t;
	} catch {
		return null;
	}
}
function YDe(e, t) {
	try {
		localStorage.setItem(fM, JSON.stringify({ mode: e, t, tab: pM }));
	} catch {}
}
function XDe(e = Date.now()) {
	if (typeof window > `u`) return null;
	let t = hM();
	if (!t || e - t.t < 6e4) return null;
	try {
		localStorage.removeItem(fM);
	} catch {
		return null;
	}
	let n = lM(t.mode);
	return dM(`dirty_exit`, n), n;
}
function ZDe(e) {
	if (typeof window > `u`) return;
	mM != null && clearInterval(mM);
	let t = () => YDe(lM(e()), Date.now());
	t(), (mM = setInterval(t, JDe));
}
function gM() {
	if (typeof window > `u`) return;
	mM != null && (clearInterval(mM), (mM = null));
	let e = hM();
	if (!(e && e.tab !== pM))
		try {
			localStorage.removeItem(fM);
		} catch {}
}
typeof window < `u` && window.addEventListener(`pagehide`, gM);
var _M = (function (e) {
		return (
			(e[(e.TITLE_SCREEN = 0)] = `TITLE_SCREEN`),
			(e[(e.CONNECTING = 1)] = `CONNECTING`),
			(e[(e.RECONNECTING = 2)] = `RECONNECTING`),
			(e[(e.CONNECTION_ERROR = 3)] = `CONNECTION_ERROR`),
			(e[(e.AUTHENTICATING = 4)] = `AUTHENTICATING`),
			(e[(e.LOADING_CHUNKS = 5)] = `LOADING_CHUNKS`),
			(e[(e.IN_GAME = 6)] = `IN_GAME`),
			e
		);
	})({}),
	vM = (function (e) {
		return (
			(e.PUBLIC = `public`),
			(e.AUTHENTICATED = `authenticated`),
			(e.FRIENDS = `friends`),
			(e.PRIVATE = `private`),
			e
		);
	})({});
Object.keys(vM).map((e) => vM[e]);
var yM = (function (e) {
	return (
		(e[(e.OWNER = 200)] = `OWNER`),
		(e[(e.ADMIN = 100)] = `ADMIN`),
		(e[(e.NONE = 0)] = `NONE`),
		(e[(e.BANNED = -100)] = `BANNED`),
		e
	);
})({});
function QDe(e, t, n = 0) {
	switch (t) {
		case `stopServer`:
			return e >= 200;
		case `banPlayer`:
		case `unbanPlayer`:
		case `kickPlayer`:
			return e < 100 ? !1 : e > n;
		case `promotePlayer`:
			return e >= 200 && n < 100;
		case `demotePlayer`:
			return e >= 200 && n == 100;
	}
	return !1;
}
var $De = `N6Qw7J/+ZWJLEBDI3XQa5RozqpRjZS7HNIHwOTEbPiXutIXejpLX2IGIzzk7QlrAiqs5tssNJxWTY4VtJd+xjcANgqHs4jZQ6BuTIEv2lu0mZMsU0wMACBCGg+HQkIRUOwAEwAIbp5ogEUoDKUeBkDHIGEAMIAQAAAACADA0AgEAAACkiktmNZo4UJQkpBgzCJkhGRgAAAAAAQAAAAQAAAAIAAAAIHUoDjAACg2CAQoI6Akg1AMoGDABCg2CAQoIswcgwAEoITABCgyCAQkIuhEgfCgEMAEKBgoECDoQAAoNGgsIrgsQABiYASCRAQoiwgIfCglkaWcuY2xvdGgSCAgIEMgJGIcJHQAAgD8lAACAPwoTYhEIOhINCAESCQgBEKsBGCcoAAoPggEMCPm11QkgogMoADABChSCAREI1A4SBggAEAAYACBpKH8wAAoHUgUImwkgAAoRggEOCIemdRIGCAUQABgMMAEKEYIBDgi+43oSBggCEAAYCDABCh5yHAiIln4SCgjyEBCaHxiS6QElAAAgwS0AAIjBMAAKEYIBDgiAiXoSBggWEAAYHDABChGCAQ4I7Pt9EgYIABAOGAAwAAoRggEOCJvxfRIGCAkQCRgSMAAKCIoBBQibCRACChCCAQ0I9RASBggFEBgYADAAChWCARII/BASBggAEAAYACCFASgLMAAKFIIBEQiJERIGCAAQABgAIBsoCTAAChCCAQ0I7g4SBggNEAAYGDABChCCAQ0InA0SBggJEAAYGDABChWCARIIxQ0SBggGEA4YBiDuFigBMAAKFIIBEQibCRIGCB0QABgUIGwoBTABChBqDgibCRIJCAYQAyXsUXhBCheSARQImwkSDw38ZFI/Ffrt6z4dIp84PgoL+gIICJsJFexReEEKB1IFCJsJIAEKKmIoCMUNEiMIARIfCAEQzwUYASIUeyJVbmJyZWFrYWJsZSI6dHJ1ZX0oAAoVggESCJsJEgYIHxAwGDgg7gEoHTAAChSCAREI/w8SBggAEAAYACB1KAswAAoVggESCIYQEgYIABAAGAAghAEoAzAACg1qCwjFDRIGCAAQAhgQChSCAREIoBASBggAEAAYACB9KFswAAobchkI9gkSCAjTDRDaHBh7JQBAMkQtAAAAADAAChCCAQ0InA0SBggZEAQYBjAAChSCAREIuxASBggAEAAYACBQKAwwAAoHUgUIxQ0YAQoSahAIyvTUCRIJCAYQAyUAAKBBCg36AgoIyvTUCRUAAKBBChKCAQ8IwbjkCBIGCBkQABgTMAEKD2oNCMG45AgSBggQEAIYAgoYggEVCNTMxQMSBggDEB4YACDSAijiAzAAChKCAQ8IwrjkCBIGCCcQABgZMAEKD2oNCMK45AgSBggQEAIYAgoSggEPCMG45AgSBggHEAAYADABCg+CAQwIHhIGCCsQGxhGMAAKE4IBEAg+EgYIEBAbGBAgcSgjMAAKDIIBCQgyIO8BKC8wAQoPggEMCDsSBggcEAAYADABCguCAQgISyACKAswAAoYkgEVCIKPfhIPDUHaQ7wVAAAAgB1MxR80ChGCAQ4Igo9+EgoKGggIABBAGBIgcAoPggEMCMf3wzEg5AEoMjABChKCAQ8I5pXYMRIGCAoQABgJMAEKF4IBFAi7mNgxEgYIFRAAGAwg5AMoADABChKCAQ8IqKHYMRIGCAcQfRgOMAAKGIIBFQjKmdgxEgYIBxAAGBYg5gMo9gMwAQoSggEPCKya2DESBggUEAAYADABChKCAQ8I+53YMRIGCAAQABgMMAEKHnIcCJWi2DESCQiEDxDABRimHCUAcDJGLQAAAAAwAQoSahAIlaLYMRIJCAYQAyUAAIBBCg+CAQwIOBIGCAAQABgEMAEKGZIBFgjq59UJEg8Na7iCPRVdD+y9HbE/nrwKEoIBDwjq59UJEgYICBALGAEwAAoLGgkIKxAGGHogtAcKCxoJCCMQABh2IL4HCg2CAQoIhKZ9ICsoLTABCgyCAQkIACCzASgdMAEKChoICAAQQhgcIGYKDBoKCAAQJhiKASC4CAqcApIEmAIKBQgAEJoCCgUIARDyBAoFCAsQ+gMKBQgWEMkECgcI//R0EIsECgcIz/x0EIEBCgcIh6Z1EPsCCgcI/K91EOoDCgcIjdx2EI8DCgcIoMF3EIQCCgcIyO54EMMFCgcIk4N5EMoDCgcIgIl6ENgDCgcIvuN6EKsCCgcI0J97EPoBCgcIjI18EPoBCgcIgMF8EKUCCgcI2898ENUCCgcI0dZ8EN8CCgcIsNp8EPMCCgcIgbV9EMgCCggIhcd9EJzMAQoHCJvxfRDrAgoHCNDyfRD+AgoHCOz7fRCaBwoHCLyUfhDZAwoHCNqUfhCsAgoHCIiWfhC7BwoHCMSyfhCnAwoHCL6zfhC0AwoHCN+4fhCqBQoGCNq+fhAACg2CAQoIk4N5ID8oCzABChGCAQ4IiJZ+EgYIGBAUGAMwAAoRggEOCL6zfhIGCAEQABgjMAEKD4IBDAgWEgYIBxAKGAAwAAocchoIyhASCQjtBRDAHhjSEyUAAAxCLQAAJMIwAQoQag4IyhASCQgGEAMlCtfjQAoUggERCLMHEgYIHRAAGA0gaigTMAEKEIIBDQibCRIGCCIQABgEMAEKFIIBEQjGERIGCAAQABgAICcofzAAChCCAQ0I9RASBggREAAYETABChWCARII/RESBggAEAAYACDjASh/MAAKEIIBDQj2CRIGCBQQABgSMAEKFIIBEQiLEhIGCAAQABgAIAQoHDAACgdSBQizByAACgv6AggIyhAVCtfjQAoUggERCO4OEgYIBRAWGCQgKygPMAAKEIIBDQicDRIGCBEQBBgaMAAKFYIBEgjFDRIGCA0QIRgFIMIYKBcwAAoHUgUI7g4gAQoJUgcIuZnVCSABChtyGQgOEgkIjhcQgCYDeyJndWlkZSI6InN1cnZpdmFsIiwidmVyaWZpZWQiOmZhbHNlLCJjb3VudGVycyI6eyJidWlsZF9zaGVsdGVyLnBsYWNlIjozMCwiY2hvcF93b29kLmxvZ3MiOjQsImNyYWZ0aW5nX3RhYmxlLm1ha2UiOjEsImZpcnN0X3BpY2theGUubWFrZSI6MSwiY3JhZnRfc3dvcmQuZ2V0IjoxLCJsaWdodF9pdF91cC5nZXQiOjE2LCJtaW5lX3N0b25lLmJyZWFrIjoyMCwic3RvbmVfdXBncmFkZS5tYWtlIjoxLCJjcmFmdF9mdXJuYWNlLm1ha2UiOjEsIm1pbmVfY29hbC5icmVhayI6NywiaXJvbl9hZ2UuaW5nb3RzIjo1LCJpcm9uX3Rvb2xzLm1ha2UiOjF9LCJjbGFpbWVkIjpbImNob3Bfd29vZCIsImNyYWZ0aW5nX3RhYmxlIiwiZmlyc3RfcGlja2F4ZSIsImNyYWZ0X3N3b3JkIiwibGlnaHRfaXRfdXAiLCJtaW5lX3N0b25lIiwic3RvbmVfdXBncmFkZSIsImJ1aWxkX3NoZWx0ZXIiXX0KEqoCDwgAEAgaCQgBEOwBGCMoAAoLygMICOCrChDgqwoKEooEDwoHCEoQfBjqBxDR1nwYAQoLGgkIABBKGHwg6gcKDoIBCwjQn3sgzgEoFzABChGCAQ4IvrN+EgYIDxAAGBYwAQoYkgEVCKjmfhIPDbNarLwVAAAAAB0o1Ig9ChKKBA8KBwgvEBgYhAcQ0J97GAwKCFIGCNCfeyABCghSBgiC0n4gAQoiwgIfCgpzdGVwLnN0b25lEgcIRRCQBxgVHZqZGT4lAACAPwoUggERCLMHEgYIFBAAGBIgZSgtMAEKFYIBEgj1EBIGCAAQABgIIOICKAAwAQoVggESCNoREgYIABAAGAAgzwEoDzAAChSCAREI7g4SBggbEB4YBCB4KAcwAAoUggERCPwREgYIABAAGAAgXCgNMAAKEIIBDQi6ERIGCAEQARgWMAAKFIIBEQi7EhIGCAAQABgAIBcoGzAAChCCAQ0I9gkSBggaEAAYCTABChKCAQ8I9ZuZBxIGCBYQABgAMAEKFYIBEgihHxIGCCAQABgOIF4o/gMwAQoPggEMCNDG1QkgugMoADABCguyBAgIvr5+ELyUfgoSigQPCgcIXxB+GP4GEIemdRgBCggKBgjalH4QAAoICgYI2pR+EAAKBkIECL6+fgoRggEOCLyUfhIGCA4QABgAMAEKDYIBCgjalH4gbSgtMAEKOsoCNwiok34QARoKCL0GEIAcGLjwASUAAAAALQAAAAAyDw0AAAAAFQAAAIAdAAAAADoICAEQdGgVAACgQQoTYhEIHhINCAESCQgBEMAFGAEoAAoLggEICEYgaCgFMAAKDIIBCQhKIJYDKAUwAAoQggENCMUNEgYIEBAAGBUwAQoQggENCOgJEgYIAxAAGAcwAQoVggESCLoREgYIDBAaGBgg3QEoKTAAChSCAREImwkSBggSEAoYCyBHKC8wAAoQggENCJwNEgYIBxAAGAkwAQocchoI9RASCQiXAxC6HRjXASUAYLHELQAAAAAwAAoVggESCPYJEgYIDxAAGA4g4QIoADABChSCAREIyhMSBggAEAAYACBEKBcwAAoGQgQIhcV9CgeaBAQQhcV9Cje6ATQKLVx5ZWxsb3dcRmx1ZmZ5Q2Fycm90LkxrbE4gaGFzIGxlZnQgdGhlIHNlcnZlcjAAOLgXChWCARIIgbV9EgYIBxAwGD8gMigJMAAKDmoMCIG1fRIGCAAQAhgACghSBgjP/HQgAQoIUgYIgbV9GAAKFoIBEwj8r3USBggYEAAYGiDDASgzMAEKEooEDwoHCAsQfhjgBxCAiXoYAQoSggEPCOGZlQkSBgghEAAYAzABCiByHgiNy/QGEgsIk+YQEIAQGO2HFyUAAHBDLQAAAAAwAQoPag0Ijcv0BhIGCBAQAhgCChKCAQ8I/tLVCRIGCBQQABgMMAEKCAoGCMSyfhAAChSKBBEKCQiBARCGARjYBxC8lH4YAQoLGgkICRA7GHwg7AcKCxoJCAAQOxh+IOwHCgwaCggAEDsYgAEg7AcKC6oCCAgAEAEaAggAChViEwjalH4SDQgBEgkIARC9BRgBKAAKE4oEEAoICFcQigEYlAcQh6Z1GAEKEooEDwoHCEUQeBjOCBC+43oYAQoLGgkIABBFGHggzAgKEYIBDgib8X0SBggAECUYADAACg5qDAjs+30SBggAEAIYEAoVggESCLyUfhIGCCMQABgXIHMoKTABCg5qDAi8lH4SBggAEAIYAAoWggETCNqUfhIGCAAQABhKIOkBKDswAQoPggEMCBYSBggkEAAYKTABCgxqCggWEgYIABACGBAKFYIBEgjP/HQSBghKEAAYAyB1KE0wAQoGUgQIFhgBCghSBgiBtX0gAQoIUgYI7Pt9GAEKCFIGCLyUfhgACg6CAQsIgbV9IOgBKD8wAQoechwIk4N5EgoIuwkQzh8YrPEBJQAAnEItAACAwTAAChWCARIIvrN+EgYIHhBHGGcgACgTMAAKDoIBCwi+43ogpAEoLzABChGCAQ4I2r5+EgYICRAAGBkwAQoLygMICPCvAxDwrwMKDYIBCgiHpnUgDihYMAEKEYIBDgjEsn4SBggXEAAYRzABChSCAREIDhIGCDIQABgQII8BKCEwAQoUYhII0dZ8EgwIARIICAEQGxgOKAAKEYIBDgjalH4SBggREDAYOTAAChGCAQ4I/K91EgYICRAAGBQwAQoVggESCISmfRIGCBQQABgDIH0oQzABChGCAQ4I0dZ8EgYIBxAAGAAwAQoLygMICOCiAxDgogMKCooBBwiDptgxEAIKF4IBFAjH98MxEgYIBhAAGBAg3wEoMDABChKCAQ8I653YMRIGCAwQABgAMAEKEoIBDwiDptgxEgYIABALGAAwAAoSahAIg6bYMRIJCAYQAyUAAHBBChmSARYIg6bYMRIPDQAAAAAVaDF0vh0AAAAAChKCAQ8IoKfYMRIGCBAQABgIMAEKExIRCggIBRCgARitARACGAAgmwIKBUIDCIQgCg+CAQwIOhIGCCAQIBhAMAEKDmIMCLyUfhIGCAESAggAChKKBA8KBwhREH4YlAcQiJZ+GAgKHnIcCIiWfhIKCO0UEOIfGJTlASUAACDBLQAAJMIwAAoOggELCIemdSCGASgXMAEKEYIBDgiAiXoSBggAEAAYDDABCheCARQIqsLVCRIGCAcQABgAIOgCKAAwAQoZkgEWCMzM1QkSDw1FK6I9FcVzlT0ddQSiPQoSggEPCMzM1QkSBggKEAwYCjAACglSBwinndUJIAEKE4oEEAoICAYQgAEYuAcQh6Z1GAEKDBoKCAAQBhiAASC4BwoNggEKCICJeiBJKH8wAQoRggEOCISmfRIGCBEQOBghMAAKDmoMCISmfRIGCAAQAhgQCghSBgiHpnUgAQoIUgYIhKZ9GAEKEYIBDgib8X0SBggNEAAYAjABCglSBwiL/scxIAAKGnIYCB4SCAgmEPAoGJMoJQAA/EItAABwwTAACg+CAQwIPhIGCAAQHhgAMAAKE2IRCDsSDQgBEgkIARC0BRghKAAKJMICIQoKc3RlcC5ncmFzcxIJCLAHEKAIGJA8HT0K1z0lAACAPworwgIoChFnYW1lLm5ldXRyYWwuc3dpbRIJCOYHEM4HGLY9HS/jmjwlDTyEPwoRggEOCMjueBIGCAYQABgWMAEKDmoMCMjueBIGCAAQAhgQChGCAQ4IsNp8EgYIGRAAGAkwAQoIUgYIyO54GAEKCFIGCNHWfCABCgwaCggAEKIBGBIgtAcKDoIBCwjR1nwgsAEoRTABChGCAQ4Im/F9EgYICBAAGAUwAQoTigQQCggIXBCAARjUBxDR1nwYDAoIUgYI0dZ8IAEKCFIGCICJeiABCgz6AgkI/K91LQCAg0MKEYIBDgj8r3USBggAEAoYADAACgwaCgiZNBAsGHYgmgcKJsICIwoMcmFuZG9tLmNsaWNrEgkI4AIQsAcY0DkdmpmZPiUAAAAwAQoLGgkIABBPGBgg4gYKDRoLCAAQjwEYkgEgsggKEYIBDgiI+HwSBggpEAAYSjABChWCARIIktF8EgYIAhA6GAIgcygBMAAKDmoMCJLRfBIGCAAQAhgQChGCAQ4I/K91EgYIExAAGBgwAQoOagwI/K91EgYIABACGAAKDYIBCgiBl30gICgJMAEKCFIGCJLRfBgBCghSBgj8r3UYAAoWggETCJuWfRIGCB0QABgaILwDKAAwAQoVggESCM/8dBIGCBMQABgVIFooFjABCh5yHAiS0XwSCgiRChCAIRiAkwIlAABowi0AAIC/MAAKCIoBBQizBxACCimKAyYIARIaMS4gXGJvbGRcQ3JhenlSYWNjb29uLlVkYWQSAjQ4EgIxMwooigMlCAISGjIuIFxib2xkXEJyYXZlUmFjY29vbi5hRG9KEgIzMxIBMAoQigMNCAgSCUsvRDogMi4zNgoVigMSCAkSDktpbGwgU3RyZWFrOiAwCl66AVsKVUJyYXZlUmFjY29vbi5hRG9KIHdhcyBzbGFpbiBieSBDcmF6eVJhY2Nvb24uVWRhZCBcYm9sZFxcb3JhbmdlXDEzIHBsYXllciBraWxsIHN0cmVhayEwAVABChTCBBEKDw0CTRTBFeF6dkIdbrbAQQoPag0IlPzDMRIGCAAQAhgQCglSBwiU/MMxGAEKIHIeCLvf1QkSCwjYyA0Q+gYYoucaJQAAmkItAAAAADAACg6CAQsIwd/VCSAaKAAwAQojwgIgCgpzdGVwLmdyYXNzEggIlAEQwAcYRR09Ctc9JQAAgD8KEIIBDQjKEBIGCAgQABgaMAEKEIIBDQjoCRIGCAAQABgHMAEKFYIBEgidERIGCBUQABgbIMsDKAEwAQoQag4ImwkSCQgGEAMlrkdxQQoUggERCLMREgYIABAAGAAgPCgKMAAKFYIBEgj2CRIGCA0QABgXIOAIKAIwAQoQggENCO4OEgYICRASGAgwAAoVggESCMUNEgYIAxAXGCcgxBgoADAAChD6Ag0ImwkVrkdxQS0AAH9DCg2CAQoInA0gvAgoADABChSCAREItg0SBggAEAAYACAPKDowAAoQggENCOELEgYIBhAIGAQwAAoVggESCOsMEgYIABAOGAsgywEoDzAAChFqDwj8r3USCQgGEAMlAAAQQAoRggEOCICJehIGCAUQCRgDMAAKaNoCZQib8X0SEUZsdWZmeUNhcnJvdC5Ma2xOGghzdXJ2aXZhbCoPDVZ3zD4VAACAQh0iOPBDNXtslr89JzGIvkIPCgVhbGljZRIEbm9uZTIASgBSFFh5SEV1YjJOQXdvVE5feDlBQUlvCnVqcwib8X0SBggAEAIYEAIYABIPCAoQBToJCAEQjAIYASgAChmSARYI4uXVCRIPDZLNfj0VzcxMPh0+xcs4CgdCBQji5dUJChOqAhAIABADGgoIARDbCBgBKPoDChmSARYI3eXVCRIPDcJ6nD0VYewivh246aY9ChKCAQ8I3eXVCRIGCAQQCRgAMAAKGZIBFgje5dUJEg8Nn7DEvRU8xa29HezXIT0KGZIBFgjg5dUJEg8NKJC2PRUj9Z69HWUBhz0KEoIBDwjg5dUJEgYIBBAHGAgwAAoYahYI4OXVCRIPCAoQBToJCAEQjAIYAigAChmSARYI4eXVCRIPDTm0yL0VxXOVPR06WTM9CglSBwj14NMJIAEKD4IBDAgOEgYIKhAAGA8wAQoPggEMCD4SBggMEB4YPjAAChCCAQ0IzBsSBggAEAAYDTABCg+CAQwIHhIGCBgQABgAMAEKDfoCCgiik9UJLQCAhEMKDfoCCgicu9UJLQAAgUMKEYIBDgiBtX0SBggCEA4YNjAAChGCAQ4Ioe98EgYIHRAAGBkwAQoRggEOCISmfRIGCCQQABgoMAEKEooEDwoHCAsQfhiOBxCh73wYEgoTggEQCA4SBggNEA0YLSBQKAswAQoMagoIDhIGCAAQAhgAChSCAREIPhIGCCIQABgYIJkBKEcwAQoGUgQIDhgACgnKAwYI7EUQ7EUKFYIBEgicDRIGCAsQABgEIL8OKAAwAQoVggESCPANEgYIABAAGAAg/wEoATAAChWCARIIiA4SBggAEAAYACCTASgXMAAKFYIBEgjoCRIGCBgQABgLIOwfKAIwAQoQggENCLMHEgYIDRAAGAIwAQoVggESCOkNEgYIABAAGAAgkgEoAzAAChCCAQ0IzwMSBggMEAAYBjABChCCAQ0I9gkSBggBEAAYBzABClfaAlQIxQ0SD0hhcHB5V2hhbGUuUG1ETxoJYWR2ZW50dXJlKg8NAADgQBUAAHBCHQAAgEE1AAAAAD0AAAAAQgkKB2hlYXRoZXJSDWJvdC0xMC13bWtsNmEKdGpyCMUNEgYIABACGBASBwgBEAIY2AQSBggCEAQqABIGCAMQAhgAEgYIBBACGAASCQgGEAMlAACgQRIGCAcQAhgAEgYICBACGAASBggJEAIYABIGCAoQAhgAEgYIEBACGAASCQgREAMlAAAAABIGCBIQAhgACh96HQjFDRIYChFnZW5lcmljLm1heEhlYWx0aBUAAKBBCr8BYrwBCMUNEiMIARIfCAEQzwUYASIUeyJVbmJyZWFrYWJsZSI6dHJ1ZX0oABIjCAMSHwgBEOoFGAEiFHsiVW5icmVha2FibGUiOnRydWV9KAASIwgEEh8IARDrBRgBIhR7IhAQAhgCCipiKAidERIjCAESHwgBEM8FGAEiFHsiVW5icmVha2FibGUiOnRydWV9KAAKCIoBBQj2CRACCijCAiUKEGdhbWUucGxheWVyLmh1cnQSBwgUEKAHGCYdAACAPyXh3JE/CiXCAiIKDXJhbmRvbS5ib3doaXQSBwgUEKAHGCYdAACAPyVk1Zk/CgVCAwixEgoUggERCLMHEgYIDBAAGAsgKygnMAEKEIIBDQibCRIGCAwQABgMMAEKHHIaCPUQEgkI6AoQgBsYkgwlAABcQi0AALBBMAEKHHIaCOgJEgkIhQQQgB4YwAElAIDqQy0AAJDBMAEKDWoLCOgJEgYIABACGAAKEIIBDQjuDhIGCAkQABgHMAEKEIIBDQj2CRIGCAAQABgVMAEKEGoOCPYJEgkIBhADJTMz8z8KF5IBFAj2CRIPDXhmnLwVx7q4Ph2MebQ+ChWCARIImRISBggAEAAYACC7ASgPMAAKDYIBCgidESCBCigIMAEKDWoLCJ0REgYIABACGBAKFYIBEgisEhIGCAAQABgAIMkBKCcwAAoWggETCLISEgcImAEQTRhXIKoBKCMwAAo2ajQIshISBggAEAIYABIHCAEQAhjYBBIGCAIQBCoAEgYIAxACGAASBggEEAIYABIGCBAQAhgCCgdSBQidERgBCguCAQgIRSAgKAAwAAogch4IwaTdBRILCLX1ARDaGBjUqxklAADgQi0AAAAAMAAKDBoKCCMQUBiAASDwBwoOggELCOz7fSCsASgvMAEKDoIBCwjP/HQg+QEoIzABChKCAQ8Ip/PDMRIGCAAQDRgAMAAKDYIBCgjR1nwgISg0MAEKEYIBDgiN3HYSBgglEAAYGTABCg5qDAiN3HYSBggAEAIYAAoIUgYIjdx2GAAKBgoECDQQAAoNGgsInTcQkwEYnAEgBQoiwgIfCglkaWcuc3RvbmUSCAiXCRDoCRgnHQAAgD8lAACAPwoTYhEINBINCAESCQgBEOYCGAsoAAoJUgcIs8DVCSABCgkKBwinndUJEAAKDRoLCAEQ+y4YmAEg90IKEaoCDggAEAgaCAgBEAEYLCgAChISEAoHCN8BEBYYHhACGAAgmwIKEhIQCgcI3wEQFhggEAIYACCbAgoVggESCMgQEgYIABAAGAAgjQEoDzAAChSCAREI+RASBggAEAAYACA0KBswAAoUggERCIUREgYIABAAGAAgAygTMAAKEIIBDQizBxIGCAQQABgOMAEKDWoLCLMHEgYIABACGAAKFYIBEgjoCRIGCBAQABgYIKQSKA8wAQoQggENCJ0REgYIFRAAGBAwAQoVggESCPYJEgYIGBAAGAAg6A8oADABCgdSBQgQBToICAEQFRgBKAAKCFIGCMjueCAAChiSARUIk4h+Eg8NteCFPRUabOo9HTHqxDsKEYIBDgiTiH4SBggEEAgYADAACgmyBAYIhBMQ9gkKBUIDCIQTChCCAQ0IswcSBggdEA4YITAAChCCAQ0ImwkSBggCEAAYCjABCg1qCwibCRIGCAAQAhgQChWCARII7g4SBggDEAQYDCCyASgMMAAKDYIBCgj2CSDRASgAMAEKEIIBDQi6ERIGCBUQABgbMAEKFYIBEgiAExIGCAAQABgAINABKAswAAoHUgUIswcgAAoHUgUImwkYAQoPggEMCMCk3QUgnAEoADABCglSBwizwNUJIAAKadoCZgjQn3sSEkNoZWVyZnVsUmhpbm8uTHV2aBoIc3Vydml2YWwqDw36FybCFQAAMEEdJWbXQzXD9UjAPap0gr5CDwoFYWxpY2USBG5vbmUyAEoAUhRzZEVnZVlrNGJMUnpSOUh5QUFHWAp1anMI0J97EgYIABACGAASBwgBEAIY2AQSBggCEAQqABIGCAMQAhgAEgYIBBACGAASCQgGEAMlAACgQRIGCAcQAhgAEgYICBACGAASBggJEAIYABIGCAoQAhgAEgYIEBACGAASCQgREAMlAAAAABIGCBIQAhgACiB6HgjQn3sSGAoRZ2VuZXJpYy5tYXhIZWFsdGgVAACgQQpRYk8I0J97Eg0IARIJCAEQzAUYAShCEg0IAxIJCAEQ6gUYASgSEg0IBBIJCAEQ6wUYASgSEg0IBRIJCAEQ7AUYASgSEg0IBhIJCAEQ7QUYASgSChGCAQ4IhcV9EgYIJxA0GAAwAApcmgRZClcIgMh9EAAaA2JvYiIPVklFVE5BTV9OVU1CRVIxMgA4AEAASiQzN2RkZjFmMi1kMmE5LTQ2MGItYWI2NC0yYjMyNGMzM2ZiODNQAHABggEIc3Vydml2YWwKFWITCNCfexINCAESCQgBEMwFGAEoQgoMGgoIABDAARhIIIAHChGCAQ4IiPh8EgYIDRAAGBowAQoOagwIiPh8EgYIABACGBAKFoIBEwiBtX0SBggPEAAYACDgASgxMAEKEWoPCIG1fRIJCAYQAyUAAJxBChKKBA8KBwhTEBgY4AYQ0J97GAgKCFIGCNCfeyAACghSBgjR1nwgAAoIUgYIiPh8GAEKDPoCCQiBtX0VAACcQQoRggEOCNCfexIGCAAQABgYMAEKCrIDBwgKEAIYtQEKCrIDBwgKEAAYtAYKDYIBCgjP/HQgMygZMAEKFYIBEgiBtX0SBggAEAkYByAfKAQwAAoRggEOCPyvdRIGCB4QCxgSMAAKDYIBCgih73wgPCgvMAAKHnIcCISmfRIKCK0WEAAYBjABCgv6AggI4QsVmpl9QQoYggEVCN2wtAcSBggAEB4YACDYAyj+AzAACgsaCQgAEJQBGBogYQoiwgIfCghkaWcud29vZBIJCKgJENgBGIcGHQAAgD8lAACAPwoSggEPCJT8wzESBggDEAAYEjABCg9qDQiU/MMxEgYIABACGAAKCVIHCMf3wzEgAQoJUgcIlPzDMRgACg+CAQwIFBIGCA8QABgkMAAKE4IBEAg4EgYIJhAbGBkgYygXMAAKDIIBCQg6ILMBKFkwAQoNGgsIqwsQmgEYlgEgJQoVYhMIgMF8Eg0IARIJCAEQzAUYAShJChGCAQ4IhKZ9EgYIFhArGB0wAAoTigQQCggIxgEQbBiEBxCAwXwYDAoIUgYIgIl6IAEKGZIBFgi+w9UJEg8N0Ls2PRUAAACAHYU+MTwKIHIeCL7D1QkSCwjm2gIQwAIYi+YBJQAAAAAtAAAAADABChKCAQ8IqIyVCRIGCAEQHhgAMAAKCIoBBQjoCRACCipiKAj2CRIjCAESHwgBEKoFGAEiFHsiVW5icmVha2FibGUiOnRydWV9KAAKDIIBCQizByByKAwwAQoVggESCOgJEgYIABAWGAAgmCIoEDAAChBqDgjoCRIJCAYQAyXhetQ/CheSARQI6AkSDw0AAAAAFevkjD4dAAAAAAoVggESCO8NEgYIABAAGAAg3QEofzAAChWCARII+Q0SBggAEAAYACCYASgDMAAKEIIBDQjPAxIGCAkQABgaMAEKFYIBEgj2CRIGCBAQJxgBIPQcKBswAAoNagsI9gkSBggAEAIYIAoVggESCIIOEgYIABAAGAAguwEoCzAAChCCAQ0IgwISBggIEA4YKTAACgdSBQiDAiABCgv6AggIswctAACNQwoHUgUIswcgAQoUggERCPsPEgYIABAAGAAgWSgVMAAKFYIBEgjFDRIGCAcQABgLIPIVKAUwAQoQggENCJwNEgYIABAaGA0wAAoQag4I7g4SCQgGEAMlAACMQQoQggENCMoQEgYIBRAAGAkwAQoNagsIyhASBggAEAIYAAoL+gIICO4OFQAAjEEKGZIBFgiU2tUJEg8NFG73vBUAAACAHehW1DoKIHIeCJTa1QkSCwiC5QEQgCAY3e8bJQAAAAAtAAAAADABChiSARUI2Z9+Eg8NbJ+BvRUfEdu+HRl9er0KEYIBDgjZn34SBggDEBsYAzAAChGqAg4IAxAkGggIARAVGAEoAAoRqgIOCAMQJRoICAEQFRgBKAAKEaoCDggDECYaCAgBEBUYASgACguqAggIAxAnGgIIAAoSqgIPCAMQKBoJCAEQ2QUYASgACguqAggIAxApGgIIAAoLqgIICBKCAQ8I5M3XMRIGCAsQABguMAEKKMICJQoObW9iLnpvbWJpZS5zYXkSCQiGAxCqARj2Bh0AAIA/Jcd1eD8KCooBBwiHqNgxEAIKKcICJgoPbW9iLnpvbWJpZS5odXJ0EgkIhgMQoAEY+AYdAACAPyW9J3E/CgqKAQcIzqPYMRACCgdCBQjOo9gxCheCARQI5pXYMRIGCAgQABgAICwo/gMwAQoSggEPCLuY2DESBggLEAAYCTABChKCAQ8ImqHYMRIGCBgQABgSMAEKF4IBFAisodgxEgYIExAAGAAg+gIoADABCh5yHAiHqNgxEgkInAwQgAUY4BslALAMRS0AAAAAMAEKEmoQCIeo2DESCQgGEAMlAACYQQoZkgEWCIeo2DESDw38MIe8FS6QoL0dXswGPAoLygMICOTpBRDk6QUKBUIDCKoiCheCARQI/NvVCRIGCBoQABgJIJQBKAAwAQoSggEPCKXJ1QkSBggAEAcYADAAChKCAQ8IrcnVCRIGCAIQEBgAMAAKF4IBFAjXytUJEgYIABAAGAAg2wEoXTAACgdCBQj/wtUJCiLCAh8KCnN0ZXAuc3RvbmUSBwgqEJAHGAcdmpkZPiUAAIA/ChWCARIIxQ0SBggeEA0YAiC6EygGMAAKFYIBEgiIEhIGCAAQABgAINsBKH8wAAoVggESCJwNEgYICBAAGAEghAUoNzABChWCARIInRESBggXEAMYBiDHBigPMAAKFIIBEQimEhIGCAAQABgAIBUoPDAAChWCARII6AkSBggYEAAYCSCOAygqMAEKFIIBEQjqEhIGCAAQABgAIHkoEzAACgv6AggI7g4tAACRQwoQggENCJsJEgYIABAIGAAwAAoNggEKCPUQIIkFKAAwAQocchoI7g4SCQiCAhD+HBiaASUAALzCLQAA4EAwAAobchkI6AkSCAisARDaHBghJQAAREMtAACoQTAAChCCAQ0IuhESBggAEAAYCTABChCCAQ0I9gkSBggGECYYBjAAChCCAQ0ImwkSBggHEAAYBDABChWCARIIww8SBggAEAAYACDUASgLMAAKFYIBEgjFDRIGCAsQABgEIIYfKAQwAQoUggERCPsPEgYIABAAGAAgWSgVMAAKEoIBDwifmtgxEgYICBAAGAAwAQoSggEPCKya2DESBggIEAAYAzABChKCAQ8Iy53YMRIGCAgQABgIMAEKEoIBDwjGn9gxEgYIABAIGAAwAAoPggEMCA4SBggREAAYAjABCgZSBAg6IAEKFWITCNvPfBINCAESCQgBEL4FGAEoCgoSggEPCJ/Z1zESBggKEAAYHDABCg+CAQwIy9rXMSD6AygAMAEKEYIBDgjalH4SBggIABICCAASAggAEi0IARDiBRgBIiJ7IlVuYnJlYWthYmxlIjp0cnVlLCJjb2xvciI6InJlZCJ9KAASLQgBEOMFGAEiInsiVW5icmVha2FibGUiOnRydWUsImNvbG9yIjoicmVkIn0oABItCAEQ5AUYASIieyJVbmJyZWFrYWJsZSI6dHJ1ZSwiY29sb3IiOiJyZWQifSgAEi0IARDlBRgBIiJ7IlVuYnJlYWthYmxlIjp0cnVlLCJjb2xvciI6InJlZCJ9KAASAggAChKqAg8IABACGgkIARC0BRgBKAAKEqoCDwgAEAUaCQgBEKsBGDAoAAoFQgMIiA4KFYIBEgiJDhIGCAAQABgAIP0BKAswAAoQggENCPYJEgYIDxAAGBUwAQoVggESCLEOEgYIABAAGAAguAEoCzAAChWCARIIzwMSBggGEAwYEiDxJSgLMAAKFYIBEgjQDhIGCAAQABgAIN0BKBgwAAoQggENCOgJEgYIDBAzGA8wAAoUggERCIMCEgYIGBAAGAogbygpMAEKFYIBEgjcDhIGCAAQABgAIMQBKA0wAAoVggESCMUNEgYICBAzGBUgiAQoGjAACgv6AggIswctAABKQwoLygMICKC6ARCgugEKChoICAAQPhgWIGQKI8ICIAoJZGlnLnN0b25lEgkI+AMQuAEYqAYdAACAPyUAAIA/CheCARQIi/7HMRIGCD8QABgeIMABKCEwAAoSggEPCJLe1zESBggAEAAYEzAACgtSCQiL/scxoAHkAQoMagoIOhIGCAAQAhgACgZSBAg6GAAKFIIBEQjVEBIGCAAQABgAIGMoGzAAChCCAQ0IswcSBggHEAAYBzABChBqDgjuDhIJCAYQAyXXo4BBChCCAQ0InA0SBggDEAAYBzABChWCARIIxQ0SBggMEBoYIiDSFigkMAAKFIIBEQibCRIGCB4QABgPIEsoCTABCgdSBQibCSAACgv6AggI7g4V16OAQQoHUgUI7g4gAAo4ygI1CKgqEAEaCAggEOAnGN8vJQAAAAAtAAAAADIPDZrQVzwVzcxMPh1UnZe9OgkIARC4BRgBKAAKP2o9CKgqEgYIABACGAASBwgBEAIY2AQSBggCEAQqABIGCAMQAhgAEgYIBBACGAASDwgKEAU6CQgBELgFGAEoAAoXkgEUCKgqEg8NmtBXPBXNzEw+HVSdl70KFoIBEwi8lH4SBggWEAAYCCCLASgzMAEKFoIBEwjP/HQSBggAEAAYJiD+ASglMAEKEYIBDgiN3HYSBggoEAAYCzABChOCARAIlPzDMRIHCIsBEAAYMTAACiByHgiSyNUJEgsIrNsCENoiGI/fASUAAM5CLQAAAAAwAAoZCAQQAhgAEg4IChAFOggIARAPGAEoAAoYkgEVCOyEfhIPDQAAAAAVQmBlvB0AAAAACghSBgjalH4gAAoRggEOCIemdRIGCAMQABgUMAEKDoIBCwiAiXogggEoSDABCg2CAQoIvuN6IEQoSzABChGCAQ4IsNp8EgYITBAvGA8wAAoTigQQCggIWhCGARjWBxDR1nwYBgoIUgYI0dZ8IAAKC8oDCAj8pgMQ/KYDCg6CAQsIz/x0IM4BKDswAQoWggETCJODeRIGCAAQERgCIKsBKH8wAQoJUgcI5M3XMSAAChKCAQ8Iz4PYMRIGCB0QABgUMAEKEoIBDwjRg9gxEgYIDhAAGC8wAQoVggESCLMHEgYIABAAGAwgowEoLTABChWCARIImwkSBggCEAAYDCDiASgbMAEKFIIBEQjjERIGCAAQABgAIDUoADAAChSCAREI8hESBggAEAAYACA3KAswAAoVggESCO4OEgYIDRAAGAIgigEoBDABChCCAQ0IuhESBggBEAMYDDAAChxyGgj2CRIJCJIJEIAfGLcFJQDAmUQtAAAAADABCiByHgieipIJEgsIk5sOEIAbGIWuCiUAALBCLQAAAAAwAQoSggEPCMXG1QkSBggAEAkYADAACgvKAwgIuI0KELiNCgowygItCNkOEAMaCAjpChDwGxgDJf4tiL8t+uZZPzIPDbIY2r8VWVMOQB1GNnI/QM8DCjZqNAjZDhIGCAAQAhgAEgcIARACGNgEEgYIAhAEKgASBggDEAIYABIGCAQQAhgAEgYIEBACGAIKDIIBCQjrDCBXKCMwAQoNagsI6wwSBggAEAIYIAoVggESCIkOEgYIABAAGAAg/QEoCzAAChWCARII9gkSBggMEAAYACDQAigAMAEKDIIBCQjFDSBYKCowAQoVggESCLEOEgYIABAAGAAguAEoCzAAChWCARIIzwMSBggEECEYACDVKihEMAEKDWoLCM8DEgYIABACGAAKFYIBEgjQDhIGCAAQABgAIN0BKBgwAAoMggEJCIMCIFwoETABChSCAREI2Q4SBghVEG4YMCBXKEQwAAo2ajQI2Q4SBggAEAIYABIHCAEQAhjYBBIGCAIQBCoAEgYIAxACGAASBggEEAIYABIGCBAQAhgACgdSBQibCSABCg6CAQsIm/F9IJgBKAEwAQoRggEOCNHWfBIGCCMQABgCMAEKDmoMCNHWfBIGCAAQAhgQCg2CAQoI2pR+IAEoAzABChWCARIIiJZ+EgYIChAAGC4gdygrMAEKDmoMCIiWfhIGCAAQAhgQChKKBA8KBwhKEHwY6gcQ0dZ8GBIKCFIGCNHWfBgBChKKBA8KBwgXEHYY7AcQm/F9GAoqYigInA0SIwgBEh8IARDPBRgBIhR7IlVuYnJlYWthYmxlIjp0cnVlfSgAChBqDgiDAhIJCAYQAyVSuP4/ChxyGgjrDBIJCN4MEIAeGIwSJQAAbEItAAAgwTABChSCAREIkA0SBggAEAAYACASKA0wAAoVggESCOELEgYIDxAAGBIgxwEoFzABCg1qCwicDRIGCAAQAhgQChCCAQ0IxQ0SBggIEAAYBjABCheSARQIyA0SDw21qJq/FTSFBz8dhggxPwoL+gIICIMCFVK4/j8KC/oCCAibCS0AAIpDCgdSBQicDRgBCheSARQIlRgSDw0lY2o9FRps6j0dxHKkvAoMggEJCO4OIAYoNTABChSCAREIuhMSBggAEAAYACB1KA4wAAoVggESCOgJEgYICBAAGBMg9gsoADABChCCAQ0IswcSBggAEA0YADAACgv6AggIswctAACVQwoHUgUImwkgAAoHUgUIuhEgAQoKGggIABA6GBQgagojwgIgCglkaWcuc3RvbmUSCQjYAxCoARjYBh0AAIA/JQAAgD8KF4IBFAiL/scxEgYINRAAGA0giAEoCDAACg+CAQwIkt7XMSCrASgYMAAKCVIHCIv+xzEgAQoXggEUCJrG1zESBggCEAAYGCCeXygAMAEKEIIBDQibCRIGCAQQABgIMAEKDWoLCJsJEgYIABACGBAKDYIBCgjoCSCODigJMAEKEIIBDQjPAxIGCAEQABgHMAEKFIIBEQjbDBIGCAAQABgAIAooCzAAChWCARII6AISBggZEAAYByDgDChFMAEKEIIBDQjrDBIGCAIQABgKMAEKC/oCCAizBy0AAEFDCgdSBQibCRgBCgv6AggI6wwtAAAIQwokwgIhCgpyYW5kb20ucG9wEgkIgwQQ1gcYkAMdzcxMPiVOHTZACgmyBAYI3Q0Q9gkKBUIDCN0NChCCAQ0InA0SBggKEAAYGDABChSCAREItg0SBggAEAAYACAPKDowAAoVggESCMUNEgYICRAEGCog2gMoIzAACgdSBQibCSAACgvKAwgIrKwBEKysAQoUggERCD4SBggAEAAYCCD5ASgHMAEKDGoKCD4SBggAEAIYEAoGUgQIPhgBCguCAQgIRSBMKBUwAAoVggESCPgNEgYIABAAGAsgqgEoAjABCiHKAh4I4tHVCRASGgsI378OEMAjGN+XCiVnvqVALQAAAAAKa2ppCOLR1QkSBggAEAIYABIHCAEQAhjYBBIGCAIQBCoAEgYIAxACGAASBggEEAIYABIJCAYQAyUAAKBBEgYIBxACGAASBggIEAIYABIGCAkQAhgAEgYIDxACGAASBggNEAIYABIGCAwQAhgACiF6Hwg9JQAAgD8KCVIHCMf3wzEgAQoJUgcIi/7HMRAAChiCARUIi/7HMRIHCK4BEAAYeiC5ASgtMAAKD4IBDAiS3tcxIPoBKAkwAQoSggEPCNiJ2DESBggQEAAYGTABCgvKAwgImNcFEJjXBQoPggEMCB4SBggIEAAYNDAACgxqCgg+EgYIABACGAAKBlIECD4YAAoOggELCIv+xzEgXihBMAAKFYIBEgjKEBIGCAAQABgVIPwBKAEwAQoMggEJCLMHIAwoCTABCg1qCwizBxIGCAAQAhgQChCCAQ0I6AkSBggJEAAYFzABChCCAQ0InRESBggKEAAYAzABCgdSBQizBxgBCgdSBQibCSABCipiKAjFDRIjCAESHwgBEKoFGAEiFHsiVW5icmVha2FibGUiOnRydWV9KAAKFYIBEgj2CRIGCAYQABgLII4aKAcwAQoVggESCOgJEgYIGRAAGAEg7iQoMzABChWCARII7A4SBggAEAAYACDhASgZMAAKDIIBCQjuDiAGKAMwAQoQag4I7g4SCQgGEAMlj8JxQQoVggESCJwNEgYIABAAGAog5gMoKDABCg2CAQoIxQ0gxCAoETABCg1qCwjFDRIGCAAQAhggCgdSBQjFDRgACgv6AggI7g4Vj8JxQQoLygMICPDEARDwxAEKB/oDBAgLEFoKB/oDBAgLEFoKB/oDBAgLEFoKB/oDBAgLEFoKB/oDBAgLEFoKB/oDBAgLEFoKEYIBDgi+43oSBggOEAAYADABCgvKAwgIvJUDELyVAwoXggEUCIu55DESBggGEAAYESCUASgRMAAKJMICIQoKc3RlcC5ncmFzcxIJCN4CEKABGI4HHT0K1z0lAACAPwolwgIiCgtyYW5kb20uZml6ehIJCJwDEJgBGJYGHTMzMz8lE5vRPwoTUhEIx/fDMaAB////////////AQoRggEOCJODeRIGCA0QGhgJMAAKCFIGCM/8dCAACghSBgi8lH4gAQoIUgYI2pR+IAAKEYIBDgiHpnUSBggJEAAYEDABCg2CAQoIgIl6IAEobzABChGCAQ4IvuN6EgYICBAAGBYwAQo4ygI1CN0lEAEaCAjfLxDgJxggJQAAAAAtAAAAADIPDXAjE70VzcxMPh2a9J+7OgkIARC0BRgBKAAKP2o9CN0lEgYIABACGAASBwgBEAIY2AQSBggCEAQqABIGCAMQAhgAEgYIBBACGAASDwgKEAU6CQgBELQFGAEoAAoXkgEUCN0lEg8NcCMTvRXNzEw+HZr0n7sKCLIEBQjdJRA4ChKqAg8IABAEGgkIARC0BRgmKAAKI8ICIAoKcmFuZG9tLnBvcBIICPULEPgJGAIdzcxMPiXyiQFAa2FibGUiOnRydWV9KAASIwgFEh8IARDsBRgBIhR7IlVuYnJlYWthYmxlIjp0cnVlfSgAEiMIBhIfCAEQ7QUYASIUeyJVbmJyZWFrYWJsZSI6dHJ1ZX0oAAoFQgMI0Q0KEIIBDQibCRIGCAEQABgSMAEKEIIBDQizBxIGCAEQFRgFMAAKFYIBEgjPAxIGCA4QABgDIJclKAMwAQoQggENCOgJEgYIBBAAGAcwAQoQggENCPYJEgYIDRAAGAMwAQoHUgUIgwIgAAoHUgUIswcgAAokwgIhCgtzdGVwLmdyYXZlbBIICA8QwAcYigMdmpkZPiUAAIA/CiPCAiAKCnN0ZXAuZ3Jhc3MSCAgLEMAHGMgCHT0K1z0lAACAPwoQggENCM8DEgYIAxAAGAowAQoNggEKCPYJIPodKCwwAQoHQgUI+cjXMQoZkgEWCPjI1zESDw31MEM9FS6QID4dRMaovQoSggEPCPjI1zESBggEEAoYBTAAChhqFgj4yNcxEg8IChAFOgkIARDZBhgCKAAKGZIBFgj4yNcxEg8N9TBDPRUukCA+HUTGqL0KHHIaCJsJEgkIsAkQgB8Y3QUlAABQwi0AAKDAMAEKEIIBDQj1EBIGCAsQABgAMAEKEIIBDQj2CRIGCBkQABgEMAEKEIIBDQicDRIGCAkQABgFMAEKFIIBEQiVExIGCAAQABgAIEMoGzAACglSBwjH98MxIAEKEIIBDQizBxIGCAAQABgZMAEKFYIBEgibCRIGCBUQMxgeIKYBKGkwAAoQggENCPUQEgYIBhAAGAowAQoVggESCM4SEgYIABAAGAAg6AEoCzAAChSCAREI7RISBggAEAAYACBfKBkwAAoQggENCJwNEgYICRAAGAUwAQoUggERCJ4TEgYIARABGAYgLSgdMAAKCbIEBgihExDFDQoNggEKCMUNIIIcKCAwAQoQggENCOgJEgYIGhAAGAwwAQpk2gJhCO4OEg9TcGVlZHlXb2xmLmxHZGYaCWFkdmVudHVyZSoPDUgStkEVsMaAQh2pPl7BNarxkr895/upPkINCgNib2ISBG5vbmUyAEoAUhRsWTVkVERGSFhGOHVRMS0tQUFBbgp0anII7g4SBggAEAIYABIHCAEQAhjYBBIGCA==`,
	eOe = `d90f920f3a399b27`;
function tOe(e) {
	try {
		if (typeof atob == `function`) {
			let t = atob(e),
				n = new Uint8Array(t.length);
			for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
			return n;
		}
		let t = globalThis.Buffer;
		if (t) return new Uint8Array(t.from(e, `base64`));
	} catch {}
	return new Uint8Array();
}
var bM = tOe($De),
	xM = (function (e) {
		return (
			(e.DISABLED = `disabled`),
			(e.OWNER_ENABLED = `owner-enabled`),
			(e.ADMIN_ENABLED = `admin-enabled`),
			e
		);
	})({}),
	nOe = {
		disabled: `Disabled`,
		"owner-enabled": `Owner Only`,
		"admin-enabled": `Admins Only`,
	},
	SM = (function (e) {
		return (
			(e.DISABLED = `disabled`),
			(e.OWNER_ENABLED = `owner-enabled`),
			(e.ADMIN_ENABLED = `admin-enabled`),
			e
		);
	})({}),
	rOe = {
		disabled: `Disabled`,
		"owner-enabled": `Owner Only`,
		"admin-enabled": `Admins`,
	},
	CM = 1024,
	wM = 1024,
	TM = 16 / 16,
	EM = 0.035,
	iOe = 0.5496666666666666;
function DM(e) {
	return e === -1 ? iOe : EM;
}
var aOe = { Basic: kn, Lambert: On, Phong: Hn, Standard: jee, Toon: Mee },
	oOe = [`arrow`, `enchanting_table_book`, `experience_orb`],
	OM =
		`barrier.explosion_0.explosion_1.explosion_2.explosion_3.explosion_4.explosion_5.explosion_6.explosion_7.explosion_8.explosion_9.explosion_10.explosion_11.explosion_12.explosion_13.explosion_14.explosion_15.effect_0.effect_1.effect_2.effect_3.effect_4.effect_5.effect_6.effect_7.spell_0.spell_1.spell_2.spell_3.spell_4.spell_5.spell_6.spell_7.bubble.critical_hit.drip_fall.drip_hang.drip_land.flame.generic_0.generic_1.generic_2.generic_3.generic_4.generic_5.generic_6.generic_7.lava.note.splash_0.splash_1.splash_2.splash_3.glint.heart.angry.sga_a.sga_b.sga_c.sga_d.sga_e.sga_f.sga_g.sga_h.sga_i.sga_j.sga_k.sga_l.sga_m.sga_n.sga_o.sga_p.sga_q.sga_r.sga_s.sga_t.sga_u.sga_v.sga_w.sga_x.sga_y.sga_z.soul_fire_flame`.split(
			`.`,
		),
	kM = new (class e {
		epoch = 0;
		lastFrame = -1;
		constructor() {
			pc(this, { epoch: Jo, bump: Vs });
		}
		bump() {
			this.epoch++;
		}
		frame() {
			return $?.world
				? $.world.dimensionId === 0
					? g_.frameForAngle($.world.getCelestialAngle())
					: e.spinFrame()
				: g_.DEFAULT_FRAME;
		}
		static spinFrame() {
			let e = Date.now();
			return Math.floor((e / 1500) * 64 + 12 * Math.sin(e / 130)) & 63;
		}
		update() {
			let e = this.frame();
			e !== this.lastFrame && ((this.lastFrame = e), this.bump());
		}
	})();
g_.frameResolver = () => kM.frame();
var AM = new (class e {
	epoch = 0;
	lastSignature = ``;
	lastSpawnFrame = -1;
	constructor() {
		pc(this, { epoch: Jo, bump: Vs });
	}
	bump() {
		this.epoch++;
	}
	frameFor(t) {
		if (!$?.world || Z == null) return __.DEFAULT_FRAME;
		let n = t.data?.Tracker;
		if (n && typeof n.x == `number` && typeof n.z == `number`)
			return __.frameForViewer(Z.pos, Z.yaw, n);
		if (__.isLodestoneCompass(t)) {
			let n = __.getLodestonePos(t);
			return n && this.lodestoneIntact(n)
				? __.frameForViewer(Z.pos, Z.yaw, n)
				: e.spinFrame();
		}
		return __.frameForViewer(Z.pos, Z.yaw, $.world.getSpawnPoint());
	}
	lodestoneIntact(e) {
		let t = new I(e.x, e.y, e.z);
		return $.world.isBlockLoaded(t)
			? $.world.getBlockState(t).block === G.lodestone
			: !0;
	}
	static spinFrame() {
		let e = Date.now();
		return Math.floor((e / 1500) * 32 + 6 * Math.sin(e / 130)) & 31;
	}
	update() {
		if (!$?.world || Z == null) return;
		let e = __.frameForViewer(Z.pos, Z.yaw, $.world.getSpawnPoint()),
			t = ``,
			n = Z.inventory;
		if (n) {
			let e = n.main;
			for (let n = 0; n < e.length; n++) {
				let r = e[n];
				r &&
					r.item instanceof __ &&
					(__.isLodestoneCompass(r) || r.data?.Tracker) &&
					(t += `,${this.frameFor(r)}`);
			}
		}
		(e !== this.lastSpawnFrame || t !== this.lastSignature) &&
			((this.lastSpawnFrame = e), (this.lastSignature = t), this.bump());
	}
})();
__.frameResolver = (e) => AM.frameFor(e);
var jM = new (class {
		rotX = new Mt(`RotX`, -Math.PI, Math.PI, 0, 0.01);
		rotY = new Mt(`RotY`, -Math.PI, Math.PI, 0, 0.01);
		rotZ = new Mt(`RotZ`, -Math.PI, Math.PI, 0, 0.01);
		posX = new Mt(`PosX`, -5, 5, 0, 0.01);
		posY = new Mt(`PosY`, -5, 5, 0, 0.01);
		posZ = new Mt(`PosZ`, -5, 5, 0, 0.01);
		set = !1;
		mesh;
		enabled = !1;
		constructor() {
			hc(this);
		}
		setEnabled(e) {
			this.enabled = e;
		}
		attach(e) {
			this.mesh = e;
		}
		setOnceAndOverride() {
			if (this.enabled) {
				if (this.set) {
					(this.mesh.rotation.x = this.rotX.value),
						(this.mesh.rotation.y = this.rotY.value),
						(this.mesh.rotation.z = this.rotZ.value),
						(this.mesh.position.x = this.posX.value),
						(this.mesh.position.y = this.posY.value),
						(this.mesh.position.z = this.posZ.value);
					return;
				}
				(this.set = !0),
					(this.rotX.value = this.mesh.rotation.x),
					(this.rotY.value = this.mesh.rotation.y),
					(this.rotZ.value = this.mesh.rotation.z),
					(this.posX.value = this.mesh.position.x),
					(this.posY.value = this.mesh.position.y),
					(this.posZ.value = this.mesh.position.z);
			}
		}
		getInfo() {
			let e = this.mesh.rotation.clone();
			S.info(
				`new THREE.Vector3(${this.mesh.position.x}, ${this.mesh.position.y}, ${this.mesh.position.z}), new THREE.Euler(${e.x.toFixed(3)}, ${e.y.toFixed(3)}, ${e.z.toFixed(3)})`,
			);
		}
		setKeyframe(e, t) {
			(this.posX.value = e.x),
				(this.posY.value = e.y),
				(this.posZ.value = e.z),
				(this.rotX.value = t.x),
				(this.rotY.value = t.y),
				(this.rotZ.value = t.z);
		}
	})(),
	MM = new Vn(),
	NM = new Vn(),
	PM = new Vn(),
	sOe = new Vn(),
	cOe = new Vn(),
	FM = new Vn(),
	IM = new Vn(),
	LM = new Tn(),
	RM = new Tn(),
	zM = new E(),
	lOe = new E(),
	uOe = class extends Qn {
		root = null;
		update() {
			let e = this.bones,
				t = this.boneInverses,
				n = this.boneMatrices,
				r = this.boneTexture,
				i = this.root;
			i ? MM.copy(i.matrixWorld).invert() : MM.identity();
			for (let r = 0, i = e.length; r < i; r++) {
				let i = e[r] ? e[r].matrixWorld : sOe;
				NM.multiplyMatrices(MM, i),
					PM.multiplyMatrices(NM, t[r]),
					PM.toArray(n, r * 16);
			}
			r !== null && (r.needsUpdate = !0);
		}
	},
	BM = class extends ur {
		applyBoneTransform(e, t) {
			let n = t,
				r = this.skeleton,
				i = this.geometry;
			LM.fromBufferAttribute(i.attributes.skinIndex, e),
				RM.fromBufferAttribute(i.attributes.skinWeight, e),
				zM.copy(n).applyMatrix4(this.bindMatrix),
				n.set(0, 0, 0),
				FM.copy(this.matrixWorld).invert();
			for (let e = 0; e < 4; e++) {
				let t = RM.getComponent(e);
				if (t !== 0) {
					let i = LM.getComponent(e);
					IM.multiplyMatrices(r.bones[i].matrixWorld, r.boneInverses[i]),
						IM.premultiply(FM),
						n.addScaledVector(lOe.copy(zM).applyMatrix4(IM), t);
				}
			}
			return n.applyMatrix4(this.bindMatrixInverse);
		}
	};
function VM(e, t, n) {
	let r = new uOe(
		e,
		e.map((e) => new Vn().multiplyMatrices(n, e.matrixWorld).invert()),
	);
	return (r.root = t), r;
}
function HM(e, t) {
	e.bind(t, cOe), (e.bindMode = Eee);
}
var UM = null;
function WM(e) {
	UM = e;
}
function GM() {
	return UM?.frames ?? {};
}
function dOe(e, t) {
	if (!UM)
		throw Error(
			`sprite data not injected yet — dynamic sprites apply after bootEngine`,
		);
	UM.frames[`${e}.png`] = t;
}
function KM() {
	return UM?.meta;
}
function qM() {
	return UM != null;
}
var JM = {
		water_still: 2,
		lava_flow: 3,
		lava_still: 2,
		aquastone: 300,
		sea_lantern: 5,
		magma: 8,
		crimson_stem: 10,
		warped_stem: 10,
		lantern: 8,
		soul_lantern: 8,
		campfire_fire: 2,
		soul_campfire_fire: 2,
		campfire_log_lit: 20,
		soul_campfire_log_lit: 20,
		seagrass: 2,
		tall_seagrass_bottom: 2,
		tall_seagrass_top: 2,
		blast_furnace_front_on: 10,
		smoker_front_on: 4,
		command_block_back: 10,
		command_block_front: 10,
		command_block_side: 10,
		command_block_conditional: 10,
		chain_command_block_back: 10,
		chain_command_block_front: 10,
		chain_command_block_side: 10,
		chain_command_block_conditional: 10,
		repeating_command_block_back: 10,
		repeating_command_block_front: 10,
		repeating_command_block_side: 10,
		repeating_command_block_conditional: 10,
	},
	YM = new Map();
globalThis.spriteMap = YM;
var XM = !1;
function ZM() {
	if (XM || !qM()) return;
	let e = GM();
	for (let t of Object.keys(e)) {
		let n = e[t],
			r = t.replace(`.png`, ``);
		YM.set(r, {
			x: n.frame.x / 16,
			y: n.frame.y / 16,
			animation: n.sourceSize.h / n.sourceSize.w,
			frameTime: JM[r] ?? 1,
			size: n.sourceSize.w,
		});
	}
	XM = !0;
}
function fOe(e, t) {
	dOe(e, t),
		XM &&
			YM.set(e, {
				x: t.frame.x / 16,
				y: t.frame.y / 16,
				animation: t.sourceSize.h / t.sourceSize.w,
				frameTime: JM[e] ?? 1,
				size: t.sourceSize.w,
			});
}
var QM = { x: -16, y: -16, animation: 0, frameTime: 1, size: 0 };
function $M(e) {
	return ZM(), YM.has(e);
}
function eN(e) {
	return (
		ZM(),
		e === `book` && (e = `written_book`),
		e === `glass_bottle` && (e = `potion`),
		YM.get(e) ?? (S.error(`texture ${e} not found`), QM)
	);
}
var J = class e extends An {
		skinName;
		root;
		pos;
		parts = {};
		constructor() {
			super(), (this.matrixAutoUpdate = !1), (this.matrixWorldAutoUpdate = !0);
		}
		needsRendering() {
			return !1;
		}
		dispose() {
			this.traverse((e) => {
				let t = e,
					n = t.geometry;
				n && !n.userData.sharedItemGeometry && n.dispose();
				let r = t.material;
				if (!r) return;
				let i = Array.isArray(r) ? r : [r];
				for (let e of i) {
					let t = e.map;
					t && t.isCanvasTexture && (t.dispose(), e.dispose());
				}
			});
		}
		renderDistanceSq() {
			return 256;
		}
		addAdjustments(e) {}
		render(e, t, n) {}
		static addBox(e, t, n, r, i) {
			return {
				uvs: [
					[e + i, t, n, i],
					[e + n * 2 + i, t + i, -n, -i],
					[e + i, t + i, n, r],
					[e + n + i * 2, t + i, n, r],
					[e, t + i, i, r],
					[e + n + i, t + i, i, r],
				],
				width: n,
				height: r,
				depth: i,
			};
		}
		static addBoxSpritesheet(e, t, n, r, i, a) {
			let o = eN(a);
			return this.addBox(e + o.x * 16, t + o.y * 16, n, r, i);
		}
		static swapBoxSides(e) {
			let t = e.uvs[4];
			return (e.uvs[4] = e.uvs[5]), (e.uvs[5] = t), e;
		}
		static addBoxHalves(e, t, n, r, i, a = 0.5) {
			let o = 1 - a;
			return [
				{
					uvs: [
						[e + i, t, n, i],
						[e + i, t, n, i],
						[e + i, t + i, n, r * a],
						[e + n + i * 2, t + i, n, r * a],
						[e, t + i, i, r * a],
						[e + n + i, t + i, i, r * a],
					],
					width: n,
					height: r * a,
					depth: i,
				},
				{
					uvs: [
						[e + i, t, n, i],
						[e + n * 2 + i, t + i, -n, -i],
						[e + i, t + i + r * a, n, r * o],
						[e + n + i * 2, t + i + r * a, n, r * o],
						[e, t + i + r * a, i, r * o],
						[e + n + i, t + i + r * a, i, r * o],
					],
					width: n,
					height: r * a,
					depth: i,
				},
			];
		}
		static setGeometry(e, t = null) {
			let n = new Float32Array(new ArrayBuffer(e.positions.length * 4)),
				r = new Float32Array(new ArrayBuffer(e.normals.length * 4)),
				i = new Float32Array(new ArrayBuffer(e.uvs.length * 4)),
				a =
					e.positions.length / 3 > 65535
						? new Uint32Array(new ArrayBuffer(e.indices.length * 4))
						: new Uint16Array(new ArrayBuffer(e.indices.length * 2));
			n.set(e.positions), r.set(e.normals), i.set(e.uvs), a.set(e.indices);
			let o =
				t && !t.geometry.userData.sharedItemGeometry ? t.geometry : new $n();
			if (
				(t && (t.geometry = o),
				o.setAttribute(`position`, new er(n, 3)),
				e.colors)
			) {
				new Float32Array(new ArrayBuffer(e.colors.length * 4)).set(e.colors);
				let t = new Gee(e.colors, 4);
				(t.normalized = !0),
					o.setAttribute(`color`, t),
					(o.attributes.color.needsUpdate = !0);
			}
			if (e.overlayUVs) {
				let t = new Float32Array(new ArrayBuffer(e.overlayUVs.length * 4));
				t.set(e.overlayUVs), o.setAttribute(`overlayUV`, new er(t, 2));
			}
			if (e.animations) {
				let t = new Uint8Array(new ArrayBuffer(e.animations.length));
				t.set(e.animations), o.setAttribute(`animation`, new er(t, 2));
			}
			return (
				o.setAttribute(`normal`, new er(r, 3)),
				o.setAttribute(`uv`, new er(i, 2)),
				o.setIndex(new er(a, 1)),
				o.computeBoundingSphere(),
				(o.attributes.position.needsUpdate = !0),
				(o.attributes.normal.needsUpdate = !0),
				(o.attributes.uv.needsUpdate = !0),
				(o.index.needsUpdate = !0),
				o
			);
		}
		static getGeometryData(e, t, n = 1, r = !1) {
			let i = [],
				a = [],
				o = [],
				s = [],
				c = [],
				l = e.faceTextures;
			for (let [u, { dir: d, corners: f }] of e.faces.entries()) {
				let e = i.length / 3,
					p = eN(l === null ? `stone` : l[u]),
					m = Math.floor(Math.random() * 8);
				for (let { pos: e, uv: s } of f) {
					i.push(e[0] * n, e[1] * n, e[2] * n), a.push(...d);
					let {
						r: l,
						g: f,
						b: h,
					} = t.colorMultiplier(t.defaultState, void 0, u) || {
						r: 255,
						g: 255,
						b: 255,
					};
					c.push(l, f, h, 255);
					let g = p.x + s[0],
						_ = p.y + 1 - s[1];
					r && ((g = p.x + s[0] / 8 + m / 8), (_ = p.y + 1 - s[1] / 8 - m / 8)),
						o.push((g * 16) / CM, 1 - (_ * 16) / wM);
				}
				s.push(e, e + 1, e + 2, e + 2, e + 1, e + 3);
			}
			return { positions: i, normals: a, uvs: o, indices: s, colors: c };
		}
		generateGeometry(e, t, n, r, i, a, o, s = !1, c, l, u) {
			let d = 1 / 16;
			if (
				((c ||= this.parts[e].width * d),
				(l ||= this.parts[e].height * d),
				(u ||= this.parts[e].depth * d),
				!t?.map?.image)
			)
				return;
			let f = !this.skinName,
				p = f ? CM : t.map.image.width,
				m = f ? wM : t.map.image.height,
				h = 0.5;
			for (let t = 0; t < Ex.faces.length; t++) {
				let s = n.length / 3,
					d = Ex.faces[t],
					f = d.dir,
					g = d.corners,
					_ = this.parts[e].uvs[t].map((e) => e * o),
					v = _.slice(0, 2),
					y = _.slice(2);
				for (let { pos: e, uv: t } of g) {
					let a = (e[0] - h) * c,
						o = (e[1] - h) * l,
						s = (e[2] - h) * u;
					n.push(a, o, s), r.push(...f);
					let d = v[0] + t[0] * y[0],
						g = v[1] + (1 - t[1]) * y[1];
					i.push(d / p, 1 - g / m);
				}
				a.push(s, s + 1, s + 2, s + 2, s + 1, s + 3);
			}
		}
		generateWorldGeometry(e, t, n, r, i, a, o, s, c, l) {
			let u = 1 / 16,
				d = this.parts[e].width * u,
				f = this.parts[e].height * u,
				p = this.parts[e].depth * u,
				m = !this.skinName,
				h = m ? CM : t.map.image.width,
				g = m ? wM : t.map.image.height,
				_ = 0.5;
			for (let t = 0; t < Ex.faces.length; t++) {
				let u = n.length / 3,
					m = Ex.faces[t],
					v = m.dir,
					y = m.corners,
					b = this.parts[e].uvs[t].map((e) => e * l),
					ee = b.slice(0, 2),
					te = b.slice(2);
				for (let { pos: e, uv: t } of y) {
					let a = (e[0] - _) * d,
						l = (e[1] - _) * f,
						u = (e[2] - _) * p;
					n.push(a, l, u),
						r.push(...v),
						c.push(1, 1),
						o.push(255, 255, 255, 255);
					let m = ee[0] + t[0] * te[0],
						y = ee[1] + (1 - t[1]) * te[1];
					i.push(m / h, 1 - y / g);
					let b = QM,
						ne = b.x + t[0],
						re = b.y + 1 - t[1];
					s.push((ne * 16) / CM, 1 - (re * 16) / wM);
				}
				a.push(u, u + 1, u + 2, u + 2, u + 1, u + 3);
			}
		}
		getRatioAndMaterial(e) {
			return e
				? {
						ratio: Y.skinManager.skins[e] && Y.skinManager.skins[e].ratio,
						material: Y.skinManager.getSkin(e).atlasMat,
					}
				: { ratio: 1, material: Y.material };
		}
		initMesh(t, n = !1) {
			let { ratio: r, material: i } = this.getRatioAndMaterial(this.skinName);
			n && i && (i.side = 2);
			let a = [],
				o = [],
				s = [],
				c = [];
			return (
				this.generateGeometry(t, i, a, o, s, c, r),
				new Dn(
					e.setGeometry({ positions: a, normals: o, uvs: s, indices: c }),
					i,
				)
			);
		}
		initGeometry(t) {
			let { ratio: n, material: r } = this.getRatioAndMaterial(this.skinName),
				i = [],
				a = [],
				o = [],
				s = [],
				c = [],
				l = [],
				u = [];
			return (
				this.generateWorldGeometry(t, r, i, a, o, s, c, l, u, n),
				e.setGeometry({
					positions: i,
					normals: a,
					uvs: o,
					indices: s,
					colors: c,
					overlayUVs: l,
					animations: u,
				})
			);
		}
		initMeshWithGeometries(e, t = !1) {
			let { material: n } = this.getRatioAndMaterial(this.skinName);
			return t && (n.side = 2), new Dn(qn(e), n);
		}
		skinnedParts = [];
		bakeSkinnedRig(e, t, n) {
			let r = e.meshes,
				i = [];
			for (let e of t) {
				let t = r[e];
				if (!t) continue;
				let n = t.parent;
				for (; n && n.isMesh; ) n = n.parent;
				n && i.push({ mesh: t, bone: n });
			}
			if (i.length === 0) return;
			e.updateMatrixWorld(!0);
			let a = new Vn().copy(e.matrixWorld).invert(),
				o = [],
				s = new Map(),
				c = (e) => {
					let t = s.get(e);
					return t === void 0 && ((t = o.length), o.push(e), s.set(e, t)), t;
				},
				l = [],
				u;
			for (let { mesh: e, bone: t } of i) {
				let n = c(t),
					r = e.geometry.clone();
				r.applyMatrix4(new Vn().multiplyMatrices(a, e.matrixWorld));
				let i = r.attributes.position.count,
					o = new Uint16Array(i * 4),
					s = new Float32Array(i * 4);
				for (let e = 0; e < i; e++) (o[e * 4] = n), (s[e * 4] = 1);
				r.setAttribute(`skinIndex`, new Kn(o, 4)),
					r.setAttribute(`skinWeight`, new er(s, 4)),
					l.push(r),
					(u ||= e.material);
			}
			for (let { mesh: e } of i) {
				let t = e.parent;
				if (t)
					for (let n = e.children.length - 1; n >= 0; n--)
						t.attach(e.children[n]);
				e.removeFromParent();
			}
			let d = qn(l);
			for (let e of l) e.dispose();
			d.computeBoundingSphere(),
				d.boundingSphere && (d.boundingSphere.radius *= 1.6),
				u &&
					u.transparent &&
					!n?.transparent &&
					((u.transparent = !1), (u.needsUpdate = !0));
			let f = new BM(d, u);
			return (
				(f.castShadow = T.shadowsEnabled()),
				(f.receiveShadow = !0),
				e.add(f),
				e.updateMatrixWorld(!0),
				HM(f, VM(o, e, a)),
				(e.skinnedRig[this.skinName] = f),
				f
			);
		}
	},
	tN = class extends J {
		canvas = document.createElement(`canvas`);
		constructor(e) {
			super();
			let t = `bed/` + e.block.name.replace(`_bed`, ``);
			e.getProp(`part`) === Ym.HEAD
				? ((this.parts.head = J.addBoxSpritesheet(0, 0, 16, 16, 6, t)),
					(this.parts.leftLeg = J.addBoxSpritesheet(50, 6, 3, 3, 3, t)),
					(this.parts.rightLeg = J.addBoxSpritesheet(50, 18, 3, 3, 3, t)),
					this.addHead())
				: ((this.parts.foot = J.addBoxSpritesheet(0, 22, 16, 16, 6, t)),
					(this.parts.leftLeg = J.addBoxSpritesheet(50, 0, 3, 3, 3, t)),
					(this.parts.rightLeg = J.addBoxSpritesheet(50, 12, 3, 3, 3, t)),
					this.addFoot()),
				this.root.geometry.rotateY(
					e.getProp(`facing`).getHorizontalIndex() * (Math.PI / 2) + Math.PI,
				);
		}
		addHead() {
			let e = this.initGeometry(`head`);
			e.rotateX(Math.PI / 2), e.translate(0, -2 / 16, 0);
			let t = this.initGeometry(`leftLeg`),
				n = this.initGeometry(`rightLeg`);
			t.translate(6.5 / 16, -6.5 / 16, 6.5 / 16),
				n.translate(-6.5 / 16, -6.5 / 16, 6.5 / 16),
				(this.root = this.initMeshWithGeometries([e, t, n]));
		}
		addFoot() {
			let e = this.initGeometry(`foot`);
			e.rotateX(Math.PI / 2), e.translate(0, -2 / 16, 0);
			let t = this.initGeometry(`leftLeg`),
				n = this.initGeometry(`rightLeg`);
			t.translate(6.5 / 16, -6.5 / 16, -6.5 / 16),
				n.translate(-6.5 / 16, -6.5 / 16, -6.5 / 16),
				(this.root = this.initMeshWithGeometries([e, t, n]));
		}
	},
	nN = class extends J {
		isLargeChest = null;
		constructor(e, t = !1) {
			super(), this.addChest(e), t && this.add(this.root);
		}
		getName() {
			return `chest/normal`;
		}
		addChest(e) {
			this.parts.chestLid = J.swapBoxSides(
				J.addBoxSpritesheet(0, 0, 14, 5, 14, this.getName()),
			);
			let t = this.initGeometry(`chestLid`);
			t.rotateZ(Math.PI),
				t.translate(0, 3.5 / 16, 0),
				(this.parts.chestBottom = J.swapBoxSides(
					J.addBoxSpritesheet(0, 19, 14, 10, 14, this.getName()),
				));
			let n = this.initGeometry(`chestBottom`);
			n.rotateZ(Math.PI),
				n.translate(0, -3 / 16, 0),
				(this.parts.chestKnob = J.swapBoxSides(
					J.addBoxSpritesheet(0, 0, 2, 4, 1, this.getName()),
				));
			let r = this.initGeometry(`chestKnob`);
			r.translate(0, 1 / 16, 7.5 / 16);
			let i = this.initMeshWithGeometries([t, n, r]);
			i.geometry.rotateY(e.toAngleRadians() + Math.PI), (this.root = i);
		}
		render(e, t, n) {}
	},
	pOe = Dee.prototype,
	mOe = new Sr(1, 1, 1);
function hOe(e) {
	let t = e.onBeforeCompile !== pOe.onBeforeCompile,
		n;
	t && ((n = e.userData), (e.userData = {}));
	let r = e.clone();
	return (
		t &&
			n &&
			((e.userData = n),
			(r.onBeforeCompile = e.onBeforeCompile),
			(r.customProgramCacheKey = e.customProgramCacheKey),
			(r.userData = n)),
		r
	);
}
function gOe(e) {
	let t = e.material;
	if (Array.isArray(t) || !t || !t.isMaterial) return !1;
	let n = e.userData;
	if (n._litOwned === t) return !0;
	let r = t,
		i = hOe(r);
	return (
		(n._litBase = r.color instanceof Sr ? r.color.clone() : mOe.clone()),
		(n._litColor = new Sr()),
		(i.color = n._litColor),
		(n._litOwned = i),
		(e.material = i),
		!0
	);
}
function rN(e, t, n, r) {
	if (e.userData && e.userData.unlit) return;
	let i = e;
	if (i.isMesh && gOe(i)) {
		let e = i.userData,
			a = e._litColor;
		a.copy(e._litBase),
			e._litTint && a.multiply(e._litTint),
			(a.r *= t),
			(a.g *= n),
			(a.b *= r);
	}
	let a = e.children;
	for (let e = 0; e < a.length; e++) rN(a[e], t, n, r);
}
var iN = { r: 1, g: 1, b: 1 };
function aN(e, t, n, r, i, a = 0) {
	let o = t.getVoxelLightColor(n, r, i, iN);
	rN(e, Math.max(o.r, a), Math.max(o.g, a), Math.max(o.b, a));
}
function oN(e) {
	if (!e.visible) return;
	let t = e.entity;
	!t || !t.world || sN(e, t.world, t.pos.x, t.pos.y + t.height * 0.5, t.pos.z);
}
function sN(e, t, n, r, i) {
	let a = t.getVoxelLightColor(n, r, i, iN),
		o = Y.heldLightBrightnessAt(n, r, i),
		s = Math.max(a.r, o),
		c = Math.max(a.g, o),
		l = Math.max(a.b, o),
		u = s === 1 && c === 1 && l === 1,
		d = e.userData;
	(u &&
		d._litFullBright === !0 &&
		d._litTintStamp === d._litAppliedTintStamp) ||
		(rN(e, s, c, l),
		(d._litFullBright = u),
		(d._litAppliedTintStamp = d._litTintStamp));
}
function _Oe(e) {
	let t = e.userData;
	t._litTintStamp = (t._litTintStamp ?? 0) + 1;
}
var cN = `enchanting_table_book`,
	vOe = 0.35,
	yOe = (80 * Math.PI) / 180,
	bOe = class e extends J {
		book = new vn();
		coverRight;
		coverLeft;
		pagesRight;
		pagesLeft;
		flipPage1;
		flipPage2;
		coverMaterial;
		pageMaterial;
		flipMaterial;
		constructor() {
			super(),
				(this.skinName = cN),
				(this.coverMaterial = this.makeMaterial(4)),
				(this.pageMaterial = this.makeMaterial(0)),
				(this.flipMaterial = this.makeMaterial(-4)),
				(this.coverRight = this.addPart(
					`coverRight`,
					0,
					0,
					6,
					10,
					0,
					-3,
					0,
					this.coverMaterial,
				)),
				(this.coverLeft = this.addPart(
					`coverLeft`,
					16,
					0,
					6,
					10,
					0,
					3,
					0,
					this.coverMaterial,
				)),
				this.addPart(`bookSpine`, 12, 0, 2, 10, 0, 0, 0, this.coverMaterial),
				(this.pagesRight = this.addPart(
					`pagesRight`,
					0,
					10,
					5,
					8,
					1,
					2.5,
					-0.49,
					this.pageMaterial,
				)),
				(this.pagesLeft = this.addPart(
					`pagesLeft`,
					12,
					10,
					5,
					8,
					1,
					2.5,
					0.49,
					this.pageMaterial,
				)),
				(this.flipPage1 = this.addPart(
					`flipPage1`,
					24,
					10,
					5,
					8,
					0,
					2.5,
					0,
					this.flipMaterial,
				)),
				(this.flipPage2 = this.addPart(
					`flipPage2`,
					24,
					10,
					5,
					8,
					0,
					2.5,
					0,
					this.flipMaterial,
				)),
				this.add(this.book);
		}
		makeMaterial(e) {
			let t = Y.entityMaterials[cN],
				n = t ? t.clone() : new On({ alphaTest: 0.1 });
			return (
				(n.side = 0),
				(n.transparent = !1),
				(n.depthWrite = !0),
				e !== 0 &&
					((n.polygonOffset = !0),
					(n.polygonOffsetFactor = e),
					(n.polygonOffsetUnits = e)),
				(n.needsUpdate = !0),
				n
			);
		}
		getRatioAndMaterial(e) {
			let t = Y.entityUVSize[e];
			return { ratio: t ? t.width / 64 : 1, material: this.pageMaterial };
		}
		addPart(e, t, n, r, i, a, o, s, c) {
			this.parts[e] = J.addBox(t, n, r, i, a);
			let l = this.initMesh(e);
			(l.material = c), l.position.set(o / 16, 0, s / 16);
			let u = new vn();
			return u.add(l), this.book.add(u), u;
		}
		static page(e) {
			return (0, N.clamp)((e - Math.trunc(e)) * 1.6 - 0.3, 0, 1);
		}
		render(t, n, r) {
			let i = r.getTileEntity(t);
			if (!(i instanceof px)) return;
			aN(this, r, t.x, t.y, t.z);
			let a = i.tickCount + n;
			this.book.position.set(0, vOe + Math.sin(a * 0.1) * 0.01, 0);
			let o = i.bookRotation - i.bookRotationPrev;
			for (; o >= Math.PI; ) o -= Math.PI * 2;
			for (; o < -Math.PI; ) o += Math.PI * 2;
			let s = i.bookRotationPrev + o * n;
			this.book.rotation.set(0, -s, yOe);
			let c = i.pageFlipPrev + (i.pageFlip - i.pageFlipPrev) * n,
				l = e.page(c + 0.25),
				u = e.page(c + 0.75),
				d = i.bookSpreadPrev + (i.bookSpread - i.bookSpreadPrev) * n,
				f = (Math.sin(a * 0.02) * 0.1 + 1.25) * d,
				p = Math.sin(f) / 16;
			(this.coverRight.rotation.y = Math.PI + f),
				(this.coverLeft.rotation.y = -f),
				(this.pagesRight.rotation.y = f),
				(this.pagesLeft.rotation.y = -f),
				(this.flipPage1.rotation.y = f - f * 2 * l),
				(this.flipPage2.rotation.y = f - f * 2 * u),
				(this.pagesRight.position.x = p),
				(this.pagesLeft.position.x = p),
				(this.flipPage1.position.x = p),
				(this.flipPage2.position.x = p);
		}
	},
	lN = class extends nN {
		constructor(e, t = !1) {
			super(e, t);
		}
		getName() {
			return `chest/ender`;
		}
	},
	xOe = `chest`,
	SOe = `normal_double`,
	uN = `chest.normal_double`,
	dN = 128,
	fN = class extends nN {
		facing;
		material;
		constructor(e) {
			super(e, !1), (this.facing = e), this.build();
		}
		needsRendering() {
			return !0;
		}
		renderDistanceSq() {
			return 1 / 0;
		}
		addChest(e) {
			this.skinName = uN;
		}
		getRatioAndMaterial(e) {
			return {
				ratio: (this.material?.map?.image?.width ?? dN) / dN,
				material: this.material,
			};
		}
		async build() {
			let e = Y.skinManager;
			if (
				(e.hasSkin(uN) || (await e.uEwepANcJaFbQzUTg(xOe, SOe, dN)),
				!e.hasSkin(uN))
			)
				return;
			let t = e.getSkin(uN).atlasMat;
			if (!t?.map?.image) return;
			(this.material = t.clone()),
				(this.material.transparent = !1),
				(this.material.depthWrite = !0),
				(this.material.alphaTest = 0.1),
				(this.material.side = 0),
				(this.material.needsUpdate = !0),
				(this.parts.chestLid = J.swapBoxSides(J.addBox(0, 0, 30, 5, 14))),
				(this.parts.chestBottom = J.swapBoxSides(J.addBox(0, 19, 30, 10, 14))),
				(this.parts.chestKnob = J.swapBoxSides(J.addBox(0, 0, 2, 4, 1)));
			let n =
					(this.facing === F.SOUTH || this.facing === F.WEST ? 1 : -1) * 0.5,
				r = this.initGeometry(`chestLid`);
			r.rotateZ(Math.PI), r.translate(n, 3.5 / 16, 0);
			let i = this.initGeometry(`chestBottom`);
			i.rotateZ(Math.PI), i.translate(n, -3 / 16, 0);
			let a = this.initGeometry(`chestKnob`);
			a.translate(n, 1 / 16, 7.5 / 16);
			let o = this.initMeshWithGeometries([r, i, a]);
			o.geometry.rotateY(this.facing.toAngleRadians() + Math.PI),
				(this.root = o),
				this.add(o);
		}
		render(e, t, n) {
			aN(this, n, e.x, e.y, e.z);
		}
	},
	pN = class {
		constructor() {}
		static update(e, t) {}
	},
	mN = 6,
	COe = Math.PI * 2,
	wOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 == 0) return;
			let n = e.totalTime * 0.1;
			for (let r = 0; r < mN; r++) {
				let i = n + (r / mN) * COe;
				e.spawnParticle(
					L.WATER_SPLASH,
					t.pos.x + Math.cos(i) * 0.3,
					t.pos.y + 0.2,
					t.pos.z + Math.sin(i) * 0.3,
					Math.cos(i) * 0.18,
					0,
					Math.sin(i) * 0.18,
				);
			}
			for (let n = 0; n < 2; n++)
				e.spawnParticle(
					L.DRIP_WATER,
					t.pos.x + qt() * 0.5,
					t.pos.y + 1.4,
					t.pos.z + qt() * 0.5,
					0,
					0,
					0,
				);
		}
	},
	hN = 3,
	gN = 6;
function TOe(e) {
	let t = Math.sin(e * Math.PI * 2) * 0.5 + 0.5;
	if (t < 0.5) {
		let e = t * 2;
		return [60, Math.round(255 - 45 * e), Math.round(140 + 115 * e)];
	}
	let n = (t - 0.5) * 2;
	return [Math.round(60 + 90 * n), Math.round(210 - 120 * n), 255];
}
var EOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < hN; n++) {
					let r = (n / hN) * Math.PI * 2;
					for (let i = 0; i < gN; i++) {
						let a = Math.sin(e.totalTime * 0.12 + i * 0.5 + n * 2),
							o = Math.cos(r) * 1.1 + a * 0.3,
							s = Math.sin(r) * 1.1,
							[c, l, u] = TOe(i / gN + e.totalTime * 0.01 + n * 0.2);
						e.spawnParticle(
							L.COLOR,
							t.pos.x + o,
							t.pos.y + 2.2 + i * 0.3,
							t.pos.z + s,
							a * 0.02,
							0.03,
							0,
							c,
							l,
							u,
						);
					}
				}
		}
	},
	_N = 0.5,
	vN = 16,
	DOe = Math.PI * 2,
	OOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 == 0) return;
			let n = t.pos.y + 1.2,
				r = Math.cos(_N),
				i = Math.sin(_N);
			for (let a = 0; a < vN; a++) {
				let o = e.totalTime * 0.15 + (a / vN) * DOe + Math.random() * 0.4,
					s = 0.9 + Math.random() * 0.9,
					c = Math.cos(o) * s,
					l = Math.sin(o) * s,
					u = -0.11,
					d = 0.07,
					f = Math.cos(o) * u - Math.sin(o) * d,
					p = Math.sin(o) * u + Math.cos(o) * d,
					m = (s - 0.9) / 0.9;
				e.spawnParticle(
					L.COLOR,
					t.pos.x + c,
					n + l * i,
					t.pos.z + l * r,
					f,
					p * i,
					p * r,
					Math.round(60 + 150 * m),
					15,
					Math.round(90 + 110 * m),
				);
			}
			for (let r = 0; r < 3; r++)
				e.spawnParticle(
					L.COLOR,
					t.pos.x + qt() * 0.12,
					n + qt() * 0.12,
					t.pos.z + qt() * 0.12,
					0,
					0,
					0,
					15,
					3,
					25,
				);
		}
	};
function yN({
	world: e,
	player: t,
	parts: n = 16,
	radius: r = 1,
	direction: i = `cw`,
	yOffset: a = 1,
	pitch: o = 0,
	roll: s = 0,
	color: c = [0, 0, 0],
	particle: l = L.COLOR,
}) {
	let u = 2 * Math.PI,
		d = t.yaw;
	for (let f = 0; f < u; f += u / n) {
		let p = new wn(0, f, 0),
			m = new E(r, 0, 0).applyEuler(p).applyEuler(new wn(o, d, s));
		m.y += a;
		let h = new wn(0, f + (u / n) * (i === `cw` ? 1 : -1), 0),
			g = new E(r, 0, 0).applyEuler(h).applyEuler(new wn(o, d, s));
		g.y += a;
		let _ = g.sub(m).multiplyScalar(0.2);
		e.spawnParticle(
			l,
			t.pos.x + m.x,
			t.pos.y + m.y,
			t.pos.z + m.z,
			_.x,
			_.y,
			_.z,
			...c,
		);
	}
}
var kOe = class extends pN {
		static update(e, t) {
			e.totalTime % 3 == 0 &&
				(yN({
					world: e,
					player: t,
					parts: 9,
					radius: 1.5,
					yOffset: 1.1,
					roll: 0.5,
					particle: L.CRIT_MAGIC,
				}),
				yN({
					world: e,
					player: t,
					parts: 9,
					radius: 1.5,
					yOffset: 1.1,
					roll: -0.5,
					direction: `ccw`,
					particle: L.CRIT_MAGIC,
				}));
		}
	},
	AOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < 2 * Math.PI; n += Math.PI / 5)
					e.spawnParticle(
						L.ENCHANTMENT_TABLE,
						t.pos.x,
						t.pos.y + 2,
						t.pos.z,
						Math.cos(n) * (Math.random() * 2 + 0.5),
						-2 + Math.random() * 2,
						Math.sin(n) * (Math.random() * 2 + 0.5),
						1,
					);
		}
	},
	jOe = class extends pN {
		static update(e, t) {
			e.totalTime % 2 != 0 &&
				(yN({
					world: e,
					player: t,
					parts: 14,
					radius: 1.4,
					roll: Math.PI / 4,
					color: [120, 180, 255],
					particle: L.COLOR,
				}),
				yN({
					world: e,
					player: t,
					parts: 14,
					radius: 1.4,
					roll: -Math.PI / 4,
					direction: `ccw`,
					color: [255, 160, 90],
					particle: L.COLOR,
				}),
				yN({
					world: e,
					player: t,
					parts: 12,
					radius: 1,
					roll: Math.PI / 2.2,
					color: [200, 130, 255],
					particle: L.COLOR,
				}),
				e.spawnParticle(L.FLAME, t.pos.x, t.pos.y + 1, t.pos.z, 0, 0, 0, 1));
		}
	},
	bN = 16,
	xN = 0.55,
	MOe = class extends pN {
		static update(e, t) {
			for (let n = 0; n < bN; n++) {
				let r = (n / bN) * Math.PI * 2;
				e.spawnParticle(
					L.COLOR,
					t.pos.x + Math.cos(r) * xN,
					t.pos.y + 2.2,
					t.pos.z + Math.sin(r) * xN,
					0,
					0,
					0,
					255,
					224,
					80,
				);
			}
		}
	},
	SN = 12,
	NOe = 5,
	CN = 1,
	wN = Math.PI * 2,
	POe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 == 0) return;
			let n = e.totalTime * 0.3;
			for (let r = 0; r < NOe; r++)
				for (let i = 0; i < SN; i++) {
					let a = n + (i / SN) * wN + r * 0.3,
						o = Math.cos(a) * CN,
						s = Math.sin(a) * CN;
					e.spawnParticle(
						L.FLAME,
						t.pos.x + o,
						t.pos.y + r * 0.45,
						t.pos.z + s,
						-Math.sin(a) * 0.1,
						0.03,
						Math.cos(a) * 0.1,
						1,
					);
				}
			for (let n = 0; n < 4; n++) {
				let n = Math.random() * wN;
				e.spawnParticle(
					L.LAVA,
					t.pos.x + Math.cos(n) * CN,
					t.pos.y,
					t.pos.z + Math.sin(n) * CN,
					0,
					0,
					0,
				),
					e.spawnParticle(
						L.FLAME,
						t.pos.x + (Math.random() - 0.5) * 0.3,
						t.pos.y + Math.random() * 1.6,
						t.pos.z + (Math.random() - 0.5) * 0.3,
						0,
						0.06,
						0,
						1,
					);
			}
		}
	},
	TN = 18,
	EN = 2.4,
	FOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < TN; n++) {
					let r = n / TN,
						i = 0.55 * (1 - r) + 0.08,
						a = e.totalTime * 0.35 + r * Math.PI * 4,
						o = Math.cos(a) * i,
						s = Math.sin(a) * i;
					e.spawnParticle(
						L.FLAME,
						t.pos.x + o,
						t.pos.y + r * EN,
						t.pos.z + s,
						-Math.sin(a) * 0.08,
						0.04,
						Math.cos(a) * 0.08,
						1,
					),
						n % 5 == 0 &&
							e.spawnParticle(
								L.LAVA,
								t.pos.x + o,
								t.pos.y + r * EN,
								t.pos.z + s,
								0,
								0,
								0,
							);
				}
		}
	},
	IOe = class extends pN {
		static update(e, t) {
			e.totalTime % 2 != 0 &&
				(yN({
					world: e,
					player: t,
					parts: 16,
					radius: 1,
					direction: `ccw`,
					pitch: 0,
					roll: Math.PI / 4,
					particle: L.DRIP_LAVA,
				}),
				yN({
					world: e,
					player: t,
					parts: 16,
					radius: 1,
					direction: `ccw`,
					pitch: 0,
					roll: -Math.PI / 4,
					particle: L.DRIP_LAVA,
				}));
		}
	},
	LOe = class extends pN {
		static {
			this.RAIN_MULTIPLIER = 2;
		}
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < 2 * Math.PI; n += Math.PI / 5) {
					e.spawnParticle(
						L.CLOUD,
						t.pos.x + Math.cos(n) * Math.random(),
						t.pos.y + 2.5 + Math.random(),
						t.pos.z + Math.sin(n) * Math.random(),
						0,
						0,
						0,
						1,
					);
					for (let r = 0; r < this.RAIN_MULTIPLIER; r++)
						e.spawnParticle(
							L.WATER_DROP,
							t.pos.x + Math.cos(n) * Math.random(),
							t.pos.y + 2 + Math.random(),
							t.pos.z + Math.sin(n) * Math.random(),
							0,
							0,
							0,
							1,
						);
				}
		}
	},
	ROe = Math.PI * 2,
	zOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0) {
				yN({
					world: e,
					player: t,
					parts: 20,
					radius: 1.3,
					yOffset: 0.05,
					color: [150, 80, 255],
					particle: L.COLOR,
				});
				for (let n = 0; n < 2; n++) {
					let n = Math.random() * ROe,
						r = 1 + Math.random() * 0.6;
					e.spawnParticle(
						L.ENCHANTMENT_TABLE,
						t.pos.x,
						t.pos.y + 0.4,
						t.pos.z,
						Math.cos(n) * r,
						Math.random() * 1.2,
						Math.sin(n) * r,
					);
				}
			}
		}
	},
	DN = 3,
	ON = 0.5,
	BOe = Math.PI * 2,
	VOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < DN; n++) {
					let r = e.totalTime * 0.25 + (n / DN) * BOe;
					e.spawnParticle(
						L.COLOR,
						t.pos.x + Math.cos(r) * ON,
						t.pos.y + 0.2,
						t.pos.z + Math.sin(r) * ON,
						-Math.sin(r) * 0.05,
						0.16,
						Math.cos(r) * 0.05,
						150,
						240,
						255,
					);
				}
		}
	},
	kN = 3,
	HOe = 28,
	UOe = class extends pN {
		static update(e, t) {
			let n = t.pos.y + kN;
			if (e.totalTime % 2 != 0) {
				for (let r = 0; r < 5; r++) {
					let r = Math.random() * Math.PI * 2;
					e.spawnParticle(
						L.SMOKE_NORMAL,
						t.pos.x + qt() * 0.8,
						n,
						t.pos.z + qt() * 0.8,
						Math.cos(r) * 0.02,
						0,
						Math.sin(r) * 0.02,
						1,
					);
				}
				for (let r = 0; r < 3; r++)
					e.spawnParticle(
						L.WATER_DROP,
						t.pos.x + qt() * 0.9,
						n - 0.4,
						t.pos.z + qt() * 0.9,
						0,
						0,
						0,
					);
			}
			if (e.totalTime % HOe == 0) {
				let n = t.pos.x + qt() * 0.5,
					r = t.pos.z + qt() * 0.5;
				for (let i = 0; i < 16; i++)
					e.spawnParticle(
						L.COLOR,
						n + qt() * 0.1,
						t.pos.y + (kN / 16) * i,
						r + qt() * 0.1,
						0,
						0,
						0,
						200,
						225,
						255,
					);
			}
		}
	},
	WOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < 100; n++) {
					let r = ((n % 15) / 15) * Math.PI * 2,
						i = n / 100 + 0.25,
						a = Math.cos(r) * i,
						o = Math.sin(r) * i,
						s = (((n % 15) + 1) / 15) * Math.PI * 2,
						c = (n + 1) / 100 + 0.25,
						l = Math.cos(s) * c,
						u = Math.sin(s) * c,
						d = (l - a) * 0.2,
						f = (u - o) * 0.2;
					e.spawnParticle(
						L.SMOKE_NORMAL,
						t.pos.x + a,
						t.pos.y + n / 50,
						t.pos.z + o,
						d,
						0,
						f,
					);
				}
		}
	},
	GOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < 2; n++)
					e.spawnParticle(
						L.CLOUD,
						t.pos.x + qt() * 0.15,
						t.pos.y,
						t.pos.z + qt() * 0.15,
						0,
						0,
						0,
					);
		}
	},
	KOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < 3; n++) {
					let n = Math.random() * Math.PI * 2,
						r = 0.2 + Math.random() * 0.2;
					e.spawnParticle(
						L.ENCHANTMENT_TABLE,
						t.pos.x,
						t.pos.y + 0.4,
						t.pos.z,
						Math.cos(n) * r,
						0.1 + Math.random() * 0.2,
						Math.sin(n) * r,
					);
				}
		}
	},
	qOe = 3,
	AN = 0.1,
	JOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < qOe; n++)
					e.spawnParticle(
						L.FLAME,
						t.pos.x + qt() * AN,
						t.pos.y,
						t.pos.z + qt() * AN,
						0,
						0,
						0,
						1,
					);
		}
	},
	YOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0) {
				for (let n = 0; n < 2; n++)
					e.spawnParticle(
						L.CRIT_MAGIC,
						t.pos.x + qt() * 0.3,
						t.pos.y + 0.5 + Math.random() * 0.3,
						t.pos.z + qt() * 0.3,
						0,
						-0.25,
						0,
					);
				e.spawnParticle(
					L.CRIT,
					t.pos.x + qt() * 0.3,
					t.pos.y + 0.5 + Math.random() * 0.3,
					t.pos.z + qt() * 0.3,
					0,
					-0.25,
					0,
				);
			}
		}
	},
	XOe = class extends pN {
		static update(e, t) {
			e.totalTime % 2 != 0 &&
				e.spawnParticle(L.HEART, t.pos.x, t.pos.y, t.pos.z, 0, 0, 0, 1);
		}
	},
	ZOe = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < 2; n++)
					e.spawnParticle(
						L.LAVA,
						t.pos.x + qt() * 0.12,
						t.pos.y,
						t.pos.z + qt() * 0.12,
						0,
						0,
						0,
					);
		}
	},
	QOe = class extends pN {
		static update(e, t) {
			e.totalTime % 2 != 0 &&
				e.spawnParticle(
					L.NOTE,
					t.pos.x + qt() * 0.18,
					t.pos.y,
					t.pos.z + qt() * 0.18,
					Math.random(),
					0,
					0,
				);
		}
	};
function $Oe() {
	let e = Math.random();
	return e < 0.7
		? [
				40 + Math.random() * 80,
				150 + Math.random() * 100,
				40 + Math.random() * 60,
			]
		: e < 0.87
			? [255, 130 + Math.random() * 60, 180 + Math.random() * 50]
			: [250, 240, 140 + Math.random() * 80];
}
var eke = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < 3; n++) {
					let [n, r, i] = $Oe();
					e.spawnParticle(
						L.COLOR,
						t.pos.x + qt() * 0.3,
						t.pos.y + 0.4 + Math.random() * 0.5,
						t.pos.z + qt() * 0.3,
						qt() * 0.04,
						-0.04,
						qt() * 0.04,
						Math.round(n),
						Math.round(r),
						Math.round(i),
					);
				}
		}
	},
	jN = 40,
	MN = Math.PI * 2,
	tke = class extends pN {
		static update(e, t) {
			let n = (e.totalTime % jN) / jN,
				r = Math.round((Math.sin(MN * n) * 0.5 + 0.5) * 255),
				i = Math.round((Math.sin(MN * n + MN / 3) * 0.5 + 0.5) * 255),
				a = Math.round((Math.sin(MN * n + (2 * MN) / 3) * 0.5 + 0.5) * 255);
			for (let n = 0; n < 2; n++)
				e.spawnParticle(
					L.COLOR,
					t.pos.x + qt() * 0.12,
					t.pos.y,
					t.pos.z + qt() * 0.12,
					0,
					0.04,
					0,
					r,
					i,
					a,
				);
		}
	},
	nke = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < 10; n++)
					e.spawnParticle(
						L.WATER_DROP,
						t.pos.x + qt() * 0.25,
						t.pos.y,
						t.pos.z + qt() * 0.25,
						0,
						0,
						0,
						1,
					);
		}
	},
	rke = class extends pN {
		static update(e, t) {
			if (e.totalTime % 2 != 0)
				for (let n = 0; n < 2; n++)
					e.spawnParticle(
						L.SMOKE_NORMAL,
						t.pos.x + qt() * 0.12,
						t.pos.y,
						t.pos.z + qt() * 0.12,
						0,
						0.04,
						0,
					);
		}
	},
	NN = 0.5,
	ike = 0.5,
	ake = 0.5,
	oke = class extends pN {
		static update(e, t) {
			let n = e.totalTime * ike,
				r = t.pos.y + 0.05 + (Math.sin(e.totalTime * 0.3) * 0.5 + 0.5) * ake;
			for (let i of [0, Math.PI])
				e.spawnParticle(
					L.COLOR,
					t.pos.x + Math.cos(n + i) * NN,
					r,
					t.pos.z + Math.sin(n + i) * NN,
					0,
					0,
					0,
					90,
					220,
					255,
				);
		}
	},
	ske = [70, 18, 100],
	cke = [28, 6, 45],
	PN = 0.35,
	lke = 0.6,
	uke = class extends pN {
		static update(e, t) {
			let n = e.totalTime * lke;
			for (let r = 0; r < 3; r++) {
				let i = n + (r / 3) * Math.PI * 2,
					[a, o, s] = Math.random() < 0.5 ? ske : cke;
				e.spawnParticle(
					L.COLOR,
					t.pos.x + Math.cos(i) * PN,
					t.pos.y + 0.1,
					t.pos.z + Math.sin(i) * PN,
					0,
					0.02,
					0,
					a,
					o,
					s,
				);
			}
		}
	},
	FN = 4,
	IN = {
		none: { id: `none`, name: `None`, tier: -1 },
		rain: { id: `rain`, name: `Rain`, tier: FN, effect: LOe },
		tornado: { id: `tornado`, name: `Tornado`, tier: FN, effect: WOe },
		enchantment: {
			id: `enchantment`,
			name: `Enchantment`,
			tier: FN,
			effect: AOe,
		},
		planet: { id: `planet`, name: `Lava Attack`, tier: FN, effect: IOe },
		inferno: { id: `inferno`, name: `Inferno`, tier: FN, effect: POe },
		souls: { id: `souls`, name: `Souls`, tier: FN, effect: VOe },
		aqua: { id: `aqua`, name: `Aqua`, tier: FN, effect: wOe },
		galaxy: { id: `galaxy`, name: `Galaxy`, tier: FN, effect: jOe },
		crown: { id: `crown`, name: `Crown`, tier: FN, effect: MOe },
		constellation: {
			id: `constellation`,
			name: `Constellation`,
			tier: FN,
			effect: kOe,
		},
		phoenix: { id: `phoenix`, name: `Phoenix`, tier: FN, effect: FOe },
		aurora: { id: `aurora`, name: `Aurora`, tier: FN, effect: EOe },
		rune: { id: `rune`, name: `Rune Circle`, tier: FN, effect: zOe },
		storm: { id: `storm`, name: `Storm`, tier: FN, effect: UOe },
		blackhole: { id: `blackhole`, name: `Black Hole`, tier: FN, effect: OOe },
	},
	LN = {
		none: { id: `none`, name: `None`, tier: -1 },
		flame: { id: `flame`, name: `Flame`, tier: FN, effect: JOe },
		rain: { id: `rain`, name: `Rain`, tier: FN, effect: nke },
		heart: { id: `heart`, name: `Heart`, tier: FN, effect: XOe },
		melody: { id: `melody`, name: `Melody`, tier: FN, effect: QOe },
		smoke: { id: `smoke`, name: `Smoke`, tier: FN, effect: rke },
		cloud: { id: `cloud`, name: `Cloud`, tier: FN, effect: GOe },
		nature: { id: `nature`, name: `Nature`, tier: FN, effect: eke },
		frost: { id: `frost`, name: `Frost`, tier: FN, effect: YOe },
		enchanted: { id: `enchanted`, name: `Enchanted`, tier: FN, effect: KOe },
		lava: { id: `lava`, name: `Lava`, tier: FN, effect: ZOe },
		void: { id: `void`, name: `Void`, tier: FN, effect: uke },
		rainbow: { id: `rainbow`, name: `Rainbow`, tier: FN, effect: tke },
		spiral: { id: `spiral`, name: `Spiral`, tier: FN, effect: oke },
	};
function RN(e) {
	let t = e.pos.x - e.prevPos.x,
		n = e.pos.z - e.prevPos.z;
	return t * t + n * n;
}
var zN = 0.03 * 0.03;
function BN(e, t, n, r, i, a = 0, o = 0, s = 0) {
	e.spawnParticle(
		L.COLOR,
		t,
		n,
		r,
		a,
		o,
		s,
		Math.round(i[0]),
		Math.round(i[1]),
		Math.round(i[2]),
	);
}
var VN = {
	meadow_breeze: class extends pN {
		static update(e, t) {
			if (!(RN(t) < zN || e.totalTime % 2 == 0))
				for (let n = 0; n < 2; n++) {
					let n =
						Math.random() < 0.6
							? [150 + Math.random() * 60, 230, 120]
							: [250, 250, 235];
					BN(
						e,
						t.pos.x + qt() * 0.2,
						t.pos.y + 0.15,
						t.pos.z + qt() * 0.2,
						n,
						qt() * 0.02,
						0.05,
						qt() * 0.02,
					);
				}
		}
	},
	bubblegum: class extends pN {
		static update(e, t) {
			if (RN(t) < zN || e.totalTime % 2 == 0) return;
			let n = Math.random() < 0.5 ? [255, 120, 200] : [255, 175, 225];
			BN(
				e,
				t.pos.x + qt() * 0.25,
				t.pos.y + 0.3 + Math.random() * 0.4,
				t.pos.z + qt() * 0.25,
				n,
				0,
				0.03,
				0,
			),
				Math.random() < 0.3 &&
					e.spawnParticle(
						L.WATER_BUBBLE,
						t.pos.x,
						t.pos.y + 0.5,
						t.pos.z,
						0,
						0.05,
						0,
					);
		}
	},
	ember_sparks: class extends pN {
		static update(e, t) {
			if (
				!(RN(t) < zN) &&
				(e.spawnParticle(
					L.FLAME,
					t.pos.x + qt() * 0.15,
					t.pos.y + 0.1,
					t.pos.z + qt() * 0.15,
					0,
					0.02,
					0,
				),
				e.totalTime % 3 == 0)
			) {
				let n = [255, 110 + Math.random() * 90, 20];
				BN(
					e,
					t.pos.x + qt() * 0.2,
					t.pos.y + 0.2,
					t.pos.z + qt() * 0.2,
					n,
					qt() * 0.05,
					0.08,
					qt() * 0.05,
				);
			}
		}
	},
	soul_wisp: class extends pN {
		static update(e, t) {
			RN(t) < zN ||
				e.totalTime % 2 == 0 ||
				(e.spawnParticle(
					L.SOUL_FIRE_FLAME,
					t.pos.x + qt() * 0.2,
					t.pos.y + 0.3 + Math.random() * 0.6,
					t.pos.z + qt() * 0.2,
					0,
					0.01,
					0,
				),
				BN(
					e,
					t.pos.x + qt() * 0.3,
					t.pos.y + 0.8,
					t.pos.z + qt() * 0.3,
					[110, 230, 255],
					0,
					0.02,
					0,
				));
		}
	},
	starlight: class extends pN {
		static update(e, t) {
			if (RN(t) < zN) return;
			let n = Math.random() < 0.5 ? [255, 255, 255] : [190, 150, 255];
			BN(
				e,
				t.pos.x + qt() * 0.1,
				t.pos.y + 0.7 + qt() * 0.1,
				t.pos.z + qt() * 0.1,
				n,
			),
				e.totalTime % 2 == 0 &&
					e.spawnParticle(
						L.CRIT_MAGIC,
						t.pos.x + qt() * 0.3,
						t.pos.y + 0.5 + Math.random() * 0.6,
						t.pos.z + qt() * 0.3,
						0,
						0,
						0,
					);
		}
	},
	golden_comet: class extends pN {
		static update(e, t) {
			if (!(RN(t) < zN)) {
				for (let n = 0; n < 3; n++) {
					let n = [255, 190 + Math.random() * 60, 30 + Math.random() * 60];
					BN(
						e,
						t.pos.x + qt() * 0.12,
						t.pos.y + 0.4 + Math.random() * 0.8,
						t.pos.z + qt() * 0.12,
						n,
					);
				}
				e.totalTime % 2 == 0 &&
					e.spawnParticle(
						L.FIREWORKS_SPARK,
						t.pos.x,
						t.pos.y + 0.6,
						t.pos.z,
						qt() * 0.04,
						0.02,
						qt() * 0.04,
					);
			}
		}
	},
};
function dke(e) {
	return e && Object.prototype.hasOwnProperty.call(VN, e) ? VN[e] : void 0;
}
var HN = class {
		constructor(e, t) {
			(this.world = e), (this.player = t), (this.activeEffects = []);
		}
		addEffect(e) {
			this.activeEffects.push(e);
		}
		removeEffect(e) {
			this.activeEffects = this.activeEffects.filter((t) => t !== e);
		}
		getActiveEffects() {
			return this.activeEffects;
		}
		update(e = !0, t = !0) {
			if (this.player.isSpectator() || this.player.sneak) return;
			if (!t) {
				this.updateThrustExhaust();
				return;
			}
			e &&
				IN[this.player.profile.effects.aura]?.effect?.update(
					this.world,
					this.player,
				);
			let n = dke(this.player.getModeTrail());
			n
				? n.update(this.world, this.player)
				: LN[this.player.profile.effects.trail]?.effect?.update(
						this.world,
						this.player,
					),
				this.updateThrustExhaust();
		}
		updateThrustExhaust() {
			if (!this.player.YrIychC(1)) return;
			let e = this.player,
				t = Math.sin(e.yaw),
				n = Math.cos(e.yaw);
			for (let r of [-1, 1]) {
				let i = e.pos.x + t * 0.28 + n * r * 0.18,
					a = e.pos.y + 0.8,
					o = e.pos.z + n * 0.28 - t * r * 0.18;
				this.world.spawnParticle(L.FLAME, i, a, o, t * 0.05, -0.25, n * 0.05),
					Math.random() < 0.3 &&
						this.world.spawnParticle(
							L.SMOKE_NORMAL,
							i,
							a - 0.1,
							o,
							t * 0.03,
							-0.15,
							n * 0.03,
						);
			}
		}
	},
	fke = [1, 0.85, 0.6],
	pke = {
		torch: {
			color: [1, 0.72, 0.36],
			radius: 8,
			flickerAmplitude: 0.14,
			flickerSpeed: 7,
		},
		wall_torch: {
			color: [1, 0.72, 0.36],
			radius: 8,
			flickerAmplitude: 0.14,
			flickerSpeed: 7,
		},
		fire: {
			color: [1, 0.55, 0.18],
			radius: 8,
			flickerAmplitude: 0.28,
			flickerSpeed: 9,
		},
		soul_fire: {
			color: [0.42, 0.85, 1],
			radius: 7,
			flickerAmplitude: 0.26,
			flickerSpeed: 8,
		},
		lantern: {
			color: [1, 0.78, 0.45],
			radius: 9,
			flickerAmplitude: 0.06,
			flickerSpeed: 5,
		},
		soul_torch: {
			color: [0.42, 0.85, 1],
			radius: 7,
			flickerAmplitude: 0.12,
			flickerSpeed: 6,
		},
		soul_wall_torch: {
			color: [0.42, 0.85, 1],
			radius: 7,
			flickerAmplitude: 0.12,
			flickerSpeed: 6,
		},
		soul_lantern: {
			color: [0.42, 0.85, 1],
			radius: 8,
			flickerAmplitude: 0.05,
			flickerSpeed: 5,
		},
		jack_o_lantern: {
			color: [1, 0.68, 0.28],
			radius: 9,
			flickerAmplitude: 0.08,
			flickerSpeed: 4,
		},
		lit_pumpkin: {
			color: [1, 0.68, 0.28],
			radius: 9,
			flickerAmplitude: 0.08,
			flickerSpeed: 4,
		},
		lava: {
			color: [1, 0.42, 0.12],
			radius: 8,
			bloomStrength: 0.3,
			flickerAmplitude: 0.1,
			flickerSpeed: 1.6,
		},
		flowing_lava: {
			color: [1, 0.42, 0.12],
			radius: 8,
			bloomStrength: 0.3,
			flickerAmplitude: 0.1,
			flickerSpeed: 1.6,
		},
		magma: {
			color: [1, 0.34, 0.1],
			radius: 4,
			flickerAmplitude: 0.08,
			flickerSpeed: 1.4,
		},
		magma_block: {
			color: [1, 0.34, 0.1],
			radius: 4,
			flickerAmplitude: 0.08,
			flickerSpeed: 1.4,
		},
		shroomlight: { color: [1, 0.52, 0.22], radius: 8 },
		glowstone: { color: [1, 0.85, 0.55], radius: 10 },
		sea_lantern: { color: [0.8, 0.92, 1], radius: 10 },
		end_rod: { color: [1, 0.96, 0.9], radius: 8 },
		beacon: { color: [0.8, 1, 1], radius: 12 },
		conduit: { color: [0.4, 0.9, 1], radius: 12 },
		glowing_redstone_ore: { color: [1, 0.24, 0.16], radius: 6 },
		lit_redstone_ore: { color: [1, 0.24, 0.16], radius: 6 },
		glow_lichen: { color: [0.5, 1, 0.62], radius: 6 },
		brewing_stand: { color: [0.9, 0.8, 0.55], radius: 3 },
		brown_mushroom: { color: [0.85, 0.72, 0.5], radius: 3 },
		ender_chest: { color: [0.32, 0.9, 0.78], radius: 7 },
		crying_obsidian: { color: [0.55, 0.2, 0.92], radius: 7 },
		hell_portal: {
			color: [0.62, 0.26, 0.95],
			radius: 9,
			flickerAmplitude: 0.12,
			flickerSpeed: 1.5,
		},
		aether_portal: {
			color: [0.45, 0.78, 1],
			radius: 9,
			flickerAmplitude: 0.12,
			flickerSpeed: 1.5,
		},
		end_portal: {
			color: [0.55, 0.3, 1],
			radius: 10,
			flickerAmplitude: 0.1,
			flickerSpeed: 1.2,
		},
		end_gateway: {
			color: [0.55, 0.3, 1],
			radius: 10,
			flickerAmplitude: 0.1,
			flickerSpeed: 1.2,
		},
		redstone_torch: {
			color: [1, 0.22, 0.16],
			radius: 4,
			strength: 7 / 15,
			stateAware: !0,
			flickerAmplitude: 0.06,
			flickerSpeed: 3,
		},
		redstone_wall_torch: {
			color: [1, 0.22, 0.16],
			radius: 4,
			strength: 7 / 15,
			stateAware: !0,
			flickerAmplitude: 0.06,
			flickerSpeed: 3,
		},
		redstone_lamp: {
			color: [1, 0.8, 0.5],
			radius: 8,
			strength: 1,
			stateAware: !0,
		},
		redstone_block: {
			color: [1, 0.22, 0.12],
			radius: 4,
			strength: 0.6,
			stateAware: !0,
		},
		redstone_wire: {
			color: [1, 0.12, 0.1],
			radius: 3,
			strength: 0.5,
			stateAware: !0,
		},
	},
	UN = new Map();
function WN(e) {
	if (!e) return null;
	let t = UN.get(e);
	if (t !== void 0) return t;
	let n = GN[e] ?? 0,
		r = pke[e];
	if (n === 0 && !r) return UN.set(e, null), null;
	let i = r?.strength ?? n / 15,
		a = {
			color: r?.color ?? fke,
			strength: i,
			radius: r?.radius ?? Math.max(4, n),
			emitsGI: r?.emitsGI ?? !0,
			emitsBloom: r?.emitsBloom ?? !0,
			bloomStrength: r?.bloomStrength ?? i,
			flickerAmplitude: r?.flickerAmplitude ?? 0,
			flickerSpeed: r?.flickerSpeed ?? 0,
			stateAware: r?.stateAware ?? !1,
		};
	return UN.set(e, a), a;
}
var GN = {
	glowstone: 15,
	sea_lantern: 15,
	lava: 15,
	flowing_lava: 15,
	jack_o_lantern: 15,
	lit_pumpkin: 15,
	fire: 15,
	beacon: 15,
	end_portal: 15,
	shroomlight: 15,
	conduit: 15,
	lantern: 15,
	torch: 14,
	wall_torch: 14,
	end_rod: 14,
	glowing_redstone_ore: 9,
	lit_redstone_ore: 9,
	glow_lichen: 7,
	redstone_torch: 7,
	redstone_wall_torch: 7,
	soul_torch: 10,
	soul_wall_torch: 10,
	soul_lantern: 10,
	soul_fire: 10,
	crying_obsidian: 10,
	ender_chest: 7,
	hell_portal: 11,
	aether_portal: 11,
	lumen_ore: 5,
	campfire: 15,
	soul_campfire: 10,
	redstone_lamp: 15,
	magma: 3,
	magma_block: 3,
	brewing_stand: 1,
	brown_mushroom: 1,
};
function KN(e) {
	return e ? (GN[e.name] ?? e.emitLight ?? 0) : 0;
}
function mke(e) {
	return e.getProp(`lit`) === !1 ? 0 : KN(e.block);
}
function qN(e) {
	return GN[e] ?? 0;
}
function JN(e) {
	if (!e) return 0;
	let t = KN(e.getBlockForm());
	return t === 0 ? qN(e.name) : t;
}
function hke(e) {
	let t = e?.block;
	if (!t) return 0;
	switch (t.name) {
		case `redstone_wire`: {
			let t = e.getProp(`power`) ?? 0;
			return t > 0 ? 0.25 + (t / 15) * 0.75 : 0;
		}
		case `redstone_block`:
			return 0.6;
		case `redstone_lamp`:
			return +!!e.getProp(`lit`);
		case `redstone_torch`:
		case `redstone_wall_torch`:
		case `campfire`:
		case `soul_campfire`:
			return e.getProp(`lit`) === !1 ? 0 : (GN[t.name] ?? 0) / 15;
	}
	let n = WN(t.name);
	return n && n.emitsBloom ? n.bloomStrength : 0;
}
var YN = new WeakMap();
function XN(e) {
	return (e.userData._ownGeometry ??= e.geometry);
}
function ZN(e, t) {
	if (e.geometry === t) return;
	e.geometry = t;
	let n = e;
	n.isSkinnedMesh && ((n.boundingSphere = null), (n.boundingBox = null));
}
function gke(e, t) {
	let n = new Map();
	for (let r of t) {
		let t = e[r];
		if (!t || !t.userData._equipped) continue;
		let i = t.userData._armorMaterial ?? t.material;
		if (!i || Array.isArray(i) || i.transparent) continue;
		let a = n.get(i);
		a ? a.push(r) : n.set(i, [r]);
	}
	return [...n.values()].filter((e) => e.length > 1);
}
function QN() {
	try {
		return globalThis.localStorage?.getItem(`playerDrawMerging`) === `off`;
	} catch {
		return !1;
	}
}
function $N(e, t = [`helmet`, `chestplate`, `leggings`, `boots`]) {
	if (!e) return;
	let n = YN.get(e),
		r = new Map(),
		i = new Set();
	for (let a of QN() ? [] : gke(e, t)) {
		let t = a.join(`+`);
		n || YN.set(e, (n = new Map()));
		let o = n.get(t);
		if (
			(o === void 0 &&
				((o = qn(a.map((t) => XN(e[t]))) ?? null),
				o?.computeBoundingSphere(),
				o?.boundingSphere && (o.boundingSphere.radius *= 1.6),
				n.set(t, o)),
			o)
		) {
			r.set(a[0], o);
			for (let e = 1; e < a.length; e++) i.add(a[e]);
		}
	}
	for (let t in e) {
		let n = e[t];
		ZN(n, r.get(t) ?? XN(n)), n.layers.set(i.has(t) ? 31 : 0);
	}
}
function eP(e) {
	if (!e) return;
	for (let t in e) {
		let n = e[t];
		ZN(n, XN(n)), n.layers.set(0);
	}
	let t = YN.get(e);
	if (t) {
		for (let e of t.values()) e?.dispose();
		YN.delete(e);
	}
}
var tP = 0.75,
	_ke = 0.05,
	vke = 12,
	nP = new Tn();
function rP(e, t) {
	if (e.isEmpty()) return `straddle`;
	let n = 0,
		r = 1 / 0,
		i = 1 / 0,
		a = -1 / 0,
		o = -1 / 0;
	for (let s = 0; s < 8; s++) {
		if (
			(nP.set(
				s & 1 ? e.max.x + tP : e.min.x - tP,
				s & 2 ? e.max.y + tP : e.min.y - tP,
				s & 4 ? e.max.z + tP : e.min.z - tP,
				1,
			),
			nP.applyMatrix4(t),
			!(nP.w > _ke))
		) {
			n++;
			continue;
		}
		let c = nP.x / nP.w,
			l = nP.y / nP.w;
		c < r && (r = c), c > a && (a = c), l < i && (i = l), l > o && (o = l);
	}
	return n === 8 ? `behind` : n > 0 ? `straddle` : [r, i, a, o];
}
function iP(e, t, n, r) {
	let i = Math.max(0, Math.floor((e[0] * 0.5 + 0.5) * t - r)),
		a = Math.max(0, Math.floor((e[1] * 0.5 + 0.5) * n - r)),
		o = Math.min(t, Math.ceil((e[2] * 0.5 + 0.5) * t + r)),
		s = Math.min(n, Math.ceil((e[3] * 0.5 + 0.5) * n + r));
	return o <= i || s <= a
		? { x: 0, y: 0, width: 0, height: 0 }
		: { x: i, y: a, width: o - i, height: s - a };
}
var aP = (e, t, n) => e.x === 0 && e.y === 0 && e.width === t && e.height === n;
function yke(e, t, n, r, i) {
	let a = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
	for (let n of e) {
		let e = rP(n, t);
		if (e !== `behind`) {
			if (e === `straddle`) return null;
			e[0] < a[0] && (a[0] = e[0]),
				e[1] < a[1] && (a[1] = e[1]),
				e[2] > a[2] && (a[2] = e[2]),
				e[3] > a[3] && (a[3] = e[3]);
		}
	}
	if (!Number.isFinite(a[0])) return { x: 0, y: 0, width: 0, height: 0 };
	let o = iP(a, n, r, i);
	return aP(o, n, r) ? null : o;
}
var bke = (e, t) =>
	e.x < t.x + t.width &&
	t.x < e.x + e.width &&
	e.y < t.y + t.height &&
	t.y < e.y + e.height;
function xke(e, t, n, r, i) {
	let a = [];
	for (let o of e) {
		let e = rP(o, t);
		if (e === `behind`) continue;
		if (e === `straddle`) return null;
		let s = iP(e, n, r, i);
		s.width > 0 && s.height > 0 && a.push(s);
	}
	for (let e = 0; e < a.length; e++)
		for (let t = e + 1; t < a.length; t++) {
			if (!bke(a[e], a[t])) continue;
			let n = a[e],
				r = a[t],
				i = Math.min(n.x, r.x),
				o = Math.min(n.y, r.y);
			(a[e] = {
				x: i,
				y: o,
				width: Math.max(n.x + n.width, r.x + r.width) - i,
				height: Math.max(n.y + n.height, r.y + r.height) - o,
			}),
				a.splice(t, 1),
				(e = -1);
			break;
		}
	if (a.length > vke) {
		let a = yke(e, t, n, r, i);
		return a ? [a] : null;
	}
	return a.length === 1 && aP(a[0], n, r) ? null : a;
}
var oP = 2.5,
	Ske = 2,
	Cke = 8,
	sP = 10;
function wke(e) {
	return Math.min(oP + Math.max(0, e) * Ske, Cke);
}
var Tke = class {
		entries = [];
		byThickness = new Map();
		byColor = new Map();
		maskTarget;
		dilateTarget;
		maskMaterial;
		dilateMaterial;
		compositeMaterial;
		dilateQuad;
		compositeQuad;
		_prevClearColor = new Sr();
		_size = new br();
		_cssSize = new br();
		_viewProjection = new Vn();
		_prevScissor = new Tn();
		_boxes = [];
		constructor() {
			let e = {
				minFilter: Fn,
				magFilter: Fn,
				depthBuffer: !1,
				stencilBuffer: !1,
			};
			(this.maskTarget = new Nn(1, 1, e)),
				(this.dilateTarget = new Nn(1, 1, e)),
				(this.maskMaterial = new kn({
					color: 16777215,
					side: 2,
					fog: !1,
					depthTest: !1,
					depthWrite: !1,
				}));
			let t = `
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
				n = `
      uniform float radius;
      uniform ivec2 maxCoord;
      vec4 dilate(sampler2D src, ivec2 p, ivec2 axis) {
        int reach = int(ceil(radius));
        float edgeW = radius - floor(radius);
        float maxA = 0.0;
        vec3 col = vec3(1.0);
        for (int d = -reach; d <= reach; d++) {
          int ad = d < 0 ? -d : d;
          float w = float(ad) <= radius ? 1.0 : edgeW;
          vec4 smp = texelFetch(src, clamp(p + axis * d, ivec2(0), maxCoord), 0);
          float a = smp.a * w;
          if (a > maxA) {
            maxA = a;
            col = smp.rgb;
          }
        }
        return vec4(col, maxA);
      }
    `;
			(this.dilateMaterial = new Xn({
				uniforms: {
					tMask: { value: null },
					radius: { value: oP },
					maxCoord: { value: new br() },
				},
				vertexShader: t,
				fragmentShader: `
        uniform sampler2D tMask;
        ${n}
        void main() {
          gl_FragColor = dilate(tMask, ivec2(gl_FragCoord.xy), ivec2(1, 0));
        }
      `,
				depthTest: !1,
				depthWrite: !1,
			})),
				(this.compositeMaterial = new Xn({
					uniforms: {
						tMask: { value: null },
						tDilate: { value: null },
						radius: { value: oP },
						maxCoord: { value: new br() },
					},
					vertexShader: t,
					fragmentShader: `
        uniform sampler2D tMask;
        uniform sampler2D tDilate;
        ${n}
        void main() {
          ivec2 p = ivec2(gl_FragCoord.xy);
          // Inside a silhouette there is no border to draw.
          if (texelFetch(tMask, clamp(p, ivec2(0), maxCoord), 0).a >= 0.5) discard;
          vec4 border = dilate(tDilate, p, ivec2(0, 1));
          if (border.a <= 0.001) discard;
          gl_FragColor = border;
        }
      `,
					transparent: !0,
					depthTest: !1,
					depthWrite: !1,
				})),
				(this.dilateQuad = new cr(this.dilateMaterial)),
				(this.compositeQuad = new cr(this.compositeMaterial));
		}
		EEJpshetzD() {
			this.entries.length = 0;
		}
		add(e, t, n) {
			this.entries.push({ mesh: e, color: t, thickness: wke(n) });
		}
		get hasGlowing() {
			return this.entries.length > 0;
		}
		get warmupMaterials() {
			return [this.dilateMaterial, this.compositeMaterial];
		}
		render(e, t, n, r) {
			if (this.entries.length === 0) {
				this.maskTarget.width !== 1 &&
					(this.maskTarget.setSize(1, 1), this.dilateTarget.setSize(1, 1));
				return;
			}
			e.getDrawingBufferSize(this._size);
			let i = Math.max(1, this._size.x),
				a = Math.max(1, this._size.y);
			(this.maskTarget.width !== i || this.maskTarget.height !== a) &&
				(this.maskTarget.setSize(i, a), this.dilateTarget.setSize(i, a)),
				this.byThickness.clear();
			for (let e of this.entries) {
				let t = this.byThickness.get(e.thickness);
				t ? t.push(e) : this.byThickness.set(e.thickness, [e]);
			}
			let o = e.getRenderTarget(),
				s = t.overrideMaterial,
				c = t.background,
				l = e.shadowMap.autoUpdate,
				u = n.layers.mask,
				d = r.visible;
			e.getClearColor(this._prevClearColor);
			let f = e.getClearAlpha();
			e.getScissor(this._prevScissor);
			let p = e.getScissorTest();
			e.getSize(this._cssSize);
			let m = e.getPixelRatio() || 1;
			this._viewProjection.multiplyMatrices(
				n.projectionMatrix,
				n.matrixWorldInverse,
			),
				n.layers.set(sP),
				(t.overrideMaterial = this.maskMaterial),
				(t.background = null),
				(r.visible = !1),
				(e.shadowMap.autoUpdate = !1),
				(this.dilateMaterial.uniforms.tMask.value = this.maskTarget.texture),
				this.dilateMaterial.uniforms.maxCoord.value.set(i - 1, a - 1),
				(this.compositeMaterial.uniforms.tMask.value = this.maskTarget.texture),
				(this.compositeMaterial.uniforms.tDilate.value =
					this.dilateTarget.texture),
				this.compositeMaterial.uniforms.maxCoord.value.set(i - 1, a - 1);
			let h = this._cssSize.x,
				g = this._cssSize.y,
				_ = (t, n) => {
					let r = Math.max(0, t.x - n),
						i = Math.max(0, t.y - n);
					e.setScissor(
						r,
						i,
						Math.min(h, t.x + t.width + n) - r,
						Math.min(g, t.y + t.height + n) - i,
					);
				};
			for (let [r, i] of this.byThickness) {
				for (; this._boxes.length < i.length; ) this._boxes.push(new rr());
				for (let e = 0; e < i.length; e++)
					this._boxes[e].setFromObject(i[e].mesh);
				this._boxes.length = i.length;
				let a = xke(this._boxes, this._viewProjection, h, g, r / m + 4);
				if (a && a.length === 0) continue;
				let o = Math.ceil(r / m) + 1;
				(this.dilateMaterial.uniforms.radius.value = r),
					(this.compositeMaterial.uniforms.radius.value = r),
					this.byColor.clear();
				for (let e of i) {
					let t = this.byColor.get(e.color);
					t ? t.push(e.mesh) : this.byColor.set(e.color, [e.mesh]);
				}
				if ((e.setRenderTarget(this.maskTarget), e.setClearColor(0, 0), a)) {
					e.setScissorTest(!0);
					for (let t of a) _(t, 2 * o), e.clear(!0, !1, !1);
				} else e.setScissorTest(!1), e.clear(!0, !1, !1);
				e.setScissorTest(!1);
				for (let [r, i] of this.byColor) {
					this.maskMaterial.color.setHex(r);
					for (let e of i) uP(e);
					e.render(t, n);
					for (let e of i) dP(e);
				}
				if ((e.setRenderTarget(this.dilateTarget), a)) {
					e.setScissorTest(!0);
					for (let t of a) _(t, o), this.dilateQuad.render(e);
				} else this.dilateQuad.render(e);
				if ((e.setRenderTarget(null), a))
					for (let t of a) _(t, 0), this.compositeQuad.render(e);
				else this.compositeQuad.render(e);
			}
			(t.overrideMaterial = s),
				(t.background = c),
				(r.visible = d),
				(e.shadowMap.autoUpdate = l),
				(n.layers.mask = u),
				e.setClearColor(this._prevClearColor, f),
				e.setRenderTarget(o),
				e.setScissor(this._prevScissor),
				e.setScissorTest(p);
		}
		dispose() {
			this.maskTarget.dispose(),
				this.dilateTarget.dispose(),
				this.maskMaterial.dispose(),
				this.dilateMaterial.dispose(),
				this.compositeMaterial.dispose(),
				this.dilateQuad.dispose(),
				this.compositeQuad.dispose();
		}
	},
	cP = `noGlowOutline`;
function lP(e) {
	e.userData[cP] = !0;
}
var Eke = (1 << 31) >>> 0;
function uP(e) {
	if (e.userData[cP]) return;
	e.layers.mask >>> 0 !== Eke && e.layers.enable(sP);
	let t = e.children;
	for (let e = 0; e < t.length; e++) uP(t[e]);
}
function dP(e) {
	if (e.userData[cP]) return;
	e.layers.disable(sP);
	let t = e.children;
	for (let e = 0; e < t.length; e++) dP(t[e]);
}
var fP = new Tke(),
	pP = new (class {
		width = window.innerWidth;
		height = window.innerHeight;
		rectLeft = 0;
		rectTop = 0;
		rectWidth = window.innerWidth;
		rectHeight = window.innerHeight;
		safeLeft = 0;
		safeRight = 0;
		safeTop = 0;
		safeBottom = 0;
		canvas = null;
		canvasObserver = null;
		insetProbe = null;
		constructor() {
			let e = () => {
				(this.width = window.innerWidth),
					(this.height = window.innerHeight),
					this.refreshCanvasRect(),
					this.refreshSafeArea();
			};
			window.addEventListener(`resize`, e, !1),
				window.addEventListener(`orientationchange`, e, !1),
				window.addEventListener(`scroll`, () => this.refreshCanvasRect(), {
					passive: !0,
				}),
				this.refreshSafeArea(),
				window.addEventListener(`load`, () => this.refreshSafeArea(), {
					once: !0,
				});
		}
		refreshSafeArea() {
			if (!this.insetProbe?.isConnected) {
				if (!document.body) return;
				let e = document.createElement(`div`);
				(e.style.cssText = `position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px);padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);`),
					document.body.appendChild(e),
					(this.insetProbe = e);
			}
			let e = getComputedStyle(this.insetProbe);
			(this.safeLeft = parseFloat(e.paddingLeft) || 0),
				(this.safeRight = parseFloat(e.paddingRight) || 0),
				(this.safeTop = parseFloat(e.paddingTop) || 0),
				(this.safeBottom = parseFloat(e.paddingBottom) || 0);
		}
		refreshCanvasRect() {
			(!this.canvas || !this.canvas.isConnected) &&
				((this.canvas = document.querySelector(`#canvas-holder canvas`)),
				this.canvasObserver?.disconnect(),
				(this.canvasObserver = null),
				this.canvas &&
					typeof ResizeObserver < `u` &&
					((this.canvasObserver = new ResizeObserver(() =>
						this.refreshCanvasRect(),
					)),
					this.canvasObserver.observe(this.canvas)));
			let e = this.canvas;
			if (!e) {
				(this.rectLeft = 0),
					(this.rectTop = 0),
					(this.rectWidth = this.width),
					(this.rectHeight = this.height);
				return;
			}
			let t = e.getBoundingClientRect();
			(this.rectLeft = t.left),
				(this.rectTop = t.top),
				(this.rectWidth = t.width || this.width),
				(this.rectHeight = t.height || this.height);
		}
		get aspect() {
			return this.width / this.height;
		}
	})(),
	Dke = (0, Ei.default)({ tablet: !0, featureDetect: !0 }),
	Oke = 1.5;
function kke(e, t, n) {
	let r = e > 0 ? e : 1;
	return (
		n.chromeos ? (r = Math.min(r, 1)) : n.mobile && (r = Math.min(r, Oke)),
		(t / 100) * r
	);
}
function mP() {
	return kke(window.devicePixelRatio || 1, T.resolution.value, {
		mobile: Dke,
		chromeos: Ee,
	});
}
var hP = 1,
	gP = [];
function _P(e) {
	let t = e > 0 && e <= 1 ? e : 1;
	if (t !== hP) {
		hP = t;
		for (let e of gP) e();
	}
}
function vP(e) {
	gP.push(e);
}
function yP() {
	return mP() * hP;
}
var Ake = class {
		constructor() {
			(this.t = Date.now()), (this.from = new E()), (this.to = new E());
		}
		set(e) {
			(this.t = Date.now()),
				(this.from = this.to),
				e instanceof E
					? (this.to = e.clone())
					: (this.to = new E(e.x, e.y, e.z));
		}
		get(e) {
			let t = (Date.now() - this.t) / 50;
			return t > 1
				? this.to
				: t < 0
					? this.from
					: ((e ||= new E()), e.lerpVectors(this.from, this.to, t));
		}
	},
	bP = (function (e) {
		return (
			(e[(e.NONE = 0)] = `NONE`),
			(e[(e.WAVE = 1)] = `WAVE`),
			(e[(e.T_POSE = 2)] = `T_POSE`),
			(e[(e.DANCE = 3)] = `DANCE`),
			(e[(e.POINT = 4)] = `POINT`),
			(e[(e.CLAP = 5)] = `CLAP`),
			(e[(e.SALUTE = 6)] = `SALUTE`),
			(e[(e.GRIDDY = 7)] = `GRIDDY`),
			(e[(e.FLOSS = 8)] = `FLOSS`),
			(e[(e.DAB = 9)] = `DAB`),
			(e[(e.TAKE_THE_L = 10)] = `TAKE_THE_L`),
			(e[(e.SIX_SEVEN = 11)] = `SIX_SEVEN`),
			(e[(e.BACKFLIP = 12)] = `BACKFLIP`),
			(e[(e.SIT = 13)] = `SIT`),
			(e[(e.MOON_WALK = 14)] = `MOON_WALK`),
			e
		);
	})({}),
	xP = [
		{ id: 1, key: `wave`, label: `Wave`, durationMs: 3e3, tier: 0 },
		{ id: 7, key: `griddy`, label: `Griddy`, durationMs: 0, tier: 4 },
		{ id: 9, key: `dab`, label: `Dab`, durationMs: 2e3, tier: 0 },
		{ id: 3, key: `dance`, label: `Dance`, durationMs: 0, tier: 0 },
		{ id: 8, key: `floss`, label: `Floss`, durationMs: 0, tier: 2 },
		{ id: 4, key: `point`, label: `Point`, durationMs: 2e3, tier: 0 },
		{ id: 11, key: `67`, label: `67`, durationMs: 0, tier: 2 },
		{ id: 5, key: `clap`, label: `Clap`, durationMs: 0, tier: 1 },
		{ id: 13, key: `sit`, label: `Sit`, durationMs: 0, tier: 1 },
		{ id: 12, key: `backflip`, label: `Backflip`, durationMs: 1600, tier: 3 },
		{ id: 2, key: `tpose`, label: `T-Pose`, durationMs: 0, tier: 1 },
		{ id: 10, key: `l`, label: `Take the L`, durationMs: 0, tier: 2 },
		{ id: 6, key: `salute`, label: `Salute`, durationMs: 2500, tier: 1 },
		{ id: 14, key: `moonwalk`, label: `Moonwalk`, durationMs: 0, tier: 3 },
	],
	jke = [`wave`, `dance`, `dab`, `point`],
	Mke = new Map(xP.map((e) => [e.id, e])),
	SP = new Map(xP.map((e) => [e.key, e]));
function CP(e, t, n) {
	let r = Mke.get(e);
	return r ? r.durationMs === 0 || n - t < r.durationMs : !1;
}
function Nke(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) {
		if (typeof n != `string`) continue;
		let e = SP.get(n.toLowerCase());
		if (!(!e || t.includes(e.key)) && (t.push(e.key), t.length >= 4)) break;
	}
	return t;
}
function wP(e) {
	let t = Nke(e);
	return (t.length > 0 ? t : jke).map((e) => SP.get(e)).filter(Boolean);
}
var Pke = 16,
	TP = 80,
	EP = new (class {
		open = !1;
		selectedIndex = null;
		tapMode = !1;
		equipped = wP(void 0);
		dx = 0;
		dy = 0;
		constructor() {
			hc(this);
		}
		show(e = !1, t) {
			(this.open = !0),
				(this.tapMode = e),
				(this.equipped = wP(t)),
				(this.selectedIndex = null),
				(this.dx = 0),
				(this.dy = 0);
		}
		hide() {
			this.open = !1;
		}
		get selected() {
			return this.selectedIndex == null
				? null
				: this.equipped[this.selectedIndex];
		}
		addDelta(e, t) {
			if (this.tapMode) return;
			(this.dx += e), (this.dy += t);
			let n = Math.hypot(this.dx, this.dy);
			if (n > TP) {
				let e = TP / n;
				(this.dx *= e), (this.dy *= e);
			}
			if (n < Pke) {
				this.selectedIndex = null;
				return;
			}
			let r = this.equipped.length;
			if (r === 0) return;
			let i = Math.atan2(this.dx, -this.dy),
				a = (Math.PI * 2) / r;
			this.selectedIndex = (Math.round(i / a) + r) % r;
		}
	})(),
	DP = {
		usingGamepad: !1,
		playing: !1,
		up: !1,
		down: !1,
		left: !1,
		right: !1,
		jump: !1,
		sneak: !1,
		sprint: !1,
	};
function Fke() {
	(DP.up = DP.down = DP.left = DP.right = !1),
		(DP.jump = DP.sneak = DP.sprint = !1);
}
var OP = new (class {
		rotation = Vw({ x: 0, y: 0 }, 800);
		positionLerp = new Ake();
		position = new E();
		pitchObject = new vn();
		yawObject = new vn();
		pitch = 0;
		yaw = 0;
		lastPitch = 0;
		lastYaw = 0;
		recoilPitchPending = 0;
		recoilYawPending = 0;
		recoilPitchApplied = 0;
		recoilYawApplied = 0;
		lastRecoilAt = 0;
		lastFireAt = 0;
		aimPitchPending = 0;
		aimYawPending = 0;
		aimPitchApplied = 0;
		aimYawApplied = 0;
		enabled = !1;
		onLook;
		constructor() {
			this.yawObject.add(this.pitchObject),
				document.addEventListener(
					`mousemove`,
					(e) => {
						this.onMouseMove(e);
					},
					!1,
				);
		}
		setCamera(e) {
			e.rotation.set(0, 0, 0), this.pitchObject.add(e);
		}
		onMouseMove(e) {
			if (this.enabled === !1 || (DP.playing && !document.pointerLockElement))
				return;
			let t = e.movementX || e.mozMovementX || e.webkitMovementX || 0,
				n = e.movementY || e.mozMovementY || e.webkitMovementY || 0;
			if (EP.open && !EP.tapMode) {
				EP.addDelta(t, n);
				return;
			}
			this.updateCamera(t, n);
		}
		onTouchMove(e, t) {
			this.updateCamera(e, t);
		}
		updateCamera(e, t) {
			if (Z.isSpectatingOtherPlayer() || Math.abs(e) > 300 || Math.abs(t) > 300)
				return;
			let n = 2e-5,
				r = Q.isMobile ? T.touchSensitivity.value : T.mouseSensitivity.value,
				i = -e * n * r,
				a = -t * n * r;
			this.rotateBy(i, a);
		}
		rotateBy(e, t) {
			if (Z.isSpectatingOtherPlayer()) return;
			(this.yaw += e), (this.pitch += t), this.consumeRecoilCompensation(t, e);
			let n = Math.PI / 2;
			(this.pitch = (0, N.clamp)(this.pitch, -n, n)),
				(this.rotation.y = this.yaw),
				(this.rotation.x = this.pitch),
				T.cinematicMode ||
					((this.yawObject.rotation.y = this.yaw),
					(this.pitchObject.rotation.x = (0, N.clamp)(this.pitch, -n, n))),
				this.onLook?.(this.yaw, this.pitch);
		}
		consumeRecoilCompensation(e, t) {
			let n = e;
			for (let e of [`recoilPitchApplied`, `recoilPitchPending`])
				if (n < 0 && this[e] > 0) {
					let t = Math.min(-n, this[e]);
					(this[e] -= t), (n += t);
				} else if (n > 0 && this[e] < 0) {
					let t = Math.min(n, -this[e]);
					(this[e] += t), (n -= t);
				}
			let r = t;
			for (let e of [`recoilYawApplied`, `recoilYawPending`])
				if (r < 0 && this[e] > 0) {
					let t = Math.min(-r, this[e]);
					(this[e] -= t), (r += t);
				} else if (r > 0 && this[e] < 0) {
					let t = Math.min(r, -this[e]);
					(this[e] += t), (r -= t);
				}
		}
		applyRecoil(e, t, n = 0) {
			Z.isSpectatingOtherPlayer() ||
				((this.recoilPitchPending += e),
				(this.recoilYawPending += t),
				n !== 0 &&
					((this.aimPitchPending += e * n), (this.aimYawPending += t * n)),
				(this.lastRecoilAt = Date.now()));
		}
		recoilAimOffset() {
			return {
				pitch: this.aimPitchApplied + this.aimPitchPending,
				yaw: this.aimYawApplied + this.aimYawPending,
			};
		}
		recoilViewOffset() {
			return {
				pitch: this.recoilPitchApplied + this.recoilPitchPending,
				yaw: this.recoilYawApplied + this.recoilYawPending,
			};
		}
		notifyFired() {
			this.lastFireAt = Date.now();
		}
		updateRecoil() {
			let e = 0.4,
				t = 0.15,
				n = 1e-6,
				r = 0,
				i = 0;
			if (
				Math.abs(this.recoilPitchPending) > n ||
				Math.abs(this.recoilYawPending) > n
			) {
				let t = this.recoilPitchPending * e,
					a = this.recoilYawPending * e;
				(r += t),
					(i += a),
					(this.recoilPitchApplied += t),
					(this.recoilYawApplied += a),
					(this.recoilPitchPending -= t),
					(this.recoilYawPending -= a),
					Math.abs(this.recoilPitchPending) <= n &&
						(this.recoilPitchPending = 0),
					Math.abs(this.recoilYawPending) <= n && (this.recoilYawPending = 0);
			}
			if (
				Math.abs(this.aimPitchPending) > n ||
				Math.abs(this.aimYawPending) > n
			) {
				let t = this.aimPitchPending * e,
					r = this.aimYawPending * e;
				(this.aimPitchApplied += t),
					(this.aimYawApplied += r),
					(this.aimPitchPending -= t),
					(this.aimYawPending -= r),
					Math.abs(this.aimPitchPending) <= n && (this.aimPitchPending = 0),
					Math.abs(this.aimYawPending) <= n && (this.aimYawPending = 0);
			}
			let a = Math.max(this.lastRecoilAt, this.lastFireAt);
			if (
				Date.now() - a > 150 &&
				this.recoilPitchPending === 0 &&
				this.recoilYawPending === 0 &&
				(Math.abs(this.recoilPitchApplied) > n ||
					Math.abs(this.recoilYawApplied) > n)
			) {
				let e = this.recoilPitchApplied * t,
					a = this.recoilYawApplied * t;
				(r -= e),
					(i -= a),
					(this.recoilPitchApplied -= e),
					(this.recoilYawApplied -= a),
					Math.abs(this.recoilPitchApplied) <= n &&
						(this.recoilPitchApplied = 0),
					Math.abs(this.recoilYawApplied) <= n && (this.recoilYawApplied = 0);
			}
			if (
				(Date.now() - a > 400 &&
					((this.aimPitchApplied = 0),
					(this.aimYawApplied = 0),
					(this.aimPitchPending = 0),
					(this.aimYawPending = 0)),
				r !== 0 || i !== 0)
			) {
				let e = Math.PI / 2;
				(this.pitch = (0, N.clamp)(this.pitch + r, -e, e)),
					(this.yaw += i),
					(this.rotation.y = this.yaw),
					(this.rotation.x = this.pitch),
					T.cinematicMode ||
						((this.yawObject.rotation.y = this.yaw),
						(this.pitchObject.rotation.x = this.pitch)),
					this.onLook?.(this.yaw, this.pitch);
			}
		}
		update() {
			this.updateRecoil(), this.positionLerp.get(this.position);
			let e = this.position.y + Z.getEyeHeight();
			this.camera.position.set(this.position.x, e, this.position.z),
				T.cinematicMode &&
					((this.yawObject.rotation.y = this.rotation.y),
					(this.pitchObject.rotation.x = this.rotation.x));
		}
		fixedUpdate(e) {
			this.positionLerp.set(e);
		}
		get camera() {
			return this.yawObject;
		}
		get WeAdpY() {
			return this.camera.position;
		}
	})(),
	kP = (function (e) {
		return (
			(e[(e.INIT = 0)] = `INIT`),
			(e[(e.RESIZE = 1)] = `RESIZE`),
			(e[(e.DISPOSE = 2)] = `DISPOSE`),
			(e[(e.READY = 3)] = `READY`),
			(e[(e.SET_ATLAS = 4)] = `SET_ATLAS`),
			(e[(e.ADD_CHUNK = 5)] = `ADD_CHUNK`),
			(e[(e.REMOVE_CHUNK = 6)] = `REMOVE_CHUNK`),
			(e[(e.CLEAR_CHUNKS = 7)] = `CLEAR_CHUNKS`),
			(e[(e.SET_LIGHTING = 8)] = `SET_LIGHTING`),
			(e[(e.SET_POST = 9)] = `SET_POST`),
			(e[(e.STATS = 10)] = `STATS`),
			(e[(e.SET_ENTITIES = 11)] = `SET_ENTITIES`),
			e
		);
	})({}),
	AP = {
		YAW: 0,
		PITCH: 1,
		POS_X: 2,
		POS_Y: 3,
		POS_Z: 4,
		FOV: 5,
		ASPECT: 6,
		DPR: 7,
		WIDTH: 8,
		HEIGHT: 9,
		FLAGS: 10,
	},
	Ike = { PRIMED: 1 },
	Lke = 8 + 11 * Float64Array.BYTES_PER_ELEMENT;
function Rke(e) {
	return new Worker(`/assets/OffscreenRenderWorker-DTZ253Db.js`, {
		type: `module`,
		name: e?.name,
	});
}
var zke = class e {
		buffer;
		seq;
		data;
		constructor(e) {
			(this.buffer = e),
				(this.seq = new Int32Array(e, 0, 1)),
				(this.data = new Float64Array(e, 8, 11));
		}
		static create() {
			return new e(new SharedArrayBuffer(Lke));
		}
		static attach(t) {
			return new e(t);
		}
		write(e) {
			Atomics.add(this.seq, 0, 1), e(this.data), Atomics.add(this.seq, 0, 1);
		}
		writeLook(e, t) {
			this.write((n) => {
				(n[AP.YAW] = e), (n[AP.PITCH] = t);
			});
		}
		writeFrame(e) {
			this.write((t) => {
				(t[AP.POS_X] = e.posX),
					(t[AP.POS_Y] = e.posY),
					(t[AP.POS_Z] = e.posZ),
					(t[AP.FOV] = e.fov),
					(t[AP.ASPECT] = e.aspect),
					(t[AP.DPR] = e.dpr),
					(t[AP.WIDTH] = e.width),
					(t[AP.HEIGHT] = e.height),
					(t[AP.FLAGS] = t[AP.FLAGS] | Ike.PRIMED);
			});
		}
		read(e) {
			let t = this.seq,
				n = this.data,
				r,
				i;
			do
				(r = Atomics.load(t, 0)),
					(e.yaw = n[AP.YAW]),
					(e.pitch = n[AP.PITCH]),
					(e.posX = n[AP.POS_X]),
					(e.posY = n[AP.POS_Y]),
					(e.posZ = n[AP.POS_Z]),
					(e.fov = n[AP.FOV]),
					(e.aspect = n[AP.ASPECT]),
					(e.dpr = n[AP.DPR]),
					(e.width = n[AP.WIDTH]),
					(e.height = n[AP.HEIGHT]),
					(e.flags = n[AP.FLAGS]),
					(i = Atomics.load(t, 0));
			while (r !== i || (r & 1) == 1);
			return e;
		}
	},
	Bke = 5230816,
	Vke = 14706778,
	jP = class {
		static active = !1;
		static worker = null;
		static cameraState = null;
		static game = null;
		static resizeHandler = null;
		static lastSunLight = NaN;
		static lastAmbientLight = NaN;
		static lastBloom = NaN;
		static entityScratch = new Float64Array();
		static workerStats = null;
		static isSupported() {
			return this.unsupportedReason() === null;
		}
		static unsupportedReason() {
			return typeof OffscreenCanvas > `u`
				? `OffscreenCanvas is not supported by this browser`
				: typeof HTMLCanvasElement > `u` ||
						typeof HTMLCanvasElement.prototype.transferControlToOffscreen !=
							`function`
					? `canvas.transferControlToOffscreen is not supported by this browser`
					: typeof SharedArrayBuffer > `u` || typeof Atomics > `u`
						? `SharedArrayBuffer/Atomics are not available`
						: globalThis.crossOriginIsolated === !0
							? null
							: "the page is not cross-origin isolated (crossOriginIsolated=false) — SharedArrayBuffer is blocked. In dev, run `CROSS_ORIGIN_ISOLATION=1 yarn client`; in prod, set COOP/COEP headers at the CDN";
		}
		static shouldUse() {
			return T.offscreenRendering.value && this.isSupported();
		}
		static start(e) {
			if (!this.active)
				try {
					this.game = e;
					let t = document.createElement(`canvas`);
					(t.style.display = `block`),
						(t.style.width = `100%`),
						(t.style.height = `100%`),
						document.getElementById(`canvas-holder`).appendChild(t),
						pP.refreshCanvasRect();
					let n = t.transferControlToOffscreen();
					(this.cameraState = zke.create()),
						(this.worker = new Rke()),
						this.worker.addEventListener(`message`, ({ data: e }) => {
							if (e?.type === kP.READY)
								e.ok
									? S.info(`[offscreen] render worker ready`)
									: S.error(
											`[offscreen] render worker failed to init: ${e.error}`,
										);
							else if (e?.type === kP.STATS) {
								let t = this.workerStats === null;
								(this.workerStats = {
									fps: e.fps,
									drawCalls: e.drawCalls,
									triangles: e.triangles,
									chunks: e.chunks,
									entities: e.entities,
								}),
									t &&
										S.info(
											`[offscreen] worker is rendering: ${e.fps} fps, ${e.chunks} chunks, ${e.entities} entities, ${e.drawCalls} draw calls`,
										);
							}
						});
					let r = this.currentDpr(),
						i = {
							type: kP.INIT,
							canvas: n,
							camera: this.cameraState.buffer,
							width: window.innerWidth,
							height: window.innerHeight,
							dpr: r,
						};
					this.worker.postMessage(i, [n]),
						(OP.onLook = (e, t) => this.cameraState?.writeLook(e, t)),
						(this.resizeHandler = () => this.handleResize()),
						window.addEventListener(`resize`, this.resizeHandler),
						window.addEventListener(`orientationchange`, this.resizeHandler),
						T.resolution.onChange(() => this.handleResize()),
						vP(() => this.handleResize()),
						(this.active = !0),
						this.frame(),
						this.sendAtlas(),
						S.info(
							`[offscreen] rendering pipeline started on the worker thread`,
						);
				} catch (e) {
					S.error(
						`[offscreen] failed to start; falling back to main-thread rendering`,
						e,
					),
						(this.active = !1);
				}
		}
		static frame() {
			let e = this.cameraState,
				t = this.game;
			if (!e || !t) return;
			let n = OP.WeAdpY,
				r = t.gameScene.camera;
			e.writeLook(OP.yaw, OP.pitch),
				e.writeFrame({
					posX: n.x,
					posY: n.y,
					posZ: n.z,
					fov: r.fov,
					aspect: window.innerWidth / window.innerHeight,
					dpr: this.currentDpr(),
					width: window.innerWidth,
					height: window.innerHeight,
				});
			let i = Y.sunLight ?? 1,
				a = Y.ambientLight ?? 0.12;
			(i !== this.lastSunLight || a !== this.lastAmbientLight) &&
				((this.lastSunLight = i),
				(this.lastAmbientLight = a),
				this.setLighting(i, a));
			let o = T.bloom.value;
			o !== this.lastBloom &&
				((this.lastBloom = o), this.setPost(o / 100, o > 0)),
				this.sendEntities();
		}
		static sendEntities() {
			if (!this.active || !this.worker || !this.game) return;
			let e = this.game.world.entities,
				t = e.size * 7;
			this.entityScratch.length < t &&
				(this.entityScratch = new Float64Array(t));
			let n = this.entityScratch,
				r = 0;
			e.forEach((e) => {
				if (e.id === Z.id) return;
				let t = e.mesh;
				if (!t || !t.visible) return;
				let i = e.height || 1;
				(n[r] = e.id),
					(n[r + 1] = t.position.x),
					(n[r + 2] = t.position.y + i / 2),
					(n[r + 3] = t.position.z),
					(n[r + 4] = e.width || 0.6),
					(n[r + 5] = i),
					(n[r + 6] = e instanceof pg ? Bke : Vke),
					(r += 7);
			});
			let i = n.slice(0, r);
			this.worker.postMessage({ type: kP.SET_ENTITIES, data: i }, [i.buffer]);
		}
		static setPost(e, t) {
			!this.active ||
				!this.worker ||
				this.worker.postMessage({
					type: kP.SET_POST,
					bloomStrength: e,
					bloomEnabled: t,
				});
		}
		static currentDpr() {
			return yP();
		}
		static handleResize() {
			if (!this.worker) return;
			let e = this.game?.gameScene.camera;
			e &&
				((e.aspect = window.innerWidth / window.innerHeight),
				e.updateProjectionMatrix()),
				this.worker.postMessage({
					type: kP.RESIZE,
					width: window.innerWidth,
					height: window.innerHeight,
					dpr: this.currentDpr(),
				}),
				this.frame();
		}
		static async sendAtlas() {
			if (!this.worker) return;
			let e = Y.atlas;
			if (e)
				try {
					let t = await createImageBitmap(e, { imageOrientation: `flipY` });
					if (!this.worker) {
						t.close();
						return;
					}
					this.worker.postMessage({ type: kP.SET_ATLAS, bitmap: t }, [t]);
				} catch (e) {
					S.warn(`[offscreen] failed to send terrain atlas to worker`, e);
				}
		}
		static addChunk(e, t, n) {
			!this.active ||
				!this.worker ||
				this.postChunk(
					e,
					t,
					this.serializeMesh(n.opaque),
					this.serializeMesh(n.transparent),
					this.serializeMesh(n.fluid),
				);
		}
		static addChunkRaw(e, t, n) {
			!this.active ||
				!this.worker ||
				this.postChunk(
					e,
					t,
					this.rawPass(n.opaqueGeometry),
					this.rawPass(n.translucentGeometry),
					this.rawPass(n.fluidGeometry),
				);
		}
		static postChunk(e, t, n, r, i) {
			if (!this.worker) return;
			if (!n && !r && !i) {
				this.removeChunk(e, t);
				return;
			}
			let a = [];
			for (let e of [n, r, i])
				e &&
					a.push(
						e.positions.buffer,
						e.uvs.buffer,
						e.colors.buffer,
						e.light.buffer,
						e.indices.buffer,
					);
			this.worker.postMessage(
				{
					type: kP.ADD_CHUNK,
					key: `${e},${t}`,
					originX: e << 4,
					originZ: t << 4,
					opaque: n,
					translucent: r,
					fluid: i,
				},
				a,
			);
		}
		static removeChunk(e, t) {
			!this.active ||
				!this.worker ||
				this.worker.postMessage({ type: kP.REMOVE_CHUNK, key: `${e},${t}` });
		}
		static clearChunks() {
			!this.active ||
				!this.worker ||
				this.worker.postMessage({ type: kP.CLEAR_CHUNKS });
		}
		static setLighting(e, t) {
			!this.active ||
				!this.worker ||
				this.worker.postMessage({
					type: kP.SET_LIGHTING,
					sunLight: e,
					ambientLight: t,
				});
		}
		static serializeMesh(e) {
			if (!e.visible) return null;
			let t = e.geometry,
				n = t.getAttribute(`position`),
				r = t.getAttribute(`uv`),
				i = t.getAttribute(`color`),
				a = t.getIndex();
			if (!n || !r || !i || !a) return null;
			let o = t.getAttribute(`light`);
			return {
				positions: n.array.slice(),
				uvs: r.array.slice(),
				colors: i.array.slice(),
				light: o ? o.array.slice() : new Uint8Array(n.count * 3).fill(255),
				indices: a.array.slice(),
			};
		}
		static rawPass(e) {
			return e
				? {
						positions: e.positions,
						uvs: e.uvs,
						colors: e.colors,
						light:
							e.light ?? new Uint8Array((e.positions.length / 3) * 3).fill(255),
						indices: e.indices,
					}
				: null;
		}
		static stop() {
			(this.resizeHandler &&=
				(window.removeEventListener(`resize`, this.resizeHandler),
				window.removeEventListener(`orientationchange`, this.resizeHandler),
				null)),
				(OP.onLook = void 0),
				this.worker?.postMessage({ type: kP.DISPOSE }),
				this.worker?.terminate(),
				(this.worker = null),
				(this.cameraState = null),
				(this.game = null),
				(this.workerStats = null),
				(this.active = !1);
		}
	},
	Hke = 0.1,
	Uke = class {
		gameScene;
		fog = new zee(0, 0.1, 1e3);
		constructor(e) {
			(this.gameScene = e), (e.scene.fog = this.fog);
		}
		update() {
			Z.isPotionActive(gp.blindness)
				? ((this.fog.near = Hke), (this.fog.far = 2), this.fog.color.setHex(0))
				: ((this.fog.near = (0, N.clamp)(
						(T.renderDistance.value - 2) * 16,
						16,
						1 / 0,
					)),
					(this.fog.far = (T.renderDistance.value + 2) * 16),
					this.fog.color.copy(this.gameScene.sky.color));
		}
	},
	Wke = 200,
	Gke = 0.2,
	Kke = 0.25,
	MP = new E(),
	NP = new (class {
		active = [];
		start(e, t) {
			this.active.push({
				mesh: e,
				collector: t,
				startedAt: Date.now(),
				from: e.position.clone(),
				baseScale: e.scale.clone(),
				target: e.position.clone(),
			});
		}
		render(e) {
			if (this.active.length === 0) return;
			let t = Date.now();
			for (let n = this.active.length - 1; n >= 0; n--) {
				let r = this.active[n];
				if (r.mesh.parent === null) {
					r.mesh.dispose?.(), this.active.splice(n, 1);
					continue;
				}
				if (r.collector === null)
					e.getWorldPosition(MP), r.target.set(MP.x, MP.y - Kke, MP.z);
				else if (!r.collector.dead) {
					let e =
						r.collector.mesh == null
							? r.collector.pos
							: r.collector.mesh.position;
					r.target.set(e.x, e.y + r.collector.height * 0.6, e.z);
				}
				let i = Math.min((t - r.startedAt) / Wke, 1),
					a = i * i;
				r.mesh.position.lerpVectors(r.from, r.target, a),
					r.mesh.scale.copy(r.baseScale).multiplyScalar(1 - (1 - Gke) * a),
					i >= 1 &&
						(r.mesh.removeFromParent(),
						r.mesh.dispose?.(),
						this.active.splice(n, 1));
			}
		}
	})(),
	PP = 20,
	FP = 1e3 / PP,
	IP = 3 * PP,
	qke = 3,
	Jke = 0.08,
	LP = 0.98,
	Yke = 0.91,
	Xke = 0.7,
	Zke = 0.3,
	RP = Math.PI / 2,
	zP = 0.05,
	BP = 0.12,
	VP = 0.045,
	HP = 0.4,
	UP = 0.12,
	Qke = 0.03,
	$ke = 0.15,
	eAe = 0.05,
	tAe = 0.25,
	nAe = 0.2,
	rAe = 0.22,
	iAe = 0.35,
	WP = 8,
	aAe = 0.55,
	oAe = 10,
	GP = 1,
	sAe = 0.03 * 0.03,
	cAe = 600,
	lAe = 600,
	KP = 0.42,
	uAe = 0.36,
	dAe = 0.12,
	fAe = 0.82,
	pAe = 2,
	mAe = 1.4,
	hAe = 0.4,
	gAe = new Sr(1, 0.5, 0.5),
	_Ae = new Sr(1, 1, 1),
	qP = new E(0, 1, 0),
	JP = new rr(),
	YP = new E(),
	vAe = new Wn(),
	XP = new Wn(),
	ZP = new (class {
		active = [];
		lastNow = 0;
		acc = 0;
		lastLocalAttack = null;
		noteLocalAttack(e, t, n) {
			this.lastLocalAttack = { id: e, x: t, z: n, at: Date.now() };
		}
		hasCorpse(e) {
			return this.active.some((t) => t.entity === e);
		}
		getCorpsePosition(e) {
			for (let t = this.active.length - 1; t >= 0; t--)
				if (this.active[t].entity.id === e) return this.active[t].mesh.position;
			return null;
		}
		start(e, t) {
			if (this.active.some((e) => e.entity === t)) return;
			let n = Date.now(),
				r = new E(t.motion.x, t.motion.y, t.motion.z);
			(t.lastVelocityPacketAt > 0 && n - t.lastVelocityPacketAt <= cAe) ||
				r.set(0, 0, 0);
			let i = this.lastLocalAttack;
			if (i != null && i.id === t.id && n - i.at <= lAe) {
				let e = Math.hypot(i.x, i.z);
				e > 0.001 &&
					(r.x * i.x + r.z * i.z) / e < 0.1 &&
					r.set((i.x / e) * KP, uAe, (i.z / e) * KP);
			}
			let a = Math.hypot(r.x, r.z);
			a > GP && ((r.x *= GP / a), (r.z *= GP / a)),
				(r.y = zn.clamp(r.y, -1, GP));
			let o = new E(r.x, 0, r.z);
			o.lengthSq() < sAe && o.set(Math.sin(t.yaw), 0, Math.cos(t.yaw)),
				o.normalize(),
				e.lodFar && e.kNKdmZAF(!1),
				(e.visible = !0),
				e.traverse((e) => {
					let t = e;
					t.isMesh &&
						t.__realMaterial &&
						((t.material = t.__realMaterial), (t.__realMaterial = void 0));
				});
			let s = e.ffeaybVFUludgGwPwOGK;
			if (typeof s == `function`) {
				s.call(e, !0), e.uGwglGSzwdcwwpb(null, 1);
				let t = e.meshes.head?.material;
				t?.transparent && ((t.transparent = !1), (t.needsUpdate = !0));
				let n = e.applyCosmeticVisibility;
				typeof n == `function` && n.call(e);
				let r = e.applyDeathArmor;
				typeof r == `function` && r.call(e);
			}
			let c = Math.max(t.height || 1.8, 0.4),
				l = Math.max(t.width || 0.6, 0.3),
				u = Math.max(0.2, l / 2),
				d = zn.clamp(c * 0.14, 0.1, 0.25),
				f = zn.clamp(l * 0.21, 0.06, 0.3),
				p = [c * 0.45, c * 0.85],
				m = 0.3 + c * 0.08,
				h = c * 0.2,
				g = [];
			{
				let t = new Set();
				if (e.skinnedBody) for (let n of e.skinnedBody.skeleton.bones) t.add(n);
				for (let n in e.skinnedRig)
					for (let r of e.skinnedRig[n].skeleton.bones) t.add(r);
				let n = (e) => e.children.length > 0 || t.has(e),
					i =
						Math.min(1.5, Math.hypot(r.x, r.z) * 2 + Math.abs(r.y)) * mAe + 0.2,
					a = (e, t, r, a, o, s = -m) => {
						if (!n(e)) return;
						let c = zn.clamp(e.rotation[t], a, o);
						g.push({
							obj: e,
							axis: t,
							angle: c,
							prevAngle: c,
							vel: (Math.random() - 0.5) * i,
							rest: zn.clamp(r + (Math.random() - 0.5) * hAe, a, o),
							min: a,
							max: o,
							probeY: s,
						});
					};
				a(e.leftShoulder, `x`, -0.35, -2.6, 2.6),
					a(e.rightShoulder, `x`, 0.35, -2.6, 2.6),
					a(e.leftShoulder, `z`, -0.3, -1.2, 0.25),
					a(e.rightShoulder, `z`, 0.3, -0.25, 1.2),
					a(e.leftElbowJoint, `x`, 0.3, -0.1, 2.3),
					a(e.rightElbowJoint, `x`, 0.3, -0.1, 2.3),
					a(e.leftHip, `x`, -0.3, -2, 2),
					a(e.rightHip, `x`, 0.3, -2, 2),
					a(e.leftKneeJoint, `x`, -0.35, -2.3, 0.1),
					a(e.rightKneeJoint, `x`, -0.35, -2.3, 0.1);
				let o = n(e.headPivot) ? e.headPivot : e.neck;
				a(o, `x`, 0.2, -0.7, 0.7, h), a(o, `z`, 0, -0.5, 0.5, h);
			}
			let _ = e.body.quaternion.clone(),
				v = e.neck.quaternion.clone(),
				y = new Wn().setFromAxisAngle(qP, Math.atan2(-o.x, -o.z)),
				b = new Wn().setFromAxisAngle(qP, Math.atan2(o.x, o.z)),
				ee = Math.abs(y.dot(_)) >= Math.abs(b.dot(_)) ? y : b;
			if (
				(ee.premultiply(
					XP.setFromAxisAngle(qP, (Math.random() - 0.5) * 2 * iAe),
				),
				e.uGwglGSzwdcwwpb(gAe),
				T.entities.value === `Fast`)
			) {
				let e = IP - WP,
					t = 0,
					n = null;
				for (let r of this.active)
					r.age >= e || (t++, (n === null || r.age > n.age) && (n = r));
				t >= qke && n !== null && (n.age = e);
			}
			this.active.length === 0 && ((this.lastNow = Date.now()), (this.acc = 0)),
				this.active.push({
					mesh: e,
					entity: t,
					halfWidth: u,
					boxHeight: d,
					tipLift: f,
					bodyProbes: p,
					pos: e.position.clone(),
					prevPos: e.position.clone(),
					motion: r,
					tipAxis: new E(o.z, 0, -o.x),
					tipAngle: 0,
					prevTipAngle: 0,
					tipVel: eAe + Math.hypot(r.x, r.z) * tAe,
					maxTip: 0,
					bounced: !1,
					bodyFrom: _,
					neckFrom: v,
					bodyTo: ee,
					crumpleDir: 0,
					joints: g,
					age: 0,
					landed: !1,
					hurtCleared: !1,
				});
		}
		bodyPoint(e, t, n, r) {
			return r
				.set(0, t, 0)
				.applyQuaternion(vAe.setFromAxisAngle(e.tipAxis, n))
				.add(e.pos);
		}
		bodyCollides(e, t, n, r, i) {
			if (
				(JP.min.set(
					e.pos.x - e.halfWidth + n,
					e.pos.y + r,
					e.pos.z - e.halfWidth + i,
				),
				JP.max.set(
					e.pos.x + e.halfWidth + n,
					e.pos.y + e.boxHeight + r,
					e.pos.z + e.halfWidth + i,
				),
				t.getCollidingBoundingBoxes(e.entity, JP).length > 0)
			)
				return !0;
			for (let a of e.bodyProbes)
				if (
					(this.bodyPoint(e, a, e.tipAngle, YP),
					JP.min.set(YP.x - e.halfWidth + n, YP.y + r, YP.z - e.halfWidth + i),
					JP.max.set(
						YP.x + e.halfWidth + n,
						YP.y + e.boxHeight + r,
						YP.z + e.halfWidth + i,
					),
					t.getCollidingBoundingBoxes(e.entity, JP).length > 0)
				)
					return !0;
			return !1;
		}
		tipBlocked(e, t, n) {
			for (let r of e.bodyProbes)
				if (
					(this.bodyPoint(e, r, n, YP),
					JP.min.set(YP.x - e.halfWidth, YP.y + zP, YP.z - e.halfWidth),
					JP.max.set(
						YP.x + e.halfWidth,
						YP.y + zP + e.boxHeight,
						YP.z + e.halfWidth,
					),
					t.getCollidingBoundingBoxes(e.entity, JP).length > 0)
				)
					return !0;
			return !1;
		}
		crumple(e, t, n) {
			if (e.crumpleDir === 0) {
				let r = (r) => {
						e.tipAxis.applyAxisAngle(qP, r * HP);
						let i = this.tipBlocked(e, t, n);
						return e.tipAxis.applyAxisAngle(qP, -r * HP), !i;
					},
					i = r(1);
				e.crumpleDir =
					i === r(-1) ? (Math.random() < 0.5 ? 1 : -1) : i ? 1 : -1;
			}
			e.tipAxis.applyAxisAngle(qP, e.crumpleDir * BP),
				XP.setFromAxisAngle(qP, e.crumpleDir * BP),
				e.bodyTo.premultiply(XP),
				(e.motion.x += e.tipAxis.z * VP),
				(e.motion.z += -e.tipAxis.x * VP),
				this.tipBlocked(e, t, n) ? (e.tipVel *= 0.5) : (e.tipAngle = n);
		}
		limbBlocked(e, t, n) {
			if (e.landed && n.y < e.pos.y + 0.02) return !0;
			let r = Math.max(n.y - UP, e.pos.y + 0.03),
				i = n.y + UP;
			return i <= r
				? !1
				: (JP.min.set(n.x - UP, r, n.z - UP),
					JP.max.set(n.x + UP, i, n.z + UP),
					t.getCollidingBoundingBoxes(e.entity, JP).length > 0);
		}
		step(e, t) {
			e.prevPos.copy(e.pos), e.age++;
			let n = e.motion.x,
				r = e.motion.y - Jke,
				i = e.motion.z;
			n !== 0 && this.bodyCollides(e, t, n, 0, 0) && (n = 0);
			let a = 0;
			r !== 0 && this.bodyCollides(e, t, 0, r, 0)
				? (r < 0 &&
						((e.landed = !0),
						!e.bounced && r < -0.3 && ((e.bounced = !0), (a = -r * Zke))),
					(r = 0))
				: r < 0 && (e.landed = !1),
				i !== 0 && this.bodyCollides(e, t, 0, 0, i) && (i = 0),
				e.pos.set(e.pos.x + n, e.pos.y + r, e.pos.z + i);
			let o = e.landed ? Xke : Yke,
				s = Math.hypot(
					n * o - e.motion.x,
					r * LP - e.motion.y,
					i * o - e.motion.z,
				);
			if (
				(e.motion.set(n * o, r * LP + a, i * o),
				(e.prevTipAngle = e.tipAngle),
				e.tipAngle < RP || e.tipVel < 0)
			) {
				if (((e.tipVel += Qke * ($ke + Math.sin(e.tipAngle))), e.tipVel <= 0))
					e.tipAngle = Math.max(0, e.tipAngle + e.tipVel);
				else {
					let n = Math.min(RP, e.tipAngle + e.tipVel);
					this.tipBlocked(e, t, n) ? this.crumple(e, t, n) : (e.tipAngle = n),
						e.tipAngle >= RP &&
							((e.tipVel = e.landed && e.tipVel > nAe ? -e.tipVel * rAe : 0),
							e.tipVel > -0.03 && (e.tipVel = 0));
				}
				e.tipAngle > e.maxTip && (e.maxTip = e.tipAngle);
			}
			e.joints.length > 0 &&
				(e.mesh.position.set(
					e.pos.x,
					e.pos.y + Math.sin(e.tipAngle) * e.tipLift,
					e.pos.z,
				),
				e.mesh.quaternion.setFromAxisAngle(e.tipAxis, e.tipAngle));
			for (let n of e.joints)
				(n.prevAngle = n.angle),
					(n.vel += (Math.random() - 0.5) * s * pAe),
					(n.vel += (n.rest - n.angle) * dAe),
					(n.vel *= fAe),
					(n.angle += n.vel),
					n.angle < n.min
						? ((n.angle = n.min), (n.vel *= -0.35))
						: n.angle > n.max && ((n.angle = n.max), (n.vel *= -0.35)),
					n.angle !== n.prevAngle &&
						((n.obj.rotation[n.axis] = n.angle),
						n.obj.updateWorldMatrix(!0, !1),
						YP.set(0, n.probeY, 0).applyMatrix4(n.obj.matrixWorld),
						this.limbBlocked(e, t, YP) &&
							((n.angle = n.prevAngle),
							(n.vel *= -0.35),
							(n.obj.rotation[n.axis] = n.angle)));
		}
		render(e) {
			if (this.active.length === 0) return;
			let t = Date.now();
			for (
				this.acc += Math.min(t - this.lastNow, 250), this.lastNow = t;
				this.acc >= FP;
			) {
				this.acc -= FP;
				for (let t of this.active) this.step(t, e);
			}
			let n = this.acc / FP;
			for (let t = this.active.length - 1; t >= 0; t--) {
				let r = this.active[t];
				if (r.mesh.parent === null) {
					r.mesh.clear(), this.active.splice(t, 1);
					continue;
				}
				if (r.age >= IP) {
					r.mesh.removeFromParent(), r.mesh.clear(), this.active.splice(t, 1);
					continue;
				}
				let i = r.age + n;
				r.mesh.position.lerpVectors(r.prevPos, r.pos, n);
				let a = r.prevTipAngle + (r.tipAngle - r.prevTipAngle) * n;
				r.mesh.quaternion.setFromAxisAngle(r.tipAxis, a),
					(r.mesh.position.y += Math.sin(a) * r.tipLift);
				let o = r.maxTip >= RP ? 1 : Math.min(a / RP, 1);
				r.mesh.body.quaternion.slerpQuaternions(r.bodyFrom, r.bodyTo, o),
					r.mesh.neck.quaternion.slerpQuaternions(r.neckFrom, r.bodyTo, o);
				for (let e of r.joints)
					e.obj.rotation[e.axis] = e.prevAngle + (e.angle - e.prevAngle) * n;
				let s = (i - (IP - WP)) / WP;
				s > 0 && (r.mesh.position.y -= s * s * aAe),
					!r.hurtCleared &&
						r.age >= oAe &&
						(r.mesh.uGwglGSzwdcwwpb(_Ae), (r.hurtCleared = !0)),
					sN(r.mesh, e, r.pos.x, r.pos.y + r.boxHeight * 0.5, r.pos.z);
			}
		}
	})(),
	QP = new (class {
		current = new Map();
		next = new Map();
		EEJpshetzD() {
			this.next.clear();
		}
		submit(e, t) {
			this.next.set(e, t);
		}
		IqymSIdH() {
			let e = this.next;
			(this.next = this.current), (this.current = e);
		}
	})(),
	$P =
		typeof OffscreenCanvas < `u` &&
		typeof OffscreenCanvas.prototype.convertToBlob == `function`;
function eF(e, t, n) {
	if (!Number.isFinite(e) || !Number.isFinite(t) || e <= 0 || t <= 0)
		return null;
	if ($P) {
		let r = new OffscreenCanvas(e, t),
			i = r.getContext(`2d`, n);
		return i ? { canvas: r, ctx: i } : null;
	}
	let r = document.createElement(`canvas`);
	(r.width = e), (r.height = t);
	let i = r.getContext(`2d`, n);
	return i ? { canvas: r, ctx: i } : null;
}
async function tF(e) {
	let t;
	if (
		((t =
			`convertToBlob` in e
				? await e.convertToBlob()
				: await new Promise((t) => e.toBlob(t))),
		!t)
	)
		throw Error(`canvas encode produced no blob`);
	return URL.createObjectURL(t);
}
var nF = new Map(),
	rF = new Map(),
	iF = new Set();
async function yAe(e) {
	let t = Y.skinManager;
	if (!t.hasSkin(e))
		try {
			await t.downloadSkin(e);
		} catch {}
	let n = t.getSkin(e),
		r = n?.atlas?.image;
	if (!r) return;
	let i = n.ratio ?? 1,
		a = 8 * i,
		o = eF(a * 8, a * 8);
	if (!o) return;
	let { canvas: s, ctx: c } = o;
	(c.imageSmoothingEnabled = !1),
		c.drawImage(r, 8 * i, 8 * i, a, a, 0, 0, a * 8, a * 8),
		c.drawImage(r, 40 * i, 8 * i, a, a, 0, 0, a * 8, a * 8),
		nF.set(e, s),
		rF.set(e, await tF(s));
}
function aF(e) {
	nF.has(e) || iF.has(e) || (iF.add(e), yAe(e).finally(() => iF.delete(e)));
}
function oF(e) {
	return e.data?.skinOwner || Z?.profile?.cosmetics?.skin || `bob`;
}
function bAe(e) {
	return aF(e), nF.get(e) ?? null;
}
function xAe(e) {
	return aF(e), rF.get(e) ?? null;
}
function SAe() {
	for (let e of rF.values()) URL.revokeObjectURL(e);
	rF.clear(), nF.clear();
}
var sF = `
float animationFrame(float t, vec2 anim) {
  float frames = floor(anim.x + 0.5);
  float ticks = floor(anim.y + 0.5);
  if (frames < 1.5 || ticks < 0.5) return 0.0;
  float stepIndex = floor((floor(t + 0.5) + 0.5) / ticks);
  float frame = stepIndex - frames * floor((stepIndex + 0.5) / frames);
  if (frame >= frames) frame -= frames;
  if (frame < 0.0) frame += frames;
  return frame;
}
`,
	cF = `0.001`,
	lF = `
  vec2 tileRepeatOffset(vec4 t) {
    if (t.z < 0.5) return vec2(0.0);
    return fract(clamp(t.xy, vec2(${cF}), t.zw - ${cF})) * vec2(${16 / CM}, ${16 / wM});
  }
`,
	CAe = `
  // ---- Voxel GI ----
  #define GI_MAX_STEPS 16
  #define GI_HDR_RANGE ${(2).toFixed(1)}

  uniform sampler3D uGITex;       // rgb = encoded radiance, a = occupancy
  uniform float uGIEnabled;       // 0 = off (skip all GI work), 1 = on
  uniform float uGIStrength;      // overall indirect multiplier
  uniform vec3  uGIOrigin;        // world-space corner (min) of the volume
  uniform vec3  uGIInvExtent;     // 1.0 / (extent in world units) per axis
  uniform float uGIVoxelSize;     // world units per voxel
  uniform float uGIConeCount;     // 1..6 cones (quality)
  uniform float uGIConeDistance;  // max cone march distance, in voxels
  uniform float uGIDebugView;     // 0 = normal; 1 = show ONLY the GI/emissive contribution

  varying vec3 vWorldNormal;      // world-space surface normal (for hemisphere cones)

  // Orthonormal basis around a normal, for spreading cones across the hemisphere.
  void giBasis(vec3 n, out vec3 t, out vec3 b) {
    vec3 up = abs(n.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    t = normalize(cross(up, n));
    b = cross(n, t);
  }

  // Samples the radiance volume at a world position. Returns zero outside the volume so
  // out-of-range cone steps neither add light nor occlude.
  //
  // textureLod (explicit LOD 0), NOT texture(): this runs inside giTraceCone's cone-march loop,
  // which breaks on a data-dependent condition, so its iteration count is non-uniform. An
  // implicit-LOD sample there needs screen-space derivatives that are undefined under non-uniform
  // control flow. ANGLE/Direct3D11 (Windows) reports exactly this as "warning X3595: gradient
  // instruction used in a loop with varying iteration; partial derivatives may have undefined
  // value" and returns garbage, which GI — being purely additive — then paints onto the terrain as
  // bright, see-through speckles at grazing angles. macOS/Metal happens to return a sane value, so
  // the artifact is Windows-only. The volume is a non-mipmapped LinearFilter Data3DTexture, so LOD
  // 0 reads the exact same texel: this removes the derivative with no change to the result.
  vec4 giSample(vec3 worldPos) {
    vec3 c = (worldPos - uGIOrigin) * uGIInvExtent;
    if (any(lessThan(c, vec3(0.0))) || any(greaterThan(c, vec3(1.0)))) return vec4(0.0);
    return textureLod(uGITex, c, 0.0);
  }

  // Marches one cone, accumulating decoded radiance weighted by remaining transmittance and
  // occlusion (front-to-back). Air voxels (a = 0) still emit their stored radiance (torch /
  // lava glow) but do not occlude; solid voxels emit reflected radiance and stop the cone.
  vec3 giTraceCone(vec3 startPos, vec3 dir) {
    vec4 acc = vec4(0.0);
    float dist = uGIVoxelSize * 1.5;
    float stepLen = uGIVoxelSize;
    float maxDist = uGIConeDistance * uGIVoxelSize;
    for (int i = 0; i < GI_MAX_STEPS; i++) {
      if (acc.a >= 0.95 || dist > maxDist) break;
      vec4 s = giSample(startPos + dir * dist);
      vec3 rad = s.rgb * GI_HDR_RANGE;
      acc.rgb += (1.0 - acc.a) * rad;
      acc.a += (1.0 - acc.a) * s.a;
      dist += stepLen;
      stepLen *= 1.35; // accelerate => cheap cone widening
    }
    return acc.rgb;
  }

  // Gathers indirect radiance over the hemisphere with up to 6 cosine-weighted cones. The
  // cone count is a live uniform (loop bound stays constant; extra cones are skipped) so the
  // quality tier scales cost without recompiling.
  vec3 giCompute(vec3 worldPos, vec3 n) {
    vec3 startPos = worldPos + n * uGIVoxelSize; // push out one voxel to avoid self-occlusion
    vec3 t, b; giBasis(n, t, b);
    int count = int(uGIConeCount + 0.5);

    vec3 sum = giTraceCone(startPos, n);
    float wsum = 1.0;
    if (count >= 2) { sum += giTraceCone(startPos, normalize(n * 0.7 + t)) * 0.7; wsum += 0.7; }
    if (count >= 3) { sum += giTraceCone(startPos, normalize(n * 0.7 - t)) * 0.7; wsum += 0.7; }
    if (count >= 4) { sum += giTraceCone(startPos, normalize(n * 0.7 + b)) * 0.7; wsum += 0.7; }
    if (count >= 5) { sum += giTraceCone(startPos, normalize(n * 0.7 - b)) * 0.7; wsum += 0.7; }
    if (count >= 6) { sum += giTraceCone(startPos, normalize(n * 0.4 + t * 0.6 + b * 0.6)) * 0.5; wsum += 0.5; }
    return sum / wsum;
  }
`,
	wAe = `
  varying vec3 vWorldNormal;
`,
	TAe = `
  vWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
`,
	EAe = `
  if (uGIEnabled > 0.5) {
    // Volume-bounds cull: the GI volume is a small (~96-block) camera-relative box, so every
    // fragment beyond it has all its cone samples fall outside and return vec4(0.0) — giCompute
    // would trace coneCount×~8 trilinear taps purely to accumulate zero. Skip the whole bundle
    // for out-of-volume fragments (the dominant population at normal render distances). A couple
    // voxels of margin keeps a surface right at the boundary — whose inward-facing cones still
    // reach live voxels — from popping as the volume recenters (rebuildThreshold, ~8 blocks).
    vec3 giCoord = (vWorldPos - uGIOrigin) * uGIInvExtent;
    vec3 giMargin = uGIVoxelSize * 2.0 * uGIInvExtent;
    if (all(greaterThanEqual(giCoord, -giMargin)) && all(lessThanEqual(giCoord, vec3(1.0) + giMargin))) {
      vec3 giRadiance = giCompute(vWorldPos, normalize(vWorldNormal));
      vec3 giContribution = diffuseColor.rgb * giRadiance * uGIStrength * (0.4 + 0.6 * vLight.z);
      gl_FragColor.rgb += giContribution;
      // Debug: replace the lit colour with just the GI/emissive contribution to inspect it.
      if (uGIDebugView > 0.5) gl_FragColor.rgb = giRadiance;
    }
  }
`,
	uF = null;
function dF() {
	if (!uF) {
		let e = new Gn(new Uint8Array(4), 1, 1, 1);
		(e.format = lr),
			(e.type = Ln),
			(e.minFilter = bn),
			(e.magFilter = bn),
			(e.wrapS = e.wrapT = e.wrapR = _r),
			(e.needsUpdate = !0),
			(uF = e);
	}
	return uF;
}
function DAe() {
	return {
		uGITex: { value: dF() },
		uGIEnabled: { value: 0 },
		uGIStrength: { value: 1 },
		uGIOrigin: { value: new E() },
		uGIInvExtent: { value: new E(1, 1, 1) },
		uGIVoxelSize: { value: 1 },
		uGIConeCount: { value: 1 },
		uGIConeDistance: { value: 24 },
		uGIDebugView: { value: 0 },
	};
}
var OAe = `0.0009`,
	kAe = `
  // Gently sway foliage in the wind. World-space position keeps neighbouring plants in phase,
  // and the per-vertex 'wave' weight anchors each plant at its base while letting the tip move.
  if (wave > 0.001) {
    vec3 grassWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
    float wavePhase = grassWorldPos.x * 0.45 + grassWorldPos.z * 0.55;
    float wt = time * 0.045;
    float swayX = sin(wt + wavePhase) + 0.35 * sin(wt * 2.3 + wavePhase * 1.7);
    float swayZ = cos(wt * 0.85 + wavePhase * 1.2) + 0.35 * sin(wt * 1.9 + wavePhase * 0.8);
    // Slow gust modulation so the breeze swells and eases instead of looping flatly.
    float gust = 0.75 + 0.25 * sin(wt * 0.5 + grassWorldPos.x * 0.05 + grassWorldPos.z * 0.05);
    float amp = 0.09 * wave * gust;
    transformed.x += swayX * amp;
    transformed.z += swayZ * amp;
  }
`,
	AAe = `
  for (int i = 0; i < 8; i++) {
    if (i >= uHeldLightCount) break;
    float lvl = uHeldLightLevel[i];
    float range = lvl * 15.0; // reach in blocks, like the block's level
    float dist = distance(vWorldPos, uHeldLightPos[i]);
    float falloff = clamp(1.0 - dist / range, 0.0, 1.0);
    litLevel = max(litLevel, lvl * falloff * falloff);
  }
`,
	jAe = 12 / 15,
	MAe = [
		`uGITex`,
		`uGIEnabled`,
		`uGIStrength`,
		`uGIOrigin`,
		`uGIInvExtent`,
		`uGIVoxelSize`,
		`uGIConeCount`,
		`uGIConeDistance`,
		`uGIDebugView`,
	],
	fF = class e {
		static addEnchantedEffect(e, t, n = 16) {
			(e.userData = {
				time: { value: 0 },
				glintTexture: { value: t },
				size: { value: n },
			}),
				(e.onBeforeCompile = (t) => {
					(t.uniforms.time = e.userData.time),
						(t.uniforms.glintTexture = e.userData.glintTexture),
						(t.uniforms.size = e.userData.size),
						(t.fragmentShader =
							`
      uniform float time;
      uniform sampler2D glintTexture;
      uniform float size;
      ` + t.fragmentShader),
						(t.fragmentShader = t.fragmentShader.replace(
							`#include <dithering_fragment>`,
							`
        vec2 glintUV = vMapUv * size;
        glintUV.x += time * 0.1; // Control speed of glint animation
        vec4 glintColor = texture2D(glintTexture, glintUV);
        
        // Overlay glint effect
        float mixFactor = glintColor.a * 0.5; // Adjust this factor to control the visibility
        gl_FragColor.rgb = mix(gl_FragColor.rgb, glintColor.rgb, mixFactor);
        #include <dithering_fragment>
      `,
						));
				});
		}
		static worldFlags() {
			return {
				gi: T.globalIllumination.value !== `Off`,
				held: T.dynamicLighting.value,
				grass: T.grassWave.value,
			};
		}
		static KOqcUNLkufETdqIpsrbYlXrh(t) {
			(t.userData = {
				time: { value: 2 },
				uSunLight: { value: 1 },
				uAmbientLight: { value: EM },
				uSkyTint: { value: new E(1, 1, 1) },
				uBlockTint: { value: new Tn(1, 1, 1, 1) },
				uHasDamage: { value: 0 },
				uHeldLightCount: { value: 0 },
				uHeldLightPos: { value: Array.from({ length: 8 }, () => new E()) },
				uHeldLightLevel: { value: Array(8).fill(0) },
				...DAe(),
			}),
				(t.customProgramCacheKey = () => {
					let t = e.worldFlags();
					return `world_v5_${+!!t.gi}${+!!t.held}${+!!t.grass}`;
				}),
				(t.onBeforeCompile = (n) => {
					let r = e.worldFlags(),
						i = r.gi || r.held;
					if (
						((n.uniforms.time = t.userData.time),
						(n.uniforms.uSunLight = t.userData.uSunLight),
						(n.uniforms.uAmbientLight = t.userData.uAmbientLight),
						(n.uniforms.uHasDamage = t.userData.uHasDamage),
						(n.uniforms.uSkyTint = t.userData.uSkyTint),
						(n.uniforms.uBlockTint = t.userData.uBlockTint),
						r.held &&
							((n.uniforms.uHeldLightCount = t.userData.uHeldLightCount),
							(n.uniforms.uHeldLightPos = t.userData.uHeldLightPos),
							(n.uniforms.uHeldLightLevel = t.userData.uHeldLightLevel)),
						r.gi)
					)
						for (let e of MAe) n.uniforms[e] = t.userData[e];
					(n.vertexShader =
						`
        attribute vec2 animation; // x = number of frames, y = ticks to display each frame
        varying vec2 vAnimation;

        attribute vec2 overlayUV;
        varying vec2 vOverlayUV;

        // per-vertex voxel light: x = sky, y = block, z = ao * face-shade (all 0..1)
        attribute vec3 light;
        varying vec3 vLight;

        // Centroid-interpolated copy of the atlas UV. Under MSAA, an edge pixel's attributes are
        // interpolated at the pixel CENTRE, which can sit just outside the triangle — so the atlas
        // UV extrapolates past this block's tile and (with nearest filtering) samples the adjacent
        // tile, drawing a thin seam around every block face. The centroid qualifier forces
        // interpolation at a point known to lie inside the covered samples, keeping the UV within
        // the tile. With MSAA off there is a single sample at the centre, so this is identical to
        // the normal varying — it costs nothing and only matters when Antialiasing is enabled.
        centroid varying vec2 vCentroidMapUv;

        // Merged quads (mergeQuads.ts): xy = position inside the quad in atlas tiles, zw = the
        // quad's extent in tiles, signed by which corner this is (negative = the low side along the
        // face's first / second tangent axis). All zero on ordinary geometry, whose uv already
        // spans its tile.
        attribute vec4 tileUv;
        varying vec4 vTileUv;

        ${
					r.grass
						? `attribute float wave; // grass-wave strength (0 = anchored base, 1 = swaying tip)
        uniform float time;`
						: ``
				}
        ${i ? `varying vec3 vWorldPos; // world-space fragment position (held light / GI)` : ``}
        ${r.gi ? wAe : ``}
        ` + n.vertexShader),
						(n.vertexShader = n.vertexShader.replace(
							`#include <begin_vertex>`,
							`#include <begin_vertex>
        vAnimation = animation;
        vOverlayUV = ( mapTransform * vec3( overlayUV, 1 ) ).xy;
        vLight = light;
        // <uv_vertex> (which sets vMapUv) runs before <begin_vertex>, so vMapUv is ready here.
        vCentroidMapUv = vMapUv;
        vTileUv = vec4(tileUv.xy, abs(tileUv.zw));
        // A merged quad has neighbours' corners in the middle of its edges (T-junctions), and the
        // GPU rounds those apart by a sliver that sometimes shows as a speck of sky. Push each of
        // its corners outward along the face by a fraction of a pixel, so it laps its neighbours.
        // The distance grows with range, so it stays a fraction of a pixel near and far.
        if (abs(tileUv.z) > 0.5) {
          vec3 seamA = abs(normal.x) > 0.5 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 seamB = abs(normal.z) > 0.5 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0);
          float seamRange = distance((modelMatrix * vec4(transformed, 1.0)).xyz, cameraPosition);
          transformed += (seamA * sign(tileUv.z) + seamB * sign(tileUv.w)) * seamRange * ${OAe};
        }
        ${r.grass ? kAe : ``}
        ${i ? `vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz; // after any sway` : ``}
        ${r.gi ? TAe : ``}
        `,
						)),
						(n.fragmentShader =
							`
        uniform float time;
        uniform float uSunLight;
        uniform float uAmbientLight;
        uniform float uHasDamage;
        uniform vec3 uSkyTint;
        uniform vec4 uBlockTint;
        varying vec2 vAnimation;
        ${sF}
        varying vec2 vOverlayUV;
        varying vec3 vLight;
        // Centroid-interpolated atlas UV — avoids cross-tile bleeding (block seams) under MSAA.
        centroid varying vec2 vCentroidMapUv;
        varying vec4 vTileUv;
        ${lF}
        ${i ? `varying vec3 vWorldPos;` : ``}
        ${
					r.held
						? `uniform int uHeldLightCount;                       // live held lights this frame (0..8)
        uniform vec3 uHeldLightPos[8];   // world-space positions of held lights
        uniform float uHeldLightLevel[8]; // 0..1 (block-light 0..15 normalised) per light`
						: ``
				}
        ${r.gi ? CAe : ``}
        ` + n.fragmentShader),
						(n.fragmentShader = n.fragmentShader.replace(
							`#include <map_fragment>`,
							`
        #ifdef USE_MAP
        // The mining-crack overlay only exists while a block is being broken. When
        // nothing is damaged (uHasDamage == 0) the overlay texel is transparent and the
        // animated-map branch is always taken, so skip the overlay fetch entirely — the
        // result is identical but saves a texture sample on every terrain fragment. The
        // branch is on a uniform, so it stays coherent across the draw (no divergence).
        // A merged quad's uv is its tile's origin on every corner (see tileRepeatGlsl.ts).
        vec2 tileOffset = tileRepeatOffset(vTileUv);
        bool appliedOverlay = false;
        if (uHasDamage > 0.5) {
          vec4 overlay = texture2D(map, vOverlayUV + tileOffset);
          if (overlay.a > 0.9) {
            diffuseColor *= overlay;
            appliedOverlay = true;
          }
        }
        if (!appliedOverlay) {
          float frame = animationFrame(time, vAnimation);
          diffuseColor *= texture2D(map, vCentroidMapUv + tileOffset + vec2(0.0, ${-16 / wM} * frame));
        }
        #endif
        `,
						)),
						(n.fragmentShader = n.fragmentShader.replace(
							`#include <fog_fragment>`,
							`
        {
          vec3 skyLight = vLight.x * uSunLight * uSkyTint;
          // Block light level; held lights fold into it below.
          float litLevel = vLight.y;

          // Held ("dynamic") light: a torch/glowstone in hand adds a soft radial glow
          // centred on the player, folded into litLevel so it tonemaps like real block light.
          ${r.held ? AAe : ``}

          // Dim block light takes the warm tint; light near its source stays white. Sky and block
          // light combine per channel by max, so with both tints white this is the old scalar
          // max(sky, block).
          vec3 blockLight = litLevel * uBlockTint.w * mix(uBlockTint.rgb, vec3(1.0), litLevel * litLevel);
          vec3 brightness = (uAmbientLight + (1.0 - uAmbientLight) * max(skyLight, blockLight)) * vLight.z;
          gl_FragColor.rgb *= brightness;

          // Voxel GI: add soft indirect bounce / colour bleed on top of the direct lighting.
          // Purely additive, so it never darkens the scene and existing shadows stay intact.
          ${r.gi ? EAe : ``}
        }
        #include <fog_fragment>
        `,
						));
				});
		}
		static addWaterShader(e, t) {
			(e.customProgramCacheKey = () =>
				`water_shader_v54_${+!!T.waterShaders.value}`),
				(e.userData = {
					time: { value: 0 },
					sunDirection: { value: new E(0, 1, 0) },
					cameraSubmerged: { value: 0 },
					uSunLight: { value: 1 },
					uAmbientLight: { value: EM },
					uSkyTint: { value: new E(1, 1, 1) },
					uBlockTint: { value: new Tn(1, 1, 1, 1) },
					waterShadersEnabled: { value: 1 },
					waterTileOrigin: { value: new br() },
					tileSize: { value: new br(16 / CM, 16 / wM) },
					cameraDepthBelowSurface: { value: 0 },
					tSceneColor: { value: null },
					tSceneDepth: { value: null },
					tLinearViewZ: { value: null },
					reflectionNear: { value: 0.01 },
					reflectionFar: { value: 256 },
					reflectionResolution: { value: new br(1, 1) },
					reflectionViewProjectionMatrix: { value: new Vn() },
					reflectionViewMatrix: { value: new Vn() },
					reflectionViewMatrixInverse: { value: new Vn() },
					reflectionProjectionMatrixInverse: { value: new Vn() },
					reflectionEnabled: { value: 0 },
					uHeldLightCount: { value: 0 },
					uHeldLightPos: { value: Array.from({ length: 8 }, () => new E()) },
					uHeldLightLevel: { value: Array(8).fill(0) },
					...(t ?? {}),
				}),
				(e.onBeforeCompile = (t) => {
					let n = T.waterShaders.value
						? `#define USE_WATER_SHADERS
`
						: ``;
					(t.uniforms.time = e.userData.time),
						(t.uniforms.sunDirection = e.userData.sunDirection),
						(t.uniforms.cameraSubmerged = e.userData.cameraSubmerged),
						(t.uniforms.waterShadersEnabled = e.userData.waterShadersEnabled),
						(t.uniforms.waterTileOrigin = e.userData.waterTileOrigin),
						(t.uniforms.tileSize = e.userData.tileSize),
						(t.uniforms.cameraDepthBelowSurface =
							e.userData.cameraDepthBelowSurface);
					for (let n of [
						`tSceneColor`,
						`tSceneDepth`,
						`tLinearViewZ`,
						`reflectionNear`,
						`reflectionFar`,
						`reflectionResolution`,
						`reflectionViewProjectionMatrix`,
						`reflectionViewMatrix`,
						`reflectionViewMatrixInverse`,
						`reflectionProjectionMatrixInverse`,
						`reflectionEnabled`,
					])
						e.userData[n] && (t.uniforms[n] = e.userData[n]);
					(t.uniforms.uHeldLightCount = e.userData.uHeldLightCount),
						(t.uniforms.uHeldLightPos = e.userData.uHeldLightPos),
						(t.uniforms.uHeldLightLevel = e.userData.uHeldLightLevel),
						(t.uniforms.uSunLight = e.userData.uSunLight),
						(t.uniforms.uAmbientLight = e.userData.uAmbientLight),
						(t.uniforms.uSkyTint = e.userData.uSkyTint),
						(t.uniforms.uBlockTint = e.userData.uBlockTint),
						(t.vertexShader =
							n +
							`
        attribute vec2 animation;
        attribute float fluidKind;
        attribute float waveBlend;
        uniform float time;
        uniform float waterShadersEnabled;
        varying vec2 vAnimation;
        varying float vFluidKind;
        varying float vWaveBlend;
        varying vec3 vWorldPosition;
        varying vec3 vWorldNormal;
        varying vec2 vScreenUv;

        // per-vertex voxel light: x = sky, y = block, z = ao*face-shade (all 0..1). Sampled at
        // the fluid cell in FluidRenderer; combined with uSunLight in the fragment shader.
        attribute vec3 light;
        varying vec3 vLight;

        // Sun-shadow coordinate sampled at the FLAT water position (before the wave
        // displacement) so the shadow that lands on the surface holds still instead of
        // warping with the ripples. Only present when the sun is actually casting.
        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
        varying vec4 vFlatShadowCoord;
        #endif

        #ifdef USE_WATER_SHADERS
        float waterWaveHeight(vec2 p, float t, float kind) {
          float amp = kind < 0.5 ? 0.01 : (kind < 1.5 ? 0.045 : 0.03);
          float w = sin(p.x * 1.4 + p.y * 1.1 + t);
          w += sin(p.x * 2.3 - p.y * 1.6 + t * 1.15) * 0.5;
          w += cos(p.x * 0.8 + p.y * 2.0 + t * 0.9) * 0.35;
          return w * amp;
        }

        vec3 waterWaveNormal(vec2 p, float t, float kind) {
          float eps = 0.08;
          float h = waterWaveHeight(p, t, kind);
          float dhdx = (waterWaveHeight(p + vec2(eps, 0.0), t, kind) - h) / eps;
          float dhdz = (waterWaveHeight(p + vec2(0.0, eps), t, kind) - h) / eps;
          return normalize(vec3(-dhdx, 1.0, -dhdz));
        }
        #endif
        ` +
							t.vertexShader),
						(t.vertexShader = t.vertexShader.replace(
							`#include <begin_vertex>`,
							`#include <begin_vertex>
        vAnimation = animation;
        vFluidKind = fluidKind;
        vWaveBlend = waveBlend;
        vLight = light;

        vec3 displacedNormal = objectNormal;
        vec4 worldPos4 = modelMatrix * vec4(transformed, 1.0);

        // Wave displacement is a Water-Shaders-only feature (the wave helpers above are compiled
        // out of the cheap variant), so the whole block is gated. Without it the fluid stays flat.
        #ifdef USE_WATER_SHADERS
        vec2 worldXZ = worldPos4.xz;
        #ifdef USE_COLOR
        if (vColor.r < 0.5 && waterShadersEnabled > 0.5 && abs(fluidKind - 1.0) < 0.1 && waveBlend > 0.001) {
          float waveT = time * 0.12;
          float wave = waterWaveHeight(worldXZ, waveT, fluidKind) * waveBlend;
          transformed += objectNormal * wave;

          vec3 waveNormal = waterWaveNormal(worldXZ, waveT, fluidKind);
          displacedNormal = normalize(mix(objectNormal, waveNormal, abs(objectNormal.y) * 0.65 * waveBlend));
        } else if (vColor.r >= 0.5 && waterShadersEnabled > 0.5 && abs(fluidKind - 1.0) < 0.1 && waveBlend > 0.001) {
          // Lava: a slow, viscous molten undulation. Reuses the wave functions at the smallest
          // amplitude (kind 0) and a slower clock so it churns rather than ripples like water.
          float lavaWaveT = time * 0.04;
          float lavaWave = waterWaveHeight(worldXZ, lavaWaveT, 0.0) * waveBlend;
          transformed += objectNormal * lavaWave;
          vec3 lavaWaveNormal = waterWaveNormal(worldXZ, lavaWaveT, 0.0);
          displacedNormal = normalize(mix(objectNormal, lavaWaveNormal, abs(objectNormal.y) * 0.5 * waveBlend));
        }
        #endif
        #endif

        vWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * displacedNormal);
        vec4 waterClipPos = projectionMatrix * viewMatrix * vec4(vWorldPosition, 1.0);
        vScreenUv = waterClipPos.xy / waterClipPos.w * 0.5 + 0.5;

        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
        // Project the FLAT (un-rippled) world position into the sun's shadow map, with the
        // light's normal bias along the flat surface normal to avoid self-shadow acne.
        vec3 flatWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
        vec4 flatShadowPos = worldPos4 + vec4(flatWorldNormal * directionalLightShadows[0].shadowNormalBias, 0.0);
        vFlatShadowCoord = directionalShadowMatrix[0] * flatShadowPos;
        #endif
        `,
						)),
						(t.fragmentShader =
							n +
							`
        uniform float time;
        uniform vec3 sunDirection;
        uniform float cameraSubmerged;
        uniform float waterShadersEnabled;
        uniform vec2 waterTileOrigin;
        uniform vec2 tileSize;
        uniform sampler2D tSceneColor;
        uniform sampler2D tSceneDepth;
        uniform sampler2D tLinearViewZ;
        uniform float reflectionNear;
        uniform float reflectionFar;
        uniform vec2 reflectionResolution;
        // projection * view, composed once per frame on the CPU (SceneReflectionBuffer.capture) —
        // the raymarch loops below project a world point every iteration, and a mat4*mat4 per
        // iteration in-shader was pure waste.
        uniform mat4 reflectionViewProjectionMatrix;
        uniform mat4 reflectionViewMatrix;
        uniform mat4 reflectionViewMatrixInverse;
        uniform mat4 reflectionProjectionMatrixInverse;
        uniform float reflectionEnabled;
        uniform float cameraDepthBelowSurface;
        uniform int uHeldLightCount;                       // live held lights this frame (0..8)
        uniform vec3 uHeldLightPos[8];   // world-space positions of held lights
        uniform float uHeldLightLevel[8]; // 0..1 (block-light 0..15 normalised) per light
        uniform float uSunLight;       // day/night sky-light multiplier (0..1)
        uniform float uAmbientLight;   // cave/ambient floor so unlit water isn't pure black
        uniform vec3 uSkyTint;         // sky-light colour by time of day (white = off)
        uniform vec4 uBlockTint;       // rgb = warm colour of dim block light, w = gain
        varying vec2 vAnimation;
        ${sF}
        varying float vFluidKind;
        varying vec3 vWorldPosition;
        varying vec3 vWorldNormal;
        varying vec2 vScreenUv;
        varying vec3 vLight;

        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
        varying vec4 vFlatShadowCoord;
        #endif

        // All of the reflection / refraction / sun-visibility machinery below is Water-Shaders-only.
        // The cheap variant compiles none of it, so weak GPUs running plain water never carry these
        // raymarch loops and the register pressure they add.
        #ifdef USE_WATER_SHADERS
        vec2 clampSceneUv(vec2 uv) {
          vec2 halfTexel = 0.5 / reflectionResolution;
          return clamp(uv, halfTexel, vec2(1.0) - halfTexel);
        }

        // textureLod (explicit LOD 0), NOT texture2D: reflectionViewZ / worldPosFromDepth are
        // called from the traceScreenSpaceReflection / traceSunVisibility raymarch loops below,
        // which break on data-dependent conditions (non-uniform iteration count). An implicit-LOD
        // sample under non-uniform control flow has undefined screen-space derivatives — ANGLE/
        // Direct3D11 (Windows) flags it as "warning X3595: gradient instruction used in a loop with
        // varying iteration" and returns garbage, corrupting the reflections/refractions on that
        // backend while macOS/Metal looks fine. These are non-mipmapped render targets, so LOD 0 is
        // the identical texel.
        float reflectionViewZ(vec2 uv) {
          vec2 safeUv = clampSceneUv(uv);
          float linearDist = textureLod(tLinearViewZ, safeUv, 0.0).r;
          if (linearDist < reflectionFar - 1.0) {
            return -linearDist;
          }
          float d = textureLod(tSceneDepth, safeUv, 0.0).r;
          return (reflectionNear * reflectionFar) / ((reflectionFar - reflectionNear) * d - reflectionFar);
        }

        vec3 worldPosFromDepth(vec2 uv) {
          vec2 safeUv = clampSceneUv(uv);
          float depth = textureLod(tSceneDepth, safeUv, 0.0).r;
          vec4 clip = vec4(safeUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
          vec4 viewPos = reflectionProjectionMatrixInverse * clip;
          viewPos /= viewPos.w;
          vec4 worldPos = reflectionViewMatrixInverse * viewPos;
          return worldPos.xyz;
        }

        vec3 traceScreenSpaceReflection(vec3 worldPos, vec3 worldNormal, vec3 viewDir) {
          vec3 reflectDir = normalize(reflect(-viewDir, worldNormal));
          vec3 rayPos = worldPos + worldNormal * 0.05;
          float stepLen = 0.35;

          for (int i = 0; i < 20; i++) {
            rayPos += reflectDir * stepLen;
            stepLen *= 1.12;

            vec4 clipPos = reflectionViewProjectionMatrix * vec4(rayPos, 1.0);
            vec3 ndc = clipPos.xyz / clipPos.w;

            if (ndc.x < -1.0 || ndc.x > 1.0 || ndc.y < -1.0 || ndc.y > 1.0 || ndc.z < -1.0 || ndc.z > 1.0) {
              break;
            }

            vec2 sampleUv = ndc.xy * 0.5 + 0.5;
            float sceneViewZ = reflectionViewZ(sampleUv);
            float rayViewZ = (reflectionViewMatrix * vec4(rayPos, 1.0)).z;

            if (rayViewZ < sceneViewZ && sceneViewZ - rayViewZ < 2.0) {
              // textureLod: this sample is inside the SSR raymarch loop (varying iteration) — see
              // the reflectionViewZ note above on the D3D11 X3595 undefined-derivative issue.
              return textureLod(tSceneColor, clampSceneUv(sampleUv), 0.0).rgb;
            }
          }

          return vec3(-1.0);
        }

        float reflectionViewFade(float NdotV) {
          return smoothstep(0.02, 0.22, NdotV);
        }

        vec2 worldToScreenUv(vec3 worldPos) {
          vec4 clip = reflectionViewProjectionMatrix * vec4(worldPos, 1.0);
          return clip.xy / clip.w * 0.5 + 0.5;
        }

        float traceSunVisibility(vec3 worldPos, vec3 lightDir, vec3 normal) {
          if (lightDir.y <= 0.001) {
            return 0.0;
          }

          vec3 rayOrigin = worldPos + normal * 0.08;
          float traveled = 2.0;
          float stepLen = 1.5;

          for (int i = 0; i < 20; i++) {
            vec3 rayPos = rayOrigin + lightDir * traveled;
            traveled += stepLen;
            stepLen = min(stepLen * 1.12, 8.0);

            vec4 clipPos = reflectionViewProjectionMatrix * vec4(rayPos, 1.0);
            if (clipPos.w <= 0.0) {
              continue;
            }

            vec3 ndc = clipPos.xyz / clipPos.w;
            if (abs(ndc.x) > 1.02 || abs(ndc.y) > 1.02) {
              if (traveled > 12.0) {
                break;
              }
              continue;
            }

            vec2 sampleUv = clampSceneUv(ndc.xy * 0.5 + 0.5);
            float sceneViewZ = reflectionViewZ(sampleUv);
            float rayViewZ = (reflectionViewMatrix * vec4(rayPos, 1.0)).z;

            if (rayViewZ < sceneViewZ && sceneViewZ - rayViewZ < 3.0) {
              vec3 occluderWorld = worldPosFromDepth(sampleUv);
              vec3 offset = occluderWorld - worldPos;
              float projected = dot(offset, lightDir);

              if (projected > 1.0 && projected < traveled + 2.0) {
                float lateralSq = dot(offset, offset) - projected * projected;
                if (lateralSq < 16.0) {
                  return 0.0;
                }
              }
            }
          }

          return 1.0;
        }

        vec2 submergedRefractionUv(vec3 surfacePos, vec3 normal, vec3 viewDir, float NdotV) {
          vec2 surfaceUv = worldToScreenUv(surfacePos);
          vec3 intoWater = refract(-viewDir, normal, 1.0 / 1.33);
          if (dot(intoWater, intoWater) < 0.001) {
            return surfaceUv;
          }

          vec3 viewNormal = normalize((reflectionViewMatrix * vec4(normal, 0.0)).xyz);
          vec2 offset = viewNormal.xy * mix(0.12, 0.3, 1.0 - NdotV);
          vec2 worldRefractUv = worldToScreenUv(surfacePos + intoWater * 7.0);
          offset += (worldRefractUv - surfaceUv) * 1.4;

          float maxOffset = mix(0.12, 0.36, 1.0 - NdotV);
          float offsetLen = length(offset);
          if (offsetLen > maxOffset) {
            offset *= maxOffset / offsetLen;
          }

          vec2 sampleUv = surfaceUv + offset;
          if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
            return clampSceneUv(surfaceUv);
          }
          return sampleUv;
        }

        vec3 sampleSubmergedRefraction(vec2 sampleUv) {
          return texture2D(tSceneColor, clamp(sampleUv, 0.0, 1.0)).rgb;
        }

        float submergedViewDistance(vec2 sampleUv, vec3 surfacePos) {
          float depth = texture2D(tSceneDepth, sampleUv).r;
          if (depth >= 0.9999) {
            return 0.0;
          }
          vec4 clip = vec4(sampleUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
          vec4 viewPos = reflectionProjectionMatrixInverse * clip;
          viewPos /= viewPos.w;
          vec4 surfaceView = reflectionViewMatrix * vec4(surfacePos, 1.0);
          return max(length(viewPos.xyz) - length(surfaceView.xyz), 0.0);
        }

        // Depth-independent water tint + opacity. The water no longer darkens with depth in the
        // shader: the voxel light engine attenuates sky/block light through water, so the bottom seen
        // through the clear surface is already darker the deeper it is. This only gives the surface its
        // watery tint and a constant translucency.
        vec4 applyWaterTint(vec3 color) {
          vec3 waterTint = vec3(0.30, 0.52, 0.64);
          vec3 absorbed = mix(color, waterTint, 0.58);
          return vec4(absorbed, 0.72);
        }

        // skyExposure (0..1) is how much open sky this surface sees — 1 outdoors, 0 underground
        // (derived from the fluid cell's voxel sky light, see skyVis below). It gates every
        // sky/sun-driven term (sky reflection, the sun's mirror highlight + specular) so water
        // sealed away from the sky — cave pools — shows none of them and stops "reacting to
        // sunlight". The screen-space sunVisible trace can't reliably catch a stone ceiling, so
        // this voxel value is the authoritative gate.
        vec4 renderWaterColor(vec4 baseColor, float skyExposure) {
          vec2 shimmerUv = vWorldPosition.xz;
          if (abs(vWorldNormal.y) < 0.5) {
            shimmerUv = abs(vWorldNormal.x) > abs(vWorldNormal.z) ? vWorldPosition.zy : vWorldPosition.xy;
          }
          float shimmer = sin(shimmerUv.x * 2.5 + shimmerUv.y * 2.5 + time * 0.08)
                        * cos(shimmerUv.x * 1.5 - shimmerUv.y * 2.0 + time * 0.06);
          baseColor.rgb *= 1.0 + shimmer * 0.04;

          vec3 viewDir = normalize(cameraPosition - vWorldPosition);
          vec3 normal = normalize(vWorldNormal);
          float NdotV = clamp(dot(normal, viewDir), 0.0, 1.0);
          float F0 = 0.028;
          float fresnel = F0 + (1.0 - F0) * pow(1.0 - NdotV, 4.0);
          fresnel = mix(fresnel, pow(1.0 - NdotV, 1.6), smoothstep(0.5, 1.0, normal.y));

          vec3 lightDir = normalize(sunDirection);
          vec3 halfDir = normalize(lightDir + viewDir);
          float specular = pow(max(dot(normal, halfDir), 0.0), 72.0);

          vec3 deepColor = baseColor.rgb * vec3(0.22, 0.42, 0.58);
          vec3 shallowColor = baseColor.rgb * vec3(0.35, 0.58, 0.72);
          // Sky-blue reflection colour, faded out where the surface can't see the sky (caves).
          vec3 skyReflect = vec3(0.55, 0.75, 0.95) * skyExposure;
          float distToCamera = clamp(length(cameraPosition - vWorldPosition) / 48.0, 0.0, 1.0);
          vec3 waterBody = mix(shallowColor, deepColor, distToCamera);

          vec2 screenUv = clamp(vScreenUv, 0.0, 1.0);
          float screenEdgeMargin = min(screenUv.x, 1.0 - screenUv.x);
          float reflectionMask = reflectionViewFade(NdotV);
          float aboveWater = 1.0 - step(0.5, cameraSubmerged);
          float sunVisible = 1.0;
          // skyExposure > 0.0 gate: every consumer of sunVisible (the sun mirror highlight and the
          // surface specular) is also multiplied by skyExposure, so for cave water the whole 20-step
          // sun raymarch is skipped with an identical (zero) result.
          if (reflectionEnabled > 0.5 && aboveWater > 0.5 && lightDir.y > 0.001 && skyExposure > 0.0) {
            sunVisible = traceSunVisibility(vWorldPosition, lightDir, normal);
          }
          float seeThrough = smoothstep(0.05, 0.92, NdotV);

          vec3 transmitted = waterBody * mix(1.0, 0.28, aboveWater);
          if (reflectionEnabled > 0.5 && aboveWater > 0.5) {
            vec2 refractUv = submergedRefractionUv(vWorldPosition, normal, viewDir, NdotV);
            vec3 submerged = sampleSubmergedRefraction(refractUv);
            vec3 waterTint = mix(vec3(0.92, 0.97, 1.0), vec3(0.72, 0.88, 0.98), distToCamera * 0.35);
            vec3 refractedScene = submerged * waterTint;
            float refractMix = seeThrough * mix(0.65, 0.88, smoothstep(0.2, 0.85, normal.y));
            refractMix *= smoothstep(0.0, 0.08, screenEdgeMargin);
            transmitted = mix(transmitted, refractedScene, refractMix);
          }

          vec3 waterColor = transmitted;
          vec3 reflected = skyReflect;
          float sunReflect = pow(max(dot(reflect(-viewDir, normal), lightDir), 0.0), 64.0) * max(lightDir.y, 0.0) * skyExposure;
          // reflectionMask > 0.0 gate: 'reflected' is only ever blended in through
          // fresnel * 0.55 * reflectionMask below, so at grazing angles (mask == 0) the whole
          // 20-step SSR trace is skipped with an identical result.
          if (reflectionEnabled > 0.5 && reflectionMask > 0.0) {
            vec3 ssr = traceScreenSpaceReflection(vWorldPosition, normal, viewDir);
            if (ssr.x >= 0.0) {
              float ssrWeight = reflectionMask;
              reflected = mix(skyReflect, ssr, ssrWeight);
              reflected += vec3(1.0, 0.97, 0.88) * sunReflect * 4.2 * sunVisible;
            } else {
              reflected += vec3(1.0, 0.97, 0.88) * sunReflect * 10.5 * sunVisible;
            }
          } else {
            reflected += vec3(1.0, 0.97, 0.88) * sunReflect * 10.5 * sunVisible;
          }

          waterColor = mix(waterColor, reflected, fresnel * 0.55 * reflectionMask);
          float surfaceSpec = max(dot(normal, vec3(0.0, 1.0, 0.0)), 0.0);
          waterColor += vec3(1.0, 0.97, 0.9) * specular * (5.4 + fresnel * 1.8) * surfaceSpec * sunVisible * max(lightDir.y, 0.0) * skyExposure;

          // Single exit point with an initialized result. Multiple return
          // statements make ANGLE's HLSL translator emit an uninitialized
          // result temp, which trips fxc's X4000 ("use of potentially
          // uninitialized variable") warning.
          vec4 result = vec4(waterColor, mix(0.06, 0.14, smoothstep(0.25, 0.85, normal.y)));
          if (aboveWater > 0.5) {
            // Depth-independent tint + translucency, no murk. Deeper water reads darker only because
            // the voxel-lit bottom seen through the clear surface is darker.
            vec4 tinted = applyWaterTint(waterColor);
            float surfaceAlpha = 0.68;
            result = vec4(tinted.rgb, mix(surfaceAlpha, min(surfaceAlpha + 0.03, 0.99), fresnel * 0.5));
          }

          return result;
        }
        #endif
        ` +
							t.fragmentShader),
						(t.fragmentShader = t.fragmentShader.replace(
							`#include <map_fragment>`,
							`
        #ifdef USE_MAP
        float frame = animationFrame(time, vAnimation);
        vec2 frameOffset = vec2(0.0, ${-16 / wM} * frame);

        vec2 waveUv = vMapUv + frameOffset;

        vec4 texColor = texture2D(map, waveUv);
        diffuseColor *= texColor;
        #endif
        `,
						)),
						(t.fragmentShader = t.fragmentShader.replace(
							`#include <opaque_fragment>`,
							`
        // "Open sky" gate for fluids. Sky light is 15 only where the surface can see straight up
        // to the sky; a cave or overhang attenuates it well below 15, and the sun's horizontal
        // position / time of day never changes the stored value. Mapping the top of that range to
        // 0..1 yields a clean "is this water under open sky" factor — 1 outdoors, 0 underground —
        // which drives both the day/night response and the sky/sun reflections. Cave water then
        // ignores the sun entirely and is lit by block light alone.
        float skyVis = smoothstep(0.7, 0.97, clamp(vLight.x / ${jAe}, 0.0, 1.0));
        #ifdef USE_WATER_SHADERS
        float isWater = step(vColor.r, 0.49) * step(0.5, waterShadersEnabled);
        if (isWater > 0.5) {
          // skyVis gates the sky/sun reflections so underground water doesn't reflect a sun it can't see.
          vec4 waterColor = renderWaterColor(diffuseColor, skyVis);

          // Cast the sun's shadow onto the water surface. getShadow() and the shadow
          // uniforms are compiled in whenever the sun is casting (USE_SHADOWMAP), so this
          // is gated on that. vFlatShadowCoord uses the pre-wave position, so the shadow
          // keeps its shape rather than swimming with the ripples. Darken toward — but
          // never to — black so shaded water still reads as water.
          //
          // Arg order matches three's getShadow as of r184: (sampler2DShadow shadowMap,
          // vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius,
          // vec4 shadowCoord). The 0.158 -> 0.184 upgrade switched directionalShadowMap to a
          // hardware sampler2DShadow and inserted shadowIntensity as the 3rd arg; the old
          // 5-arg form (no shadowIntensity) no longer resolves, so the fragment shader fails
          // to compile whenever the sun is casting shadows.
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
          float sunShadow = getShadow(
            directionalShadowMap[0],
            directionalLightShadows[0].shadowMapSize,
            directionalLightShadows[0].shadowIntensity,
            directionalLightShadows[0].shadowBias,
            directionalLightShadows[0].shadowRadius,
            vFlatShadowCoord
          );
          waterColor.rgb *= 1.0 - (1.0 - sunShadow) * 0.5;
          #endif

          gl_FragColor = waterColor;
        } else {
          #ifdef OPAQUE
          diffuseColor.a = 1.0;
          #endif

          #ifdef USE_TRANSMISSION
          diffuseColor.a *= material.transmissionAlpha;
          #endif

          gl_FragColor = vec4( outgoingLight, diffuseColor.a );
        }
        #else
        // Cheap fluid variant (Water Shaders off): plain translucent surface, no reflections.
        #ifdef OPAQUE
        diffuseColor.a = 1.0;
        #endif

        #ifdef USE_TRANSMISSION
        diffuseColor.a *= material.transmissionAlpha;
        #endif

        gl_FragColor = vec4( outgoingLight, diffuseColor.a );
        #endif

        // Voxel lighting: darken the fluid surface for the day/night cycle, caves and shadow
        // using the per-vertex sky/block light sampled at the fluid cell. The day/night sun only
        // reaches water under open sky (skyVis), so cave water falls back to its block light plus
        // the ambient floor and no longer brightens or dims with the sun. Block light is
        // independent and uAmbientLight is the floor so unlit water still reads. Applied to both
        // the shaded-water and plain-fluid paths, but gated on water (vColor.r < 0.49) so lava —
        // a light emitter — stays full-bright.
        if (vColor.r < 0.49) {
          vec3 fluidSkyLight = skyVis * uSunLight * uSkyTint;
          vec3 fluidBlockLight = vLight.y * uBlockTint.w * mix(uBlockTint.rgb, vec3(1.0), vLight.y * vLight.y);
          gl_FragColor.rgb *= uAmbientLight + (1.0 - uAmbientLight) * max(fluidSkyLight, fluidBlockLight);
        }

        // Lava: a subtle molten sheen on top of the (full-bright) lava colour — a soft sun
        // specular (overworld only; the Nether has no sun so it's ~0) plus a fresnel rim that
        // shimmers as the wave-perturbed normal moves, giving lava a water-like reflective
        // quality. Purely additive highlights, so lava is never darkened. Water-Shaders-only.
        #ifdef USE_WATER_SHADERS
        if (vColor.r >= 0.5 && waterShadersEnabled > 0.5) {
          vec3 lavaN = normalize(vWorldNormal);
          vec3 lavaView = normalize(cameraPosition - vWorldPosition);
          float lavaFres = pow(1.0 - max(dot(lavaN, lavaView), 0.0), 3.0);
          vec3 lavaLightDir = normalize(sunDirection);
          vec3 lavaHalf = normalize(lavaLightDir + lavaView);
          float lavaSpec = pow(max(dot(lavaN, lavaHalf), 0.0), 24.0) * max(lavaLightDir.y, 0.0);
          gl_FragColor.rgb += vec3(1.0, 0.75, 0.35) * lavaSpec * 0.6;
          gl_FragColor.rgb *= 1.0 + lavaFres * 0.18;
        }
        #endif

        // Held ("dynamic") light: brighten water near any held torch/glowstone with the same
        // radial falloff the terrain uses. Proportional so it keeps the water's hue, plus a tiny
        // floor so pitch-black water still catches a faint glow. Applied after both the
        // shaded-water and plain-fluid paths so it shows regardless of Water Shaders. Takes the
        // brightest of the live lights (a max-blend, matching the terrain) so several torches
        // near one another don't compound into an over-bright patch.
        float held = 0.0;
        for (int i = 0; i < 8; i++) {
          if (i >= uHeldLightCount) break;
          float lvl = uHeldLightLevel[i];
          float heldRange = lvl * 15.0;
          float heldDist = distance(vWorldPosition, uHeldLightPos[i]);
          float heldFalloff = clamp(1.0 - heldDist / heldRange, 0.0, 1.0);
          held = max(held, lvl * heldFalloff * heldFalloff);
        }
        if (held > 0.0) {
          gl_FragColor.rgb += gl_FragColor.rgb * held + held * 0.06;
        }
        `,
						));
				});
		}
	},
	pF = (e) => ({
		icon: `textures/spear/${e}.png`,
		inHand: `textures/spear/${e}_in_hand.png`,
	}),
	mF = {
		mace: { icon: `textures/mace.png` },
		wooden_spear: pF(`wooden_spear`),
		stone_spear: pF(`stone_spear`),
		iron_spear: pF(`iron_spear`),
		golden_spear: pF(`golden_spear`),
		diamond_spear: pF(`diamond_spear`),
		infernium_spear: pF(`infernium_spear`),
	};
function hF(e) {
	return mF[e] ?? null;
}
function NAe(e) {
	return hF(e)?.icon ?? null;
}
function gF(e) {
	return hF(e) != null;
}
var _F = new Map(),
	vF = new Map();
function yF(e) {
	let t = _F.get(e);
	if (t) return Promise.resolve(t);
	let n = vF.get(e);
	return (
		n ||
			((n = new Promise((t, n) => {
				let r = new Image();
				(r.onload = () => {
					_F.set(e, r), t(r);
				}),
					(r.onerror = (e) => n(e)),
					(r.src = e);
			}).finally(() => vF.delete(e))),
			vF.set(e, n)),
		n
	);
}
function PAe(e) {
	let t = hF(e);
	return t
		? _F.get(t.icon) ||
				(yF(t.icon).catch((e) =>
					S.warn(`Failed to load standalone item texture ${t.icon}`, e),
				),
				null)
		: null;
}
var bF = new Map(),
	xF = new Set(),
	SF = [],
	FAe = 1,
	CF = null;
function IAe() {
	return (
		CF ||
			((CF = new Cr().load(`textures/misc/enchanted_item_glint.png`)),
			(CF.wrapS = Jn),
			(CF.wrapT = Jn)),
		CF
	);
}
function LAe() {
	for (let e of SF) e.userData?.time && (e.userData.time.value += 0.1);
}
function wF(e, t) {
	bF.has(e) || (bF.set(e, t), SF.push(t.materialEnchanted));
}
function TF(e) {
	let t = document.createElement(`canvas`);
	(t.width = e.width), (t.height = e.height);
	let n = t.getContext(`2d`, { willReadFrequently: !0 });
	if (!n) return null;
	(n.imageSmoothingEnabled = !1), n.drawImage(e, 0, 0);
	let r = n.getImageData(0, 0, e.width, e.height).data,
		i = new vr(e);
	(i.minFilter = Fn),
		(i.magFilter = Fn),
		(i.colorSpace = Bn),
		(i.generateMipmaps = !1),
		(i.needsUpdate = !0);
	let a = {
			map: i,
			transparent: !0,
			depthWrite: !0,
			alphaTest: 0.1,
			vertexColors: !0,
		},
		o = new On(a),
		s = new On(a);
	return (
		fF.addEnchantedEffect(s, IAe(), FAe),
		{
			pixels: r,
			width: e.width,
			height: e.height,
			material: o,
			materialEnchanted: s,
		}
	);
}
function EF(e) {
	let t = bF.get(e);
	if (t) return t;
	let n = hF(e);
	return (
		n &&
			(xF.has(e) ||
				(xF.add(e),
				yF(n.inHand ?? n.icon)
					.then((t) => {
						let n = TF(t);
						n && wF(e, n);
					})
					.catch((e) =>
						S.warn(
							`Failed to load standalone item texture ${n.inHand ?? n.icon}`,
							e,
						),
					)
					.finally(() => xF.delete(e)))),
		null
	);
}
async function RAe() {
	await Promise.all(
		Object.entries(mF).map(async ([e, t]) => {
			try {
				await yF(t.icon);
				let n = TF(await yF(t.inHand ?? t.icon));
				n && wF(e, n);
			} catch (e) {
				S.warn(`Failed to preload standalone item texture ${t.icon}`, e);
			}
		}),
	);
}
var zAe = new Set([`fishing_rod`, `fishing_rod_cast`]),
	DF = new Map(),
	OF = null;
function kF(e, t) {
	Y.spritesheetPixels !== OF && (DF.clear(), (OF = Y.spritesheetPixels));
	let n = DF.get(e);
	return (
		n || ((n = t()), (n.userData.sharedItemGeometry = !0), DF.set(e, n)), n
	);
}
function AF(e, t) {
	e.geometry !== t &&
		(e.geometry.userData.sharedItemGeometry || e.geometry.dispose(),
		(e.geometry = t));
}
var jF = new WeakMap();
function BAe(e, t, n) {
	let r = Y.atlasScale,
		i = Math.round(n.x * 16 * r) + e,
		a = Math.round(n.y * 16 * r) + t;
	if (i < 0 || a < 0 || i >= Y.atlasWidth || a >= Y.atlasHeight) return 0;
	let o = (i + a * Y.atlasWidth) * 4;
	return Y.spritesheetPixels[o + 3];
}
function VAe(e) {
	let t = 0;
	if (typeof e == `string`) t = qN(e);
	else {
		let n = e instanceof U ? e.item : e;
		(t = KN(n.getBlockForm())), t === 0 && (t = qN(n.name));
	}
	return t / 15;
}
var MF = class extends J {
		enchanted;
		constructor(e, t = 1, n, r = !1) {
			super(), (this.enchanted = r);
			let i,
				a = e instanceof U ? e.item : e instanceof Wu ? e : null,
				o = a ? a.name : typeof e == `string` ? e : null;
			(i =
				a instanceof Xg
					? this.getHeadMesh(e, t, n)
					: o != null && gF(o) && EF(o)
						? this.getStandaloneItemMesh(EF(o), t, n)
						: e instanceof U && e.item.isItemBlock() && e.item.drawAsBlock()
							? this.getBlockMesh(e.item.block, t, n)
							: this.getItemMesh(e, t, n)),
				i && this.add(i);
			let s = i ?? n;
			s && (s.userData.bloomStrength = VAe(e)),
				(this.matrixAutoUpdate = !0),
				(this.matrixWorldAutoUpdate = !0);
		}
		getItemMesh(e, t, n) {
			let r;
			r =
				e instanceof U
					? e.item.getRenderLayers(e)
					: e instanceof Wu
						? e.getRenderLayers(new U(e))
						: [{ texture: e }];
			let i = { r: 255, g: 255, b: 255 };
			if (e instanceof U)
				if (e.item.isItemBlock())
					i = e.item.block.colorMultiplier(e.item.block.defaultState);
				else {
					let t = Fe(e.data.color);
					t != null &&
						(i = { r: (t >> 16) & 255, g: (t >> 8) & 255, b: t & 255 });
				}
			let a = kF(
					`item|` +
						t +
						`|` +
						i.r +
						`,` +
						i.g +
						`,` +
						i.b +
						`|` +
						r.map((e) => e.texture + `:` + (e.tint ?? ``)).join(`,`),
					() => this.buildItemGeometry(r, i, t),
				),
				o = this.enchanted ? Y.materialEnchanted : Y.material;
			if (n) AF(n, a), (n.material = o);
			else return new Dn(a, o);
		}
		buildItemGeometry(e, t, n) {
			let r = { positions: [], normals: [], indices: [], uvs: [], colors: [] },
				i = n / 16,
				a = Y.atlasScale;
			for (let n = 0; n < e.length; ++n) {
				let o = e[n],
					s = eN(o.texture),
					c = Math.max(1, Math.round(s.size * a)),
					l = 1 / a,
					u = (i / (s.size / 16)) * l,
					d = c / 2,
					f =
						o.tint == null
							? t
							: {
									r: (o.tint >> 16) & 255,
									g: (o.tint >> 8) & 255,
									b: o.tint & 255,
								},
					p = n * i * 0.1,
					m = zAe.has(o.texture),
					h = (e) => (m ? c - 1 - e : e),
					g = (e, t) =>
						e >= 0 && t >= 0 && e < c && t < c && BAe(h(e), t, s) !== 0;
				for (let e = 0; e < c; ++e)
					for (let t = 0; t < c; ++t)
						if (g(e, t))
							for (let { dir: n, corners: a } of Ex.faces) {
								if (n[2] === 0 && g(e + n[0], t - n[1])) continue;
								let o = r.positions.length / 3;
								for (let { pos: o, uv: h } of a) {
									let a = o[0] + e - d,
										g = o[1] - t + d,
										_ = o[2] - 0.5;
									r.positions.push(a * u, g * u, _ * i + p),
										r.normals.push(...n),
										r.colors.push(f.r, f.g, f.b, 255);
									let v = m ? c - e - h[0] : e + h[0],
										y = s.x * 16 + v * l,
										b = s.y * 16 + (t + 1 - h[1]) * l;
									r.uvs.push(y / CM, 1 - b / wM);
								}
								r.indices.push(o, o + 1, o + 2, o + 2, o + 1, o + 3);
							}
			}
			return J.setGeometry(r);
		}
		getStandaloneItemMesh(e, t, n) {
			let r = jF.get(e);
			r || jF.set(e, (r = new Map()));
			let i = r.get(t);
			i ||
				((i = this.buildStandaloneItemGeometry(e, t)),
				(i.userData.sharedItemGeometry = !0),
				r.set(t, i));
			let a = this.enchanted ? e.materialEnchanted : e.material;
			if (n) AF(n, i), (n.material = a);
			else return new Dn(i, a);
		}
		buildStandaloneItemGeometry(e, t) {
			let n = { positions: [], normals: [], indices: [], uvs: [], colors: [] },
				{ pixels: r, width: i, height: a } = e,
				o = t / 16,
				s = o / (i / 16),
				c = i / 2,
				l = (e, t) =>
					e >= 0 && t >= 0 && e < i && t < a && r[(e + t * i) * 4 + 3] !== 0;
			for (let e = 0; e < i; ++e)
				for (let t = 0; t < a; ++t)
					if (l(e, t))
						for (let { dir: r, corners: u } of Ex.faces) {
							if (r[2] === 0 && l(e + r[0], t - r[1])) continue;
							let d = n.positions.length / 3;
							for (let { pos: l, uv: d } of u) {
								let u = l[0] + e - c,
									f = l[1] - t + c,
									p = l[2] - 0.5;
								n.positions.push(u * s, f * s, p * o),
									n.normals.push(...r),
									n.colors.push(255, 255, 255, 255);
								let m = (e + d[0]) / i,
									h = (t + 1 - d[1]) / a;
								n.uvs.push(m, 1 - h);
							}
							n.indices.push(d, d + 1, d + 2, d + 2, d + 1, d + 3);
						}
			return J.setGeometry(n);
		}
		getHeadMesh(e, t, n) {
			let r = e instanceof U ? oF(e) : `bob`;
			this.skinName = r;
			let i = Y.skinManager;
			i.hasSkin(r) || i.downloadSkin(r).catch(() => void 0);
			let a = i.getSkin(r),
				o = a.atlasMat;
			if (!o?.map?.image) return;
			(this.parts.head = J.addBox(0, 0, 8, 8, 8)),
				(this.parts.head2 = J.addBox(32, 0, 8, 8, 8));
			let s = a.ratio || 1,
				c = [],
				l = [],
				u = [],
				d = [],
				f = t;
			this.generateGeometry(`head`, o, c, l, u, d, s, !1, f, f, f);
			let p = (8.5 / 8) * t;
			this.generateGeometry(`head2`, o, c, l, u, d, s, !1, p, p, p);
			let m = J.setGeometry(
				{ positions: c, normals: l, uvs: u, indices: d },
				n,
			);
			if (!n) return new Dn(m, o);
			n.material = o;
		}
		getBlockMesh(e, t = 1, n) {
			let r = kF(`block|` + e.name + `|` + t, () => {
				let n = e.getInventoryModel();
				return J.setGeometry(J.getGeometryData(n, e, t));
			});
			if (n) AF(n, r), (n.material = Y.materialTransparent);
			else return new Dn(r, Y.materialTransparent);
		}
	},
	NF = 8,
	HAe = class extends J {};
async function UAe(e) {
	let t = Y.skinManager,
		n = e || `bob`;
	if (!t.hasSkin(n))
		try {
			await t.downloadSkin(n);
		} catch {}
	let r = t.getSkin(n),
		i = r.atlasMat;
	if (!i?.map?.image) return null;
	let a = new HAe();
	(a.skinName = n),
		(a.parts.head = J.addBox(0, 0, NF, NF, NF)),
		(a.parts.hat = J.addBox(32, 0, NF, NF, NF));
	let o = r.ratio || 1,
		s = [],
		c = [],
		l = [],
		u = [],
		d = 8.5 / 16,
		f = 9 / 16;
	return (
		a.generateGeometry(`head`, i, s, c, l, u, o, !1, d, d, d),
		a.generateGeometry(`hat`, i, s, c, l, u, o, !1, f, f, f),
		new Dn(J.setGeometry({ positions: s, normals: c, uvs: l, indices: u }), i)
	);
}
function WAe() {
	let e = G.carved_pumpkin,
		t = new V(e.name),
		n = J.getGeometryData(t, e, 0.5625),
		r = J.setGeometry(n);
	return (
		r.translate(-0.5625 / 2, -0.5625 / 2, -0.5625 / 2),
		new Dn(r, Y.materialTransparent)
	);
}
function GAe(e) {
	return !!e && e.getItem()?.name === `player_head`;
}
function KAe(e) {
	return !!e && e.getItem()?.name === `carved_pumpkin`;
}
var PF = class extends J {
		skin;
		foldHead;
		parts = {
			boots: {
				uvs: [
					[0, 0, 0, 0],
					[8, 16, 4, 4],
					[4, 26, 4, 6],
					[12, 26, 4, 6],
					[0, 26, 4, 6],
					[8, 26, 4, 6],
				],
				width: 4,
				height: 6,
				depth: 4,
			},
		};
		materialCache = new Map();
		cachedArmorVersion = -1;
		skinLoaded = Promise.resolve();
		get sharesHeadDraw() {
			return !1;
		}
		constructor(e, t = ``, n = !1) {
			super(),
				(this.skin = t),
				(this.foldHead = n),
				t &&
					((this.skinName = t),
					(this.parts.head = J.addBox(0, 0, 8, 8, 8)),
					(this.parts.head2 = J.addBox(32, 0, 8, 8, 8)),
					(this.parts.torso = J.addBox(16, 16, 8, 12, 4)),
					(this.parts.torso2 = J.addBox(12, 32, 8, 12, 4)),
					(this.parts.leftArmTop = J.addBoxHalves(32, 48, 4, 12, 4)[0]),
					(this.parts.leftArmBottom = J.addBoxHalves(32, 48, 4, 12, 4)[1]),
					(this.parts.rightArm = J.addBox(40, 16, 4, 12, 4)),
					(this.parts.rightArmSlim = J.addBox(40, 16, 3, 12, 4)),
					(this.parts.rightArmTop = J.addBoxHalves(40, 16, 4, 12, 4)[0]),
					(this.parts.rightArmBottom = J.addBoxHalves(40, 16, 4, 12, 4)[1]),
					(this.parts.leftArmTop2 = J.addBoxHalves(48, 48, 4, 12, 4)[0]),
					(this.parts.leftArmBottom2 = J.addBoxHalves(48, 48, 4, 12, 4)[1]),
					(this.parts.rightArmTop2 = J.addBoxHalves(40, 32, 4, 12, 4)[0]),
					(this.parts.rightArmBottom2 = J.addBoxHalves(40, 32, 4, 12, 4)[1]),
					(this.parts.leftArmTopSlim = J.addBoxHalves(32, 48, 3, 12, 4)[0]),
					(this.parts.rightArmTopSlim = J.addBoxHalves(40, 16, 3, 12, 4)[0]),
					(this.parts.leftArmTopSlim2 = J.addBoxHalves(48, 48, 3, 12, 4)[0]),
					(this.parts.rightArmTopSlim2 = J.addBoxHalves(40, 32, 3, 12, 4)[0]),
					(this.parts.leftArmBottomSlim = J.addBoxHalves(32, 48, 3, 12, 4)[1]),
					(this.parts.rightArmBottomSlim = J.addBoxHalves(40, 16, 3, 12, 4)[1]),
					(this.parts.leftArmBottomSlim2 = J.addBoxHalves(48, 48, 3, 12, 4)[1]),
					(this.parts.rightArmBottomSlim2 = J.addBoxHalves(
						40,
						32,
						3,
						12,
						4,
					)[1]),
					(this.parts.armPlates = J.addBox(40, 16, 4, 4, 4)),
					(this.parts.leftLegTop = J.addBoxHalves(16, 48, 4, 12, 4)[0]),
					(this.parts.rightLegTop = J.addBoxHalves(0, 16, 4, 12, 4)[0]),
					(this.parts.leftLegTop2 = J.addBoxHalves(0, 48, 4, 12, 4)[0]),
					(this.parts.rightLegTop2 = J.addBoxHalves(0, 32, 4, 12, 4)[0]),
					(this.parts.leftLegBottom = J.addBoxHalves(16, 48, 4, 12, 4)[1]),
					(this.parts.rightLegBottom = J.addBoxHalves(0, 16, 4, 12, 4)[1]),
					(this.parts.leftLegBottom2 = J.addBoxHalves(0, 48, 4, 12, 4)[1]),
					(this.parts.rightLegBottom2 = J.addBoxHalves(0, 32, 4, 12, 4)[1]),
					(this.parts.leggingsWaist = J.addBox(16, 23, 8, 5, 4)),
					(this.parts.leggingsTop = J.addBoxHalves(0, 16, 4, 9, 4)[0]),
					(this.parts.leggingsBottom = J.addBoxHalves(0, 16, 4, 9, 4)[1]),
					this.init(e, t));
		}
		async init(e, t) {
			this.clear(),
				Y.skinManager.hasSkin(t) ||
					((this.skinLoaded = Y.skinManager.downloadSkin(t)),
					await this.skinLoaded),
				this.addAdjustments(e),
				this.addBodyParts(e),
				this.assembleBody(e),
				this.setArmor(e),
				e.skeleton.scale.set(0.95, 0.95, 0.95);
		}
		generateGeometry(e, t, n, r, i, a, o, s = !1) {
			let c = 1 / 16,
				l = s ? this.parts[e].width * c + c : this.parts[e].width * c,
				u = s ? this.parts[e].height * c + c : this.parts[e].height * c,
				d = s ? this.parts[e].depth * c + c : this.parts[e].depth * c;
			e.includes(`2`) && ((l += 0.4 * c), (u += 0.4 * c), (d += 0.4 * c)),
				e.includes(`leggings`) &&
					((l -= 0.1 * c), (u -= 0.1 * c), (d -= 0.1 * c)),
				super.generateGeometry(e, t, n, r, i, a, o, s, l, u, d);
		}
		initMesh(e) {
			let t = this.skin,
				n = Y.skinManager,
				r = `atlasMat`;
			e.includes(`leggings`) && (r = `atlasMat2`);
			let i = n.getSkin(t);
			(i.compact || t == `zombie` || t == `zombie_cowman`) &&
				(e = e.replace(`left`, `right`));
			let a = i.ratio || 1,
				o = i[r];
			i.skinny && e.includes(`Arm`) && (e += `Slim`);
			let s = [],
				c = [],
				l = [],
				u = [];
			this.generateGeometry(e, o, s, c, l, u, a),
				e + `2` in this.parts &&
					this.generateGeometry(e + `2`, o, s, c, l, u, a);
			let d = J.setGeometry({ positions: s, normals: c, uvs: l, indices: u });
			return (
				o && o.transparent && ((o.transparent = !1), (o.needsUpdate = !0)),
				new Dn(d, o)
			);
		}
		initArmorMesh(e) {
			let t = Y.skinManager,
				n = `atlasMat`;
			e.includes(`leggings`) && (n = `atlasMat2`);
			let r = t.HMRdtPFN(new U(W.leather_helmet))[n],
				i = r?.map?.image ? r.map.image.width / 64 : 1,
				a = [],
				o = [],
				s = [],
				c = [];
			return (
				this.generateGeometry(e, r, a, o, s, c, i, !0),
				new Dn(
					J.setGeometry({ positions: a, normals: o, uvs: s, indices: c }),
					r,
				)
			);
		}
		clearArmor(e) {
			for (let t in e.armorMesh) e.armorMesh[t].visible = !1;
			for (let t in e.wornGeometry)
				for (let n of e.wornGeometry[t].groups) n.visible = !1;
			if (!(e.entity instanceof pg && e.entity.isSpectator()))
				for (let t in e.meshes) t.includes(`Leg`) && (e.meshes[t].visible = !0);
		}
		captureDeathArmor(e, t) {
			let n = e.entity,
				r = ((Z.id === n.id ? Z : n).getHealth?.() ?? 1) > 0,
				i = t.slice(0, 4),
				a = i.some((e) => e?.item instanceof Cf);
			(r || a) &&
				(e.deathArmorSnapshot = i.map((e) => (e ? e.clone() : void 0)));
		}
		setArmor(e, t, n = !1) {
			if (!e) return;
			if (e.skinnedArmor) {
				this.setArmorSkinned(e, t, n);
				return;
			}
			this.clearArmor(e);
			let r = e.entity,
				i =
					t ??
					(Z.id === r.id || e.fakePlayer ? Z.getInventory() : r.getInventory()),
				a = [`helmet`, `chestplate`, `leggings`, `boots`];
			t || this.captureDeathArmor(e, i);
			for (let t in e.meshes)
				((i[2] && t.includes(`LegTop`)) || (i[3] && t.includes(`LegBottom`))) &&
					(e.meshes[t].visible = !1);
			a.forEach((t, n) => {
				let r = i[n],
					a = r?.item instanceof Cf;
				a && !this.wornAsItem(r) && this.applyArmorMaterial(e, r, t),
					this.applyWornGeometry(e, a ? r : void 0, !1, t);
			});
		}
		setArmorSkinned(e, t, n = !1) {
			let r = e.skinnedArmor;
			if (!r) return;
			let i = e.lodArmor,
				a = e.entity,
				o = n ? !1 : e.lodFar,
				s =
					t ??
					(Z.id === a.id || e.fakePlayer ? Z.getInventory() : a.getInventory()),
				c = [`helmet`, `chestplate`, `leggings`, `boots`],
				l = n ? !1 : a instanceof pg && a.isSpectator();
			t || this.captureDeathArmor(e, s);
			let u = GAe(s[0]),
				d = KAe(s[0]);
			c.forEach((e, t) => {
				let n = r[e],
					a = i?.[e],
					c = s[t],
					f =
						(e === `helmet` && (u || d)) || this.wornAsItem(c)
							? void 0
							: c?.item instanceof Cf
								? c
								: void 0,
					p = f ? this.resolveArmorMaterial(f, e) : void 0;
				n &&
					(p && (n.material = p),
					(n.userData._armorMaterial = p),
					(n.userData._equipped = !!f),
					(n.visible = !!f && !o && !l)),
					a &&
						(p && (a.material = p),
						(a.userData._armorMaterial = p),
						(a.userData._equipped = !!f),
						(a.visible = !!f && o && !l));
			}),
				$N(r),
				$N(i),
				c.forEach((t, n) => {
					let r = s[n];
					this.applyWornGeometry(e, r?.item instanceof Cf ? r : void 0, l, t);
				}),
				this.applyPlayerHeadHelmet(e, u && !l ? (s[0] ?? null) : null),
				this.applyPumpkinHelmet(e, d && !l);
		}
		applyPlayerHeadHelmet(e, t) {
			if (!t) {
				e.playerHeadMesh && (e.playerHeadMesh.visible = !1),
					(e.playerHeadSkin = void 0);
				return;
			}
			let n = e.entity,
				r =
					t.data?.skinOwner ||
					(n instanceof pg ? n.profile?.cosmetics?.skin : null) ||
					`bob`;
			if (e.playerHeadMesh && e.playerHeadSkin === r) {
				e.playerHeadMesh.visible = !0;
				return;
			}
			(e.playerHeadSkin = r),
				UAe(r).then((t) => {
					if (t) {
						if (e.playerHeadSkin !== r || !e.headPivot) {
							t.geometry.dispose();
							return;
						}
						e.playerHeadMesh &&
							(e.playerHeadMesh.parent?.remove(e.playerHeadMesh),
							e.playerHeadMesh.geometry.dispose()),
							(t.position.y = 0.25),
							(e.playerHeadMesh = t),
							e.headPivot.add(t);
					}
				});
		}
		applyPumpkinHelmet(e, t) {
			if (!t) {
				e.pumpkinHeadMesh && (e.pumpkinHeadMesh.visible = !1);
				return;
			}
			if (e.pumpkinHeadMesh) {
				e.pumpkinHeadMesh.visible = !0;
				return;
			}
			if (!e.headPivot) return;
			let n = WAe();
			n && ((n.position.y = 0.25), (e.pumpkinHeadMesh = n), e.headPivot.add(n));
		}
		applyArmorMaterial(e, t, n) {
			let r = {
					helmet: [`helmet`],
					chestplate: [`chestplate`, `leftArmTop`, `rightArmTop`],
					leggings: [
						`leggingsWaist`,
						`leftLeggingsTop`,
						`rightLeggingsTop`,
						`leftLeggingsBottom`,
						`rightLeggingsBottom`,
					],
					boots: [`leftBoots`, `rightBoots`],
				},
				i = this.resolveArmorMaterial(t, n);
			r[n].forEach((t) => {
				e.armorMesh[t] &&
					((e.armorMesh[t].visible = !0), (e.armorMesh[t].material = i));
			});
		}
		wornAsItem(e) {
			return e?.item instanceof Cf && Bh(e.item)?.armor?.wornDisplay === `item`;
		}
		disposeWornGroups(e) {
			for (let t of e.groups)
				t.parent?.remove(t), t.traverse((e) => e.geometry?.dispose?.());
			e.groups = [];
		}
		wornJointsFor(e, t, n) {
			let r = (t) => {
					switch (t) {
						case `head`:
							return e.headPivot ? [e.headPivot] : [];
						case `legs`:
							return [e.leftHipJoint, e.rightHipJoint].filter(Boolean);
						case `feet`:
							return [e.leftKneeJoint, e.rightKneeJoint].filter(Boolean);
						case `body`:
							return e.torso ? [e.torso] : [];
					}
					return [];
				},
				i = r(
					n === `item`
						? ({
								helmet: `head`,
								chestplate: `body`,
								leggings: `legs`,
								boots: `feet`,
							}[t] ?? `body`)
						: n,
				);
			return i.length ? i : r(`body`);
		}
		applyWornGeometry(e, t, n, r) {
			let i = (e.wornGeometry[r] ??= {
					groups: [],
					key: void 0,
					pixels: void 0,
				}),
				a = t?.item instanceof Cf ? Bh(t.item) : null;
			if (a?.armor?.wornDisplay === `item` && !n) {
				let n = `wornItem-${t.item.name}`,
					a = Y.spritesheetPixels;
				if (i.key !== n || i.pixels !== a) {
					this.disposeWornGroups(i);
					for (let n of this.wornJointsFor(e, r, `item`)) {
						let e = new MF(t, 0.825);
						(e.rotation.y = Math.PI),
							e.position.set(0, 0, 0.2),
							n.add(e),
							i.groups.push(e);
					}
					(i.key = n), (i.pixels = a);
				}
				for (let e of i.groups) e.visible = !0;
				return;
			}
			let o = a?.armor?.wornGeometry,
				s = o && t ? this.resolveArmorMaterial(t, r) : void 0;
			if (!o || !s || n || o.boxes.length === 0) {
				for (let e of i.groups) e.visible = !1;
				return;
			}
			let c = `${this.getMaterialKey(t, `wornGeometry`)}-${o.attach}`;
			if (i.key !== c) {
				this.disposeWornGroups(i);
				let t = s?.map?.image ? s.map.image.width / 64 : 1,
					n = 1 / 16;
				for (let a of this.wornJointsFor(e, r, o.attach)) {
					let e = new An();
					for (let r of o.boxes) {
						let i = `__wornGeometry_${r.u}_${r.v}_${r.w}_${r.h}_${r.d}`;
						this.parts[i] = this.parts[i] ?? J.addBox(r.u, r.v, r.w, r.h, r.d);
						let a = [],
							o = [],
							c = [],
							l = [];
						super.generateGeometry(
							i,
							s,
							a,
							o,
							c,
							l,
							t,
							!1,
							r.w * n,
							r.h * n,
							r.d * n,
						);
						let u = J.setGeometry({
							positions: a,
							normals: o,
							uvs: c,
							indices: l,
						});
						u.translate(r.x * n, r.y * n, r.z * n), e.add(new Dn(u, s));
					}
					a.add(e), i.groups.push(e);
				}
				i.key = c;
			} else
				for (let e of i.groups)
					e.traverse((e) => {
						e.isMesh && (e.material = s);
					});
			for (let e of i.groups) e.visible = !0;
		}
		resolveArmorMaterial(e, t) {
			let n = Y.skinManager;
			this.cachedArmorVersion !== n.armorVersion &&
				(this.materialCache.clear(),
				(this.cachedArmorVersion = n.armorVersion));
			let r = this.getMaterialKey(e, t),
				i = this.materialCache.get(r);
			if (i) return i;
			let a = Y.skinManager.HMRdtPFN(e);
			if (a) {
				if (
					((i =
						t === `leggings`
							? e.isItemEnchanted()
								? a.atlasMat2Enchant
								: a.atlasMat2
							: e.isItemEnchanted()
								? a.atlasMatEnchant
								: a.atlasMat),
					i &&
						!e.isItemEnchanted() &&
						i.transparent &&
						((i.transparent = !1), (i.needsUpdate = !0)),
					i)
				) {
					let t = e.item.name.includes(`leather`),
						n = Bh(e.item)?.armor?.wornTint;
					if (e.data.color || t || n != null) {
						let t = Fe(e.data.color) ?? n ?? 10511680;
						i = this.createColoredMaterial(
							i,
							`#${t.toString(16).padStart(6, `0`)}`,
						);
					}
					this.materialCache.set(r, i);
				}
				return i;
			}
		}
		getMaterialKey(e, t) {
			return `${e.item.name}-${t}-${e.data.color || `default`}`;
		}
		createColoredMaterial(e, t) {
			let n = e.clone();
			return (n.color = new Sr(t)), n;
		}
		addHead(e) {
			(e.meshes.head = this.initMesh(`head`)),
				(e.armorMesh.helmet = this.initArmorMesh(`head`)),
				e.meshes.head.geometry.translate(0, 0.25, 0),
				e.armorMesh.helmet.geometry.translate(0, 0.25, 0),
				(e.headPivot = new An()),
				e.headPivot.add(e.meshes.head, e.armorMesh.helmet),
				(e.neck = new vn()),
				e.neck.add(e.headPivot),
				e.neck.position.set(0, -0.075, 0);
		}
		addTorso(e) {
			(e.meshes.torso = this.initMesh(`torso`)),
				(e.armorMesh.chestplate = this.initArmorMesh(`torso`)),
				(e.armorMesh.leggingsWaist = this.initArmorMesh(`leggingsWaist`)),
				e.armorMesh.leggingsWaist.geometry.translate(0, -3.5 / 16, 0),
				(e.torso = new An()),
				e.torso.add(
					e.meshes.torso,
					e.armorMesh.chestplate,
					e.armorMesh.leggingsWaist,
				);
		}
		addArms(e) {
			(e.meshes.leftArmTop = this.initMesh(`leftArmTop`)),
				e.meshes.leftArmTop.geometry.translate(0, 3 / 16, 0),
				(e.meshes.leftArmBottom = this.initMesh(`leftArmBottom`)),
				e.meshes.leftArmBottom.geometry.translate(0, -3 / 16, -2 / 16),
				(e.meshes.rightArmTop = this.initMesh(`rightArmTop`)),
				e.meshes.rightArmTop.geometry.translate(0, 3 / 16, 0),
				(e.meshes.rightArmBottom = this.initMesh(`rightArmBottom`)),
				e.meshes.rightArmBottom.geometry.translate(0, -3 / 16, -2 / 16),
				e.leftElbowJoint.add(e.meshes.leftArmBottom),
				e.rightElbowJoint.add(e.meshes.rightArmBottom),
				e.leftElbowJoint.position.set(0, 0, 2 / 16),
				e.rightElbowJoint.position.set(0, 0, 2 / 16);
			let t = this.initArmorMesh(`armPlates`);
			t.geometry.translate(...new E().random().multiplyScalar(0.01).toArray()),
				t.geometry.translate(0, 4.5 / 16, 0),
				(e.armorMesh.leftArmTop = t.clone()),
				(e.armorMesh.rightArmTop = t.clone()),
				e.armorMesh.rightArmTop.geometry.rotateY(Math.PI);
			let n = -0.3;
			e.leftShoulderJoint.add(
				e.meshes.leftArmTop,
				e.leftElbowJoint,
				e.armorMesh.leftArmTop,
				e.leftHand,
			),
				e.leftShoulderJoint.position.set(0, n, 0),
				e.leftShoulder.add(e.leftShoulderJoint),
				e.rightShoulderJoint.add(
					e.meshes.rightArmTop,
					e.rightElbowJoint,
					e.armorMesh.rightArmTop,
					e.rightHand,
				),
				e.rightShoulderJoint.position.set(0, n, 0),
				e.rightShoulder.add(e.rightShoulderJoint);
		}
		addLegs(e) {
			(e.meshes.leftLegTop = this.initMesh(`leftLegTop`)),
				e.meshes.leftLegTop.geometry.translate(0, 3 / 16, 0),
				(e.meshes.leftLegBottom = this.initMesh(`leftLegBottom`)),
				e.meshes.leftLegBottom.geometry.translate(0, -3 / 16, 2 / 16),
				(e.meshes.rightLegTop = this.initMesh(`rightLegTop`)),
				e.meshes.rightLegTop.geometry.translate(0, 3 / 16, 0),
				(e.meshes.rightLegBottom = this.initMesh(`rightLegBottom`)),
				e.meshes.rightLegBottom.geometry.translate(0, -3 / 16, 2 / 16);
			let t = this.initArmorMesh(`leggingsTop`);
			t.geometry.translate(0, 3.5 / 16, 0);
			let n = this.initArmorMesh(`leggingsBottom`);
			n.geometry.translate(0, -2 / 16, 2 / 16);
			let r = this.initArmorMesh(`boots`);
			r.geometry.scale(1.1, 1.1, 1.1),
				r.geometry.translate(0, -3 / 16, 2 / 16),
				(e.armorMesh.leftLeggingsTop = t.clone()),
				(e.armorMesh.leftLeggingsBottom = n.clone()),
				(e.armorMesh.leftBoots = r.clone()),
				(e.armorMesh.rightLeggingsTop = t.clone()),
				(e.armorMesh.rightLeggingsBottom = n.clone()),
				(e.armorMesh.rightBoots = r.clone()),
				e.leftKneeJoint.add(
					e.meshes.leftLegBottom,
					e.armorMesh.leftLeggingsBottom,
					e.armorMesh.leftBoots,
				),
				e.rightKneeJoint.add(
					e.meshes.rightLegBottom,
					e.armorMesh.rightLeggingsBottom,
					e.armorMesh.rightBoots,
				),
				e.leftKneeJoint.position.set(0, 0, -2 / 16),
				e.rightKneeJoint.position.set(0, 0, -2 / 16),
				e.leftHipJoint.add(
					e.meshes.leftLegTop,
					e.leftKneeJoint,
					e.armorMesh.leftLeggingsTop,
				),
				e.leftHipJoint.position.set(0, Re, 0),
				e.leftHip.add(e.leftHipJoint),
				e.rightHipJoint.add(
					e.meshes.rightLegTop,
					e.rightKneeJoint,
					e.armorMesh.rightLeggingsTop,
				),
				e.rightHipJoint.position.set(0, Re, 0),
				e.rightHip.add(e.rightHipJoint);
		}
		assembleBody(e) {
			(e.skeleton = new An()),
				(e.skeleton.position.y = le),
				(e.body = new An()),
				e.body.add(e.torso),
				e.body.add(e.leftShoulder),
				e.body.add(e.rightShoulder),
				e.body.add(e.leftHip),
				e.body.add(e.rightHip),
				e.skeleton.add(e.body),
				e.skeleton.add(e.neck),
				e.add(e.skeleton),
				this.buildSkinnedRig(e);
		}
		buildSkinnedRig(e) {
			let t = [
				[`torso`, e.torso],
				[`leftArmTop`, e.leftShoulderJoint],
				[`leftArmBottom`, e.leftElbowJoint],
				[`rightArmTop`, e.rightShoulderJoint],
				[`rightArmBottom`, e.rightElbowJoint],
				[`leftLegTop`, e.leftHipJoint],
				[`leftLegBottom`, e.leftKneeJoint],
				[`rightLegTop`, e.rightHipJoint],
				[`rightLegBottom`, e.rightKneeJoint],
			];
			this.foldHead && t.push([`head`, e.headPivot]);
			let n = !this.foldHead && this.sharesHeadDraw && !!e.meshes.head;
			n && t.push([`head`, e.headPivot]);
			let r = {
				helmet: [[`helmet`, e.headPivot]],
				chestplate: [
					[`chestplate`, e.torso],
					[`leftArmTop`, e.leftShoulderJoint],
					[`rightArmTop`, e.rightShoulderJoint],
				],
				leggings: [
					[`leggingsWaist`, e.torso],
					[`leftLeggingsTop`, e.leftHipJoint],
					[`rightLeggingsTop`, e.rightHipJoint],
					[`leftLeggingsBottom`, e.leftKneeJoint],
					[`rightLeggingsBottom`, e.rightKneeJoint],
				],
				boots: [
					[`leftBoots`, e.leftKneeJoint],
					[`rightBoots`, e.rightKneeJoint],
				],
			};
			e.updateMatrixWorld(!0);
			let i = new Vn().copy(e.matrixWorld).invert(),
				a = [],
				o = new Map(),
				s = (e) => {
					let t = o.get(e);
					return t === void 0 && ((t = a.length), a.push(e), o.set(e, t)), t;
				},
				c = (t, n, r, a) => {
					let o = [];
					for (let [e, r] of t) {
						let t = n[e];
						if (!t) continue;
						let c = s(r),
							l = t.geometry.clone();
						l.applyMatrix4(new Vn().multiplyMatrices(i, t.matrixWorld));
						let u = l.attributes.position.count,
							d = new Uint16Array(u * 4),
							f = new Float32Array(u * 4);
						for (let e = 0; e < u; e++) (d[e * 4] = c), (f[e * 4] = 1);
						l.setAttribute(`skinIndex`, new Kn(d, 4)),
							l.setAttribute(`skinWeight`, new er(f, 4)),
							o.push(l),
							e !== a && t.removeFromParent();
					}
					if (o.length === 0) return;
					let c = qn(o);
					for (let e of o) e.dispose();
					c.computeBoundingSphere(),
						c.boundingSphere && (c.boundingSphere.radius *= 1.6);
					let l = new BM(c, r);
					return (
						(l.castShadow = T.shadowsEnabled()),
						(l.receiveShadow = !0),
						e.add(l),
						l
					);
				},
				l = Y.skinManager.getSkin(this.skin).atlasMat;
			l && (l.transparent = !1);
			let u = c(t, e.meshes, l, n ? `head` : void 0);
			if (u && n) {
				let t = e.meshes.head.geometry.index?.count ?? 0;
				(u.userData._drawsHead = !0),
					(u.userData._bodyOnlyIndices = (u.geometry.index?.count ?? 0) - t);
			}
			let d = {};
			for (let t in r) {
				let n = c(r[t], e.armorMesh, void 0);
				n && ((n.visible = !1), (d[t] = n));
			}
			if (!u && Object.keys(d).length === 0) return;
			e.updateMatrixWorld(!0);
			let f = VM(a, e, i);
			u && (HM(u, f), (e.skinnedBody = u));
			for (let e in d) HM(d[e], f);
			(e.skinnedArmor = d), e.syncHeadDraw(), this.buildCombinedLOD(e, l);
		}
		buildCombinedLOD(e, t) {
			let n = 1 / 16,
				r = 6 * n,
				i = (e) => e?.geometry.clone(),
				a = (e, t, n) => {
					e.computeBoundingSphere();
					let r = new Dn(e, n);
					return (
						(r.visible = !1),
						(r.castShadow = T.shadowsEnabled()),
						(r.receiveShadow = !0),
						t.add(r),
						r
					);
				},
				o = e.meshes,
				s = e.armorMesh,
				c = [],
				l = (e, t, n, r) => {
					let a = i(e);
					a && c.push(a.translate(t, n, r));
				};
			if (
				(l(o.torso, 0, 0, 0),
				l(o.leftArmTop, -6 * n, 0, 0),
				l(o.rightArmTop, 6 * n, 0, 0),
				l(o.leftArmBottom, -6 * n, 0, 2 * n),
				l(o.rightArmBottom, 6 * n, 0, 2 * n),
				l(o.leftLegTop, -2 * n, -12 * n, 0),
				l(o.rightLegTop, 2 * n, -12 * n, 0),
				l(o.leftLegBottom, -2 * n, -12 * n, -2 * n),
				l(o.rightLegBottom, 2 * n, -12 * n, -2 * n),
				l(o.head, 0, r, 0),
				c.length)
			) {
				e.lodBody = a(qn(c), e.torso, t);
				for (let e of c) e.dispose();
			}
			let u = {},
				d = (t, n) => {
					let r = n.filter((e) => !!e);
					if (
						r.length !== 0 &&
						((u[t] = a(r.length === 1 ? r[0] : qn(r), e.torso)), r.length > 1)
					)
						for (let e of r) e.dispose();
				};
			d(`helmet`, [i(s.helmet)?.translate(0, r, 0)]),
				d(`chestplate`, [
					i(s.chestplate),
					i(s.leftArmTop)?.translate(6 * n, 0, 0),
					i(s.leftArmTop)?.translate(-6 * n, 0, 0),
				]),
				d(`leggings`, [
					i(s.leggingsWaist),
					i(s.leftLeggingsTop)?.translate(2 * n, -12 * n, 0),
					i(s.leftLeggingsTop)?.translate(-2 * n, -12 * n, 0),
					i(s.leftLeggingsBottom)?.translate(2 * n, -12 * n, -2 * n),
					i(s.leftLeggingsBottom)?.translate(-2 * n, -12 * n, -2 * n),
				]),
				d(`boots`, [
					i(s.leftBoots)?.translate(-2 * n, -12 * n, -2 * n),
					i(s.leftBoots)?.translate(2 * n, -12 * n, -2 * n),
				]),
				(e.lodArmor = u);
		}
		addBodyParts(e) {
			this.addHead(e), this.addTorso(e), this.addArms(e), this.addLegs(e);
		}
	},
	qAe = class extends PF {
		constructor(e) {
			super(e, `armorstand.wood`, !0);
		}
		addAdjustments(e) {
			(this.parts.rightArmTop = J.addBoxHalves(24, 0, 2, 12, 2)[0]),
				(this.parts.rightArmBottom = J.addBoxHalves(24, 0, 2, 12, 2)[1]),
				(this.parts.leftArmTop = J.addBoxHalves(32, 16, 2, 12, 2)[0]),
				(this.parts.leftArmBottom = J.addBoxHalves(32, 16, 2, 12, 2)[1]),
				(this.parts.rightLegTop = J.addBoxHalves(8, 0, 2, 12, 2)[0]),
				(this.parts.rightLegBottom = J.addBoxHalves(8, 0, 2, 12, 2)[1]),
				(this.parts.leftLegTop = J.addBoxHalves(40, 16, 2, 12, 2)[0]),
				(this.parts.leftLegBottom = J.addBoxHalves(40, 16, 2, 12, 2)[1]);
			for (let e of [
				`head2`,
				`torso2`,
				`leftArmTop2`,
				`leftArmBottom2`,
				`rightArmTop2`,
				`rightArmBottom2`,
				`leftLegTop2`,
				`leftLegBottom2`,
				`rightLegTop2`,
				`rightLegBottom2`,
			])
				delete this.parts[e];
			this.parts.base = J.addBox(0, 32, 12, 1, 12);
			let t = this.initMesh(`base`);
			(t.position.y = 0.5 / 16), e.add(t);
		}
		addHead(e) {
			(this.parts.head = J.addBox(0, 0, 2, 7, 2)),
				(e.meshes.head = this.initMesh(`head`)),
				(this.parts.head = J.addBox(0, 0, 8, 8, 8)),
				(e.armorMesh.helmet = this.initArmorMesh(`head`)),
				e.meshes.head.geometry.translate(0, 0.25, 0),
				e.armorMesh.helmet.geometry.translate(0, 0.25, 0),
				(e.headPivot = new An()),
				e.headPivot.add(e.meshes.head, e.armorMesh.helmet),
				(e.neck = new vn()),
				e.neck.add(e.headPivot),
				e.neck.position.set(0, -0.075, 0);
		}
		addTorso(e) {
			(this.parts.torso = J.addBox(0, 26, 12, 3, 3)),
				(e.meshes.torso = this.initMesh(`torso`)),
				(this.parts.torso = J.addBox(16, 16, 8, 12, 4)),
				(e.armorMesh.chestplate = this.initArmorMesh(`torso`)),
				(e.armorMesh.leggingsWaist = this.initArmorMesh(`leggingsWaist`)),
				e.armorMesh.leggingsWaist.geometry.translate(0, -3.5 / 16, 0),
				(e.torso = new An()),
				e.torso.add(
					e.meshes.torso,
					e.armorMesh.chestplate,
					e.armorMesh.leggingsWaist,
				);
		}
	},
	FF = class extends An {
		jEzbAYAewGCS(e, t = 0) {
			this.debugSizeOverride = e === null ? null : { width: e, height: t };
		}
		get zsguBHTeSz() {
			return this.debugSizeOverride?.width ?? this.entity.width;
		}
		get klEmzHjJgsu() {
			return this.debugSizeOverride?.height ?? this.entity.height;
		}
		set debug(e) {
			this.debugVisible = e;
		}
		constructor(e) {
			super(),
				(this.rotYaw = new Wn()),
				(this.rotPitch = new Wn()),
				(this.debugVisible = !1),
				(this.debugSizeOverride = null),
				(this.entity = e),
				this.position.copy(e.pos);
		}
		render() {
			this.position.lerp(this.entity.pos, gn);
		}
		HQOBCBISBIYrHSH() {
			this.position.distanceTo(this.entity.pos) > 16
				? this.position.copy(this.entity.pos)
				: this.position.lerp(this.entity.pos, gn);
		}
		renderHand(e) {}
		renderOffHand(e) {}
		renderBackpack(e) {}
		updateArmor() {}
		recreate() {}
		dispose() {
			this.traverse((e) => {
				let t = e.geometry;
				t && !t.userData.sharedItemGeometry && t.dispose();
			});
		}
	};
function JAe(e) {
	return e > 48 ? 5 : e > 32 ? 4 : e > 16 ? 3 : e > 1 ? 2 : 1;
}
var YAe = [
		[0.5, -0.75, 2],
		[-0.25, -1.25, -2],
		[1, 0.5, 4],
		[-1, 0.25, -4],
	],
	XAe = [
		[4, 2, -4],
		[2, -2, 4],
		[-2, 4, 2],
		[-4, -4, -2],
	],
	IF = class {
		size = 1;
		scale = { setScalar: (e) => void (this.size = e) };
		position = new E();
		material = { map: null, color: new Sr(1, 1, 1), opacity: 1 };
		constructor(e) {
			this.material.map = e;
		}
	},
	ZAe = new rr(),
	QAe = [],
	LF = new I(0, 0, 0),
	RF = class extends lp {
		sprite;
		mesh_;
		particleTextureIndexX;
		particleTextureIndexY;
		particleTextureJitterX;
		particleTextureJitterY;
		particleAge;
		particleMaxAge;
		particleScale;
		particleGravity = 0;
		particleRed;
		particleGreen;
		particleBlue;
		particleAlpha;
		particleTextureKey = null;
		animatedFramePrefix = null;
		fadesInScale = !1;
		particleBaseScale;
		genericFrame = 7;
		particleDrag = 0.98;
		extraMotionYPerTick = 0;
		stickWhenStillMultiplier = 0;
		applyGroundFriction = !0;
		constructor(e, t, n, r, i, a, o) {
			if (
				(super(e),
				(this.particleAlpha = 1),
				this.setSize(0.2, 0.2),
				this.setPosition(t, n, r),
				(this.prevPos.x = t),
				(this.prevPos.y = n),
				(this.prevPos.z = r),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.particleTextureJitterX = Math.random() * 3),
				(this.particleTextureJitterY = Math.random() * 3),
				(this.particleScale = (Math.random() * 0.5 + 0.5) * 2),
				(this.particleMaxAge = 4 / (Math.random() * 0.9 + 0.1)),
				(this.particleAge = 0),
				i && a && o)
			) {
				(this.motion.x = i + (Math.random() * 2 - 1) * 0.4),
					(this.motion.y = a + (Math.random() * 2 - 1) * 0.4),
					(this.motion.z = o + (Math.random() * 2 - 1) * 0.4);
				let e = (Math.random() + Math.random() + 1) * 0.15,
					t = Math.sqrt(
						this.motion.x * this.motion.x +
							this.motion.y * this.motion.y +
							this.motion.z * this.motion.z,
					);
				(this.motion.x = (this.motion.x / t) * e * 0.4),
					(this.motion.y = (this.motion.y / t) * e * 0.4 + 0.1),
					(this.motion.z = (this.motion.z / t) * e * 0.4);
			}
		}
		multiplyVelocity(e) {
			return (
				(this.motion.x *= e),
				(this.motion.y = (this.motion.y - 0.1) * e + 0.1),
				(this.motion.z *= e),
				this
			);
		}
		multipleParticleScaleBy(e) {
			return this.setSize(0.2 * e, 0.2 * e), (this.particleScale *= e), this;
		}
		setRBGColorF(e, t, n) {
			(this.particleRed = e), (this.particleGreen = t), (this.particleBlue = n);
		}
		getRedColorF() {
			return this.particleRed;
		}
		getGreenColorF() {
			return this.particleGreen;
		}
		getBlueColorF() {
			return this.particleBlue;
		}
		getAlpha() {
			return this.particleAlpha;
		}
		canTriggerWalking() {
			return !1;
		}
		entityInit() {}
		preMove() {}
		fadeColor() {}
		postMove() {}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				this.particleAge++ >= this.particleMaxAge && this.setDead(),
				this.preMove(),
				(this.motion.y += this.extraMotionYPerTick),
				(this.motion.y -= 0.04 * this.particleGravity),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				this.fadeColor(),
				this.stickWhenStillMultiplier &&
					this.pos.y == this.prevPos.y &&
					((this.motion.x *= this.stickWhenStillMultiplier),
					(this.motion.z *= this.stickWhenStillMultiplier)),
				(this.motion.x *= this.particleDrag),
				(this.motion.y *= this.particleDrag),
				(this.motion.z *= this.particleDrag),
				this.postMove(),
				this.applyGroundFriction &&
					this.onGround &&
					((this.motion.x *= 0.7), (this.motion.z *= 0.7));
		}
		moveEntity(e, t, n) {
			if (this.noPhysics || !this.world) {
				super.moveEntity(e, t, n);
				return;
			}
			if (!isFinite(e) || !isFinite(t) || !isFinite(n)) return;
			let r = this.getEntityBoundingBox(),
				i =
					e === 0 && t === 0 && n === 0
						? QAe
						: this.world.getCollidingBoundingBoxes(
								this,
								np(r, e, t, n, ZAe),
								!0,
							),
				a = e,
				o = t,
				s = n;
			for (let e = 0; e < i.length; e++) t = Xf(i[e], r, t);
			ip(r, 0, t, 0);
			for (let t = 0; t < i.length; t++) e = Yf(i[t], r, e);
			ip(r, e, 0, 0);
			for (let e = 0; e < i.length; e++) n = Zf(i[e], r, n);
			if (
				(ip(r, 0, 0, n),
				this.zYNhxVseaRCElPbbX(),
				(this.isCollidedHorizontally = e != a || n != s),
				(this.isCollidedVertically = t != o),
				(this.onGround = this.isCollidedVertically && o < 0),
				(this.isCollided =
					this.isCollidedHorizontally || this.isCollidedVertically),
				this.isCollidedVertically)
			) {
				LF.set(this.pos.x, this.pos.y - 0.2, this.pos.z);
				let e = this.world.getBlockState(LF).getBlock();
				if (e.isAir()) {
					LF.set(this.pos.x, this.pos.y - 1.2, this.pos.z);
					let t = this.world.getBlockState(LF).getBlock();
					t.type == `fence` && (e = t);
				}
				e.onLanded(this.world, this);
			}
		}
		createSprite() {
			let e = this.animatedFramePrefix
				? `${this.animatedFramePrefix}_7`
				: (this.particleTextureKey ?? ``);
			return new IF(Y.particles[e]);
		}
		renderParticle(e, t, n) {
			if (((this.sprite ||= this.createSprite()), this.animatedFramePrefix)) {
				let e = (0, N.clamp)(
					Math.ceil(7 - (this.particleAge * 8) / this.particleMaxAge),
					0,
					7,
				);
				this.genericFrame != e &&
					((this.genericFrame = e),
					(this.sprite.material.map =
						Y.particles[`${this.animatedFramePrefix}_${e}`]));
			}
			if (this.fadesInScale) {
				let e = (0, N.clamp)(
					((this.particleAge + n) / this.particleMaxAge) * 32,
					0,
					1,
				);
				this.particleScale = this.particleBaseScale * e;
			}
			this.sprite.scale.setScalar(this.particleScale * 0.2);
			let r = this.prevPos.x + (this.pos.x - this.prevPos.x) * n,
				i = this.prevPos.y + (this.pos.y - this.prevPos.y) * n,
				a = this.prevPos.z + (this.pos.z - this.prevPos.z) * n;
			this.sprite.position.set(r, i, a),
				this.sprite.material.color.setRGB(
					this.particleRed,
					this.particleGreen,
					this.particleBlue,
				),
				(this.sprite.material.opacity = this.particleAlpha);
		}
		remove(e) {
			if (this.mesh_) {
				e.remove(this.mesh_);
				let t = this.mesh_.geometry;
				t && !t.userData.sharedItemGeometry && t.dispose();
			}
		}
		getFXLayer() {
			return 0;
		}
		setParticleTextureIndex(e) {
			if (this.getFXLayer() != 0) throw `Invalid call to Particle.setMiscTex`;
			(this.particleTextureIndexX = e % 16),
				(this.particleTextureIndexY = e / 16);
		}
		nextTextureIndexX() {
			++this.particleTextureIndexX;
		}
		XPcUURwuGbzkRrApE() {
			return !1;
		}
	},
	zF = new WeakMap();
function $Ae(e, t) {
	let n = zF.get(e);
	if (n && n.model === t) return n;
	let r = [],
		i = [],
		a = [],
		o = [],
		s = [],
		c = [],
		l = t.faceTextures;
	for (let [n, { dir: u, corners: d }] of t.faces.entries()) {
		s.push(l === null ? null : l[n]), c.push(d.length);
		let {
			r: t,
			g: f,
			b: p,
		} = e.colorMultiplier(e.defaultState, void 0, n) || {
			r: 255,
			g: 255,
			b: 255,
		};
		for (let { pos: e, uv: n } of d)
			r.push(e[0], e[1], e[2]),
				i.push(u[0], u[1], u[2]),
				a.push(t, f, p, 255),
				o.push(n[0], n[1]);
	}
	let u = {
		model: t,
		vertexCount: r.length / 3,
		positions: new Float32Array(r),
		normals: new Float32Array(i),
		colors: Uint8Array.from(a),
		faceTextures: s,
		faceCorners: c,
		cornerUVs: new Float32Array(o),
	};
	return zF.set(e, u), u;
}
function eje(e, t = Math.random) {
	let n = new Float32Array(e.vertexCount * 2),
		r = e.cornerUVs,
		i = 0;
	for (let a = 0; a < e.faceTextures.length; a++) {
		let o = e.faceTextures[a],
			s = eN(o ?? `stone`),
			c = Math.floor(t() * 8);
		for (let t = 0; t < e.faceCorners[a]; t++, i++) {
			let e = s.x + r[i * 2] / 8 + c / 8,
				t = s.y + 1 - r[i * 2 + 1] / 8 - c / 8;
			(n[i * 2] = (e * 16) / CM), (n[i * 2 + 1] = 1 - (t * 16) / wM);
		}
	}
	return n;
}
var BF = class e extends RF {
		state;
		field_181019_az;
		lightBrightness = 1;
		localPositions = null;
		localNormals = null;
		localUVs = null;
		localColors = null;
		vertexCount_ = 0;
		renderX = 0;
		renderY = 0;
		renderZ = 0;
		renderScale = 0;
		constructor(e, t, n, r, i, a, o, s) {
			super(e, t, n, r, i, a, o),
				(this.state = s),
				(this.particleGravity = s.getBlock().blockParticleGravity),
				(this.particleRed = this.particleGreen = this.particleBlue = 0.6),
				(this.particleScale /= 2);
		}
		computeLightBrightness() {
			this.world &&
				(this.lightBrightness = this.world.getVoxelBrightness(
					this.pos.x,
					this.pos.y,
					this.pos.z,
				));
		}
		func_174846_a(e) {
			return (
				(this.field_181019_az = e),
				this.computeLightBrightness(),
				this.state.getBlock().equals(G.grass),
				this
			);
		}
		func_174845_l() {
			return (
				(this.field_181019_az = new I(this.pos.x, this.pos.y, this.pos.z)),
				this.computeLightBrightness(),
				this.state.getBlock().equals(G.grass)
					? this
					: ((this.particleRed *= 0 / 255),
						(this.particleGreen *= 0 / 255),
						(this.particleBlue *= 0 / 255),
						this)
			);
		}
		getFXLayer() {
			return 1;
		}
		buildLocalGeometry() {
			let e = G.fromName(this.state.block.name),
				t = $Ae(e, e.getModelCached(e.defaultState)),
				n = Y.heldLightBrightnessAt(this.pos.x, this.pos.y, this.pos.z),
				r = Math.max(this.lightBrightness, n),
				i = t.colors;
			if (r < 1) {
				i = new Uint8Array(t.colors.length);
				for (let e = 0; e < i.length; e += 4)
					(i[e] = t.colors[e] * r),
						(i[e + 1] = t.colors[e + 1] * r),
						(i[e + 2] = t.colors[e + 2] * r),
						(i[e + 3] = t.colors[e + 3]);
			}
			(this.localPositions = t.positions),
				(this.localNormals = t.normals),
				(this.localUVs = eje(t)),
				(this.localColors = i),
				(this.vertexCount_ = t.vertexCount);
		}
		renderParticle(e, t, n) {
			if (
				!this.localPositions &&
				(this.buildLocalGeometry(), !this.localPositions)
			)
				return;
			this.renderScale = this.particleScale * 0.2;
			let r = this.prevPos.x + (this.pos.x - this.prevPos.x) * n,
				i = this.prevPos.y + (this.pos.y - this.prevPos.y) * n,
				a = this.prevPos.z + (this.pos.z - this.prevPos.z) * n;
			(this.renderX = r - 1 / 16),
				(this.renderY = i - 1 / 16),
				(this.renderZ = a - 1 / 16);
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(
					n,
					r,
					i,
					a,
					o,
					s,
					c,
					G.fromBlockStateId(l[0]),
				).func_174845_l();
			}
		};
	},
	VF = class e extends BF {
		constructor(e, t, n, r, i, a, o, s) {
			super(e, t, n, r, i, a, o, s),
				(this.motion.x = i),
				(this.motion.y = a),
				(this.motion.z = o);
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				let u = G.fromBlockStateId(l[0]);
				return u.getBlock().getRenderType() == -1
					? null
					: new e(n, r, i, a, o, s, c, u).func_174845_l();
			}
		};
	},
	tje = class extends VF {
		constructor(e, t, n, r, i, a, o, s) {
			super(e, t, n, r, i, a, o, s),
				(this.particleScale *= 0.8),
				(this.particleGravity *= 0.35),
				(this.particleMaxAge = 6 + Math.floor(Math.random() * 9)),
				(this.particleRed = this.particleGreen = this.particleBlue = 0.85),
				(this.particleDrag = 0.9),
				(this.applyGroundFriction = !0);
		}
	},
	HF = 24,
	nje = HF * HF,
	UF = 1.5,
	rje = 8,
	ije = 3,
	aje = 5,
	oje = 12,
	sje = [z.sand, z.gravel, z.grass, z.snow],
	cje = [z.water, z.lava, z.slime, z.ladder];
function WF(e) {
	let t = T.particles.value;
	return t <= 0 ? 0 : Math.max(1, Math.round((e * t) / 100));
}
function GF(e) {
	if (
		!T.footstepParticles.value ||
		!$.gameScene?.effectRenderer ||
		$.serverInfo?.serverCategory === `blockhunt`
	)
		return !1;
	let t = $.player;
	if (!t) return !1;
	let n = e.pos.x - t.pos.x,
		r = e.pos.y - t.pos.y,
		i = e.pos.z - t.pos.z;
	return n * n + r * r + i * i <= nje;
}
function lje(e) {
	let t = $.world;
	if (!t) return null;
	let n = t.getBlockState(e);
	if (!n) return null;
	let r = n.getBlock();
	return !r ||
		r.isAir() ||
		r.getRenderType() === -1 ||
		r.material?.isLiquid() ||
		(r.sound && cje.includes(r.sound))
		? null
		: n;
}
function uje(e) {
	let t = $.world;
	if (!t) return !1;
	let n = t.getBlockState(e)?.getBlock()?.sound;
	return !!n && sje.includes(n);
}
function KF(e, t, n, r, i) {
	let a = lje(t);
	if (!a) return;
	let o = $.gameScene.effectRenderer,
		s = t.y + 1;
	for (let t = 0; t < n; t++) {
		let t = Math.random() * Math.PI * 2,
			n = Math.random() * 0.28;
		o.addEffect(
			new tje(
				$.world,
				e.pos.x + Math.cos(t) * n,
				s + 0.06 + Math.random() * 0.08,
				e.pos.z + Math.sin(t) * n,
				Math.cos(t) * r * (0.5 + Math.random() * 0.5),
				i * (0.4 + Math.random() * 0.6),
				Math.sin(t) * r * (0.5 + Math.random() * 0.5),
				a,
			).func_174845_l(),
		);
	}
}
function qF(e, t, n) {
	if (!GF(e) || (!uje(t) && !n)) return;
	let r = WF(n ? aje : ije);
	r <= 0 || KF(e, t, r, n ? 0.055 : 0.03, n ? 0.045 : 0.03);
}
function JF(e, t, n) {
	if (n < UF || !GF(e)) return;
	let r = Math.min(1, (n - UF) / (rje - UF)),
		i = WF(oje * (0.35 + 0.65 * r));
	i <= 0 || KF(e, t, i, 0.05 + 0.09 * r, 0.02 + 0.04 * r);
}
var YF = 1e3 * 60 * 60 * 20,
	dje = 1e3 * 60 * 60 * 24 * 2,
	XF = 1e3 * 60 * 60,
	ZF = [
		`aurora`,
		`ember`,
		`nova`,
		`seraphina`,
		`hunter`,
		`raven`,
		`celeste`,
		`apex`,
	],
	fje = 1e4;
function pje(e, t) {
	switch (e) {
		case 0:
			return { type: `coins`, amount: 500 };
		case 1:
			return { type: `coins`, amount: 1e3 };
		case 2:
			return { type: `xp_booster`, durationMs: XF };
		case 3:
			return { type: `coins`, amount: 2e3 };
		case 4:
			return { type: `lootchests`, amount: 1 };
		case 5:
			return { type: `xp_booster`, durationMs: 2 * XF };
		case 6:
			return { type: `skin` };
		default:
			throw Error(`Reward not found`);
	}
}
function QF(e, t) {
	let n = Math.floor(e / 7);
	for (let e = 0; e < ZF.length; e++) {
		let r = ZF[(n + e) % ZF.length];
		if (!t(r)) return r;
	}
	return null;
}
function $F(e) {
	let t = Math.floor(e / 7),
		n = pje(((e % 7) + 7) % 7, t);
	switch (n.type) {
		case `coins`:
			return { type: `coins`, amount: Math.round(n.amount * (t * 0.5 + 1)) };
		case `lootchests`:
			return { type: `lootchests`, amount: n.amount + t };
		case `xp_booster`:
			return { type: `xp_booster`, durationMs: n.durationMs * (t + 1) };
		default:
			return n;
	}
}
var mje = 5e3,
	hje = 1e3 * 60 * 60 * 24;
function gje(e, t, n, r = Date.now()) {
	if (e == null) return { streak: 0, freezesToConsume: 0, broken: !1 };
	let i = r - e;
	if (i <= 1728e5) return { streak: t, freezesToConsume: 0, broken: !1 };
	let a = Math.ceil((i - dje) / hje);
	return a <= Math.min(n, 10)
		? { streak: t, freezesToConsume: a, broken: !1 }
		: { streak: 0, freezesToConsume: 0, broken: !0 };
}
var eI = class extends gne {
		xp = 0;
		totalXpToNextLevel = 0;
		neededXpToNextLevel = 0;
		hasPassword = !1;
		crazyGamesLinked = !1;
		email = null;
		lootchests = 0;
		coins = 0;
		loginBonusLastClaim = null;
		loginBonusClaimStreak = 0;
		streakFreezes = 0;
		xpBoosterExpiresAt = null;
		inboundFriendRequestCount = 0;
		createdAt = null;
		constructor(e) {
			if ((super(e), !e)) return;
			e.total_xp != null && (this.xp = e.total_xp),
				e.total_xp_to_next_level != null &&
					(this.totalXpToNextLevel = e.total_xp_to_next_level),
				e.needed_xp_to_next_level != null &&
					(this.neededXpToNextLevel = e.needed_xp_to_next_level),
				e.hasPassword != null && (this.hasPassword = e.hasPassword),
				(this.crazyGamesLinked = e.crazyGamesLinked === !0),
				e.email && (this.email = e.email),
				e.lootchests != null && (this.lootchests = e.lootchests),
				e.coins != null && (this.coins = e.coins),
				e.inboundFriendRequestCount != null &&
					(this.inboundFriendRequestCount = e.inboundFriendRequestCount),
				(this.loginBonusLastClaim = e.loginBonusLastClaim
					? new Date(e.loginBonusLastClaim)
					: null),
				(this.streakFreezes = e.streakFreezes ?? 0),
				(this.xpBoosterExpiresAt = e.xpBoosterExpiresAt
					? new Date(e.xpBoosterExpiresAt)
					: null),
				(this.createdAt = e.createdAt ? new Date(e.createdAt) : null);
			let t = e.loginBonusClaimStreak || 0,
				n = this.loginBonusLastClaim
					? this.loginBonusLastClaim.valueOf()
					: null;
			this.loginBonusClaimStreak = gje(n, t, this.streakFreezes).streak;
		}
		setUsername(e) {
			window.location.hostname.includes(`coolmath`) ||
			window.location.hostname.includes(`miniblox.org`)
				? ((this.prevUsername = e),
					(this.username = this.createRandomUsername()))
				: super.setUsername(e);
		}
	},
	_je = 0.08,
	vje = 0.98,
	tI = 0.91;
function yje(e, t, n, r) {
	let i = n.x,
		a = n.y - _je,
		o = n.z;
	r >= 14 && ((i = 0), (o = 0));
	let s = e.inWeb(t);
	s && ((i *= op), (a *= sp), (o *= op)),
		i !== 0 && e.collides(t.clone().translate({ x: i, y: 0, z: 0 })) && (i = 0);
	let c = !1;
	if (
		(a !== 0 &&
			e.collides(t.clone().translate({ x: 0, y: a, z: 0 })) &&
			((c = a < 0), (a = 0)),
		o !== 0 && e.collides(t.clone().translate({ x: 0, y: 0, z: o })) && (o = 0),
		s)
	)
		return {
			dx: i,
			dy: a,
			dz: o,
			motion: { x: 0, y: 0, z: 0 },
			landed: c,
			settled: !0,
		};
	let l = { x: i * tI, y: a * vje, z: o * tI },
		u = c && i * i + o * o < 0.0025000000000000005;
	return (
		u && (l.x = l.y = l.z = 0),
		{ dx: i, dy: a, dz: o, motion: l, landed: c, settled: u }
	);
}
var nI = class extends pg {
	otherPlayerMPPosRotationIncrements;
	otherPlayerPos = new E();
	otherPlayerYaw;
	otherPlayerPitch;
	isItemInUse = !1;
	extrapolationTicks = 0;
	extrapolationSettled = !1;
	constructor(e, t, n) {
		let r = new eI();
		(r.uuid = e), r.setUsername(t), super(r, n);
	}
	setCurrentItemOrArmor(e, t) {
		e == 0
			? (this.inventory.mainInventory[this.inventory.currentItem] = t)
			: (this.inventory.DNspTyoCXhAaYk[e - 1] = t);
	}
	setPositionAndRotation2(e, t, n, r, i, a) {
		this.otherPlayerPos.set(e, t, n),
			(this.otherPlayerYaw = r),
			(this.otherPlayerPitch = i),
			(this.otherPlayerMPPosRotationIncrements = a),
			(this.extrapolationTicks = 0),
			(this.extrapolationSettled = !1);
	}
	onLivingUpdate() {
		if (this.otherPlayerMPPosRotationIncrements > 0) {
			let e =
					this.pos.x +
					(this.otherPlayerPos.x - this.pos.x) /
						this.otherPlayerMPPosRotationIncrements,
				t =
					this.pos.y +
					(this.otherPlayerPos.y - this.pos.y) /
						this.otherPlayerMPPosRotationIncrements,
				n =
					this.pos.z +
					(this.otherPlayerPos.z - this.pos.z) /
						this.otherPlayerMPPosRotationIncrements;
			(this.pitch +=
				(this.otherPlayerPitch - this.pitch) /
				this.otherPlayerMPPosRotationIncrements),
				--this.otherPlayerMPPosRotationIncrements,
				this.setPosition(e, t, n),
				this.RQGWHyCSfxW(this.yaw, this.pitch);
		} else if (!this.extrapolationSettled) {
			if (this.motion.x === 0 && this.motion.y === 0 && this.motion.z === 0)
				return;
			let e = this.world,
				t = yje(
					{
						collides: (t) => e.getCollidingBoundingBoxes(this, t).length > 0,
						inWeb: (t) => lp.boxTouchesWeb(e, t),
					},
					this.getEntityBoundingBox(),
					this.motion,
					this.extrapolationTicks,
				);
			this.extrapolationTicks++,
				this.setPosition(
					this.pos.x + t.dx,
					this.pos.y + t.dy,
					this.pos.z + t.dz,
				),
				this.motion.set(t.motion.x, t.motion.y, t.motion.z),
				t.settled && (this.extrapolationSettled = !0);
		}
	}
	update() {
		super.update(), (this.prevLimbSwingAmount = this.limbSwingAmount);
		let e = this.pos.x - this.prevPos.x,
			t = this.pos.z - this.prevPos.z,
			n = Math.min(1, Math.sqrt(e * e + t * t) * 4);
		if (
			((this.limbSwingAmount += (n - this.limbSwingAmount) * 0.4),
			(this.limbSwing += this.limbSwingAmount),
			this.updateFootstepDust(e, t),
			this.emote !== 0 && this.limbSwingAmount > 0.12 && (this.emote = 0),
			!this.isItemInUse && this.twvtkDgs() && this.getActiveItemStack() != null)
		) {
			let e = this.inventory.mainInventory[this.inventory.currentItem];
			this.setItemInUse(
				this.inventory.mainInventory[this.inventory.currentItem],
				e.getItem().getMaxItemUseDuration(e),
			),
				(this.isItemInUse = !0);
		} else
			this.isItemInUse &&
				!this.twvtkDgs() &&
				(this.BAWTAofSVUCufH(), (this.isItemInUse = !1));
	}
	stepDistanceAccum = 0;
	nextStepDistanceAccum = 1;
	airDescent = 0;
	wasGrounded = !0;
	updateFootstepDust(e, t) {
		let n = this.world;
		if (!n) return;
		let r = new I(this.pos.x, this.pos.y - 0.2, this.pos.z),
			i = n.getBlockState(r)?.getBlock(),
			a = !!i && !i.isAir(),
			o = this.pos.y - this.prevPos.y;
		a
			? (!this.wasGrounded &&
					this.airDescent > 0 &&
					JF(this, r, this.airDescent),
				(this.airDescent = 0))
			: o < 0 && (this.airDescent -= o),
			(this.wasGrounded = a),
			!(!a || this.sneak) &&
				((this.stepDistanceAccum += Math.sqrt(e * e + t * t) * 0.6),
				!(this.stepDistanceAccum <= this.nextStepDistanceAccum) &&
					((this.nextStepDistanceAccum =
						Math.floor(this.stepDistanceAccum) + 1),
					qF(this, r, this.isSprinting())));
	}
};
function rI(e, t, n, r) {
	return (-(e + 1) / 2) * t * n - r;
}
function iI(e, t, n, r) {
	return ((e + 1) / 2) * t * n + r;
}
var bje = new E(-6.038, -2.18, -3.934).divideScalar(16),
	xje = new wn(-0.795, 2.952, -0.134),
	aI = new E(-3 / 16, -6 / 16, -4 / 16),
	oI = new wn(0, Math.PI / 4, 0),
	Sje = new E(-0.011, -0.327, -0.222),
	Cje = new wn(-3.142, -3.88, -3.142),
	sI = new E(0, -5.5, 0.095).divideScalar(16),
	cI = new wn(-0.133, 1.57, 2.512),
	lI = new E(0, -0.15, -0.4),
	uI = new wn(-2.2, -Math.PI / 2, -0.133),
	dI = new Wn()
		.setFromEuler(uI)
		.multiply(new Wn().setFromAxisAngle(new E(0, 0, 1), (3 * Math.PI) / 2)),
	fI = new E(-0.148, -4.445, -5.059).divideScalar(16),
	pI = new wn(-1.455, 0, 0),
	mI = 0.55,
	hI = 0.55,
	gI = 0.3,
	_I = new Wn()
		.setFromAxisAngle(new E(0, 0, 1), gI)
		.multiply(new Wn().setFromAxisAngle(new E(1, 0, 0), mI))
		.multiply(new Wn().setFromAxisAngle(new E(0, 1, 0), Math.PI))
		.multiply(new Wn().setFromAxisAngle(new E(1, 0, 0), (3 * Math.PI) / 4))
		.multiply(new Wn().setFromAxisAngle(new E(0, 1, 0), Math.PI / 2)),
	vI = 6 / 16,
	yI = new E(
		0.04,
		-(vI + vI * Math.cos(hI) + 0.06 - 0.3),
		-(vI * Math.sin(hI) + 0.12),
	),
	bI = new E(0, 1, 0),
	xI = new E(1, 0, 0),
	SI = new Wn(),
	wje = new Wn(),
	CI = new Sr(1, 1, 1),
	Tje = new Sr(1, 0.5, 0.5),
	Eje = new Wn(),
	Dje = new Wn(),
	Oje = new Wn(),
	kje = new E(),
	Aje = new E(),
	jje = 1024,
	Mje = 900,
	Nje = `\\big\\`,
	wI = class extends FF {
		nameTag = new An();
		skeleton = new An();
		torso = new vn();
		leftElbowJoint = new vn();
		rightElbowJoint = new vn();
		leftShoulder = new vn();
		rightShoulder = new vn();
		leftShoulderJoint = new vn();
		rightShoulderJoint = new vn();
		rightHand = new vn();
		leftHand = new vn();
		leftKneeJoint = new vn();
		rightKneeJoint = new vn();
		leftHip = new vn();
		rightHip = new vn();
		leftHipJoint = new vn();
		rightHipJoint = new vn();
		headPivot = new An();
		neck = new vn();
		body = new An();
		armorMesh = {};
		meshes = {};
		skinnedBody;
		skinnedArmor;
		deathArmorSnapshot;
		wornGeometry = {};
		playerHeadMesh;
		playerHeadSkin;
		pumpkinHeadMesh;
		skinnedRig = {};
		lodBody;
		lodArmor;
		item;
		lastActiveItem;
		lastCast = !1;
		handMesh;
		handfulMeshes = [];
		handTesr;
		offHandMesh = null;
		offHandItem = null;
		lastOffHandItem = null;
		backpackMesh = null;
		lastBackpackItemName = null;
		prevCustomName = ``;
		prevHurtTint = null;
		nameTagText = ``;
		nameTagColor = `white`;
		nameTagOpacity = 1;
		nameTagData = {
			text: ``,
			color: `white`,
			x: 0,
			y: 0,
			z: 0,
			opacity: 1,
			scale: 1,
		};
		lastLitTint = new Sr(0, 0, 0);
		fastLOD = !1;
		lodFar = !1;
		renderArmorOnly = !1;
		constructor(e) {
			super(e),
				this.entity.setPosition(e.pos.x, e.pos.y, e.pos.z),
				(this.nameTag.userData.unlit = !0),
				this.leftHand.scale.set(-1, 1, 1);
		}
		dispose() {
			this.clear();
		}
		disposeOwnedMaterials(e) {
			if (!e) return;
			let t = Array.isArray(e.material) ? e.material : [e.material];
			for (let e of t) e?.userData?.entityOwnedClone && e.dispose();
		}
		clear() {
			if (
				(super.clear(),
				this.meshes.head?.layers.set(0),
				(this.skinnedBody || this.skinnedArmor) &&
					(
						this.skinnedBody?.skeleton ??
						Object.values(this.skinnedArmor ?? {})[0]?.skeleton
					)?.dispose(),
				(this.skinnedBody &&=
					(this.skinnedBody.geometry.dispose(),
					this.disposeOwnedMaterials(this.skinnedBody),
					void 0)),
				this.skinnedArmor)
			) {
				eP(this.skinnedArmor);
				for (let e in this.skinnedArmor)
					this.skinnedArmor[e].geometry.dispose();
				this.skinnedArmor = void 0;
			}
			for (let e in this.meshes)
				this.meshes[e].geometry.dispose(),
					this.disposeOwnedMaterials(this.meshes[e]);
			this.meshes = {};
			for (let e in this.armorMesh) this.armorMesh[e].geometry.dispose();
			(this.armorMesh = {}),
				(this.playerHeadMesh &&=
					(this.playerHeadMesh.geometry.dispose(),
					this.disposeOwnedMaterials(this.playerHeadMesh),
					void 0)),
				(this.playerHeadSkin = void 0),
				(this.handTesr &&= (this.handTesr.dispose(), void 0)),
				(this.lastActiveItem = null),
				(this.offHandMesh = null),
				(this.lastOffHandItem = null),
				(this.backpackMesh = null),
				(this.lastBackpackItemName = null),
				(this.pumpkinHeadMesh &&=
					(this.pumpkinHeadMesh.geometry.dispose(), void 0));
			for (let e in this.skinnedRig) {
				let t = this.skinnedRig[e];
				t.skeleton?.dispose(),
					t.geometry.dispose(),
					this.disposeOwnedMaterials(t);
			}
			if (
				((this.skinnedRig = {}),
				(this.lodBody &&=
					(this.lodBody.geometry.dispose(),
					this.disposeOwnedMaterials(this.lodBody),
					void 0)),
				this.lodArmor)
			) {
				eP(this.lodArmor);
				for (let e in this.lodArmor) this.lodArmor[e].geometry.dispose();
				this.lodArmor = void 0;
			}
			for (let e in this.wornGeometry)
				for (let t of this.wornGeometry[e].groups)
					t.parent?.remove(t),
						t.traverse((e) => {
							e.geometry?.dispose?.(),
								e.isMesh && this.disposeOwnedMaterials(e);
						});
			return (
				(this.wornGeometry = {}),
				(this.lodFar = !1),
				this.skeleton.clear(),
				this.torso.clear(),
				this.leftElbowJoint.clear(),
				this.rightElbowJoint.clear(),
				this.leftShoulder.clear(),
				this.rightShoulder.clear(),
				this.leftShoulderJoint.clear(),
				this.rightShoulderJoint.clear(),
				this.rightHand.clear(),
				this.leftHand.clear(),
				this.leftKneeJoint.clear(),
				this.rightKneeJoint.clear(),
				this.leftHip.clear(),
				this.rightHip.clear(),
				this.leftHipJoint.clear(),
				this.rightHipJoint.clear(),
				this.headPivot.clear(),
				this.neck.clear(),
				this.body.clear(),
				this
			);
		}
		OTEufGtAGQWRBV(e, t = !1) {
			let n = t ? this.offHandMesh : this.handMesh;
			return !n || !n.visible
				? null
				: (n.updateWorldMatrix(!0, !1),
					e.set(0, 0.45, 0).applyMatrix4(n.matrixWorld));
		}
		lXBZmcfGyqZiFVAhWY() {
			this.positionOffHand();
			let e = this.item;
			if (
				e != null &&
				(this.handTesr &&
					e.isItemBlock() &&
					e.block.getRenderType() == Yp.TESR &&
					(this.handTesr.position.copy(Sje),
					this.handTesr.rotation.copy(Cje),
					this.handTesr.updateMatrix()),
				this.handMesh &&
					(this.entity instanceof nI &&
					this.entity.isBlocking() &&
					!this.entity.isUsingOffHand()
						? (this.handMesh.position.copy(bje),
							this.handMesh.rotation.copy(xje))
						: e.drawAsBlock()
							? (this.handMesh.position.copy(aI),
								this.handMesh.rotation.copy(oI))
							: e.equals(W.bow)
								? (this.handMesh.position.copy(sI),
									this.handMesh.rotation.copy(cI))
								: e.equals(W.fishing_rod)
									? (this.handMesh.position.copy(lI),
										this.handMesh.quaternion.copy(dI))
									: e.getWeaponConfig() == null
										? e instanceof Nf ||
											e instanceof jf ||
											e instanceof Kg ||
											Bh(e)?.heldPose === `tool`
											? (this.handMesh.position.copy(lI),
												this.handMesh.rotation.copy(uI))
											: (this.handMesh.position.copy(fI),
												this.handMesh.rotation.copy(pI))
										: (this.handMesh.position.copy(yI),
											this.handMesh.quaternion.copy(_I)),
					this.handfulMeshes.length))
			) {
				let t = e.heldDisplaySize() / 16,
					n = e.drawAsBlock() ? XAe : YAe;
				for (let e = 0; e < this.handfulMeshes.length; e++) {
					let r = this.handfulMeshes[e];
					if (!r.visible) continue;
					r.position.copy(this.handMesh.position),
						r.quaternion.copy(this.handMesh.quaternion);
					let [i, a, o] = n[e];
					r.translateX(-i * t), r.translateY(-a * t), r.translateZ(-o * t);
				}
			}
		}
		renderHand(e) {
			if (!e) {
				this.handMesh && (this.handMesh.visible = !1),
					this.handTesr && (this.handTesr.visible = !1);
				for (let e of this.handfulMeshes) e.visible = !1;
				this.lastActiveItem = null;
				return;
			}
			this.item = e.item;
			let t = e.item,
				n = t.heldDisplaySize(),
				r = this.rightHand;
			this.handMesh ||
				((this.handMesh = new MF(e, n, void 0, e.hasEffect()).children[0]),
				(this.handMesh.name = `item`),
				r?.add(this.handMesh));
			let i =
				t.equals(W.fishing_rod) &&
				this.entity instanceof pg &&
				this.entity.fishEntity != null;
			if (e.equals(this.lastActiveItem) && i === this.lastCast) return;
			(this.lastActiveItem = e.clone()), (this.lastCast = i);
			let a = t.isItemBlock() && t.block.getRenderType() === Yp.TESR,
				o = !1;
			a &&
				(this.handTesr &&
					(this.handTesr.parent?.remove(this.handTesr),
					this.handTesr.dispose()),
				(this.handTesr = JL.getTileEntityMesh(t.block)),
				this.handTesr != null &&
					(this.handTesr.scale.setScalar(0.4),
					r?.add(this.handTesr),
					(this.handMesh.visible = !1),
					(o = !0))),
				o ||
					((this.handMesh.visible = !0),
					this.handTesr && (this.handTesr.visible = !1)),
				t.equals(W.bow)
					? new MF(Cg.BOW_TEXTURES[0], n, this.handMesh, e.hasEffect())
					: i
						? new MF(Ug.CAST_TEXTURE, n, this.handMesh, e.hasEffect())
						: o || new MF(e, n, this.handMesh, e.hasEffect());
			let s = !(t instanceof Xg) && !o && this.handMesh.visible;
			this.updateHandfulCopies(e, n, s ? JAe(e.stackSize) - 1 : 0),
				this.lXBZmcfGyqZiFVAhWY();
		}
		updateHandfulCopies(e, t, n) {
			for (let r = 0; r < Math.max(n, this.handfulMeshes.length); r++) {
				let i = this.handfulMeshes[r];
				if (r >= n) {
					i && (i.visible = !1);
					continue;
				}
				i
					? new MF(e, t, i, e.hasEffect())
					: ((i = new MF(e, t, void 0, e.hasEffect()).children[0]),
						(i.name = `item`),
						(this.handfulMeshes[r] = i),
						this.rightHand.add(i)),
					(i.visible = !0);
			}
		}
		positionOffHand() {
			let e = this.offHandItem;
			!this.offHandMesh ||
				!e ||
				!this.offHandMesh.visible ||
				(e.drawAsBlock()
					? (this.offHandMesh.position.copy(aI),
						this.offHandMesh.rotation.copy(oI))
					: e.equals(W.bow)
						? (this.offHandMesh.position.copy(sI),
							this.offHandMesh.rotation.copy(cI))
						: e.equals(W.fishing_rod)
							? (this.offHandMesh.position.copy(lI),
								this.offHandMesh.quaternion.copy(dI))
							: e.getWeaponConfig() == null
								? e instanceof Nf ||
									e instanceof jf ||
									e instanceof Kg ||
									Bh(e)?.heldPose === `tool`
									? (this.offHandMesh.position.copy(lI),
										this.offHandMesh.rotation.copy(uI))
									: (this.offHandMesh.position.copy(fI),
										this.offHandMesh.rotation.copy(pI))
								: (this.offHandMesh.position.copy(yI),
									this.offHandMesh.quaternion.copy(_I)));
		}
		renderOffHand(e) {
			if (!e) {
				this.offHandMesh && (this.offHandMesh.visible = !1),
					(this.lastOffHandItem = null),
					(this.offHandItem = null);
				return;
			}
			this.offHandItem = e.item;
			let t = e.item,
				n = t.heldDisplaySize();
			this.offHandMesh ||
				((this.offHandMesh = new MF(e, n, void 0, e.hasEffect()).children[0]),
				(this.offHandMesh.name = `offhandItem`),
				this.leftHand?.add(this.offHandMesh)),
				!e.equals(this.lastOffHandItem) &&
					((this.lastOffHandItem = e.clone()),
					t.isItemBlock() && t.block.getRenderType() === Yp.TESR
						? (this.offHandMesh.visible = !1)
						: ((this.offHandMesh.visible = !0),
							new MF(e, n, this.offHandMesh, e.hasEffect())),
					this.lXBZmcfGyqZiFVAhWY());
		}
		renderBackpack(e) {
			let t = e?.item instanceof jg ? e : null,
				n = t?.item.name ?? null;
			if (n === this.lastBackpackItemName) {
				this.backpackMesh && (this.backpackMesh.visible = !!t);
				return;
			}
			if (
				((this.lastBackpackItemName = n),
				(this.backpackMesh &&=
					(this.backpackMesh.parent?.remove(this.backpackMesh),
					this.backpackMesh.traverse((e) => e.geometry?.dispose?.()),
					null)),
				!t || !this.torso)
			)
				return;
			let r = t.item.getBlockForm();
			if (!r) return;
			let i = r.getModelCached(r.defaultState),
				a = J.setGeometry(J.getGeometryData(i, r, 0.85));
			a.translate(-0.85 / 2, -0.85 * 0.45, (11.25 / 16) * -0.85);
			let o = new Dn(a, Y.materialTransparent);
			(o.name = `wornBackpack`),
				(o.rotation.y = Math.PI),
				o.position.set(0, 0.05, 0.08),
				lP(o),
				this.torso.add(o),
				(this.backpackMesh = o);
		}
		uGwglGSzwdcwwpb(e, t = 1) {
			if (!this.skeleton) return;
			let n = this.entity.id !== Z.id && !this.fakePlayer;
			n &&
				e &&
				!this.lastLitTint.equals(e) &&
				(this.lastLitTint.copy(e), _Oe(this));
			let r = (r) => {
				let i = r.material;
				e &&
					(n
						? (r.userData._litTint || (r.userData._litTint = new Sr())).copy(e)
						: (i.color = e)),
					(i.opacity = t);
			};
			for (let e in this.meshes) r(this.meshes[e]);
			this.skinnedBody && r(this.skinnedBody), this.lodBody && r(this.lodBody);
			for (let e in this.skinnedRig) r(this.skinnedRig[e]);
		}
		renderPositionAndRotation() {
			this.position.distanceTo(this.entity.pos) > 16
				? this.position.copy(this.entity.pos)
				: super.render(),
				this.rotYaw.slerp(
					SI.setFromAxisAngle(bI, this.entity.yaw + Math.PI),
					0.1,
				),
				this.rotPitch.slerp(SI.setFromAxisAngle(xI, this.entity.pitch), 0.1),
				this.neck.quaternion.copy(this.rotYaw),
				this.headPivot.quaternion.copy(this.rotPitch);
		}
		YCSIBRWPlEZNLxo() {
			let e = this.entity.getPartialTicks(),
				t =
					this.entity.prevLimbSwingAmount +
					(this.entity.limbSwingAmount - this.entity.prevLimbSwingAmount) * e;
			return t > 1 && (t = 1), this.entity.sneak && t > 0.5 && (t = 0.5), t;
		}
		iaWKMuPZdJ(e = new E()) {
			return this.body.getWorldDirection(e), e;
		}
		UzuUYayCtkhBK() {
			let e = this.entity.getCustomNameTag() || ``,
				t = e.startsWith(Nje);
			(this.nameTagData.scale = t ? 2 : 1),
				(this.nameTagText = t ? e.slice(5) : e),
				(this.nameTagColor = `white`),
				(this.nameTagOpacity = 1);
		}
		WkxegrMHSlQjtL() {
			return 0.4 + this.entity.height;
		}
		rHpTDXFSfrNnZe() {
			return !0;
		}
		UWPAGgOZZBKPK() {
			if (
				this.renderArmorOnly ||
				this.fakePlayer ||
				(this.entity.id === Z.id &&
					Z.perspective === RZ.Perspective.FIRST_PERSON) ||
				!this.nameTagText ||
				!this.rHpTDXFSfrNnZe()
			)
				return;
			let e = this.position,
				t = this.nameTagData;
			(t.text = this.nameTagText),
				(t.color = this.nameTagColor),
				(t.x = e.x),
				(t.y = e.y + this.WkxegrMHSlQjtL()),
				(t.z = e.z),
				(t.opacity = this.nameTagOpacity),
				QP.submit(this.entity.id, t);
		}
		EPpLdKvBklS() {
			let e = T.entities.value;
			if (
				e === `Normal` ||
				this.entity.id === Z.id ||
				this.fakePlayer ||
				(this.entity instanceof pg && this.entity.isSpectator())
			)
				return (this.fastLOD = !1);
			if (e === `Fastest`) return (this.fastLOD = !0);
			let t = Z.pos.distanceToSquared(this.entity.pos);
			return (
				this.fastLOD
					? t < Mje && (this.fastLOD = !1)
					: t > jje && (this.fastLOD = !0),
				this.fastLOD
			);
		}
		syncHeadDraw() {
			let e = this.meshes.head,
				t = this.skinnedBody;
			if (!e || !t || !t.userData._drawsHead) return;
			let n = QN();
			t.geometry.setDrawRange(0, n ? t.userData._bodyOnlyIndices : 1 / 0),
				e.layers.set(t.visible && !n ? 31 : 0);
		}
		kNKdmZAF(e) {
			this.lodFar = e;
			let t = this.entity instanceof pg && this.entity.isSpectator(),
				n = this.renderArmorOnly;
			if (
				(this.skinnedBody && (this.skinnedBody.visible = !e && !t && !n),
				this.meshes.head && (this.meshes.head.visible = (t || !e) && !n),
				this.skinnedArmor)
			)
				for (let n in this.skinnedArmor)
					this.skinnedArmor[n].visible =
						!e && !t && !!this.skinnedArmor[n].userData._equipped;
			if (
				((this.rightHand.visible = !e && !t),
				(this.leftHand.visible = !e && !t),
				this.lodBody && (this.lodBody.visible = e && !t && !n),
				this.lodArmor)
			)
				for (let n in this.lodArmor)
					this.lodArmor[n].visible =
						e && !t && !!this.lodArmor[n].userData._equipped;
			this.syncHeadDraw();
		}
		kixVDJCnaOSmHjNQmg(e) {
			let t = this.renderArmorOnly !== e;
			(this.renderArmorOnly = e),
				e ? this.vKDvNNEMixWLcC() : t && this.EGtYqzdrJnzCJCOiUVuK();
		}
		vKDvNNEMixWLcC() {
			this.skinnedBody && (this.skinnedBody.visible = !1),
				this.lodBody && (this.lodBody.visible = !1);
			for (let e in this.skinnedRig) this.skinnedRig[e].visible = !1;
			for (let e in this.meshes) this.meshes[e].visible = !1;
			this.syncHeadDraw();
		}
		EGtYqzdrJnzCJCOiUVuK() {
			if (!this.skinnedBody) {
				let e = this.entity instanceof pg && this.entity.isSpectator();
				for (let t in this.meshes) this.meshes[t].visible = !e || t === `head`;
			}
			for (let e in this.skinnedRig) this.skinnedRig[e].visible = !0;
			this.kNKdmZAF(this.lodFar);
		}
		render() {
			let {
				leftHip: e,
				rightHip: t,
				leftKneeJoint: n,
				rightKneeJoint: r,
				leftShoulder: i,
				rightShoulder: a,
				leftElbowJoint: o,
				rightElbowJoint: s,
			} = this;
			if (Z.id != this.entity.id && !this.visible) {
				this.entity.eSfzqIreFHldsrmrxIjLoP() &&
					(this.entity.getCustomNameTag() !== this.prevCustomName &&
						(this.UzuUYayCtkhBK(),
						(this.prevCustomName = this.entity.getCustomNameTag())),
					this.position.copy(this.entity.pos),
					this.UWPAGgOZZBKPK());
				return;
			}
			let c = this.EPpLdKvBklS();
			c !== this.lodFar && this.kNKdmZAF(c),
				this.entity.getCustomNameTag() !== this.prevCustomName &&
					(this.UzuUYayCtkhBK(),
					(this.prevCustomName = this.entity.getCustomNameTag()));
			let l = this.entity.mesh,
				u = this.entity.hurtTime > 0 || this.entity.deathTime > 0;
			u !== this.prevHurtTint &&
				(l.uGwglGSzwdcwwpb(u ? Tje : CI), (this.prevHurtTint = u)),
				this.renderPositionAndRotation(),
				this.UWPAGgOZZBKPK();
			let d =
					(this.entity.id === Z.id && Z.ridingEntity) ||
					this.entity.ridingEntity,
				f = this.entity.getPartialTicks(),
				p = d ? 0 : this.YCSIBRWPlEZNLxo();
			if (d) {
				let c = d instanceof vp ? d.yaw + Math.PI : d.yaw + Math.PI / 2;
				this.body.quaternion.slerp(SI.setFromAxisAngle(bI, c), 0.1),
					(e.rotation.x = Math.PI / 2),
					(t.rotation.x = Math.PI / 2),
					(e.rotation.z = -Math.PI / 16),
					(t.rotation.z = Math.PI / 16),
					(n.rotation.x = 0),
					(r.rotation.x = 0),
					(i.rotation.x = 0),
					(a.rotation.x = 0),
					(o.rotation.x = 0),
					(s.rotation.x = 0);
				return;
			} else {
				this.body.getWorldQuaternion(Eje);
				let n = this.neck.quaternion.angleTo(this.body.quaternion),
					r = Math.PI / 4;
				if (n > r) {
					let e = n * 2 + r;
					this.body.quaternion.slerp(this.neck.quaternion, $.delta * e);
				}
				if (this.entity.limbSwingAmount > 0.01) {
					let i = kje
							.copy(this.position)
							.sub(this.entity.pos)
							.setY(0)
							.normalize(),
						a = this.iaWKMuPZdJ(Aje),
						o = Dje.setFromUnitVectors(a, i),
						s = Oje.copy(this.body.quaternion).premultiply(o),
						c = Math.abs(r - n) + 0.2;
					this.neck.quaternion.angleTo(this.body.quaternion) < r &&
						this.body.quaternion.slerp(s, c * $.delta * 8),
						(e.rotation.z = 0),
						(t.rotation.z = 0);
				}
			}
			if (c) return;
			let m = this.entity.isSprinting(),
				h = m ? 0.5 : 0.4,
				g = this.entity.limbSwing,
				_ = this.entity.limbSwingAmount,
				v = g - _ * (1 - f),
				y = 0.6 + (m ? 0.6 * _ : 0),
				b = m ? 1 : 0.6,
				ee = 0.6 + (m ? 0.6 * _ : 0),
				te = 0.5,
				ne = (Math.PI / 6) * _,
				re = (Math.PI / 12) * _,
				x = Math.cos(v * h),
				ie = Math.cos(v * h + Math.PI);
			(e.rotation.x = ie * y * p), (t.rotation.x = x * y * p);
			let ae = _ > 0.1 ? re : 0;
			(n.rotation.x = rI(x, p, b, ae)),
				(r.rotation.x = rI(ie, p, b, ae)),
				(i.rotation.x = x * p * ee),
				(a.rotation.x = ie * p * ee);
			let oe = m ? ne : 0;
			(o.rotation.x = iI(x, p, te, oe)), (s.rotation.x = iI(ie, p, te, oe));
		}
		JFVntuSomaToOrpkRGG(e, t) {
			return e.ticksExisted + t;
		}
	},
	TI = class extends wI {
		constructor(e) {
			super(e);
		}
		recreate() {
			this.clear(), this.add(this.getModel());
		}
		render() {
			super.render(), this.scale.setScalar(this.entity.isChild() ? 0.5 : 1);
		}
	},
	EI = class extends TI {
		model;
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			return new PF(this);
		}
		render() {
			super.render();
			let { leftHip: e, rightHip: t, leftShoulder: n } = this;
			this.skeleton.position.set(0, le, 0),
				this.neck.position.set(0, -0.075, 0),
				this.torso.position.set(0, -0.45, 0),
				e.position.set(-2 / 16, -1.2 - Re, 0),
				t.position.set(2 / 16, -1.2 - Re, 0),
				n.position.set(-0.375, -0.15, 0),
				this.rightShoulder.position.set(0.375, -0.15, 0);
		}
	},
	Pje = class extends EI {
		getModel() {
			return (this.model = new qAe(this)), this.model;
		}
		async updateArmor() {
			await this.model?.skinLoaded, this.model?.setArmor(this);
		}
	},
	Fje = {
		faces: [
			{
				comment: `// horizontal plane`,
				dir: [0, 1, 0],
				corners: [
					{ pos: [-2.5, 0, 8], uv: [16, 5] },
					{ pos: [2.5, 0, 8], uv: [16, 0] },
					{ pos: [-2.5, 0, -8], uv: [0, 5] },
					{ pos: [2.5, 0, -8], uv: [0, 0] },
				],
			},
			{
				comment: `// vertical plane`,
				dir: [0, 1, 0],
				corners: [
					{ pos: [0, 2.5, -8], uv: [0, 0] },
					{ pos: [0, -2.5, -8], uv: [0, 5] },
					{ pos: [0, 2.5, 8], uv: [16, 0] },
					{ pos: [0, -2.5, 8], uv: [16, 5] },
				],
			},
			{
				comment: `// back plane`,
				dir: [0, 1, 0],
				corners: [
					{ pos: [2.5, -2.5, -7], uv: [0, 10] },
					{ pos: [-2.5, -2.5, -7], uv: [0, 5] },
					{ pos: [2.5, 2.5, -7], uv: [5, 10] },
					{ pos: [-2.5, 2.5, -7], uv: [5, 5] },
				],
			},
		],
	},
	Ije = class e extends J {
		constructor(t = -1) {
			super(),
				this.add(new Dn(this.generateGeometry(`arrow`), e.materialFor(t)));
		}
		static materialFor(e) {
			let t = Y.entityMaterials.arrow;
			if (e < 0 || !t) return t;
			let n = t.clone();
			return (n.color = new Sr(e)), n;
		}
		generateGeometry(e) {
			let t = Fje,
				n = [],
				r = [],
				i = [],
				a = [],
				o = Y.entityUVSize[e],
				s = TM / o.width,
				c = TM / o.height;
			for (let { dir: e, corners: o } of t.faces) {
				let t = n.length / 3;
				for (let { pos: t, uv: a } of o)
					n.push(t[0] / 16, t[1] / 16, t[2] / 16),
						r.push(...e),
						i.push(a[0] * c, 1 - a[1] * s);
				a.push(t, t + 1, t + 2, t + 2, t + 1, t + 3);
			}
			return J.setGeometry({ positions: n, normals: r, uvs: i, indices: a });
		}
	},
	Lje = class extends FF {
		pitchObject = new vn();
		yawObject = new vn();
		finalPitch = 0;
		constructor(e, t, n) {
			super(e);
			let r = new Ije(e.arrowColor);
			(r.position.z = -0.25),
				r.updateMatrix(),
				this.pitchObject.add(r),
				this.yawObject.add(this.pitchObject),
				this.add(this.yawObject),
				(this.pitchObject.rotation.x = -e.pitch),
				(this.yawObject.rotation.y = e.yaw),
				this.position.copy(e.pos),
				this.rotYaw.setFromAxisAngle(new E(0, 1, 0), e.yaw),
				this.rotPitch.setFromAxisAngle(new E(1, 0, 0), -e.pitch),
				(this.entity.shootingEntity = t),
				(this.entity.motion = n);
		}
		render() {
			super.render(),
				this.rotYaw.slerp(SI.setFromAxisAngle(bI, this.entity.yaw), 0.1),
				this.rotPitch.slerp(SI.setFromAxisAngle(xI, -this.entity.pitch), 0.1),
				this.yawObject.quaternion.copy(this.rotYaw),
				this.pitchObject.quaternion.copy(this.rotPitch);
			let e = this.entity.getPartialTicks();
			this.entity.arrowShake > 0
				? ((e =
						((-Math.sin(
							(((Date.now() / 50) * this.entity.arrowShake) / 7) * 3,
						) *
							Math.PI) /
							180) *
						this.entity.arrowShake),
					(this.pitchObject.rotation.x = this.finalPitch + e))
				: (this.finalPitch = this.pitchObject.rotation.x);
		}
	},
	Rje = class extends J {
		constructor(e) {
			super(),
				(this.skinName = `boat.` + e.entity.texture.replace(`_boat`, ``)),
				(this.parts.bottom = J.addBox(0, 0, 28, 16, 3)),
				(this.parts.back = J.addBox(0, 19, 16, 6, 2)),
				(this.parts.front = J.addBox(0, 27, 16, 6, 2)),
				(this.parts.left = J.addBox(0, 35, 28, 6, 2)),
				(this.parts.right = J.addBox(0, 43, 28, 6, 2)),
				this.addBoat();
		}
		addBoat() {
			let e = this.initGeometry(`bottom`);
			e.rotateX(Math.PI / 2);
			let t = this.initGeometry(`back`);
			t.rotateY(Math.PI / 2), t.translate(-15 / 16, 4 / 16, 0);
			let n = this.initGeometry(`front`);
			n.rotateY(Math.PI / 2), n.translate(15 / 16, 4 / 16, 0);
			let r = this.initGeometry(`left`);
			r.translate(0, 4 / 16, 9 / 16);
			let i = this.initGeometry(`right`);
			i.translate(0, 4 / 16, -9 / 16);
			let a = this.initMeshWithGeometries([e, t, n, r, i]);
			this.add(a);
		}
	},
	zje = class extends FF {
		constructor(e) {
			super(e),
				this.entity.setPosition(e.pos.x, e.pos.y, e.pos.z),
				this.add(new Rje(this));
		}
		GIVpwEZySxM() {
			let e = this.entity,
				t = e.getPartialTicks();
			t < 0 ? (t = 0) : t > 1 && (t = 1),
				e.prevPos.distanceToSquared(e.pos) > 16
					? this.position.copy(e.pos)
					: this.position.lerpVectors(e.prevPos, e.pos, t);
			let n = e.yaw - e.prevYaw;
			for (; n > Math.PI; ) n -= 2 * Math.PI;
			for (; n < -Math.PI; ) n += 2 * Math.PI;
			this.quaternion.setFromAxisAngle(bI, e.prevYaw + n * t);
		}
		render() {
			this.GIVpwEZySxM();
		}
		HQOBCBISBIYrHSH() {
			this.GIVpwEZySxM();
		}
	},
	Bje = class extends J {
		skinName = `cat.tabby`;
		bodyTilt;
		tailJoint;
		constructor(e) {
			super(),
				(this.parts.head = J.addBox(0, 0, 5, 4, 5)),
				(this.parts.nose = J.addBox(0, 24, 3, 2, 2)),
				(this.parts.earL = J.addBox(0, 10, 1, 1, 2)),
				(this.parts.earR = J.addBox(6, 10, 1, 1, 2)),
				(this.parts.torso = J.addBox(20, 0, 4, 16, 6)),
				(this.parts.tail1 = J.addBox(0, 15, 1, 8, 1)),
				(this.parts.tail2 = J.addBox(4, 15, 1, 8, 1)),
				(this.parts.leftArm = J.addBox(40, 0, 2, 10, 2)),
				(this.parts.rightArm = J.addBox(40, 0, 2, 10, 2)),
				(this.parts.leftLeg = J.addBox(8, 13, 2, 6, 2)),
				(this.parts.rightLeg = J.addBox(8, 13, 2, 6, 2)),
				this.addBodyParts(e),
				this.assembleBody(e),
				(this.skinnedParts = [
					`head`,
					`nose`,
					`earL`,
					`earR`,
					`torso`,
					`tail1`,
					`tail2`,
					`leftArm`,
					`rightArm`,
					`leftLeg`,
					`rightLeg`,
				]),
				queueMicrotask(() => this.bakeSkinnedRig(e, this.skinnedParts));
		}
		addHead(e) {
			(e.meshes.head = this.initMesh(`head`)),
				(e.meshes.nose = this.initMesh(`nose`)),
				(e.meshes.earL = this.initMesh(`earL`)),
				(e.meshes.earR = this.initMesh(`earR`)),
				e.meshes.head.position.set(0, 0, -0.0313),
				e.meshes.nose.position.set(0, -0.0625, -0.1875),
				e.meshes.earL.position.set(-0.094, 0.1563, 0.0625),
				e.meshes.earR.position.set(0.094, 0.1563, 0.0625),
				e.headPivot.clear(),
				e.headPivot.add(
					e.meshes.head,
					e.meshes.nose,
					e.meshes.earL,
					e.meshes.earR,
				),
				e.headPivot.position.set(0, 0, 0),
				(e.neck = new vn()),
				e.neck.add(e.headPivot),
				e.neck.position.set(0, 0.5625, -0.5625);
		}
		addTorso(e) {
			(this.bodyTilt = new vn()),
				this.bodyTilt.position.set(0, 0.4375, -0.2),
				(e.bodyTilt = this.bodyTilt),
				(e.meshes.torso = this.initMesh(`torso`)),
				(e.meshes.torso.rotation.x = -Math.PI / 2),
				e.meshes.torso.position.set(0, 0, 0.2625),
				(e.torso = e.meshes.torso),
				this.bodyTilt.add(e.meshes.torso);
		}
		addTail(e) {
			(this.tailJoint = new vn()),
				this.tailJoint.position.set(0, 0.5625, 0.5),
				(e.tailJoint = this.tailJoint),
				(e.meshes.tail1 = this.initMesh(`tail1`)),
				e.meshes.tail1.position.set(0, -0.131, 0.215),
				(e.meshes.tail1.rotation.x = -0.9),
				(e.meshes.tail2 = this.initMesh(`tail2`)),
				e.meshes.tail2.position.set(0, -0.531, 0.495),
				(e.meshes.tail2.rotation.x = -0.5),
				this.tailJoint.add(e.meshes.tail1, e.meshes.tail2);
		}
		addLegs(e) {
			(e.meshes.leftArm = this.initMesh(`leftArm`)),
				(e.meshes.rightArm = this.initMesh(`rightArm`)),
				(e.meshes.leftLeg = this.initMesh(`leftLeg`)),
				(e.meshes.rightLeg = this.initMesh(`rightLeg`)),
				e.meshes.leftArm.position.set(0, -0.3125, 0.0625),
				e.meshes.rightArm.position.set(0, -0.3125, 0.0625),
				e.meshes.leftLeg.position.set(0, -0.1875, 0.125),
				e.meshes.rightLeg.position.set(0, -0.1875, 0.125),
				(e.leftShoulder = new vn()),
				e.leftShoulder.add(e.meshes.leftArm),
				e.leftShoulder.position.set(0.075, 0.619, -0.3125),
				(e.rightShoulder = new vn()),
				e.rightShoulder.add(e.meshes.rightArm),
				e.rightShoulder.position.set(-0.075, 0.619, -0.3125),
				(e.leftHip = new vn()),
				e.leftHip.add(e.meshes.leftLeg),
				e.leftHip.position.set(0.069, 0.375, 0.3125),
				(e.rightHip = new vn()),
				e.rightHip.add(e.meshes.rightLeg),
				e.rightHip.position.set(-0.069, 0.375, 0.3125);
		}
		addBodyParts(e) {
			this.addHead(e), this.addTorso(e), this.addTail(e), this.addLegs(e);
		}
		assembleBody(e) {
			e.body.clear(),
				e.body.add(this.bodyTilt),
				e.body.add(this.tailJoint),
				e.body.add(e.leftShoulder),
				e.body.add(e.rightShoulder),
				e.body.add(e.leftHip),
				e.body.add(e.rightHip),
				e.body.add(e.neck),
				e.skeleton.add(e.body),
				e.add(e.skeleton);
		}
	},
	DI = class extends J {
		skinName = `cat.cat_collar`;
		constructor(e) {
			super(),
				(this.parts.headCollar = J.addBox(0, 0, 5, 4, 5)),
				(this.parts.torsoCollar = J.addBox(20, 0, 4, 16, 6));
			let t = 1.06;
			(e.meshes.headCollar = this.initMesh(`headCollar`)),
				e.meshes.headCollar.scale.setScalar(t),
				e.meshes.headCollar.position.set(0, 0, -0.0313),
				e.headPivot.add(e.meshes.headCollar),
				(e.meshes.torsoCollar = this.initMesh(`torsoCollar`)),
				e.meshes.torsoCollar.scale.setScalar(t),
				e.torso.add(e.meshes.torsoCollar),
				(this.skinnedParts = [`headCollar`, `torsoCollar`]),
				queueMicrotask(() => this.bakeSkinnedRig(e, this.skinnedParts));
		}
	},
	Vje = `cat.tabby`,
	OI = new Wn(),
	Hje = class extends TI {
		collar;
		bodyTilt;
		tailJoint;
		variantMaterials = [];
		wasSitting = !1;
		constructor(e) {
			super(e),
				this.add(this.getModel()),
				(this.collar = new DI(this)),
				this.add(this.collar),
				this.KzzljwXgJRGsaVQZvwBKH();
		}
		getModel() {
			return new Bje(this);
		}
		recreate() {
			super.recreate(),
				(this.collar = new DI(this)),
				this.add(this.collar),
				this.KzzljwXgJRGsaVQZvwBKH();
		}
		KzzljwXgJRGsaVQZvwBKH() {
			this.variantMaterials = hy.map((e) => this.gQcrhsJSRVaHNzJ(`cat.${e}`));
		}
		gQcrhsJSRVaHNzJ(e) {
			let t = Y.skinManager.getSkin(e)?.atlasMat;
			return (
				t && t.transparent && ((t.transparent = !1), (t.needsUpdate = !0)), t
			);
		}
		render() {
			super.render(),
				OI.copy(this.neck.quaternion),
				this.neck.quaternion.copy(this.body.quaternion).invert().multiply(OI);
			let e = this.skinnedRig[Vje];
			if (e) {
				let t =
					this.variantMaterials[this.entity.fjbDoLijCt()] ??
					this.variantMaterials[0];
				t && e.material !== t && (e.material = t);
			}
			let t = this.skinnedRig[`cat.cat_collar`];
			t && (t.visible = this.entity.isTamed() && e?.visible !== !1),
				this.MuibmswHtUxP(this.entity.isSitting());
		}
		MuibmswHtUxP(e) {
			let {
				leftShoulder: t,
				rightShoulder: n,
				leftHip: r,
				rightHip: i,
				headPivot: a,
				bodyTilt: o,
				tailJoint: s,
			} = this;
			e
				? ((this.wasSitting = !0),
					o && (o.position.set(0, 0.48, -0.26), (o.rotation.x = Math.PI / 6)),
					a.position.set(0, 0.0575, 0.0625),
					t.position.set(0.075, 0.619, -0.3125),
					n.position.set(-0.075, 0.619, -0.3125),
					t.rotation.set(0, 0, 0),
					n.rotation.set(0, 0, 0),
					r.position.set(0.075, 0.15, 0.18),
					i.position.set(-0.075, 0.15, 0.18),
					r.rotation.set(1.5, 0, 0),
					i.rotation.set(1.5, 0, 0),
					s && (s.position.set(0, 0.12, 0.3), s.rotation.set(-0.7, 0, 0)))
				: (o && (o.position.set(0, 0.4375, -0.2), (o.rotation.x = 0)),
					a.position.set(0, 0, 0),
					t.position.set(0.075, 0.619, -0.3125),
					n.position.set(-0.075, 0.619, -0.3125),
					r.position.set(0.069, 0.375, 0.3125),
					i.position.set(-0.069, 0.375, 0.3125),
					s && (s.position.set(0, 0.5625, 0.5), s.rotation.set(0, 0, 0)),
					(this.wasSitting &&=
						(r.rotation.set(0, 0, 0),
						i.rotation.set(0, 0, 0),
						t.rotation.set(0, 0, 0),
						n.rotation.set(0, 0, 0),
						!1)));
		}
	},
	Uje = class extends J {
		legOffsetX = 1.5 / 16;
		legOffsetY = 3 / 16;
		armOffsetX = 3.5 / 16;
		armOffsetY = 8 / 16;
		skinName = `chicken`;
		constructor(e) {
			super(),
				(this.parts.head = J.addBox(0, 0, 4, 6, 3)),
				(this.parts.bill = J.addBox(14, 0, 4, 2, 2)),
				(this.parts.chin = J.addBox(14, 4, 2, 2, 2)),
				(this.parts.torso = J.addBox(0, 9, 6, 8, 6)),
				(this.parts.leftLeg = J.addBox(26, 0, 3, 5, 3)),
				(this.parts.rightLeg = J.addBox(26, 0, 3, 5, 3)),
				(this.parts.leftWing = J.addBox(24, 13, 1, 4, 6)),
				(this.parts.rightWing = J.addBox(24, 13, 1, 4, 6)),
				this.addBodyParts(e),
				this.assembleBody(e),
				(this.skinnedParts = [
					`head`,
					`bill`,
					`chin`,
					`torso`,
					`leftLeg`,
					`rightLeg`,
					`leftWing`,
					`rightWing`,
				]),
				queueMicrotask(() => this.bakeSkinnedRig(e, this.skinnedParts));
		}
		addHead(e) {
			(e.meshes.head = this.initMesh(`head`)),
				(e.meshes.bill = this.initMesh(`bill`)),
				(e.meshes.chin = this.initMesh(`chin`)),
				e.meshes.bill.position.set(0, 0, -0.15),
				e.meshes.chin.position.set(0, -0.125, -0.1),
				e.headPivot.clear(),
				e.headPivot.add(e.meshes.head, e.meshes.bill, e.meshes.chin),
				e.headPivot.position.set(0, 0.75, -0.25),
				(e.neck = new vn()),
				e.neck.add(e.headPivot);
		}
		addTorso(e) {
			(e.meshes.torso = this.initMesh(`torso`)),
				(e.meshes.torso.rotation.x = -Math.PI / 2),
				(e.meshes.torso.position.y = 0.5),
				(e.torso = e.meshes.torso);
		}
		addWings(e) {
			(e.meshes.leftWing = this.initMesh(`leftWing`)),
				(e.meshes.rightWing = this.initMesh(`rightWing`));
			let t = 4 / 16;
			(e.meshes.leftWing.position.y = -0.25),
				(e.meshes.rightWing.position.y = -0.25),
				(e.meshes.leftWing.position.x = -this.armOffsetX),
				(e.meshes.rightWing.position.x = this.armOffsetX),
				(e.leftShoulder = new vn()),
				e.leftShoulder.add(e.meshes.leftWing),
				e.leftShoulder.position.set(0, this.armOffsetY + t, 0),
				(e.rightShoulder = new vn()),
				e.rightShoulder.add(e.meshes.rightWing),
				e.rightShoulder.position.set(0, this.armOffsetY + t, 0);
		}
		addLegs(e) {
			(e.meshes.leftLeg = this.initMesh(`leftLeg`, !0)),
				(e.meshes.rightLeg = this.initMesh(`rightLeg`, !0)),
				(e.meshes.leftLeg.position.y = -this.legOffsetY),
				(e.meshes.rightLeg.position.y = -this.legOffsetY),
				(e.meshes.leftLeg.position.x = -this.legOffsetX),
				(e.meshes.rightLeg.position.x = this.legOffsetX),
				(e.leftHip = new vn()),
				e.leftHip.add(e.meshes.leftLeg),
				e.leftHip.position.set(0, this.legOffsetY * 2, 0),
				(e.rightHip = new vn()),
				e.rightHip.add(e.meshes.rightLeg),
				e.rightHip.position.set(0, this.legOffsetY * 2, 0);
		}
		addBodyParts(e) {
			this.addHead(e), this.addTorso(e), this.addLegs(e), this.addWings(e);
		}
		assembleBody(e) {
			e.body.clear(),
				e.body.add(e.torso),
				e.body.add(e.leftShoulder),
				e.body.add(e.rightShoulder),
				e.body.add(e.leftHip),
				e.body.add(e.rightHip),
				e.skeleton.add(e.body),
				e.skeleton.add(e.neck),
				e.add(e.skeleton);
		}
	},
	Wje = class extends TI {
		leftWing = new vn();
		rightWing = new vn();
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			return new Uje(this);
		}
		render() {
			super.render();
			let { leftShoulder: e, rightShoulder: t } = this;
			(e.rotation.x = 0), (t.rotation.x = 0);
			let n = this.entity.getPartialTicks(),
				r =
					this.entity.prevWingRotation +
					(this.entity.wingRotation - this.entity.prevWingRotation) * n,
				i =
					this.entity.prevDestPos +
					(this.entity.destPos - this.entity.prevDestPos) * n,
				a = (Math.sin(r) + 1) * i;
			(e.rotation.z = a), (t.rotation.z = -a);
		}
	},
	kI = class extends J {
		skinName;
		legOffsetX = 2.5 / 16;
		legOffsetY = 3 / 16;
		legOffsetZFront = -5 / 16;
		legOffsetZBack = 7 / 16;
		constructor(e, t, n = 6) {
			super(),
				(this.skinName = t),
				(this.parts.head = J.addBox(0, 0, 8, 8, 8)),
				(this.parts.torso = J.addBox(28, 8, 10, 16, 8)),
				(this.parts.leftArm = J.addBox(0, 16, 4, n, 4)),
				(this.parts.rightArm = J.addBox(0, 16, 4, n, 4)),
				(this.parts.leftLeg = J.addBox(0, 16, 4, n, 4)),
				(this.parts.rightLeg = J.addBox(0, 16, 4, n, 4)),
				(this.skinnedParts = [
					`head`,
					`torso`,
					`leftArm`,
					`rightArm`,
					`leftLeg`,
					`rightLeg`,
				]),
				this.addAdjustments(e),
				this.addBodyParts(e),
				this.assembleBody(e),
				e.skeleton.scale.set(0.95, 0.95, 0.95),
				queueMicrotask(() => this.bakeSkinnedRig(e, this.skinnedParts));
		}
		addHead(e) {
			(e.meshes.head = this.initMesh(`head`)),
				e.meshes.head.position.set(0, 0.75, -0.75),
				(e.neck = new vn()),
				e.neck.add(e.meshes.head),
				e.neck.position.set(0, -0.075, 0);
		}
		addTorso(e) {
			(e.meshes.torso = this.initMesh(`torso`)),
				(e.torso = e.meshes.torso),
				(e.torso.rotation.x = -Math.PI / 2),
				(e.torso.position.y = 0.5);
		}
		addLegs(e) {
			(e.meshes.leftArm = this.initMesh(`leftArm`)),
				(e.meshes.leftArm.position.y = -this.legOffsetY),
				(e.meshes.leftArm.position.x = -this.legOffsetX),
				(e.meshes.rightArm = this.initMesh(`rightArm`)),
				(e.meshes.rightArm.position.y = -this.legOffsetY),
				(e.meshes.rightArm.position.x = this.legOffsetX),
				(e.leftShoulder = new vn()),
				e.leftShoulder.add(e.meshes.leftArm),
				e.leftShoulder.position.set(
					0,
					this.legOffsetY * 2,
					this.legOffsetZFront,
				),
				(e.rightShoulder = new vn()),
				e.rightShoulder.add(e.meshes.rightArm),
				e.rightShoulder.position.set(
					0,
					this.legOffsetY * 2,
					this.legOffsetZFront,
				),
				(e.meshes.leftLeg = this.initMesh(`leftLeg`)),
				(e.meshes.leftLeg.position.y = -this.legOffsetY),
				(e.meshes.leftLeg.position.x = -this.legOffsetX),
				(e.meshes.rightLeg = this.initMesh(`rightLeg`)),
				(e.meshes.rightLeg.position.y = -this.legOffsetY),
				(e.meshes.rightLeg.position.x = this.legOffsetX),
				(e.leftHip = new vn()),
				e.leftHip.add(e.meshes.leftLeg),
				e.leftHip.position.set(0, this.legOffsetY * 2, this.legOffsetZBack),
				(e.rightHip = new vn()),
				e.rightHip.add(e.meshes.rightLeg),
				e.rightHip.position.set(0, this.legOffsetY * 2, this.legOffsetZBack);
		}
		assembleBody(e) {
			e.body.clear(),
				e.body.add(e.torso),
				e.body.add(e.leftShoulder),
				e.body.add(e.rightShoulder),
				e.body.add(e.leftHip),
				e.body.add(e.rightHip),
				e.skeleton.add(e.body),
				e.skeleton.add(e.neck),
				e.add(e.skeleton);
		}
		addBodyParts(e) {
			this.addHead(e), this.addTorso(e), this.addLegs(e);
		}
	},
	Gje = class extends kI {
		constructor(e) {
			super(e, `cow`, 12),
				(e.torso.position.y = 1),
				(e.meshes.head.position.y = 1.25);
		}
		addAdjustments(e) {
			(this.legOffsetX = 3.5 / 16),
				(this.legOffsetY = 6 / 16),
				(this.parts.head = J.addBox(0, 0, 8, 8, 6)),
				(this.parts.torso = J.addBox(18, 4, 12, 18, 10)),
				this.addHead(e),
				this.addTorso(e);
		}
	},
	Kje = class extends TI {
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			return new Gje(this);
		}
	},
	qje = class extends J {
		legOffsetX = 2 / 16;
		legOffsetZ = 4 / 16;
		skinName = `creeper`;
		constructor(e) {
			super(),
				(this.parts.head = J.addBox(0, 0, 8, 8, 8)),
				(this.parts.torso = J.addBox(16, 16, 8, 12, 4)),
				(this.parts.leg1 = J.addBox(0, 16, 4, 6, 4)),
				(this.parts.leg2 = J.addBox(0, 16, 4, 6, 4)),
				(this.parts.leg3 = J.addBox(0, 16, 4, 6, 4)),
				(this.parts.leg4 = J.addBox(0, 16, 4, 6, 4));
			let t = this.initGeometry(`head`);
			t.translate(0, 22 / 16, 0);
			let n = this.initGeometry(`torso`);
			n.translate(0, 12 / 16, 0);
			let r = 3 / 16,
				i = this.legOffsetX,
				a = this.legOffsetZ,
				o = this.initGeometry(`leg1`),
				s = this.initGeometry(`leg2`),
				c = this.initGeometry(`leg3`),
				l = this.initGeometry(`leg4`);
			o.translate(-i, r, a),
				s.translate(i, r, a),
				c.translate(-i, r, -a),
				l.translate(i, r, -a);
			let u = this.initMeshWithGeometries([t, n, o, s, c, l]);
			(e.meshes.torso = u), e.skeleton.add(u), e.add(e.skeleton);
		}
	},
	Jje = class extends TI {
		flashColor = new Sr();
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			return new qje(this);
		}
		renderPositionAndRotation() {
			super.renderPositionAndRotation(),
				this.skeleton.quaternion.copy(this.rotYaw);
		}
		render() {
			super.render();
			let e = this.entity.getPartialTicks(),
				t = this.entity.HEEQfbjHWDilfSeketZiNbEE(e),
				n = 1 + Math.sin(t * 100) * t * 0.01;
			(t = (0, N.clamp)(t, 0, 1)), (t *= t), (t *= t);
			let r = (1 + t * 0.4) * n,
				i = (1 + t * 0.1) / n;
			if (
				(this.scale.set(r, i, r),
				(t = this.entity.HEEQfbjHWDilfSeketZiNbEE(e)),
				t > 0)
			) {
				if ((0, N.toInteger)(t * 10) % 2 == 0) this.uGwglGSzwdcwwpb(CI);
				else {
					let e = (0, N.toInteger)(t * 0.2 * 255);
					(e = (0, N.clamp)(e, 0, 255)),
						(e /= 16),
						(e += 1),
						this.uGwglGSzwdcwwpb(this.flashColor.setRGB(e, e, e));
				}
				this.prevHurtTint = null;
			}
		}
	},
	Yje = class extends J {
		constructor(e) {
			super();
			let t = e.block.getModelCached(e),
				n = J.getGeometryData(t, e.block),
				r = new Dn(J.setGeometry(n), Y.materialTransparent);
			this.add(r);
		}
	},
	Xje = class extends FF {
		constructor(e) {
			super(e);
			let t = new Yje(e.fallTile);
			(t.position.x = -0.5),
				(t.position.z = -0.5),
				t.updateMatrix(),
				this.add(t),
				this.position.copy(e.pos);
		}
	},
	AI = 0.12,
	Zje = 0.55,
	Qje = 0.4,
	$je = 0.08,
	eMe = class extends FF {
		line;
		linePositions;
		handWorld = new E();
		camRight = new E();
		camUp = new E();
		camForward = new E();
		constructor(e) {
			super(e);
			let t = new An(),
				n = new Dn(new Cn(AI, AI / 2, AI), new kn({ color: 13639712 }));
			n.position.y = AI / 4;
			let r = new Dn(new Cn(AI, AI / 2, AI), new kn({ color: 15790320 }));
			(r.position.y = -0.12 / 4), t.add(n, r), this.add(t);
			let i = new $n();
			(this.linePositions = new er(new Float32Array(6), 3)),
				i.setAttribute(`position`, this.linePositions),
				(this.line = new kee(i, new Aee({ color: 0 }))),
				(this.line.frustumCulled = !1),
				this.add(this.line);
		}
		dispose() {
			super.dispose(),
				this.traverse((e) => {
					e.material?.dispose();
				});
		}
		render() {
			super.render();
			let e = this.entity.angler;
			if (!e) return;
			let t = e.id === Z.id && Z.perspective === RZ.Perspective.FIRST_PERSON,
				n = (e.id === Z.id ? Z : e).getFishingRodHand() === Dh.OFF_HAND;
			t
				? this.pKSqHMyYBQuRuz(n)
				: (e.mesh instanceof wI && e.mesh.OTEufGtAGQWRBV(this.handWorld, n)) ||
					(this.handWorld.copy(e.mesh?.position ?? e.pos),
					(this.handWorld.y += e.getEyeHeight() - 0.3)),
				this.linePositions.setXYZ(0, 0, 0, 0),
				this.linePositions.setXYZ(
					1,
					this.handWorld.x - this.position.x,
					this.handWorld.y - this.position.y,
					this.handWorld.z - this.position.z,
				),
				(this.linePositions.needsUpdate = !0);
		}
		pKSqHMyYBQuRuz(e) {
			let t = $.gameScene.camera;
			t.updateWorldMatrix(!0, !1);
			let n = t.matrixWorld.elements;
			this.camRight.set(n[0], n[1], n[2]).normalize(),
				this.camUp.set(n[4], n[5], n[6]).normalize(),
				this.camForward.set(-n[8], -n[9], -n[10]).normalize(),
				this.handWorld
					.setFromMatrixPosition(t.matrixWorld)
					.addScaledVector(this.camForward, Zje)
					.addScaledVector(this.camRight, e ? -0.4 : Qje)
					.addScaledVector(this.camUp, $je);
		}
	},
	tMe = class extends J {
		legOffsetX = 2 / 16;
		legOffsetZ = 4 / 16;
		skinName = `ghost`;
		constructor(e) {
			super(), (this.parts.torso = J.addBox(0, 0, 16, 16, 16));
			let t = this.initGeometry(`torso`);
			t.scale(2, 2, 2), t.translate(0, 16 / 16, 0);
			let n = [t];
			for (let e = 0; e < 8; e++) {
				this.parts[`tentacle${e + 1}`] = J.addBox(0, 0, 2, 15, 2);
				let t = this.initGeometry(`tentacle${e + 1}`);
				t.rotateZ(Math.PI / 4),
					t.rotateY((Math.PI / 4) * e),
					t.translate(
						(Math.sin((e * Math.PI) / 4) * 16) / 16,
						-4 / 16,
						(Math.cos((e * Math.PI) / 4) * 16) / 16,
					),
					t.scale(1, 1, 1),
					n.push(t);
			}
			let r = this.initMeshWithGeometries(n);
			(e.meshes.torso = r), e.skeleton.add(r), e.add(e.skeleton);
		}
	},
	nMe = class extends TI {
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			return new tMe(this);
		}
		renderPositionAndRotation() {
			super.renderPositionAndRotation(),
				this.skeleton.quaternion.slerp(this.rotYaw, 0.005);
		}
	},
	rMe = (2 * Math.PI) / 3e3,
	iMe = (2 * Math.PI) / 6e3,
	aMe = class extends FF {
		inner;
		constructor(e) {
			super(e),
				(this.inner = new An()),
				this.add(this.inner),
				this.ALXDWzpNkA(e),
				this.add(this.inner),
				this.position.copy(e.pos);
		}
		ALXDWzpNkA(e) {
			let t = e.getEntityItem().stackSize,
				n = e.getEntityItem().item;
			n.isItemBlock() && n.block.getRenderType() == Yp.TESR
				? this.UiUPiozCOyW()
				: n instanceof Xg
					? (this.OTwyPuzkqkJ(),
						t > 1 &&
							this.inner.children.length < 3 &&
							this.OTwyPuzkqkJ(0.2, -0.6, 0.8),
						t > 16 &&
							this.inner.children.length < 4 &&
							this.OTwyPuzkqkJ(-0.1, -1, -0.8),
						t > 32 &&
							this.inner.children.length < 5 &&
							this.OTwyPuzkqkJ(0.5, 0.5, 1.6),
						t > 48 &&
							this.inner.children.length < 6 &&
							this.OTwyPuzkqkJ(-0.6, 0.2, -1.6))
					: e.getEntityItem().item.drawAsBlock()
						? (this.aqjJeWsHNATd(),
							t > 1 &&
								this.inner.children.length < 3 &&
								this.aqjJeWsHNATd(1, 0.5, -1),
							t > 16 &&
								this.inner.children.length < 4 &&
								this.aqjJeWsHNATd(0.5, -0.5, 1),
							t > 32 &&
								this.inner.children.length < 5 &&
								this.aqjJeWsHNATd(-0.5, 1, 0.5),
							t > 48 &&
								this.inner.children.length < 6 &&
								this.aqjJeWsHNATd(-1, -1, -0.5))
						: (this.pcSSGCbINgq(),
							t > 1 &&
								this.inner.children.length < 3 &&
								this.pcSSGCbINgq(0.2, -0.6, 0.8),
							t > 16 &&
								this.inner.children.length < 4 &&
								this.pcSSGCbINgq(-0.1, -1, -0.8),
							t > 32 &&
								this.inner.children.length < 5 &&
								this.pcSSGCbINgq(0.5, 0.5, 1.6),
							t > 48 &&
								this.inner.children.length < 6 &&
								this.pcSSGCbINgq(-0.6, 0.2, -1.6));
		}
		UiUPiozCOyW() {
			let e = this.entity.getEntityItem().item,
				t = JL.getTileEntityMesh(e.block);
			t && (t.scale.setScalar(0.25), t.updateMatrix(), this.inner.add(t));
		}
		pcSSGCbINgq(e = 0, t = 0, n = 0) {
			let r = this.entity.getEntityItem(),
				i = new MF(r, 0.5, void 0, r.hasEffect());
			i.position.sub(new E(e / 16, t / 16 - 0.25, n / 16)), this.inner.add(i);
		}
		aqjJeWsHNATd(e = 0, t = 0, n = 0) {
			let r = new MF(this.entity.getEntityItem(), 0.25);
			r.position.sub(new E(e / 16 + 0.125, t / 16, n / 16 + 0.125)),
				this.inner.add(r);
		}
		OTwyPuzkqkJ(e = 0, t = 0, n = 0) {
			let r = this.entity.getEntityItem(),
				i = new MF(r, 0.25, void 0, r.hasEffect());
			i.position.sub(new E(e / 16, t / 16 - 0.125, n / 16)), this.inner.add(i);
		}
		render() {
			let e = this.entity,
				t = e.prevPos,
				n = e.pos;
			if (t.distanceTo(n) > 16) this.position.copy(n);
			else {
				let r = Math.min(1, Math.max(0, e.getPartialTicks()));
				this.position.set(
					t.x + (n.x - t.x) * r,
					t.y + (n.y - t.y) * r,
					t.z + (n.z - t.z) * r,
				);
			}
			let r = Date.now();
			(this.inner.rotation.y = r * iMe),
				(this.inner.position.y = 0.25 + Math.sin(r * rMe) * 0.125);
		}
	},
	oMe = class extends J {
		constructor() {
			super();
			let e = new V(`item_frame`),
				t = new Dn(
					J.setGeometry(J.getGeometryData(e, G.air)),
					Y.materialTransparent,
				);
			t.position.set(-0.5, -0.5, -15 / 16), this.add(t);
		}
	},
	sMe = class extends FF {
		frameGroup = new An();
		itemHolder = new An();
		constructor(e) {
			super(e),
				this.frameGroup.add(new oMe()),
				this.itemHolder.position.set(0, 0, 0.0825),
				this.frameGroup.add(this.itemHolder),
				this.add(this.frameGroup),
				this.EIkfRwpXmCpMdx(),
				this.UWKtpXfMv(),
				this.jEzbAYAewGCS(0.75, 0.75),
				this.position.copy(e.pos);
		}
		EIkfRwpXmCpMdx() {
			let e = this.entity.facingDirection;
			e &&
				(this.frameGroup.rotation.set(0, 0, 0),
				e.getAxis() === P.Y
					? (this.frameGroup.rotation.x =
							e.getFrontOffsetY() > 0 ? -Math.PI / 2 : Math.PI / 2)
					: (this.frameGroup.rotation.y = Math.atan2(
							e.getFrontOffsetX(),
							e.getFrontOffsetZ(),
						)));
		}
		UWKtpXfMv() {
			this.itemHolder.clear(),
				(this.itemHolder.rotation.z =
					-this.entity.vLfVXKuPkWc() * (Math.PI / 4));
			let e = this.entity.YiuCnbDCeAmmBtob();
			if (e == null) return;
			let t = e.item.isItemBlock() && e.item.drawAsBlock(),
				n = t ? 0.4 : 0.5,
				r = new MF(e, n, void 0, e.hasEffect());
			t && r.position.set(-n / 2, -n / 2, -n / 2), this.itemHolder.add(r);
		}
		recreate() {
			this.EIkfRwpXmCpMdx(), this.UWKtpXfMv();
		}
	},
	cMe = class extends J {
		constructor(e) {
			super(),
				(this.skinName = `minecart.minecart`),
				(this.parts.bottom = J.addBox(0, 10, 20, 16, 2)),
				(this.parts.sideX = J.addBox(0, 0, 16, 8, 2)),
				(this.parts.sideX2 = J.addBox(0, 0, 16, 8, 2)),
				(this.parts.sideZ = J.addBox(0, 0, 20, 8, 2)),
				(this.parts.sideZ2 = J.addBox(0, 0, 20, 8, 2)),
				this.addCart();
		}
		addCart() {
			let e = this.initGeometry(`bottom`);
			e.rotateX(Math.PI / 2), e.translate(0, 1 / 16, 0);
			let t = this.initGeometry(`sideX`);
			t.rotateY(Math.PI / 2), t.translate(10 / 16, 5 / 16, 0);
			let n = this.initGeometry(`sideX2`);
			n.rotateY(Math.PI / 2), n.translate(-10 / 16, 5 / 16, 0);
			let r = this.initGeometry(`sideZ`);
			r.translate(0, 5 / 16, 8 / 16);
			let i = this.initGeometry(`sideZ2`);
			i.translate(0, 5 / 16, -8 / 16);
			let a = this.initMeshWithGeometries([e, t, n, r, i]);
			this.add(a);
		}
	},
	lMe = Math.PI / 2,
	uMe = new E(0, 0, 1),
	dMe = class extends FF {
		constructor(e) {
			super(e),
				this.entity.setPosition(e.pos.x, e.pos.y, e.pos.z),
				this.add(new cMe(this));
		}
		GIVpwEZySxM() {
			let e = this.entity,
				t = e.getPartialTicks();
			t < 0 ? (t = 0) : t > 1 && (t = 1),
				e.prevPos.distanceToSquared(e.pos) > 16
					? this.position.copy(e.pos)
					: this.position.lerpVectors(e.prevPos, e.pos, t);
			let n = e.yaw - e.prevYaw;
			for (; n > Math.PI; ) n -= 2 * Math.PI;
			for (; n < -Math.PI; ) n += 2 * Math.PI;
			this.quaternion.setFromAxisAngle(bI, e.prevYaw + n * t);
		}
		render() {
			super.render(),
				this.rotPitch
					.setFromAxisAngle(bI, this.entity.yaw + lMe)
					.multiply(SI.setFromAxisAngle(uMe, this.entity.pitch)),
				this.rotYaw.slerp(this.rotPitch, 0.3),
				this.quaternion.copy(this.rotYaw);
		}
	},
	fMe = class extends kI {
		constructor(e) {
			super(e, `pig`);
		}
		addHead(e) {
			(this.parts.nose = J.addBox(16, 16, 4, 3, 1)),
				super.addHead(e),
				(e.meshes.nose = this.initMesh(`nose`)),
				e.meshes.nose.position.set(0, -0.125, -0.25),
				e.meshes.head.add(e.meshes.nose),
				this.skinnedParts.push(`nose`),
				e.neck.position.set(0, 0.675, -0.5),
				e.meshes.head.position.set(0, 0, -0.25);
		}
		assembleBody(e) {
			super.assembleBody(e), e.body.add(e.neck);
		}
	},
	jI = new Wn(),
	pMe = class extends TI {
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			return new fMe(this);
		}
		render() {
			super.render(),
				jI.copy(this.neck.quaternion),
				this.neck.quaternion.copy(this.body.quaternion).invert().multiply(jI);
		}
	},
	MI = class extends kI {
		constructor(e) {
			super(e, `sheep`, 12),
				(e.torso.position.y = 0.9375),
				(e.meshes.head.position.y = 1.1875);
		}
		addAdjustments(e) {
			(this.legOffsetX = 3.5 / 16),
				(this.legOffsetY = 6 / 16),
				(this.parts.head = J.addBox(0, 0, 6, 6, 8)),
				(this.parts.torso = J.addBox(28, 8, 8, 16, 6)),
				this.addHead(e),
				this.addTorso(e);
		}
	},
	NI = class extends J {
		skinName = `sheep.sheep_fur`;
		legOffsetX = 3.5 / 16;
		legOffsetY = 6 / 16;
		constructor(e) {
			super(),
				(this.parts.headLayer = J.addBox(0, 0, 6, 6, 6)),
				(this.parts.torsoLayer = J.addBox(28, 8, 8, 16, 6)),
				(this.parts.leftArmLayer = J.addBox(0, 16, 4, 12, 4)),
				(this.parts.rightArmLayer = J.addBox(0, 16, 4, 12, 4)),
				(this.parts.leftLegLayer = J.addBox(0, 16, 4, 12, 4)),
				(this.parts.rightLegLayer = J.addBox(0, 16, 4, 12, 4)),
				(e.meshes.headLayer = this.initMesh(`headLayer`)),
				e.meshes.headLayer.scale.setScalar(1.2),
				e.meshes.headLayer.position.set(0, 1.1875, -0.6875),
				e.neck.add(e.meshes.headLayer),
				(e.meshes.torsoLayer = this.initMesh(`torsoLayer`)),
				e.meshes.torsoLayer.scale.setScalar(1.2),
				e.torso.add(e.meshes.torsoLayer),
				(e.meshes.leftArmLayer = this.initMesh(`leftArmLayer`)),
				e.meshes.leftArmLayer.scale.setScalar(1),
				e.meshes.leftArmLayer.position.set(
					-this.legOffsetX,
					-this.legOffsetY,
					0,
				),
				e.leftShoulder.add(e.meshes.leftArmLayer),
				(e.meshes.rightArmLayer = this.initMesh(`rightArmLayer`)),
				e.meshes.rightArmLayer.scale.setScalar(1),
				e.meshes.rightArmLayer.position.set(
					this.legOffsetX,
					-this.legOffsetY,
					0,
				),
				e.rightShoulder.add(e.meshes.rightArmLayer),
				(e.meshes.leftLegLayer = this.initMesh(`leftLegLayer`)),
				e.meshes.leftLegLayer.scale.setScalar(1),
				e.meshes.leftLegLayer.position.set(
					-this.legOffsetX,
					-this.legOffsetY,
					0,
				),
				e.leftHip.add(e.meshes.leftLegLayer),
				(e.meshes.rightLegLayer = this.initMesh(`rightLegLayer`)),
				e.meshes.rightLegLayer.scale.setScalar(1),
				e.meshes.rightLegLayer.position.set(
					this.legOffsetX,
					-this.legOffsetY,
					0,
				),
				e.rightHip.add(e.meshes.rightLegLayer),
				(this.skinnedParts = [
					`headLayer`,
					`torsoLayer`,
					`leftArmLayer`,
					`rightArmLayer`,
					`leftLegLayer`,
					`rightLegLayer`,
				]),
				queueMicrotask(() => this.bakeSkinnedRig(e, this.skinnedParts));
		}
	},
	mMe = class extends TI {
		model = new MI(this);
		layer = new NI(this);
		constructor(e) {
			super(e), this.add(this.model, this.layer);
		}
		getModel() {
			return new MI(this);
		}
		recreate() {
			super.recreate(), (this.layer = new NI(this)), this.add(this.layer);
		}
		render() {
			super.render(), this.xRliBbUFykKBkDzavnrg(!this.entity.LHciSsYAmk());
		}
		xRliBbUFykKBkDzavnrg(e) {
			let t = this.skinnedRig[`sheep.sheep_fur`];
			if (t) {
				t.visible = e;
				return;
			}
			(this.meshes.headLayer.visible = e),
				(this.meshes.torsoLayer.visible = e),
				(this.meshes.leftArmLayer.visible = e),
				(this.meshes.rightArmLayer.visible = e),
				(this.meshes.leftLegLayer.visible = e),
				(this.meshes.rightLegLayer.visible = e);
		}
	},
	hMe = class extends PF {
		constructor(e) {
			super(e, `skeleton`, !0);
		}
		addAdjustments(e) {
			(this.parts.leftArmTop = J.addBoxHalves(40, 16, 2, 12, 2)[0]),
				(this.parts.rightArmTop = J.addBoxHalves(40, 16, 2, 12, 2)[0]),
				(this.parts.leftLegTop = J.addBoxHalves(0, 16, 2, 12, 2)[0]),
				(this.parts.rightLegTop = J.addBoxHalves(0, 16, 2, 12, 2)[0]),
				(this.parts.leftArmBottom = J.addBoxHalves(40, 16, 2, 12, 2)[1]),
				(this.parts.rightArmBottom = J.addBoxHalves(40, 16, 2, 12, 2)[1]),
				(this.parts.leftLegBottom = J.addBoxHalves(0, 16, 2, 12, 2)[1]),
				(this.parts.rightLegBottom = J.addBoxHalves(0, 16, 2, 12, 2)[1]);
		}
	},
	gMe = class extends EI {
		getModel() {
			return new hMe(this);
		}
		render() {
			if ((super.render(), this.lodFar || !this.entity.isSwingingArms()))
				return;
			let e = Math.PI / 2 + this.entity.pitch;
			this.rightShoulder.rotation.set(e, -0.1, 0),
				this.leftShoulder.rotation.set(e, 0.4, 0),
				(this.rightElbowJoint.rotation.x = 0),
				(this.leftElbowJoint.rotation.x = 0);
		}
	},
	_Me = class extends J {
		skinName = `slime`;
		constructor(e) {
			super(),
				(this.parts.body = J.addBox(0, 0, 8, 8, 8)),
				this.addBodyParts(e),
				this.assembleBody(e);
		}
		addBodyParts(e) {
			(e.meshes.body = this.initMesh(`body`)),
				(e.meshes.body.position.y = e.entity.cFhcSkWfrlHe() / 4);
		}
		assembleBody(e) {
			e.body.clear(), e.body.add(e.meshes.body), e.add(e.body);
		}
	},
	vMe = class extends TI {
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			return new _Me(this);
		}
		render() {
			super.render();
			let e = this.entity.getPartialTicks(),
				t = this.entity.cFhcSkWfrlHe(),
				n =
					1 /
					((this.entity.prevSquishFactor +
						(this.entity.squishFactor - this.entity.prevSquishFactor) * e) /
						(t * 0.5 + 1) +
						1);
			this.scale.set(n * t, (1 / n) * t, n * t);
		}
	},
	yMe = class extends J {
		legOffsetX = 2 / 16;
		legOffsetZ = 4 / 16;
		skinName = `snowman`;
		constructor(e) {
			super(),
				(this.parts.head = J.addBox(0, 0, 8, 8, 8)),
				(this.parts.leftArm = J.addBox(32, 0, 12, 2, 2)),
				(this.parts.rightArm = J.addBox(32, 0, 12, 2, 2)),
				(this.parts.torso = J.addBox(0, 16, 10, 10, 10)),
				(this.parts.torso2 = J.addBox(0, 36, 12, 12, 12));
			let t = this.initGeometry(`head`);
			t.translate(0, 26 / 16, 0);
			let n = this.initGeometry(`leftArm`);
			n.rotateZ(Math.PI / 4), n.translate(-8 / 16, 16 / 16, 0);
			let r = this.initGeometry(`rightArm`);
			r.rotateZ(-Math.PI / 4), r.translate(8 / 16, 16 / 16, 0);
			let i = this.initGeometry(`torso`);
			i.translate(0, 17 / 16, 0);
			let a = this.initGeometry(`torso2`);
			a.translate(0, 6 / 16, 0);
			let o = this.initMeshWithGeometries([n, r, t, i, a]);
			(e.meshes.torso = o), e.skeleton.add(o), e.add(e.skeleton);
		}
	},
	bMe = class extends TI {
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			return new yMe(this);
		}
		renderPositionAndRotation() {
			super.renderPositionAndRotation(),
				this.skeleton.quaternion.copy(this.rotYaw);
		}
	},
	xMe = class extends J {
		constructor(e) {
			super(),
				(this.skinName = `spider`),
				(this.parts.head = J.addBox(32, 4, 8, 8, 8)),
				(this.parts.torso = J.addBox(0, 0, 6, 6, 6)),
				(this.parts.torso2 = J.addBox(0, 12, 10, 8, 12)),
				(this.parts.leg = J.addBox(18, 0, 16, 2, 2)),
				this.init(e);
		}
		init(e) {
			this.addBodyParts(e),
				this.assembleBody(e),
				(this.skinnedParts = [
					`head`,
					`torso`,
					`torso2`,
					`leg1`,
					`leg2`,
					`leg3`,
					`leg4`,
					`leg5`,
					`leg6`,
					`leg7`,
					`leg8`,
				]),
				queueMicrotask(() => this.bakeSkinnedRig(e, this.skinnedParts));
		}
		addHead(e) {
			(e.meshes.head = this.initMesh(`head`)),
				e.meshes.head.position.set(0, 0, -6 / 16),
				(e.headPivot = new An()),
				e.headPivot.add(e.meshes.head),
				(e.headPivot.position.z = -4 / 16),
				(e.neck = new vn()),
				e.neck.add(e.headPivot),
				e.neck.position.set(0, -0.075, 0);
		}
		addTorso(e) {
			(e.meshes.torso = this.initMesh(`torso`)),
				(e.torso = e.meshes.torso),
				(e.torso.position.z = -4 / 16),
				(e.meshes.torso2 = this.initMesh(`torso2`)),
				(e.meshes.torso2.position.z = 8 / 16),
				e.torso.add(e.meshes.torso2);
		}
		addLegs(e) {
			let t = 4 / 16;
			(e.meshes.leg1 = this.initMesh(`leg`)),
				e.meshes.leg1.position.set(t, 0, 0),
				(e.meshes.leg2 = this.initMesh(`leg`)),
				e.meshes.leg2.position.set(t, 0, 0),
				(e.meshes.leg3 = this.initMesh(`leg`)),
				e.meshes.leg3.position.set(t, 0, 0),
				(e.meshes.leg4 = this.initMesh(`leg`)),
				e.meshes.leg4.position.set(t, 0, 0),
				(e.meshes.leg5 = this.initMesh(`leg`)),
				e.meshes.leg5.position.set(-0.25, 0, 0),
				(e.meshes.leg6 = this.initMesh(`leg`)),
				e.meshes.leg6.position.set(-0.25, 0, 0),
				(e.meshes.leg7 = this.initMesh(`leg`)),
				e.meshes.leg7.position.set(-0.25, 0, 0),
				(e.meshes.leg8 = this.initMesh(`leg`)),
				e.meshes.leg8.position.set(-0.25, 0, 0),
				e.joints[0].add(e.meshes.leg1),
				e.joints[1].add(e.meshes.leg2),
				e.joints[2].add(e.meshes.leg3),
				e.joints[3].add(e.meshes.leg4),
				e.joints[4].add(e.meshes.leg5),
				e.joints[5].add(e.meshes.leg6),
				e.joints[6].add(e.meshes.leg7),
				e.joints[7].add(e.meshes.leg8);
			let n = Math.PI / 12;
			for (let t = 0; t < 4; t++)
				(e.joints[t].position.x = 4 / 16),
					(e.joints[t].rotation.z = -Math.PI / 6),
					(e.joints[t].rotation.y = n * t * 2 - n * 3);
			for (let t = 4; t < 8; t++)
				(e.joints[t].position.x = -4 / 16),
					(e.joints[t].rotation.z = Math.PI / 6),
					(e.joints[t].rotation.y = n * t * 2 - n * 11);
			e.leftShoulder.add(...e.joints.slice(0, 2)),
				e.rightShoulder.add(...e.joints.slice(2, 4)),
				e.leftHip.add(...e.joints.slice(4, 6)),
				e.rightHip.add(...e.joints.slice(6, 8));
		}
		assembleBody(e) {
			(e.skeleton.position.y = e.entity.height / 2),
				e.body.add(e.torso),
				e.body.add(e.leftShoulder),
				e.body.add(e.rightShoulder),
				e.body.add(e.leftHip),
				e.body.add(e.rightHip),
				e.skeleton.add(e.body),
				e.skeleton.add(e.neck),
				e.add(e.skeleton);
		}
		addBodyParts(e) {
			this.addHead(e), this.addTorso(e), this.addLegs(e);
		}
	},
	SMe = class extends TI {
		joints = Array(8)
			.fill(null)
			.map(() => new vn());
		constructor(e) {
			super(e),
				this.entity.setPosition(e.pos.x, e.pos.y, e.pos.z),
				this.add(this.getModel());
		}
		getModel() {
			return new xMe(this);
		}
	},
	CMe = class extends J {
		constructor() {
			super();
			let e = G.fromName(`tnt`),
				t = e.getModelCached(e.defaultState),
				n = J.getGeometryData(t, G.tnt),
				r = new Dn(J.setGeometry(n), Y.material.clone());
			(r.position.x -= 0.5), (r.position.z -= 0.5), this.add(r);
		}
	},
	wMe = new Sr(16777215),
	TMe = new Sr(0),
	EMe = class extends FF {
		constructor(e) {
			super(e);
			let t = new CMe();
			this.add(t);
		}
		render() {
			super.render();
			let e = this.entity.getPartialTicks();
			if (this.entity.fuse - e + 1 < 1) {
				let t = 1 - (this.entity.fuse - e + 1) / 10;
				(t = (0, N.clamp)(t, 0, 1)), (t *= t), (t *= t);
				let n = 1 + t * 0.3;
				this.scale.setScalar(n);
			}
			let t = this.children[0].children[0];
			Math.floor((this.entity.fuse / 5) % 2) == 0
				? (t.material.emissive = wMe)
				: (t.material.emissive = TMe);
		}
	},
	DMe = class extends J {
		skinName = `iron_golem.iron_golem`;
		constructor(e) {
			super(),
				(this.parts.head = J.addBox(0, 0, 8, 10, 8)),
				(this.parts.nose = J.addBox(24, 0, 2, 4, 2)),
				(this.parts.torso = J.addBox(0, 40, 18, 12, 11)),
				(this.parts.kilt = J.addBox(0, 70, 9, 5, 6)),
				(this.parts.rightArm = J.addBox(60, 21, 4, 30, 6)),
				(this.parts.leftArm = J.addBox(60, 58, 4, 30, 6)),
				(this.parts.leftLeg = J.addBox(37, 0, 6, 16, 5)),
				(this.parts.rightLeg = J.addBox(60, 0, 6, 16, 5)),
				this.addBodyParts(e),
				this.assembleBody(e),
				(this.skinnedParts = [
					`head`,
					`nose`,
					`torso`,
					`kilt`,
					`rightArm`,
					`leftArm`,
					`leftLeg`,
					`rightLeg`,
				]),
				queueMicrotask(() => this.bakeSkinnedRig(e, this.skinnedParts));
		}
		addHead(e) {
			(e.meshes.head = this.initMesh(`head`)),
				(e.meshes.nose = this.initMesh(`nose`)),
				e.meshes.head.position.set(0, 0.4375, -0.09375),
				e.meshes.nose.position.set(0, 0.1875, -0.40625),
				e.headPivot.clear(),
				e.headPivot.add(e.meshes.head, e.meshes.nose),
				e.headPivot.position.set(0, 0, 0),
				(e.neck = new vn()),
				e.neck.add(e.headPivot),
				e.neck.position.set(0, 1.9375, -0.125);
		}
		addTorso(e) {
			(e.meshes.torso = this.initMesh(`torso`)),
				e.meshes.torso.position.set(0, 1.6875, -0.03125),
				(e.torso = e.meshes.torso),
				(e.meshes.kilt = this.initMesh(`kilt`)),
				e.meshes.kilt.position.set(0, 1.15625, 0),
				e.meshes.kilt.scale.set(10 / 9, 6 / 5, 7 / 6);
		}
		addArms(e) {
			(e.meshes.rightArm = this.initMesh(`rightArm`)),
				e.meshes.rightArm.position.set(-0.6875, -0.78125, 0),
				(e.meshes.leftArm = this.initMesh(`leftArm`)),
				e.meshes.leftArm.position.set(0.6875, -0.78125, 0),
				(e.rightShoulder = new vn()),
				e.rightShoulder.add(e.meshes.rightArm),
				e.rightShoulder.position.set(0, 1.9375, 0),
				(e.leftShoulder = new vn()),
				e.leftShoulder.add(e.meshes.leftArm),
				e.leftShoulder.position.set(0, 1.9375, 0);
		}
		addLegs(e) {
			(e.meshes.leftLeg = this.initMesh(`leftLeg`)),
				e.meshes.leftLeg.position.set(-0.03125, -0.3125, -0.03125),
				(e.meshes.rightLeg = this.initMesh(`rightLeg`)),
				e.meshes.rightLeg.position.set(-0.03125, -0.3125, -0.03125),
				(e.leftHip = new vn()),
				e.leftHip.add(e.meshes.leftLeg),
				e.leftHip.position.set(-0.25, 0.8125, 0),
				(e.rightHip = new vn()),
				e.rightHip.add(e.meshes.rightLeg),
				e.rightHip.position.set(0.3125, 0.8125, 0);
		}
		addBodyParts(e) {
			this.addHead(e), this.addTorso(e), this.addArms(e), this.addLegs(e);
		}
		assembleBody(e) {
			e.body.clear(),
				e.body.add(e.meshes.torso),
				e.body.add(e.meshes.kilt),
				e.body.add(e.leftShoulder),
				e.body.add(e.rightShoulder),
				e.body.add(e.leftHip),
				e.body.add(e.rightHip),
				e.skeleton.add(e.body),
				e.skeleton.add(e.neck),
				e.add(e.skeleton);
		}
	};
function OMe(e, t) {
	return (Math.abs((e % t) - t * 0.5) - t * 0.25) / (t * 0.25);
}
var kMe = class extends TI {
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			return new DMe(this);
		}
		render() {
			super.render();
			let e = this.entity.getAttackTimer();
			if (e > 0) {
				let t = 2 - 1.5 * OMe(e - this.entity.getPartialTicks(), 10);
				(this.leftShoulder.rotation.x = t), (this.rightShoulder.rotation.x = t);
			}
		}
	},
	AMe = {
		skystrider: {
			name: `skystrider`,
			rig: `biped`,
			model: {
				rightLeg: {
					pivot: [-2.5, 14, 1],
					boxes: [
						{ w: 2, h: 14, d: 2, x: 0, y: -7, z: 0, u: 38, v: 0 },
						{ w: 3, h: 1, d: 4, x: 0, y: -13.5, z: -1, u: 40, v: 34 },
					],
				},
				leftLeg: {
					pivot: [2.5, 14, 1],
					boxes: [
						{ w: 2, h: 14, d: 2, x: 0, y: -7, z: 0, u: 46, v: 0 },
						{ w: 3, h: 1, d: 4, x: 0, y: -13.5, z: -1, u: 0, v: 45 },
					],
				},
				torso: {
					pivot: [0, 14, 0],
					boxes: [
						{ w: 8, h: 8, d: 11, x: 0, y: 4, z: 0, u: 0, v: 0 },
						{ w: 6, h: 5, d: 3, x: 0, y: 7, z: 7, u: 22, v: 34 },
					],
				},
				rightArm: {
					pivot: [-4.5, 20, -2],
					boxes: [{ w: 1, h: 6, d: 9, x: 0, y: -2, z: 3, u: 0, v: 19 }],
				},
				leftArm: {
					pivot: [4.5, 20, -2],
					boxes: [{ w: 1, h: 6, d: 9, x: 0, y: -2, z: 3, u: 20, v: 19 }],
				},
				head: {
					pivot: [0, 21, -4],
					boxes: [
						{ w: 3, h: 9, d: 3, x: 0, y: 4.5, z: -1, u: 40, v: 19 },
						{ w: 5, h: 5, d: 6, x: 0, y: 10, z: -2, u: 0, v: 34 },
						{ w: 3, h: 2, d: 3, x: 0, y: 9.5, z: -6.5, u: 52, v: 19 },
						{ w: 1, h: 3, d: 3, x: 0, y: 13.5, z: -1, u: 54, v: 0 },
					],
				},
			},
			texture: `/textures/entity/skystrider/skystrider.png`,
			size: { width: 0.9, height: 2.2 },
		},
		puffsheep: {
			name: `puffsheep`,
			rig: `quadruped`,
			model: {
				torso: {
					pivot: [0, 12, 0],
					boxes: [{ w: 8, h: 6, d: 10, x: 0, y: 3, z: 0, u: 0, v: 24 }],
				},
				fluff: {
					pivot: [0, 12, 0],
					boxes: [{ w: 11, h: 10, d: 14, x: 0, y: 4, z: 0, u: 0, v: 0 }],
				},
				frontLeftLeg: {
					pivot: [3, 12, -4],
					boxes: [{ w: 3, h: 12, d: 3, x: 0, y: -6, z: 0, u: 50, v: 0 }],
				},
				frontRightLeg: {
					pivot: [-3, 12, -4],
					boxes: [{ w: 3, h: 12, d: 3, x: 0, y: -6, z: 0, u: 36, v: 24 }],
				},
				backLeftLeg: {
					pivot: [3, 12, 5],
					boxes: [{ w: 3, h: 12, d: 3, x: 0, y: -6, z: 0, u: 48, v: 24 }],
				},
				backRightLeg: {
					pivot: [-3, 12, 5],
					boxes: [{ w: 3, h: 12, d: 3, x: 0, y: -6, z: 0, u: 0, v: 40 }],
				},
				head: {
					pivot: [0, 17, -6],
					boxes: [
						{ w: 6, h: 6, d: 7, x: 0, y: 1, z: -3.5, u: 12, v: 40 },
						{ w: 7, h: 3, d: 5, x: 0, y: 5, z: -2.5, u: 38, v: 40 },
					],
				},
			},
			texture: `/textures/entity/puffsheep/puffsheep.png`,
			size: { width: 0.9, height: 1.3 },
		},
		winged_pig: {
			name: `winged_pig`,
			rig: `quadruped`,
			model: {
				torso: {
					pivot: [0, 6, 0],
					boxes: [{ w: 10, h: 8, d: 14, x: 0, y: 4, z: 0, u: 0, v: 0 }],
				},
				frontLeftLeg: {
					pivot: [3, 6, -5],
					boxes: [{ w: 4, h: 6, d: 4, x: 0, y: -3, z: 0, u: 48, v: 0 }],
				},
				frontRightLeg: {
					pivot: [-3, 6, -5],
					boxes: [{ w: 4, h: 6, d: 4, x: 0, y: -3, z: 0, u: 32, v: 22 }],
				},
				backLeftLeg: {
					pivot: [3, 6, 5],
					boxes: [{ w: 4, h: 6, d: 4, x: 0, y: -3, z: 0, u: 48, v: 22 }],
				},
				backRightLeg: {
					pivot: [-3, 6, 5],
					boxes: [{ w: 4, h: 6, d: 4, x: 0, y: -3, z: 0, u: 0, v: 38 }],
				},
				head: {
					pivot: [0, 11, -7],
					boxes: [
						{ w: 8, h: 8, d: 8, x: 0, y: 0, z: -4, u: 0, v: 22 },
						{ w: 4, h: 3, d: 1, x: 0, y: -1, z: -8.5, u: 46, v: 38 },
					],
				},
				leftWing: {
					pivot: [5, 13, -1],
					boxes: [{ w: 7, h: 1, d: 8, x: 3.5, y: 0, z: 0, u: 16, v: 38 }],
				},
				rightWing: {
					pivot: [-5, 13, -1],
					boxes: [{ w: 7, h: 1, d: 8, x: -3.5, y: 0, z: 0, u: 0, v: 48 }],
				},
			},
			texture: `/textures/entity/winged_pig/winged_pig.png`,
			size: { width: 0.9, height: 0.9 },
		},
		fluffhop: {
			name: `fluffhop`,
			rig: `blob`,
			model: {
				body: {
					pivot: [0, 0, 0],
					boxes: [
						{ w: 7, h: 6, d: 8, x: 0, y: 3, z: 0, u: 0, v: 0 },
						{ w: 1, h: 4, d: 2, x: 2, y: 8, z: -2, u: 30, v: 0 },
						{ w: 1, h: 4, d: 2, x: -2, y: 8, z: -2, u: 36, v: 0 },
						{ w: 3, h: 3, d: 2, x: 0, y: 3, z: 5, u: 42, v: 0 },
					],
				},
			},
			texture: `/textures/entity/fluffhop/fluffhop.png`,
			size: { width: 0.5, height: 0.5 },
		},
		gale: {
			name: `gale`,
			rig: `static`,
			model: {
				body: {
					pivot: [0, 0, 0],
					boxes: [
						{ w: 12, h: 7, d: 11, x: 0, y: 5, z: 0, u: 0, v: 0 },
						{ w: 4, h: 4, d: 6, x: 7, y: 4, z: 1, u: 0, v: 18 },
						{ w: 4, h: 4, d: 6, x: -7, y: 4, z: 1, u: 20, v: 18 },
						{ w: 6, h: 3, d: 5, x: 1, y: 9.5, z: 1, u: 40, v: 18 },
					],
				},
			},
			texture: `/textures/entity/gale/gale.png`,
			size: { width: 2, height: 1.6 },
			scale: 2,
		},
		gloop: {
			name: `gloop`,
			rig: `blob`,
			model: {
				body: {
					pivot: [0, 0, 0],
					boxes: [
						{ w: 8, h: 8, d: 8, x: 0, y: 4, z: 0, u: 0, v: 0 },
						{ w: 5, h: 5, d: 5, x: 0, y: 3.5, z: 0, u: 32, v: 0 },
					],
				},
			},
			texture: `/textures/entity/gloop/gloop.png`,
			size: { width: 0.51, height: 0.51 },
			transparent: !0,
		},
		thornbloom: {
			name: `thornbloom`,
			rig: `static`,
			model: {
				body: {
					pivot: [0, 0, 0],
					boxes: [
						{ w: 2, h: 8, d: 2, x: 0, y: 4, z: 0, u: 24, v: 0 },
						{ w: 6, h: 1, d: 4, x: 0, y: 7.5, z: -4, u: 20, v: 12 },
						{ w: 6, h: 1, d: 4, x: 0, y: 7.5, z: 4, u: 40, v: 12 },
						{ w: 4, h: 1, d: 6, x: 4, y: 7.5, z: 0, u: 32, v: 0 },
						{ w: 4, h: 1, d: 6, x: -4, y: 7.5, z: 0, u: 0, v: 12 },
						{ w: 6, h: 6, d: 6, x: 0, y: 11, z: 0, u: 0, v: 0 },
						{ w: 2, h: 3, d: 2, x: 0, y: 15.5, z: 0, u: 52, v: 0 },
					],
				},
			},
			texture: `/textures/entity/thornbloom/thornbloom.png`,
			size: { width: 0.8, height: 1 },
		},
		stone_sentinel: {
			name: `stone_sentinel`,
			rig: `static`,
			model: {
				body: {
					pivot: [0, 0, 0],
					boxes: [{ w: 16, h: 16, d: 16, x: 0, y: 8, z: 0, u: 0, v: 0 }],
				},
			},
			texture: `/textures/entity/stone_sentinel/stone_sentinel.png`,
			size: { width: 2, height: 2 },
			scale: 2,
		},
		storm_matron: {
			name: `storm_matron`,
			rig: `biped`,
			model: {
				rightLeg: {
					pivot: [-2, 12, 0],
					boxes: [{ w: 4, h: 12, d: 4, x: 0, y: -6, z: 0, u: 0, v: 0 }],
				},
				leftLeg: {
					pivot: [2, 12, 0],
					boxes: [{ w: 4, h: 12, d: 4, x: 0, y: -6, z: 0, u: 16, v: 0 }],
				},
				torso: {
					pivot: [0, 12, 0],
					boxes: [{ w: 8, h: 12, d: 4, x: 0, y: 6, z: 0, u: 32, v: 0 }],
				},
				rightArm: {
					pivot: [-6, 22, 0],
					boxes: [{ w: 4, h: 12, d: 4, x: 0, y: -4, z: 0, u: 0, v: 16 }],
				},
				leftArm: {
					pivot: [6, 22, 0],
					boxes: [{ w: 4, h: 12, d: 4, x: 0, y: -4, z: 0, u: 16, v: 16 }],
				},
				head: {
					pivot: [0, 24, 0],
					boxes: [
						{ w: 8, h: 8, d: 8, x: 0, y: 4, z: 0, u: 32, v: 16 },
						{ w: 8, h: 2, d: 1, x: 0, y: 9, z: -3.5, u: 28, v: 32 },
					],
				},
				leftWing: {
					pivot: [2, 20, 2],
					boxes: [{ w: 1, h: 10, d: 6, x: 0.5, y: -2, z: 3, u: 0, v: 32 }],
				},
				rightWing: {
					pivot: [-2, 20, 2],
					boxes: [{ w: 1, h: 10, d: 6, x: -0.5, y: -2, z: 3, u: 14, v: 32 }],
				},
			},
			texture: `/textures/entity/storm_matron/storm_matron.png`,
			size: { width: 0.8, height: 2.2 },
			scale: 1.1,
		},
		sunwarden: {
			name: `sunwarden`,
			rig: `static`,
			model: {
				body: {
					pivot: [0, 0, 0],
					boxes: [
						{ w: 10, h: 10, d: 6, x: 0, y: 6, z: 0, u: 0, v: 0 },
						{ w: 2, h: 3, d: 2, x: 0, y: 12.5, z: 0, u: 32, v: 0 },
						{ w: 2, h: 3, d: 2, x: 0, y: -0.5, z: 0, u: 40, v: 0 },
						{ w: 3, h: 2, d: 2, x: 6.5, y: 6, z: 0, u: 48, v: 0 },
						{ w: 3, h: 2, d: 2, x: -6.5, y: 6, z: 0, u: 0, v: 16 },
						{ w: 2, h: 2, d: 2, x: 5, y: 11, z: 0, u: 10, v: 16 },
						{ w: 2, h: 2, d: 2, x: -5, y: 11, z: 0, u: 18, v: 16 },
						{ w: 2, h: 2, d: 2, x: 5, y: 1, z: 0, u: 26, v: 16 },
						{ w: 2, h: 2, d: 2, x: -5, y: 1, z: 0, u: 34, v: 16 },
					],
				},
			},
			texture: `/textures/entity/sunwarden/sunwarden.png`,
			size: { width: 2.4, height: 2.4 },
			scale: 3,
		},
		sky_leviathan: {
			name: `sky_leviathan`,
			rig: `static`,
			model: {
				body: {
					pivot: [0, 0, 0],
					boxes: [
						{ w: 10, h: 7, d: 16, x: 0, y: 4.5, z: 0, u: 0, v: 0 },
						{ w: 8, h: 2, d: 14, x: 0, y: 0.5, z: 1, u: 0, v: 23 },
						{ w: 6, h: 5, d: 6, x: 0, y: 4.5, z: 11, u: 0, v: 39 },
					],
				},
				tail: {
					pivot: [0, 5, 14],
					boxes: [{ w: 12, h: 1, d: 5, x: 0, y: 0, z: 2.5, u: 24, v: 39 }],
				},
				leftWing: {
					pivot: [5, 4, -1],
					boxes: [{ w: 6, h: 1, d: 4, x: 3, y: 0, z: 0, u: 44, v: 23 }],
				},
				rightWing: {
					pivot: [-5, 4, -1],
					boxes: [{ w: 6, h: 1, d: 4, x: -3, y: 0, z: 0, u: 0, v: 50 }],
				},
			},
			texture: `/textures/entity/sky_leviathan/sky_leviathan.png`,
			size: { width: 4, height: 3 },
			scale: 6,
		},
		horse: {
			name: `horse`,
			rig: `quadruped`,
			model: {
				torso: {
					pivot: [0, 12, 0],
					boxes: [{ w: 10, h: 10, d: 20, x: 0, y: 5, z: 0, u: 0, v: 0 }],
				},
				frontLeftLeg: {
					pivot: [3, 12, -7],
					boxes: [
						{ w: 3, h: 10, d: 3, x: 0, y: -5, z: 0, u: 0, v: 30 },
						{ w: 3, h: 2, d: 3, x: 0, y: -11, z: 0, u: 96, v: 30 },
					],
				},
				frontRightLeg: {
					pivot: [-3, 12, -7],
					boxes: [
						{ w: 3, h: 10, d: 3, x: 0, y: -5, z: 0, u: 12, v: 30 },
						{ w: 3, h: 2, d: 3, x: 0, y: -11, z: 0, u: 108, v: 30 },
					],
				},
				backLeftLeg: {
					pivot: [3, 12, 7],
					boxes: [
						{ w: 3, h: 10, d: 3, x: 0, y: -5, z: 0, u: 24, v: 30 },
						{ w: 3, h: 2, d: 3, x: 0, y: -11, z: 0, u: 36, v: 43 },
					],
				},
				backRightLeg: {
					pivot: [-3, 12, 7],
					boxes: [
						{ w: 3, h: 10, d: 3, x: 0, y: -5, z: 0, u: 36, v: 30 },
						{ w: 3, h: 2, d: 3, x: 0, y: -11, z: 0, u: 48, v: 43 },
					],
				},
				head: {
					pivot: [0, 20, -9],
					boxes: [
						{ w: 4, h: 10, d: 6, x: 0, y: 4, z: -1, u: 60, v: 0 },
						{ w: 5, h: 5, d: 10, x: 0, y: 8, z: -6, u: 80, v: 0 },
						{ w: 4, h: 2, d: 1, x: 0, y: 6.5, z: -11.5, u: 70, v: 43 },
						{ w: 1, h: 2, d: 1, x: 1.5, y: 11.5, z: -2, u: 124, v: 30 },
						{ w: 1, h: 2, d: 1, x: -1.5, y: 11.5, z: -2, u: 80, v: 43 },
						{ w: 2, h: 11, d: 2, x: 0, y: 4.5, z: 3, u: 48, v: 30 },
					],
				},
				tail: {
					pivot: [0, 21, 10],
					boxes: [{ w: 3, h: 12, d: 3, x: 0, y: -6, z: 1, u: 110, v: 0 }],
				},
				saddle: {
					pivot: [0, 22, 0],
					boxes: [
						{ w: 11, h: 2, d: 9, x: 0, y: 0.5, z: -1, u: 56, v: 30 },
						{ w: 12, h: 5, d: 6, x: 0, y: -3.5, z: -1, u: 0, v: 43 },
						{ w: 3, h: 2, d: 2, x: 0, y: 2.5, z: -4.5, u: 60, v: 43 },
						{ w: 1, h: 3, d: 1, x: 6.5, y: -8, z: -1, u: 122, v: 0 },
						{ w: 1, h: 3, d: 1, x: -6.5, y: -8, z: -1, u: 120, v: 30 },
					],
				},
			},
			texture: `/textures/entity/horse/horse.png`,
			size: { width: 1.3, height: 1.6 },
			textureSize: 128,
		},
	};
function PI(e) {
	return `modentity:${e}`;
}
var jMe = {
		biped: {
			head: `head`,
			leftArm: `leftShoulder`,
			rightArm: `rightShoulder`,
			leftLeg: `leftHip`,
			rightLeg: `rightHip`,
		},
		quadruped: {
			head: `head`,
			frontLeftLeg: `leftShoulder`,
			frontRightLeg: `rightShoulder`,
			backLeftLeg: `leftHip`,
			backRightLeg: `rightHip`,
		},
		blob: {},
		static: {},
	},
	FI = class extends J {
		def;
		joints = {};
		constructor(e, t, n) {
			super(), (this.def = t), (this.skinName = n ?? PI(t.name));
			let r = 1 / 16,
				i = jMe[t.rig] ?? {};
			e.body.clear();
			let a = (t) => {
					let n = new vn();
					return (e[t] = n), e.body.add(n), n;
				},
				o = !1;
			for (let [n, s] of Object.entries(t.model)) {
				let t = s.pivot ?? [0, 0, 0],
					c = i[n],
					l;
				if (
					(c === `head` && !o
						? ((o = !0),
							(e.neck = new vn()),
							(e.headPivot = new An()),
							e.neck.add(e.headPivot),
							e.neck.position.set(t[0] * r, t[1] * r, t[2] * r),
							(l = e.headPivot))
						: c && c !== `head`
							? ((l = a(c)), l.position.set(t[0] * r, t[1] * r, t[2] * r))
							: ((l = new vn()),
								l.position.set(t[0] * r, t[1] * r, t[2] * r),
								e.body.add(l)),
					(this.joints[n] = l),
					s.rotation)
				) {
					let e = Math.PI / 180,
						t = new An();
					t.rotation.set(
						s.rotation[0] * e,
						s.rotation[1] * e,
						s.rotation[2] * e,
					),
						l.add(t),
						(l = t);
				}
				for (let t = 0; t < s.boxes.length; t++) {
					let i = s.boxes[t],
						a = `${n}${t}`;
					this.parts[a] = J.addBox(i.u, i.v, i.w, i.h, i.d);
					let o = this.initMesh(a);
					if ((o.position.set(i.x * r, i.y * r, i.z * r), i.rotation)) {
						let e = Math.PI / 180;
						o.rotation.set(
							i.rotation[0] * e,
							i.rotation[1] * e,
							i.rotation[2] * e,
						);
					}
					l.add(o), (e.meshes[a] = o), this.skinnedParts.push(a);
				}
			}
			e.skeleton.clear(),
				e.skeleton.add(e.body),
				(e.headRidesBody = !1),
				o &&
					(t.rig === `quadruped`
						? (e.body.add(e.neck), (e.headRidesBody = !0))
						: e.skeleton.add(e.neck)),
				e.skeleton.scale.setScalar(t.scale ?? 1),
				e.add(e.skeleton);
			let s = Y.skinManager.skins[this.skinName]?.atlasMat;
			(n != null || s?.map?.image) &&
				queueMicrotask(() =>
					this.bakeSkinnedRig(e, this.skinnedParts, {
						transparent: t.transparent === !0,
					}),
				);
		}
	},
	MMe = class extends J {},
	II = `horse.${$v[0]}`,
	LI = new Wn(),
	RI = class extends TI {
		headRidesBody = !1;
		model = null;
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			this.headRidesBody = !1;
			let e = AMe[this.entity.type],
				t = this.entity.type === `horse` ? II : this.entity.type;
			return (
				(this.model = e ? new FI(this, e, t) : null), this.model ?? new MMe()
			);
		}
		render() {
			super.render(),
				this.headRidesBody &&
					(LI.copy(this.neck.quaternion),
					this.neck.quaternion
						.copy(this.body.quaternion)
						.invert()
						.multiply(LI));
			let e = this.model?.joints;
			if (!e) return;
			let t = (this.entity.ticksExisted + this.entity.getPartialTicks()) * 0.9,
				n = !this.entity.onGround;
			switch (this.entity.type) {
				case `skystrider`: {
					let e = n ? 0.4 + Math.sin(t * 1.6) * 0.5 : 0.08;
					this.leftShoulder.rotation.set(0, 0, e),
						this.rightShoulder.rotation.set(0, 0, -e);
					break;
				}
				case `winged_pig`: {
					let r = n
						? 0.3 + Math.sin(t * 1.8) * 0.6
						: 0.15 + Math.sin(t * 0.25) * 0.08;
					e.leftWing && (e.leftWing.rotation.z = r),
						e.rightWing && (e.rightWing.rotation.z = -r);
					break;
				}
				case `puffsheep`: {
					let t = e.fluff;
					t && t.scale.setScalar(this.entity.LHciSsYAmk() ? 1e-4 : 1);
					break;
				}
				case `gloop`: {
					let e = this.entity,
						t = e.cFhcSkWfrlHe(),
						n =
							1 /
							((e.prevSquishFactor +
								(e.squishFactor - e.prevSquishFactor) *
									this.entity.getPartialTicks()) /
								(t * 0.5 + 1) +
								1);
					this.scale.set(n * t, (1 / n) * t, n * t);
					break;
				}
				case `horse`: {
					let n = this.entity;
					e.saddle && e.saddle.scale.setScalar(n.isSaddled() ? 1 : 1e-4),
						e.tail &&
							(e.tail.rotation.x =
								0.35 +
								Math.sin(t * 0.12) * 0.08 +
								Math.min(0.6, this.entity.limbSwingAmount * 0.8));
					let r = this.skinnedRig[II],
						i = $v[n.fjbDoLijCt()] ?? $v[0],
						a = Y.skinManager.getSkin(`horse.${i}`)?.atlasMat;
					r &&
						a &&
						r.material !== a &&
						(a.transparent && ((a.transparent = !1), (a.needsUpdate = !0)),
						(r.material = a));
					break;
				}
				case `gale`:
					this.skeleton.position.y = Math.sin(t * 0.15) * 0.08;
					break;
				case `storm_matron`: {
					let r = n
						? 0.5 + Math.sin(t * 1.4) * 0.45
						: 0.25 + Math.sin(t * 0.2) * 0.05;
					e.leftWing && (e.leftWing.rotation.y = r),
						e.rightWing && (e.rightWing.rotation.y = -r);
					break;
				}
				case `sunwarden`:
					(this.skeleton.position.y = Math.sin(t * 0.12) * 0.15),
						e.body && (e.body.rotation.z = Math.sin(t * 0.05) * 0.15);
					break;
				case `sky_leviathan`: {
					(this.skeleton.position.y = Math.sin(t * 0.06) * 0.3),
						e.tail && (e.tail.rotation.x = Math.sin(t * 0.1) * 0.25);
					let n = Math.sin(t * 0.1) * 0.3;
					e.leftWing && (e.leftWing.rotation.z = n),
						e.rightWing && (e.rightWing.rotation.z = -n);
					break;
				}
			}
		}
	},
	NMe = class extends J {},
	zI = new Wn(),
	PMe = class extends TI {
		headRidesBody = !1;
		constructor(e) {
			super(e), this.add(this.getModel());
		}
		getModel() {
			this.headRidesBody = !1;
			let e = iv(this.entity.kind);
			return e ? new FI(this, e) : new NMe();
		}
		render() {
			super.render(),
				this.headRidesBody &&
					(zI.copy(this.neck.quaternion),
					this.neck.quaternion
						.copy(this.body.quaternion)
						.invert()
						.multiply(zI));
		}
	},
	FMe = class extends J {
		skinName = `villager.villager`;
		constructor(e) {
			super(),
				(this.parts.head = J.addBox(0, 0, 8, 10, 8)),
				(this.parts.nose = J.addBox(24, 0, 2, 4, 2)),
				(this.parts.torso = J.addBox(16, 20, 8, 12, 6)),
				(this.parts.robe = J.addBox(0, 38, 8, 18, 6)),
				(this.parts.arms = J.addBox(40, 38, 8, 4, 4)),
				(this.parts.rightArm = J.addBox(44, 22, 4, 8, 4)),
				(this.parts.leftArm = J.addBox(44, 22, 4, 8, 4)),
				(this.parts.leftLeg = J.addBox(0, 22, 4, 12, 4)),
				(this.parts.rightLeg = J.addBox(0, 22, 4, 12, 4)),
				this.addBodyParts(e),
				this.assembleBody(e),
				(this.skinnedParts = [
					`head`,
					`nose`,
					`torso`,
					`robe`,
					`arms`,
					`rightArm`,
					`leftArm`,
					`leftLeg`,
					`rightLeg`,
				]),
				e.skeleton.scale.set(0.9375, 0.9375, 0.9375),
				queueMicrotask(() => this.bakeSkinnedRig(e, this.skinnedParts));
		}
		addHead(e) {
			(e.meshes.head = this.initMesh(`head`)),
				(e.meshes.nose = this.initMesh(`nose`)),
				e.meshes.head.position.set(0, 0.3125, 0),
				e.meshes.nose.position.set(0, 0.0625, -0.3125),
				e.headPivot.clear(),
				e.headPivot.add(e.meshes.head, e.meshes.nose),
				e.headPivot.position.set(0, 0, 0),
				(e.neck = new vn()),
				e.neck.add(e.headPivot),
				e.neck.position.set(0, 1.5, 0);
		}
		addTorso(e) {
			(e.meshes.torso = this.initMesh(`torso`)),
				e.meshes.torso.position.set(0, 1.125, 0),
				(e.torso = e.meshes.torso),
				(e.meshes.robe = this.initMesh(`robe`)),
				e.meshes.robe.position.set(0, 0.9375, 0),
				e.meshes.robe.scale.set(1.125, 19 / 18, 7 / 6);
		}
		addArms(e) {
			let t = new vn();
			t.position.set(0, 1.375, 0),
				(t.rotation.x = 0.75),
				(e.meshes.arms = this.initMesh(`arms`)),
				e.meshes.arms.position.set(0, -0.25, 0),
				(e.meshes.rightArm = this.initMesh(`rightArm`)),
				e.meshes.rightArm.position.set(-0.375, -0.125, 0),
				(e.meshes.leftArm = this.initMesh(`leftArm`)),
				e.meshes.leftArm.position.set(0.375, -0.125, 0),
				t.add(e.meshes.arms, e.meshes.rightArm, e.meshes.leftArm),
				(this.armsJoint = t);
		}
		armsJoint;
		addLegs(e) {
			(e.meshes.leftLeg = this.initMesh(`leftLeg`)),
				e.meshes.leftLeg.position.set(0, -0.375, 0),
				(e.meshes.rightLeg = this.initMesh(`rightLeg`)),
				e.meshes.rightLeg.position.set(0, -0.375, 0),
				(e.leftHip = new vn()),
				e.leftHip.add(e.meshes.leftLeg),
				e.leftHip.position.set(0.125, 0.75, 0),
				(e.rightHip = new vn()),
				e.rightHip.add(e.meshes.rightLeg),
				e.rightHip.position.set(-0.125, 0.75, 0);
		}
		addBodyParts(e) {
			this.addHead(e), this.addTorso(e), this.addArms(e), this.addLegs(e);
		}
		assembleBody(e) {
			e.body.clear(),
				e.body.add(e.meshes.torso),
				e.body.add(e.meshes.robe),
				e.body.add(this.armsJoint),
				e.body.add(e.leftHip),
				e.body.add(e.rightHip),
				e.skeleton.add(e.body),
				e.skeleton.add(e.neck),
				e.add(e.skeleton);
		}
	},
	IMe = `villager.villager`,
	LMe = class extends TI {
		professionMaterials = [];
		constructor(e) {
			super(e), this.add(this.getModel()), this.cacheProfessionMaterials();
		}
		getModel() {
			return new FMe(this);
		}
		recreate() {
			super.recreate(), this.cacheProfessionMaterials();
		}
		cacheProfessionMaterials() {
			this.professionMaterials = Ay.map((e) =>
				this.gQcrhsJSRVaHNzJ(`villager.${e}`),
			);
		}
		gQcrhsJSRVaHNzJ(e) {
			let t = Y.skinManager.getSkin(e)?.atlasMat;
			return (
				t && t.transparent && ((t.transparent = !1), (t.needsUpdate = !0)), t
			);
		}
		render() {
			super.render();
			let e = this.skinnedRig[IMe];
			if (e) {
				let t = this.professionMaterials[this.entity.getProfession()];
				t && e.material !== t && (e.material = t);
			}
		}
	},
	RMe = 32,
	zMe = 1,
	BMe = 6,
	VMe = 0.06,
	BI = `#222222`,
	HMe = 3,
	UMe = class extends vn {
		maxLength;
		quads;
		settling = !1;
		constructor(e) {
			super(), (this.maxLength = HI(e?.length, BMe, RMe));
			let t = HI(e?.width, VMe, zMe);
			(this.quads = new Dn(GMe(), qMe(e?.color))),
				this.quads.scale.set(t, t, 1e-4),
				(this.quads.frustumCulled = !1),
				this.add(this.quads);
		}
		update(e, t) {
			let n = e.length(),
				r = Math.min(this.maxLength, t, n * HMe);
			if (n < 1e-6 || r < 0.001) {
				this.visible = !1;
				return;
			}
			(this.visible = !0), (this.quads.scale.z = r), this.orient(e);
		}
		settle(e, t) {
			if (!this.settling) {
				this.settling = !0;
				let n = Math.min(this.maxLength, t);
				if (n < 0.001) {
					this.visible = !1;
					return;
				}
				(this.visible = !0), (this.quads.scale.z = n), this.orient(e);
				return;
			}
			this.visible &&
				((this.quads.scale.z *= WMe),
				this.quads.scale.z < 0.05 && (this.visible = !1));
		}
		orient(e) {
			this.getWorldPosition(VI),
				this.lookAt(VI.x + e.x, VI.y + e.y, VI.z + e.z);
		}
	},
	WMe = 0.8,
	VI = new E();
function HI(e, t, n) {
	return e === void 0 || !Number.isFinite(e) ? t : Math.max(0, Math.min(n, e));
}
var UI;
function GMe() {
	if (UI) return UI;
	let e = new $n(),
		t = new Float32Array([
			-0.5, 0, 0, 0.5, 0, 0, 0.5, 0, -1, -0.5, 0, -1, 0, -0.5, 0, 0, 0.5, 0, 0,
			0.5, -1, 0, -0.5, -1,
		]),
		n = new Float32Array([0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0]);
	return (
		e.setAttribute(`position`, new er(t, 3)),
		e.setAttribute(`uv`, new er(n, 2)),
		e.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]),
		(e.userData.sharedItemGeometry = !0),
		(UI = e),
		e
	);
}
var WI;
function KMe() {
	if (WI) return WI;
	let e = new Uint8Array(256);
	for (let t = 0; t < 64; t++) {
		let n = t / 63;
		(e[t * 4] = e[t * 4 + 1] = e[t * 4 + 2] = 255),
			(e[t * 4 + 3] = Math.round(255 * n * n));
	}
	return (WI = new xr(e, 1, 64)), (WI.needsUpdate = !0), WI;
}
var GI = new Map();
function qMe(e) {
	let t = typeof e == `string` ? e : BI,
		n = GI.get(t);
	return (
		n ||
			((n = new kn({
				map: KMe(),
				color: JMe(t),
				transparent: !0,
				depthWrite: !1,
				side: 2,
				fog: !1,
			})),
			GI.set(t, n)),
		n
	);
}
function JMe(e) {
	try {
		return new Sr(e);
	} catch {
		return new Sr(BI);
	}
}
var KI = class extends FF {
		stack;
		inner;
		streak;
		streakOrigin;
		constructor(e, t, n = 0.5) {
			if (
				(super(e),
				(this.stack = t),
				typeof t == `string`
					? (this.inner = new MF(new U(W.getItemByName(t)), n))
					: (this.inner = new MF(t, n)),
				this.add(this.inner),
				e instanceof _v)
			) {
				let t = pv(e.kind)?.trail;
				t &&
					((this.streak = new UMe(t)),
					(this.streakOrigin = e.pos.clone()),
					this.add(this.streak));
			}
		}
		render() {
			if (this.entity instanceof _v && this.entity.resting) {
				this.position.copy(this.entity.pos);
				let e = this.entity.restDir;
				this.streak &&
					this.streakOrigin &&
					this.streak.settle(e, this.position.distanceTo(this.streakOrigin)),
					this.inner.lookAt(
						this.entity.pos.x - e.x,
						this.entity.pos.y - e.y,
						this.entity.pos.z - e.z,
					);
				return;
			}
			super.render(),
				this.streak &&
					this.streakOrigin &&
					this.streak.update(
						this.entity.motion,
						this.position.distanceTo(this.streakOrigin),
					),
				this.inner.lookAt(this.entity.thrower.EoeOPBgWbgLJgMjxrIGq());
		}
	},
	YMe = class extends J {
		skinName = `wolf`;
		tailPivot;
		bodyTilt;
		constructor(e) {
			super(),
				(this.parts.head = J.addBox(0, 0, 6, 6, 4)),
				(this.parts.snout = J.addBox(0, 10, 3, 3, 4)),
				(this.parts.earL = J.addBox(16, 14, 2, 2, 1)),
				(this.parts.earR = J.addBox(16, 14, 2, 2, 1)),
				(this.parts.torso = J.addBox(18, 14, 6, 9, 6)),
				(this.parts.mane = J.addBox(21, 0, 8, 6, 7)),
				(this.parts.leftArm = J.addBox(0, 18, 2, 8, 2)),
				(this.parts.rightArm = J.addBox(0, 18, 2, 8, 2)),
				(this.parts.leftLeg = J.addBox(0, 18, 2, 8, 2)),
				(this.parts.rightLeg = J.addBox(0, 18, 2, 8, 2)),
				(this.parts.tail = J.addBox(9, 18, 2, 8, 2)),
				this.addBodyParts(e),
				this.assembleBody(e),
				(this.skinnedParts = [
					`head`,
					`snout`,
					`earL`,
					`earR`,
					`torso`,
					`mane`,
					`leftArm`,
					`rightArm`,
					`leftLeg`,
					`rightLeg`,
					`tail`,
				]),
				queueMicrotask(() => this.bakeSkinnedRig(e, this.skinnedParts));
		}
		addHead(e) {
			(e.meshes.head = this.initMesh(`head`)),
				(e.meshes.snout = this.initMesh(`snout`)),
				(e.meshes.earL = this.initMesh(`earL`)),
				(e.meshes.earR = this.initMesh(`earR`)),
				e.meshes.snout.position.set(0, -0.1, -0.22),
				e.meshes.earL.position.set(-0.12, 0.25, 0.03),
				e.meshes.earR.position.set(0.12, 0.25, 0.03),
				e.headPivot.clear(),
				e.headPivot.add(
					e.meshes.head,
					e.meshes.snout,
					e.meshes.earL,
					e.meshes.earR,
				),
				e.headPivot.position.set(0, 0.7, -0.46),
				(e.neck = new vn()),
				e.neck.add(e.headPivot);
		}
		addTorso(e) {
			(this.bodyTilt = new vn()),
				this.bodyTilt.position.set(0, 0.5, -0.18),
				(e.bodyTilt = this.bodyTilt),
				(e.meshes.torso = this.initMesh(`torso`)),
				(e.meshes.torso.rotation.x = -Math.PI / 2),
				e.meshes.torso.position.set(0, 0.1, 0.24),
				(e.torso = e.meshes.torso),
				(e.meshes.mane = this.initMesh(`mane`)),
				(e.meshes.mane.rotation.x = -Math.PI / 2),
				e.meshes.mane.position.set(0, 0.13, -0.02),
				this.bodyTilt.add(e.meshes.torso, e.meshes.mane);
		}
		addTail(e) {
			(e.meshes.tail = this.initMesh(`tail`)),
				e.meshes.tail.position.set(0, -0.22, 0),
				(this.tailPivot = new vn()),
				this.tailPivot.position.set(0, 0.66, 0.42),
				(this.tailPivot.rotation.x = -0.4),
				this.tailPivot.add(e.meshes.tail),
				(e.tailJoint = this.tailPivot);
		}
		addLegs(e) {
			(e.meshes.leftArm = this.initMesh(`leftArm`)),
				(e.meshes.rightArm = this.initMesh(`rightArm`)),
				(e.meshes.leftLeg = this.initMesh(`leftLeg`)),
				(e.meshes.rightLeg = this.initMesh(`rightLeg`));
			let t = -0.25;
			e.meshes.leftArm.position.set(0, t, 0),
				e.meshes.rightArm.position.set(0, t, 0),
				e.meshes.leftLeg.position.set(0, t, 0),
				e.meshes.rightLeg.position.set(0, t, 0);
			let n = 0.0938,
				r = 0.5,
				i = -0.22,
				a = 0.3;
			(e.leftShoulder = new vn()),
				e.leftShoulder.add(e.meshes.leftArm),
				e.leftShoulder.position.set(-0.0938, r, i),
				(e.rightShoulder = new vn()),
				e.rightShoulder.add(e.meshes.rightArm),
				e.rightShoulder.position.set(n, r, i),
				(e.leftHip = new vn()),
				e.leftHip.add(e.meshes.leftLeg),
				e.leftHip.position.set(-0.0938, r, a),
				(e.rightHip = new vn()),
				e.rightHip.add(e.meshes.rightLeg),
				e.rightHip.position.set(n, r, a);
		}
		addBodyParts(e) {
			this.addHead(e), this.addTorso(e), this.addTail(e), this.addLegs(e);
		}
		assembleBody(e) {
			e.body.clear(),
				e.body.add(this.bodyTilt),
				e.body.add(this.tailPivot),
				e.body.add(e.leftShoulder),
				e.body.add(e.rightShoulder),
				e.body.add(e.leftHip),
				e.body.add(e.rightHip),
				e.skeleton.add(e.body),
				e.skeleton.add(e.neck),
				e.add(e.skeleton);
		}
	},
	qI = class extends J {
		skinName = `wolf.wolf_collar`;
		constructor(e) {
			super(),
				(this.parts.headCollar = J.addBox(0, 0, 6, 6, 4)),
				(this.parts.torsoCollar = J.addBox(18, 14, 6, 9, 6)),
				(this.parts.maneCollar = J.addBox(21, 0, 8, 6, 7));
			let t = 1.05;
			(e.meshes.headCollar = this.initMesh(`headCollar`)),
				e.meshes.headCollar.scale.setScalar(t),
				e.headPivot.add(e.meshes.headCollar),
				(e.meshes.torsoCollar = this.initMesh(`torsoCollar`)),
				e.meshes.torsoCollar.scale.setScalar(t),
				e.torso.add(e.meshes.torsoCollar),
				(e.meshes.maneCollar = this.initMesh(`maneCollar`)),
				e.meshes.maneCollar.scale.setScalar(t),
				e.meshes.mane.add(e.meshes.maneCollar),
				(this.skinnedParts = [`headCollar`, `torsoCollar`, `maneCollar`]),
				queueMicrotask(() => this.bakeSkinnedRig(e, this.skinnedParts));
		}
	},
	XMe = class extends TI {
		collar;
		tailJoint;
		bodyTilt;
		wasSitting = !1;
		bodyMaterials = {};
		constructor(e) {
			super(e),
				this.add(this.getModel()),
				(this.collar = new qI(this)),
				this.add(this.collar),
				this.ssKAunTBuSYharWgPA();
		}
		getModel() {
			return new YMe(this);
		}
		recreate() {
			super.recreate(),
				(this.collar = new qI(this)),
				this.add(this.collar),
				this.ssKAunTBuSYharWgPA();
		}
		ssKAunTBuSYharWgPA() {
			this.bodyMaterials = {
				normal: this.gQcrhsJSRVaHNzJ(`wolf`),
				angry: this.gQcrhsJSRVaHNzJ(`wolf.wolf_angry`),
				tame: this.gQcrhsJSRVaHNzJ(`wolf.wolf_tame`),
			};
		}
		gQcrhsJSRVaHNzJ(e) {
			let t = Y.skinManager.getSkin(e)?.atlasMat;
			return (
				t && t.transparent && ((t.transparent = !1), (t.needsUpdate = !0)), t
			);
		}
		render() {
			super.render();
			let e = this.skinnedRig.wolf;
			if (e) {
				let t = this.entity.isTamed()
					? this.bodyMaterials.tame
					: this.entity.dMwGbCY()
						? this.bodyMaterials.angry
						: this.bodyMaterials.normal;
				t && e.material !== t && (e.material = t);
			}
			let t = this.skinnedRig[`wolf.wolf_collar`];
			t && (t.visible = this.entity.isTamed() && e?.visible !== !1),
				this.MuibmswHtUxP(this.entity.isSitting());
		}
		MuibmswHtUxP(e) {
			let {
				leftShoulder: t,
				rightShoulder: n,
				leftHip: r,
				rightHip: i,
				headPivot: a,
				bodyTilt: o,
				tailJoint: s,
			} = this;
			e
				? ((this.wasSitting = !0),
					o && (o.position.set(0, 0.429, -0.22), (o.rotation.x = Math.PI / 4)),
					a.position.set(0, 0.66, -0.34),
					t.position.set(-0.0938, 0.5, -0.22),
					n.position.set(0.0938, 0.5, -0.22),
					t.rotation.set(0, 0, 0),
					n.rotation.set(0, 0, 0),
					r.position.set(-0.105, 0.16, 0.1),
					i.position.set(0.105, 0.16, 0.1),
					r.rotation.set(1.5, 0, 0),
					i.rotation.set(1.5, 0, 0),
					s && (s.position.set(0, 0.09, 0.22), (s.rotation.x = -Math.PI / 2)))
				: (o && (o.position.set(0, 0.5, -0.18), (o.rotation.x = 0)),
					a.position.set(0, 0.7, -0.46),
					t.position.set(-0.0938, 0.5, -0.22),
					n.position.set(0.0938, 0.5, -0.22),
					r.position.set(-0.0938, 0.5, 0.3),
					i.position.set(0.0938, 0.5, 0.3),
					s && (s.position.set(0, 0.66, 0.42), (s.rotation.x = -0.4)),
					(this.wasSitting &&=
						(r.rotation.set(0, 0, 0),
						i.rotation.set(0, 0, 0),
						t.rotation.set(0, 0, 0),
						n.rotation.set(0, 0, 0),
						!1)));
		}
	},
	ZMe = class extends PF {
		constructor(e, t = `zombie`) {
			super(e, t, !0);
		}
	},
	QMe = 1.5,
	$Me = class extends EI {
		getModel() {
			return new ZMe(this);
		}
		render() {
			super.render(),
				this.headPivot.scale.setScalar(this.entity.isChild() ? QMe : 1);
		}
	},
	eNe = class extends PF {
		constructor(e, t = `zombie_cowman`) {
			super(e, t, !0);
		}
	},
	tNe = Math.PI / 4,
	nNe = class extends EI {
		lastTrading = !1;
		heldBeforeTrade = null;
		getModel() {
			return new eNe(this);
		}
		render() {
			super.render();
			let e = this.entity.QUgwRzsmw();
			e !== this.lastTrading &&
				((this.lastTrading = e),
				e
					? ((this.heldBeforeTrade = this.lastActiveItem?.clone() ?? null),
						this.renderHand(new U(W.gold_ingot)))
					: this.renderHand(this.heldBeforeTrade ?? new U(W.golden_sword))),
				e && (this.headPivot.rotation.x = tNe);
		}
	},
	JI = (function (e) {
		return (
			(e.CAP = `cap`),
			(e.PIRATE = `pirate`),
			(e.SANTA = `santa`),
			(e.JACK_IN_THE_BOX = `jack_in_the_box`),
			(e.GLOBE = `globe`),
			(e.SNOWGLOBE = `snowglobe`),
			(e.TREASURECHEST = `treasurechest`),
			(e.CLOWNFISH = `clownfish`),
			(e.COWBOY = `cowboy`),
			(e.TOPHAT = `tophat`),
			e
		);
	})({}),
	rNe = class {
		loader = new Pee();
		models = {};
		constructor() {}
		async nqsxtgmtmR() {
			let e = [];
			for (let t of Object.values(JI)) e.push(this.HDkoNAe(t));
			await Promise.all(e);
		}
		async HDkoNAe(e) {
			return this.fqeOHtAm(`hat`, e);
		}
		async fqeOHtAm(e, t) {
			return new Promise((n) => {
				let r = `models/${e}/${t}.gltf`;
				this.loader.load(r, (e) => {
					(this.models[t] = e.scene), n(e.scene);
				});
			});
		}
		async getModel(e) {
			return Object.values(JI).includes(e)
				? (this.models[e] || (await this.HDkoNAe(e)), this.models[e])
				: null;
		}
	},
	YI = `customcape:`,
	XI = 16 * 1024 * 1024,
	iNe = Math.ceil(XI / 3) * 4 + 1024,
	ZI = 2048,
	aNe = (() => {
		let e = [];
		for (let t = 32; t <= ZI; t *= 2) e.push(t);
		return e;
	})();
function oNe(e, t) {
	return aNe.includes(e) ? t === e / 2 || t === e : !1;
}
var sNe = `32x${32 / 2} up to ${ZI}x${ZI / 2} (the 2:1 cape ratio, or square like 32x32 to also include an elytra)`;
function QI(e) {
	return typeof e == `string` && e.startsWith(`customcape:`);
}
function cNe(e, t) {
	return YI + e + (t ? `:` + t : ``);
}
function $I(e) {
	if (!QI(e)) return null;
	let t = e.slice(11),
		n = t.indexOf(`:`);
	return n === -1 ? t : t.slice(0, n);
}
function lNe(e) {
	if (!QI(e)) return null;
	let t = e.slice(11),
		n = t.indexOf(`:`);
	return n === -1 ? null : t.slice(n + 1);
}
var uNe = `${zt}/skins/custom_cape`;
function dNe(e, t) {
	let n = `${uNe}/${e}.png`;
	return t ? `${n}?v=${encodeURIComponent(t)}` : n;
}
var eL = 1 / 16,
	fNe = 0.6,
	tL = 0.5,
	pNe = new Hn({ vertexColors: !0, shininess: 4 }),
	nL = new Map();
function mNe(e) {
	let t = new Cn(1, 1, 1).toNonIndexed(),
		n = t.getAttribute(`position`),
		r = t.getAttribute(`normal`),
		i = n.count,
		a = new Float32Array(e.length * i * 3),
		o = new Float32Array(e.length * i * 3),
		s = new Float32Array(e.length * i * 3);
	e.forEach((e, t) => {
		for (let c = 0; c < i; c++) {
			let l = (t * i + c) * 3;
			(a[l] = (n.getX(c) * e.sx + e.x) * eL),
				(a[l + 1] = (n.getY(c) * e.sy + e.y) * eL),
				(a[l + 2] = (n.getZ(c) * e.sz + e.z) * eL),
				(o[l] = r.getX(c)),
				(o[l + 1] = r.getY(c)),
				(o[l + 2] = r.getZ(c));
			let u =
				r.getY(c) > 0.5
					? 1
					: r.getY(c) < -0.5
						? 0.6
						: Math.abs(r.getX(c)) > 0.5
							? 0.8
							: 0.9;
			(s[l] = e.color.r * u),
				(s[l + 1] = e.color.g * u),
				(s[l + 2] = e.color.b * u);
		}
	}),
		t.dispose();
	let c = new $n();
	return (
		c.setAttribute(`position`, new er(a, 3)),
		c.setAttribute(`normal`, new er(o, 3)),
		c.setAttribute(`color`, new er(s, 3)),
		c.computeBoundingSphere(),
		(c.userData.sharedItemGeometry = !0),
		c
	);
}
function hNe(e) {
	let t = e.glasses;
	if (!t) return [];
	let n = [],
		r = -4 - fNe - tL / 2;
	t.front.forEach((e, i) => {
		for (let a = 0; a < e.length; a++) {
			let o = t.palette[e[a]];
			o &&
				n.push({
					x: 3.5 - a,
					y: 8 - (t.row + i) - 0.5,
					z: r,
					sx: 1,
					sy: 1,
					sz: tL,
					color: new Sr(o),
				});
		}
	});
	let i = 8 - t.row - 0.5 - !!t.strap,
		a = 4.35;
	if (t.temples) {
		let e = new Sr(t.temples);
		for (let t of [-1, 1])
			n.push({ x: t * a, y: i, z: -2.25, sy: 0.6, sx: 0.5, sz: 4, color: e });
	}
	if (t.strap) {
		let e = new Sr(t.strap);
		for (let t of [-1, 1])
			n.push({ x: t * a, y: i, z: 0, sx: 0.5, sy: 1, sz: 8.6, color: e });
		n.push({ x: 0, y: i, z: a, sx: 8.6, sy: 1, sz: 0.5, color: e });
	}
	return n;
}
function gNe(e) {
	let t = e.scarf;
	if (!t) return [];
	let n = [],
		r = 4.55,
		i = 2.55,
		a = 0.6,
		o = 0;
	for (let e = 0; e < 2; e++) {
		let s = 6 - e - 0.5;
		o = 0;
		for (let i = 0; i < 9; i++, o++)
			n.push({
				x: r - 0.5 - i,
				y: s,
				z: -2.55,
				sx: 1,
				sy: 1,
				sz: a,
				color: new Sr(t.colors(o, e)),
			});
		for (let r = 0; r < 5; r++, o++)
			n.push({
				x: -4.55,
				y: s,
				z: -2.05 + r,
				sx: a,
				sy: 1,
				sz: 1,
				color: new Sr(t.colors(o, e)),
			});
		for (let r = 0; r < 9; r++, o++)
			n.push({
				x: -4.05 + r,
				y: s,
				z: i,
				sx: 1,
				sy: 1,
				sz: a,
				color: new Sr(t.colors(o, e)),
			});
		for (let c = 0; c < 5; c++, o++)
			n.push({
				x: r,
				y: s,
				z: i - 0.5 - c,
				sx: a,
				sy: 1,
				sz: 1,
				color: new Sr(t.colors(o, e)),
			});
	}
	if (t.tail)
		for (let e = 0; e < 5; e++)
			for (let r of [0, 1])
				n.push({
					x: -1 - r - 0.5,
					y: 4 - e - 0.5,
					z: -2.55 - a,
					sx: 1,
					sy: 1,
					sz: a,
					color: new Sr(t.colors(r + e, e % 2)),
				});
	return n;
}
function _Ne(e, t) {
	let n = `${e}:${t}`;
	if (nL.has(n)) return nL.get(n);
	let r = (e === `glasses` ? fa : pa)[t],
		i = r ? (e === `glasses` ? hNe(r) : gNe(r)) : [],
		a = i.length ? mNe(i) : null;
	return nL.set(n, a), a;
}
function rL(e, t) {
	if (!t || t === `none`) return null;
	let n = _Ne(e, t);
	if (!n) return null;
	let r = new Dn(n, pNe);
	return (r.name = `accessory-${e}`), r;
}
var vNe = 2 / 16,
	yNe = 0.25,
	bNe = class extends J {
		leftWing;
		rightWing;
		constructor(e) {
			super(),
				(this.skinName = `elytra`),
				(this.parts.wing = J.addBox(22, 0, 10, 20, 2)),
				(this.leftWing = this.makeWing(e, !1)),
				(this.rightWing = this.makeWing(e, !0)),
				(this.leftWing.position.x = yNe),
				(this.rightWing.position.x = -0.25),
				(this.rightWing.position.z = 0.001),
				this.add(this.leftWing, this.rightWing),
				(this.matrixAutoUpdate = !0),
				(this.matrixWorldAutoUpdate = !0),
				(this.visible = !1);
		}
		makeWing(e, t) {
			let n = [],
				r = [],
				i = [],
				a = [];
			this.generateGeometry(`wing`, e, n, r, i, a, 1);
			let o = J.setGeometry({ positions: n, normals: r, uvs: i, indices: a });
			o.translate(-0.625 / 2, -1.25 / 2, vNe / 2), t && o.scale(-1, 1, 1);
			let s = new An();
			return s.add(new Dn(o, e)), s;
		}
	},
	xNe = `custom:`,
	iL = 16 * 1024 * 1024,
	SNe = Math.ceil(iL / 3) * 4 + 1024,
	aL = 2048,
	CNe = (() => {
		let e = [];
		for (let t = 64; t <= aL; t *= 2) e.push(t);
		return e;
	})();
function wNe(e, t) {
	return CNe.includes(e) ? t === e || t === e / 2 : !1;
}
var TNe = `64x64 up to ${aL}x${aL} (square, or the 2:1 legacy ratio like 64x${64 / 2})`;
function oL(e) {
	return typeof e == `string` && e.startsWith(`custom:`);
}
function ENe(e, t) {
	return xNe + e + (t ? `:` + t : ``);
}
function sL(e) {
	if (!oL(e)) return null;
	let t = e.slice(7),
		n = t.indexOf(`:`);
	return n === -1 ? t : t.slice(0, n);
}
function DNe(e) {
	if (!oL(e)) return null;
	let t = e.slice(7),
		n = t.indexOf(`:`);
	return n === -1 ? null : t.slice(n + 1);
}
var ONe = `${zt}/skins/custom`;
function kNe(e, t) {
	let n = `${ONe}/${e}.png`;
	return t ? `${n}?v=${encodeURIComponent(t)}` : n;
}
var cL = 33555456,
	lL = [
		`leather`,
		`gold`,
		`chainmail`,
		`iron`,
		`diamond`,
		`emerald`,
		`infernium`,
		`azurite`,
		`levium`,
	],
	uL = [1, 2],
	dL = lL.length * uL.length,
	fL = 1399126,
	ANe = /^[a-z0-9]+_layer_[12]$/;
function pL(e, t) {
	return `${e}_layer_${t}`;
}
var jNe = [
		`white`,
		`orange`,
		`magenta`,
		`light_blue`,
		`yellow`,
		`lime`,
		`pink`,
		`gray`,
		`light_gray`,
		`cyan`,
		`purple`,
		`blue`,
		`brown`,
		`green`,
		`red`,
		`black`,
	],
	MNe = [
		`acacia`,
		`birch`,
		`dark_oak`,
		`jungle`,
		`oak`,
		`spruce`,
		`crimson`,
		`warped`,
	],
	mL = [
		{ folder: `pig`, name: `pig`, mob: !0 },
		{ folder: `cow`, name: `cow`, mob: !0 },
		{ folder: `chicken`, name: `chicken`, mob: !0 },
		{ folder: `sheep`, name: `sheep`, mob: !0 },
		{ folder: `spider`, name: `spider`, mob: !0 },
		{ folder: `zombie`, name: `zombie`, mob: !0 },
		{ folder: `zombie_cowman`, name: `zombie_cowman`, mob: !0 },
		{ folder: `skeleton`, name: `skeleton`, mob: !0 },
		{ folder: `creeper`, name: `creeper`, mob: !0 },
		{ folder: `slime`, name: `slime`, mob: !0 },
		{ folder: `snowman`, name: `snowman`, mob: !0, src: [`snow_golem`] },
		{ folder: `ghost`, name: `ghost`, mob: !0 },
		{ folder: `wolf`, name: `wolf`, mob: !0 },
		...[
			`skystrider`,
			`puffsheep`,
			`winged_pig`,
			`fluffhop`,
			`gale`,
			`gloop`,
			`thornbloom`,
			`stone_sentinel`,
			`storm_matron`,
			`sunwarden`,
			`sky_leviathan`,
		].map((e) => ({ folder: e, name: e, mob: !0 })),
		...[`chestnut`, `bay`, `black`, `grey`, `cream`].map((e) => ({
			folder: `horse`,
			name: e,
			ratioBase: 128,
		})),
		{ folder: `armorstand`, name: `wood` },
		{ folder: `sheep`, name: `sheep_fur` },
		{ folder: `wolf`, name: `wolf_angry` },
		{ folder: `wolf`, name: `wolf_tame` },
		{ folder: `wolf`, name: `wolf_collar` },
		{ folder: `cat`, name: `tabby` },
		{ folder: `cat`, name: `black` },
		{ folder: `cat`, name: `red` },
		{ folder: `cat`, name: `siamese` },
		{ folder: `cat`, name: `british_shorthair` },
		{ folder: `cat`, name: `calico` },
		{ folder: `cat`, name: `persian` },
		{ folder: `cat`, name: `ragdoll` },
		{ folder: `cat`, name: `white` },
		{ folder: `cat`, name: `jellie` },
		{ folder: `cat`, name: `all_black` },
		{ folder: `cat`, name: `ocelot` },
		{ folder: `cat`, name: `cat_collar` },
		{ folder: `villager`, name: `villager` },
		{ folder: `villager`, name: `farmer` },
		{ folder: `villager`, name: `librarian` },
		{ folder: `villager`, name: `priest` },
		{ folder: `villager`, name: `smith` },
		{ folder: `villager`, name: `butcher` },
		{
			folder: `iron_golem`,
			name: `iron_golem`,
			ratioBase: 128,
			src: [`iron_golem`],
		},
		...jNe.map((e) => ({ folder: `bed`, name: e })),
		...MNe.map((e) => ({ folder: `boat`, name: e, ratioBase: 128 })),
		{ folder: `minecart`, name: `minecart`, src: [`minecart`] },
		{ folder: `chest`, name: `normal_double`, ratioBase: 128 },
	];
function hL(e, t) {
	return `${e}/${t}`;
}
function NNe(e) {
	let t = /^([a-z0-9_]+)\/([a-z0-9_]+)$/.exec(e);
	return t ? { folder: t[1], name: t[2] } : null;
}
function gL(e) {
	return e.mob ? e.folder : `${e.folder}.${e.name}`;
}
var _L = mL.length,
	vL = 700075;
cL + dL * fL + _L * vL;
function PNe(e, t) {
	let n = e
		.replace(/\.zip$/i, ``)
		.trim()
		.slice(0, 32)
		.trim();
	if (n) return n;
	if (t) {
		let e = t
			.split(`
`)[0]
			.slice(0, 32)
			.trim();
		if (e) return e;
	}
	return `Texture Pack`;
}
var yL = `${zt}/texturepacks`,
	FNe = `${yL}/default/manifest.json`;
function bL(e, t) {
	return t ? `${e}?v=${encodeURIComponent(t)}` : e;
}
function INe(e, t) {
	return bL(`${yL}/default/${e}.png`, t);
}
function xL(e, t, n) {
	return bL(`${yL}/user/${e}/${t}.png`, n);
}
function LNe(e, t, n) {
	return bL(`${yL}/default/${e}/armor/${t}.png`, n);
}
function RNe(e, t, n, r) {
	return bL(`${yL}/user/${e}/${t}/armor/${n}.png`, r);
}
function zNe(e, t, n, r) {
	return bL(`${yL}/default/${e}/entity/${t}/${n}.png`, r);
}
function BNe(e, t, n, r, i) {
	return bL(`${yL}/user/${e}/${t}/entity/${n}/${r}.png`, i);
}
var SL = new Map(mL.map((e) => [hL(e.folder, e.name), e])),
	VNe = [
		[50, 16, 2, 4],
		[54, 20, 2, 12],
		[42, 48, 2, 4],
		[46, 52, 2, 12],
	];
function CL(e) {
	if (e.width < 64 || e.width !== e.height) return !1;
	let t = e.width / 64,
		n = document.createElement(`canvas`);
	(n.width = e.width), (n.height = e.height);
	let r = n.getContext(`2d`, { willReadFrequently: !0 });
	if (!r) return !1;
	r.drawImage(e, 0, 0);
	for (let [e, n, i, a] of VNe) {
		let o = r.getImageData(e * t, n * t, i * t, a * t).data;
		for (let e = 3; e < o.length; e += 4) if (o[e] !== 0) return !1;
	}
	return !0;
}
var wL = class e {
	static glintTexture = null;
	static getGlintTexture() {
		if (!e.glintTexture) {
			let t = new Cr().load(`textures/misc/enchanted_item_glint.png`);
			(t.wrapS = Jn), (t.wrapT = Jn), (e.glintTexture = t);
		}
		return e.glintTexture;
	}
	loader = new Cr();
	skins = {};
	armor = {};
	armorVersion = 0;
	failedTextures = new Set();
	capes = { none: { id: `none`, ratio: 1, pixels: new Uint8ClampedArray() } };
	capeElytraMats = {};
	async VezBoKKVOKIHylIO() {
		return Promise.all([
			this.downloadSkin(`alice`),
			this.downloadSkin(`bob`),
			this.ElbmJpqvC(`leather`),
			this.ElbmJpqvC(`gold`),
			this.ElbmJpqvC(`chainmail`),
			this.ElbmJpqvC(`iron`),
			this.ElbmJpqvC(`diamond`),
			this.ElbmJpqvC(`emerald`),
			this.ElbmJpqvC(`infernium`),
			this.ElbmJpqvC(`azurite`),
			this.ElbmJpqvC(`levium`),
		]);
	}
	async JILadtHAgFWpaVVPRn() {
		return Promise.all(
			mL.map((e) =>
				e.mob
					? this.xlhtfnM(e.folder)
					: this.uEwepANcJaFbQzUTg(e.folder, e.name, e.ratioBase ?? 64),
			),
		);
	}
	async ANQvNogXeCIj() {
		await Promise.all([this.VezBoKKVOKIHylIO(), this.JILadtHAgFWpaVVPRn()]);
	}
	hasSkin(e) {
		return !!this.skins[e];
	}
	CHbpfHi(e) {
		return !!this.capes[e];
	}
	getSkin(e) {
		this.skins[e] || (e = `bob`);
		let t = this.skins[e];
		if (!t) return { id: e, ratio: 1 };
		let n = { ...t };
		return (
			(n.atlasMat = t.atlasMat?.clone()),
			t.atlasMat2 && (n.atlasMat2 = t.atlasMat2.clone()),
			n.atlasMat && (n.atlasMat.userData.entityOwnedClone = !0),
			n.atlasMat2 && (n.atlasMat2.userData.entityOwnedClone = !0),
			n
		);
	}
	HQyvCmn(e) {
		return this.capes[e];
	}
	HMRdtPFN(e) {
		let t = e.item;
		return this.armor[t.material.name];
	}
	isEntityOverridden(e) {
		if (this.entityOverrides.size === 0) return !1;
		for (let t of this.entityOverrides) {
			let n = SL.get(t);
			if (n && gL(n) === e) return !0;
		}
		return !1;
	}
	async xlhtfnM(t) {
		if (!(this.isEntityOverridden(t) && this.skins[t]))
			return new Promise((n, r) => {
				this.loader.setPath(`textures/entity/` + t + `/`),
					this.loader.load(
						t + `.png`,
						(r) => {
							let i = { atlas: r, id: t, ratio: r.image.width / 64 };
							e.dkFPGuZKqILcdx(i), (this.skins[t] = i), n();
						},
						void 0,
						function (e) {
							console.error(e), n();
						},
					);
			});
	}
	async uEwepANcJaFbQzUTg(t, n, r = 64) {
		if (!(this.isEntityOverridden(t + `.` + n) && this.skins[t + `.` + n]))
			return new Promise((i, a) => {
				this.loader.setPath(`textures/entity/` + t + `/`),
					this.loader.load(
						n + `.png`,
						(a) => {
							let o = { atlas: a, id: n, ratio: a.image.width / r };
							e.dkFPGuZKqILcdx(o), (this.skins[t + `.` + n] = o), i();
						},
						void 0,
						function (e) {
							console.error(e), i();
						},
					);
			});
	}
	async downloadSkin(t) {
		if (this.failedTextures.has(`skin:` + t)) return;
		let n = sL(t);
		return n
			? this.loadSkinFromUrl(t, kNe(n, DNe(t)))
			: new Promise((n, r) => {
					this.loader.setPath(`textures/entity/skins/`),
						this.loader.load(
							t + `.png`,
							(r) => {
								let i = r.image,
									a = { atlas: r, id: t, skinny: CL(i), ratio: i.width / 64 };
								e.dkFPGuZKqILcdx(a), (this.skins[t] = a), n();
							},
							void 0,
							() => {
								this.failedTextures.add(`skin:` + t), n();
							},
						);
				});
	}
	async loadSkinFromUrl(t, n, r = 64) {
		return (
			this.failedTextures.delete(`skin:` + t),
			new Promise((i) => {
				this.loader.setPath(``),
					this.loader.load(
						n,
						(n) => {
							let a = n.image,
								o = { atlas: n, id: t, skinny: CL(a), ratio: a.width / r };
							e.dkFPGuZKqILcdx(o), (this.skins[t] = o), i();
						},
						void 0,
						() => {
							this.failedTextures.add(`skin:` + t), i();
						},
					);
			})
		);
	}
	static disposeSkinTexture(e) {
		e.atlas?.dispose(), e.atlas2?.dispose();
		for (let t of [
			e.atlasMat,
			e.atlasMat2,
			e.atlasMatEnchant,
			e.atlasMat2Enchant,
		])
			t && (t.map?.dispose(), t.dispose());
	}
	clearSessionSkins() {
		for (let e in this.skins) sL(e) && this.invalidateSkin(e);
		for (let e in this.capes) $I(e) && this.invalidateCape(e);
		for (let e of [...this.failedTextures]) {
			let t = e.startsWith(`skin:`) || e.startsWith(`cape:`) ? e.slice(5) : e;
			(sL(t) || $I(t)) && this.failedTextures.delete(e);
		}
	}
	evictUnreferencedSessionSkins(e) {
		let t = 0;
		for (let n in this.skins)
			sL(n) && !e.has(n) && (this.invalidateSkin(n), t++);
		for (let n in this.capes)
			$I(n) && !e.has(n) && (this.invalidateCape(n), t++);
		return t;
	}
	invalidateSkin(t) {
		let n = this.skins[t];
		n && e.disposeSkinTexture(n),
			delete this.skins[t],
			this.failedTextures.delete(`skin:` + t);
	}
	async BpzawQxAPbTU(t) {
		if (this.failedTextures.has(`cape:` + t)) return;
		let n = $I(t);
		return n
			? this.loadCapeFromUrl(t, dNe(n, lNe(t)))
			: new Promise((n, r) => {
					this.loader.setPath(`textures/entity/capes/`),
						this.loader.load(
							t + `.png`,
							(r) => {
								let i = e.mhmXPgrSEnGrVqhSZEjqbtpz(r),
									a = { atlas: i, id: t, ratio: i.image.width / 64 };
								e.dkFPGuZKqILcdx(a), (this.capes[t] = a), n();
							},
							void 0,
							() => {
								this.failedTextures.add(`cape:` + t), n();
							},
						);
				});
	}
	async loadCapeFromUrl(t, n) {
		return (
			this.failedTextures.delete(`cape:` + t),
			delete this.capeElytraMats[t],
			new Promise((r) => {
				this.loader.setPath(``),
					this.loader.load(
						n,
						(n) => {
							let i = e.mhmXPgrSEnGrVqhSZEjqbtpz(n),
								a = { atlas: i, id: t, ratio: i.image.width / 64 };
							e.dkFPGuZKqILcdx(a), (this.capes[t] = a), r();
						},
						void 0,
						() => {
							this.failedTextures.add(`cape:` + t), r();
						},
					);
			})
		);
	}
	static mhmXPgrSEnGrVqhSZEjqbtpz(e) {
		let t = e.image;
		if (!t || t.width >= 64 || t.width === t.height) return e;
		let n = Math.max(1, Math.round(64 / t.width)),
			r = document.createElement(`canvas`);
		(r.width = t.width * n), (r.height = t.height * n);
		let i = r.getContext(`2d`, { willReadFrequently: !0 });
		if (!i) return e;
		(i.imageSmoothingEnabled = !1), i.drawImage(t, 0, 0, r.width, r.height);
		let a = new Un(r);
		return (a.minFilter = Fn), (a.magFilter = Fn), a;
	}
	invalidateCape(t) {
		let n = this.capes[t];
		n && e.disposeSkinTexture(n);
		let r = this.capeElytraMats[t];
		r && (r.map?.dispose(), r.dispose()),
			delete this.capes[t],
			delete this.capeElytraMats[t],
			this.failedTextures.delete(`cape:` + t);
	}
	FTBsoRiFUgQtsSPkqUlCJ(t) {
		if (t in this.capeElytraMats) return this.capeElytraMats[t];
		let n = this.capes[t],
			r = null;
		if (n)
			if (n.compact) r = e.vIelWhZSuVpipbEWlKho(n) ? n.atlasMat?.map : null;
			else {
				let t = e.gfFPIEnWcWZoii(n).elytra;
				r = t ? e.mRQmRzspqtampaoIBhiBLcm(n, t) : null;
			}
		let i = r
			? new On({
					map: r,
					transparent: !0,
					depthWrite: !0,
					alphaTest: 0.1,
					side: 2,
				})
			: null;
		return (this.capeElytraMats[t] = i), i;
	}
	static mRQmRzspqtampaoIBhiBLcm(e, t) {
		let n = e.atlasMat?.map?.image;
		if (!n) return null;
		let r = document.createElement(`canvas`);
		(r.width = 64), (r.height = 32);
		let i = r.getContext(`2d`, { willReadFrequently: !0 });
		if (!i) return null;
		(i.imageSmoothingEnabled = !1),
			i.drawImage(n, t.x, t.y, t.w, t.h, 24, 2, 10, 20),
			i.drawImage(n, t.x, t.y, t.w, t.h, 36, 2, 10, 20);
		let a = new Un(r);
		return (a.minFilter = Fn), (a.magFilter = Fn), a;
	}
	hasElytraTexture(t) {
		let n = this.capes[t];
		return n
			? n.compact
				? e.vIelWhZSuVpipbEWlKho(n)
				: e.gfFPIEnWcWZoii(n).elytra != null
			: !1;
	}
	static gfFPIEnWcWZoii(e) {
		if (e.capeRegions) return e.capeRegions;
		let t = Math.round(64 * (e.ratio || 1)),
			n = e.pixels,
			r = (e) => {
				for (let r = 0; r < t; ++r) if (n[(e + r * t) * 4 + 3] > 0) return !0;
				return !1;
			},
			i = (e, r) => {
				let i = t,
					a = -1;
				for (let o = e; o <= r; ++o)
					for (let e = 0; e < t; ++e)
						n[(o + e * t) * 4 + 3] > 0 && (e < i && (i = e), e > a && (a = e));
				return { x: e, y: i, w: r - e + 1, h: a - i + 1 };
			},
			a = [],
			o = -1;
		for (let e = 0; e <= t; ++e)
			e < t && r(e)
				? o < 0 && (o = e)
				: o >= 0 && (a.push([o, e - 1]), (o = -1));
		let s;
		if (a.length === 0) s = { cape: { x: 0, y: 0, w: t, h: t }, elytra: null };
		else {
			let e = a[a.length - 1];
			s =
				a.length >= 2 && e[0] >= t / 2
					? { cape: i(a[0][0], a[a.length - 2][1]), elytra: i(e[0], e[1]) }
					: { cape: i(a[0][0], e[1]), elytra: null };
		}
		return (e.capeRegions = s), s;
	}
	static vIelWhZSuVpipbEWlKho(e) {
		let t = e.ratio || 1,
			n = Math.round(64 * t),
			r = Math.floor(22 * t),
			i = Math.ceil(46 * t),
			a = Math.ceil(22 * t);
		for (let t = 0; t < a; ++t)
			for (let a = r; a < i; ++a)
				if (e.pixels[(a + t * n) * 4 + 3] > 0) return !0;
		return !1;
	}
	lJKbHSxAcbVkoAO(e, t) {
		return `textures/models/armor/${e}_layer_${t}.png`;
	}
	async ElbmJpqvC(
		t,
		n = this.lJKbHSxAcbVkoAO(t, 1),
		r = this.lJKbHSxAcbVkoAO(t, 2),
	) {
		let i = { id: t, isArmor: !0, ratio: 1 };
		this.armor[t] = i;
		let a = new Cr(),
			o = (e, t) =>
				new Promise((n) => {
					a.load(
						e,
						(e) => {
							t(e), n();
						},
						void 0,
						() => n(),
					);
				});
		await Promise.all([
			o(n, (t) => {
				(i.atlas = t), (i.ratio = t.image.width / 32), e.dkFPGuZKqILcdx(i);
			}),
			o(r, (t) => {
				(i.atlas2 = t), e.hKTcOSfAplfCmgg(i);
			}),
		]);
	}
	armorOverrides = new Set();
	async lbmUCPOSohbuyTeYmPn(e) {
		let t = new Set([...this.armorOverrides, ...e.keys()]);
		(this.armorOverrides = new Set(e.keys())),
			await Promise.all(
				[...t].map((t) => {
					let n = e.get(t);
					return this.ElbmJpqvC(
						t,
						n?.layer1 ?? this.lJKbHSxAcbVkoAO(t, 1),
						n?.layer2 ?? this.lJKbHSxAcbVkoAO(t, 2),
					);
				}),
			),
			this.armorVersion++;
	}
	uvoFkavwihShseWZ(e) {
		return `textures/entity/${e.folder}/${e.name}.png`;
	}
	entityOverrides = new Set();
	async RYsyNVeZiwXNAOsdvhvS(e) {
		let t = new Set([...this.entityOverrides, ...e.keys()]);
		(this.entityOverrides = new Set(e.keys())),
			await Promise.all(
				[...t].map((t) => {
					let n = SL.get(t);
					return n
						? this.xWbZdMezoxInoXpENGm(n, e.get(t) ?? this.uvoFkavwihShseWZ(n))
						: Promise.resolve();
				}),
			);
	}
	xWbZdMezoxInoXpENGm(t, n) {
		let r = gL(t),
			i = t.ratioBase ?? 64;
		return new Promise((t) => {
			new Cr().load(
				n,
				(n) => {
					let a = n.image,
						o = this.skins[r];
					if (o && e.jNYParBEkFekuaFMug(o, a, i)) o.atlas = n;
					else {
						let t = { atlas: n, id: r, ratio: a.width / i };
						e.dkFPGuZKqILcdx(t), (this.skins[r] = t);
					}
					t();
				},
				void 0,
				() => t(),
			);
		});
	}
	static jNYParBEkFekuaFMug(e, t, n) {
		let r = e.atlasMat?.map,
			i = r?.image,
			a = i?.getContext(`2d`, { willReadFrequently: !0 });
		if (!r || !i || !a) return !1;
		let o = t.width;
		return (
			(e.compact = t.width !== t.height),
			(i.width = o),
			(i.height = o),
			a.drawImage(t, 0, 0),
			(e.pixels = a.getImageData(0, 0, o, o).data),
			(e.ratio = o / n),
			r.dispose(),
			(r.needsUpdate = !0),
			!0
		);
	}
	static dkFPGuZKqILcdx(t) {
		let n = document.createElement(`canvas`),
			r = n.getContext(`2d`, { willReadFrequently: !0 }),
			i = t.atlas;
		if (!i || !r) throw Error(`Atlas or context is undefined`);
		i.image.width != i.image.height && (t.compact = !0),
			(n.width = i.image.width),
			(n.height = i.image.width),
			r.drawImage(i.image, 0, 0),
			(t.pixels = r.getImageData(0, 0, i.image.width, i.image.width).data);
		let a = new Un(n);
		(a.minFilter = Fn),
			(a.magFilter = Fn),
			(t.atlasMat = new Hn({
				map: a,
				side: 0,
				transparent: !0,
				alphaTest: 0.1,
			})),
			(t.atlasMatEnchant = new Hn({
				map: a,
				side: 0,
				transparent: !0,
				alphaTest: 0.1,
			})),
			fF.addEnchantedEffect(t.atlasMatEnchant, e.getGlintTexture(), 0.75);
	}
	static hKTcOSfAplfCmgg(t) {
		let n = document.createElement(`canvas`),
			r = n.getContext(`2d`),
			i = t.atlas2;
		if (!i || !r) throw Error(`Atlas or context is undefined`);
		(n.width = i.image.width),
			(n.height = i.image.width),
			r.drawImage(i.image, 0, 0);
		let a = new Un(n);
		(a.minFilter = Fn),
			(a.magFilter = Fn),
			(t.atlasMat2 = new Hn({ map: a, side: 0, transparent: !1 })),
			(t.atlasMat2Enchant = new Hn({ map: a, side: 0, transparent: !1 })),
			fF.addEnchantedEffect(t.atlasMat2Enchant, e.getGlintTexture(), 0.75);
	}
	static vvyKLXOEK(e, t, n, r, i, a = {}, o = {}) {
		let s = o.leggings ? e.atlas2 : e.atlas,
			c = document.createElement(`canvas`),
			l = c.getContext(`2d`);
		(l.imageSmoothingEnabled = !1),
			a.rotate
				? ((c.width = i),
					(c.height = r),
					l.translate(4 * a.ratio, 4 * a.ratio),
					l.rotate((-90 * Math.PI) / 180),
					l.translate(0, -4 * a.ratio),
					l.drawImage(
						s.image,
						t,
						n,
						c.height,
						c.width,
						0,
						0,
						c.height,
						c.width,
					))
				: ((c.width = r || 8),
					(c.height = i || 8),
					l.drawImage(
						s.image,
						t,
						n,
						c.width,
						c.height,
						0,
						0,
						c.width,
						c.height,
					));
		let u = new Un(c);
		return (
			(u.minFilter = Fn),
			(u.magFilter = Fn),
			new On({ map: u, side: 0, transparent: !e.isArmor, depthWrite: !0 })
		);
	}
	fixedUpdate() {
		for (let e in this.armor) {
			let t = this.armor[e];
			t.atlasMatEnchant &&
				t.atlasMatEnchant.userData &&
				(t.atlasMatEnchant.userData.time.value += 0.05),
				t.atlasMat2Enchant &&
					t.atlasMat2Enchant.userData &&
					(t.atlasMat2Enchant.userData.time.value += 0.05);
		}
	}
};
function HNe(e) {
	let { pixels: t, textureWidth: n, textureHeight: r, region: i } = e,
		a = n / 64,
		o = !e.compact,
		s = i ? i.x : 0,
		c = i ? i.y : 0,
		l = i ? i.w : 11 * a,
		u = i ? i.h : 17 * a,
		d = Math.max(1, Math.round(a)),
		f = Math.ceil(l / d),
		p = Math.ceil(u / d),
		m = (e, r) => t[(e + r * n) * 4 + 3],
		h = (e, t, n, r) => {
			for (let i = t; i < t + r; ++i)
				for (let t = e; t < e + n; ++t) if (m(t, i) > 0) return !0;
			return !1;
		},
		g = { positions: [], normals: [], indices: [], uvs: [] },
		_ = 0.6 / 16,
		v = _ / (f / 16),
		y = f / 2;
	for (let e = 0; e < f; ++e)
		for (let t = 0; t < p; ++t) {
			let i = s + e * d,
				a = c + t * d,
				f = Math.min(d, s + l - i),
				p = Math.min(d, c + u - a);
			if (h(i, a, f, p))
				for (let { dir: s, corners: c } of Ex.faces) {
					let u = g.positions.length / 3,
						d = !o && s[2] < 0 && h(i + l, a, f, p);
					for (let { pos: o, uv: u } of c) {
						let c = o[0] + e - y,
							m = o[1] - t,
							h = o[2] - 0.5;
						g.positions.push(c * v, m * v, h * _), g.normals.push(...s);
						let b = i + u[0] * f + (d ? l : 0),
							ee = a + (1 - u[1]) * p;
						g.uvs.push(b / n, 1 - ee / r);
					}
					g.indices.push(u, u + 1, u + 2, u + 2, u + 1, u + 3);
				}
		}
	return g;
}
var UNe = class extends J {
	constructor(e) {
		super();
		let t = Y.skinManager.HQyvCmn(e);
		if (!t || !t.atlasMat) return;
		let n = t.atlasMat.map;
		if (!n) return;
		let r = n.image,
			i = HNe({
				pixels: t.pixels,
				textureWidth: r.width,
				textureHeight: r.height,
				compact: t.compact,
				region: t.compact ? null : wL.gfFPIEnWcWZoii(t).cape,
			}),
			a = J.setGeometry(i),
			o = t.atlasMat;
		this.add(new Dn(a, o)),
			(this.matrixAutoUpdate = !0),
			(this.matrixWorldAutoUpdate = !0);
	}
};
function TL(e, t) {
	return e.meshes !== t;
}
var WNe = class extends PF {
	get sharesHeadDraw() {
		return !0;
	}
	constructor(e) {
		super(e, e.entity.profile.cosmetics.skin),
			this.addCape(e),
			this.addElytra(e);
	}
	async addCape(e) {
		let t = e.entity.profile.cosmetics.cape;
		if (!t || t === `none`) return;
		let n = e.meshes;
		Y.skinManager.CHbpfHi(t) || (await Y.skinManager.BpzawQxAPbTU(t)),
			!TL(e, n) &&
				Y.skinManager.CHbpfHi(t) &&
				((e.capeMesh = new UNe(t)),
				(e.capeMesh.position.z = 0.15),
				lP(e.capeMesh),
				e.body.add(e.capeMesh));
	}
	async addElytra(e) {
		let t,
			n = e.meshes,
			r = e.entity.profile.cosmetics.cape;
		if (
			(QI(r) &&
				(Y.skinManager.CHbpfHi(r) || (await Y.skinManager.BpzawQxAPbTU(r)),
				(t = Y.skinManager.FTBsoRiFUgQtsSPkqUlCJ(r) ?? void 0)),
			(t ||= await Y.getElytraMaterial()),
			!t || TL(e, n))
		)
			return;
		let i = new bNe(t);
		i.position.set(0, 0.2, 1 / 16), lP(i), (e.elytraMesh = i), e.torso.add(i);
	}
	async addHat(e) {
		let t = e.entity.profile.cosmetics.hat;
		if (!t || t === `none`) return;
		let n = e.meshes,
			r = await Y.gltfManager.getModel(t),
			i = n.head;
		if (!r || TL(e, n) || !i) return;
		let a = r.clone();
		(a.position.y = 8 / 16),
			(a.position.x = -8 / 16),
			(a.position.z = -8 / 16),
			t === JI.TOPHAT && (a.position.y = 2 / 16),
			(e.hatMesh = a),
			lP(e.hatMesh),
			i.add(a);
	}
	addAdjustments(e) {
		this.addHat(e);
	}
	assembleBody(e) {
		super.assembleBody(e), this.addAccessories(e);
	}
	addAccessories(e) {
		let { glasses: t, scarf: n } = e.entity.profile.cosmetics;
		(e.glassesMesh = rL(`glasses`, t) ?? void 0),
			(e.scarfMesh = rL(`scarf`, n) ?? void 0),
			e.glassesMesh &&
				e.meshes.head &&
				(lP(e.glassesMesh), e.meshes.head.add(e.glassesMesh)),
			e.scarfMesh && e.torso && (lP(e.scarfMesh), e.torso.add(e.scarfMesh));
	}
};
function GNe(e, t, n, r) {
	return n
		? `${e}\\${n}\\${t}\\reset\\`
		: r
			? `${e}\\flair\\${t}\\reset\\`
			: `${e}${t}`;
}
function EL(e) {
	let t = x(e),
		n = e.toUpperCase();
	return e === `youtube`
		? `\\${t}\\[\\white\\${n}\\${t}\\]`
		: Pe(e)
			? `\\${t}\\\\shiny\\[${n}]`
			: `\\${t}\\[${n}]`;
}
function DL(e) {
	return e == null || e === `` ? `` : `\\bold\\\\glow\\${EL(e)}\\reset\\`;
}
function KNe(e, t, n) {
	return /Player[0-9]{1,3}/.test(e)
		? e
		: (t != null && t !== `` && (e = `${DL(t)} ` + e),
			n != null && (e = `\\bold\\\\${f[n]}\\(${n})\\reset\\ ` + e),
			e);
}
function qNe(e) {
	let t = e.customNameTag;
	if (t)
		return {
			text: t,
			color: `white`,
			opacity: e.mode === Wh.SPECTATOR ? 0.5 : 1,
		};
	let n = `white`,
		r = 1;
	e.mode === Wh.SPECTATOR
		? ((r = 0.5), (n = `grey`))
		: e.mode === Wh.CREATIVE && (n = `aqua`),
		e.cosmeticColor && (n = e.cosmeticColor);
	let i = e.username,
		a = e.rank,
		o =
			e.discordBoosting && !e.cosmeticColor ? `\\flair\\${i}` : `\\${n}\\${i}`;
	return a
		? { text: `${EL(a)}\\reset\\ ${o}`, color: n, opacity: r }
		: { text: o, color: n, opacity: r };
}
var JNe = (Math.PI * 2) / 1.5,
	YNe = (Math.PI * 2) / 1.1,
	XNe = (Math.PI * 2) / 2.5;
function ZNe(e) {
	return e.inWater
		? e.limbSwingAmount > 0.15 && (e.sprinting || !e.onBottom)
			? { swim: 1, tread: 0 }
			: e.onBottom
				? { swim: 0, tread: 0 }
				: { swim: 0, tread: 1 }
		: { swim: 0, tread: 0 };
}
var OL = new I(0, 0, 0);
function kL(e, t, n, r) {
	return OL.set(t, n, r), e.getBlockState(OL).getBlock().material === R.water;
}
function QNe(e, t, n) {
	let r = e.world,
		{ x: i, y: a, z: o } = e.pos;
	if (!r)
		return { inWater: !1, onBottom: !0, sprinting: t, limbSwingAmount: n };
	let s = kL(r, i, a + -0.2, o) || kL(r, i, a + 0.9, o);
	return s
		? (OL.set(i, a - 0.05, o),
			{
				inWater: s,
				onBottom: r.getBlockState(OL).getBlock().material.blocksMovement(),
				sprinting: t,
				limbSwingAmount: n,
			})
		: { inWater: s, onBottom: !0, sprinting: t, limbSwingAmount: n };
}
var AL = new Wn(),
	jL = new E(),
	ML = new Wn(),
	NL = new E(),
	PL = class extends wI {
		model;
		capeMesh;
		elytraMesh;
		hatMesh;
		glassesMesh;
		scarfMesh;
		punchingT = 1;
		leftPunchingT = 1;
		glideAmount = 0;
		swimAmount = 0;
		treadAmount = 0;
		emoteAmount = 0;
		blendingEmote = bP.NONE;
		constructor(e) {
			super(e), this.getModel();
		}
		recreate() {
			super.recreate(), this.getModel(!0);
		}
		getModel(e = !1) {
			return (
				(!this.model || e) &&
					(this.clear(), (this.model = new WNe(this)), this.add(this.model)),
				this.model
			);
		}
		render() {
			this.UzuUYayCtkhBK(), this.skeleton.quaternion.identity(), super.render();
			let { leftHip: e, rightHip: t, leftShoulder: n, rightShoulder: r } = this,
				i = this.entity.profile.cosmetics.skin ?? ``,
				a = Y.skinManager.skins[i] ? Y.skinManager.skins[i].skinny : !1,
				o = a ? 6 / 16 - 0.6 / 16 : 6 / 16,
				s = a ? -5.45 / 16 : -6 / 16,
				c = 1 / 8,
				l = this.entity.mode != Wh.SPECTATOR;
			this.entity.sneak && l
				? (this.skeleton.position.set(0, le - 0.2, 0),
					this.neck.position.set(0, -0.25, 0),
					this.torso.position.set(0, -0.55, c),
					e.position.set(-2 / 16, -1.35 - Re + c, c * 2),
					t.position.set(2 / 16, -1.35 - Re + c, c * 2),
					n.position.set(s, -0.12 - c, 0.05),
					this.rightShoulder.position.set(o, -0.12 - c, 0),
					this.capeMesh &&
						((this.capeMesh.rotation.x = -0.5),
						(this.capeMesh.position.y = -0.21000000000000002)),
					(this.torso.rotation.x = -Math.PI / 8),
					(this.torso.rotation.z = 0),
					(r.rotation.x -= 0.4),
					(n.rotation.x -= 0.4))
				: (this.skeleton.position.set(0, le, 0),
					this.neck.position.set(0, -0.075, 0),
					this.torso.position.set(0, -0.45, 0),
					e.position.set(-2 / 16, -1.2 - Re, 0),
					t.position.set(2 / 16, -1.2 - Re, 0),
					n.position.set(s, -0.15, 0),
					this.rightShoulder.position.set(o, -0.15, 0),
					this.capeMesh &&
						((this.capeMesh.rotation.x = 0),
						(this.capeMesh.position.y = -0.085)),
					(this.torso.rotation.x = 0),
					(this.torso.rotation.z = 0)),
				(n.rotation.z = 0),
				(r.rotation.z = 0);
			let u =
				(this.entity.id === Z.id && Z.ridingEntity) || this.entity.ridingEntity;
			u
				? u instanceof m_ && (this.skeleton.position.y -= 4 / 16)
				: ((e.rotation.y = 0), (t.rotation.y = 0));
			let d = this.entity.getPartialTicks(),
				f = this.JFVntuSomaToOrpkRGG(this.entity, d);
			(r.rotation.z += Math.cos(f * 0.09) * 0.05 + 0.05),
				(n.rotation.z -= Math.cos(f * 0.09) * 0.05 + 0.05),
				(r.rotation.x -= Math.sin(f * 0.067) * 0.05),
				(n.rotation.x += Math.sin(f * 0.067) * 0.05);
			let p = this.YCSIBRWPlEZNLxo();
			this.capeMesh &&
				((this.capeMesh.rotation.x -= p),
				(this.capeMesh.rotation.x -= Math.cos(f * 0.09) * 0.05 + 0.05));
			let m = this.entity.id === Z.id ? Z : this.entity,
				h = m.isElytraFlying();
			this.glideAmount += (+!!h - this.glideAmount) * Math.min(1, $.delta * 8);
			let g = this.glideAmount;
			if (
				(h ? this.jEzbAYAewGCS(cg, ug) : this.jEzbAYAewGCS(m.width, m.height),
				g > 0.001)
			) {
				this.body.getWorldQuaternion(AL),
					jL.set(1, 0, 0).applyQuaternion(AL),
					this.skeleton.rotateOnWorldAxis(jL, -g * (Math.PI / 2)),
					(this.skeleton.position.y -= g * 0.6);
				let i = zn.lerp;
				(n.rotation.x = i(n.rotation.x, 0, g)),
					(r.rotation.x = i(r.rotation.x, 0, g)),
					(n.rotation.z = i(n.rotation.z, -0.15, g)),
					(r.rotation.z = i(r.rotation.z, 0.15, g)),
					(e.rotation.x = i(e.rotation.x, 0, g)),
					(t.rotation.x = i(t.rotation.x, 0, g)),
					(e.rotation.z = i(e.rotation.z, 0.05, g)),
					(t.rotation.z = i(t.rotation.z, -0.05, g)),
					(this.leftKneeJoint.rotation.x = i(
						this.leftKneeJoint.rotation.x,
						0,
						g,
					)),
					(this.rightKneeJoint.rotation.x = i(
						this.rightKneeJoint.rotation.x,
						0,
						g,
					)),
					(this.leftElbowJoint.rotation.x = i(
						this.leftElbowJoint.rotation.x,
						0,
						g,
					)),
					(this.rightElbowJoint.rotation.x = i(
						this.rightElbowJoint.rotation.x,
						0,
						g,
					));
			}
			this.applySwimPose(m, u, h);
			let _ = m.mode == Wh.SPECTATOR;
			if (this.elytraMesh) {
				let e = m.TiJNSuuvswDIxfJ() && !_;
				if (
					((this.elytraMesh.visible = e),
					this.capeMesh && (this.capeMesh.visible = !e && !_),
					e)
				) {
					let e = 0.4 + 0.5 * g,
						t = -0.35 * g;
					this.elytraMesh.leftWing.rotation.set(t, 0, -e),
						this.elytraMesh.rightWing.rotation.set(t, 0, e);
				}
			}
			if (this.backpackMesh) {
				let e = m.TiJNSuuvswDIxfJ() && !_;
				this.backpackMesh.visible =
					!!this.lastBackpackItemName && !_ && !e && !this.entity.isInvisible();
			}
			if (
				(this.capeMesh &&
					this.entity.isInvisible() &&
					(this.capeMesh.visible = !1),
				this.lXBZmcfGyqZiFVAhWY(),
				this.lodFar)
			)
				return;
			this.entity.punching
				? ((this.punchingT += $.delta * 4),
					this.punchingT > 1 && (this.punchingT = 0))
				: this.punchingT < 1
					? (this.punchingT += $.delta * 4)
					: (this.punchingT = 1),
				this.leftPunchingT < 1
					? (this.leftPunchingT += $.delta * 4)
					: (this.leftPunchingT = 1);
			let v = this.item?.getWeaponConfig() ?? null;
			if (v) {
				let e = Math.PI / 2 + m.pitch - mI;
				r.rotation.set(e, 0, -gI),
					(this.rightElbowJoint.rotation.x = hI),
					v.grip !== `pistol` &&
						(n.rotation.set(e, 0, 0.6), (this.leftElbowJoint.rotation.x = hI));
			} else
				this.entity.twvtkDgs()
					? (this.usingOffHand() ? n : r).rotation.set(Math.PI / 3, 0, 0)
					: this.entity.isBlocking() &&
						(this.usingOffHand() ? n : r).rotation.set(Math.PI / 4, 0, 0);
			this.punchingT != 1 &&
				!v &&
				((r.rotation.x = (-Math.cos(this.punchingT * Math.PI * 2) + 1) / 2),
				(r.rotation.z = Math.sin(this.punchingT * Math.PI * 2) / 2)),
				this.leftPunchingT != 1 &&
					!v &&
					((n.rotation.x =
						(-Math.cos(this.leftPunchingT * Math.PI * 2) + 1) / 2),
					(n.rotation.z = -Math.sin(this.leftPunchingT * Math.PI * 2) / 2)),
				this.applyEmote();
		}
		applySwimPose(e, t, n) {
			let r = 0,
				i = 0;
			if (!t && !n && e.mode != Wh.SPECTATOR && !e.abilities.flying) {
				let t = ZNe(QNe(e, e.isSprinting(), e.limbSwingAmount));
				(r = t.swim), (i = t.tread);
			}
			let a = Math.min(1, $.delta * 6);
			(this.swimAmount += (r - this.swimAmount) * a),
				(this.treadAmount += (i - this.treadAmount) * a);
			let o = this.swimAmount,
				s = this.treadAmount;
			if (o < 0.001 && s < 0.001) return;
			let { leftShoulder: c, rightShoulder: l, leftHip: u, rightHip: d } = this,
				f = zn.lerp;
			if (o > 0.001) {
				let t = zn.clamp(e.pitch, -1.2, 1.2),
					n = o * (Math.PI / 2 - t * 0.8);
				this.body.getWorldQuaternion(AL),
					jL.set(1, 0, 0).applyQuaternion(AL),
					this.skeleton.rotateOnWorldAxis(jL, -n),
					(this.skeleton.position.y -= o * 0.75),
					this.headPivot.rotateX(n * 0.85);
			}
			if (this.lodFar) return;
			let p = e.isSprinting(),
				m = performance.now() / 1e3 + this.entity.id * 0.37;
			if (o > 0.001) {
				let e = m * (p ? YNe : JNe),
					t = (e) => e - Math.PI * 2 * Math.floor(e / (Math.PI * 2)),
					n = t(-e),
					r = t(-e + Math.PI);
				(c.rotation.x = f(c.rotation.x, n, o)),
					(l.rotation.x = f(l.rotation.x, r, o));
				let i = Math.max(0, -Math.sin(n)),
					a = Math.max(0, -Math.sin(r));
				(c.rotation.z = f(c.rotation.z, -0.15 - i * 0.35, o)),
					(l.rotation.z = f(l.rotation.z, 0.15 + a * 0.35, o)),
					(this.leftElbowJoint.rotation.x = f(
						this.leftElbowJoint.rotation.x,
						0.15 + i * 0.5,
						o,
					)),
					(this.rightElbowJoint.rotation.x = f(
						this.rightElbowJoint.rotation.x,
						0.15 + a * 0.5,
						o,
					));
				let s = Math.sin(e * 2) * 0.3;
				(u.rotation.x = f(u.rotation.x, s, o)),
					(d.rotation.x = f(d.rotation.x, -s, o)),
					(u.rotation.z = f(u.rotation.z, 0.05, o)),
					(d.rotation.z = f(d.rotation.z, -0.05, o)),
					(this.leftKneeJoint.rotation.x = f(
						this.leftKneeJoint.rotation.x,
						-0.15,
						o,
					)),
					(this.rightKneeJoint.rotation.x = f(
						this.rightKneeJoint.rotation.x,
						-0.15,
						o,
					)),
					this.capeMesh &&
						(this.capeMesh.rotation.x = f(this.capeMesh.rotation.x, -0.1, o));
			}
			if (s > 0.001) {
				let e = m * XNe,
					t = Math.sin(e);
				(c.rotation.x = f(c.rotation.x, 0.5 + t * 0.35, s)),
					(l.rotation.x = f(l.rotation.x, 0.5 - t * 0.35, s)),
					(c.rotation.z = f(c.rotation.z, -0.9 - Math.cos(e) * 0.15, s)),
					(l.rotation.z = f(l.rotation.z, 0.9 + Math.cos(e) * 0.15, s)),
					(this.leftElbowJoint.rotation.x = f(
						this.leftElbowJoint.rotation.x,
						0.5,
						s,
					)),
					(this.rightElbowJoint.rotation.x = f(
						this.rightElbowJoint.rotation.x,
						0.5,
						s,
					));
				let n = Math.sin(e * 1.4);
				(u.rotation.x = f(u.rotation.x, 0.25 + n * 0.3, s)),
					(d.rotation.x = f(d.rotation.x, 0.25 - n * 0.3, s)),
					(this.leftKneeJoint.rotation.x = f(
						this.leftKneeJoint.rotation.x,
						-0.5 - Math.max(0, n) * 0.4,
						s,
					)),
					(this.rightKneeJoint.rotation.x = f(
						this.rightKneeJoint.rotation.x,
						-0.5 - Math.max(0, -n) * 0.4,
						s,
					));
			}
		}
		swingArm(e = Dh.MAIN_HAND) {
			e === Dh.OFF_HAND ? (this.leftPunchingT = 0) : (this.punchingT = 0);
		}
		usingOffHand() {
			return this.entity.id === Z.id
				? Z.itemInUseHand === Dh.OFF_HAND
				: this.entity.isUsingOffHand();
		}
		applyEmote() {
			let e = this.entity.id === Z.id ? Z : this.entity,
				t = Date.now(),
				n = e.emote !== bP.NONE && CP(e.emote, e.emoteStartMs, t);
			n && (this.blendingEmote = e.emote),
				(this.emoteAmount +=
					(+!!n - this.emoteAmount) * Math.min(1, $.delta * 10));
			let r = this.emoteAmount;
			if (r < 0.02) {
				this.emoteAmount = n ? r : 0;
				return;
			}
			let { leftShoulder: i, rightShoulder: a, leftHip: o, rightHip: s } = this,
				c = zn.lerp,
				l = (t - e.emoteStartMs) / 1e3;
			switch (this.blendingEmote) {
				case bP.WAVE:
					(a.rotation.x = c(a.rotation.x, 0, r)),
						(a.rotation.z = c(
							a.rotation.z,
							Math.PI * 0.9 + Math.sin(l * 9) * 0.35,
							r,
						)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							0.25,
							r,
						));
					break;
				case bP.T_POSE:
					(i.rotation.x = c(i.rotation.x, 0, r)),
						(a.rotation.x = c(a.rotation.x, 0, r)),
						(i.rotation.z = c(i.rotation.z, -Math.PI / 2, r)),
						(a.rotation.z = c(a.rotation.z, Math.PI / 2, r)),
						(this.leftElbowJoint.rotation.x = c(
							this.leftElbowJoint.rotation.x,
							0,
							r,
						)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							0,
							r,
						)),
						(o.rotation.x = c(o.rotation.x, 0, r)),
						(s.rotation.x = c(s.rotation.x, 0, r)),
						(this.leftKneeJoint.rotation.x = c(
							this.leftKneeJoint.rotation.x,
							0,
							r,
						)),
						(this.rightKneeJoint.rotation.x = c(
							this.rightKneeJoint.rotation.x,
							0,
							r,
						));
					break;
				case bP.DANCE: {
					let e = Math.sin(l * Math.PI * 4);
					(i.rotation.x = c(i.rotation.x, 0, r)),
						(a.rotation.x = c(a.rotation.x, 0, r)),
						(a.rotation.z = c(
							a.rotation.z,
							Math.PI / 2 + (Math.PI / 3) * e,
							r,
						)),
						(i.rotation.z = c(
							i.rotation.z,
							-(Math.PI / 2 - (Math.PI / 3) * e),
							r,
						)),
						(this.torso.rotation.z = c(this.torso.rotation.z, e * 0.08, r)),
						(o.rotation.x = c(o.rotation.x, e * 0.2, r)),
						(s.rotation.x = c(s.rotation.x, -e * 0.2, r)),
						(this.skeleton.position.y -= r * Math.abs(e) * 0.12);
					break;
				}
				case bP.POINT:
					(a.rotation.x = c(a.rotation.x, Math.PI / 2, r)),
						(a.rotation.z = c(a.rotation.z, 0, r)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							0,
							r,
						));
					break;
				case bP.CLAP: {
					let e = (Math.sin(l * 9) + 1) / 2;
					(i.rotation.x = c(i.rotation.x, 1.1, r)),
						(a.rotation.x = c(a.rotation.x, 1.1, r)),
						(a.rotation.z = c(a.rotation.z, -0.12 - 0.28 * e, r)),
						(i.rotation.z = c(i.rotation.z, 0.12 + 0.28 * e, r)),
						(this.leftElbowJoint.rotation.x = c(
							this.leftElbowJoint.rotation.x,
							0.35,
							r,
						)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							0.35,
							r,
						));
					break;
				}
				case bP.SALUTE:
					(a.rotation.x = c(a.rotation.x, Math.PI * 0.62, r)),
						(a.rotation.z = c(a.rotation.z, 0.35, r)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							1.35,
							r,
						));
					break;
				case bP.GRIDDY: {
					let e = Math.sin(l * Math.PI * 6),
						t = Math.sin(l * Math.PI * 6 + Math.PI / 2);
					(a.rotation.x = c(a.rotation.x, 1.1 + e * 0.3, r)),
						(i.rotation.x = c(i.rotation.x, 1.1 - e * 0.3, r)),
						(a.rotation.z = c(a.rotation.z, -0.5 - t * 0.3, r)),
						(i.rotation.z = c(i.rotation.z, 0.5 + t * 0.3, r)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							1,
							r,
						)),
						(this.leftElbowJoint.rotation.x = c(
							this.leftElbowJoint.rotation.x,
							1,
							r,
						)),
						(o.rotation.x = c(o.rotation.x, e * 0.5, r)),
						(s.rotation.x = c(s.rotation.x, -e * 0.5, r)),
						(this.leftKneeJoint.rotation.x = c(
							this.leftKneeJoint.rotation.x,
							-Math.max(0, e) * 0.8,
							r,
						)),
						(this.rightKneeJoint.rotation.x = c(
							this.rightKneeJoint.rotation.x,
							-Math.max(0, -e) * 0.8,
							r,
						)),
						(this.skeleton.position.y -= r * Math.abs(e) * 0.1);
					break;
				}
				case bP.FLOSS: {
					let e = Math.sin(l * Math.PI * 5);
					(i.rotation.z = c(i.rotation.z, e * 0.6, r)),
						(a.rotation.z = c(a.rotation.z, e * 0.6, r)),
						(i.rotation.x = c(i.rotation.x, e * 0.5, r)),
						(a.rotation.x = c(a.rotation.x, -e * 0.5, r)),
						(this.torso.rotation.z = c(this.torso.rotation.z, -e * 0.12, r)),
						(this.skeleton.position.x -= r * e * 0.06);
					break;
				}
				case bP.DAB:
					(a.rotation.x = c(a.rotation.x, 0.15, r)),
						(a.rotation.z = c(a.rotation.z, 1.2, r)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							0,
							r,
						)),
						(i.rotation.x = c(i.rotation.x, 1.35, r)),
						(i.rotation.z = c(i.rotation.z, 0.5, r)),
						(this.leftElbowJoint.rotation.x = c(
							this.leftElbowJoint.rotation.x,
							1.7,
							r,
						)),
						(this.torso.rotation.z = c(this.torso.rotation.z, 0.25, r));
					break;
				case bP.TAKE_THE_L: {
					let e = Math.sin(l * Math.PI * 3);
					(a.rotation.x = c(a.rotation.x, 2.1, r)),
						(a.rotation.z = c(a.rotation.z, 0.1, r)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							0.2,
							r,
						)),
						(i.rotation.x = c(i.rotation.x, 0.3, r)),
						(i.rotation.z = c(i.rotation.z, 0.6, r)),
						(this.leftElbowJoint.rotation.x = c(
							this.leftElbowJoint.rotation.x,
							1.2,
							r,
						)),
						(o.rotation.x = c(o.rotation.x, e * 0.6, r)),
						(s.rotation.x = c(s.rotation.x, -e * 0.6, r)),
						(this.torso.rotation.z = c(this.torso.rotation.z, e * 0.1, r));
					break;
				}
				case bP.SIX_SEVEN: {
					let e = Math.sin(l * Math.PI * 3);
					(i.rotation.x = c(i.rotation.x, 1.2 + e * 0.35, r)),
						(a.rotation.x = c(a.rotation.x, 1.2 - e * 0.35, r)),
						(i.rotation.z = c(i.rotation.z, 0.35, r)),
						(a.rotation.z = c(a.rotation.z, -0.35, r)),
						(this.leftElbowJoint.rotation.x = c(
							this.leftElbowJoint.rotation.x,
							0.8,
							r,
						)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							0.8,
							r,
						));
					break;
				}
				case bP.SIT:
					(this.skeleton.position.y -= r * 0.55),
						(o.rotation.x = c(o.rotation.x, 1.5, r)),
						(s.rotation.x = c(s.rotation.x, 1.5, r)),
						(this.leftKneeJoint.rotation.x = c(
							this.leftKneeJoint.rotation.x,
							-1.5,
							r,
						)),
						(this.rightKneeJoint.rotation.x = c(
							this.rightKneeJoint.rotation.x,
							-1.5,
							r,
						)),
						(i.rotation.x = c(i.rotation.x, 0.5, r)),
						(a.rotation.x = c(a.rotation.x, 0.5, r)),
						(this.leftElbowJoint.rotation.x = c(
							this.leftElbowJoint.rotation.x,
							0.4,
							r,
						)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							0.4,
							r,
						));
					break;
				case bP.BACKFLIP: {
					let e = Math.min(1, l / 1.6),
						t = Math.sin(e * Math.PI);
					(i.rotation.x = c(i.rotation.x, 2.4, r)),
						(a.rotation.x = c(a.rotation.x, 2.4, r)),
						(o.rotation.x = c(o.rotation.x, 1.2 * t, r)),
						(s.rotation.x = c(s.rotation.x, 1.2 * t, r)),
						(this.leftKneeJoint.rotation.x = c(
							this.leftKneeJoint.rotation.x,
							-2 * t,
							r,
						)),
						(this.rightKneeJoint.rotation.x = c(
							this.rightKneeJoint.rotation.x,
							-2 * t,
							r,
						)),
						this.body.getWorldQuaternion(ML),
						NL.set(1, 0, 0).applyQuaternion(ML),
						this.skeleton.rotateOnWorldAxis(NL, e * Math.PI * 2 * r),
						(this.skeleton.position.y += Math.sin(e * Math.PI) * 1.1 * r);
					break;
				}
				case bP.MOON_WALK: {
					let e = Math.sin(l * Math.PI * 3);
					(o.rotation.x = c(o.rotation.x, -e * 0.55, r)),
						(s.rotation.x = c(s.rotation.x, e * 0.55, r)),
						(this.leftKneeJoint.rotation.x = c(
							this.leftKneeJoint.rotation.x,
							-Math.max(0, e) * 0.35,
							r,
						)),
						(this.rightKneeJoint.rotation.x = c(
							this.rightKneeJoint.rotation.x,
							-Math.max(0, -e) * 0.35,
							r,
						)),
						(i.rotation.x = c(i.rotation.x, -e * 0.25, r)),
						(a.rotation.x = c(a.rotation.x, e * 0.25, r)),
						(i.rotation.z = c(i.rotation.z, 0.35, r)),
						(a.rotation.z = c(a.rotation.z, -0.35, r)),
						(this.leftElbowJoint.rotation.x = c(
							this.leftElbowJoint.rotation.x,
							0.9,
							r,
						)),
						(this.rightElbowJoint.rotation.x = c(
							this.rightElbowJoint.rotation.x,
							0.9,
							r,
						)),
						(this.torso.rotation.x = c(this.torso.rotation.x, -0.15, r)),
						(this.skeleton.position.z += r * e * 0.04);
					break;
				}
			}
		}
		renderPositionAndRotation() {
			this.entity.id === Z.id
				? (this.position.copy(OP.position),
					(this.neck.rotation.y = OP.yaw),
					(this.headPivot.rotation.x = OP.pitch))
				: (this.position.distanceTo(this.entity.pos) > 16
						? this.position.copy(this.entity.pos)
						: this.position.lerp(this.entity.pos, gn),
					this.rotYaw.slerp(SI.setFromAxisAngle(bI, this.entity.yaw), 0.1),
					this.rotPitch.slerp(SI.setFromAxisAngle(xI, this.entity.pitch), 0.1),
					this.neck.quaternion.copy(this.rotYaw),
					this.headPivot.quaternion.copy(this.rotPitch));
		}
		iaWKMuPZdJ(e = new E()) {
			return this.body.getWorldDirection(e), e;
		}
		applyCosmeticVisibility() {
			let e = (this.entity.id === Z.id ? Z : this.entity).TiJNSuuvswDIxfJ();
			this.elytraMesh && (this.elytraMesh.visible = e),
				this.capeMesh && (this.capeMesh.visible = !e),
				this.backpackMesh &&
					(this.backpackMesh.visible = !!this.lastBackpackItemName && !e);
		}
		ffeaybVFUludgGwPwOGK(e) {
			let t = this;
			for (let n in t.meshes)
				t.meshes[n].visible = t.skinnedBody && n !== `head` ? !1 : e;
			if ((t.skinnedBody && (t.skinnedBody.visible = e), t.skinnedArmor))
				for (let n in t.skinnedArmor) {
					let r = t.skinnedArmor[n];
					r.visible = e && !!r.userData._equipped;
				}
			else for (let n of Object.values(t.armorMesh)) n.visible = e;
			(t.rightHand.visible = e),
				(t.leftHand.visible = e),
				this.capeMesh && (this.capeMesh.visible = e),
				this.elytraMesh && (this.elytraMesh.visible = e),
				this.backpackMesh &&
					(this.backpackMesh.visible = e && !!this.lastBackpackItemName),
				this.hatMesh && (this.hatMesh.visible = e),
				this.glassesMesh && (this.glassesMesh.visible = e),
				this.scarfMesh && (this.scarfMesh.visible = e),
				this.lodFar && this.kNKdmZAF(!0),
				this.syncHeadDraw();
		}
		VKpfgNVevRzrPI(e) {
			let t = this;
			this.entity.setGamemode(e),
				this.entity.mode.isSpectator()
					? (this.ffeaybVFUludgGwPwOGK(!1),
						t.meshes.head && (t.meshes.head.visible = !0),
						this.uGwglGSzwdcwwpb(null, 0.5))
					: (this.ffeaybVFUludgGwPwOGK(!0), this.uGwglGSzwdcwwpb(null, 1));
			let n = t.meshes.head;
			if (n) {
				let e = n.material,
					t = this.entity.mode.isSpectator();
				e.transparent !== t && ((e.transparent = t), (e.needsUpdate = !0));
			}
			this.updateArmor();
		}
		UzuUYayCtkhBK() {
			let e = this.entity.getCustomNameTag(),
				{ username: t, rank: n, discordBoosting: r } = this.entity.profile,
				i = this.entity.profile.cosmetics.color,
				a = this.entity.mode,
				o = this.nameTagInputs;
			if (
				o != null &&
				o.customNameTag === e &&
				o.username === t &&
				o.rank === n &&
				o.mode === a &&
				o.cosmeticColor === i &&
				o.discordBoosting === r
			)
				return;
			let s = {
				customNameTag: e,
				username: t,
				rank: n,
				mode: a,
				cosmeticColor: i,
				discordBoosting: r,
			};
			this.nameTagInputs = s;
			let c = qNe(s);
			(this.nameTagText = c.text),
				(this.nameTagColor = c.color),
				(this.nameTagOpacity = c.opacity);
		}
		nameTagInputs = null;
		WkxegrMHSlQjtL() {
			return 0.7 + le;
		}
		rHpTDXFSfrNnZe() {
			return (
				!this.entity.sneak &&
				!T.streamerMode.value &&
				$.serverInfo.serverCategory !== `murder`
			);
		}
		async updateArmor() {
			await this.model.skinLoaded, this.getModel().setArmor(this);
		}
		applyDeathArmor() {
			let e = this.deathArmorSnapshot;
			e && this.getModel().setArmor(this, e, !0);
		}
	},
	$Ne = 2304,
	FL = 16777215,
	ePe = 4,
	IL = new I(0, 0, 0),
	LL = new yn(),
	RL = new Vn(),
	zL = new Vn(),
	BL = new or(),
	VL = new E(),
	tPe = Ry.fytfboWvWWwCzGMPUhH();
new E();
var nPe = {
		[B.ITEM]: aMe,
		[B.TNT]: EMe,
		[B.ITEM_FRAME]: sMe,
		[B.FALLING_BLOCK]: Xje,
		[B.PIG]: pMe,
		[B.COW]: Kje,
		[B.CHICKEN]: Wje,
		[B.SHEEP]: mMe,
		[B.WOLF]: XMe,
		[B.CAT]: Hje,
		[B.ZOMBIE]: $Me,
		[B.SKELETON]: gMe,
		[B.CREEPER]: Jje,
		[B.SLIME]: vMe,
		[B.SPIDER]: SMe,
		[B.BOAT]: zje,
		[B.MINECART]: dMe,
		[B.ZOMBIE_COWMAN]: nNe,
		[B.SNOWMAN]: bMe,
		[B.GHOST]: nMe,
		[B.ARMOR_STAND]: Pje,
		[B.VILLAGER]: LMe,
		[B.IRON_GOLEM]: kMe,
		[B.SKYSTRIDER]: RI,
		[B.PUFFSHEEP]: RI,
		[B.WINGED_PIG]: RI,
		[B.HORSE]: RI,
		[B.FLUFFHOP]: RI,
		[B.GALE]: RI,
		[B.GLOOP]: RI,
		[B.THORNBLOOM]: RI,
		[B.STONE_SENTINEL]: RI,
		[B.STORM_MATRON]: RI,
		[B.SUNWARDEN]: RI,
		[B.SKY_LEVIATHAN]: RI,
	},
	rPe = {
		[B.ENDER_PEARL]: `ender_pearl`,
		[B.SNOWBALL]: `snowball`,
		[B.EGG]: `egg`,
		[B.EXP_BOTTLE]: `experience_bottle`,
		[B.FIREBALL]: `fire_charge`,
	},
	HL = new (class {
		_debug = !1;
		_showHitboxes = !1;
		hidePlayers = !1;
		set debug(e) {
			(this._debug = e), this.gDIMpRitkGuYzkBaqXnOI();
		}
		get debug() {
			return this._debug;
		}
		set showHitboxes(e) {
			(this._showHitboxes = e), this.gDIMpRitkGuYzkBaqXnOI();
		}
		get showHitboxes() {
			return this._showHitboxes;
		}
		get lFoyVqyuWwRBcZs() {
			return this._debug || this._showHitboxes;
		}
		gDIMpRitkGuYzkBaqXnOI() {
			let e = this.lFoyVqyuWwRBcZs;
			$.world.entities.forEach((t) => {
				t.mesh && (t.mesh.debug = e);
			});
		}
		UoXViKbODSgOVP() {
			if (
				(this.EgPNfLbjmPJTJXYsPhFt(),
				fP.EEJpshetzD(),
				NP.render($.gameScene.camera),
				ZP.render($.world),
				jP.active)
			) {
				$.world.entities.forEach((e) => e.mesh?.HQOBCBISBIYrHSH());
				return;
			}
			let e = $.gameScene.camera;
			e.getWorldQuaternion(wje),
				zL.copy(e.matrixWorld).invert(),
				RL.multiplyMatrices(e.projectionMatrix, zL),
				LL.setFromProjectionMatrix(RL),
				QP.EEJpshetzD(),
				$.world.entities.forEach((e) => {
					let t = e.mesh;
					if (!t) return;
					if (e.id === Z.id) {
						if ((t.render(), Z.perspective !== RZ.Perspective.FIRST_PERSON)) {
							oN(t);
							let e = this.oJjflw(Z);
							t.visible && e && fP.add(t, e.getColor() ?? FL, e.getAmplifier());
						}
						return;
					}
					if (t.visible) {
						let n = e.height || 1;
						if (
							(BL.center.set(e.pos.x, e.pos.y + n * 0.5, e.pos.z),
							(BL.radius = n + 1),
							!LL.intersectsSphere(BL))
						) {
							t.HQOBCBISBIYrHSH();
							return;
						}
					}
					t.render(), oN(t);
					let n = this.oJjflw(e);
					t.visible && n && fP.add(t, n.getColor() ?? FL, n.getAmplifier());
				}),
				QP.IqymSIdH();
			let t = $.gameScene.debugHitboxRenderer;
			t.EEJpshetzD(),
				this.lFoyVqyuWwRBcZs &&
					$.world.entities.forEach((e) => {
						let n = e.mesh;
						e.dead ||
							!n ||
							!n.visible ||
							!n.debugVisible ||
							(e.id === Z.id &&
								Z.perspective === RZ.Perspective.FIRST_PERSON) ||
							(e.id !== Z.id && e.ZTarEgfapYNytGCFAmP(Z)) ||
							t.submit(n.position, n.zsguBHTeSz, n.klEmzHjJgsu);
					}),
				t.IqymSIdH();
		}
		oJjflw(e) {
			return !(e instanceof vp) || !e.isPotionActive(gp.glowing)
				? null
				: e.getActivePotionEffect(gp.glowing);
		}
		EgPNfLbjmPJTJXYsPhFt() {
			$.gameScene.camera.getWorldPosition(VL),
				Y.beginHeldLights(VL.x, VL.y, VL.z),
				T.dynamicLighting.value &&
					T.lighting.value !== `Classic` &&
					(this.ZMzKNPUVsCFgqv(Z),
					$.world.entities.forEach((e) => {
						e.id !== Z.id && this.ZMzKNPUVsCFgqv(e);
					})),
				Y.commitHeldLights();
		}
		ZMzKNPUVsCFgqv(e) {
			if (!(e instanceof vp)) return;
			let t = JN(e.getHeldItem()?.item);
			e instanceof pg && (t = Math.max(t, JN(e.getOffhandItem()?.item))),
				!(t <= 0) &&
					Y.addHeldLight(e.pos.x, e.pos.y + e.getEyeHeight(), e.pos.z, t / 15);
		}
		fixedUpdate() {
			$.world.entities.forEach((e) => {
				e.ticksExisted++,
					!(e instanceof pg) &&
						e.mesh &&
						(e.mesh.visible = this.fPWhRDrJjihQUYdseQ(e));
			});
			let e = T.fastRender.value;
			for (let t of $.world.playersIterator()) {
				if (t.id == Z.id) continue;
				let n = this.fPWhRDrJjihQUYdseQ(t, !0),
					r = n && t.ZTarEgfapYNytGCFAmP(Z);
				(t.mesh.visible = n), t.mesh.kixVDJCnaOSmHjNQmg(r);
				let i = !r && !e && !t.mesh.EPpLdKvBklS();
				t.mesh.hatMesh && (t.mesh.hatMesh.visible = i),
					t.mesh.glassesMesh && (t.mesh.glassesMesh.visible = i),
					t.mesh.capeMesh && (t.mesh.capeMesh.visible = i && !t.isSpectator()),
					t.mesh.scarfMesh &&
						(t.mesh.scarfMesh.visible = i && !t.isSpectator());
			}
		}
		fPWhRDrJjihQUYdseQ(e, t = !1) {
			if (Z.id == e.id) return !0;
			if (
				Z.spectatingEntityId === e.id ||
				this.hidePlayers ||
				(IL.set(e.pos.x, e.pos.y, e.pos.z), !e.world.isBlockLoaded(IL)) ||
				(!t && e.ZTarEgfapYNytGCFAmP(Z)) ||
				(e instanceof pg && e.isSpectator() && !Z.isSpectator())
			)
				return !1;
			if (Z.isPotionActive(gp.blindness))
				return Z.pos.distanceToSquared(e.pos) < ePe;
			if (T.fastRender.value) return Z.pos.distanceToSquared(e.pos) < $Ne;
			{
				let t = ((T.renderDistance.value + 1) * 16) ** 2;
				return Z.pos.distanceToSquared(e.pos) < t;
			}
		}
		collectEntity(e, t) {
			let n = $.world.entities.get(e),
				r = n?.mesh;
			if (!n || r == null) return;
			let i = t === Z.id ? null : $.world.entities.get(t);
			if (i === void 0) return;
			let a = this.HfSWBryxXX(n);
			(n.mesh = a), a && $.world.attachEntityMesh(n), NP.start(r, i);
		}
		startDeathRagdoll(e) {
			if (T.entities.value === `Fastest` || ZP.hasCorpse(e)) return;
			let t = e.mesh,
				n =
					e instanceof pg &&
					e.isSpectator() &&
					(e.hurtTime > 0 || e.getHealth() <= 0);
			if (!(t instanceof wI) || t.parent === null || (!t.visible && !n)) return;
			let r = this.HfSWBryxXX(e);
			(e.mesh = r), r && $.world.attachEntityMesh(e), ZP.start(t, e);
		}
		addEntity(e, t) {
			let n = $.world.entities.get(e.id);
			n && $.world.removeEntity(n);
			let r = this.eDPELzjZUVoW(e, t);
			if (!r) return;
			r.fromJSON(e), this.maybePlaySpawnSound(r);
			let i = this.HfSWBryxXX(r);
			i && (r.mesh = i), $.world.spawnEntityInWorld(r);
		}
		addLocalEntity(e) {
			let t = this.HfSWBryxXX(e);
			t && (e.mesh = t), $.world.spawnEntityInWorld(e);
		}
		eDPELzjZUVoW(e, t) {
			let n = tPe[e.type];
			if (n) return new n(t);
			switch (e.type) {
				case B.ITEM:
					if (!e.item) throw Error(`Item entity missing item`);
					return new kp(t, U.fromProto(e.item));
				case B.ARROW: {
					if (e.shooterId == null)
						throw Error(`Arrow entity missing shooterId`);
					if (!$.world.entities.has(e.shooterId)) return;
					if (!e.motion) throw Error(`Arrow entity missing motion`);
					let n = new yg(t, null, null);
					return (
						(n.shootingEntity = $.world.entities.get(e.shooterId)),
						(n.motion = new E(e.motion.x, e.motion.y, e.motion.z)),
						e.item && Sg(n, U.fromProto(e.item)),
						n
					);
				}
				case B.FISH_HOOK: {
					if (e.shooterId == null)
						throw Error(`Fish hook entity missing shooterId`);
					let n = $.world.entities.get(e.shooterId);
					if (!(n instanceof pg)) return;
					let r = new Hg(t, n);
					return (
						e.motion && (r.motion = new E(e.motion.x, e.motion.y, e.motion.z)),
						r
					);
				}
				case B.ENDER_PEARL:
					return new Rg(t, Z);
				case B.SNOWBALL:
					return new i_(t, Z);
				case B.EGG:
					return new Ig(t, Z);
				case B.EXP_BOTTLE:
					return new zg(t, Z);
				case B.POTION:
					if (!e.item) throw Error(`Potion entity missing item`);
					return new l_(t, Z, U.fromProto(e.item));
				case B.TNT:
					if (!e.pos) throw Error(`TNT entity missing pos`);
					return new vm(t, e.pos.x, e.pos.y, e.pos.z, null);
				case B.ITEM_FRAME: {
					if (!e.pos) throw Error(`ItemFrame entity missing pos`);
					let n = e.facing == null ? F.NORTH : F.fromIndex(e.facing);
					return new y_(t, new I(e.pos.x / 32, e.pos.y / 32, e.pos.z / 32), n);
				}
				case B.FALLING_BLOCK:
					if (!e.pos) throw Error(`FallingBlock entity missing pos`);
					if (!e.state) throw Error(`FallingBlock entity missing state`);
					return new rb(
						t,
						e.pos.x,
						e.pos.y,
						e.pos.z,
						G.fromBlockStateId(e.state),
					);
				case B.FIREBALL: {
					let e = new Bg(t, Z, 0, 0, 0);
					return (e.thrower = Z), e;
				}
				case B.MOD_PROJECTILE: {
					let n = new _v(t, Z, e.texture || void 0);
					return (
						e.motion && (n.motion = new E(e.motion.x, e.motion.y, e.motion.z)),
						e.shooterId != null && (n.shooterId = e.shooterId),
						n
					);
				}
				case B.MOD_MOB:
					return new uv(t, e.texture || void 0);
				default:
					throw Error(`Unknown entity type ${e.type}`);
			}
		}
		lastSpawnSoundAt = new Map();
		maybePlaySpawnSound(e) {
			if (!(e instanceof _v) || (e.shooterId != null && e.shooterId === Z.id))
				return;
			let t = pv(e.kind)?.spawnSound;
			if (!t?.name) return;
			let n = `${e.shooterId ?? `?`}:${e.kind}`,
				r = performance.now();
			if (!(r - (this.lastSpawnSoundAt.get(n) ?? 0) < 100)) {
				if (this.lastSpawnSoundAt.size > 512)
					for (let [e, t] of this.lastSpawnSoundAt)
						r - t > 1e3 && this.lastSpawnSoundAt.delete(e);
				this.lastSpawnSoundAt.set(n, r),
					kt.play(t.name, t.volume ?? 1, t.pitch ?? 1, e.pos);
			}
		}
		ssDRxNOzGjtCPZ() {
			$.world.entities.forEach((e) => {
				e.id !== Z.id && e.mesh?.recreate();
			});
		}
		HfSWBryxXX(e) {
			let t = e.identifier,
				n = nPe[t];
			if (n) return new n(e);
			let r = rPe[t];
			if (r) return new KI(e, r);
			switch (t) {
				case B.ARROW: {
					let t = e;
					return new Lje(t, t.shootingEntity, t.motion);
				}
				case B.MOD_PROJECTILE: {
					let t = e,
						n = pv(t.kind);
					if (
						t.shooterId != null &&
						t.shooterId === Z.id &&
						n?.hideFromShooter !== !1
					)
						return;
					let r = pv(t.kind);
					return new KI(t, r?.renderItem ?? t.kind, r?.renderScale ?? 0.35);
				}
				case B.MOD_MOB:
					return new PMe(e);
				case B.FISH_HOOK:
					return new eMe(e);
				case B.POTION:
					return new KI(e, e.potionDamage);
				case B.PLAYER:
					return this.thgcPOywryFZNRB(e);
				case B.FIREWORK_ROCKET:
					return;
				default:
					return;
			}
		}
		createDetachedMesh(e) {
			return this.HfSWBryxXX(e);
		}
		thgcPOywryFZNRB(e) {
			let t = new PL(e);
			return (
				(e.mesh = t),
				t.VKpfgNVevRzrPI(e.mode),
				t.updateArmor(),
				t.renderBackpack(e.inventory.getExtraSlot(`curios:backpack`)),
				t.UzuUYayCtkhBK(),
				t
			);
		}
		spawnPlayer(e) {
			let t = new nI(e.socketId, e.name, $.world);
			(t.id = e.id),
				t.setPositionAndRotation(e.pos.x, e.pos.y, e.pos.z, e.yaw, e.pitch),
				t.serverPos.copy(t.pos).multiplyScalar(32),
				(t.mode = Wh.fromId(e.gamemode)),
				(t.profile.cosmetics = e.cosmetics || {}),
				(t.profile.effects = {
					trail: e.cosmetics?.trail,
					aura: e.cosmetics?.aura,
				}),
				(t.profile.rank = e.rank ?? ``),
				(t.profile.discordBoosting = e.discordBoosting ?? !1),
				(t.mesh = this.thgcPOywryFZNRB(t)),
				(t.effects = new HN($.world, t)),
				(t.mesh.visible = this.fPWhRDrJjihQUYdseQ(t)),
				$.world.addPlayer(t);
		}
	})(),
	UL = 0.4375,
	iPe = (-30 * Math.PI) / 180,
	aPe = 10,
	oPe = class extends J {
		spinPivot = new An();
		anchor = new An();
		displayName = null;
		display = null;
		constructor() {
			super(),
				this.spinPivot.position.set(0, 0.4, 0),
				(this.spinPivot.rotation.order = `YXZ`),
				this.anchor.position.set(0, -0.2, 0),
				this.spinPivot.add(this.anchor),
				this.add(this.spinPivot);
		}
		rebuildDisplay(e, t) {
			(this.displayName = e),
				this.display != null &&
					(this.anchor.remove(this.display), (this.display = null));
			let n = Ry.createEntityByName(e, t);
			if (n == null) return;
			let r = HL.createDetachedMesh(n);
			if (r == null) return;
			(n.mesh = r), n.pos.set(0, 0, 0), r.render(), r.position.set(0, 0, 0);
			let i = Math.max(n.width, n.height);
			this.anchor.scale.setScalar(i > 1 ? UL / i : UL),
				this.anchor.add(r),
				(this.display = r);
		}
		render(e, t, n) {
			let r = n.getTileEntity(e);
			if (!(r instanceof By)) return;
			let i = r.getSpawnerBaseLogic(),
				a = i.getEntityNameToSpawn();
			if (
				(a !== this.displayName && this.rebuildDisplay(a, n),
				this.display == null)
			)
				return;
			aN(this, n, e.x, e.y, e.z);
			let o = i.prevMobRotation + (i.mobRotation - i.prevMobRotation) * t;
			this.spinPivot.rotation.set(iPe, (o * aPe * Math.PI) / 180, 0);
		}
	},
	WL = class e extends J {
		pistonHead;
		pistonBase;
		static material;
		static getMaterial() {
			if (!e.material) {
				let t = Y.materialTransparent.clone();
				(t.polygonOffset = !0),
					(t.polygonOffsetFactor = -1),
					(t.polygonOffsetUnits = -1),
					(e.material = t);
			}
			return e.material;
		}
		constructor(t, n) {
			super();
			let r = this.getGeometry(t);
			(this.pistonHead = new Dn(r, e.getMaterial())),
				(this.pistonBase = n.shouldPistonHeadBeRendered()
					? new Dn(r, e.getMaterial())
					: null),
				this.add(this.pistonHead),
				this.pistonBase && this.add(this.pistonBase);
		}
		getGeometry(e) {
			let t = e.getBlock().getModelCached(e),
				n = J.getGeometryData(t, e.getBlock());
			return J.setGeometry(n);
		}
		render(e, t, n) {
			let r = n.getTileEntity(e);
			if (!(r instanceof xb)) return;
			aN(this, n, e.x, e.y, e.z);
			let i = r.getPistonState(),
				a = i.getBlock();
			if (!a.isAir() && r.getProgress(t) < 1)
				if (
					((this.pistonHead.position.x = r.getOffsetX(t)),
					(this.pistonHead.position.y = r.getOffsetY(t)),
					(this.pistonHead.position.z = r.getOffsetZ(t)),
					this.pistonBase && (this.pistonBase.visible = !1),
					a.equals(G.piston_head) && r.getProgress(t) < 0.5)
				)
					(i = i.withState(`short`, !0)),
						(this.pistonHead.geometry = this.getGeometry(i));
				else if (r.shouldPistonHeadBeRendered() && !r.isExtending()) {
					let e = a.equals(G.sticky_piston) ? Cb.STICKY : Cb.DEFAULT,
						n = G.piston_head.defaultState
							.withState(`type`, e)
							.withState(`facing`, i.getProp(`facing`));
					(n = n.withState(`short`, r.getProgress(t) >= 0.5)),
						(this.pistonHead.geometry = this.getGeometry(n)),
						(this.pistonBase.visible = !0),
						this.pistonBase.position.set(0, 0, 0),
						(i = i.withState(`extended`, !0)),
						(this.pistonBase.geometry = this.getGeometry(i));
				} else this.pistonHead.geometry = this.getGeometry(i);
		}
	},
	GL = 8,
	sPe = class extends J {
		skin;
		constructor(e, t) {
			super(),
				(this.skin = t.skinOwner || `bob`),
				(this.skinName = this.skin),
				this.build(e);
		}
		needsRendering() {
			return !0;
		}
		async build(e) {
			let t = Y.skinManager;
			if (!t.hasSkin(this.skin))
				try {
					await t.downloadSkin(this.skin);
				} catch {}
			let n = t.getSkin(this.skin),
				r = n.atlasMat;
			if (!r?.map?.image) return;
			(this.parts.head = J.addBox(0, 0, GL, GL, GL)),
				(this.parts.head2 = J.addBox(32, 0, GL, GL, GL));
			let i = n.ratio || 1,
				a = [],
				o = [],
				s = [],
				c = [];
			this.generateGeometry(`head`, r, a, o, s, c, i);
			let l = 8.5 / 16;
			this.generateGeometry(`head2`, r, a, o, s, c, i, !1, l, l, l);
			let u = J.setGeometry({ positions: a, normals: o, uvs: s, indices: c });
			this.applyTransform(u, e);
			let d = new Dn(u, r);
			(this.root = d), this.add(d);
		}
		applyTransform(e, t) {
			let n = t.getProp(`facing`);
			if (n == null) {
				let n = t.getProp(`rotation`);
				e.rotateY(-(n / 16) * 2 * Math.PI + Math.PI), e.translate(0, -0.25, 0);
			} else {
				e.rotateY(n.toAngleRadians());
				let t = n.getOpposite().directionVec;
				e.translate(t.x * 0.25, 0, t.z * 0.25);
			}
		}
		render(e, t, n) {
			aN(this, n, e.x, e.y, e.z);
		}
	},
	cPe = 0.5,
	lPe = (3 * Math.PI) / 2,
	uPe = class extends J {
		lidPivot = new vn();
		axis;
		lift;
		lastProgress = -1;
		constructor(e) {
			super();
			let t = e.getBlock(),
				n = e.getProp(`facing`) ?? F.UP,
				r = t.getLidModel(n),
				i = J.setGeometry(J.getGeometryData(r, t));
			i.translate(-0.5, -0.5, -0.5);
			let a = new Dn(i, Y.materialTransparent);
			this.lidPivot.add(a),
				this.add(this.lidPivot),
				(this.axis = new E(
					n.getFrontOffsetX(),
					n.getFrontOffsetY(),
					n.getFrontOffsetZ(),
				)),
				(this.lift = this.axis.clone());
		}
		renderDistanceSq() {
			return 1 / 0;
		}
		render(e, t, n) {
			aN(this, n, e.x, e.y, e.z);
			let r = n.getTileEntity(e),
				i = r instanceof Db ? r.getProgress(Math.min(1, Math.max(0, t))) : 0;
			i !== this.lastProgress &&
				((this.lastProgress = i),
				this.lidPivot.position.copy(this.lift).multiplyScalar(cPe * i),
				this.lidPivot.quaternion.setFromAxisAngle(this.axis, lPe * i),
				this.lidPivot.updateMatrix());
		}
	},
	dPe = document.getElementById(`canvas-hud`).getContext(`2d`);
function KL(e, t, n, r, i, a, o, s, c = 1, l = !1, u = 1, d = `#000000`) {
	let f = e || dPe,
		p = {};
	if (
		(i instanceof Object && (p = i),
		f.beginPath(),
		(f.font = p.font || i || `20px Arial`),
		(f.textAlign = p.align || o || `default`),
		(f.globalAlpha = c),
		(f.textBaseline = p.baseline || s || `default`),
		l)
	) {
		(f.fillStyle = d), (f.lineWidth = 2);
		let e = u;
		f.fillText(t, n + e, r + e);
	}
	(f.fillStyle = p.color || a || `red`),
		f.fillText(t, n, r),
		(f.globalAlpha = 1),
		f.closePath();
}
(Array.prototype.average = function () {
	return this.length === 0 ? 0 : this.reduce((e, t) => (t += e)) / this.length;
}),
	(Array.prototype.clone = function () {
		return JSON.parse(JSON.stringify(this));
	});
var fPe = (e, t, n, r, i) => ((e - t) * (i - r)) / (n - t) + r;
function pPe(e) {
	let t = [],
		n = [e],
		r = 0;
	for (; n.length; ) {
		let e = n.pop();
		if (typeof e == `boolean`) r += 4;
		else if (typeof e == `string`) r += e.length * 2;
		else if (typeof e == `number`) r += 8;
		else if (typeof e == `object` && t.indexOf(e) === -1) {
			t.push(e);
			for (let t in e) n.push(e[t]);
		}
	}
	return r;
}
(globalThis.roughSizeOfObject = pPe),
	(String.prototype.removeExtraSpaces = function () {
		return this.replace(/\s\s+/g, ` `);
	});
function mPe(e, t) {
	return ((e % t) + t) % t;
}
function hPe() {
	let e = navigator.userAgent,
		t = navigator.appName,
		n = `` + parseFloat(navigator.appVersion),
		r = parseInt(navigator.appVersion, 10),
		i,
		a,
		o;
	(a = e.indexOf(`Opera`)) == -1
		? (a = e.indexOf(`MSIE`)) == -1
			? (a = e.indexOf(`Chrome`)) == -1
				? (a = e.indexOf(`Safari`)) == -1
					? (a = e.indexOf(`Firefox`)) == -1
						? (i = e.lastIndexOf(` `) + 1) < (a = e.lastIndexOf(`/`)) &&
							((t = e.substring(i, a)),
							(n = e.substring(a + 1)),
							t.toLowerCase() == t.toUpperCase() && (t = navigator.appName))
						: ((t = `Firefox`), (n = e.substring(a + 8)))
					: ((t = `Safari`),
						(n = e.substring(a + 7)),
						(a = e.indexOf(`Version`)) != -1 && (n = e.substring(a + 8)))
				: ((t = `Chrome`), (n = e.substring(a + 7)))
			: ((t = `Microsoft Internet Explorer`), (n = e.substring(a + 5)))
		: ((t = `Opera`),
			(n = e.substring(a + 6)),
			(a = e.indexOf(`Version`)) != -1 && (n = e.substring(a + 8))),
		(o = n.indexOf(`;`)) != -1 && (n = n.substring(0, o)),
		(o = n.indexOf(` `)) != -1 && (n = n.substring(0, o)),
		(r = parseInt(`` + n, 10)),
		isNaN(r) &&
			((n = `` + parseFloat(navigator.appVersion)),
			(r = parseInt(navigator.appVersion, 10)));
	let s = navigator.appName;
	return { browserName: t, fullVersion: n, majorVersion: r, appName: s };
}
function gPe() {
	let e,
		t,
		n = ``;
	screen.width &&
		((e = screen.width ? screen.width : ``),
		(t = screen.height ? screen.height : ``),
		(n += `` + e + ` x ` + t));
	let r = navigator.appVersion,
		i = navigator.userAgent,
		a = navigator.appName,
		o = `` + parseFloat(navigator.appVersion),
		s = parseInt(navigator.appVersion, 10),
		c,
		l,
		u;
	(l = i.indexOf(`Opera`)) != -1 &&
		((a = `Opera`),
		(o = i.substring(l + 6)),
		(l = i.indexOf(`Version`)) != -1 && (o = i.substring(l + 8))),
		(l = i.indexOf(`OPR`)) == -1
			? (l = i.indexOf(`Edge`)) == -1
				? (l = i.indexOf(`Edg`)) == -1
					? (l = i.indexOf(`MSIE`)) == -1
						? (l = i.indexOf(`Chrome`)) == -1
							? (l = i.indexOf(`Safari`)) == -1
								? (l = i.indexOf(`Firefox`)) == -1
									? i.indexOf(`Trident/`) == -1
										? (c = i.lastIndexOf(` `) + 1) < (l = i.lastIndexOf(`/`)) &&
											((a = i.substring(c, l)),
											(o = i.substring(l + 1)),
											a.toLowerCase() == a.toUpperCase() &&
												(a = navigator.appName))
										: ((a = `Microsoft Internet Explorer`),
											(o = i.substring(i.indexOf(`rv:`) + 3)))
									: ((a = `Firefox`), (o = i.substring(l + 8)))
								: ((a = `Safari`),
									(o = i.substring(l + 7)),
									(l = i.indexOf(`Version`)) != -1 && (o = i.substring(l + 8)))
							: ((a = `Chrome`), (o = i.substring(l + 7)))
						: ((a = `Microsoft Internet Explorer`), (o = i.substring(l + 5)))
					: ((a = `Microsoft Edge`), (o = i.substring(l + 4)))
				: ((a = `Microsoft Legacy Edge`), (o = i.substring(l + 5)))
			: ((a = `Opera`), (o = i.substring(l + 4))),
		(u = o.indexOf(`;`)) != -1 && (o = o.substring(0, u)),
		(u = o.indexOf(` `)) != -1 && (o = o.substring(0, u)),
		(u = o.indexOf(`)`)) != -1 && (o = o.substring(0, u)),
		(s = parseInt(`` + o, 10)),
		isNaN(s) &&
			((o = `` + parseFloat(navigator.appVersion)),
			(s = parseInt(navigator.appVersion, 10)));
	let d = /Mobile|mini|Fennec|Android|iP(ad|od|hone)/.test(r),
		f = !!navigator.cookieEnabled;
	navigator.cookieEnabled === void 0 &&
		!f &&
		((document.cookie = `testcookie`),
		(f = document.cookie.indexOf(`testcookie`) != -1));
	let p = `-`,
		m = [
			{ s: `Windows 10`, r: /(Windows 10.0|Windows NT 10.0)/ },
			{ s: `Windows 8.1`, r: /(Windows 8.1|Windows NT 6.3)/ },
			{ s: `Windows 8`, r: /(Windows 8|Windows NT 6.2)/ },
			{ s: `Windows 7`, r: /(Windows 7|Windows NT 6.1)/ },
			{ s: `Windows Vista`, r: /Windows NT 6.0/ },
			{ s: `Windows Server 2003`, r: /Windows NT 5.2/ },
			{ s: `Windows XP`, r: /(Windows NT 5.1|Windows XP)/ },
			{ s: `Windows 2000`, r: /(Windows NT 5.0|Windows 2000)/ },
			{ s: `Windows ME`, r: /(Win 9x 4.90|Windows ME)/ },
			{ s: `Windows 98`, r: /(Windows 98|Win98)/ },
			{ s: `Windows 95`, r: /(Windows 95|Win95|Windows_95)/ },
			{ s: `Windows NT 4.0`, r: /(Windows NT 4.0|WinNT4.0|WinNT|Windows NT)/ },
			{ s: `Windows CE`, r: /Windows CE/ },
			{ s: `Windows 3.11`, r: /Win16/ },
			{ s: `Android`, r: /Android/ },
			{ s: `Open BSD`, r: /OpenBSD/ },
			{ s: `Sun OS`, r: /SunOS/ },
			{ s: `Chrome OS`, r: /CrOS/ },
			{ s: `Linux`, r: /(Linux|X11(?!.*CrOS))/ },
			{ s: `iOS`, r: /(iPhone|iPad|iPod)/ },
			{ s: `Mac OS X`, r: /Mac OS X/ },
			{ s: `Mac OS`, r: /(Mac OS|MacPPC|MacIntel|Mac_PowerPC|Macintosh)/ },
			{ s: `QNX`, r: /QNX/ },
			{ s: `UNIX`, r: /UNIX/ },
			{ s: `BeOS`, r: /BeOS/ },
			{ s: `OS/2`, r: /OS\/2/ },
			{
				s: `Search Bot`,
				r: /(nuhk|Googlebot|Yammybot|Openbot|Slurp|MSNBot|Ask Jeeves\/Teoma|ia_archiver)/,
			},
		];
	for (let e in m) {
		let t = m[e];
		if (t.r.test(i)) {
			p = t.s;
			break;
		}
	}
	let h = `-`;
	switch (
		(/Windows/.test(p) && ((h = /Windows (.*)/.exec(p)[1]), (p = `Windows`)), p)
	) {
		case `Mac OS`:
		case `Mac OS X`:
		case `Android`:
			h =
				/(?:Android|Mac OS|Mac OS X|MacPPC|MacIntel|Mac_PowerPC|Macintosh) ([._\d]+)/.exec(
					i,
				)[1];
			break;
		case `iOS`:
			(h = /OS (\d+)_(\d+)_?(\d+)?/.exec(r)),
				(h = h[1] + `.` + h[2] + `.` + (h[3] | 0));
			break;
	}
	return {
		screen: n,
		browser: a,
		browserVersion: o,
		browserMajorVersion: s,
		mobile: d,
		os: p,
		osVersion: h,
		cookies: f,
	};
}
function _Pe(e) {
	console.error(e);
}
function vPe() {
	return `10000000-1000-4000-8000-100000000000`.replace(/[018]/g, (e) =>
		(
			e ^
			(crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (e / 4)))
		).toString(16),
	);
}
var qL = class extends J {
		canvas = document.createElement(`canvas`);
		textMesh;
		lines = [];
		constructor(e, t) {
			super(), this.addSign(e), this.updateText(t.signText, e);
		}
		needsRendering() {
			return !0;
		}
		addSign(e) {
			let t = `signs/` + e.block.type;
			this.parts.signBoard = J.addBoxSpritesheet(0, 0, 24, 12, 2, t);
			let n = this.initGeometry(`signBoard`),
				r = [n];
			if (e.getProp(`facing`) == null) {
				n.translate(0, 13 / 16, 0),
					(this.parts.signPost = J.addBoxSpritesheet(0, 14, 2, 14, 2, t));
				let i = this.initGeometry(`signPost`);
				r.push(i);
				let a = this.initMeshWithGeometries(r);
				a.geometry.scale(2 / 3, 2 / 3, 2 / 3);
				let o = e.getProp(`rotation`);
				a.geometry.rotateY(-(o / 16) * 2 * Math.PI + Math.PI),
					a.geometry.translate(0, -4 / 16, 0),
					(this.root = a),
					this.rotateY(-(o / 16) * 2 * Math.PI + Math.PI);
			} else {
				let t = this.initMeshWithGeometries(r);
				t.geometry.scale(2 / 3, 2 / 3, 2 / 3),
					t.geometry.translate(0, 0.5 / 16, 7 / 16);
				let n = e.getProp(`facing`);
				t.geometry.rotateY(n.toAngleRadians()),
					(this.root = t),
					this.rotateY(n.toAngleRadians());
			}
		}
		initTextMesh(e) {
			let t = new Un(this.canvas);
			(t.minFilter = Fn), (t.magFilter = Fn);
			let n = new On({ map: t, side: 0, transparent: !0, alphaTest: 0.5 }),
				r = new sr(1, 0.5);
			(this.textMesh = new Dn(r, n)),
				(this.textMesh.matrixAutoUpdate = !1),
				(this.textMesh.matrixWorldAutoUpdate = !0),
				this.add(this.textMesh),
				this.textMesh.rotateY(Math.PI),
				e == `wall`
					? (this.textMesh.position.z = 0.375)
					: ((this.textMesh.position.z = -0.05),
						(this.textMesh.position.y = 0.28)),
				this.textMesh.updateMatrix();
		}
		updateText(e, t) {
			(this.canvas.width = 256), (this.canvas.height = 128);
			let n = this.canvas.getContext(`2d`);
			if (!n) return;
			n.clearRect(0, 0, this.canvas.width, this.canvas.height);
			let r = !1;
			for (let [t, i] of e.entries())
				i &&
					(KL(
						n,
						i,
						this.canvas.width / 2,
						t * 26 + 5,
						`24px Miniblox-Regular`,
						`white`,
						`center`,
						`top`,
						1,
					),
					(r = !0));
			this.textMesh
				? (this.textMesh.material.map.needsUpdate = !0)
				: this.initTextMesh(
						t.getProp(`facing`) === void 0 ? `standing` : `wall`,
					),
				(this.textMesh.visible = r);
		}
	},
	JL = class {
		scene;
		game;
		tileEntityModels = new Em();
		pistonHandoff = new Em();
		constructor(e, t) {
			(this.scene = e), (this.game = t);
		}
		static getTileEntityMesh(e) {
			switch (e.name) {
				case `chest`:
					return new nN(F.SOUTH, !0);
				case `ender_chest`:
					return new lN(F.SOUTH, !0);
			}
		}
		getModel(e, t, n) {
			let r = e.name;
			switch (r) {
				case `chest`: {
					if (!(t.block instanceof Gb)) return null;
					let e = t.getProp(`facing`),
						r = t.block.getPartnerDir(this.game.world, n, e);
					return r == null
						? new nN(e)
						: r === F.EAST || r === F.SOUTH
							? new fN(e)
							: null;
				}
				case `ender_chest`:
					return new lN(t.getProp(`facing`));
				case `sign`:
					return new qL(t, e);
				case `piston`:
					return new WL(t, e);
				case `bed`:
					return new tN(t);
				case `player_head`:
					return new sPe(t, e);
			}
			throw Error(`Could not get model for tile entity ${r}`);
		}
		add(e) {
			this.rebuildTileEntity(e),
				e.name === `chest` && this.syncChestPartner(e.pos);
		}
		rebuildTileEntity(e) {
			let t = e.pos;
			this.removeMeshAt(t);
			let n = this.pistonHandoff.get(t);
			n != null &&
				(this.scene.remove(n), n.dispose(), this.pistonHandoff.delete(t));
			let r = this.game.world.getBlockState(t);
			if (e.name === `enchanting_table`) {
				let n = new bOe(),
					r = t.toVec3();
				r.addScalar(0.5),
					(n.pos = t),
					n.position.copy(r),
					n.updateMatrix(),
					this.scene.add(n),
					this.tileEntityModels.set(t, n),
					(e.world = this.game.world),
					this.game.world.loadedTileEntitiesMap.set(t, e);
				return;
			}
			if (e.name === `mob_spawner`) {
				let n = new oPe(),
					r = t.toVec3();
				(r.x += 0.5),
					(r.z += 0.5),
					(n.pos = t),
					n.position.copy(r),
					n.updateMatrix(),
					this.scene.add(n),
					this.tileEntityModels.set(t, n),
					(e.world = this.game.world),
					this.game.world.loadedTileEntitiesMap.set(t, e);
				return;
			}
			if (e.name === `shulker_box`) {
				if (!(r.block instanceof kb)) return;
				let n = new uPe(r),
					i = t.toVec3();
				i.addScalar(0.5),
					(n.pos = t),
					n.position.copy(i),
					n.updateMatrix(),
					this.scene.add(n),
					this.tileEntityModels.set(t, n),
					(e.world = this.game.world),
					this.game.world.loadedTileEntitiesMap.set(t, e);
				return;
			}
			if (r.block.getRenderType() !== Yp.TESR) return;
			let i = this.getModel(e, r, t);
			if (i == null) return;
			let a = t.toVec3();
			if (e.name === `piston`) {
				(i.pos = t),
					i.position.copy(a),
					i.updateMatrix(),
					this.scene.add(i),
					this.tileEntityModels.set(t, i);
				return;
			}
			if (e.name === `player_head`) {
				a.addScalar(0.5),
					(i.pos = t),
					i.position.copy(a),
					i.updateMatrix(),
					this.scene.add(i),
					this.tileEntityModels.set(t, i);
				return;
			}
			if (i instanceof fN) {
				a.addScalar(0.5),
					(i.pos = t),
					i.position.copy(a),
					i.updateMatrix(),
					this.scene.add(i),
					this.tileEntityModels.set(t, i);
				return;
			}
			a.addScalar(0.5);
			let o = ((a.x % 16) + 16) % 16,
				s = ((a.z % 16) + 16) % 16;
			i.root.geometry.translate(o, a.y, s),
				(i.pos = t),
				i.position.copy(a),
				i.updateMatrix(),
				i.needsRendering() && this.scene.add(i);
			let c = Mm.fromBlockPos(t),
				l = this.game.chunkRenderManager.meshes.get(c);
			if ((this.tileEntityModels.set(t, i), !l)) {
				this.game.chunkRenderManager.addTileEntityToQueue(c, i);
				return;
			}
			l.tileEntities.set(t, i);
		}
		removeMeshAt(e) {
			let t = this.tileEntityModels.get(e);
			t != null &&
				(this.scene.remove(t), t.dispose(), this.tileEntityModels.delete(e));
			let n = Mm.fromBlockPos(e);
			this.game.chunkRenderManager.meshes.get(n)?.tileEntities.delete(e);
			let r = this.game.chunkRenderManager.tileEntityQueue.get(n);
			if (r) {
				let t = r.filter((t) => !t.pos.equals(e));
				t.length === 0
					? this.game.chunkRenderManager.tileEntityQueue.delete(n)
					: t.length !== r.length &&
						this.game.chunkRenderManager.tileEntityQueue.set(n, t);
			}
		}
		syncChestPartner(e) {
			let t = this.game.world.getBlockState(e);
			if (!(t.block instanceof Gb)) return;
			let n = t.block.getPartnerDir(this.game.world, e, t.getProp(`facing`));
			if (n == null) return;
			let r = e.offset(n),
				i = this.game.world.getTileEntity(r);
			i == null ||
				i.name !== `chest` ||
				(this.rebuildTileEntity(i),
				this.game.chunkRenderManager.requestRerender(Mm.fromBlockPos(r)));
		}
		refreshChest(e) {
			let t = this.game.world.getTileEntity(e);
			t == null ||
				t.name !== `chest` ||
				(this.rebuildTileEntity(t),
				this.game.chunkRenderManager.requestRerender(Mm.fromBlockPos(e)));
		}
		remove(e) {
			let t = e.pos,
				n = this.tileEntityModels.get(t);
			if (n instanceof WL) {
				this.tileEntityModels.delete(t), this.pistonHandoff.set(t, n);
				return;
			}
			this.removeMeshAt(t);
		}
		clear() {
			for (let [, e] of this.tileEntityModels.entries())
				this.scene.remove(e), e.dispose();
			this.tileEntityModels.clear();
			for (let [, e] of this.pistonHandoff.entries())
				this.scene.remove(e), e.dispose();
			this.pistonHandoff.clear();
		}
		onChunkRemeshed(e) {
			if (this.pistonHandoff.size !== 0)
				for (let [t, n] of this.pistonHandoff.entries())
					Mm.fromBlockPos(t).equals(e) &&
						(this.scene.remove(n), n.dispose(), this.pistonHandoff.delete(t));
		}
		renderTileEntities() {
			let e = (performance.now() - this.game.lastFixedUpdate) / 50,
				t = I.fromVector(Z.pos);
			for (let [n, r] of this.tileEntityModels.entries()) {
				let i = n.distanceToSquared(t),
					a = r.renderDistanceSq();
				(r.visible = i < a), !(i >= a) && n && r.render(n, e, this.game.world);
			}
		}
	},
	YL = null;
function XL() {
	if (YL) return YL;
	let e = document.createElement(`canvas`),
		t = new hr({ canvas: e, alpha: !0 });
	t.setClearColor(16777215, 0), t.setSize(128, 128), (t.outputColorSpace = Bn);
	let n = new Zn(-0.85, 0.85, 0.85, -0.85);
	n.lookAt(-1, -0.7, -1);
	let r = new gr();
	r.add(n), r.add(new Yn(`#FFFFFF`, 1.5));
	let i = new yr(`white`, 1.5);
	return (
		i.position.set(3, 5, 0.5),
		r.add(i),
		(YL = { canvas: e, renderer: t, camera: n, scene: r }),
		YL
	);
}
var ZL = new Map(),
	QL = new Set();
function $L() {
	ZL.clear(), QL.clear();
}
function yPe(e) {
	let t = document.createElement(`canvas`);
	t.width = t.height = e;
	let n = t.getContext(`2d`);
	if (n) {
		let t = e / 2;
		(n.fillStyle = `#f800f8`),
			n.fillRect(0, 0, e, e),
			(n.fillStyle = `#000000`),
			n.fillRect(t, 0, t, t),
			n.fillRect(0, t, t, t);
	}
	return t;
}
function eR(e) {
	let t = e.block,
		n = t.name;
	QL.has(n) && Bp(n) && (QL.delete(n), ZL.delete(n));
	let r = ZL.get(n);
	if (r) return r;
	let i = null;
	try {
		i =
			t.getRenderType() === Yp.TESR
				? (JL.getTileEntityMesh(t) ?? null)
				: xPe(t.getInventoryModel(), t);
	} catch {}
	if (i == null) {
		let e = yPe(128);
		return ZL.set(n, e), QL.add(n), e;
	}
	let { canvas: a } = XL();
	bPe(i, t);
	let o = document.createElement(`canvas`);
	return (
		(o.width = a.width),
		(o.height = a.height),
		o.getContext(`2d`).drawImage(a, 0, 0),
		ZL.set(n, o),
		o
	);
}
function bPe(e, t) {
	let { renderer: n, scene: r, camera: i } = XL();
	e.position.set(-2, -1.55, -2),
		e.updateMatrix(),
		r.add(e),
		n.render(r, i),
		r.remove(e);
}
function xPe(e, t) {
	let n = J.getGeometryData(e, t);
	return new Dn(J.setGeometry(n), Y.materialTransparent);
}
function SPe(e) {
	return `#` + (e & 16777215).toString(16).padStart(6, `0`);
}
var tR = new Map(),
	CPe = 256;
function nR() {
	tR.clear();
}
function wPe(e, t, n) {
	let r = `${e.x},${e.y},${e.size},${t},${n}`,
		i = tR.get(r);
	if (i) return i;
	let a = Y.atlasScale,
		o = Y.atlasTilePx,
		s = Y.atlasWidth,
		c = e.size * a,
		l = e.x * o,
		u = e.y * o,
		d = t / c,
		f = Math.ceil(c * d) + Math.ceil(d),
		p = eF(f, f);
	if (!p) return null;
	let { canvas: m, ctx: h } = p;
	for (let e = 0; e < c; e++)
		for (let t = 0; t < c; t++) {
			let r = (l + e + (u + t) * s) * 4,
				i = Y.spritesheetPixels[r + 3];
			if (i === 0) continue;
			(h.globalCompositeOperation = `source-over`),
				(h.fillStyle = `rgba(${Y.spritesheetPixels[r]}, ${Y.spritesheetPixels[r + 1]}, ${Y.spritesheetPixels[r + 2]}, ${i / 255})`);
			let a = Math.floor(e * d),
				o = Math.floor(t * d);
			h.fillRect(a, o, Math.ceil(d), Math.ceil(d)),
				(h.globalCompositeOperation = `multiply`),
				(h.fillStyle = n),
				h.fillRect(a, o, Math.ceil(d), Math.ceil(d));
		}
	if (tR.size >= CPe) {
		let e = tR.keys().next().value;
		e !== void 0 && tR.delete(e);
	}
	return tR.set(r, m), m;
}
function rR(e, t, n, r, i, a = `rgb(255, 255, 255)`) {
	let o = wPe(r, i, a);
	o && ((e.globalCompositeOperation = `source-over`), e.drawImage(o, t, n));
}
function iR(e, t, n, r) {
	(e.globalAlpha = 0.5), (e.globalCompositeOperation = `source-atop`);
	let i = (Math.sin(Date.now() / 1e3) * r) / 2;
	e.drawImage(Y.glintTexture.image, i + r / 2, r / 2, r, r, t, n, r, r),
		(e.globalCompositeOperation = `source-over`),
		(e.globalAlpha = 1);
}
function aR(e, t, n, r, i = 48, a = !0) {
	if (!r) return;
	(t = Math.floor(t)), (n = Math.floor(n));
	let o = r.item;
	e.imageSmoothingEnabled = !1;
	let s = Y.atlasTilePx,
		c = Y.atlasScale;
	if (gF(o.name)) {
		let a = PAe(o.name);
		a && e.drawImage(a, t, n, i, i), r.hasEffect() && iR(e, t, n, i);
	} else if (o instanceof Xg) {
		let a = bAe(oF(r));
		a && e.drawImage(a, t, n, i, i);
	} else if (o.isItemBlock() && o.drawAsBlock()) e.drawImage(eR(o), t, n, i, i);
	else {
		if (r.item.isItemBlock()) {
			let a = eN(r.getTextureName()),
				o = r.item.block,
				l = o.colorMultiplier(o.defaultState);
			l.r === 255 && l.g === 255 && l.b === 255
				? e.drawImage(
						Y.atlas,
						a.x * s,
						a.y * s,
						a.size * c,
						a.size * c,
						t,
						n,
						i,
						i,
					)
				: rR(e, t, n, a, i, `rgb(${l.r}, ${l.g}, ${l.b})`);
		} else
			for (let a of r.item.getRenderLayers(r)) {
				let o = eN(a.texture),
					l = a.tint == null ? r.data.color : SPe(a.tint);
				l
					? rR(e, t, n, o, i, l)
					: e.drawImage(
							Y.atlas,
							o.x * s,
							o.y * s,
							o.size * c,
							o.size * c,
							t,
							n,
							i,
							i,
						);
			}
		r.hasEffect() && iR(e, t, n, i);
	}
	let l = r.stackSize;
	l !== 1 &&
		a &&
		KL(
			e,
			l.toString(),
			t + i + 2,
			n + i + 5,
			`25px Miniblox-Regular`,
			l ? `white` : `yellow`,
			`right`,
			`bottom`,
			1,
		);
}
var TPe = 1 / 9,
	EPe = 5,
	DPe = 160,
	OPe = 0.6,
	oR = 0.35,
	kPe = 0.75,
	sR = 3,
	APe = 7,
	jPe = 260,
	MPe = 0.12,
	NPe = 128,
	cR = new Map(),
	PPe = 256,
	lR = [`#e8e8e8`, `#c9c9c9`, `#a8a8a8`];
function uR() {
	cR.clear();
}
function FPe(e) {
	let t = [],
		n = (e) => {
			e && !t.includes(e) && t.push(e);
		};
	n(e.getTextureName());
	let r = e.item;
	if (r.isItemBlock())
		try {
			let e = r.block.getModelCached(r.block.defaultState).faceTextures;
			for (let t = 0; t < e.length; t++) n(e[t]);
		} catch {}
	return t;
}
function IPe(e) {
	if (!$M(e) || !Y.spritesheetPixels?.length) return null;
	let t = eN(e);
	if (t.size <= 0) return null;
	let n = Y.spritesheetPixels,
		r = Y.atlasWidth,
		i = Y.atlasTilePx,
		a = Y.atlasScale,
		o = t.size * a,
		s = Math.round(t.x * i),
		c = Math.round(t.y * i),
		l = new Set(),
		u = [],
		d = Math.max(1, Math.floor(o / 8));
	for (let e = 0; e < o && u.length < 8; e += d)
		for (let t = 0; t < o && u.length < 8; t += d) {
			let i = (s + t + (c + e) * r) * 4;
			if (n[i + 3] < NPe) continue;
			let a = n[i],
				o = n[i + 1],
				d = n[i + 2];
			if (a + o + d < 90) continue;
			let f = `${a >> 4},${o >> 4},${d >> 4}`;
			l.has(f) || (l.add(f), u.push(`rgb(${a}, ${o}, ${d})`));
		}
	return u;
}
function LPe(e) {
	let t = e.getTextureName(),
		n = cR.get(t);
	if (n) return n;
	let r = null;
	try {
		for (let t of FPe(e)) {
			let e = IPe(t);
			if (e && e.length) {
				r = e;
				break;
			}
		}
	} catch {}
	if (!r) {
		if (!Y.spritesheetPixels?.length) return lR;
		r = lR;
	}
	if (cR.size >= PPe) {
		let e = cR.keys().next().value;
		e !== void 0 && cR.delete(e);
	}
	return cR.set(t, r), r;
}
var dR = new (class {
		particles = [];
		lastX = null;
		lastY = null;
		lastFrame = 0;
		emitAccumulator = 0;
		endDrag() {
			(this.lastX = null), (this.lastY = null), (this.emitAccumulator = 0);
		}
		reset() {
			(this.particles.length = 0), this.endDrag();
		}
		emit(e, t, n, r, i, a) {
			for (let o = 0; o < n; o++) {
				if (this.particles.length >= DPe) return;
				let n = oR + Math.random() * (kPe - oR);
				this.particles.push({
					x: e - r * Math.random() + (Math.random() - 0.5) * 8,
					y: t - i * Math.random() + (Math.random() - 0.5) * 8,
					vx: -r * 6 + (Math.random() - 0.5) * 26,
					vy: -i * 6 + (Math.random() - 0.5) * 26,
					life: n,
					maxLife: n,
					size: sR + Math.random() * (APe - sR),
					color: a[(Math.random() * a.length) | 0],
				});
			}
		}
		update(e, t, n, r) {
			let i = performance.now(),
				a = this.lastFrame ? Math.min(0.05, (i - this.lastFrame) / 1e3) : 0.016;
			if (((this.lastFrame = i), !T.inventoryParticles.value)) {
				this.particles.length && this.reset();
				return;
			}
			if (t) {
				if (this.lastX !== null && this.lastY !== null) {
					let e = n - this.lastX,
						i = r - this.lastY,
						a = Math.hypot(e, i);
					if (a >= OPe) {
						this.emitAccumulator += a * TPe;
						let o = Math.min(EPe, Math.floor(this.emitAccumulator));
						o > 0 &&
							((this.emitAccumulator -= o), this.emit(n, r, o, e, i, LPe(t)));
					} else this.emitAccumulator = 0;
				}
				(this.lastX = n), (this.lastY = r);
			} else this.lastX !== null && this.endDrag();
			if (!this.particles.length) return;
			let o = MPe ** +a;
			e.save();
			for (let t = this.particles.length - 1; t >= 0; t--) {
				let n = this.particles[t];
				if (((n.life -= a), n.life <= 0)) {
					(this.particles[t] = this.particles[this.particles.length - 1]),
						this.particles.pop();
					continue;
				}
				(n.vx *= o),
					(n.vy *= o),
					(n.vy += jPe * a),
					(n.x += n.vx * a),
					(n.y += n.vy * a);
				let r = n.life / n.maxLife;
				(e.globalAlpha = Math.min(1, r * 1.4)), (e.fillStyle = n.color);
				let i = Math.max(1, Math.round(n.size * (0.35 + 0.65 * r)));
				e.fillRect(Math.round(n.x - i / 2), Math.round(n.y - i / 2), i, i);
			}
			e.restore();
		}
	})(),
	fR = new Map();
function pR() {
	fR.clear();
}
function RPe(e) {
	let t = e.block?.name;
	if (!t) return null;
	let n = fR.get(t);
	if (n !== void 0) return n;
	let r = eR(e).toDataURL();
	return fR.set(t, r), r;
}
function zPe(e) {
	let t = Y.atlas;
	if (!t) return null;
	let n = t.src || Y.atlasUrl;
	if (!n) return null;
	let r = eN(e);
	if (r.size <= 0) return null;
	let i = CM - r.size,
		a = wM - r.size;
	return {
		backgroundImage: `url("${n}")`,
		backgroundSize: `${(CM / r.size) * 100}% ${(wM / r.size) * 100}%`,
		backgroundPosition: `${i > 0 ? ((r.x * 16) / i) * 100 : 0}% ${a > 0 ? ((r.y * 16) / a) * 100 : 0}%`,
	};
}
function mR(e) {
	if (!e) return null;
	let t = e.item,
		n = NAe(t.name);
	if (n)
		return e.hasEffect()
			? { kind: `canvas` }
			: { kind: `image`, backgroundImage: `url("${n}")` };
	if (t instanceof Xg) {
		let t = xAe(oF(e));
		return t
			? { kind: `image`, backgroundImage: `url("${t}")` }
			: { kind: `canvas` };
	}
	if (t.isItemBlock() && t.drawAsBlock()) {
		try {
			let e = RPe(t);
			if (e) return { kind: `image`, backgroundImage: `url("${e}")` };
		} catch {}
		return { kind: `canvas` };
	}
	if (t.isItemBlock()) {
		let e = t.block,
			n = e.colorMultiplier(e.defaultState);
		if (!(n.r === 255 && n.g === 255 && n.b === 255)) return { kind: `canvas` };
	} else {
		let n = t.getRenderLayers(e);
		if (n.length > 1 || n[0].tint != null || e.data.color)
			return { kind: `canvas` };
	}
	if (e.hasEffect()) return { kind: `canvas` };
	let r = Y.atlas?.src;
	if (!r) return { kind: `canvas` };
	let i = eN(e.getTextureName());
	if (i.size <= 0) return { kind: `canvas` };
	let a = CM - i.size,
		o = wM - i.size;
	return {
		kind: `atlas`,
		backgroundImage: `url("${r}")`,
		backgroundSize: `${(CM / i.size) * 100}% ${(wM / i.size) * 100}%`,
		backgroundPosition: `${a > 0 ? ((i.x * 16) / a) * 100 : 0}% ${o > 0 ? ((i.y * 16) / o) * 100 : 0}%`,
	};
}
var hR = new Map(),
	gR = new Map(),
	_R = new Map();
function BPe(e) {
	for (let [t, n] of Object.entries(e)) hR.set(t, n);
}
function VPe(e) {
	hR.clear(), BPe(e);
}
function vR() {
	return Object.fromEntries(gR);
}
function yR() {
	return hR.size > 0;
}
function HPe() {
	return hR.size;
}
function UPe(e, t) {
	Number.isFinite(t) && t >= 16 && _R.set(e, Math.round(t));
}
function bR(e) {
	return Math.max(
		1,
		Math.ceil((Number.isFinite(e) && e >= 16 ? Math.round(e) : 16) / 16),
	);
}
function WPe(e, t, n, r = 1, i = 1) {
	let a = Math.floor(t / 16),
		o = Math.floor(n / 16);
	if (r > a || i > o) return null;
	let s = new Set();
	for (let { frame: t } of Object.values(e))
		for (let e = Math.floor(t.x / 16); e < Math.ceil((t.x + t.w) / 16); e++)
			for (let n = Math.floor(t.y / 16); n < Math.ceil((t.y + t.h) / 16); n++)
				s.add(n * a + e);
	for (let e of gR.values())
		for (let t = e.x; t < e.x + e.w; t++)
			for (let n = e.y; n < e.y + e.h; n++) s.add(n * a + t);
	for (let e = 0; e <= o - i; e++)
		for (let t = 0; t <= a - r; t++) {
			let n = !0;
			for (let o = 0; o < i && n; o++)
				for (let i = 0; i < r; i++)
					if (s.has((e + o) * a + (t + i))) {
						n = !1;
						break;
					}
			if (n) return { x: t, y: e };
		}
	return null;
}
async function GPe(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`${t.status} ${t.statusText}`);
	return createImageBitmap(await t.blob());
}
function xR() {
	let e = KM();
	if (!e) return;
	for (let [e, t] of hR) {
		let n = _R.get(t);
		n != null && n > Pp(e) && Np({ [e]: n });
	}
	let t = GM();
	for (let n of hR.keys()) {
		let r = bR(Pp(n)),
			i = gR.get(n);
		if (i && i.w === r && i.h === r) continue;
		i && gR.delete(n);
		let a = null,
			o = 0;
		for (let n = r; n >= 1; n = n > 1 ? n >> 1 : 0)
			if (((a = WPe(t, e.size.w, e.size.h, n, n)), a)) {
				o = n;
				break;
			}
		if (i && o <= i.w) {
			gR.set(n, i);
			continue;
		}
		if (!a) {
			S.error(
				`no free atlas region (${r}×${r}, even degraded) for dynamic sprite ${n}`,
			);
			continue;
		}
		o < r &&
			S.warn(
				`atlas full: dynamic sprite ${n} degraded to ${o}×${o} of ${r}×${r} tiles`,
			),
			gR.set(n, { x: a.x, y: a.y, w: o, h: o });
		let s = o * 16;
		fOe(n, {
			frame: { x: a.x * 16, y: a.y * 16, w: s, h: s },
			sourceSize: { w: s, h: s },
		});
	}
}
async function KPe(e, t, n) {
	if (hR.size === 0) return null;
	if (!KM())
		throw Error(
			`sprite data not injected yet — dynamic sprites apply after bootEngine`,
		);
	let r = document.createElement(`canvas`);
	(r.width = e.width), (r.height = e.height);
	let i = r.getContext(`2d`);
	if (!i)
		throw Error(`could not create 2d context for dynamic sprite injection`);
	(i.imageSmoothingEnabled = !1), i.drawImage(e, 0, 0), xR();
	let a = [];
	for (let [e, t] of hR) gR.get(e) && a.push([e, t]);
	let o = a.length;
	if (o === 0) return { canvas: r, realloced: !1 };
	n?.(0, o);
	let s = 0,
		c = !1;
	for (let [e, r] of a) {
		try {
			let a = await GPe(r);
			if (a.width === a.height && (UPe(r, a.width), a.width > Pp(e))) {
				Np({ [e]: a.width });
				let t = gR.get(e);
				xR();
				let n = gR.get(e);
				t &&
					n &&
					(t.x !== n.x || t.y !== n.y || t.w !== n.w || t.h !== n.h) &&
					(c = !0),
					n && n.w >= bR(a.width) && (c = !0);
			}
			let l = gR.get(e);
			if (!l) {
				a.close(), s++, n?.(s, o);
				continue;
			}
			let u = 16 * t,
				d = l.w * u,
				f = l.h * u;
			i.clearRect(l.x * u, l.y * u, d, f),
				i.drawImage(a, l.x * u, l.y * u, d, f),
				a.close();
		} catch (t) {
			S.error(`failed to load dynamic sprite ${e} from ${r}`, t);
		}
		s++, n?.(s, o);
	}
	return { canvas: r, realloced: c };
}
var SR = 16,
	CR = 1024,
	wR = 1024;
function TR() {
	return GM();
}
function qPe(e) {
	let t = new Map(),
		n = TR();
	for (let { name: r, width: i } of e) {
		let e = n[`${r}.png`]?.frame;
		e && e.w === SR && t.set(i, (t.get(i) ?? 0) + 1);
	}
	let r = SR,
		i = 0;
	for (let [e, n] of t) e > 0 && n > i && ((i = n), (r = e));
	return r;
}
function JPe(e, t, n, r) {
	e.imageSmoothingEnabled = !1;
	for (let [i, a] of Object.entries(TR())) {
		let { x: o, y: s, w: c, h: l } = a.frame,
			u = o * r,
			d = s * r,
			f = c * r,
			p = l * r,
			m = i.replace(/\.png$/i, ``),
			h = t.get(m);
		h
			? e.drawImage(h, 0, 0, h.width, h.height, u, d, f, p)
			: e.drawImage(n, o, s, c, l, u, d, f, p);
	}
}
function YPe(e, t, n, r) {
	e.imageSmoothingEnabled = !1;
	let i = TR();
	for (let a of n) {
		let n = i[`${a}.png`];
		if (!n) continue;
		let { x: o, y: s, w: c, h: l } = n.frame;
		e.drawImage(t, o, s, c, l, o * r, s * r, c * r, l * r);
	}
}
function ER(e, t, n, r, i) {
	for (let a = n; a < n + i; a++) {
		let n = (a * e.width + t) * 4 + 3;
		for (let t = 0; t < r; t++, n += 4) if (e.data[n] !== 0) return !1;
	}
	return !0;
}
function XPe(e, t, n) {
	let r = [];
	for (let [i, a] of Object.entries(TR())) {
		let { x: o, y: s, w: c, h: l } = a.frame;
		ER(t, o, s, c, l) ||
			(ER(e, o * n, s * n, c * n, l * n) && r.push(i.replace(/\.png$/i, ``)));
	}
	return r;
}
var DR = null;
function ZPe() {
	return qM()
		? Promise.resolve()
		: ((DR ??= Jr(
				() =>
					import(`./spritesheet-BJkE2Y0t.js`)
						.then((e) => e.n)
						.then((e) => {
							qM() || WM(e.default);
						}),
				__vite__mapDeps([0, 1]),
			).catch((e) => {
				throw ((DR = null), e);
			})),
			DR);
}
var OR = xe,
	Y = new (class {
		loader = new Cr();
		fontLoader = new Ree();
		miniblox_font;
		old_miniblox_font;
		atlas;
		atlasUrl = OR;
		atlasScale = 1;
		atlasWidth = CM;
		atlasHeight = wM;
		atlasFellBackToDefault = !1;
		get atlasTilePx() {
			return 16 * this.atlasScale;
		}
		materialWorld;
		materialTransparentWorld;
		materialFluidWorld;
		material;
		materialEnchanted;
		materialTransparent;
		entityMaterials = {};
		entityUVSize = {};
		elytraMaterial;
		elytraMaterialPromise = null;
		spritesheetPixels;
		particles = {};
		particleAtlas = null;
		particleAtlasRects = new Map();
		particleAtlasEpoch = 0;
		dynamicParticleTextures = {};
		glintTexture;
		skinManager = new wL();
		gltfManager = new rNe();
		reflectionBuffer = null;
		setReflectionBuffer(e) {
			(this.reflectionBuffer = e),
				this.materialFluidWorld?.userData &&
					(Object.assign(this.materialFluidWorld.userData, e.uniforms),
					(this.materialFluidWorld.needsUpdate = !0));
		}
		worldAssetsPromise = null;
		menuTexturesLoaded = !1;
		menuTexturesPromise = null;
		worldAssetsLoaded = !1;
		async VezBoKKVOKIHylIO(e = !0) {
			try {
				await Promise.all([
					this.loadSpritesheet(),
					this.loadFonts(),
					this.skinManager.VezBoKKVOKIHylIO(),
				]);
			} catch (t) {
				S.error(t),
					S.error(`Failed to load menu textures. Retrying...`),
					e && (await this.VezBoKKVOKIHylIO(!1));
			}
		}
		ensureWorldAssets() {
			return (
				(this.worldAssetsPromise ||= this.loadWorldAssets().finally(() => {
					(this.worldAssetsLoaded = !0), this.resolveWorldAssetsSettled();
				})),
				this.worldAssetsPromise
			);
		}
		resolveWorldAssetsSettled = () => {};
		worldAssetsSettled = new Promise((e) => {
			this.resolveWorldAssetsSettled = e;
		});
		ensureMenuTextures() {
			return (
				(this.menuTexturesPromise ||= this.VezBoKKVOKIHylIO().then(() => {
					this.menuTexturesLoaded = !0;
				})),
				this.menuTexturesPromise
			);
		}
		preloadWorldAssetsWhenIdle() {
			Va(() => void this.ensureWorldAssets());
		}
		async loadWorldAssets() {
			try {
				let e = [
					this.skinManager.JILadtHAgFWpaVVPRn(),
					this.gltfManager.nqsxtgmtmR(),
					RAe(),
				];
				OM.forEach((t) => {
					e.push(
						(async () => {
							(this.particles[t] = await this.loader.loadAsync(
								`textures/particle/${t}.png`,
							)),
								(this.particles[t].minFilter = Fn),
								(this.particles[t].magFilter = Fn);
						})(),
					);
				}),
					oOe.forEach((t) => {
						e.push(
							(async () => {
								let e = t;
								if (t.includes(`/`)) {
									let [n] = t.split(`/`);
									e = n;
								}
								let n = await this.loader.loadAsync(`textures/entity/${t}.png`);
								(n.minFilter = Fn),
									(n.magFilter = Fn),
									(n.wrapS = void 0),
									(n.wrapT = void 0),
									(this.entityUVSize[e] = {
										width: n.image.width,
										height: n.image.height,
									}),
									(this.entityMaterials[t] = new On({
										map: n,
										transparent: !0,
										depthWrite: !0,
										alphaTest: 0.1,
										side: 2,
									}));
							})(),
						);
					}),
					await Promise.all(e),
					this.buildParticleAtlas();
			} catch (e) {
				S.error(e),
					S.error(
						`Failed to load world assets (entities/particles fall back as they load).`,
					);
			}
		}
		async ANQvNogXeCIj(e = !0) {
			await this.VezBoKKVOKIHylIO(e), await this.ensureWorldAssets();
		}
		buildParticleAtlas() {
			let e = [];
			for (let t of OM) {
				let n = this.particles[t];
				n?.image && e.push([n, n.image]);
			}
			for (let t of Object.keys(this.dynamicParticleTextures)) {
				let n = this.dynamicParticleTextures[t];
				n?.image && e.push([n, n.image]);
			}
			if (e.length === 0) return;
			let t = Math.ceil(Math.sqrt(e.length)),
				n = Math.ceil(e.length / t),
				r = t * 32,
				i = n * 32,
				a = document.createElement(`canvas`);
			(a.width = r), (a.height = i);
			let o = a.getContext(`2d`);
			if (!o) return;
			(o.imageSmoothingEnabled = !1),
				this.particleAtlasRects.clear(),
				e.forEach(([e, n], a) => {
					let s = (a % t) * 32,
						c = Math.floor(a / t) * 32;
					o.drawImage(n, s, c, 32, 32),
						this.particleAtlasRects.set(
							e,
							new Tn(s / r, c / i, 32 / r, 32 / i),
						);
				});
			let s = new Un(a);
			(s.flipY = !1),
				(s.minFilter = Fn),
				(s.magFilter = Fn),
				(s.generateMipmaps = !1),
				(s.needsUpdate = !0),
				(this.particleAtlas = s),
				this.particleAtlasEpoch++;
		}
		async setDynamicParticleTextures(e) {
			let t = {};
			await Promise.all(
				e.map(async ({ name: e, url: n }) => {
					try {
						let r = await fetch(n);
						if (!r.ok) throw Error(`${r.status} ${r.statusText}`);
						let i = new vr(await createImageBitmap(await r.blob()));
						(i.minFilter = Fn),
							(i.magFilter = Fn),
							(i.needsUpdate = !0),
							(t[e] = i);
					} catch (t) {
						S.warn(`Failed to load custom particle image for ${e}`), S.error(t);
					}
				}),
			),
				(this.dynamicParticleTextures = t),
				(this.particleAtlas || Object.keys(t).length > 0) &&
					this.buildParticleAtlas();
		}
		async getElytraMaterial() {
			return this.elytraMaterial
				? this.elytraMaterial
				: ((this.elytraMaterialPromise ||= (async () => {
						try {
							let e = await this.loader.loadAsync(`textures/elytra.png`);
							(e.minFilter = Fn),
								(e.magFilter = Fn),
								(this.elytraMaterial = new On({
									map: e,
									transparent: !0,
									depthWrite: !0,
									alphaTest: 0.1,
									side: 2,
								}));
						} catch (e) {
							S.warn(`Failed to load elytra texture`, e);
						}
						return this.elytraMaterial;
					})()),
					this.elytraMaterialPromise);
		}
		async loadFonts() {
			(this.miniblox_font =
				await this.fontLoader.loadAsync(`font/miniblox.json`)),
				(this.old_miniblox_font = await this.fontLoader.loadAsync(
					`font/Miniblox_Regular.json`,
				));
		}
		async loadAtlasTexture() {
			try {
				return await this.createAtlasTexture(this.atlasUrl);
			} catch (e) {
				if (this.atlasUrl !== OR)
					return (
						S.warn(
							`Texture pack atlas "${this.atlasUrl}" failed to load; falling back to Barebones.`,
							e,
						),
						(this.atlasUrl = OR),
						(this.atlasFellBackToDefault = !0),
						await this.createAtlasTexture(OR)
					);
				throw e;
			}
		}
		async createAtlasTexture(e) {
			let t = await this.loader.loadAsync(e);
			return (
				(t.minFilter = Fn),
				(t.magFilter = Fn),
				(t.colorSpace = Bn),
				(t.generateMipmaps = !1),
				await this.patchEngineSprites(t, e),
				await this.injectDynamicSprites(t),
				t
			);
		}
		bundledAtlasImage = null;
		bundledAtlasPixels = null;
		getBundledAtlasImage() {
			return (
				(this.bundledAtlasImage ||= this.loader
					.loadAsync(OR)
					.then((e) => e.image)),
				this.bundledAtlasImage
			);
		}
		getBundledAtlasPixels() {
			return (
				this.bundledAtlasPixels ||
					((this.bundledAtlasPixels = this.getBundledAtlasImage().then((e) => {
						let t = document.createElement(`canvas`);
						(t.width = e.width), (t.height = e.height);
						let n = t.getContext(`2d`, { willReadFrequently: !0 });
						if (!n) throw Error(`no 2d context`);
						return (
							n.drawImage(e, 0, 0), n.getImageData(0, 0, e.width, e.height)
						);
					})),
					this.bundledAtlasPixels.catch(
						() => (this.bundledAtlasPixels = null),
					)),
				this.bundledAtlasPixels
			);
		}
		async patchEngineSprites(e, t) {
			if (t !== OR)
				try {
					await ZPe();
					let t = e.image,
						[n, r] = await Promise.all([
							this.getBundledAtlasImage(),
							this.getBundledAtlasPixels(),
						]),
						i = document.createElement(`canvas`);
					(i.width = t.width), (i.height = t.height);
					let a = i.getContext(`2d`, { willReadFrequently: !0 });
					if (!a) return;
					a.drawImage(t, 0, 0);
					let o = t.width / CM,
						s = XPe(a.getImageData(0, 0, t.width, t.height), r, o);
					if (s.length === 0) return;
					YPe(a, n, s, o), (e.image = i), (e.needsUpdate = !0);
				} catch (e) {
					S.warn(
						`default-texture fallback failed; pack atlas keeps only its baked sprites`,
						e,
					);
				}
		}
		async injectDynamicSprites(e, t) {
			if (!yR()) return !1;
			try {
				let n = e.image,
					r = await KPe(n, n.width / CM, t);
				if (r) return (e.image = r.canvas), (e.needsUpdate = !0), r.realloced;
			} catch (e) {
				S.error(
					`dynamic sprite injection failed; atlas keeps only built-in sprites`,
					e,
				);
			}
			return !1;
		}
		async refreshDynamicSprites(e) {
			let t = this.material?.map;
			if (!t || !yR()) return !1;
			let n = await this.injectDynamicSprites(t, e);
			return (
				(this.atlas = t.image),
				this.extractSpritesheetPixels(
					this.atlas,
					this.atlasWidth,
					this.atlasHeight,
				),
				$L(),
				pR(),
				nR(),
				uR(),
				n
			);
		}
		updateAtlasMetrics(e) {
			(this.atlasWidth = e.width),
				(this.atlasHeight = e.height),
				(this.atlasScale = e.width / CM);
		}
		extractSpritesheetPixels(e, t, n) {
			let r = document.createElement(`canvas`);
			(r.width = t), (r.height = n);
			let i = r.getContext(`2d`, { willReadFrequently: !0 });
			i.drawImage(e, 0, 0),
				(this.spritesheetPixels = i.getImageData(0, 0, t, n).data);
		}
		async loadSpritesheet() {
			let e = await this.loadAtlasTexture();
			this.updateAtlasMetrics(e.image),
				this.extractSpritesheetPixels(
					e.image,
					this.atlasWidth,
					this.atlasHeight,
				);
			let t = {
					map: e,
					side: 0,
					transparent: !1,
					depthWrite: !0,
					alphaTest: 0.1,
					vertexColors: !0,
				},
				n = aOe.Lambert;
			(this.material = new n(t)), (this.materialEnchanted = new n(t));
			let r = new Cr();
			(this.glintTexture = r.load(`textures/misc/enchanted_item_glint.png`)),
				(this.glintTexture.wrapS = Jn),
				(this.glintTexture.wrapT = Jn),
				fF.addEnchantedEffect(this.materialEnchanted, this.glintTexture),
				(this.materialTransparent = new n(t)),
				(this.materialTransparent.transparent = !0),
				(this.materialTransparent.depthWrite = !0),
				(this.materialTransparent.alphaTest = 0.1),
				(this.atlas = e.image),
				(this.materialWorld = this.material.clone()),
				fF.KOqcUNLkufETdqIpsrbYlXrh(this.materialWorld),
				(this.materialTransparentWorld = this.materialTransparent.clone()),
				fF.KOqcUNLkufETdqIpsrbYlXrh(this.materialTransparentWorld),
				(this.materialTransparentWorld.depthWrite = !1);
			let i = () => {
				(this.materialWorld.needsUpdate = !0),
					(this.materialTransparentWorld.needsUpdate = !0);
			};
			T.grassWave.onChange(i),
				T.dynamicLighting.onChange(i),
				T.globalIllumination.onChange(i),
				(this.materialFluidWorld = new On({
					map: e,
					side: 0,
					transparent: !0,
					depthWrite: !1,
					alphaTest: 0.1,
					vertexColors: !0,
				})),
				fF.addWaterShader(
					this.materialFluidWorld,
					this.reflectionBuffer?.uniforms,
				),
				(this.materialFluidWorld.needsUpdate = !0),
				(this.materialFluidWorld.userData.waterShadersEnabled.value =
					+!!T.waterShaders.value),
				T.waterShaders.onChange((e) => {
					(this.materialFluidWorld.userData.waterShadersEnabled.value = +!!e),
						(this.materialFluidWorld.depthWrite = !1),
						(this.materialFluidWorld.needsUpdate = !0);
				});
			let a = eN(`water_still`),
				o = 16 / CM,
				s = 16 / wM;
			this.materialFluidWorld.userData.waterTileOrigin.value.set(
				a.x * o,
				1 - a.y * s,
			);
		}
		swapAtlas(e) {
			let t = this.material?.map ?? null,
				n = [
					this.material,
					this.materialEnchanted,
					this.materialTransparent,
					this.materialWorld,
					this.materialTransparentWorld,
					this.materialFluidWorld,
				];
			for (let t of n) t && (t.map = e);
			(this.atlas = e.image),
				this.updateAtlasMetrics(e.image),
				this.extractSpritesheetPixels(
					e.image,
					this.atlasWidth,
					this.atlasHeight,
				),
				t && t !== e && t.dispose();
		}
		loadSprite(e) {
			let t = new Iee(
				new Nee({
					map: this.loader.load(`textures/${e}`),
					color: 16777215,
					fog: !1,
				}),
			);
			return t.scale.set(4e3, 4e3, 1), t;
		}
		fixedUpdate() {
			this.materialTransparent &&
				this.materialTransparentWorld.userData &&
				this.materialTransparentWorld.userData.time.value++,
				this.materialWorld &&
					this.materialWorld.userData &&
					this.materialWorld.userData.time.value++,
				this.materialEnchanted &&
					this.materialEnchanted.userData &&
					(this.materialEnchanted.userData.time.value += 0.1),
				this.materialFluidWorld?.userData &&
					this.materialFluidWorld.userData.time.value++,
				LAe(),
				this.skinManager.fixedUpdate();
		}
		sunDirection = new E(0, 1, 0);
		updateSunDirection(e) {
			this.sunDirection.copy(e),
				this.materialFluidWorld?.userData &&
					this.materialFluidWorld.userData.sunDirection.value.copy(e);
		}
		sunLight = 1;
		ambientLight = EM;
		heldLightCount = 0;
		heldLightLevels = new Float32Array(8);
		heldLightPositions = Array.from({ length: 8 }, () => new E());
		_heldLightDistSq = new Float32Array(8);
		_heldLightCamX = 0;
		_heldLightCamY = 0;
		_heldLightCamZ = 0;
		heldLightBrightnessAt(e, t, n) {
			let r = this.heldLightCount;
			if (r === 0) return 0;
			let i = 0;
			for (let a = 0; a < r; a++) {
				let r = this.heldLightLevels[a],
					o = r * 15,
					s = this.heldLightPositions[a],
					c = e - s.x,
					l = t - s.y,
					u = n - s.z,
					d = Math.max(0, 1 - Math.sqrt(c * c + l * l + u * u) / o),
					f = r * d * d;
				f > i && (i = f);
			}
			return i <= 0 ? 0 : EM + (1 - EM) * i;
		}
		updateSunLight(e) {
			(this.sunLight = e),
				this.materialWorld?.userData?.uSunLight &&
					(this.materialWorld.userData.uSunLight.value = e),
				this.materialTransparentWorld?.userData?.uSunLight &&
					(this.materialTransparentWorld.userData.uSunLight.value = e),
				this.materialFluidWorld?.userData?.uSunLight &&
					(this.materialFluidWorld.userData.uSunLight.value = e);
		}
		skyTint = { r: 1, g: 1, b: 1 };
		blockTint = { r: 1, g: 1, b: 1, gain: 1 };
		updateLightTint(e, t) {
			(this.skyTint.r = e.r),
				(this.skyTint.g = e.g),
				(this.skyTint.b = e.b),
				(this.blockTint.r = t.r),
				(this.blockTint.g = t.g),
				(this.blockTint.b = t.b),
				(this.blockTint.gain = t.gain);
			for (let n = 0; n < 3; n++) {
				let r = this.worldMaterialAt(n)?.userData;
				r?.uSkyTint &&
					(r.uSkyTint.value.set(e.r, e.g, e.b),
					r.uBlockTint.value.set(t.r, t.g, t.b, t.gain));
			}
		}
		updateAmbientLight(e) {
			(this.ambientLight = e),
				this.materialWorld?.userData?.uAmbientLight &&
					(this.materialWorld.userData.uAmbientLight.value = e),
				this.materialTransparentWorld?.userData?.uAmbientLight &&
					(this.materialTransparentWorld.userData.uAmbientLight.value = e),
				this.materialFluidWorld?.userData?.uAmbientLight &&
					(this.materialFluidWorld.userData.uAmbientLight.value = e);
		}
		beginHeldLights(e, t, n) {
			(this.heldLightCount = 0),
				(this._heldLightCamX = e),
				(this._heldLightCamY = t),
				(this._heldLightCamZ = n);
		}
		addHeldLight(e, t, n, r) {
			if (r <= 0) return;
			let i = e - this._heldLightCamX,
				a = t - this._heldLightCamY,
				o = n - this._heldLightCamZ,
				s = i * i + a * a + o * o,
				c = this.heldLightCount;
			if (c < 8) {
				this.heldLightPositions[c].set(e, t, n),
					(this.heldLightLevels[c] = r),
					(this._heldLightDistSq[c] = s),
					(this.heldLightCount = c + 1);
				return;
			}
			let l = 0,
				u = this._heldLightDistSq[0];
			for (let e = 1; e < 8; e++)
				this._heldLightDistSq[e] > u &&
					((u = this._heldLightDistSq[e]), (l = e));
			s < u &&
				(this.heldLightPositions[l].set(e, t, n),
				(this.heldLightLevels[l] = r),
				(this._heldLightDistSq[l] = s));
		}
		worldMaterialAt(e) {
			return e === 0
				? this.materialWorld
				: e === 1
					? this.materialTransparentWorld
					: this.materialFluidWorld;
		}
		commitHeldLights() {
			let e = this.heldLightCount;
			for (let t = 0; t < 3; t++) {
				let n = this.worldMaterialAt(t)?.userData;
				if (!n?.uHeldLightCount) continue;
				n.uHeldLightCount.value = e;
				let r = n.uHeldLightPos.value,
					i = n.uHeldLightLevel.value;
				for (let t = 0; t < e; t++)
					r[t].copy(this.heldLightPositions[t]),
						(i[t] = this.heldLightLevels[t]);
			}
		}
		giState = null;
		_giStateObj = {
			texture: null,
			originX: 0,
			originY: 0,
			originZ: 0,
			invExtent: 1,
		};
		setGI(e) {
			let t = this._giStateObj;
			(t.texture = e.texture),
				(t.originX = e.originX),
				(t.originY = e.originY),
				(t.originZ = e.originZ),
				(t.invExtent = e.invExtent),
				(this.giState = t);
			let n = this.materialWorld?.userData;
			n?.uGITex &&
				((n.uGITex.value = e.texture),
				(n.uGIEnabled.value = 1),
				(n.uGIStrength.value = e.strength),
				n.uGIOrigin.value.set(e.originX, e.originY, e.originZ),
				n.uGIInvExtent.value.set(e.invExtent, e.invExtent, e.invExtent),
				(n.uGIVoxelSize.value = e.voxelSize),
				(n.uGIConeCount.value = e.coneCount),
				(n.uGIConeDistance.value = e.coneDistance));
		}
		setGIEnabled(e) {
			e || (this.giState = null);
			let t = this.materialWorld?.userData;
			t?.uGIEnabled && (t.uGIEnabled.value = +!!e);
			let n = this.materialTransparentWorld?.userData;
			n?.uGIEnabled && (n.uGIEnabled.value = 0);
		}
		setGIDebug(e) {
			for (let t of [this.materialWorld, this.materialTransparentWorld]) {
				let n = t?.userData;
				n?.uGIDebugView && (n.uGIDebugView.value = +!!e);
			}
		}
		setHasDamage(e) {
			let t = +!!e;
			this.materialWorld?.userData?.uHasDamage &&
				(this.materialWorld.userData.uHasDamage.value = t),
				this.materialTransparentWorld?.userData?.uHasDamage &&
					(this.materialTransparentWorld.userData.uHasDamage.value = t);
		}
	})(),
	kR = class {
		position;
		rotation;
		duration;
		constructor(e, t, n = 1) {
			(this.position = e),
				(this.rotation = t instanceof wn ? new Wn().setFromEuler(t) : t),
				(this.duration = n);
		}
	},
	AR = class {
		totalTime = 0;
		keyFrames;
		cumulativeTime = [];
		obj;
		constructor(e, t) {
			(this.keyFrames = e), (this.obj = t);
			for (let t of e)
				this.cumulativeTime.push(this.totalTime),
					(this.totalTime += t.duration);
		}
		update(e) {
			let t = e * this.totalTime,
				n = 0;
			for (; n < this.keyFrames.length; n++) {
				let e = this.keyFrames[n].duration;
				if (t <= e) break;
				t -= e;
			}
			let r = n + 1 >= this.keyFrames.length ? 0 : n + 1,
				i = this.keyFrames[n],
				a = this.keyFrames[r],
				o = t / i.duration;
			this.obj.position.lerpVectors(i.position, a.position, o),
				this.obj.quaternion.slerpQuaternions(i.rotation, a.rotation, o);
		}
	},
	jR = new (class {
		fireMesh;
		camera = new mr(75, window.innerWidth / window.innerHeight, 0.01, 1e7);
		scene = new gr();
		constructor() {
			this.scene.add(this.camera);
			let e = new Yn(16777215, 3);
			this.scene.add(e);
		}
	})(),
	QPe = r({ default: () => JR }),
	MR = new E(),
	NR = new Wn(),
	$Pe = 1,
	eFe = 0.7,
	tFe = 0.35,
	nFe = 0.25,
	rFe = 0.08,
	iFe = 0.12,
	PR = new wn(),
	aFe = new Wn(),
	oFe = new Sr(1, 0.5, 0.5),
	sFe = new Sr(1, 1, 1),
	FR = new E(1.357, -0.958, -1.642),
	IR = new Wn().setFromEuler(new wn(-0.463, -1.565, 0)),
	cFe = new E(0.696, 0.894, -0.405),
	lFe = new Wn().setFromEuler(new wn(-1.67, 0.36, 1.467)),
	uFe = new E(0.15, -0.55, -2.5),
	dFe = new Wn().setFromEuler(new wn(0.1, -1.15, 0.35)),
	fFe = new E(0.9, -2.35, -1.2),
	pFe = new Wn().setFromEuler(new wn(-0.5, -1.4, 0.2)),
	LR = new E(1.114, -2.674, -2.409),
	RR = new Wn().setFromEuler(new wn(-0.055, 0.775, 0.037)),
	zR = new kR(MR, NR, 1),
	BR = new kR(new E(-1.595, 1.555, -1.925), new wn(-0.77, -0.079, 0.267), 2),
	VR = new kR(new E(-1.639, 0.806, -2.453), new wn(-0.955, 0, 0.406), 3),
	mFe = new kR(MR, NR, 2),
	hFe = new kR(new E(1.14, 0.31, 0), new wn(0, 0.03, -0.41)),
	gFe = new kR(new E(-1.19, -0.01, 0), new wn(0.09, 0.83, -0.76)),
	_Fe = new kR(MR, NR, 2),
	vFe = new kR(new E(-2.92, -1.22, 0), new wn(-0.05, 0.01, 0.82)),
	yFe = new kR(new E(-0.14, -0.82, -0.17), new wn(-0.6, -0.11, 0.98)),
	bFe = new kR(MR, NR),
	xFe = new kR(new E(0, -0.17, 0), new wn(-0.13, -0.02, 0.11)),
	SFe = new kR(new E(-0.47, -0.11, -1.27), new wn(-0.51, 0.01, 0.61)),
	CFe = new kR(MR, NR),
	wFe = new kR(new E(-0.09, 1, 0.6), new wn(0, 0, 0)),
	TFe = new kR(new E(-1.595, 1.555, -1.925), new wn(-0.77, -0.079, 0.267)),
	EFe = new kR(new E(-1.639, 0.806, -2.453), new wn(-0.955, 0, 0.406)),
	HR = new E(1.199, -1.1, -1.379),
	UR = new Wn().setFromEuler(new wn(-2.999, 0.968, -3.109)),
	DFe = (e) => new E(-e.x, e.y, e.z),
	OFe = (e) => new Wn(e.x, -e.y, -e.z, e.w),
	WR = (e) => new kR(DFe(e.position), OFe(e.rotation), e.duration),
	kFe = new E(0.8, -0.85, -1),
	AFe = new Wn().setFromEuler(new wn(2.83, -0.54, 0.47)),
	jFe = new kR(MR, NR, 1),
	MFe = new kR(new E(-0.24, -0.32, -0.44), new wn(0, 0.01, 0.5), 2),
	NFe = new kR(new E(-0.34, -0.62, -0.62), new wn(-0.02, 0.2, 0.74)),
	PFe = new kR(new E(-0.82, -1.04, -1.12), new wn(-0.41, -0.27, 1.05), 4),
	GR = new kR(new E(0.567, -0.958, -1.642), new wn(-0.024, -0.024, 0.307), 1),
	KR = new kR(new E(0.567, -1.658, -1.642), new wn(-0.024, -0.024, 0.307), 2),
	FFe = WR(zR),
	IFe = WR(BR),
	LFe = WR(VR),
	RFe = WR(GR),
	zFe = WR(KR);
function qR() {
	return Z.spectateTargetEntity() ?? Z;
}
var JR = new (class extends An {
		item = new An();
		offHandSwing = new An();
		offHandGroup = new An();
		offHandMesh = new Dn();
		offHandTesr;
		offHandCurrentItem = null;
		lastOffHandPunch = 0;
		prevOffHandCharge = 0;
		offHandPunch = new AR([FFe, IFe, LFe], this.offHandSwing);
		offHandEat = new AR([RFe, zFe], this.offHandSwing);
		bobX = 0;
		bobY = 0;
		fireGroup = new An();
		suffocationGroup = new Dn();
		lastSuffocationBlock;
		mesh = new Dn();
		tesr;
		rightArm;
		armSkin;
		armSkinReady = !1;
		leftArm;
		lastPunch = 0;
		rightArmPunch = new AR([jFe, MFe, NFe, PFe], this);
		itemPunch = new AR([zR, BR, VR], this);
		eat = new AR([GR, KR], this);
		sword = [new AR([mFe, hFe, gFe], this), new AR([_Fe, vFe, yFe], this)];
		swordVariation = 0;
		shovel = new AR([bFe, xFe, SFe], this);
		axe = new AR([CFe, wFe, TFe, EFe], this);
		cancelAnimation = !1;
		currentActiveItem;
		prevCast = !1;
		prevCharge = null;
		prevCompassFrame = -1;
		prevClockFrame = -1;
		swingLength = Vw(0);
		constructor() {
			super(),
				jR.camera.add(this),
				jR.camera.add(this.fireGroup),
				jR.camera.add(this.suffocationGroup),
				this.add(this.item),
				this.offHandSwing.scale.set(-1, 1, 1),
				this.offHandSwing.add(this.offHandGroup),
				jR.camera.add(this.offHandSwing);
		}
		updateOffHandItem(e, t) {
			let n = t ? null : e.getOffhandItem?.();
			if (!n) {
				(this.offHandSwing.visible = !1),
					this.offHandTesr && (this.offHandTesr.visible = !1),
					(this.offHandCurrentItem = null);
				return;
			}
			this.offHandSwing.visible = !0;
			let r = n.item,
				i = r.isItemBlock() && r.block.getRenderType() === Yp.TESR,
				a = e.itemInUse != null && e.itemInUseHand === Dh.OFF_HAND;
			if (
				a &&
				((e.twvtkDgs() && r instanceof Yd) ||
					(n.getItemUseAction() == Bu.DRINK && r instanceof u_))
			) {
				this.offHandGroup.position.copy(MR),
					this.offHandGroup.quaternion.copy(NR);
				let t =
					e === Z ? performance.now() - Z.lastItemUseTime : performance.now();
				this.offHandEat.update(Math.sin(t / 100) * 0.5 + 0.5);
			} else {
				i
					? (this.offHandGroup.position.copy(HR),
						this.offHandGroup.quaternion.copy(UR))
					: r.drawAsBlock() || r instanceof Xg
						? (this.offHandGroup.position.copy(LR),
							this.offHandGroup.quaternion.copy(RR))
						: (this.offHandGroup.position.copy(FR),
							this.offHandGroup.quaternion.copy(IR)),
					(this.offHandGroup.position.x += this.bobX),
					(this.offHandGroup.position.y += this.bobY);
				let e = (Date.now() - this.lastOffHandPunch) / 250;
				e <= 1
					? this.offHandPunch.update(e)
					: (this.offHandSwing.position.copy(MR),
						this.offHandSwing.quaternion.copy(NR));
			}
			let o = a ? n.getMaxItemUseDuration() - e.nHNYAFWqnPSTTtFLR() : 0;
			if (n.equals(this.offHandCurrentItem) && o === this.prevOffHandCharge)
				return;
			(this.offHandCurrentItem = n.clone()), (this.prevOffHandCharge = o);
			let s = r.drawAsBlock() || r instanceof Xg ? 1.44 : 2;
			(this.offHandMesh.visible = !0),
				(this.offHandTesr &&=
					(this.offHandGroup.remove(this.offHandTesr),
					this.offHandTesr.dispose(),
					void 0)),
				i
					? ((this.offHandTesr = JL.getTileEntityMesh(r.block)),
						this.offHandTesr &&
							((this.offHandTesr.visible = !0),
							this.offHandGroup.add(this.offHandTesr)),
						(this.offHandMesh.visible = !1))
					: r.equals(W.bow)
						? a && o >= 18
							? new MF(Cg.BOW_TEXTURES[3], s, this.offHandMesh, n.hasEffect())
							: a && o > 13
								? new MF(Cg.BOW_TEXTURES[2], s, this.offHandMesh, n.hasEffect())
								: a && o > 0
									? new MF(
											Cg.BOW_TEXTURES[1],
											s,
											this.offHandMesh,
											n.hasEffect(),
										)
									: new MF(
											Cg.BOW_TEXTURES[0],
											s,
											this.offHandMesh,
											n.hasEffect(),
										)
						: new MF(n, s, this.offHandMesh, n.hasEffect()),
				this.offHandMesh instanceof vn &&
					this.offHandGroup.add(this.offHandMesh);
		}
		getSpriteMesh(e) {
			let t = Y.materialTransparent.clone(),
				n = [],
				r = [],
				i = [],
				a = [],
				o = [],
				s = eN(e),
				{ dir: c, corners: l } = Ex.faces[5],
				u = n.length / 3;
			for (let { pos: e, uv: t } of l) {
				n.push(e[0], e[1], e[2]), r.push(...c), o.push(255, 255, 255, 255);
				let a = s.x + t[0],
					l = s.y + 1 - t[1];
				i.push((a * 16) / CM, 1 - (l * 16) / wM);
			}
			return (
				a.push(u, u + 1, u + 2, u + 2, u + 1, u + 3),
				new Dn(
					J.setGeometry({
						positions: n,
						normals: r,
						uvs: i,
						indices: a,
						colors: o,
					}),
					t,
				)
			);
		}
		updateSpriteUV(e, t, n = 0) {
			let r = eN(e),
				i = t.geometry.attributes.uv;
			i.needsUpdate = !0;
			let a = 0,
				{ corners: o } = Ex.faces[5];
			for (let { uv: e } of o) {
				let t = r.x + e[0],
					o = r.y + 1 - e[1] + n;
				(i.array[a] = (t * 16) / CM),
					(i.array[a + 1] = 1 - (o * 16) / wM),
					(a += 2);
			}
		}
		initFireMesh() {
			let e = 0.6,
				t = this.getSpriteMesh(`fire_0`);
			t.position.set(e, -1, -0.8);
			let n = new An();
			n.rotation.set(0, 0.15 + Math.PI / 2, 0), n.add(t);
			let r = this.getSpriteMesh(`fire_0`),
				i = new An();
			r.position.set(e, -1, -0.2),
				i.rotation.set(0, -0.15 + Math.PI / 2, 0),
				i.add(r),
				this.fireGroup.add(n, i);
		}
		initSuffocationMesh() {
			let e = this.getSpriteMesh(`stone`),
				t = 0.4;
			(e.material.color = new Sr(t, t, t)),
				e.position.set(0.25, -0.5, -0.5),
				this.suffocationGroup.add(e),
				(this.suffocationGroup.rotation.y = Math.PI / 2);
		}
		updateFireGraphics() {
			if (this.fireGroup.children.length == 0) {
				if (!Y.materialTransparent) return;
				this.initFireMesh();
			}
			let e = qR();
			if (e.fire > 0 && e.mode.isSurvival() && Z.perspective == 0)
				this.fireGroup.visible = !0;
			else {
				this.fireGroup.visible = !1;
				return;
			}
			let t = Math.floor((Date.now() / 25) % 32);
			for (let e of this.fireGroup.children) {
				let n = e.children[0];
				this.updateSpriteUV(`fire_0`, n, t);
			}
		}
		updateSuffocationGraphics() {
			if (
				Z.mode.isSpectator() ||
				Z.isSpectatingOtherPlayer() ||
				Z.perspective != 0
			) {
				this.suffocationGroup.visible = !1;
				return;
			}
			if (this.suffocationGroup.children.length == 0) {
				if (!Y.materialTransparent) return;
				this.initSuffocationMesh();
			}
			if (Z.headInBlock) {
				if (
					((this.suffocationGroup.visible = !0),
					!this.lastSuffocationBlock ||
						!Z.headInBlock.equals(this.lastSuffocationBlock))
				) {
					this.lastSuffocationBlock = Z.headInBlock;
					let e = Z.headInBlock.getModelCached(
							Z.headInBlock.defaultState,
						).faceTextures,
						t = e ? e[2] : Z.headInBlock.name;
					this.updateSpriteUV(t, this.suffocationGroup.children[0]);
				}
			} else this.suffocationGroup.visible = !1;
		}
		swingArm(e = Dh.MAIN_HAND) {
			if (e === Dh.OFF_HAND) {
				this.lastOffHandPunch = Date.now();
				return;
			}
			this.cancelAnimation &&
				((this.lastPunch = Date.now()),
				(this.swordVariation = (this.swordVariation + 1) % 2));
		}
		applyWeaponRecoil() {
			this.position.copy(MR), this.quaternion.copy(NR);
			let { pitch: e, yaw: t } = OP.recoilViewOffset();
			(Math.abs(e) < 1e-6 && Math.abs(t) < 1e-6) ||
				((this.item.position.x += -t * iFe),
				(this.item.position.y += e * rFe),
				(this.item.position.z += e * nFe),
				PR.set(e * $Pe, -t * eFe, t * tFe),
				this.item.quaternion.premultiply(aFe.setFromEuler(PR)));
		}
		updateArmAnimation() {
			let e = qR(),
				t = e.getActiveItemStack();
			if (t) {
				let e = t.item;
				e.isItemBlock() && e.block.getRenderType() === Yp.TESR
					? (this.item.position.copy(HR), this.item.quaternion.copy(UR))
					: e.drawAsBlock() || e instanceof Xg
						? (this.item.position.copy(LR), this.item.quaternion.copy(RR))
						: (this.item.position.copy(FR), this.item.quaternion.copy(IR));
			}
			e !== Z && e.punching && this.swingArm();
			let n = (Date.now() - this.lastPunch) / 250;
			if (
				e.itemInUse &&
				t &&
				((e.twvtkDgs() && t.item instanceof Yd) ||
					(t.getItemUseAction() == Bu.DRINK && t.item instanceof u_))
			) {
				let t =
						e === Z ? performance.now() - Z.lastItemUseTime : performance.now(),
					n = Math.sin(t / 100) * 0.5 + 0.5;
				this.eat.update(n),
					this.item.position.copy(MR),
					this.item.quaternion.copy(NR);
			} else if (e.isBlocking())
				this.position.copy(cFe), this.quaternion.copy(lFe);
			else if (e.isSpearCharging()) {
				let n =
					t?.item instanceof o_
						? t.item.chargeStage(e.PWgiapTRXTyefRLgkkcx())
						: `engaged`;
				n === `disengaged`
					? (this.position.copy(fFe), this.quaternion.copy(pFe))
					: (this.position.copy(uFe),
						this.quaternion.copy(dFe),
						n === `tired` &&
							(this.position.x += Math.sin(Date.now() / 45) * 0.07));
			} else
				(e === Z ? t?.item.getWeaponConfig() : null) == null
					? n <= 1
						? t
							? t.item instanceof jf
								? this.itemPunch.update(n)
								: t.item instanceof qg
									? (this.itemPunch.update(n), (this.cancelAnimation = !1))
									: t.item instanceof yp
										? this.itemPunch.update(n)
										: t.item instanceof $g
											? (this.shovel.update(n), (this.cancelAnimation = !1))
											: this.itemPunch.update(n)
							: this.rightArmPunch.update(n)
						: (this.position.copy(MR),
							this.quaternion.copy(NR),
							(this.cancelAnimation = !0))
					: (this.applyWeaponRecoil(), (this.cancelAnimation = !0));
			let r = $.world.getPlayerById(e.id);
			if (r && T.bobbing.value) {
				e.onGround
					? (this.swingLength.value = 0.04)
					: (this.swingLength.value = 0);
				let t = r.limbSwing - r.limbSwingAmount * (1 - r.getPartialTicks()),
					n = r.mesh.YCSIBRWPlEZNLxo(),
					i = 0.8,
					a = Math.sin(t * i) * n * this.swingLength.value,
					o =
						Math.cos((t * i) / 2 + (3 * Math.PI) / 2) *
						n *
						this.swingLength.value;
				(this.item.position.y += a),
					(this.item.position.x += o),
					(this.rightArm.position.y -= a),
					(this.rightArm.position.x += o),
					(this.bobX = o),
					(this.bobY = a);
			} else (this.bobX = 0), (this.bobY = 0);
		}
		invalidateHeldItem() {
			this.currentActiveItem = null;
		}
		update(e) {
			let t = qR(),
				n = t === Z ? Z.QkHIUCWQVFdPos() : t.mesh;
			if (!n || !n.model) return;
			let r = n.model.skin,
				i = Y.skinManager.hasSkin(r);
			(!this.rightArm ||
				e ||
				this.armSkin !== r ||
				(i && !this.armSkinReady)) &&
				(this.remove(this.rightArm),
				(this.rightArm = n.model.initMesh(`rightArm`)),
				this.add(this.rightArm),
				(this.armSkin = r),
				(this.armSkinReady = i),
				jM.attach(this)),
				this.leftArm,
				this.rightArm.position.copy(kFe),
				this.rightArm.quaternion.copy(AFe);
			let a = t.hurtTime > 0 || t.deathTime > 0,
				o = this.rightArm.material;
			o?.color && o.color.copy(a ? oFe : sFe),
				this.updateFireGraphics(),
				this.updateSuffocationGraphics(),
				this.updateArmAnimation(),
				jM.setOnceAndOverride();
			let s =
				(t === Z && Z.mode.isSpectator()) ||
				T.f1Mode.value ||
				ml.hideHud ||
				Z.perspective !== 0 ||
				t.getHealth() <= 0;
			if ((this.updateOffHandItem(t, s), s)) {
				(this.rightArm.visible = !1), (this.item.visible = !1);
				return;
			}
			if (!t.getActiveItemStack()) {
				(this.item.visible = !1),
					(this.rightArm.visible = !0),
					(this.currentActiveItem = null);
				return;
			}
			let c = t.getActiveItemStack(),
				l = c.item;
			(this.rightArm.visible = !1), (this.item.visible = !0);
			let u = c.getMaxItemUseDuration() - t.nHNYAFWqnPSTTtFLR(),
				d = $.world.entities.get(t.id),
				f = l.equals(W.fishing_rod) && d instanceof pg && d.fishEntity != null,
				p = l instanceof __ ? AM.frameFor(c) : -1,
				m = l instanceof g_ ? kM.frame() : -1;
			if (
				c.equals(this.currentActiveItem) &&
				u == this.prevCharge &&
				f === this.prevCast &&
				p === this.prevCompassFrame &&
				m === this.prevClockFrame
			)
				return;
			(this.prevCharge = u),
				(this.prevCast = f),
				(this.prevCompassFrame = p),
				(this.prevClockFrame = m),
				(this.currentActiveItem = c.clone());
			let h;
			(h = l.drawAsBlock() || l instanceof Xg ? 1.44 : 2),
				(this.mesh.visible = !0),
				(this.tesr &&=
					(this.item.remove(this.tesr), this.tesr.dispose(), void 0)),
				l.isItemBlock() && l.block.getRenderType() === Yp.TESR
					? ((this.tesr = JL.getTileEntityMesh(l.block)),
						this.tesr && (this.tesr.visible = !0),
						(this.mesh.visible = !1))
					: l.equals(W.bow)
						? t.FHCZqNmzuioa()
							? u >= 18
								? new MF(Cg.BOW_TEXTURES[3], h, this.mesh, c.hasEffect())
								: u > 13
									? new MF(Cg.BOW_TEXTURES[2], h, this.mesh, c.hasEffect())
									: u > 0 &&
										new MF(Cg.BOW_TEXTURES[1], h, this.mesh, c.hasEffect())
							: new MF(Cg.BOW_TEXTURES[0], h, this.mesh, c.hasEffect())
						: f
							? new MF(Ug.CAST_TEXTURE, h, this.mesh, c.hasEffect())
							: new MF(c, h, this.mesh, c.hasEffect()),
				(this.mesh.rotation.z = l instanceof Ug ? -Math.PI / 4 : 0),
				this.mesh instanceof vn && this.item.add(this.mesh),
				this.tesr instanceof vn && this.item.add(this.tesr);
		}
	})(),
	YR = (function (e) {
		return (
			(e[(e.START_DESTROY_BLOCK = 0)] = `START_DESTROY_BLOCK`),
			(e[(e.ABORT_DESTROY_BLOCK = 1)] = `ABORT_DESTROY_BLOCK`),
			(e[(e.STOP_DESTROY_BLOCK = 2)] = `STOP_DESTROY_BLOCK`),
			(e[(e.DROP_ALL_ITEMS = 3)] = `DROP_ALL_ITEMS`),
			(e[(e.DROP_ITEM = 4)] = `DROP_ITEM`),
			(e[(e.RELEASE_USE_ITEM = 5)] = `RELEASE_USE_ITEM`),
			(e[(e.SWAP_ITEM_WITH_OFFHAND = 6)] = `SWAP_ITEM_WITH_OFFHAND`),
			(e[(e.PICK_BLOCK = 7)] = `PICK_BLOCK`),
			e
		);
	})({});
j.util.setEnumType(YR, `PBAction`, [
	{ no: 0, name: `START_DESTROY_BLOCK` },
	{ no: 1, name: `ABORT_DESTROY_BLOCK` },
	{ no: 2, name: `STOP_DESTROY_BLOCK` },
	{ no: 3, name: `DROP_ALL_ITEMS` },
	{ no: 4, name: `DROP_ITEM` },
	{ no: 5, name: `RELEASE_USE_ITEM` },
	{ no: 6, name: `SWAP_ITEM_WITH_OFFHAND` },
	{ no: 7, name: `PICK_BLOCK` },
]);
var XR = (function (e) {
	return (
		(e[(e.UNDEFINED_FACE = 0)] = `UNDEFINED_FACE`),
		(e[(e.DOWN = 1)] = `DOWN`),
		(e[(e.UP = 2)] = `UP`),
		(e[(e.NORTH = 3)] = `NORTH`),
		(e[(e.SOUTH = 4)] = `SOUTH`),
		(e[(e.WEST = 5)] = `WEST`),
		(e[(e.EAST = 6)] = `EAST`),
		e
	);
})({});
j.util.setEnumType(XR, `PBEnumFacing`, [
	{ no: 0, name: `UNDEFINED_FACE` },
	{ no: 1, name: `DOWN` },
	{ no: 2, name: `UP` },
	{ no: 3, name: `NORTH` },
	{ no: 4, name: `SOUTH` },
	{ no: 5, name: `WEST` },
	{ no: 6, name: `EAST` },
]);
var ZR = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketBreakBlock`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `location`, kind: `message`, T: of },
				{ no: 2, name: `start`, kind: `scalar`, T: 8, opt: !0 },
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
	QR = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketClick`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `location`, kind: `message`, T: of, opt: !0 },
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
	$R = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketPlaceBlock`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `positionIn`, kind: `message`, T: of },
				{ no: 2, name: `side`, kind: `enum`, T: j.getEnumType(XR) },
				{ no: 4, name: `hitX`, kind: `scalar`, T: 2 },
				{ no: 5, name: `hitY`, kind: `scalar`, T: 2 },
				{ no: 6, name: `hitZ`, kind: `scalar`, T: 2 },
				{ no: 7, name: `hand`, kind: `scalar`, T: 5, opt: !0 },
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
	ez = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketUseItem`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `initial_press`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 2, name: `button`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `hand`, kind: `scalar`, T: 5, opt: !0 },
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
	tz = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketClickWindow`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 5 },
				{ no: 2, name: `slotId`, kind: `scalar`, T: 5 },
				{ no: 4, name: `button`, kind: `scalar`, T: 5 },
				{ no: 5, name: `mode`, kind: `scalar`, T: 5 },
				{ no: 6, name: `itemStack`, kind: `message`, T: $d },
				{ no: 7, name: `transactionId`, kind: `scalar`, T: 5 },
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
	nz = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketPlayerAction`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `position`, kind: `message`, T: of },
				{ no: 2, name: `facing`, kind: `enum`, T: j.getEnumType(XR) },
				{ no: 3, name: `action`, kind: `enum`, T: j.getEnumType(YR) },
				{ no: 4, name: `slot`, kind: `scalar`, T: 13, opt: !0 },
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
	rz = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketUseEntity`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `action`, kind: `enum`, T: j.getEnumType(iz) },
				{ no: 3, name: `hitVec`, kind: `message`, T: uf, opt: !0 },
				{ no: 4, name: `yaw`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `pitch`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 6, name: `sequence`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 7, name: `hand`, kind: `scalar`, T: 5, opt: !0 },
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
	iz = (function (e) {
		return (
			(e[(e.INTERACT = 0)] = `INTERACT`),
			(e[(e.ATTACK = 1)] = `ATTACK`),
			(e[(e.INTERACT_AT = 2)] = `INTERACT_AT`),
			e
		);
	})({});
j.util.setEnumType(iz, `SPacketUseEntity.Action`, [
	{ no: 0, name: `INTERACT` },
	{ no: 1, name: `ATTACK` },
	{ no: 2, name: `INTERACT_AT` },
]);
function BFe(e, t, n) {
	let r = t != null && t.stackSize > 0;
	return n
		? e != null &&
			e.item.getItemUseAction(e) === Bu.BLOCK &&
			r &&
			(t.item.isFishingRod() || VFe(t))
			? Dh.OFF_HAND
			: Dh.MAIN_HAND
		: r
			? Dh.OFF_HAND
			: Dh.MAIN_HAND;
}
function VFe(e) {
	return Bh(e.item) != null;
}
var az = { heat: 0, lastShotMs: 0, aiming: !1, adsFovMul: 1, reticleSpread: 0 },
	oz = (function (e) {
		return (
			(e.EGGWARS_GENERAL = `Item Shop`),
			(e.EGGWARS_UPGRADE = `Upgrade Shop`),
			(e.EGGWARS_TEAM_SELECT = `Team Select`),
			(e.SKYWARS_KIT = `Skywars Kit`),
			(e.KITPVP = `KitPvP Kit`),
			(e.SPECTATE = `Spectate Player`),
			(e.EGGHEIST_BOOSTS = `Egg Boosts`),
			e
		);
	})({}),
	HFe = oz.SPECTATE;
function UFe(e) {
	return e != null && e.item.equals(W.compass) && e.getDisplayName() === HFe;
}
var WFe = 0.6,
	GFe = 2.5 * 2.5,
	KFe = 0.1,
	sz = new (class {
		looked = !1;
		moved = !1;
		jumped = !1;
		broke = !1;
		placed = !1;
		openedInventory = !1;
		openedShop = !1;
		openedTeamSelect = !1;
		openedKitSelect = !1;
		openedChest = !1;
		collected = !1;
		bought = !1;
		shopOpen = !1;
		yaw0 = null;
		pitch0 = 0;
		x0 = 0;
		z0 = 0;
		wasOnGround = !0;
		constructor() {
			hc(this);
		}
		beginRun() {
			(this.looked = !1),
				(this.moved = !1),
				(this.jumped = !1),
				(this.broke = !1),
				(this.placed = !1),
				(this.openedInventory = !1),
				(this.openedShop = !1),
				(this.openedTeamSelect = !1),
				(this.openedKitSelect = !1),
				(this.openedChest = !1),
				(this.collected = !1),
				(this.bought = !1),
				(this.shopOpen = !1),
				(this.yaw0 = null);
		}
		markBroke() {
			this.broke = !0;
		}
		markPlaced() {
			this.placed = !0;
		}
		markInventoryOpened() {
			this.openedInventory = !0;
		}
		markOpenedShop() {
			this.openedShop = !0;
		}
		markOpenedTeamSelect() {
			this.openedTeamSelect = !0;
		}
		markOpenedKitSelect() {
			this.openedKitSelect = !0;
		}
		markOpenedChest() {
			this.openedChest = !0;
		}
		markCollected() {
			this.collected = !0;
		}
		setShopOpen(e) {
			this.shopOpen = e;
		}
		markBought() {
			this.shopOpen && (this.bought = !0);
		}
		sampleMovement(e) {
			if (this.yaw0 === null) {
				(this.yaw0 = e.yaw),
					(this.pitch0 = e.pitch),
					(this.x0 = e.x),
					(this.z0 = e.z),
					(this.wasOnGround = e.onGround);
				return;
			}
			if (
				(!this.looked &&
					Math.abs(e.yaw - this.yaw0) + Math.abs(e.pitch - this.pitch0) > WFe &&
					(this.looked = !0),
				!this.moved)
			) {
				let t = e.x - this.x0,
					n = e.z - this.z0;
				t * t + n * n > GFe && (this.moved = !0);
			}
			!this.jumped &&
				(e.flying || (this.wasOnGround && !e.onGround && e.motionY > KFe)) &&
				(this.jumped = !0),
				(this.wasOnGround = e.onGround);
		}
	})(),
	qFe = 1e3,
	cz = [];
function lz(e) {
	let t = e - qFe;
	for (; cz.length && cz[0] < t; ) cz.shift();
}
function uz() {
	let e = performance.now();
	cz.push(e), lz(e);
}
function JFe() {
	return lz(performance.now()), cz.length;
}
var dz = 0,
	fz = 0;
document.addEventListener(`wheel`, function (e) {
	if (!$.inGame()) return;
	let t = (e.wheelDelta ?? 0) / 120;
	Math.sign(t) != fz && (dz = 0), (dz += t), (fz = Math.sign(t));
	let n = 0,
		r = 50 / T.scrollSensitivity.value;
	if (
		(dz > r ? ((n = 1), (dz = 0)) : dz < -r && ((n = -1), (dz = 0)),
		!Q.isActive())
	)
		return;
	let i = T.invertScroll.value ? 1 : -1;
	if (
		(/^((?!chrome|android).)*safari/i.test(navigator.userAgent) &&
			Ou(`shift`) &&
			(i *= -1),
		T.enableZoom.value)
	) {
		T.zoomLevel.value = T.zoomLevel.value + n * (i < 0 ? 0.2 : -0.2);
		return;
	}
	Z.isSpectatingOtherPlayer() ||
		(n * i > 0
			? ((Z.inventory.currentItem += 1),
				Z.inventory.currentItem > 8 && (Z.inventory.currentItem = 0))
			: n * i < 0 &&
				(--Z.inventory.currentItem,
				Z.inventory.currentItem < 0 && (Z.inventory.currentItem = 8)),
		($.info.selectedSlot = Z.inventory.currentItem));
});
var pz = Vw({ x: window.innerWidth / 2, y: window.innerHeight / 2 }, 10),
	mz = { x: 0, y: 0 };
(pz.event = -1),
	document.addEventListener(`mousemove`, (e) => {
		(pz.x = e.pageX),
			(pz.y = e.pageY),
			(mz.x = e.pageX),
			(mz.y = e.pageY),
			dY?.currentScreen?.handleMouseInput(!0);
	});
function hz(e) {
	switch (e) {
		case 1:
			vJ.leftClick(), (pz.event = 0);
			break;
		case 2:
			vJ.DsOVCcAvwmq(), (pz.event = 2);
			break;
		case 3:
			(pz.event = 1),
				uz(),
				(vJ.rightClick = !0),
				(vJ.rightClickInitial = !0),
				vJ.rightClickMouse();
			break;
	}
}
function gz(e) {
	switch (e) {
		case 1:
			vJ.leftClick(!0);
			break;
		case 2:
			vJ.DsOVCcAvwmq(!0);
			break;
		case 3:
			(vJ.rightClick = !1),
				(vJ.rightClickInitial = !1),
				Z.isUsingItem() && vJ.onStoppedUsingItem(Z);
			break;
	}
}
document.addEventListener(`mousedown`, (e) => {
	!Q.isActive() ||
		Q.isMobile ||
		(e.which === 2 && e.preventDefault(),
		hz(e.which),
		dY.currentScreen?.handleMouseInput());
}),
	document.addEventListener(`mouseup`, (e) => {
		$.inGame() &&
			(Q.isMobile ||
				(gz(e.which),
				dY.currentScreen?.handleMouseInput(!1, !0),
				(pz.event = -1)));
	}),
	document.addEventListener(`contextmenu`, (e) => e.preventDefault());
var _z = e(gt());
function vz() {
	return (
		(vz = Object.assign
			? Object.assign.bind()
			: function (e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
					}
					return e;
				}),
		vz.apply(null, arguments)
	);
}
var yz;
(function (e) {
	(e.Pop = `POP`), (e.Push = `PUSH`), (e.Replace = `REPLACE`);
})((yz ||= {}));
function YFe(e) {
	e === void 0 && (e = {});
	let { initialEntries: t = [`/`], initialIndex: n, v5Compat: r = !1 } = e,
		i;
	i = t.map((e, t) =>
		u(e, typeof e == `string` ? null : e.state, t === 0 ? `default` : void 0),
	);
	let a = c(n ?? i.length - 1),
		o = yz.Pop,
		s = null;
	function c(e) {
		return Math.min(Math.max(e, 0), i.length - 1);
	}
	function l() {
		return i[a];
	}
	function u(e, t, n) {
		t === void 0 && (t = null);
		let r = ZFe(i ? l().pathname : `/`, e, t, n);
		return (
			xz(
				r.pathname.charAt(0) === `/`,
				`relative pathnames are not supported in memory history: ` +
					JSON.stringify(e),
			),
			r
		);
	}
	function d(e) {
		return typeof e == `string` ? e : Sz(e);
	}
	return {
		get index() {
			return a;
		},
		get action() {
			return o;
		},
		get location() {
			return l();
		},
		createHref: d,
		createURL(e) {
			return new URL(d(e), `http://localhost`);
		},
		encodeLocation(e) {
			let t = typeof e == `string` ? Cz(e) : e;
			return {
				pathname: t.pathname || ``,
				search: t.search || ``,
				hash: t.hash || ``,
			};
		},
		push(e, t) {
			o = yz.Push;
			let n = u(e, t);
			(a += 1),
				i.splice(a, i.length, n),
				r && s && s({ action: o, location: n, delta: 1 });
		},
		replace(e, t) {
			o = yz.Replace;
			let n = u(e, t);
			(i[a] = n), r && s && s({ action: o, location: n, delta: 0 });
		},
		go(e) {
			o = yz.Pop;
			let t = c(a + e),
				n = i[t];
			(a = t), s && s({ action: o, location: n, delta: e });
		},
		listen(e) {
			return (
				(s = e),
				() => {
					s = null;
				}
			);
		},
	};
}
function bz(e, t) {
	if (e === !1 || e == null) throw Error(t);
}
function xz(e, t) {
	if (!e) {
		typeof console < `u` && console.warn(t);
		try {
			throw Error(t);
		} catch {}
	}
}
function XFe() {
	return Math.random().toString(36).substr(2, 8);
}
function ZFe(e, t, n, r) {
	return (
		n === void 0 && (n = null),
		vz(
			{ pathname: typeof e == `string` ? e : e.pathname, search: ``, hash: `` },
			typeof t == `string` ? Cz(t) : t,
			{ state: n, key: (t && t.key) || r || XFe() },
		)
	);
}
function Sz(e) {
	let { pathname: t = `/`, search: n = ``, hash: r = `` } = e;
	return (
		n && n !== `?` && (t += n.charAt(0) === `?` ? n : `?` + n),
		r && r !== `#` && (t += r.charAt(0) === `#` ? r : `#` + r),
		t
	);
}
function Cz(e) {
	let t = {};
	if (e) {
		let n = e.indexOf(`#`);
		n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
		let r = e.indexOf(`?`);
		r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
			e && (t.pathname = e);
	}
	return t;
}
var QFe;
(function (e) {
	(e.data = `data`),
		(e.deferred = `deferred`),
		(e.redirect = `redirect`),
		(e.error = `error`);
})((QFe ||= {}));
function $Fe(e, t, n) {
	return n === void 0 && (n = `/`), eIe(e, t, n, !1);
}
function eIe(e, t, n, r) {
	let i = Oz((typeof t == `string` ? Cz(t) : t).pathname || `/`, n);
	if (i == null) return null;
	let a = wz(e);
	tIe(a);
	let o = null,
		s = fIe(i);
	for (let e = 0; o == null && e < a.length; ++e) o = uIe(a[e], s, r);
	return o;
}
function wz(e, t, n, r) {
	t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = ``);
	let i = (e, i, a) => {
		let o = {
			relativePath: a === void 0 ? e.path || `` : a,
			caseSensitive: e.caseSensitive === !0,
			childrenIndex: i,
			route: e,
		};
		o.relativePath.startsWith(`/`) &&
			(bz(
				o.relativePath.startsWith(r),
				`Absolute route path "` +
					o.relativePath +
					`" nested under path ` +
					(`"` + r + `" is not valid. An absolute child route path `) +
					`must start with the combined path of all its parent routes.`,
			),
			(o.relativePath = o.relativePath.slice(r.length)));
		let s = Pz([r, o.relativePath]),
			c = n.concat(o);
		e.children &&
			e.children.length > 0 &&
			(bz(
				e.index !== !0,
				`Index routes must not have child routes. Please remove ` +
					(`all child routes from route path "` + s + `".`),
			),
			wz(e.children, t, c, s)),
			!(e.path == null && !e.index) &&
				t.push({ path: s, score: cIe(s, e.index), routesMeta: c });
	};
	return (
		e.forEach((e, t) => {
			var n;
			if (e.path === `` || !((n = e.path) != null && n.includes(`?`))) i(e, t);
			else for (let n of Tz(e.path)) i(e, t, n);
		}),
		t
	);
}
function Tz(e) {
	let t = e.split(`/`);
	if (t.length === 0) return [];
	let [n, ...r] = t,
		i = n.endsWith(`?`),
		a = n.replace(/\?$/, ``);
	if (r.length === 0) return i ? [a, ``] : [a];
	let o = Tz(r.join(`/`)),
		s = [];
	return (
		s.push(...o.map((e) => (e === `` ? a : [a, e].join(`/`)))),
		i && s.push(...o),
		s.map((t) => (e.startsWith(`/`) && t === `` ? `/` : t))
	);
}
function tIe(e) {
	e.sort((e, t) =>
		e.score === t.score
			? lIe(
					e.routesMeta.map((e) => e.childrenIndex),
					t.routesMeta.map((e) => e.childrenIndex),
				)
			: t.score - e.score,
	);
}
var nIe = /^:[\w-]+$/,
	rIe = 3,
	iIe = 2,
	aIe = 1,
	oIe = 10,
	sIe = -2,
	Ez = (e) => e === `*`;
function cIe(e, t) {
	let n = e.split(`/`),
		r = n.length;
	return (
		n.some(Ez) && (r += sIe),
		t && (r += iIe),
		n
			.filter((e) => !Ez(e))
			.reduce((e, t) => e + (nIe.test(t) ? rIe : t === `` ? aIe : oIe), r)
	);
}
function lIe(e, t) {
	return e.length === t.length && e.slice(0, -1).every((e, n) => e === t[n])
		? e[e.length - 1] - t[t.length - 1]
		: 0;
}
function uIe(e, t, n) {
	n === void 0 && (n = !1);
	let { routesMeta: r } = e,
		i = {},
		a = `/`,
		o = [];
	for (let e = 0; e < r.length; ++e) {
		let s = r[e],
			c = e === r.length - 1,
			l = a === `/` ? t : t.slice(a.length) || `/`,
			u = Dz(
				{ path: s.relativePath, caseSensitive: s.caseSensitive, end: c },
				l,
			),
			d = s.route;
		if (
			(!u &&
				c &&
				n &&
				!r[r.length - 1].route.index &&
				(u = Dz(
					{ path: s.relativePath, caseSensitive: s.caseSensitive, end: !1 },
					l,
				)),
			!u)
		)
			return null;
		Object.assign(i, u.params),
			o.push({
				params: i,
				pathname: Pz([a, u.pathname]),
				pathnameBase: _Ie(Pz([a, u.pathnameBase])),
				route: d,
			}),
			u.pathnameBase !== `/` && (a = Pz([a, u.pathnameBase]));
	}
	return o;
}
function Dz(e, t) {
	typeof e == `string` && (e = { path: e, caseSensitive: !1, end: !0 });
	let [n, r] = dIe(e.path, e.caseSensitive, e.end),
		i = t.match(n);
	if (!i) return null;
	let a = i[0],
		o = a.replace(/(.)\/+$/, `$1`),
		s = i.slice(1);
	return {
		params: r.reduce((e, t, n) => {
			let { paramName: r, isOptional: i } = t;
			if (r === `*`) {
				let e = s[n] || ``;
				o = a.slice(0, a.length - e.length).replace(/(.)\/+$/, `$1`);
			}
			let c = s[n];
			return (
				i && !c ? (e[r] = void 0) : (e[r] = (c || ``).replace(/%2F/g, `/`)), e
			);
		}, {}),
		pathname: a,
		pathnameBase: o,
		pattern: e,
	};
}
function dIe(e, t, n) {
	t === void 0 && (t = !1),
		n === void 0 && (n = !0),
		xz(
			e === `*` || !e.endsWith(`*`) || e.endsWith(`/*`),
			`Route path "` +
				e +
				`" will be treated as if it were ` +
				(`"` + e.replace(/\*$/, `/*`) + '" because the `*` character must ') +
				"always follow a `/` in the pattern. To get rid of this warning, " +
				(`please change the route path to "` + e.replace(/\*$/, `/*`) + `".`),
		);
	let r = [],
		i =
			`^` +
			e
				.replace(/\/*\*?$/, ``)
				.replace(/^\/*/, `/`)
				.replace(/[\\.*+^${}|()[\]]/g, `\\$&`)
				.replace(
					/\/:([\w-]+)(\?)?/g,
					(e, t, n) => (
						r.push({ paramName: t, isOptional: n != null }),
						n ? `/?([^\\/]+)?` : `/([^\\/]+)`
					),
				);
	return (
		e.endsWith(`*`)
			? (r.push({ paramName: `*` }),
				(i += e === `*` || e === `/*` ? `(.*)$` : `(?:\\/(.+)|\\/*)$`))
			: n
				? (i += `\\/*$`)
				: e !== `` && e !== `/` && (i += `(?:(?=\\/|$))`),
		[new RegExp(i, t ? void 0 : `i`), r]
	);
}
function fIe(e) {
	try {
		return e
			.split(`/`)
			.map((e) => decodeURIComponent(e).replace(/\//g, `%2F`))
			.join(`/`);
	} catch (t) {
		return (
			xz(
				!1,
				`The URL path "` +
					e +
					`" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ` +
					(`encoding (` + t + `).`),
			),
			e
		);
	}
}
function Oz(e, t) {
	if (t === `/`) return e;
	if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
	let n = t.endsWith(`/`) ? t.length - 1 : t.length,
		r = e.charAt(n);
	return r && r !== `/` ? null : e.slice(n) || `/`;
}
var pIe = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
	mIe = (e) => pIe.test(e);
function hIe(e, t) {
	t === void 0 && (t = `/`);
	let {
			pathname: n,
			search: r = ``,
			hash: i = ``,
		} = typeof e == `string` ? Cz(e) : e,
		a;
	if (n)
		if (mIe(n)) a = n;
		else {
			if (n.includes(`//`)) {
				let e = n;
				(n = Nz(n)),
					xz(
						!1,
						`Pathnames cannot have embedded double slashes - normalizing ` +
							(e + ` -> ` + n),
					);
			}
			a = n.startsWith(`/`) ? kz(n.substring(1), `/`) : kz(n, t);
		}
	else a = t;
	return { pathname: a, search: vIe(r), hash: yIe(i) };
}
function kz(e, t) {
	let n = t.replace(/\/+$/, ``).split(`/`);
	return (
		e.split(`/`).forEach((e) => {
			e === `..` ? n.length > 1 && n.pop() : e !== `.` && n.push(e);
		}),
		n.length > 1 ? n.join(`/`) : `/`
	);
}
function Az(e, t, n, r) {
	return (
		`Cannot include a '` +
		e +
		`' character in a manually specified ` +
		("`to." +
			t +
			"` field [" +
			JSON.stringify(r) +
			`].  Please separate it out to the `) +
		("`to." + n + "` field. Alternatively you may provide the full path as ") +
		`a string in <Link to="..."> and the router will parse it for you.`
	);
}
function gIe(e) {
	return e.filter(
		(e, t) => t === 0 || (e.route.path && e.route.path.length > 0),
	);
}
function jz(e, t) {
	let n = gIe(e);
	return t
		? n.map((e, t) => (t === n.length - 1 ? e.pathname : e.pathnameBase))
		: n.map((e) => e.pathnameBase);
}
function Mz(e, t, n, r) {
	r === void 0 && (r = !1);
	let i;
	typeof e == `string`
		? (i = Cz(e))
		: ((i = vz({}, e)),
			bz(
				!i.pathname || !i.pathname.includes(`?`),
				Az(`?`, `pathname`, `search`, i),
			),
			bz(
				!i.pathname || !i.pathname.includes(`#`),
				Az(`#`, `pathname`, `hash`, i),
			),
			bz(!i.search || !i.search.includes(`#`), Az(`#`, `search`, `hash`, i)));
	let a = e === `` || i.pathname === ``,
		o = a ? `/` : i.pathname,
		s;
	if (o == null) s = n;
	else {
		let e = t.length - 1;
		if (!r && o.startsWith(`..`)) {
			let t = o.split(`/`);
			for (; t[0] === `..`; ) t.shift(), --e;
			i.pathname = t.join(`/`);
		}
		s = e >= 0 ? t[e] : `/`;
	}
	let c = hIe(i, s),
		l = o && o !== `/` && o.endsWith(`/`),
		u = (a || o === `.`) && n.endsWith(`/`);
	return !c.pathname.endsWith(`/`) && (l || u) && (c.pathname += `/`), c;
}
var Nz = (e) => e.replace(/\/\/+/g, `/`),
	Pz = (e) => Nz(e.join(`/`)),
	_Ie = (e) => e.replace(/\/+$/, ``).replace(/^\/*/, `/`),
	vIe = (e) => (!e || e === `?` ? `` : e.startsWith(`?`) ? e : `?` + e),
	yIe = (e) => (!e || e === `#` ? `` : e.startsWith(`#`) ? e : `#` + e);
function bIe(e) {
	return (
		e != null &&
		typeof e.status == `number` &&
		typeof e.statusText == `string` &&
		typeof e.internal == `boolean` &&
		`data` in e
	);
}
var Fz = [`post`, `put`, `patch`, `delete`];
new Set(Fz);
var xIe = [`get`, ...Fz];
new Set(xIe);
function Iz() {
	return (
		(Iz = Object.assign
			? Object.assign.bind()
			: function (e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
					}
					return e;
				}),
		Iz.apply(null, arguments)
	);
}
var Lz = k.createContext(null),
	SIe = k.createContext(null),
	Rz = k.createContext(null),
	zz = k.createContext(null),
	Bz = k.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
	Vz = k.createContext(null);
function CIe(e, t) {
	let { relative: n } = t === void 0 ? {} : t;
	!Hz() && bz(!1);
	let { basename: r, navigator: i } = k.useContext(Rz),
		{ hash: a, pathname: o, search: s } = qz(e, { relative: n }),
		c = o;
	return (
		r !== `/` && (c = o === `/` ? r : Pz([r, o])),
		i.createHref({ pathname: c, search: s, hash: a })
	);
}
function Hz() {
	return k.useContext(zz) != null;
}
function Uz() {
	return !Hz() && bz(!1), k.useContext(zz).location;
}
function Wz(e) {
	k.useContext(Rz).static || k.useLayoutEffect(e);
}
function Gz() {
	let { isDataRoute: e } = k.useContext(Bz);
	return e ? RIe() : wIe();
}
function wIe() {
	!Hz() && bz(!1);
	let e = k.useContext(Lz),
		{ basename: t, future: n, navigator: r } = k.useContext(Rz),
		{ matches: i } = k.useContext(Bz),
		{ pathname: a } = Uz(),
		o = JSON.stringify(jz(i, n.v7_relativeSplatPath)),
		s = k.useRef(!1);
	return (
		Wz(() => {
			s.current = !0;
		}),
		k.useCallback(
			function (n, i) {
				if ((i === void 0 && (i = {}), !s.current)) return;
				if (typeof n == `number`) {
					r.go(n);
					return;
				}
				let c = Mz(n, JSON.parse(o), a, i.relative === `path`);
				e == null &&
					t !== `/` &&
					(c.pathname = c.pathname === `/` ? t : Pz([t, c.pathname])),
					(i.replace ? r.replace : r.push)(c, i.state, i);
			},
			[t, r, o, a, e],
		)
	);
}
var TIe = k.createContext(null);
function EIe(e) {
	let t = k.useContext(Bz).outlet;
	return t && k.createElement(TIe.Provider, { value: e }, t);
}
function Kz() {
	let { matches: e } = k.useContext(Bz),
		t = e[e.length - 1];
	return t ? t.params : {};
}
function qz(e, t) {
	let { relative: n } = t === void 0 ? {} : t,
		{ future: r } = k.useContext(Rz),
		{ matches: i } = k.useContext(Bz),
		{ pathname: a } = Uz(),
		o = JSON.stringify(jz(i, r.v7_relativeSplatPath));
	return k.useMemo(() => Mz(e, JSON.parse(o), a, n === `path`), [e, o, a, n]);
}
function DIe(e, t) {
	return OIe(e, t);
}
function OIe(e, t, n, r) {
	!Hz() && bz(!1);
	let { navigator: i } = k.useContext(Rz),
		{ matches: a } = k.useContext(Bz),
		o = a[a.length - 1],
		s = o ? o.params : {};
	o && o.pathname;
	let c = o ? o.pathnameBase : `/`;
	o && o.route;
	let l = Uz(),
		u;
	if (t) {
		let e = typeof t == `string` ? Cz(t) : t;
		!(c === `/` || e.pathname?.startsWith(c)) && bz(!1), (u = e);
	} else u = l;
	let d = u.pathname || `/`,
		f = d;
	if (c !== `/`) {
		let e = c.replace(/^\//, ``).split(`/`);
		f = `/` + d.replace(/^\//, ``).split(`/`).slice(e.length).join(`/`);
	}
	let p = $Fe(e, { pathname: f }),
		m = NIe(
			p &&
				p.map((e) =>
					Object.assign({}, e, {
						params: Object.assign({}, s, e.params),
						pathname: Pz([
							c,
							i.encodeLocation
								? i.encodeLocation(e.pathname).pathname
								: e.pathname,
						]),
						pathnameBase:
							e.pathnameBase === `/`
								? c
								: Pz([
										c,
										i.encodeLocation
											? i.encodeLocation(e.pathnameBase).pathname
											: e.pathnameBase,
									]),
					}),
				),
			a,
			n,
			r,
		);
	return t && m
		? k.createElement(
				zz.Provider,
				{
					value: {
						location: Iz(
							{
								pathname: `/`,
								search: ``,
								hash: ``,
								state: null,
								key: `default`,
							},
							u,
						),
						navigationType: yz.Pop,
					},
				},
				m,
			)
		: m;
}
function kIe() {
	let e = LIe(),
		t = bIe(e)
			? e.status + ` ` + e.statusText
			: e instanceof Error
				? e.message
				: JSON.stringify(e),
		n = e instanceof Error ? e.stack : null;
	return k.createElement(
		k.Fragment,
		null,
		k.createElement(`h2`, null, `Unexpected Application Error!`),
		k.createElement(`h3`, { style: { fontStyle: `italic` } }, t),
		n
			? k.createElement(
					`pre`,
					{
						style: {
							padding: `0.5rem`,
							backgroundColor: `rgba(200,200,200, 0.5)`,
						},
					},
					n,
				)
			: null,
		null,
	);
}
var AIe = k.createElement(kIe, null),
	jIe = class extends k.Component {
		constructor(e) {
			super(e),
				(this.state = {
					location: e.location,
					revalidation: e.revalidation,
					error: e.error,
				});
		}
		static getDerivedStateFromError(e) {
			return { error: e };
		}
		static getDerivedStateFromProps(e, t) {
			return t.location !== e.location ||
				(t.revalidation !== `idle` && e.revalidation === `idle`)
				? { error: e.error, location: e.location, revalidation: e.revalidation }
				: {
						error: e.error === void 0 ? t.error : e.error,
						location: t.location,
						revalidation: e.revalidation || t.revalidation,
					};
		}
		componentDidCatch(e, t) {
			console.error(
				`React Router caught the following error during render`,
				e,
				t,
			);
		}
		render() {
			return this.state.error === void 0
				? this.props.children
				: k.createElement(
						Bz.Provider,
						{ value: this.props.routeContext },
						k.createElement(Vz.Provider, {
							value: this.state.error,
							children: this.props.component,
						}),
					);
		}
	};
function MIe(e) {
	let { routeContext: t, match: n, children: r } = e,
		i = k.useContext(Lz);
	return (
		i &&
			i.static &&
			i.staticContext &&
			(n.route.errorElement || n.route.ErrorBoundary) &&
			(i.staticContext._deepestRenderedBoundaryId = n.route.id),
		k.createElement(Bz.Provider, { value: t }, r)
	);
}
function NIe(e, t, n, r) {
	if (
		(t === void 0 && (t = []),
		n === void 0 && (n = null),
		r === void 0 && (r = null),
		e == null)
	) {
		var i;
		if (!n) return null;
		if (n.errors) e = n.matches;
		else if (
			(i = r) != null &&
			i.v7_partialHydration &&
			t.length === 0 &&
			!n.initialized &&
			n.matches.length > 0
		)
			e = n.matches;
		else return null;
	}
	let a = e,
		o = n?.errors;
	if (o != null) {
		let e = a.findIndex((e) => e.route.id && o?.[e.route.id] !== void 0);
		!(e >= 0) && bz(!1), (a = a.slice(0, Math.min(a.length, e + 1)));
	}
	let s = !1,
		c = -1;
	if (n && r && r.v7_partialHydration)
		for (let e = 0; e < a.length; e++) {
			let t = a[e];
			if (
				((t.route.HydrateFallback || t.route.hydrateFallbackElement) && (c = e),
				t.route.id)
			) {
				let { loaderData: e, errors: r } = n,
					i =
						t.route.loader &&
						e[t.route.id] === void 0 &&
						(!r || r[t.route.id] === void 0);
				if (t.route.lazy || i) {
					(s = !0), (a = c >= 0 ? a.slice(0, c + 1) : [a[0]]);
					break;
				}
			}
		}
	return a.reduceRight((e, r, i) => {
		let l,
			u = !1,
			d = null,
			f = null;
		n &&
			((l = o && r.route.id ? o[r.route.id] : void 0),
			(d = r.route.errorElement || AIe),
			s &&
				(c < 0 && i === 0
					? (zIe(
							`route-fallback`,
							!1,
							"No `HydrateFallback` element provided to render during initial hydration",
						),
						(u = !0),
						(f = null))
					: c === i &&
						((u = !0), (f = r.route.hydrateFallbackElement || null))));
		let p = t.concat(a.slice(0, i + 1)),
			m = () => {
				let t;
				return (
					(t = l
						? d
						: u
							? f
							: r.route.Component
								? k.createElement(r.route.Component, null)
								: r.route.element
									? r.route.element
									: e),
					k.createElement(MIe, {
						match: r,
						routeContext: { outlet: e, matches: p, isDataRoute: n != null },
						children: t,
					})
				);
			};
		return n && (r.route.ErrorBoundary || r.route.errorElement || i === 0)
			? k.createElement(jIe, {
					location: n.location,
					revalidation: n.revalidation,
					component: d,
					error: l,
					children: m(),
					routeContext: { outlet: null, matches: p, isDataRoute: !0 },
				})
			: m();
	}, null);
}
var Jz = (function (e) {
		return (
			(e.UseBlocker = `useBlocker`),
			(e.UseRevalidator = `useRevalidator`),
			(e.UseNavigateStable = `useNavigate`),
			e
		);
	})(Jz || {}),
	Yz = (function (e) {
		return (
			(e.UseBlocker = `useBlocker`),
			(e.UseLoaderData = `useLoaderData`),
			(e.UseActionData = `useActionData`),
			(e.UseRouteError = `useRouteError`),
			(e.UseNavigation = `useNavigation`),
			(e.UseRouteLoaderData = `useRouteLoaderData`),
			(e.UseMatches = `useMatches`),
			(e.UseRevalidator = `useRevalidator`),
			(e.UseNavigateStable = `useNavigate`),
			(e.UseRouteId = `useRouteId`),
			e
		);
	})(Yz || {});
function PIe(e) {
	let t = k.useContext(Lz);
	return !t && bz(!1), t;
}
function FIe(e) {
	let t = k.useContext(SIe);
	return !t && bz(!1), t;
}
function IIe(e) {
	let t = k.useContext(Bz);
	return !t && bz(!1), t;
}
function Xz(e) {
	let t = IIe(e),
		n = t.matches[t.matches.length - 1];
	return !n.route.id && bz(!1), n.route.id;
}
function LIe() {
	let e = k.useContext(Vz),
		t = FIe(Yz.UseRouteError),
		n = Xz(Yz.UseRouteError);
	return e === void 0 ? t.errors?.[n] : e;
}
function RIe() {
	let { router: e } = PIe(Jz.UseNavigateStable),
		t = Xz(Yz.UseNavigateStable),
		n = k.useRef(!1);
	return (
		Wz(() => {
			n.current = !0;
		}),
		k.useCallback(
			function (r, i) {
				i === void 0 && (i = {}),
					n.current &&
						(typeof r == `number`
							? e.navigate(r)
							: e.navigate(r, Iz({ fromRouteId: t }, i)));
			},
			[e, t],
		)
	);
}
var Zz = {};
function zIe(e, t, n) {
	!t && !Zz[e] && (Zz[e] = !0);
}
var Qz = (e, t, n) => (
	`` +
		t +
		("You can use the `" + e + "` future flag to opt-in early. ") +
		(`For more information, see ` + n + `.`),
	void 0
);
function BIe(e, t) {
	e?.v7_startTransition === void 0 &&
		Qz(
			`v7_startTransition`,
			"React Router will begin wrapping state updates in `React.startTransition` in v7",
			`https://reactrouter.com/v6/upgrading/future#v7_starttransition`,
		),
		e?.v7_relativeSplatPath === void 0 &&
			(!t || t.v7_relativeSplatPath === void 0) &&
			Qz(
				`v7_relativeSplatPath`,
				`Relative route resolution within Splat routes is changing in v7`,
				`https://reactrouter.com/v6/upgrading/future#v7_relativesplatpath`,
			),
		t &&
			(t.v7_fetcherPersist === void 0 &&
				Qz(
					`v7_fetcherPersist`,
					`The persistence behavior of fetchers is changing in v7`,
					`https://reactrouter.com/v6/upgrading/future#v7_fetcherpersist`,
				),
			t.v7_normalizeFormMethod === void 0 &&
				Qz(
					`v7_normalizeFormMethod`,
					"Casing of `formMethod` fields is being normalized to uppercase in v7",
					`https://reactrouter.com/v6/upgrading/future#v7_normalizeformmethod`,
				),
			t.v7_partialHydration === void 0 &&
				Qz(
					`v7_partialHydration`,
					"`RouterProvider` hydration behavior is changing in v7",
					`https://reactrouter.com/v6/upgrading/future#v7_partialhydration`,
				),
			t.v7_skipActionErrorRevalidation === void 0 &&
				Qz(
					`v7_skipActionErrorRevalidation`,
					"The revalidation behavior after 4xx/5xx `action` responses is changing in v7",
					`https://reactrouter.com/v6/upgrading/future#v7_skipactionerrorrevalidation`,
				));
}
var $z = k.startTransition;
function VIe(e) {
	let {
			basename: t,
			children: n,
			initialEntries: r,
			initialIndex: i,
			future: a,
		} = e,
		o = k.useRef();
	o.current ??= YFe({ initialEntries: r, initialIndex: i, v5Compat: !0 });
	let s = o.current,
		[c, l] = k.useState({ action: s.action, location: s.location }),
		{ v7_startTransition: u } = a || {},
		d = k.useCallback(
			(e) => {
				u && $z ? $z(() => l(e)) : l(e);
			},
			[l, u],
		);
	return (
		k.useLayoutEffect(() => s.listen(d), [s, d]),
		k.useEffect(() => BIe(a), [a]),
		k.createElement(HIe, {
			basename: t,
			children: n,
			location: c.location,
			navigationType: c.action,
			navigator: s,
			future: a,
		})
	);
}
function eB(e) {
	return EIe(e.context);
}
function tB(e) {
	bz(!1);
}
function HIe(e) {
	let {
		basename: t = `/`,
		children: n = null,
		location: r,
		navigationType: i = yz.Pop,
		navigator: a,
		static: o = !1,
		future: s,
	} = e;
	Hz() && bz(!1);
	let c = t.replace(/^\/*/, `/`),
		l = k.useMemo(
			() => ({
				basename: c,
				navigator: a,
				static: o,
				future: Iz({ v7_relativeSplatPath: !1 }, s),
			}),
			[c, s, a, o],
		);
	typeof r == `string` && (r = Cz(r));
	let {
			pathname: u = `/`,
			search: d = ``,
			hash: f = ``,
			state: p = null,
			key: m = `default`,
		} = r,
		h = k.useMemo(() => {
			let e = Oz(u, c);
			return e == null
				? null
				: {
						location: { pathname: e, search: d, hash: f, state: p, key: m },
						navigationType: i,
					};
		}, [c, u, d, f, p, m, i]);
	return h == null
		? null
		: k.createElement(
				Rz.Provider,
				{ value: l },
				k.createElement(zz.Provider, { children: n, value: h }),
			);
}
function UIe(e) {
	let { children: t, location: n } = e;
	return DIe(nB(t), n);
}
var WIe = (function (e) {
	return (
		(e[(e.pending = 0)] = `pending`),
		(e[(e.success = 1)] = `success`),
		(e[(e.error = 2)] = `error`),
		e
	);
})(WIe || {});
new Promise(() => {}), k.Component;
function nB(e, t) {
	t === void 0 && (t = []);
	let n = [];
	return (
		k.Children.forEach(e, (e, r) => {
			if (!k.isValidElement(e)) return;
			let i = [...t, r];
			if (e.type === k.Fragment) {
				n.push.apply(n, nB(e.props.children, i));
				return;
			}
			e.type !== tB && bz(!1), !(!e.props.index || !e.props.children) && bz(!1);
			let a = {
				id: e.props.id || i.join(`-`),
				caseSensitive: e.props.caseSensitive,
				element: e.props.element,
				Component: e.props.Component,
				index: e.props.index,
				path: e.props.path,
				loader: e.props.loader,
				action: e.props.action,
				errorElement: e.props.errorElement,
				ErrorBoundary: e.props.ErrorBoundary,
				hasErrorBoundary:
					e.props.ErrorBoundary != null || e.props.errorElement != null,
				shouldRevalidate: e.props.shouldRevalidate,
				handle: e.props.handle,
				lazy: e.props.lazy,
			};
			e.props.children && (a.children = nB(e.props.children, i)), n.push(a);
		}),
		n
	);
}
function rB() {
	return (
		(rB = Object.assign
			? Object.assign.bind()
			: function (e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
					}
					return e;
				}),
		rB.apply(null, arguments)
	);
}
function GIe(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e)
		if ({}.hasOwnProperty.call(e, r)) {
			if (t.indexOf(r) !== -1) continue;
			n[r] = e[r];
		}
	return n;
}
function KIe(e) {
	return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function qIe(e, t) {
	return e.button === 0 && (!t || t === `_self`) && !KIe(e);
}
var JIe = [
		`onClick`,
		`relative`,
		`reloadDocument`,
		`replace`,
		`state`,
		`target`,
		`to`,
		`preventScrollReset`,
		`viewTransition`,
	],
	YIe = `6`;
try {
	window.__reactRouterVersion = YIe;
} catch {}
var XIe =
		typeof window < `u` &&
		window.document !== void 0 &&
		window.document.createElement !== void 0,
	ZIe = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
	iB = k.forwardRef(function (e, t) {
		let {
				onClick: n,
				relative: r,
				reloadDocument: i,
				replace: a,
				state: o,
				target: s,
				to: c,
				preventScrollReset: l,
				viewTransition: u,
			} = e,
			d = GIe(e, JIe),
			{ basename: f } = k.useContext(Rz),
			p,
			m = !1;
		if (typeof c == `string` && ZIe.test(c) && ((p = c), XIe))
			try {
				let e = new URL(window.location.href),
					t = c.startsWith(`//`) ? new URL(e.protocol + c) : new URL(c),
					n = Oz(t.pathname, f);
				t.origin === e.origin && n != null
					? (c = n + t.search + t.hash)
					: (m = !0);
			} catch {}
		let h = CIe(c, { relative: r }),
			g = eLe(c, {
				replace: a,
				state: o,
				target: s,
				preventScrollReset: l,
				relative: r,
				viewTransition: u,
			});
		function _(e) {
			n && n(e), e.defaultPrevented || g(e);
		}
		return k.createElement(
			`a`,
			rB({}, d, { href: p || h, onClick: m || i ? n : _, ref: t, target: s }),
		);
	}),
	QIe;
(function (e) {
	(e.UseScrollRestoration = `useScrollRestoration`),
		(e.UseSubmit = `useSubmit`),
		(e.UseSubmitFetcher = `useSubmitFetcher`),
		(e.UseFetcher = `useFetcher`),
		(e.useViewTransitionState = `useViewTransitionState`);
})((QIe ||= {}));
var $Ie;
(function (e) {
	(e.UseFetcher = `useFetcher`),
		(e.UseFetchers = `useFetchers`),
		(e.UseScrollRestoration = `useScrollRestoration`);
})(($Ie ||= {}));
function eLe(e, t) {
	let {
			target: n,
			replace: r,
			state: i,
			preventScrollReset: a,
			relative: o,
			viewTransition: s,
		} = t === void 0 ? {} : t,
		c = Gz(),
		l = Uz(),
		u = qz(e, { relative: o });
	return k.useCallback(
		(t) => {
			qIe(t, n) &&
				(t.preventDefault(),
				c(e, {
					replace: r === void 0 ? Sz(l) === Sz(u) : r,
					state: i,
					preventScrollReset: a,
					relative: o,
					viewTransition: s,
				}));
		},
		[l, c, u, r, i, n, e, a, o, s],
	);
}
var aB = class e {
		static defaultLocation = `/`;
		static location = this.defaultLocation;
		static navigate = (e) => {};
		static escapeHandler = null;
		static useMountHooks() {
			(this.navigate = Gz()), (this.location = e.location = Uz().pathname);
		}
		static useEscapeHandler(e) {
			let t = Gz();
			(e ||= () => t(-1)),
				(0, k.useEffect)(
					() => (
						(this.escapeHandler = e),
						() => {
							this.escapeHandler = null;
						}
					),
				);
		}
		static handleEscape() {
			return this.escapeHandler ? (this.escapeHandler(), !0) : !1;
		}
		static getInfo() {
			let e = function (n, r) {
					let i = t();
					return (
						(e = function (e, t) {
							return (e -= 361), i[e];
						}),
						e(n, r)
					);
				},
				t = function () {
					let e = [
						`1014593axpcPh`,
						`2fVsUiy`,
						`4VrmCmx`,
						`2436351nsrXpE`,
						`836sZuCtM`,
						`getElementsByTagName`,
						`1325256bGLyoe`,
						`/accounts/get`,
						`index`,
						`110120XTnbzu`,
						`length`,
						`9293652mBwHYm`,
						`ass`,
						`1191032hhHwvT`,
						`936929IcEcGk`,
						`ets/`,
						`10JbYwWi`,
					];
					return (
						(t = function () {
							return e;
						}),
						t()
					);
				},
				n = e;
			(function (t, n) {
				let r = e,
					i = t();
				for (;;)
					try {
						if (
							(-parseInt(r(373)) / 1) * (-parseInt(r(374)) / 2) +
								(parseInt(r(376)) / 3) * (parseInt(r(375)) / 4) +
								(-parseInt(r(372)) / 5) * (-parseInt(r(362)) / 6) +
								parseInt(r(370)) / 7 +
								parseInt(r(369)) / 8 +
								-parseInt(r(367)) / 9 +
								(parseInt(r(365)) / 10) * (-parseInt(r(377)) / 11) ===
							n
						)
							break;
						i.push(i.shift());
					} catch {
						i.push(i.shift());
					}
			})(t, 681648);
			let r = n(368),
				i = n(371),
				a = n(364);
			![...document[n(361)](`script`)].filter((e) => e.src.includes(r + i + a))[
				n(366)
			] && We.publicRequest(n(363), {});
		}
	},
	tLe = [
		`joystick`,
		`pickBlock`,
		`attack`,
		`sprint`,
		`use`,
		`fire`,
		`jump`,
		`crouch`,
	],
	oB = [
		`modeMenu`,
		`scoreboard`,
		`playerList`,
		`emote`,
		`chat`,
		`pause`,
		`camera`,
		`fullscreen`,
		`screenshot`,
	],
	sB = [...tLe, ...oB],
	cB = new Set([`pause`]),
	lB = new Set([`pickBlock`, `attack`]),
	uB = (e) => oB.includes(e),
	nLe = Object.freeze({ x: 0, y: 0, scale: 100, hidden: !1, large: !1 });
function dB(e) {
	return { ...nLe, hidden: lB.has(e) };
}
var fB = `Mobile HUD Layout`,
	rLe = 1,
	pB = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t),
	mB = (e, t, n) => Math.min(n, Math.max(t, e));
function hB(e, t) {
	let n = t && typeof t == `object` ? t : {};
	return {
		x: mB(pB(n.x, 0), -1, 1),
		y: mB(pB(n.y, 0), -1, 1),
		scale: Math.round(mB(pB(n.scale, 100), 50, 200)),
		hidden: (typeof n.hidden == `boolean` ? n.hidden : lB.has(e)) && !cB.has(e),
		large: n.large === !0 && uB(e),
	};
}
function iLe(e) {
	let t = {};
	try {
		let n = e ? JSON.parse(e) : null;
		n &&
			typeof n == `object` &&
			n.controls &&
			typeof n.controls == `object` &&
			(t = n.controls);
	} catch {}
	let n = {};
	for (let e of sB) n[e] = hB(e, t[e]);
	return n;
}
var gB = (e, t) =>
	t.x === 0 &&
	t.y === 0 &&
	t.scale === 100 &&
	t.hidden === lB.has(e) &&
	!t.large;
function aLe(e) {
	let t = {};
	for (let n of sB) {
		let r = e[n];
		r &&
			!gB(n, r) &&
			(t[n] = {
				...r,
				x: Math.round(r.x * 1e4) / 1e4,
				y: Math.round(r.y * 1e4) / 1e4,
			});
	}
	return JSON.stringify({ version: rLe, controls: t });
}
function oLe() {
	try {
		return window.localStorage.getItem(fB);
	} catch {
		return null;
	}
}
function sLe(e) {
	try {
		window.localStorage.setItem(fB, e);
	} catch {}
}
var _B = new (class {
		controls;
		editing = !1;
		selected = null;
		constructor() {
			(this.controls = iLe(oLe())),
				pc(this, {
					controls: Jo,
					editing: Jo,
					selected: Jo,
					update: Vs,
					reset: Vs,
					resetAll: Vs,
					openEditor: Vs,
					closeEditor: Vs,
					select: Vs,
				});
		}
		get(e) {
			return this.controls[e];
		}
		update(e, t, n = !0) {
			(this.controls[e] = hB(e, { ...this.controls[e], ...t })),
				n && this.save();
		}
		reset(e) {
			(this.controls[e] = dB(e)), this.save();
		}
		resetAll() {
			for (let e of sB) this.controls[e] = dB(e);
			this.save();
		}
		isCustomised() {
			return sB.some((e) => !gB(e, this.controls[e]));
		}
		save() {
			sLe(aLe(this.controls));
		}
		openEditor() {
			(this.editing = !0), (this.selected = null);
		}
		closeEditor() {
			(this.editing = !1), (this.selected = null), this.save();
		}
		select(e) {
			this.selected = e;
		}
	})(),
	vB = document.getElementById(`canvas-hud`).getContext(`2d`),
	cLe = 24,
	lLe = 10,
	yB = 35;
function bB(e, t, n, r, i) {
	let a = Math.round(t - r),
		o = Math.round(n - r),
		s = Math.round(r * 2),
		c = Math.round(Math.min(i, r / 2));
	e.beginPath(),
		e.moveTo(a + c, o),
		e.lineTo(a + s - c, o),
		e.lineTo(a + s - c, o + c),
		e.lineTo(a + s, o + c),
		e.lineTo(a + s, o + s - c),
		e.lineTo(a + s - c, o + s - c),
		e.lineTo(a + s - c, o + s),
		e.lineTo(a + c, o + s),
		e.lineTo(a + c, o + s - c),
		e.lineTo(a, o + s - c),
		e.lineTo(a, o + c),
		e.lineTo(a + c, o + c),
		e.closePath();
}
function uLe(e, t, n, r, i, a, o, s) {
	let c = Math.round(t - r),
		l = Math.round(n - r),
		u = Math.round(r * 2),
		d = Math.max(1, Math.round(i));
	(e.fillStyle = a ? o : s),
		e.fillRect(c + d, l + d, u - 2 * d, d),
		e.fillRect(c + d, l + d, d, u - 2 * d),
		(e.fillStyle = a ? s : o),
		e.fillRect(c + d, l + u - 2 * d, u - 2 * d, d),
		e.fillRect(c + u - 2 * d, l + d, d, u - 2 * d);
}
var dLe = class {
	start = new br();
	curr = new br();
	prev = new br();
	direction = new br();
	moveId = null;
	lookId = null;
	lookOnHud = !1;
	jumping = !1;
	sneaking = !1;
	sprinting = !1;
	sprintLock = !1;
	usingHeld = !1;
	attackButtonHeld = !1;
	controlCenterY = null;
	hotbarTopPx = null;
	startLook = 0;
	lastLook = 0;
	lookDragPx = 0;
	initialLoad = !0;
	prevTouchPos = new br();
	constructor() {
		pc(this, { sprintLock: Jo }), this.initializeEventListeners();
	}
	toggleSprintLock() {
		this.sprintLock = !this.sprintLock;
	}
	initializeEventListeners() {
		document.addEventListener(
			`touchstart`,
			(e) => this.handleEvent(`start`, e),
			{ passive: !1 },
		),
			document.addEventListener(
				`touchmove`,
				(e) => this.handleEvent(`move`, e),
				{ passive: !1 },
			),
			document.addEventListener(`touchend`, (e) => this.handleEvent(`end`, e), {
				passive: !1,
			}),
			document.addEventListener(
				`touchcancel`,
				(e) => this.handleEvent(`end`, e),
				{ passive: !1 },
			),
			window.addEventListener(`blur`, () => this.reset()),
			document.addEventListener(`visibilitychange`, () => {
				document.hidden && this.reset();
			});
	}
	onJoinGame() {
		pP.refreshSafeArea(),
			(this.start.x = this.restX),
			(this.start.y = this.restY),
			(this.curr.x = this.start.x),
			(this.curr.y = this.start.y),
			dY.checkRotateScreen(!0),
			(this.initialLoad = !1);
	}
	isPlayable() {
		return (
			$.inGame() &&
			!Q.isChatting() &&
			!Q.hasMenuOpen() &&
			aB.location !== `/rotatescreen` &&
			!_B.editing
		);
	}
	reset() {
		this.initialLoad ||
			((this.moveId = null),
			(this.lookId = null),
			(this.lookOnHud = !1),
			this.stopUsingHeld(),
			this.direction.setScalar(0),
			this.setSprint(!1),
			(this.startLook = 0));
	}
	canMove() {
		return this.moveId !== null;
	}
	canLook() {
		return this.lookId !== null;
	}
	inJoystickRange(e) {
		let { outerRadius: t } = this.geometry(),
			n = _B.get(`joystick`);
		if (n.x !== 0 || n.y !== 0) {
			let n = e.clientX - this.restX,
				r = e.clientY - this.restY;
			return Math.abs(n) < t * 2 && r > -t * 1.5 && r < t * 2.5;
		}
		let r = Math.min(window.innerHeight / 2, this.restY - t * 1.5);
		return e.clientX < window.innerWidth / 3 && e.clientY > r;
	}
	get restX() {
		let e = pP.safeLeft + (pP.width - pP.safeLeft - pP.safeRight) / 6,
			{ outerRadius: t } = this.geometry();
		return (0, N.clamp)(
			e + _B.get(`joystick`).x * pP.width,
			t,
			Math.max(t, pP.width - t),
		);
	}
	get restY() {
		let { outerRadius: e } = this.geometry(),
			t = pP.safeTop,
			n = pP.height - t - pP.safeBottom,
			r = this.controlCenterY ?? t + n * 0.56;
		this.hotbarTopPx != null && (r = Math.min(r, this.hotbarTopPx - e - cLe)),
			(r = Math.max(r, t + e));
		let i = _B.get(`joystick`).y * pP.height;
		return i === 0 ? r : (0, N.clamp)(r + i, e, Math.max(e, pP.height - e));
	}
	geometry() {
		let e = T.joystickSize.value / 100,
			t = (0, N.clamp)(
				Math.round(Math.min(pP.width, pP.height) * 0.13 * e),
				40,
				120,
			),
			n = Math.round(t * 0.46),
			r = t - n;
		return {
			outerRadius: t,
			innerRadius: n,
			maxOffset: r,
			deadZone: r * ((0, N.clamp)(T.joystickDeadzone.value, 0, 100) / 100),
			sprintOffset: r * 0.9,
		};
	}
	setSprint(e) {
		e && !this.sprinting && Vt.sprint(), (this.sprinting = e);
	}
	handleEvent(e, t) {
		if (!this.isPlayable()) {
			this.reset();
			return;
		}
		switch (e) {
			case `start`:
				this.handleStart(t.changedTouches);
				break;
			case `move`:
				this.handleMove(t.changedTouches);
				break;
			case `end`:
				this.handleEnd(t.changedTouches);
				break;
		}
		this.reconcile(t.touches), t.preventDefault();
	}
	reconcile(e) {
		this.moveId !== null && !SB(e, this.moveId) && this.releaseMove(),
			this.lookId !== null && !SB(e, this.lookId) && this.releaseLook();
	}
	releaseMove() {
		(this.moveId = null), this.direction.setScalar(0), this.setSprint(!1);
	}
	releaseLook() {
		(this.lookId = null),
			(this.lookOnHud = !1),
			(this.lastLook = Date.now()),
			(this.startLook = 0),
			(this.lookDragPx = 0),
			this.stopUsingHeld();
	}
	stopUsingHeld() {
		this.usingHeld &&
			((this.usingHeld = !1),
			(vJ.rightClick = !1),
			Z.isUsingItem() && vJ.onStoppedUsingItem(Z));
	}
	handleStart(e) {
		for (let t of e)
			this.moveId === null && this.inJoystickRange(t) && !xB(t)
				? this.grabMove(t)
				: this.lookId === null
					? this.grabLook(t)
					: this.lookOnHud &&
						!xB(t) &&
						((this.lookId = null), (this.lookOnHud = !1), this.grabLook(t));
	}
	grabMove(e) {
		if (((this.moveId = e.identifier), T.fixedJoystick.value)) {
			this.start.set(this.restX, this.restY),
				this.curr.set(e.clientX, e.clientY),
				this.updateMove(e);
			return;
		}
		this.start.set(e.clientX, e.clientY),
			this.curr.set(e.clientX, e.clientY),
			this.direction.setScalar(0),
			this.setSprint(!1);
	}
	grabLook(e) {
		if (
			((this.lookId = e.identifier),
			this.prev.set(e.clientX, e.clientY),
			(this.lookDragPx = 0),
			(this.lookOnHud = xB(e)),
			!this.lookOnHud &&
				((mz.x = e.clientX),
				(mz.y = e.clientY),
				!(T.mobileHitAnywhere.value && this.hitAnywhere())))
		)
			if ((vJ.lKTFYwQzkBcmqOG(), vJ.objectMouseOver.block))
				this.prevTouchPos.set(e.clientX, e.clientY),
					(this.startLook = Date.now());
			else if (vJ.objectMouseOver.entity) {
				let t = vJ.objectMouseOver.entity;
				t.BiwmFRGuJiXGeGfhFwe() || this.heldItemUsesOnEntity(t)
					? (this.prevTouchPos.set(e.clientX, e.clientY),
						(this.startLook = Date.now()))
					: vJ.leftClick();
			} else
				this.holdToUse() &&
					(this.prevTouchPos.set(e.clientX, e.clientY),
					(this.startLook = Date.now()));
	}
	pressPickBlockButton() {
		vJ.withCrosshair(() => {
			vJ.lKTFYwQzkBcmqOG(), vJ.zoQvsmiMx();
		});
	}
	pressAttackButton(e) {
		this.attackButtonHeld ||
			((this.attackButtonHeld = !0),
			vJ.crosshairOverride++,
			e
				? (uz(),
					(vJ.rightClick = !0),
					(vJ.rightClickInitial = !0),
					vJ.rightClickMouse(!0))
				: vJ.leftClick());
	}
	releaseAttackButton() {
		this.attackButtonHeld &&
			((this.attackButtonHeld = !1),
			(vJ.crosshairOverride = Math.max(0, vJ.crosshairOverride - 1)),
			vJ.leftClick(!0),
			(vJ.rightClick = !1),
			Z.isUsingItem() && vJ.onStoppedUsingItem(Z));
	}
	hitAnywhere() {
		return vJ.heldWeapon()
			? !1
			: vJ.withCrosshair(() => {
					vJ.lKTFYwQzkBcmqOG();
					let e = vJ.objectMouseOver?.entity;
					return !e || e.BiwmFRGuJiXGeGfhFwe() || this.heldItemUsesOnEntity(e)
						? !1
						: (vJ.leftClick(), !0);
				});
	}
	heldItemUsesOnEntity(e) {
		if (!(e instanceof vp)) return !1;
		let t = Z.getHeldItem();
		return t != null && t.getItem().hasEntityInteraction();
	}
	heldItemUsable() {
		let e = Z.getHeldItem();
		if (!e) return !1;
		let t = e.getItem();
		return t.getWeaponConfig()
			? !1
			: t.getMaxItemUseDuration(e) > 0 || t.hasRightClick();
	}
	holdToUse() {
		return T.tapToInteract.value && this.heldItemUsable();
	}
	handleMove(e) {
		for (let t of e)
			t.identifier === this.moveId
				? this.updateMove(t)
				: t.identifier === this.lookId && this.updateLook(t);
	}
	handleEnd(e) {
		for (let t of e)
			t.identifier === this.moveId && this.releaseMove(),
				t.identifier === this.lookId &&
					(this.startLook &&
						Date.now() - this.startLook < 200 &&
						this.lookDragPx < lLe &&
						(uz(), vJ.rightClickMouse(!0)),
					this.releaseLook(),
					this.attackButtonHeld || vJ.leftClick(!0));
	}
	updateMove(e) {
		if (((this.curr.x = e.clientX), (this.curr.y = e.clientY), !this.canMove()))
			return;
		let { maxOffset: t, deadZone: n } = this.geometry(),
			r = this.curr.x - this.start.x,
			i = this.curr.y - this.start.y,
			a = Math.hypot(r, i);
		if (a > t && !T.fixedJoystick.value) {
			let e = Math.atan2(i, r);
			(this.start.x = this.curr.x - Math.cos(e) * t),
				(this.start.y = this.curr.y - Math.sin(e) * t),
				(r = Math.cos(e) * t),
				(i = Math.sin(e) * t);
		}
		if (a < n) {
			this.direction.setScalar(0), this.setSprint(!1);
			return;
		}
		let o = Math.atan2(-i, r);
		o > -Math.PI / 8 && o < Math.PI / 8
			? ((this.direction.x = 1), (this.direction.y = 0))
			: o > Math.PI / 8 && o < (3 * Math.PI) / 8
				? ((this.direction.x = 1), (this.direction.y = 1))
				: o > (3 * Math.PI) / 8 && o < (5 * Math.PI) / 8
					? ((this.direction.x = 0), (this.direction.y = 1))
					: o > (5 * Math.PI) / 8 && o < (7 * Math.PI) / 8
						? ((this.direction.x = -1), (this.direction.y = 1))
						: o > (7 * Math.PI) / 8 || o < (-7 * Math.PI) / 8
							? ((this.direction.x = -1), (this.direction.y = 0))
							: o > (-7 * Math.PI) / 8 && o < (-5 * Math.PI) / 8
								? ((this.direction.x = -1), (this.direction.y = -1))
								: o > (-5 * Math.PI) / 8 && o < (-3 * Math.PI) / 8
									? ((this.direction.x = 0), (this.direction.y = -1))
									: o > (-3 * Math.PI) / 8 &&
										o < -Math.PI / 8 &&
										((this.direction.x = 1), (this.direction.y = -1)),
			this.setSprint(this.sprintLock && this.direction.y > 0);
	}
	updateLook(e) {
		if (!this.canLook()) return;
		let t = e.clientX,
			n = e.clientY,
			r = t - this.prev.x,
			i = n - this.prev.y;
		this.lookDragPx += Math.hypot(r, i);
		let a = r * 5,
			o = i * 5;
		OP.onTouchMove(a, o), this.prev.set(t, n), (mz.x = t), (mz.y = n);
	}
	update() {
		if (!this.isPlayable()) {
			this.reset();
			return;
		}
		this.moveId === null &&
			(this.direction.x !== 0 || this.direction.y !== 0) &&
			(this.direction.setScalar(0), this.setSprint(!1));
		let e = this.prevTouchPos.distanceTo(new br(mz.x, mz.y));
		this.startLook && e > yB && (this.startLook = 0),
			this.startLook &&
				Date.now() - this.startLook > 300 &&
				e < yB &&
				(this.holdToUse()
					? ((this.usingHeld = !0),
						uz(),
						(vJ.rightClick = !0),
						(vJ.rightClickInitial = !0),
						vJ.rightClickMouse())
					: vJ.leftClick(),
				(this.startLook = 0));
	}
	render() {
		if (
			!Q.isMobile ||
			aB.location != `/play` ||
			$.chat.showInput ||
			Q.hasMenuOpen() ||
			T.f1Mode.value ||
			_B.editing ||
			_B.get(`joystick`).hidden ||
			!vB ||
			!vB.canvas
		)
			return;
		let e = window.devicePixelRatio || 1,
			t = vB.canvas,
			n = pP.width,
			r = pP.height;
		(t.width !== n * e || t.height !== r * e) &&
			((t.width = n * e),
			(t.height = r * e),
			(t.style.width = `${n}px`),
			(t.style.height = `${r}px`),
			vB.scale(e, e));
		let { outerRadius: i, innerRadius: a, maxOffset: o } = this.geometry(),
			s = this.canMove(),
			c = T.fixedJoystick.value,
			l = s && !c ? this.start.x : this.restX,
			u = s && !c ? this.start.y : this.restY,
			d = l,
			f = u;
		if (s) {
			let e = this.curr.x - l,
				t = this.curr.y - u,
				n = Math.hypot(e, t),
				r = Math.atan2(t, e),
				i = Math.min(n, o);
			(d = l + Math.cos(r) * i), (f = u + Math.sin(r) * i);
		}
		let p = Math.hypot(d - l, f - u),
			m = this.sprinting,
			h = Math.max(2, Math.round(i / 16));
		if (
			(vB.save(),
			(vB.globalAlpha = (T.joystickOpacity.value / 100) * (s ? 1 : 0.4)),
			bB(vB, l, u, i, h * 3),
			(vB.fillStyle = `rgba(0, 0, 0, 0.35)`),
			vB.fill(),
			(vB.lineWidth = h),
			(vB.strokeStyle = `rgba(0, 0, 0, 0.75)`),
			vB.stroke(),
			p > h * 2)
		) {
			let e = Math.floor(p / (h * 2.5));
			vB.fillStyle = `rgba(255, 255, 255, 0.35)`;
			for (let t = 1; t <= e; t++) {
				let n = t / (e + 1),
					r = Math.round(l + (d - l) * n - h / 2),
					i = Math.round(u + (f - u) * n - h / 2);
				vB.fillRect(r, i, h, h);
			}
		}
		bB(vB, d, f, a, h * 2),
			(vB.fillStyle = m
				? `rgba(64, 228, 202, 0.95)`
				: `rgba(214, 218, 224, 0.95)`),
			vB.fill(),
			(vB.lineWidth = h),
			(vB.strokeStyle = `rgba(0, 0, 0, 0.8)`),
			vB.stroke(),
			uLe(
				vB,
				d,
				f,
				a,
				h,
				!0,
				m ? `rgba(190, 255, 248, 0.95)` : `rgba(255, 255, 255, 0.85)`,
				m ? `rgba(24, 160, 138, 0.9)` : `rgba(110, 116, 126, 0.8)`,
			),
			vB.restore(),
			this.renderTouchCursor();
	}
	renderTouchCursor() {
		if (
			T.crosshairTargeting.value ||
			this.lookId === null ||
			this.lookOnHud ||
			!vB
		)
			return;
		let e = mz.x,
			t = mz.y,
			n = (n) => {
				vB.beginPath();
				for (let r = 0; r <= 24; r++) {
					let i = -Math.PI / 2 + (r / 24) * Math.PI * 2,
						a = e + Math.cos(i) * n,
						o = t + Math.sin(i) * n;
					r === 0 ? vB.moveTo(a, o) : vB.lineTo(a, o);
				}
				vB.closePath();
			},
			r = vJ.miningProgress();
		vB.save(),
			(vB.lineJoin = `miter`),
			n(52),
			(vB.lineWidth = 6),
			(vB.strokeStyle = `rgba(0, 0, 0, 0.35)`),
			vB.stroke(),
			(vB.lineWidth = 3),
			(vB.strokeStyle = `rgba(255, 255, 255, 0.85)`),
			vB.stroke(),
			r != null &&
				r > 0 &&
				(n(52 * Math.min(1, r)),
				(vB.fillStyle = `rgba(255, 255, 255, 0.45)`),
				vB.fill()),
			vB.restore();
	}
};
function xB(e) {
	let t = e.target;
	return t instanceof Element && !!t.closest(`[data-hud-touch]`);
}
function SB(e, t) {
	for (let n = 0; n < e.length; n++) if (e[n].identifier === t) return !0;
	return !1;
}
var CB = new dLe(),
	wB = class e {
		static confirmExit(e) {
			return `You have attempted to leave this page. Are you sure?`;
		}
		static onEnter() {
			if (
				aB.location.startsWith(`/infoscreen`) ||
				$.info.statusModal != null ||
				$.info.menus.isOpen(`gameSummary`)
			) {
				document.exitPointerLock();
				return;
			}
			(window.onbeforeunload = e.confirmExit),
				(OP.enabled = !0),
				aB.navigate(`/play`),
				$.info.menus.closeMany(Xj),
				$.info.menus.close(`replayControls`),
				($.info.returningToGame = !1),
				$.resume();
		}
		static onExit() {
			(T.f1Mode.value = !1),
				EP.hide(),
				$.info.menus.isOpen(`fullscreenSuggestion`) ||
					(window.onbeforeunload = null),
				!Q.isChatting() &&
					Q.isActive() &&
					Z.getHealth() > 0 &&
					!$.info.menus.suppressesEscapeMenu &&
					($.info.menus.open(`escapeMenu`),
					($.escapeMenuOpenedAt = Date.now())),
				(OP.enabled = !1),
				$.pause();
		}
	};
function TB() {
	if (Q.isMobile) {
		$.info.menus.closeMany(Xj),
			($.info.returningToGame = !1),
			$.inGame() && aB.navigate(`/play`),
			CB.reset();
		return;
	}
	if (!$.inGame() || Z.getHealth() <= 0) return;
	if (DP.usingGamepad && !kB()) {
		DB();
		return;
	}
	let e = document.body;
	e.requestPointerLock =
		e.requestPointerLock ||
		e.mozRequestPointerLock ||
		e.webkitRequestPointerLock;
	try {
		e.requestPointerLock().catch(() => {});
	} catch {}
}
function EB() {
	if (DP.playing) {
		fLe();
		return;
	}
	document.exitPointerLock
		? document.exitPointerLock()
		: Q.isMobile
			? CB.reset()
			: S.warn(`exitPointerLock not supported`);
}
function DB() {
	DP.playing ||
		((DP.playing = !0),
		wB.onEnter(),
		OP.enabled
			? document.body.classList.add(`gamepad-playing`)
			: (DP.playing = !1));
}
function fLe() {
	DP.playing &&
		(wB.onExit(),
		(DP.playing = !1),
		document.body.classList.remove(`gamepad-playing`));
}
function OB(e) {
	e.preventDefault(), !DP.usingGamepad && setTimeout(TB, 100);
}
function kB() {
	let e = document.body;
	return (
		document.pointerLockElement === e ||
		document.mozPointerLockElement === e ||
		document.webkitPointerLockElement === e
	);
}
function AB(e) {
	kB()
		? (DP.playing &&
				((DP.playing = !1), document.body.classList.remove(`gamepad-playing`)),
			wB.onEnter())
		: wB.onExit();
}
function pLe() {
	if (
		!(
			`pointerLockElement` in document ||
			`mozPointerLockElement` in document ||
			`webkitPointerLockElement` in document
		)
	) {
		_Pe(`no pointer lock`);
		return;
	}
	document.addEventListener(`pointerlockchange`, AB, !1),
		document.addEventListener(`mozpointerlockchange`, AB, !1),
		document.addEventListener(`webkitpointerlockchange`, AB, !1),
		document.addEventListener(`pointerlockerror`, OB, !1),
		document.addEventListener(`mozpointerlockerror`, OB, !1),
		document.addEventListener(`webkitpointerlockerror`, OB, !1);
}
function mLe(e) {
	for (var t = e.length, n = 0, r = 0; r < t; ) {
		var i = e.charCodeAt(r++);
		if (!(i & 4294967168)) {
			n++;
			continue;
		} else if (!(i & 4294965248)) n += 2;
		else {
			if (i >= 55296 && i <= 56319 && r < t) {
				var a = e.charCodeAt(r);
				(a & 64512) == 56320 &&
					(++r, (i = ((i & 1023) << 10) + (a & 1023) + 65536));
			}
			i & 4294901760 ? (n += 4) : (n += 3);
		}
	}
	return n;
}
function hLe(e, t, n) {
	for (var r = e.length, i = n, a = 0; a < r; ) {
		var o = e.charCodeAt(a++);
		if (!(o & 4294967168)) {
			t[i++] = o;
			continue;
		} else if (!(o & 4294965248)) t[i++] = ((o >> 6) & 31) | 192;
		else {
			if (o >= 55296 && o <= 56319 && a < r) {
				var s = e.charCodeAt(a);
				(s & 64512) == 56320 &&
					(++a, (o = ((o & 1023) << 10) + (s & 1023) + 65536));
			}
			o & 4294901760
				? ((t[i++] = ((o >> 18) & 7) | 240),
					(t[i++] = ((o >> 12) & 63) | 128),
					(t[i++] = ((o >> 6) & 63) | 128))
				: ((t[i++] = ((o >> 12) & 15) | 224), (t[i++] = ((o >> 6) & 63) | 128));
		}
		t[i++] = (o & 63) | 128;
	}
}
var gLe = new TextEncoder(),
	_Le = 50;
function vLe(e, t, n) {
	gLe.encodeInto(e, t.subarray(n));
}
function yLe(e, t, n) {
	e.length > _Le ? vLe(e, t, n) : hLe(e, t, n);
}
var bLe = 4096;
function jB(e, t, n) {
	for (var r = t, i = r + n, a = [], o = ``; r < i; ) {
		var s = e[r++];
		if (!(s & 128)) a.push(s);
		else if ((s & 224) == 192) {
			var c = e[r++] & 63;
			a.push(((s & 31) << 6) | c);
		} else if ((s & 240) == 224) {
			var c = e[r++] & 63,
				l = e[r++] & 63;
			a.push(((s & 31) << 12) | (c << 6) | l);
		} else if ((s & 248) == 240) {
			var c = e[r++] & 63,
				l = e[r++] & 63,
				u = e[r++] & 63,
				d = ((s & 7) << 18) | (c << 12) | (l << 6) | u;
			d > 65535 &&
				((d -= 65536),
				a.push(((d >>> 10) & 1023) | 55296),
				(d = 56320 | (d & 1023))),
				a.push(d);
		} else a.push(s);
		a.length >= bLe &&
			((o += String.fromCharCode.apply(String, a)), (a.length = 0));
	}
	return a.length > 0 && (o += String.fromCharCode.apply(String, a)), o;
}
var xLe = new TextDecoder(),
	SLe = 200;
function CLe(e, t, n) {
	var r = e.subarray(t, t + n);
	return xLe.decode(r);
}
function wLe(e, t, n) {
	return n > SLe ? CLe(e, t, n) : jB(e, t, n);
}
var MB = (function () {
		function e(e, t) {
			(this.type = e), (this.data = t);
		}
		return e;
	})(),
	TLe = (function () {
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
					`Class extends value ` + String(n) + ` is not a constructor or null`,
				);
			e(t, n);
			function r() {
				this.constructor = t;
			}
			t.prototype =
				n === null ? Object.create(n) : ((r.prototype = n.prototype), new r());
		};
	})(),
	NB = (function (e) {
		TLe(t, e);
		function t(n) {
			var r = e.call(this, n) || this,
				i = Object.create(t.prototype);
			return (
				Object.setPrototypeOf(r, i),
				Object.defineProperty(r, "name", {
					configurable: !0,
					enumerable: !1,
					value: t.name,
				}),
				r
			);
		}
		return t;
	})(Error),
	PB = 4294967295;
function ELe(e, t, n) {
	var r = n / 4294967296,
		i = n;
	e.setUint32(t, r), e.setUint32(t + 4, i);
}
function FB(e, t, n) {
	var r = Math.floor(n / 4294967296),
		i = n;
	e.setUint32(t, r), e.setUint32(t + 4, i);
}
function IB(e, t) {
	var n = e.getInt32(t),
		r = e.getUint32(t + 4);
	return n * 4294967296 + r;
}
function DLe(e, t) {
	var n = e.getUint32(t),
		r = e.getUint32(t + 4);
	return n * 4294967296 + r;
}
var OLe = 4294967295,
	kLe = 17179869183;
function ALe(e) {
	var t = e.sec,
		n = e.nsec;
	if (t >= 0 && n >= 0 && t <= kLe)
		if (n === 0 && t <= OLe) {
			var r = new Uint8Array(4),
				i = new DataView(r.buffer);
			return i.setUint32(0, t), r;
		} else {
			var a = t / 4294967296,
				o = t & 4294967295,
				r = new Uint8Array(8),
				i = new DataView(r.buffer);
			return i.setUint32(0, (n << 2) | (a & 3)), i.setUint32(4, o), r;
		}
	else {
		var r = new Uint8Array(12),
			i = new DataView(r.buffer);
		return i.setUint32(0, n), FB(i, 4, t), r;
	}
}
function jLe(e) {
	var t = e.getTime(),
		n = Math.floor(t / 1e3),
		r = (t - n * 1e3) * 1e6,
		i = Math.floor(r / 1e9);
	return { sec: n + i, nsec: r - i * 1e9 };
}
function MLe(e) {
	return e instanceof Date ? ALe(jLe(e)) : null;
}
function NLe(e) {
	var t = new DataView(e.buffer, e.byteOffset, e.byteLength);
	switch (e.byteLength) {
		case 4:
			var n = t.getUint32(0),
				r = 0;
			return { sec: n, nsec: r };
		case 8:
			var i = t.getUint32(0),
				a = t.getUint32(4),
				n = (i & 3) * 4294967296 + a,
				r = i >>> 2;
			return { sec: n, nsec: r };
		case 12:
			var n = IB(t, 4),
				r = t.getUint32(0);
			return { sec: n, nsec: r };
		default:
			throw new NB(
				`Unrecognized data size for timestamp (expected 4, 8, or 12): ${e.length}`,
			);
	}
}
function PLe(e) {
	var t = NLe(e);
	return new Date(t.sec * 1e3 + t.nsec / 1e6);
}
var FLe = { type: -1, encode: MLe, decode: PLe },
	LB = (function () {
		function e() {
			(this.builtInEncoders = []),
				(this.builtInDecoders = []),
				(this.encoders = []),
				(this.decoders = []),
				this.register(FLe);
		}
		return (
			(e.prototype.register = function (e) {
				var t = e.type,
					n = e.encode,
					r = e.decode;
				if (t >= 0) (this.encoders[t] = n), (this.decoders[t] = r);
				else {
					var i = 1 + t;
					(this.builtInEncoders[i] = n), (this.builtInDecoders[i] = r);
				}
			}),
			(e.prototype.tryToEncode = function (e, t) {
				for (var n = 0; n < this.builtInEncoders.length; n++) {
					var r = this.builtInEncoders[n];
					if (r != null) {
						var i = r(e, t);
						if (i != null) {
							var a = -1 - n;
							return new MB(a, i);
						}
					}
				}
				for (var n = 0; n < this.encoders.length; n++) {
					var r = this.encoders[n];
					if (r != null) {
						var i = r(e, t);
						if (i != null) {
							var a = n;
							return new MB(a, i);
						}
					}
				}
				return e instanceof MB ? e : null;
			}),
			(e.prototype.decode = function (e, t, n) {
				var r = t < 0 ? this.builtInDecoders[-1 - t] : this.decoders[t];
				return r ? r(e, t, n) : new MB(t, e);
			}),
			(e.defaultCodec = new e()),
			e
		);
	})();
function RB(e) {
	return e instanceof Uint8Array
		? e
		: ArrayBuffer.isView(e)
			? new Uint8Array(e.buffer, e.byteOffset, e.byteLength)
			: e instanceof ArrayBuffer
				? new Uint8Array(e)
				: Uint8Array.from(e);
}
function ILe(e) {
	if (e instanceof ArrayBuffer) return new DataView(e);
	var t = RB(e);
	return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
var LLe = 2048,
	RLe = (function () {
		function e(e) {
			(this.extensionCodec = e?.extensionCodec ?? LB.defaultCodec),
				(this.context = e?.context),
				(this.useBigInt64 = e?.useBigInt64 ?? !1),
				(this.maxDepth = e?.maxDepth ?? 100),
				(this.initialBufferSize = e?.initialBufferSize ?? LLe),
				(this.sortKeys = e?.sortKeys ?? !1),
				(this.forceFloat32 = e?.forceFloat32 ?? !1),
				(this.ignoreUndefined = e?.ignoreUndefined ?? !1),
				(this.forceIntegerToFloat = e?.forceIntegerToFloat ?? !1),
				(this.pos = 0),
				(this.view = new DataView(new ArrayBuffer(this.initialBufferSize))),
				(this.bytes = new Uint8Array(this.view.buffer));
		}
		return (
			(e.prototype.reinitializeState = function () {
				this.pos = 0;
			}),
			(e.prototype.encodeSharedRef = function (e) {
				return (
					this.reinitializeState(),
					this.doEncode(e, 1),
					this.bytes.subarray(0, this.pos)
				);
			}),
			(e.prototype.encode = function (e) {
				return (
					this.reinitializeState(),
					this.doEncode(e, 1),
					this.bytes.slice(0, this.pos)
				);
			}),
			(e.prototype.doEncode = function (e, t) {
				if (t > this.maxDepth) throw Error(`Too deep objects in depth ${t}`);
				e == null
					? this.encodeNil()
					: typeof e == `boolean`
						? this.encodeBoolean(e)
						: typeof e == `number`
							? this.forceIntegerToFloat
								? this.encodeNumberAsFloat(e)
								: this.encodeNumber(e)
							: typeof e == `string`
								? this.encodeString(e)
								: this.useBigInt64 && typeof e == `bigint`
									? this.encodeBigInt64(e)
									: this.encodeObject(e, t);
			}),
			(e.prototype.ensureBufferSizeToWrite = function (e) {
				var t = this.pos + e;
				this.view.byteLength < t && this.resizeBuffer(t * 2);
			}),
			(e.prototype.resizeBuffer = function (e) {
				var t = new ArrayBuffer(e),
					n = new Uint8Array(t),
					r = new DataView(t);
				n.set(this.bytes), (this.view = r), (this.bytes = n);
			}),
			(e.prototype.encodeNil = function () {
				this.writeU8(192);
			}),
			(e.prototype.encodeBoolean = function (e) {
				e === !1 ? this.writeU8(194) : this.writeU8(195);
			}),
			(e.prototype.encodeNumber = function (e) {
				!this.forceIntegerToFloat && Number.isSafeInteger(e)
					? e >= 0
						? e < 128
							? this.writeU8(e)
							: e < 256
								? (this.writeU8(204), this.writeU8(e))
								: e < 65536
									? (this.writeU8(205), this.writeU16(e))
									: e < 4294967296
										? (this.writeU8(206), this.writeU32(e))
										: this.useBigInt64
											? this.encodeNumberAsFloat(e)
											: (this.writeU8(207), this.writeU64(e))
						: e >= -32
							? this.writeU8(224 | (e + 32))
							: e >= -128
								? (this.writeU8(208), this.writeI8(e))
								: e >= -32768
									? (this.writeU8(209), this.writeI16(e))
									: e >= -2147483648
										? (this.writeU8(210), this.writeI32(e))
										: this.useBigInt64
											? this.encodeNumberAsFloat(e)
											: (this.writeU8(211), this.writeI64(e))
					: this.encodeNumberAsFloat(e);
			}),
			(e.prototype.encodeNumberAsFloat = function (e) {
				this.forceFloat32
					? (this.writeU8(202), this.writeF32(e))
					: (this.writeU8(203), this.writeF64(e));
			}),
			(e.prototype.encodeBigInt64 = function (e) {
				e >= BigInt(0)
					? (this.writeU8(207), this.writeBigUint64(e))
					: (this.writeU8(211), this.writeBigInt64(e));
			}),
			(e.prototype.writeStringHeader = function (e) {
				if (e < 32) this.writeU8(160 + e);
				else if (e < 256) this.writeU8(217), this.writeU8(e);
				else if (e < 65536) this.writeU8(218), this.writeU16(e);
				else if (e < 4294967296) this.writeU8(219), this.writeU32(e);
				else throw Error(`Too long string: ${e} bytes in UTF-8`);
			}),
			(e.prototype.encodeString = function (e) {
				var t = 5,
					n = mLe(e);
				this.ensureBufferSizeToWrite(t + n),
					this.writeStringHeader(n),
					yLe(e, this.bytes, this.pos),
					(this.pos += n);
			}),
			(e.prototype.encodeObject = function (e, t) {
				var n = this.extensionCodec.tryToEncode(e, this.context);
				if (n != null) this.encodeExtension(n);
				else if (Array.isArray(e)) this.encodeArray(e, t);
				else if (ArrayBuffer.isView(e)) this.encodeBinary(e);
				else if (typeof e == `object`) this.encodeMap(e, t);
				else
					throw Error(
						`Unrecognized object: ${Object.prototype.toString.apply(e)}`,
					);
			}),
			(e.prototype.encodeBinary = function (e) {
				var t = e.byteLength;
				if (t < 256) this.writeU8(196), this.writeU8(t);
				else if (t < 65536) this.writeU8(197), this.writeU16(t);
				else if (t < 4294967296) this.writeU8(198), this.writeU32(t);
				else throw Error(`Too large binary: ${t}`);
				var n = RB(e);
				this.writeU8a(n);
			}),
			(e.prototype.encodeArray = function (e, t) {
				var n = e.length;
				if (n < 16) this.writeU8(144 + n);
				else if (n < 65536) this.writeU8(220), this.writeU16(n);
				else if (n < 4294967296) this.writeU8(221), this.writeU32(n);
				else throw Error(`Too large array: ${n}`);
				for (var r = 0, i = e; r < i.length; r++) {
					var a = i[r];
					this.doEncode(a, t + 1);
				}
			}),
			(e.prototype.countWithoutUndefined = function (e, t) {
				for (var n = 0, r = 0, i = t; r < i.length; r++)
					e[i[r]] !== void 0 && n++;
				return n;
			}),
			(e.prototype.encodeMap = function (e, t) {
				var n = Object.keys(e);
				this.sortKeys && n.sort();
				var r = this.ignoreUndefined
					? this.countWithoutUndefined(e, n)
					: n.length;
				if (r < 16) this.writeU8(128 + r);
				else if (r < 65536) this.writeU8(222), this.writeU16(r);
				else if (r < 4294967296) this.writeU8(223), this.writeU32(r);
				else throw Error(`Too large map object: ${r}`);
				for (var i = 0, a = n; i < a.length; i++) {
					var o = a[i],
						s = e[o];
					(this.ignoreUndefined && s === void 0) ||
						(this.encodeString(o), this.doEncode(s, t + 1));
				}
			}),
			(e.prototype.encodeExtension = function (e) {
				var t = e.data.length;
				if (t === 1) this.writeU8(212);
				else if (t === 2) this.writeU8(213);
				else if (t === 4) this.writeU8(214);
				else if (t === 8) this.writeU8(215);
				else if (t === 16) this.writeU8(216);
				else if (t < 256) this.writeU8(199), this.writeU8(t);
				else if (t < 65536) this.writeU8(200), this.writeU16(t);
				else if (t < 4294967296) this.writeU8(201), this.writeU32(t);
				else throw Error(`Too large extension object: ${t}`);
				this.writeI8(e.type), this.writeU8a(e.data);
			}),
			(e.prototype.writeU8 = function (e) {
				this.ensureBufferSizeToWrite(1),
					this.view.setUint8(this.pos, e),
					this.pos++;
			}),
			(e.prototype.writeU8a = function (e) {
				var t = e.length;
				this.ensureBufferSizeToWrite(t),
					this.bytes.set(e, this.pos),
					(this.pos += t);
			}),
			(e.prototype.writeI8 = function (e) {
				this.ensureBufferSizeToWrite(1),
					this.view.setInt8(this.pos, e),
					this.pos++;
			}),
			(e.prototype.writeU16 = function (e) {
				this.ensureBufferSizeToWrite(2),
					this.view.setUint16(this.pos, e),
					(this.pos += 2);
			}),
			(e.prototype.writeI16 = function (e) {
				this.ensureBufferSizeToWrite(2),
					this.view.setInt16(this.pos, e),
					(this.pos += 2);
			}),
			(e.prototype.writeU32 = function (e) {
				this.ensureBufferSizeToWrite(4),
					this.view.setUint32(this.pos, e),
					(this.pos += 4);
			}),
			(e.prototype.writeI32 = function (e) {
				this.ensureBufferSizeToWrite(4),
					this.view.setInt32(this.pos, e),
					(this.pos += 4);
			}),
			(e.prototype.writeF32 = function (e) {
				this.ensureBufferSizeToWrite(4),
					this.view.setFloat32(this.pos, e),
					(this.pos += 4);
			}),
			(e.prototype.writeF64 = function (e) {
				this.ensureBufferSizeToWrite(8),
					this.view.setFloat64(this.pos, e),
					(this.pos += 8);
			}),
			(e.prototype.writeU64 = function (e) {
				this.ensureBufferSizeToWrite(8),
					ELe(this.view, this.pos, e),
					(this.pos += 8);
			}),
			(e.prototype.writeI64 = function (e) {
				this.ensureBufferSizeToWrite(8),
					FB(this.view, this.pos, e),
					(this.pos += 8);
			}),
			(e.prototype.writeBigUint64 = function (e) {
				this.ensureBufferSizeToWrite(8),
					this.view.setBigUint64(this.pos, e),
					(this.pos += 8);
			}),
			(e.prototype.writeBigInt64 = function (e) {
				this.ensureBufferSizeToWrite(8),
					this.view.setBigInt64(this.pos, e),
					(this.pos += 8);
			}),
			e
		);
	})();
function zLe(e, t) {
	return new RLe(t).encodeSharedRef(e);
}
function zB(e) {
	return `${e < 0 ? `-` : ``}0x${Math.abs(e).toString(16).padStart(2, `0`)}`;
}
var BLe = 16,
	VLe = 16,
	HLe = (function () {
		function e(e, t) {
			e === void 0 && (e = BLe),
				t === void 0 && (t = VLe),
				(this.maxKeyLength = e),
				(this.maxLengthPerKey = t),
				(this.hit = 0),
				(this.miss = 0),
				(this.caches = []);
			for (var n = 0; n < this.maxKeyLength; n++) this.caches.push([]);
		}
		return (
			(e.prototype.canBeCached = function (e) {
				return e > 0 && e <= this.maxKeyLength;
			}),
			(e.prototype.find = function (e, t, n) {
				var r = this.caches[n - 1];
				FIND_CHUNK: for (var i = 0, a = r; i < a.length; i++) {
					for (var o = a[i], s = o.bytes, c = 0; c < n; c++)
						if (s[c] !== e[t + c]) continue FIND_CHUNK;
					return o.str;
				}
				return null;
			}),
			(e.prototype.store = function (e, t) {
				var n = this.caches[e.length - 1],
					r = { bytes: e, str: t };
				n.length >= this.maxLengthPerKey
					? (n[(Math.random() * n.length) | 0] = r)
					: n.push(r);
			}),
			(e.prototype.decode = function (e, t, n) {
				var r = this.find(e, t, n);
				if (r != null) return this.hit++, r;
				this.miss++;
				var i = jB(e, t, n),
					a = Uint8Array.prototype.slice.call(e, t, t + n);
				return this.store(a, i), i;
			}),
			e
		);
	})(),
	ULe = function (e, t, n, r) {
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
	BB = function (e, t) {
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
		function c(s) {
			if (r) throw TypeError(`Generator is already executing.`);
			for (; o && ((o = 0), s[0] && (n = 0)), n; )
				try {
					if (
						((r = 1),
						i &&
							(a =
								s[0] & 2
									? i.return
									: s[0]
										? i.throw || ((a = i.return) && a.call(i), 0)
										: i.next) &&
							!(a = a.call(i, s[1])).done)
					)
						return a;
					switch (((i = 0), a && (s = [s[0] & 2, a.value]), s[0])) {
						case 0:
						case 1:
							a = s;
							break;
						case 4:
							return n.label++, { value: s[1], done: !1 };
						case 5:
							n.label++, (i = s[1]), (s = [0]);
							continue;
						case 7:
							(s = n.ops.pop()), n.trys.pop();
							continue;
						default:
							if (
								((a = n.trys), !(a = a.length > 0 && a[a.length - 1])) &&
								(s[0] === 6 || s[0] === 2)
							) {
								n = 0;
								continue;
							}
							if (s[0] === 3 && (!a || (s[1] > a[0] && s[1] < a[3]))) {
								n.label = s[1];
								break;
							}
							if (s[0] === 6 && n.label < a[1]) {
								(n.label = a[1]), (a = s);
								break;
							}
							if (a && n.label < a[2]) {
								(n.label = a[2]), n.ops.push(s);
								break;
							}
							a[2] && n.ops.pop(), n.trys.pop();
							continue;
					}
					s = t.call(e, n);
				} catch (e) {
					(s = [6, e]), (i = 0);
				} finally {
					r = a = 0;
				}
			if (s[0] & 5) throw s[1];
			return { value: s[0] ? s[1] : void 0, done: !0 };
		}
	},
	VB = function (e) {
		if (!Symbol.asyncIterator)
			throw TypeError(`Symbol.asyncIterator is not defined.`);
		var t = e[Symbol.asyncIterator],
			n;
		return t
			? t.call(e)
			: ((e =
					typeof __values == `function` ? __values(e) : e[Symbol.iterator]()),
				(n = {}),
				r(`next`),
				r(`throw`),
				r(`return`),
				(n[Symbol.asyncIterator] = function () {
					return this;
				}),
				n);
		function r(t) {
			n[t] =
				e[t] &&
				function (n) {
					return new Promise(function (r, a) {
						(n = e[t](n)), i(r, a, n.done, n.value);
					});
				};
		}
		function i(e, t, n, r) {
			Promise.resolve(r).then(function (t) {
				e({ value: t, done: n });
			}, t);
		}
	},
	HB = function (e) {
		return this instanceof HB ? ((this.v = e), this) : new HB(e);
	},
	WLe = function (e, t, n) {
		if (!Symbol.asyncIterator)
			throw TypeError(`Symbol.asyncIterator is not defined.`);
		var r = n.apply(e, t || []),
			i,
			a = [];
		return (
			(i = {}),
			o(`next`),
			o(`throw`),
			o(`return`),
			(i[Symbol.asyncIterator] = function () {
				return this;
			}),
			i
		);
		function o(e) {
			r[e] &&
				(i[e] = function (t) {
					return new Promise(function (n, r) {
						a.push([e, t, n, r]) > 1 || s(e, t);
					});
				});
		}
		function s(e, t) {
			try {
				c(r[e](t));
			} catch (e) {
				d(a[0][3], e);
			}
		}
		function c(e) {
			e.value instanceof HB
				? Promise.resolve(e.value.v).then(l, u)
				: d(a[0][2], e);
		}
		function l(e) {
			s(`next`, e);
		}
		function u(e) {
			s(`throw`, e);
		}
		function d(e, t) {
			e(t), a.shift(), a.length && s(a[0][0], a[0][1]);
		}
	},
	UB = `array`,
	WB = `map_key`,
	GLe = `map_value`,
	KLe = function (e) {
		return typeof e == `string` || typeof e == `number`;
	},
	GB = -1,
	KB = new DataView(new ArrayBuffer(0)),
	qLe = new Uint8Array(KB.buffer);
try {
	KB.getInt8(0);
} catch (e) {
	if (!(e instanceof RangeError))
		throw Error(
			`This module is not supported in the current JavaScript engine because DataView does not throw RangeError on out-of-bounds access`,
		);
}
var qB = RangeError,
	JB = new qB(`Insufficient data`),
	JLe = new HLe(),
	YLe = (function () {
		function e(e) {
			(this.totalPos = 0),
				(this.pos = 0),
				(this.view = KB),
				(this.bytes = qLe),
				(this.headByte = GB),
				(this.stack = []),
				(this.extensionCodec = e?.extensionCodec ?? LB.defaultCodec),
				(this.context = e?.context),
				(this.useBigInt64 = e?.useBigInt64 ?? !1),
				(this.maxStrLength = e?.maxStrLength ?? PB),
				(this.maxBinLength = e?.maxBinLength ?? PB),
				(this.maxArrayLength = e?.maxArrayLength ?? PB),
				(this.maxMapLength = e?.maxMapLength ?? PB),
				(this.maxExtLength = e?.maxExtLength ?? PB),
				(this.keyDecoder = e?.keyDecoder === void 0 ? JLe : e.keyDecoder);
		}
		return (
			(e.prototype.reinitializeState = function () {
				(this.totalPos = 0), (this.headByte = GB), (this.stack.length = 0);
			}),
			(e.prototype.setBuffer = function (e) {
				(this.bytes = RB(e)), (this.view = ILe(this.bytes)), (this.pos = 0);
			}),
			(e.prototype.appendBuffer = function (e) {
				if (this.headByte === GB && !this.hasRemaining(1)) this.setBuffer(e);
				else {
					var t = this.bytes.subarray(this.pos),
						n = RB(e),
						r = new Uint8Array(t.length + n.length);
					r.set(t), r.set(n, t.length), this.setBuffer(r);
				}
			}),
			(e.prototype.hasRemaining = function (e) {
				return this.view.byteLength - this.pos >= e;
			}),
			(e.prototype.createExtraByteError = function (e) {
				var t = this,
					n = t.view,
					r = t.pos;
				return RangeError(
					`Extra ${n.byteLength - r} of ${n.byteLength} byte(s) found at buffer[${e}]`,
				);
			}),
			(e.prototype.decode = function (e) {
				this.reinitializeState(), this.setBuffer(e);
				var t = this.doDecodeSync();
				if (this.hasRemaining(1)) throw this.createExtraByteError(this.pos);
				return t;
			}),
			(e.prototype.decodeMulti = function (e) {
				return BB(this, function (t) {
					switch (t.label) {
						case 0:
							this.reinitializeState(), this.setBuffer(e), (t.label = 1);
						case 1:
							return this.hasRemaining(1) ? [4, this.doDecodeSync()] : [3, 3];
						case 2:
							return t.sent(), [3, 1];
						case 3:
							return [2];
					}
				});
			}),
			(e.prototype.decodeAsync = function (e) {
				var t, n, r, i, a, o, s;
				return ULe(this, void 0, void 0, function () {
					var c, l, u, d, f, p, m, h;
					return BB(this, function (g) {
						switch (g.label) {
							case 0:
								(c = !1), (g.label = 1);
							case 1:
								g.trys.push([1, 6, 7, 12]),
									(t = !0),
									(n = VB(e)),
									(g.label = 2);
							case 2:
								return [4, n.next()];
							case 3:
								if (((r = g.sent()), (i = r.done), i)) return [3, 5];
								(s = r.value), (t = !1);
								try {
									if (((u = s), c))
										throw this.createExtraByteError(this.totalPos);
									this.appendBuffer(u);
									try {
										(l = this.doDecodeSync()), (c = !0);
									} catch (e) {
										if (!(e instanceof qB)) throw e;
									}
									this.totalPos += this.pos;
								} finally {
									t = !0;
								}
								g.label = 4;
							case 4:
								return [3, 2];
							case 5:
								return [3, 12];
							case 6:
								return (d = g.sent()), (a = { error: d }), [3, 12];
							case 7:
								return (
									g.trys.push([7, , 10, 11]),
									!t && !i && (o = n.return) ? [4, o.call(n)] : [3, 9]
								);
							case 8:
								g.sent(), (g.label = 9);
							case 9:
								return [3, 11];
							case 10:
								if (a) throw a.error;
								return [7];
							case 11:
								return [7];
							case 12:
								if (c) {
									if (this.hasRemaining(1))
										throw this.createExtraByteError(this.totalPos);
									return [2, l];
								}
								throw (
									((f = this),
									(p = f.headByte),
									(m = f.pos),
									(h = f.totalPos),
									RangeError(
										`Insufficient data in parsing ${zB(p)} at ${h} (${m} in the current buffer)`,
									))
								);
						}
					});
				});
			}),
			(e.prototype.decodeArrayStream = function (e) {
				return this.decodeMultiAsync(e, !0);
			}),
			(e.prototype.decodeStream = function (e) {
				return this.decodeMultiAsync(e, !1);
			}),
			(e.prototype.decodeMultiAsync = function (e, t) {
				return WLe(this, arguments, function () {
					var n, r, i, a, o, s, c, l, u, d, f, p;
					return BB(this, function (m) {
						switch (m.label) {
							case 0:
								(n = t), (r = -1), (m.label = 1);
							case 1:
								m.trys.push([1, 15, 16, 21]),
									(i = !0),
									(a = VB(e)),
									(m.label = 2);
							case 2:
								return [4, HB(a.next())];
							case 3:
								if (((o = m.sent()), (u = o.done), u)) return [3, 14];
								(p = o.value), (i = !1), (m.label = 4);
							case 4:
								if ((m.trys.push([4, , 12, 13]), (s = p), t && r === 0))
									throw this.createExtraByteError(this.totalPos);
								this.appendBuffer(s),
									n && ((r = this.readArraySize()), (n = !1), this.complete()),
									(m.label = 5);
							case 5:
								m.trys.push([5, 10, , 11]), (m.label = 6);
							case 6:
								return [4, HB(this.doDecodeSync())];
							case 7:
								return [4, m.sent()];
							case 8:
								return m.sent(), --r === 0 ? [3, 9] : [3, 6];
							case 9:
								return [3, 11];
							case 10:
								if (((c = m.sent()), !(c instanceof qB))) throw c;
								return [3, 11];
							case 11:
								return (this.totalPos += this.pos), [3, 13];
							case 12:
								return (i = !0), [7];
							case 13:
								return [3, 2];
							case 14:
								return [3, 21];
							case 15:
								return (l = m.sent()), (d = { error: l }), [3, 21];
							case 16:
								return (
									m.trys.push([16, , 19, 20]),
									!i && !u && (f = a.return) ? [4, HB(f.call(a))] : [3, 18]
								);
							case 17:
								m.sent(), (m.label = 18);
							case 18:
								return [3, 20];
							case 19:
								if (d) throw d.error;
								return [7];
							case 20:
								return [7];
							case 21:
								return [2];
						}
					});
				});
			}),
			(e.prototype.doDecodeSync = function () {
				DECODE: for (;;) {
					var e = this.readHeadByte(),
						t = void 0;
					if (e >= 224) t = e - 256;
					else if (e < 192)
						if (e < 128) t = e;
						else if (e < 144) {
							var n = e - 128;
							if (n !== 0) {
								this.pushMapState(n), this.complete();
								continue DECODE;
							} else t = {};
						} else if (e < 160) {
							var n = e - 144;
							if (n !== 0) {
								this.pushArrayState(n), this.complete();
								continue DECODE;
							} else t = [];
						} else {
							var r = e - 160;
							t = this.decodeUtf8String(r, 0);
						}
					else if (e === 192) t = null;
					else if (e === 194) t = !1;
					else if (e === 195) t = !0;
					else if (e === 202) t = this.readF32();
					else if (e === 203) t = this.readF64();
					else if (e === 204) t = this.readU8();
					else if (e === 205) t = this.readU16();
					else if (e === 206) t = this.readU32();
					else if (e === 207)
						t = this.useBigInt64 ? this.readU64AsBigInt() : this.readU64();
					else if (e === 208) t = this.readI8();
					else if (e === 209) t = this.readI16();
					else if (e === 210) t = this.readI32();
					else if (e === 211)
						t = this.useBigInt64 ? this.readI64AsBigInt() : this.readI64();
					else if (e === 217) {
						var r = this.lookU8();
						t = this.decodeUtf8String(r, 1);
					} else if (e === 218) {
						var r = this.lookU16();
						t = this.decodeUtf8String(r, 2);
					} else if (e === 219) {
						var r = this.lookU32();
						t = this.decodeUtf8String(r, 4);
					} else if (e === 220) {
						var n = this.readU16();
						if (n !== 0) {
							this.pushArrayState(n), this.complete();
							continue DECODE;
						} else t = [];
					} else if (e === 221) {
						var n = this.readU32();
						if (n !== 0) {
							this.pushArrayState(n), this.complete();
							continue DECODE;
						} else t = [];
					} else if (e === 222) {
						var n = this.readU16();
						if (n !== 0) {
							this.pushMapState(n), this.complete();
							continue DECODE;
						} else t = {};
					} else if (e === 223) {
						var n = this.readU32();
						if (n !== 0) {
							this.pushMapState(n), this.complete();
							continue DECODE;
						} else t = {};
					} else if (e === 196) {
						var n = this.lookU8();
						t = this.decodeBinary(n, 1);
					} else if (e === 197) {
						var n = this.lookU16();
						t = this.decodeBinary(n, 2);
					} else if (e === 198) {
						var n = this.lookU32();
						t = this.decodeBinary(n, 4);
					} else if (e === 212) t = this.decodeExtension(1, 0);
					else if (e === 213) t = this.decodeExtension(2, 0);
					else if (e === 214) t = this.decodeExtension(4, 0);
					else if (e === 215) t = this.decodeExtension(8, 0);
					else if (e === 216) t = this.decodeExtension(16, 0);
					else if (e === 199) {
						var n = this.lookU8();
						t = this.decodeExtension(n, 1);
					} else if (e === 200) {
						var n = this.lookU16();
						t = this.decodeExtension(n, 2);
					} else if (e === 201) {
						var n = this.lookU32();
						t = this.decodeExtension(n, 4);
					} else throw new NB(`Unrecognized type byte: ${zB(e)}`);
					this.complete();
					for (var i = this.stack; i.length > 0; ) {
						var a = i[i.length - 1];
						if (a.type === UB)
							if (
								((a.array[a.position] = t), a.position++, a.position === a.size)
							)
								i.pop(), (t = a.array);
							else continue DECODE;
						else if (a.type === WB) {
							if (!KLe(t))
								throw new NB(
									`The type of key must be string or number but ` + typeof t,
								);
							if (t === `__proto__`)
								throw new NB(`The key __proto__ is not allowed`);
							(a.key = t), (a.type = GLe);
							continue DECODE;
						} else if (
							((a.map[a.key] = t), a.readCount++, a.readCount === a.size)
						)
							i.pop(), (t = a.map);
						else {
							(a.key = null), (a.type = WB);
							continue DECODE;
						}
					}
					return t;
				}
			}),
			(e.prototype.readHeadByte = function () {
				return (
					this.headByte === GB && (this.headByte = this.readU8()), this.headByte
				);
			}),
			(e.prototype.complete = function () {
				this.headByte = GB;
			}),
			(e.prototype.readArraySize = function () {
				var e = this.readHeadByte();
				switch (e) {
					case 220:
						return this.readU16();
					case 221:
						return this.readU32();
					default:
						if (e < 160) return e - 144;
						throw new NB(`Unrecognized array type byte: ${zB(e)}`);
				}
			}),
			(e.prototype.pushMapState = function (e) {
				if (e > this.maxMapLength)
					throw new NB(
						`Max length exceeded: map length (${e}) > maxMapLengthLength (${this.maxMapLength})`,
					);
				this.stack.push({
					type: WB,
					size: e,
					key: null,
					readCount: 0,
					map: {},
				});
			}),
			(e.prototype.pushArrayState = function (e) {
				if (e > this.maxArrayLength)
					throw new NB(
						`Max length exceeded: array length (${e}) > maxArrayLength (${this.maxArrayLength})`,
					);
				this.stack.push({ type: UB, size: e, array: Array(e), position: 0 });
			}),
			(e.prototype.decodeUtf8String = function (e, t) {
				if (e > this.maxStrLength)
					throw new NB(
						`Max length exceeded: UTF-8 byte length (${e}) > maxStrLength (${this.maxStrLength})`,
					);
				if (this.bytes.byteLength < this.pos + t + e) throw JB;
				var n = this.pos + t,
					r =
						this.stateIsMapKey() && this.keyDecoder?.canBeCached(e)
							? this.keyDecoder.decode(this.bytes, n, e)
							: wLe(this.bytes, n, e);
				return (this.pos += t + e), r;
			}),
			(e.prototype.stateIsMapKey = function () {
				return this.stack.length > 0
					? this.stack[this.stack.length - 1].type === WB
					: !1;
			}),
			(e.prototype.decodeBinary = function (e, t) {
				if (e > this.maxBinLength)
					throw new NB(
						`Max length exceeded: bin length (${e}) > maxBinLength (${this.maxBinLength})`,
					);
				if (!this.hasRemaining(e + t)) throw JB;
				var n = this.pos + t,
					r = this.bytes.subarray(n, n + e);
				return (this.pos += t + e), r;
			}),
			(e.prototype.decodeExtension = function (e, t) {
				if (e > this.maxExtLength)
					throw new NB(
						`Max length exceeded: ext length (${e}) > maxExtLength (${this.maxExtLength})`,
					);
				var n = this.view.getInt8(this.pos + t),
					r = this.decodeBinary(e, t + 1);
				return this.extensionCodec.decode(r, n, this.context);
			}),
			(e.prototype.lookU8 = function () {
				return this.view.getUint8(this.pos);
			}),
			(e.prototype.lookU16 = function () {
				return this.view.getUint16(this.pos);
			}),
			(e.prototype.lookU32 = function () {
				return this.view.getUint32(this.pos);
			}),
			(e.prototype.readU8 = function () {
				var e = this.view.getUint8(this.pos);
				return this.pos++, e;
			}),
			(e.prototype.readI8 = function () {
				var e = this.view.getInt8(this.pos);
				return this.pos++, e;
			}),
			(e.prototype.readU16 = function () {
				var e = this.view.getUint16(this.pos);
				return (this.pos += 2), e;
			}),
			(e.prototype.readI16 = function () {
				var e = this.view.getInt16(this.pos);
				return (this.pos += 2), e;
			}),
			(e.prototype.readU32 = function () {
				var e = this.view.getUint32(this.pos);
				return (this.pos += 4), e;
			}),
			(e.prototype.readI32 = function () {
				var e = this.view.getInt32(this.pos);
				return (this.pos += 4), e;
			}),
			(e.prototype.readU64 = function () {
				var e = DLe(this.view, this.pos);
				return (this.pos += 8), e;
			}),
			(e.prototype.readI64 = function () {
				var e = IB(this.view, this.pos);
				return (this.pos += 8), e;
			}),
			(e.prototype.readU64AsBigInt = function () {
				var e = this.view.getBigUint64(this.pos);
				return (this.pos += 8), e;
			}),
			(e.prototype.readI64AsBigInt = function () {
				var e = this.view.getBigInt64(this.pos);
				return (this.pos += 8), e;
			}),
			(e.prototype.readF32 = function () {
				var e = this.view.getFloat32(this.pos);
				return (this.pos += 4), e;
			}),
			(e.prototype.readF64 = function () {
				var e = this.view.getFloat64(this.pos);
				return (this.pos += 8), e;
			}),
			e
		);
	})();
function XLe(e, t) {
	return new YLe(t).decode(e);
}
function YB(e) {
	if (e) return ZLe(e);
}
function ZLe(e) {
	for (var t in YB.prototype) e[t] = YB.prototype[t];
	return e;
}
(YB.prototype.on = YB.prototype.addEventListener =
	function (e, t) {
		return (
			(this._callbacks = this._callbacks || {}),
			(this._callbacks[`$` + e] = this._callbacks[`$` + e] || []).push(t),
			this
		);
	}),
	(YB.prototype.once = function (e, t) {
		function n() {
			this.off(e, n), t.apply(this, arguments);
		}
		return (n.fn = t), this.on(e, n), this;
	}),
	(YB.prototype.off =
		YB.prototype.removeListener =
		YB.prototype.removeAllListeners =
		YB.prototype.removeEventListener =
			function (e, t) {
				if (((this._callbacks = this._callbacks || {}), arguments.length == 0))
					return (this._callbacks = {}), this;
				var n = this._callbacks[`$` + e];
				if (!n) return this;
				if (arguments.length == 1) return delete this._callbacks[`$` + e], this;
				for (var r, i = 0; i < n.length; i++)
					if (((r = n[i]), r === t || r.fn === t)) {
						n.splice(i, 1);
						break;
					}
				return n.length === 0 && delete this._callbacks[`$` + e], this;
			}),
	(YB.prototype.emit = function (e) {
		this._callbacks = this._callbacks || {};
		for (
			var t = Array(arguments.length - 1), n = this._callbacks[`$` + e], r = 1;
			r < arguments.length;
			r++
		)
			t[r - 1] = arguments[r];
		if (n) {
			n = n.slice(0);
			for (var r = 0, i = n.length; r < i; ++r) n[r].apply(this, t);
		}
		return this;
	}),
	(YB.prototype.emitReserved = YB.prototype.emit),
	(YB.prototype.listeners = function (e) {
		return (
			(this._callbacks = this._callbacks || {}), this._callbacks[`$` + e] || []
		);
	}),
	(YB.prototype.hasListeners = function (e) {
		return !!this.listeners(e).length;
	});
var XB = (function (e) {
		return (
			(e[(e.CONNECT = 0)] = `CONNECT`),
			(e[(e.DISCONNECT = 1)] = `DISCONNECT`),
			(e[(e.EVENT = 2)] = `EVENT`),
			(e[(e.ACK = 3)] = `ACK`),
			(e[(e.CONNECT_ERROR = 4)] = `CONNECT_ERROR`),
			e
		);
	})({}),
	QLe = class extends YB {
		checkPacket(e) {
			if (!(Number.isInteger(e.type) && e.type >= 0 && e.type <= 4))
				throw Error(`invalid packet type`);
			if (!this.isDataValid(e)) throw Error(`invalid payload`);
			if (!(e.id == null || Number.isInteger(e.id)))
				throw Error(`invalid packet id`);
		}
		isDataValid(e) {
			switch (e.type) {
				case 0:
					return (
						e.data == null ||
						Object.prototype.toString.call(e.data) === `[object Object]`
					);
				case 1:
					return e.data == null;
				case 4:
					return (
						typeof e.data == `string` ||
						Object.prototype.toString.call(e.data) === `[object Object]`
					);
				default:
					return Array.isArray(e.data);
			}
		}
		destroy() {}
	};
function ZB(e) {
	let t = 1779033703 ^ e.length;
	for (let n = 0; n < e.length; n++)
		(t = Math.imul(t ^ e.charCodeAt(n), 3432918353)),
			(t = (t << 13) | (t >>> 19));
	return () => (
		(t = Math.imul(t ^ (t >>> 16), 2246822507)),
		(t = Math.imul(t ^ (t >>> 13), 3266489909)),
		(t ^= t >>> 16),
		t >>> 0
	);
}
function QB(e) {
	return () => {
		(e |= 0), (e = (e + 1831565813) | 0);
		let t = Math.imul(e ^ (e >>> 15), 1 | e);
		return (
			(t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
			((t ^ (t >>> 14)) >>> 0) / 4294967296
		);
	};
}
function $B(e, t, n, r) {
	for (let i = n - 1; i > t; i--) {
		let n = t + Math.floor(r() * (i - t + 1)),
			a = e[i];
		(e[i] = e[n]), (e[n] = a);
	}
}
function eV(e) {
	let t = 1779033703,
		n = 3144134277,
		r = 1013904242,
		i = 2773480762;
	for (let a = 0; a < e.length; a++) {
		let o = e.charCodeAt(a);
		(t = n ^ Math.imul(t ^ o, 597399067)),
			(n = r ^ Math.imul(n ^ o, 2869860233)),
			(r = i ^ Math.imul(r ^ o, 951274213)),
			(i = t ^ Math.imul(i ^ o, 2716044179));
	}
	return (
		(t = Math.imul(r ^ (t >>> 18), 597399067)),
		(n = Math.imul(i ^ (n >>> 22), 2869860233)),
		(r = Math.imul(t ^ (r >>> 17), 951274213)),
		(i = Math.imul(n ^ (i >>> 19), 2716044179)),
		[(t ^ n ^ r ^ i) >>> 0, (n ^ t) >>> 0, (r ^ t) >>> 0, (i ^ t) >>> 0]
	);
}
function tV(e, t, n, r) {
	return () => {
		(e |= 0), (t |= 0), (n |= 0), (r |= 0);
		let i = (((e + t) | 0) + r) | 0;
		return (
			(r = (r + 1) | 0),
			(e = t ^ (t >>> 9)),
			(t = (n + (n << 3)) | 0),
			(n = (n << 21) | (n >>> 11)),
			(n = (n + i) | 0),
			(i >>> 0) / 4294967296
		);
	};
}
function nV(e, t, n, r) {
	let i = [],
		a = new Map();
	for (let e = t; e < n; e++) i.push(e), a.set(e, r());
	i.sort((e, t) => {
		let n = a.get(e),
			r = a.get(t);
		return n === r ? e - t : n - r;
	});
	for (let n = 0; n < i.length; n++) e[t + n] = i[n];
}
function $Le(e, t, n = 101, r = 64) {
	let i = Array.from({ length: n }, (e, t) => t),
		a = Math.min(r, n);
	if (t !== 0)
		if (t === 1) {
			let t = QB(ZB(`mb-perm|v1|lo|${e}`)()),
				o = QB(ZB(`mb-perm|v1|hi|${e}`)());
			$B(i, 0, a, t), n > r && $B(i, r, n, o);
		} else {
			let [o, s, c, l] = eV(`mb-perm|v${t}|lo|${e}`),
				[u, d, f, p] = eV(`mb-perm|v${t}|hi|${e}`);
			nV(i, 0, a, tV(o, s, c, l)), n > r && nV(i, r, n, tV(u, d, f, p));
		}
	let o = Array(n);
	for (let e = 0; e < n; e++) o[i[e]] = e;
	return { perm: i, invPerm: o, version: t };
}
var rV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketAnimation`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `type`, kind: `scalar`, T: 13 },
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
	iV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketBlockAction`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `blockPos`, kind: `message`, T: of },
				{ no: 2, name: `instrument`, kind: `scalar`, T: 17 },
				{ no: 3, name: `pitch`, kind: `scalar`, T: 17 },
				{ no: 4, name: `blockId`, kind: `scalar`, T: 13 },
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
	aV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketBlockUpdate`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `x`, kind: `scalar`, T: 17 },
				{ no: 3, name: `y`, kind: `scalar`, T: 17 },
				{ no: 4, name: `z`, kind: `scalar`, T: 17 },
				{ no: 5, name: `prerender`, kind: `scalar`, T: 8, opt: !0 },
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
	oV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketChangeServers`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `url`, kind: `scalar`, T: 9 },
				{ no: 2, name: `message`, kind: `scalar`, T: 9, opt: !0 },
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
	sV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketCloseWindow`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 13 },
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
	cV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketConfirmTransaction`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 5 },
				{ no: 2, name: `uid`, kind: `scalar`, T: 5 },
				{ no: 3, name: `accepted`, kind: `scalar`, T: 8 },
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
	lV = class e extends A {
		constructor(e) {
			super(), (this.ids = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketDestroyEntities`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `ids`, kind: `scalar`, T: 13, repeated: !0 },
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
	uV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketDisconnect`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `reason`, kind: `scalar`, T: 9 },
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
	dV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEntityAction`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `sneak`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 3, name: `sprinting`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 4, name: `punching`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 20, name: `fire`, kind: `scalar`, T: 5, opt: !0 },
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
	fV = class e extends A {
		constructor(e) {
			super(), (this.data = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEntityMetadata`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `data`, kind: `message`, T: eRe, repeated: !0 },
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
	eRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBWatchableObject`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `dataValueId`, kind: `scalar`, T: 13 },
				{ no: 2, name: `objectType`, kind: `scalar`, T: 13 },
				{ no: 3, name: `intValue`, kind: `scalar`, T: 17, opt: !0 },
				{ no: 4, name: `floatValue`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `stringValue`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 6, name: `vector`, kind: `message`, T: lf, opt: !0 },
				{ no: 7, name: `itemStack`, kind: `message`, T: $d, opt: !0 },
				{ no: 8, name: `blockPos`, kind: `message`, T: of, opt: !0 },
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
	pV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEntityPositionAndRotation`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `pos`, kind: `message`, T: lf, opt: !0 },
				{ no: 3, name: `vel`, kind: `message`, T: lf, opt: !0 },
				{ no: 4, name: `yaw`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `pitch`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 6, name: `onGround`, kind: `scalar`, T: 8, opt: !0 },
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
	mV = class e extends A {
		constructor(e) {
			super(), (this.data = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEntityProperties`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `data`, kind: `message`, T: tRe, repeated: !0 },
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
	tRe = class e extends A {
		constructor(e) {
			super(), (this.modifiers = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBSnapshot`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 9 },
				{ no: 2, name: `value`, kind: `scalar`, T: 2 },
				{ no: 3, name: `modifiers`, kind: `message`, T: nRe, repeated: !0 },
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
	nRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModifier`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 9 },
				{ no: 2, name: `amount`, kind: `scalar`, T: 2 },
				{ no: 3, name: `operation`, kind: `scalar`, T: 13 },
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
	hV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEntityRelativePositionAndRotation`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `pos`, kind: `message`, T: lf, opt: !0 },
				{ no: 3, name: `vel`, kind: `message`, T: lf, opt: !0 },
				{ no: 4, name: `yaw`, kind: `scalar`, T: 17, opt: !0 },
				{ no: 5, name: `pitch`, kind: `scalar`, T: 17, opt: !0 },
				{ no: 6, name: `onGround`, kind: `scalar`, T: 8, opt: !0 },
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
	gV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEntityStatus`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `entityId`, kind: `scalar`, T: 13 },
				{ no: 2, name: `entityStatus`, kind: `scalar`, T: 5 },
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
	_V = class e extends A {
		constructor(e) {
			super(), (this.blocks = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketExplosion`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `pos`, kind: `message`, T: uf },
				{ no: 2, name: `strength`, kind: `scalar`, T: 2 },
				{ no: 3, name: `blocks`, kind: `message`, T: of, repeated: !0 },
				{ no: 4, name: `playerPos`, kind: `message`, T: uf },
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
	vV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBCosmetics`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `skin`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 2, name: `cape`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `aura`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 4, name: `trail`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 5, name: `color`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 6, name: `hat`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 7, name: `glasses`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 8, name: `scarf`, kind: `scalar`, T: 9, opt: !0 },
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
	yV = class e extends A {
		constructor(e) {
			super(),
				(this.playerPermissionEntries = []),
				(this.recentPlayers = []),
				j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketServerInfo`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `server_id`, kind: `scalar`, T: 9 },
				{ no: 2, name: `server_name`, kind: `scalar`, T: 9 },
				{ no: 3, name: `server_version`, kind: `scalar`, T: 9 },
				{ no: 4, name: `server_category`, kind: `scalar`, T: 9 },
				{ no: 5, name: `access_control`, kind: `scalar`, T: 9 },
				{ no: 11, name: `world_type`, kind: `scalar`, T: 9 },
				{ no: 13, name: `do_daylight_cycle`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 6, name: `invite_code`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 7, name: `cheats`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 8, name: `pvp_enabled`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 9, name: `start_time`, kind: `scalar`, T: 4 },
				{
					no: 10,
					name: `player_permission_entries`,
					kind: `message`,
					T: bV,
					repeated: !0,
				},
				{ no: 12, name: `metadata`, kind: `scalar`, T: 9, opt: !0 },
				{
					no: 14,
					name: `command_blocks_enabled`,
					kind: `scalar`,
					T: 8,
					opt: !0,
				},
				{ no: 15, name: `scripting_enabled`, kind: `scalar`, T: 8, opt: !0 },
				{
					no: 16,
					name: `recent_players`,
					kind: `message`,
					T: bV,
					repeated: !0,
				},
				{ no: 17, name: `difficulty`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 18, name: `enable_redstone`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 19, name: `save_player_data`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 20, name: `always_stay_on`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 21, name: `world_start_time`, kind: `scalar`, T: 4, opt: !0 },
				{ no: 22, name: `allow_guest_chat`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 23, name: `script_permission`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 24, name: `frame_dict_hash`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 25, name: `frame_prime_enabled`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 26, name: `fall_damage`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 27, name: `survival_guide`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 28, name: `keep_inventory`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 29, name: `enable_hunger`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 30, name: `do_mob_spawning`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 31, name: `mob_griefing`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 32, name: `tnt_explodes`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 33, name: `show_death_messages`, kind: `scalar`, T: 8, opt: !0 },
				{
					no: 34,
					name: `send_command_feedback`,
					kind: `scalar`,
					T: 8,
					opt: !0,
				},
				{ no: 35, name: `do_weather_cycle`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 36, name: `random_tick_speed`, kind: `scalar`, T: 5, opt: !0 },
				{
					no: 37,
					name: `enable_player_collision`,
					kind: `scalar`,
					T: 8,
					opt: !0,
				},
				{ no: 38, name: `anyone_can_open`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 39, name: `combat_logging`, kind: `scalar`, T: 8, opt: !0 },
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
	bV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PlayerPermissionEntry`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `uuid`, kind: `scalar`, T: 9 },
				{ no: 2, name: `username`, kind: `scalar`, T: 9 },
				{ no: 3, name: `permission_level`, kind: `scalar`, T: 5 },
				{ no: 4, name: `color`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 5, name: `rank`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 6, name: `level`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 7, name: `verified`, kind: `scalar`, T: 8, opt: !0 },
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
	xV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketJoinGame`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `can_connect`, kind: `scalar`, T: 8 },
				{ no: 2, name: `error_message`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `tick`, kind: `scalar`, T: 5, opt: !0 },
				{ no: 6, name: `gamemode`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 7, name: `name`, kind: `scalar`, T: 9, opt: !0 },
				{
					no: 10,
					name: `enable_player_collision`,
					kind: `scalar`,
					T: 8,
					opt: !0,
				},
				{ no: 11, name: `cosmetics`, kind: `message`, T: vV, opt: !0 },
				{ no: 12, name: `rank`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 13, name: `server_info`, kind: `message`, T: yV, opt: !0 },
				{ no: 14, name: `uuid`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 15, name: `dimension`, kind: `scalar`, T: 5, opt: !0 },
				{ no: 16, name: `server_full`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 17, name: `spawn_point`, kind: `message`, T: lf, opt: !0 },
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
	SV = class e extends A {
		constructor(e) {
			super(), (this.content = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketLeaderboard`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 9 },
				{ no: 2, name: `pos`, kind: `message`, T: lf },
				{ no: 3, name: `yaw`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 4, name: `title`, kind: `scalar`, T: 9 },
				{ no: 5, name: `content`, kind: `scalar`, T: 9, repeated: !0 },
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
	CV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketLocalStorage`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `action`, kind: `enum`, T: j.getEnumType(wV) },
				{ no: 2, name: `key`, kind: `scalar`, T: 9 },
				{ no: 3, name: `value`, kind: `scalar`, T: 9, opt: !0 },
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
	wV = (function (e) {
		return (
			(e[(e.DEFAULT = 0)] = `DEFAULT`),
			(e[(e.REMOVE = 1)] = `REMOVE`),
			(e[(e.SET = 2)] = `SET`),
			e
		);
	})({});
j.util.setEnumType(wV, `CPacketLocalStorage.Action`, [
	{ no: 0, name: `DEFAULT` },
	{ no: 1, name: `REMOVE` },
	{ no: 2, name: `SET` },
]);
var TV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketMessage`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `text`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `id`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 4, name: `color`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 5, name: `discard`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 6, name: `toast`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 7, name: `timer`, kind: `scalar`, T: 5, opt: !0 },
				{ no: 8, name: `from`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 9, name: `position`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 10, name: `killFeed`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 11, name: `headSkin`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 12, name: `headLevel`, kind: `scalar`, T: 5, opt: !0 },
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
	EV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketOpenShop`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `type`, kind: `scalar`, T: 9 },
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
	DV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketOpenWindow`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 5 },
				{ no: 2, name: `guiID`, kind: `scalar`, T: 9 },
				{ no: 3, name: `title`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 4, name: `size`, kind: `scalar`, T: 5, opt: !0 },
				{ no: 5, name: `initial`, kind: `scalar`, T: 9, opt: !0 },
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
	OV = class e extends A {
		constructor(e) {
			super(), (this.particleArguments = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketParticles`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `particleId`, kind: `scalar`, T: 5 },
				{ no: 2, name: `longDistance`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 3, name: `x`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 4, name: `y`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `z`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 6, name: `xOffset`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 7, name: `yOffset`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 8, name: `zOffset`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 9, name: `speed`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 10, name: `count`, kind: `scalar`, T: 5, opt: !0 },
				{
					no: 11,
					name: `particleArguments`,
					kind: `scalar`,
					T: 5,
					repeated: !0,
				},
				{ no: 12, name: `particleName`, kind: `scalar`, T: 9, opt: !0 },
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
	kV = class e extends A {
		constructor(e) {
			super(), (this.players = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketPlayerList`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `players`, kind: `message`, T: AV, repeated: !0 },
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
	AV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PlayerData`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 9, name: `uuid`, kind: `scalar`, T: 9 },
				{ no: 10, name: `permission_level`, kind: `scalar`, T: 5 },
				{ no: 2, name: `ping`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 4, name: `name`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 5, name: `color`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `skin`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 6, name: `rank`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 7, name: `level`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 8, name: `verified`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 11, name: `vanished`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 12, name: `fake`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 13, name: `discord_boosting`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 14, name: `persistent`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 15, name: `name_prefix`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 16, name: `mode`, kind: `scalar`, T: 9, opt: !0 },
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
	jV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketPlayerPosLook`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `x`, kind: `scalar`, T: 2 },
				{ no: 2, name: `y`, kind: `scalar`, T: 2 },
				{ no: 3, name: `z`, kind: `scalar`, T: 2 },
				{ no: 4, name: `yaw`, kind: `scalar`, T: 2 },
				{ no: 5, name: `pitch`, kind: `scalar`, T: 2 },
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
	MV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketPlayerPosition`;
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
	NV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketPong`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `time`, kind: `scalar`, T: 4 },
				{ no: 2, name: `mspt`, kind: `scalar`, T: 2 },
				{ no: 4, name: `tick`, kind: `scalar`, T: 13 },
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
	PV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketQueueNext`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `minigameId`, kind: `scalar`, T: 9 },
				{ no: 2, name: `minigameConfig`, kind: `scalar`, T: 9 },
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
	FV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketRespawn`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `notDeath`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 2, name: `client`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 3, name: `dimension`, kind: `scalar`, T: 5, opt: !0 },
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
	IV = class e extends A {
		constructor(e) {
			super(), (this.content = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketScoreboard`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `title`, kind: `scalar`, T: 9 },
				{ no: 2, name: `content`, kind: `message`, T: rRe, repeated: !0 },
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
	rRe = class e extends A {
		constructor(e) {
			super(), (this.columns = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScoreboardContent`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `columns`, kind: `scalar`, T: 9, repeated: !0 },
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
	LV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketSetExperience`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `experience`, kind: `scalar`, T: 2 },
				{ no: 2, name: `experienceTotal`, kind: `scalar`, T: 5 },
				{ no: 3, name: `level`, kind: `scalar`, T: 5 },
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
	RV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketSetSlot`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `window_id`, kind: `scalar`, T: 5 },
				{ no: 2, name: `slot`, kind: `scalar`, T: 5 },
				{ no: 3, name: `slot_data`, kind: `message`, T: $d },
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
	iRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketShopProperty`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `name`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 2, name: `value`, kind: `scalar`, T: 9, opt: !0 },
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
	zV = class e extends A {
		constructor(e) {
			super(), (this.properties = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketShopProperties`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `properties`, kind: `message`, T: iRe, repeated: !0 },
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
	BV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketSignEditorOpen`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `signPosition`, kind: `message`, T: of },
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
	VV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketSoundEffect`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `sound`, kind: `scalar`, T: 9 },
				{ no: 2, name: `location`, kind: `message`, T: lf, opt: !0 },
				{ no: 3, name: `volume`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 4, name: `pitch`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `handle`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 6, name: `loop`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 7, name: `fadeIn`, kind: `scalar`, T: 13, opt: !0 },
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
	HV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketSpawnEntity`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `type`, kind: `scalar`, T: 13 },
				{ no: 3, name: `pos`, kind: `message`, T: lf, opt: !0 },
				{ no: 4, name: `yaw`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `pitch`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 6, name: `motion`, kind: `message`, T: uf, opt: !0 },
				{ no: 7, name: `item`, kind: `message`, T: $d, opt: !0 },
				{ no: 8, name: `shooterId`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 9, name: `state`, kind: `scalar`, T: 5, opt: !0 },
				{ no: 10, name: `texture`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 11, name: `facing`, kind: `scalar`, T: 13, opt: !0 },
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
	UV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketSpawnExperienceOrb`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `x`, kind: `scalar`, T: 17 },
				{ no: 3, name: `y`, kind: `scalar`, T: 17 },
				{ no: 4, name: `z`, kind: `scalar`, T: 17 },
				{ no: 5, name: `xpValue`, kind: `scalar`, T: 13 },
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
	WV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketSpawnPlayer`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `name`, kind: `scalar`, T: 9 },
				{ no: 3, name: `gamemode`, kind: `scalar`, T: 9 },
				{ no: 4, name: `operator`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 5, name: `pos`, kind: `message`, T: uf },
				{ no: 6, name: `yaw`, kind: `scalar`, T: 2 },
				{ no: 7, name: `pitch`, kind: `scalar`, T: 2 },
				{ no: 8, name: `cosmetics`, kind: `message`, T: vV },
				{ no: 9, name: `rank`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 10, name: `socketId`, kind: `scalar`, T: 9 },
				{ no: 11, name: `discord_boosting`, kind: `scalar`, T: 8, opt: !0 },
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
	GV = class e extends A {
		constructor(e) {
			super(), (this.matches = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketTabComplete`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `matches`, kind: `scalar`, T: 9, repeated: !0 },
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
	KV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketTitle`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `title`, kind: `scalar`, T: 9 },
				{ no: 2, name: `duration`, kind: `scalar`, T: 13 },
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
	qV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketUpdateHealth`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `hp`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 3, name: `food`, kind: `scalar`, T: 5, opt: !0 },
				{ no: 4, name: `foodSaturation`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `oxygen`, kind: `scalar`, T: 2, opt: !0 },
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
	JV = class e extends A {
		constructor(e) {
			super(), (this.content = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketUpdateLeaderboard`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 9 },
				{ no: 5, name: `content`, kind: `scalar`, T: 9, repeated: !0 },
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
	YV = class e extends A {
		constructor(e) {
			super(), (this.columns = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketUpdateScoreboard`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `index`, kind: `scalar`, T: 13 },
				{ no: 2, name: `columns`, kind: `scalar`, T: 9, repeated: !0 },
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
	XV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketUpdateStatus`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `mode`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 4, name: `rank`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 5, name: `color`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 6, name: `hidePlayers`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 7, name: `onTeam`, kind: `scalar`, T: 8, opt: !0 },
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
	ZV = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketUseBed`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `bedPos`, kind: `message`, T: of },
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
	QV = class e extends A {
		constructor(e) {
			super(), (this.items = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketWindowItems`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `window_id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `items`, kind: `message`, T: $d, repeated: !0 },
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
	$V = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketWindowProperty`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 13 },
				{ no: 2, name: `varIndex`, kind: `scalar`, T: 13 },
				{ no: 3, name: `varValue`, kind: `scalar`, T: 5 },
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
	eH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEntityAttach`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `leash`, kind: `scalar`, T: 13 },
				{ no: 2, name: `entity`, kind: `scalar`, T: 13 },
				{ no: 3, name: `vehicle`, kind: `scalar`, T: 18 },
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
	tH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketServerMetadata`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 12, name: `metadata`, kind: `scalar`, T: 9 },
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
	nH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketTimeUpdate`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `totalTime`, kind: `scalar`, T: 13 },
				{ no: 2, name: `worldTime`, kind: `scalar`, T: 13 },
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
	rH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketPlayerReconciliation`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `x`, kind: `scalar`, T: 2 },
				{ no: 2, name: `y`, kind: `scalar`, T: 2 },
				{ no: 3, name: `z`, kind: `scalar`, T: 2 },
				{ no: 4, name: `yaw`, kind: `scalar`, T: 2 },
				{ no: 5, name: `pitch`, kind: `scalar`, T: 2 },
				{ no: 6, name: `lastProcessedInput`, kind: `scalar`, T: 13 },
				{ no: 7, name: `reset`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 8, name: `ackId`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 9, name: `onGround`, kind: `scalar`, T: 8, opt: !0 },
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
	iH = class e extends A {
		constructor(e) {
			super(),
				(this.scripts = []),
				(this.availableMods = []),
				(this.folders = []),
				j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketScriptData`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `enabled`, kind: `scalar`, T: 8 },
				{ no: 2, name: `disabled_reason`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `scripts`, kind: `message`, T: oRe, repeated: !0 },
				{ no: 4, name: `read_only`, kind: `scalar`, T: 8, opt: !0 },
				{
					no: 5,
					name: `max_total_source_bytes`,
					kind: `scalar`,
					T: 13,
					opt: !0,
				},
				{ no: 6, name: `max_scripts`, kind: `scalar`, T: 13, opt: !0 },
				{
					no: 7,
					name: `available_mods`,
					kind: `message`,
					T: aRe,
					repeated: !0,
				},
				{ no: 8, name: `folders`, kind: `scalar`, T: 9, repeated: !0 },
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
	aRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBAvailableMod`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 9 },
				{ no: 2, name: `name`, kind: `scalar`, T: 9 },
				{ no: 3, name: `description`, kind: `scalar`, T: 9 },
				{ no: 4, name: `item_count`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 5, name: `installed`, kind: `scalar`, T: 8, opt: !0 },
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
	oRe = class e extends A {
		constructor(e) {
			super(), (this.versions = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBScriptEntry`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `name`, kind: `scalar`, T: 9 },
				{ no: 2, name: `source`, kind: `scalar`, T: 9 },
				{ no: 3, name: `updated_at`, kind: `scalar`, T: 4, opt: !0 },
				{ no: 4, name: `updated_by`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 5, name: `load_error`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 6, name: `enabled`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 7, name: `disabled_reason`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 8, name: `versions`, kind: `message`, T: sRe, repeated: !0 },
				{ no: 9, name: `folder`, kind: `scalar`, T: 9, opt: !0 },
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
	sRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBScriptVersion`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 4 },
				{ no: 2, name: `by`, kind: `scalar`, T: 9 },
				{ no: 3, name: `size`, kind: `scalar`, T: 13 },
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
	aH = class e extends A {
		constructor(e) {
			super(), (this.entries = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketScriptLog`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `entries`, kind: `message`, T: cRe, repeated: !0 },
				{ no: 2, name: `clear`, kind: `scalar`, T: 8, opt: !0 },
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
	cRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBScriptLogEntry`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `level`, kind: `scalar`, T: 9 },
				{ no: 2, name: `message`, kind: `scalar`, T: 9 },
				{ no: 3, name: `stack`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 4, name: `tick`, kind: `scalar`, T: 4, opt: !0 },
				{ no: 5, name: `timestamp`, kind: `scalar`, T: 4, opt: !0 },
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
	oH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketPlotsData`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `json`, kind: `scalar`, T: 9 },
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
	sH = class e extends A {
		constructor(e) {
			super(),
				(this.x = 0),
				(this.z = 0),
				(this.dimension = 0),
				ru.util.initPartial(e, this);
		}
		static {
			this.runtime = ru;
		}
		static {
			this.typeName = `CPacketChunkUnchanged`;
		}
		static {
			this.fields = ru.util.newFieldList(() => [
				{ no: 1, name: `x`, kind: `scalar`, T: 17 },
				{ no: 2, name: `z`, kind: `scalar`, T: 17 },
				{ no: 3, name: `dimension`, kind: `scalar`, T: 5 },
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
	cH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketGuideData`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `json`, kind: `scalar`, T: 9 },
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
	lH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketBlockBreakAnim`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `location`, kind: `message`, T: of },
				{ no: 2, name: `breakerId`, kind: `scalar`, T: 13 },
				{ no: 3, name: `stage`, kind: `scalar`, T: 17 },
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
	uH = class e extends A {
		constructor(e) {
			super(), (this.pings = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketPlayerListPing`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `pings`, kind: `message`, T: lRe, repeated: !0 },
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
	lRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBPlayerPing`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `ping`, kind: `scalar`, T: 13 },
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
	dH = class e extends A {
		constructor(e) {
			super(),
				(this.upserts = []),
				(this.removedIds = []),
				j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketPlayerListDelta`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `upserts`, kind: `message`, T: AV, repeated: !0 },
				{ no: 2, name: `removedIds`, kind: `scalar`, T: 13, repeated: !0 },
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
	fH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketSpectate`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 2, name: `heldSlot`, kind: `scalar`, T: 13, opt: !0 },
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
	pH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketCollectItem`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `collectedId`, kind: `scalar`, T: 13 },
				{ no: 2, name: `collectorId`, kind: `scalar`, T: 13 },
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
	mH = class e extends A {
		constructor(e) {
			super(),
				(this.items = []),
				(this.sprites = []),
				(this.armor = []),
				(this.controls = []),
				(this.blocks = []),
				(this.projectiles = []),
				(this.entities = []),
				(this.sounds = []),
				(this.particles = []),
				(this.slots = []),
				j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketModContent`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `items`, kind: `message`, T: gRe, repeated: !0 },
				{ no: 2, name: `sprites`, kind: `message`, T: _Re, repeated: !0 },
				{ no: 3, name: `armor`, kind: `message`, T: yRe, repeated: !0 },
				{ no: 4, name: `controls`, kind: `message`, T: hRe, repeated: !0 },
				{ no: 5, name: `blocks`, kind: `message`, T: mRe, repeated: !0 },
				{ no: 6, name: `projectiles`, kind: `message`, T: pRe, repeated: !0 },
				{ no: 7, name: `entities`, kind: `message`, T: fRe, repeated: !0 },
				{ no: 8, name: `sounds`, kind: `message`, T: vRe, repeated: !0 },
				{ no: 9, name: `particles`, kind: `message`, T: dRe, repeated: !0 },
				{ no: 10, name: `slots`, kind: `message`, T: uRe, repeated: !0 },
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
	uRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModSlotDef`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `index`, kind: `scalar`, T: 13 },
				{ no: 2, name: `def_json`, kind: `scalar`, T: 9 },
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
	dRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModParticleDef`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `def_json`, kind: `scalar`, T: 9 },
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
	fRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModEntityDef`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `def_json`, kind: `scalar`, T: 9 },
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
	pRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModProjectileDef`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `def_json`, kind: `scalar`, T: 9 },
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
	mRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModBlockDef`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `state_id`, kind: `scalar`, T: 13 },
				{ no: 3, name: `def_json`, kind: `scalar`, T: 9 },
				{ no: 4, name: `item_id`, kind: `scalar`, T: 13, opt: !0 },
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
	hRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModControl`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `key`, kind: `scalar`, T: 9 },
				{ no: 2, name: `channel`, kind: `scalar`, T: 9 },
				{ no: 3, name: `label`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 4, name: `initial`, kind: `scalar`, T: 8, opt: !0 },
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
	gRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModItemDef`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `def_json`, kind: `scalar`, T: 9 },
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
	_Re = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModSprite`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `key`, kind: `scalar`, T: 9 },
				{ no: 2, name: `url`, kind: `scalar`, T: 9 },
				{ no: 3, name: `size`, kind: `scalar`, T: 13, opt: !0 },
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
	vRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModSound`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `key`, kind: `scalar`, T: 9 },
				{ no: 2, name: `url`, kind: `scalar`, T: 9 },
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
	yRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBModArmor`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `key`, kind: `scalar`, T: 9 },
				{ no: 2, name: `layer1Url`, kind: `scalar`, T: 9 },
				{ no: 3, name: `layer2Url`, kind: `scalar`, T: 9, opt: !0 },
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
	hH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketDamageIndicator`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `pos`, kind: `message`, T: uf },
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
	gH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketDownloadSchematic`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `data`, kind: `scalar`, T: 12 },
				{ no: 2, name: `name`, kind: `scalar`, T: 9 },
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
	_H = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketEmote`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `emote`, kind: `scalar`, T: 13 },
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
	vH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketApplyRecoil`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `pitch`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 2, name: `yaw`, kind: `scalar`, T: 2, opt: !0 },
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
	yH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketScreenFlash`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `color`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 2, name: `duration_ticks`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 3, name: `max_alpha`, kind: `scalar`, T: 2, opt: !0 },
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
	bH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketWeather`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `raining`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 2, name: `thundering`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 3, name: `rain_strength`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 4, name: `thunder_strength`, kind: `scalar`, T: 2, opt: !0 },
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
	xH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketLightningBolt`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `pos`, kind: `message`, T: lf, opt: !0 },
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
	SH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketMachineGui`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `window_id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `progress`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 3, name: `fuel`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 4, name: `status`, kind: `scalar`, T: 9, opt: !0 },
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
	CH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketReplayState`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `playhead_ms`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 2, name: `duration_ms`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 3, name: `playing`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 4, name: `speed`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `seeking`, kind: `scalar`, T: 8, opt: !0 },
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
	wH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketScriptVersion`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `name`, kind: `scalar`, T: 9 },
				{ no: 2, name: `version_id`, kind: `scalar`, T: 4 },
				{ no: 3, name: `source`, kind: `scalar`, T: 9 },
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
	bRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBCameraKeyframe`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `x`, kind: `scalar`, T: 2 },
				{ no: 2, name: `y`, kind: `scalar`, T: 2 },
				{ no: 3, name: `z`, kind: `scalar`, T: 2 },
				{ no: 4, name: `yaw`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `pitch`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 6, name: `has_look_at`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 7, name: `look_x`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 8, name: `look_y`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 9, name: `look_z`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 10, name: `time_ms`, kind: `scalar`, T: 13 },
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
	TH = class e extends A {
		constructor(e) {
			super(), (this.keyframes = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketScriptCamera`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `mode`, kind: `scalar`, T: 13 },
				{ no: 2, name: `x`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 3, name: `y`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 4, name: `z`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `yaw`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 6, name: `pitch`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 7, name: `has_look_at`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 8, name: `look_x`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 9, name: `look_y`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 10, name: `look_z`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 11, name: `target_entity_id`, kind: `scalar`, T: 5, opt: !0 },
				{ no: 12, name: `distance`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 13, name: `height`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 14, name: `keyframes`, kind: `message`, T: bRe, repeated: !0 },
				{ no: 15, name: `loop`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 16, name: `transition_ms`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 17, name: `fov`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 18, name: `follow_facing`, kind: `scalar`, T: 8, opt: !0 },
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
	EH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketScriptScreen`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `letterbox`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 2, name: `letterbox_ms`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 3, name: `hide_hud`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 4, name: `fade_alpha`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 5, name: `fade_color`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 6, name: `fade_ms`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 7, name: `reset`, kind: `scalar`, T: 8, opt: !0 },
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
	DH = class e extends A {
		constructor(e) {
			super(),
				(this.pages = []),
				(this.options = []),
				j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketScriptDialogue`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `speaker`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `pages`, kind: `scalar`, T: 9, repeated: !0 },
				{ no: 4, name: `options`, kind: `scalar`, T: 9, repeated: !0 },
				{ no: 5, name: `chars_per_second`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 6, name: `voice`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 7, name: `voice_pitch`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 8, name: `speaker_color`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 9, name: `dismissable`, kind: `scalar`, T: 8, opt: !0 },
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
	OH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketStopSound`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `handle`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 2, name: `sound`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `fadeOut`, kind: `scalar`, T: 13, opt: !0 },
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
	xRe = class e extends A {
		constructor(e) {
			super(), (this.packets = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ClientBoundCombined`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `packets`, kind: `message`, T: SRe, repeated: !0 },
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
	SRe = class e extends A {
		constructor(e) {
			super(), (this.packet = { case: void 0 }), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ClientBoundCombined.CPacket`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{
					no: 1,
					name: `CPacketAnimation`,
					kind: `message`,
					T: rV,
					oneof: `packet`,
				},
				{
					no: 2,
					name: `CPacketBlockAction`,
					kind: `message`,
					T: iV,
					oneof: `packet`,
				},
				{
					no: 3,
					name: `CPacketBlockUpdate`,
					kind: `message`,
					T: aV,
					oneof: `packet`,
				},
				{
					no: 4,
					name: `CPacketChangeServers`,
					kind: `message`,
					T: oV,
					oneof: `packet`,
				},
				{
					no: 5,
					name: `CPacketChunkData`,
					kind: `message`,
					T: ff,
					oneof: `packet`,
				},
				{
					no: 6,
					name: `CPacketCloseWindow`,
					kind: `message`,
					T: sV,
					oneof: `packet`,
				},
				{
					no: 7,
					name: `CPacketConfirmTransaction`,
					kind: `message`,
					T: cV,
					oneof: `packet`,
				},
				{
					no: 8,
					name: `CPacketDestroyEntities`,
					kind: `message`,
					T: lV,
					oneof: `packet`,
				},
				{
					no: 9,
					name: `CPacketDisconnect`,
					kind: `message`,
					T: uV,
					oneof: `packet`,
				},
				{
					no: 10,
					name: `CPacketEntityAction`,
					kind: `message`,
					T: dV,
					oneof: `packet`,
				},
				{
					no: 11,
					name: `CPacketEntityEffect`,
					kind: `message`,
					T: Bf,
					oneof: `packet`,
				},
				{
					no: 12,
					name: `CPacketEntityEquipment`,
					kind: `message`,
					T: Lf,
					oneof: `packet`,
				},
				{
					no: 13,
					name: `CPacketEntityMetadata`,
					kind: `message`,
					T: fV,
					oneof: `packet`,
				},
				{
					no: 14,
					name: `CPacketEntityPositionAndRotation`,
					kind: `message`,
					T: pV,
					oneof: `packet`,
				},
				{
					no: 15,
					name: `CPacketEntityProperties`,
					kind: `message`,
					T: mV,
					oneof: `packet`,
				},
				{
					no: 16,
					name: `CPacketEntityRelativePositionAndRotation`,
					kind: `message`,
					T: hV,
					oneof: `packet`,
				},
				{
					no: 17,
					name: `CPacketEntityStatus`,
					kind: `message`,
					T: gV,
					oneof: `packet`,
				},
				{
					no: 18,
					name: `CPacketEntityVelocity`,
					kind: `message`,
					T: df,
					oneof: `packet`,
				},
				{
					no: 19,
					name: `CPacketExplosion`,
					kind: `message`,
					T: _V,
					oneof: `packet`,
				},
				{
					no: 20,
					name: `CPacketJoinGame`,
					kind: `message`,
					T: xV,
					oneof: `packet`,
				},
				{
					no: 21,
					name: `CPacketLeaderboard`,
					kind: `message`,
					T: SV,
					oneof: `packet`,
				},
				{
					no: 22,
					name: `CPacketLocalStorage`,
					kind: `message`,
					T: CV,
					oneof: `packet`,
				},
				{
					no: 23,
					name: `CPacketMessage`,
					kind: `message`,
					T: TV,
					oneof: `packet`,
				},
				{
					no: 24,
					name: `CPacketOpenShop`,
					kind: `message`,
					T: EV,
					oneof: `packet`,
				},
				{
					no: 25,
					name: `CPacketOpenWindow`,
					kind: `message`,
					T: DV,
					oneof: `packet`,
				},
				{
					no: 26,
					name: `CPacketParticles`,
					kind: `message`,
					T: OV,
					oneof: `packet`,
				},
				{
					no: 27,
					name: `CPacketPlayerList`,
					kind: `message`,
					T: kV,
					oneof: `packet`,
				},
				{
					no: 28,
					name: `CPacketPlayerPosLook`,
					kind: `message`,
					T: jV,
					oneof: `packet`,
				},
				{
					no: 29,
					name: `CPacketPlayerPosition`,
					kind: `message`,
					T: MV,
					oneof: `packet`,
				},
				{
					no: 30,
					name: `CPacketPong`,
					kind: `message`,
					T: NV,
					oneof: `packet`,
				},
				{
					no: 31,
					name: `CPacketQueueNext`,
					kind: `message`,
					T: PV,
					oneof: `packet`,
				},
				{
					no: 32,
					name: `CPacketRemoveEntityEffect`,
					kind: `message`,
					T: Vf,
					oneof: `packet`,
				},
				{
					no: 33,
					name: `CPacketRespawn`,
					kind: `message`,
					T: FV,
					oneof: `packet`,
				},
				{
					no: 34,
					name: `CPacketScoreboard`,
					kind: `message`,
					T: IV,
					oneof: `packet`,
				},
				{
					no: 35,
					name: `CPacketServerInfo`,
					kind: `message`,
					T: yV,
					oneof: `packet`,
				},
				{
					no: 36,
					name: `CPacketSetExperience`,
					kind: `message`,
					T: LV,
					oneof: `packet`,
				},
				{
					no: 37,
					name: `CPacketSetSlot`,
					kind: `message`,
					T: RV,
					oneof: `packet`,
				},
				{
					no: 38,
					name: `CPacketShopProperties`,
					kind: `message`,
					T: zV,
					oneof: `packet`,
				},
				{
					no: 39,
					name: `CPacketSignEditorOpen`,
					kind: `message`,
					T: BV,
					oneof: `packet`,
				},
				{
					no: 40,
					name: `CPacketSoundEffect`,
					kind: `message`,
					T: VV,
					oneof: `packet`,
				},
				{
					no: 41,
					name: `CPacketSpawnEntity`,
					kind: `message`,
					T: HV,
					oneof: `packet`,
				},
				{
					no: 42,
					name: `CPacketSpawnExperienceOrb`,
					kind: `message`,
					T: UV,
					oneof: `packet`,
				},
				{
					no: 43,
					name: `CPacketSpawnPlayer`,
					kind: `message`,
					T: WV,
					oneof: `packet`,
				},
				{
					no: 44,
					name: `CPacketTabComplete`,
					kind: `message`,
					T: GV,
					oneof: `packet`,
				},
				{
					no: 45,
					name: `CPacketTitle`,
					kind: `message`,
					T: KV,
					oneof: `packet`,
				},
				{
					no: 46,
					name: `CPacketUpdateCommandBlock`,
					kind: `message`,
					T: Kb,
					oneof: `packet`,
				},
				{
					no: 47,
					name: `CPacketUpdateHealth`,
					kind: `message`,
					T: qV,
					oneof: `packet`,
				},
				{
					no: 48,
					name: `CPacketUpdateLeaderboard`,
					kind: `message`,
					T: JV,
					oneof: `packet`,
				},
				{
					no: 49,
					name: `CPacketUpdateScoreboard`,
					kind: `message`,
					T: YV,
					oneof: `packet`,
				},
				{
					no: 50,
					name: `CPacketUpdateSign`,
					kind: `message`,
					T: e_,
					oneof: `packet`,
				},
				{
					no: 51,
					name: `CPacketUpdateStatus`,
					kind: `message`,
					T: XV,
					oneof: `packet`,
				},
				{
					no: 52,
					name: `CPacketUseBed`,
					kind: `message`,
					T: ZV,
					oneof: `packet`,
				},
				{
					no: 53,
					name: `CPacketWindowItems`,
					kind: `message`,
					T: QV,
					oneof: `packet`,
				},
				{
					no: 54,
					name: `CPacketWindowProperty`,
					kind: `message`,
					T: $V,
					oneof: `packet`,
				},
				{
					no: 55,
					name: `CPacketEntityAttach`,
					kind: `message`,
					T: eH,
					oneof: `packet`,
				},
				{
					no: 56,
					name: `CPacketServerMetadata`,
					kind: `message`,
					T: tH,
					oneof: `packet`,
				},
				{
					no: 57,
					name: `CPacketTimeUpdate`,
					kind: `message`,
					T: nH,
					oneof: `packet`,
				},
				{
					no: 58,
					name: `CPacketPlayerReconciliation`,
					kind: `message`,
					T: rH,
					oneof: `packet`,
				},
				{
					no: 59,
					name: `CPacketScriptData`,
					kind: `message`,
					T: iH,
					oneof: `packet`,
				},
				{
					no: 60,
					name: `CPacketScriptLog`,
					kind: `message`,
					T: aH,
					oneof: `packet`,
				},
				{
					no: 61,
					name: `CPacketPlotsData`,
					kind: `message`,
					T: oH,
					oneof: `packet`,
				},
				{
					no: 62,
					name: `CPacketUpdatePlayerHead`,
					kind: `message`,
					T: Jg,
					oneof: `packet`,
				},
				{
					no: 63,
					name: `CPacketChunkUnchanged`,
					kind: `message`,
					T: sH,
					oneof: `packet`,
				},
				{
					no: 64,
					name: `CPacketGuideData`,
					kind: `message`,
					T: cH,
					oneof: `packet`,
				},
				{
					no: 65,
					name: `CPacketBlockBreakAnim`,
					kind: `message`,
					T: lH,
					oneof: `packet`,
				},
				{
					no: 66,
					name: `CPacketPlayerListPing`,
					kind: `message`,
					T: uH,
					oneof: `packet`,
				},
				{
					no: 67,
					name: `CPacketPlayerListDelta`,
					kind: `message`,
					T: dH,
					oneof: `packet`,
				},
				{
					no: 68,
					name: `CPacketSpectate`,
					kind: `message`,
					T: fH,
					oneof: `packet`,
				},
				{
					no: 69,
					name: `CPacketTradeList`,
					kind: `message`,
					T: yy,
					oneof: `packet`,
				},
				{
					no: 70,
					name: `CPacketCollectItem`,
					kind: `message`,
					T: pH,
					oneof: `packet`,
				},
				{
					no: 71,
					name: `CPacketModContent`,
					kind: `message`,
					T: mH,
					oneof: `packet`,
				},
				{
					no: 72,
					name: `CPacketDamageIndicator`,
					kind: `message`,
					T: hH,
					oneof: `packet`,
				},
				{
					no: 73,
					name: `CPacketDownloadSchematic`,
					kind: `message`,
					T: gH,
					oneof: `packet`,
				},
				{
					no: 74,
					name: `CPacketEmote`,
					kind: `message`,
					T: _H,
					oneof: `packet`,
				},
				{
					no: 75,
					name: `CPacketApplyRecoil`,
					kind: `message`,
					T: vH,
					oneof: `packet`,
				},
				{
					no: 76,
					name: `CPacketScreenFlash`,
					kind: `message`,
					T: yH,
					oneof: `packet`,
				},
				{
					no: 77,
					name: `CPacketWeather`,
					kind: `message`,
					T: bH,
					oneof: `packet`,
				},
				{
					no: 78,
					name: `CPacketLightningBolt`,
					kind: `message`,
					T: xH,
					oneof: `packet`,
				},
				{
					no: 79,
					name: `CPacketMachineGui`,
					kind: `message`,
					T: SH,
					oneof: `packet`,
				},
				{
					no: 80,
					name: `CPacketReplayState`,
					kind: `message`,
					T: CH,
					oneof: `packet`,
				},
				{
					no: 81,
					name: `CPacketScriptVersion`,
					kind: `message`,
					T: wH,
					oneof: `packet`,
				},
				{
					no: 82,
					name: `CPacketScriptCamera`,
					kind: `message`,
					T: TH,
					oneof: `packet`,
				},
				{
					no: 83,
					name: `CPacketScriptScreen`,
					kind: `message`,
					T: EH,
					oneof: `packet`,
				},
				{
					no: 84,
					name: `CPacketScriptDialogue`,
					kind: `message`,
					T: DH,
					oneof: `packet`,
				},
				{
					no: 85,
					name: `CPacketStopSound`,
					kind: `message`,
					T: OH,
					oneof: `packet`,
				},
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
	CRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketUpdate`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 4, name: `tick`, kind: `scalar`, T: 13 },
				{ no: 5, name: `t`, kind: `scalar`, T: 4 },
				{ no: 6, name: `mspt`, kind: `scalar`, T: 2 },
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
	wRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketRespawn`;
		}
		static {
			this.fields = j.util.newFieldList(() => []);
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
	TRe = class e extends A {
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
	kH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketCraftItem`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `data`, kind: `scalar`, T: 9 },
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
	AH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketRequestChunk`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `x`, kind: `scalar`, T: 5 },
				{ no: 2, name: `z`, kind: `scalar`, T: 5 },
				{ no: 3, name: `cachedHash`, kind: `scalar`, T: 9, opt: !0 },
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
	jH = class e extends A {
		constructor(e) {
			super(), (this.action = { case: void 0 }), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketAdminAction`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{
					no: 1,
					name: `kick_player`,
					kind: `message`,
					T: ERe,
					oneof: `action`,
				},
				{ no: 2, name: `ban_player`, kind: `message`, T: DRe, oneof: `action` },
				{
					no: 9,
					name: `unban_player`,
					kind: `message`,
					T: ORe,
					oneof: `action`,
				},
				{
					no: 3,
					name: `stop_server`,
					kind: `message`,
					T: kRe,
					oneof: `action`,
				},
				{
					no: 4,
					name: `promote_player`,
					kind: `message`,
					T: MRe,
					oneof: `action`,
				},
				{
					no: 5,
					name: `demote_player`,
					kind: `message`,
					T: NRe,
					oneof: `action`,
				},
				{
					no: 6,
					name: `update_access_control`,
					kind: `message`,
					T: PRe,
					oneof: `action`,
				},
				{
					no: 7,
					name: `update_cheats`,
					kind: `message`,
					T: FRe,
					oneof: `action`,
				},
				{ no: 8, name: `update_pvp`, kind: `message`, T: IRe, oneof: `action` },
				{
					no: 10,
					name: `update_command_block`,
					kind: `message`,
					T: LRe,
					oneof: `action`,
				},
				{
					no: 11,
					name: `update_scripting`,
					kind: `message`,
					T: RRe,
					oneof: `action`,
				},
				{
					no: 12,
					name: `restart_server`,
					kind: `message`,
					T: ARe,
					oneof: `action`,
				},
				{
					no: 13,
					name: `update_world_config`,
					kind: `message`,
					T: zRe,
					oneof: `action`,
				},
				{
					no: 14,
					name: `restore_backup`,
					kind: `message`,
					T: jRe,
					oneof: `action`,
				},
				{
					no: 15,
					name: `set_game_rule`,
					kind: `message`,
					T: BRe,
					oneof: `action`,
				},
				{
					no: 16,
					name: `set_weather`,
					kind: `message`,
					T: VRe,
					oneof: `action`,
				},
				{ no: 17, name: `set_time`, kind: `message`, T: HRe, oneof: `action` },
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
	ERe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `KickPlayer`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `uuid`, kind: `scalar`, T: 9 },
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
	DRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `BanPlayer`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `uuid`, kind: `scalar`, T: 9 },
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
	ORe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `UnbanPlayer`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `uuid`, kind: `scalar`, T: 9 },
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
	kRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `StopServer`;
		}
		static {
			this.fields = j.util.newFieldList(() => []);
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
	ARe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `RestartServer`;
		}
		static {
			this.fields = j.util.newFieldList(() => []);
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
	jRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `RestoreBackup`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `backup_id`, kind: `scalar`, T: 5 },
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
	MRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PromotePlayer`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `uuid`, kind: `scalar`, T: 9 },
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
	NRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `DemotePlayer`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `uuid`, kind: `scalar`, T: 9 },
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
	PRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `UpdateAccessControl`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `accessControl`, kind: `scalar`, T: 9 },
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
	FRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `UpdateCheats`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `cheats`, kind: `scalar`, T: 9 },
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
	IRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `UpdatePvP`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `enabled`, kind: `scalar`, T: 8 },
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
	LRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `UpdateCommandBlock`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `enabled`, kind: `scalar`, T: 8 },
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
	RRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `UpdateScripting`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `permission`, kind: `scalar`, T: 9 },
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
	zRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `UpdateWorldConfig`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `difficulty`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 2, name: `enable_redstone`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 3, name: `save_player_data`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 4, name: `do_daylight_cycle`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 5, name: `start_time`, kind: `scalar`, T: 4, opt: !0 },
				{ no: 6, name: `always_stay_on`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 7, name: `allow_guest_chat`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 8, name: `fall_damage`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 9, name: `survival_guide`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 10, name: `anyone_can_open`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 11, name: `combat_logging`, kind: `scalar`, T: 8, opt: !0 },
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
	BRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SetGameRule`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `rule`, kind: `scalar`, T: 9 },
				{ no: 2, name: `bool_value`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 3, name: `int_value`, kind: `scalar`, T: 5, opt: !0 },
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
	VRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SetWeather`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `type`, kind: `scalar`, T: 9 },
				{ no: 2, name: `duration_seconds`, kind: `scalar`, T: 13, opt: !0 },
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
	HRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SetTime`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `tick`, kind: `scalar`, T: 13 },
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
	MH = class e extends A {
		constructor(e) {
			super(), (this.longFrameCauses = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketAnalytics`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `fps`, kind: `scalar`, T: 2 },
				{ no: 2, name: `ping`, kind: `scalar`, T: 2 },
				{ no: 3, name: `renderDistance`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 4, name: `graphicsPreset`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 5, name: `deviceClass`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 6, name: `gpuTier`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 7, name: `cpuCores`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 8, name: `deviceMemoryGb`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 9, name: `resolutionScale`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 10, name: `renderPixelRatio`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 11, name: `frameTimeP95Ms`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 12, name: `longFrameRatio`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 13, name: `focused`, kind: `scalar`, T: 8, opt: !0 },
				{
					no: 14,
					name: `dynamicResolutionStep`,
					kind: `scalar`,
					T: 13,
					opt: !0,
				},
				{
					no: 15,
					name: `dynamicResolutionTrialsKept`,
					kind: `scalar`,
					T: 13,
					opt: !0,
				},
				{
					no: 16,
					name: `dynamicResolutionTrialsUndone`,
					kind: `scalar`,
					T: 13,
					opt: !0,
				},
				{ no: 17, name: `surface`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 18, name: `adRequests`, kind: `scalar`, T: 13, opt: !0 },
				{
					no: 19,
					name: `longFrameCauses`,
					kind: `scalar`,
					T: 13,
					repeated: !0,
				},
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
	NH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketCloseWindow`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 5 },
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
	PH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketConfirmTransaction`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 5 },
				{ no: 2, name: `actionNumber`, kind: `scalar`, T: 5 },
				{ no: 3, name: `accepted`, kind: `scalar`, T: 8 },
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
	FH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketHeldItemChange`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `slot`, kind: `scalar`, T: 5 },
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
	IH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketMessage`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `text`, kind: `scalar`, T: 9 },
				{ no: 2, name: `channel`, kind: `scalar`, T: 9, opt: !0 },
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
	LH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketPing`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `time`, kind: `scalar`, T: 4 },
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
	RH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketPlayerAbilities`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `isFlying`, kind: `scalar`, T: 8, opt: !0 },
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
	zH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketPlayerInput`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `sequenceNumber`, kind: `scalar`, T: 13 },
				{ no: 2, name: `left`, kind: `scalar`, T: 8 },
				{ no: 3, name: `right`, kind: `scalar`, T: 8 },
				{ no: 4, name: `up`, kind: `scalar`, T: 8 },
				{ no: 5, name: `down`, kind: `scalar`, T: 8 },
				{ no: 6, name: `yaw`, kind: `scalar`, T: 2 },
				{ no: 7, name: `pitch`, kind: `scalar`, T: 2 },
				{ no: 8, name: `jump`, kind: `scalar`, T: 8 },
				{ no: 9, name: `sneak`, kind: `scalar`, T: 8 },
				{ no: 10, name: `sprint`, kind: `scalar`, T: 8 },
				{ no: 11, name: `pos`, kind: `message`, T: uf },
				{ no: 12, name: `ackId`, kind: `scalar`, T: 13, opt: !0 },
				{ no: 13, name: `onGround`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 14, name: `usingItem`, kind: `scalar`, T: 8, opt: !0 },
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
	BH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketPlayerPosLook`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `pos`, kind: `message`, T: URe, opt: !0 },
				{ no: 2, name: `yaw`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 3, name: `pitch`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 4, name: `onGround`, kind: `scalar`, T: 8 },
				{ no: 5, name: `gliding`, kind: `scalar`, T: 8, opt: !0 },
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
	URe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `Vector3`;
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
	VH = class e extends A {
		constructor(e) {
			super(), (this.lines = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketUpdateSign`;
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
	HH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketEnchantItem`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 5 },
				{ no: 2, name: `button`, kind: `scalar`, T: 5 },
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
	UH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketGuideAction`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `json`, kind: `scalar`, T: 9 },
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
	WH = class e extends A {
		constructor(e) {
			super(), (this.pages = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketEditBook`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `slot`, kind: `scalar`, T: 13 },
				{ no: 2, name: `pages`, kind: `scalar`, T: 9, repeated: !0 },
				{ no: 3, name: `sign`, kind: `scalar`, T: 8 },
				{ no: 4, name: `title`, kind: `scalar`, T: 9, opt: !0 },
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
	GH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketTextPrompt`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `promptId`, kind: `scalar`, T: 5 },
				{ no: 2, name: `text`, kind: `scalar`, T: 9, opt: !0 },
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
	KH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketGuestPromoted`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `session`, kind: `scalar`, T: 9 },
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
	qH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketScriptDialogue`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 13 },
				{ no: 2, name: `choice`, kind: `scalar`, T: 5 },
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
	JH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketOpenShop`;
		}
		static {
			this.fields = j.util.newFieldList(() => []);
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
	YH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketPlotsAction`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `json`, kind: `scalar`, T: 9 },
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
	XH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketRenameItem`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 5 },
				{ no: 2, name: `name`, kind: `scalar`, T: 9 },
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
	ZH = class e extends A {
		constructor(e) {
			super(), (this.action = { case: void 0 }), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketScriptAction`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `list`, kind: `message`, T: ZRe, oneof: `action` },
				{ no: 2, name: `save`, kind: `message`, T: QRe, oneof: `action` },
				{ no: 3, name: `delete`, kind: `message`, T: $Re, oneof: `action` },
				{
					no: 4,
					name: `set_enabled`,
					kind: `message`,
					T: eze,
					oneof: `action`,
				},
				{ no: 5, name: `get_logs`, kind: `message`, T: tze, oneof: `action` },
				{ no: 6, name: `rename`, kind: `message`, T: rze, oneof: `action` },
				{ no: 7, name: `clear_logs`, kind: `message`, T: nze, oneof: `action` },
				{ no: 8, name: `fork_mod`, kind: `message`, T: YRe, oneof: `action` },
				{ no: 9, name: `reload`, kind: `message`, T: XRe, oneof: `action` },
				{
					no: 10,
					name: `get_version`,
					kind: `message`,
					T: JRe,
					oneof: `action`,
				},
				{ no: 11, name: `move`, kind: `message`, T: WRe, oneof: `action` },
				{
					no: 12,
					name: `create_folder`,
					kind: `message`,
					T: GRe,
					oneof: `action`,
				},
				{
					no: 13,
					name: `rename_folder`,
					kind: `message`,
					T: KRe,
					oneof: `action`,
				},
				{
					no: 14,
					name: `delete_folder`,
					kind: `message`,
					T: qRe,
					oneof: `action`,
				},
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
	WRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptMove`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `name`, kind: `scalar`, T: 9 },
				{ no: 2, name: `folder`, kind: `scalar`, T: 9 },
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
	GRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptCreateFolder`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `path`, kind: `scalar`, T: 9 },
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
	KRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptRenameFolder`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `path`, kind: `scalar`, T: 9 },
				{ no: 2, name: `new_path`, kind: `scalar`, T: 9 },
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
	qRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptDeleteFolder`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `path`, kind: `scalar`, T: 9 },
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
	JRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptGetVersion`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `name`, kind: `scalar`, T: 9 },
				{ no: 2, name: `version_id`, kind: `scalar`, T: 4 },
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
	YRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptForkMod`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 9 },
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
	XRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptReload`;
		}
		static {
			this.fields = j.util.newFieldList(() => []);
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
	ZRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptList`;
		}
		static {
			this.fields = j.util.newFieldList(() => []);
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
	QRe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptSave`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `name`, kind: `scalar`, T: 9 },
				{ no: 2, name: `source`, kind: `scalar`, T: 9 },
				{ no: 3, name: `folder`, kind: `scalar`, T: 9, opt: !0 },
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
	$Re = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptDelete`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `name`, kind: `scalar`, T: 9 },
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
	eze = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptSetEnabled`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `enabled`, kind: `scalar`, T: 8 },
				{ no: 2, name: `name`, kind: `scalar`, T: 9, opt: !0 },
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
	tze = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptGetLogs`;
		}
		static {
			this.fields = j.util.newFieldList(() => []);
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
	nze = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptClearLogs`;
		}
		static {
			this.fields = j.util.newFieldList(() => []);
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
	rze = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `ScriptRename`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `name`, kind: `scalar`, T: 9 },
				{ no: 2, name: `new_name`, kind: `scalar`, T: 9 },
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
	QH = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketSelectTrade`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 5 },
				{ no: 2, name: `index`, kind: `scalar`, T: 5 },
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
	$H = class e extends A {
		constructor(e) {
			super(), (this.commands = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketUpdateCommandBlock`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `pos`, kind: `message`, T: of },
				{ no: 2, name: `command`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `commands`, kind: `scalar`, T: 9, repeated: !0 },
				{ no: 4, name: `repeat`, kind: `scalar`, T: 5, opt: !0 },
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
	eU = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketUploadSchematic`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `data`, kind: `scalar`, T: 12 },
				{ no: 2, name: `name`, kind: `scalar`, T: 9, opt: !0 },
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
	ize = {
		CPacketAnimation: rV,
		CPacketBlockAction: iV,
		CPacketBlockUpdate: aV,
		CPacketChangeServers: oV,
		CPacketChunkData: ff,
		CPacketCloseWindow: sV,
		CPacketConfirmTransaction: cV,
		CPacketDestroyEntities: lV,
		CPacketDisconnect: uV,
		CPacketEntityAction: dV,
		CPacketEntityEquipment: Lf,
		CPacketEntityMetadata: fV,
		CPacketEntityPositionAndRotation: pV,
		CPacketEntityRelativePositionAndRotation: hV,
		CPacketEntityStatus: gV,
		CPacketEntityVelocity: df,
		CPacketExplosion: _V,
		CPacketJoinGame: xV,
		CPacketLeaderboard: SV,
		CPacketLocalStorage: CV,
		CPacketMessage: TV,
		CPacketOpenWindow: DV,
		CPacketParticles: OV,
		CPacketPlayerList: kV,
		CPacketPlayerPosition: MV,
		CPacketPlayerPosLook: jV,
		CPacketPlayerReconciliation: rH,
		CPacketPong: NV,
		CPacketRespawn: FV,
		CPacketScoreboard: IV,
		CPacketServerInfo: yV,
		CPacketSetSlot: RV,
		CPacketSignEditorOpen: BV,
		CPacketSoundEffect: VV,
		CPacketSpawnEntity: HV,
		CPacketSpawnPlayer: WV,
		CPacketTabComplete: GV,
		CPacketTitle: KV,
		CPacketUpdate: CRe,
		CPacketUpdateHealth: qV,
		CPacketUpdateLeaderboard: JV,
		CPacketUpdateScoreboard: YV,
		CPacketUpdateSign: e_,
		CPacketUpdateStatus: XV,
		CPacketWindowItems: QV,
		CPacketWindowProperty: $V,
		CPacketUseBed: ZV,
		CPacketQueueNext: PV,
		CPacketSpawnExperienceOrb: UV,
		CPacketSetExperience: LV,
		CPacketOpenShop: EV,
		CPacketShopProperties: zV,
		CPacketEntityProperties: mV,
		CPacketEntityEffect: Bf,
		CPacketRemoveEntityEffect: Vf,
		CPacketUpdateCommandBlock: Kb,
		CPacketEntityAttach: eH,
		CPacketServerMetadata: tH,
		CPacketTimeUpdate: nH,
		ClientBoundCombined: xRe,
		CPacketScriptData: iH,
		CPacketScriptLog: aH,
		CPacketPlotsData: oH,
		CPacketUpdatePlayerHead: Jg,
		CPacketChunkUnchanged: sH,
		CPacketGuideData: cH,
		CPacketBlockBreakAnim: lH,
		CPacketPlayerListPing: uH,
		CPacketPlayerListDelta: dH,
		CPacketSpectate: fH,
		CPacketTradeList: yy,
		CPacketDownloadSchematic: gH,
		CPacketCollectItem: pH,
		CPacketModContent: mH,
		CPacketDamageIndicator: hH,
		CPacketEmote: _H,
		CPacketApplyRecoil: vH,
		CPacketScreenFlash: yH,
		CPacketWeather: bH,
		CPacketLightningBolt: xH,
		CPacketMachineGui: SH,
		CPacketReplayState: CH,
		CPacketScriptVersion: wH,
		CPacketScriptCamera: TH,
		CPacketScriptScreen: EH,
		CPacketScriptDialogue: DH,
		CPacketStopSound: OH,
	},
	aze = {
		SPacketAdminAction: jH,
		SPacketAnalytics: MH,
		SPacketClickWindow: tz,
		SPacketCloseWindow: NH,
		SPacketConfirmTransaction: PH,
		SPacketEnchantItem: HH,
		SPacketEntityAction: zw,
		SPacketHeldItemChange: FH,
		SPacketLoginStart: kae,
		SPacketMessage: IH,
		SPacketOpenShop: JH,
		SPacketPing: LH,
		SPacketPlayerAbilities: RH,
		SPacketPlayerAction: nz,
		SPacketPlayerPosLook: BH,
		SPacketRespawn: wRe,
		SPacketTabComplete: TRe,
		SPacketUpdateSign: VH,
		SPacketUseEntity: rz,
		SPacketUpdateCommandBlock: $H,
		SPacketQueueNext: Bw,
		SPacketPlayerInput: zH,
		SPacketBreakBlock: ZR,
		SPacketClick: QR,
		SPacketCraftItem: kH,
		SPacketPlaceBlock: $R,
		SPacketRequestChunk: AH,
		SPacketUpdateInventory: ag,
		SPacketUseItem: ez,
		SPacketScriptAction: ZH,
		SPacketPlotsAction: YH,
		SPacketRenameItem: XH,
		SPacketUploadSchematic: eU,
		SPacketGuideAction: UH,
		SPacketSelectTrade: QH,
		SPacketEditBook: WH,
		SPacketTextPrompt: GH,
		SPacketScriptDialogue: qH,
		SPacketGuestPromoted: KH,
	},
	tU = {},
	nU = {},
	rU = {},
	iU = {
		CPacketScriptData: iH,
		CPacketScriptLog: aH,
		SPacketScriptAction: ZH,
		CPacketPlotsData: oH,
		SPacketPlotsAction: YH,
		CPacketUpdatePlayerHead: Jg,
		CPacketChunkUnchanged: sH,
		SPacketRenameItem: XH,
		SPacketUploadSchematic: eU,
		CPacketGuideData: cH,
		SPacketGuideAction: UH,
		CPacketBlockBreakAnim: lH,
		CPacketPlayerListPing: uH,
		CPacketPlayerListDelta: dH,
		CPacketSpectate: fH,
		CPacketTradeList: yy,
		SPacketSelectTrade: QH,
		CPacketDownloadSchematic: gH,
		CPacketCollectItem: pH,
		CPacketModContent: mH,
		CPacketDamageIndicator: hH,
		SPacketEditBook: WH,
		CPacketEmote: _H,
		CPacketApplyRecoil: vH,
		CPacketScreenFlash: yH,
		CPacketWeather: bH,
		CPacketLightningBolt: xH,
		SPacketTextPrompt: GH,
		CPacketMachineGui: SH,
		CPacketReplayState: CH,
		CPacketScriptVersion: wH,
		CPacketScriptCamera: TH,
		CPacketScriptScreen: EH,
		CPacketScriptDialogue: DH,
		SPacketScriptDialogue: qH,
		CPacketStopSound: OH,
		SPacketGuestPromoted: KH,
	},
	aU = 0,
	oU = (e, t) => {
		(tU[e] = aU), (nU[aU] = t), (rU[aU] = e), aU++;
	};
for (let [e, t] of Object.entries(ize)) e in iU || oU(e, t);
for (let [e, t] of Object.entries(aze)) e in iU || oU(e, t);
for (let [e, t] of Object.entries(iU)) oU(e, t);
var sU = { permVersion: 0, nameToId: tU, idToPacket: nU, idToName: rU };
function oze(e, t) {
	if (!e || !t || t === 0) return sU;
	let { perm: n } = $Le(e, t),
		r = {},
		i = {},
		a = {};
	for (let e of Object.keys(tU)) {
		let t = tU[e],
			o = t < 101 ? n[t] : t;
		(r[e] = o), (i[o] = nU[t]), (a[o] = e);
	}
	return { permVersion: t, nameToId: r, idToPacket: i, idToName: a };
}
var cU = {}.PERM_ENFORCE_MIN_VERSION;
typeof cU == `string` && cU.trim().length;
var lU = Object.create(null);
(lU.open = `0`),
	(lU.close = `1`),
	(lU.ping = `2`),
	(lU.pong = `3`),
	(lU.message = `4`),
	(lU.upgrade = `5`),
	(lU.noop = `6`);
var uU = Object.create(null);
Object.keys(lU).forEach((e) => {
	uU[lU[e]] = e;
});
var dU = { type: `error`, data: `parser error` },
	fU =
		typeof Blob == `function` ||
		(typeof Blob < `u` &&
			Object.prototype.toString.call(Blob) === `[object BlobConstructor]`),
	pU = typeof ArrayBuffer == `function`,
	mU = (e) =>
		typeof ArrayBuffer.isView == `function`
			? ArrayBuffer.isView(e)
			: e && e.buffer instanceof ArrayBuffer,
	hU = ({ type: e, data: t }, n, r) =>
		fU && t instanceof Blob
			? n
				? r(t)
				: gU(t, r)
			: pU && (t instanceof ArrayBuffer || mU(t))
				? n
					? r(t)
					: gU(new Blob([t]), r)
				: r(lU[e] + (t || ``)),
	gU = (e, t) => {
		let n = new FileReader();
		return (
			(n.onload = function () {
				let e = n.result.split(`,`)[1];
				t(`b` + (e || ``));
			}),
			n.readAsDataURL(e)
		);
	};
function _U(e) {
	return e instanceof Uint8Array
		? e
		: e instanceof ArrayBuffer
			? new Uint8Array(e)
			: new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
}
var vU;
function sze(e, t) {
	if (fU && e.data instanceof Blob)
		return e.data.arrayBuffer().then(_U).then(t);
	if (pU && (e.data instanceof ArrayBuffer || mU(e.data))) return t(_U(e.data));
	hU(e, !1, (e) => {
		(vU ||= new TextEncoder()), t(vU.encode(e));
	});
}
var cze = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,
	yU = typeof Uint8Array > `u` ? [] : new Uint8Array(256);
for (let e = 0; e < 64; e++) yU[cze.charCodeAt(e)] = e;
var lze = (e) => {
		let t = e.length * 0.75,
			n = e.length,
			r,
			i = 0,
			a,
			o,
			s,
			c;
		e[e.length - 1] === `=` && (t--, e[e.length - 2] === `=` && t--);
		let l = new ArrayBuffer(t),
			u = new Uint8Array(l);
		for (r = 0; r < n; r += 4)
			(a = yU[e.charCodeAt(r)]),
				(o = yU[e.charCodeAt(r + 1)]),
				(s = yU[e.charCodeAt(r + 2)]),
				(c = yU[e.charCodeAt(r + 3)]),
				(u[i++] = (a << 2) | (o >> 4)),
				(u[i++] = ((o & 15) << 4) | (s >> 2)),
				(u[i++] = ((s & 3) << 6) | (c & 63));
		return l;
	},
	uze = typeof ArrayBuffer == `function`,
	bU = (e, t) => {
		if (typeof e != `string`) return { type: `message`, data: xU(e, t) };
		let n = e.charAt(0);
		return n === `b`
			? { type: `message`, data: dze(e.substring(1), t) }
			: uU[n]
				? e.length > 1
					? { type: uU[n], data: e.substring(1) }
					: { type: uU[n] }
				: dU;
	},
	dze = (e, t) => (uze ? xU(lze(e), t) : { base64: !0, data: e }),
	xU = (e, t) => {
		switch (t) {
			case `blob`:
				return e instanceof Blob ? e : new Blob([e]);
			default:
				return e instanceof ArrayBuffer ? e : e.buffer;
		}
	},
	SU = ``,
	fze = (e, t) => {
		let n = e.length,
			r = Array(n),
			i = 0;
		e.forEach((e, a) => {
			hU(e, !1, (e) => {
				(r[a] = e), ++i === n && t(r.join(SU));
			});
		});
	},
	pze = (e, t) => {
		let n = e.split(SU),
			r = [];
		for (let e = 0; e < n.length; e++) {
			let i = bU(n[e], t);
			if ((r.push(i), i.type === `error`)) break;
		}
		return r;
	};
function mze() {
	return new TransformStream({
		transform(e, t) {
			sze(e, (n) => {
				let r = n.length,
					i;
				if (r < 126)
					(i = new Uint8Array(1)), new DataView(i.buffer).setUint8(0, r);
				else if (r < 65536) {
					i = new Uint8Array(3);
					let e = new DataView(i.buffer);
					e.setUint8(0, 126), e.setUint16(1, r);
				} else {
					i = new Uint8Array(9);
					let e = new DataView(i.buffer);
					e.setUint8(0, 127), e.setBigUint64(1, BigInt(r));
				}
				e.data && typeof e.data != `string` && (i[0] |= 128),
					t.enqueue(i),
					t.enqueue(n);
			});
		},
	});
}
var CU;
function wU(e) {
	return e.reduce((e, t) => e + t.length, 0);
}
function TU(e, t) {
	if (e[0].length === t) return e.shift();
	let n = new Uint8Array(t),
		r = 0;
	for (let i = 0; i < t; i++)
		(n[i] = e[0][r++]), r === e[0].length && (e.shift(), (r = 0));
	return e.length && r < e[0].length && (e[0] = e[0].slice(r)), n;
}
function hze(e, t) {
	CU ||= new TextDecoder();
	let n = [],
		r = 0,
		i = -1,
		a = !1;
	return new TransformStream({
		transform(o, s) {
			for (n.push(o); ; ) {
				if (r === 0) {
					if (wU(n) < 1) break;
					let e = TU(n, 1);
					(a = (e[0] & 128) == 128),
						(i = e[0] & 127),
						(r = i < 126 ? 3 : i === 126 ? 1 : 2);
				} else if (r === 1) {
					if (wU(n) < 2) break;
					let e = TU(n, 2);
					(i = new DataView(e.buffer, e.byteOffset, e.length).getUint16(0)),
						(r = 3);
				} else if (r === 2) {
					if (wU(n) < 8) break;
					let e = TU(n, 8),
						t = new DataView(e.buffer, e.byteOffset, e.length),
						a = t.getUint32(0);
					if (a > 2 ** 21 - 1) {
						s.enqueue(dU);
						break;
					}
					(i = a * 2 ** 32 + t.getUint32(4)), (r = 3);
				} else {
					if (wU(n) < i) break;
					let e = TU(n, i);
					s.enqueue(bU(a ? e : CU.decode(e), t)), (r = 0);
				}
				if (i === 0 || i > e) {
					s.enqueue(dU);
					break;
				}
			}
		},
	});
}
var EU =
		typeof Promise == `function` && typeof Promise.resolve == `function`
			? (e) => Promise.resolve().then(e)
			: (e, t) => t(e, 0),
	DU =
		typeof self < `u`
			? self
			: typeof window < `u`
				? window
				: Function(`return this`)(),
	gze = `arraybuffer`;
function OU(e, ...t) {
	return t.reduce((t, n) => (e.hasOwnProperty(n) && (t[n] = e[n]), t), {});
}
var _ze = DU.setTimeout,
	vze = DU.clearTimeout;
function kU(e, t) {
	t.useNativeTimers
		? ((e.setTimeoutFn = _ze.bind(DU)), (e.clearTimeoutFn = vze.bind(DU)))
		: ((e.setTimeoutFn = DU.setTimeout.bind(DU)),
			(e.clearTimeoutFn = DU.clearTimeout.bind(DU)));
}
var yze = 1.33;
function bze(e) {
	return typeof e == `string`
		? xze(e)
		: Math.ceil((e.byteLength || e.size) * yze);
}
function xze(e) {
	let t = 0,
		n = 0;
	for (let r = 0, i = e.length; r < i; r++)
		(t = e.charCodeAt(r)),
			t < 128
				? (n += 1)
				: t < 2048
					? (n += 2)
					: t < 55296 || t >= 57344
						? (n += 3)
						: (r++, (n += 4));
	return n;
}
function AU() {
	return (
		Date.now().toString(36).substring(3) +
		Math.random().toString(36).substring(2, 5)
	);
}
function Sze(e) {
	let t = ``;
	for (let n in e)
		e.hasOwnProperty(n) &&
			(t.length && (t += `&`),
			(t += encodeURIComponent(n) + `=` + encodeURIComponent(e[n])));
	return t;
}
function Cze(e) {
	let t = {},
		n = e.split(`&`);
	for (let e = 0, r = n.length; e < r; e++) {
		let r = n[e].split(`=`);
		t[decodeURIComponent(r[0])] = decodeURIComponent(r[1]);
	}
	return t;
}
var wze = class extends Error {
		constructor(e, t, n) {
			super(e),
				(this.description = t),
				(this.context = n),
				(this.type = `TransportError`);
		}
	},
	jU = class extends YB {
		constructor(e) {
			super(),
				(this.writable = !1),
				kU(this, e),
				(this.opts = e),
				(this.query = e.query),
				(this.socket = e.socket),
				(this.supportsBinary = !e.forceBase64);
		}
		onError(e, t, n) {
			return super.emitReserved(`error`, new wze(e, t, n)), this;
		}
		open() {
			return (this.readyState = `opening`), this.doOpen(), this;
		}
		close() {
			return (
				(this.readyState === `opening` || this.readyState === `open`) &&
					(this.doClose(), this.onClose()),
				this
			);
		}
		send(e) {
			this.readyState === `open` && this.write(e);
		}
		onOpen() {
			(this.readyState = `open`),
				(this.writable = !0),
				super.emitReserved(`open`);
		}
		onData(e) {
			let t = bU(e, this.socket.binaryType);
			this.onPacket(t);
		}
		onPacket(e) {
			super.emitReserved(`packet`, e);
		}
		onClose(e) {
			(this.readyState = `closed`), super.emitReserved(`close`, e);
		}
		pause(e) {}
		createUri(e, t = {}) {
			return (
				e +
				`://` +
				this._hostname() +
				this._port() +
				this.opts.path +
				this._query(t)
			);
		}
		_hostname() {
			let e = this.opts.hostname;
			return e.indexOf(`:`) === -1 ? e : `[` + e + `]`;
		}
		_port() {
			return this.opts.port &&
				((this.opts.secure && Number(this.opts.port) !== 443) ||
					(!this.opts.secure && Number(this.opts.port) !== 80))
				? `:` + this.opts.port
				: ``;
		}
		_query(e) {
			let t = Sze(e);
			return t.length ? `?` + t : ``;
		}
	},
	Tze = class extends jU {
		constructor() {
			super(...arguments), (this._polling = !1);
		}
		get name() {
			return `polling`;
		}
		doOpen() {
			this._poll();
		}
		pause(e) {
			this.readyState = `pausing`;
			let t = () => {
				(this.readyState = `paused`), e();
			};
			if (this._polling || !this.writable) {
				let e = 0;
				this._polling &&
					(e++,
					this.once(`pollComplete`, function () {
						--e || t();
					})),
					this.writable ||
						(e++,
						this.once(`drain`, function () {
							--e || t();
						}));
			} else t();
		}
		_poll() {
			(this._polling = !0), this.doPoll(), this.emitReserved(`poll`);
		}
		onData(e) {
			pze(e, this.socket.binaryType).forEach((e) => {
				if (
					(this.readyState === `opening` && e.type === `open` && this.onOpen(),
					e.type === `close`)
				)
					return (
						this.onClose({ description: `transport closed by the server` }), !1
					);
				this.onPacket(e);
			}),
				this.readyState !== `closed` &&
					((this._polling = !1),
					this.emitReserved(`pollComplete`),
					this.readyState === `open` && this._poll());
		}
		doClose() {
			let e = () => {
				this.write([{ type: `close` }]);
			};
			this.readyState === `open` ? e() : this.once(`open`, e);
		}
		write(e) {
			(this.writable = !1),
				fze(e, (e) => {
					this.doWrite(e, () => {
						(this.writable = !0), this.emitReserved(`drain`);
					});
				});
		}
		uri() {
			let e = this.opts.secure ? `https` : `http`,
				t = this.query || {};
			return (
				!1 !== this.opts.timestampRequests &&
					(t[this.opts.timestampParam] = AU()),
				!this.supportsBinary && !t.sid && (t.b64 = 1),
				this.createUri(e, t)
			);
		}
	},
	MU = !1;
try {
	MU = typeof XMLHttpRequest < `u` && `withCredentials` in new XMLHttpRequest();
} catch {}
var Eze = MU;
function Dze() {}
var Oze = class extends Tze {
		constructor(e) {
			if ((super(e), typeof location < `u`)) {
				let t = location.protocol === `https:`,
					n = location.port;
				(n ||= t ? `443` : `80`),
					(this.xd =
						(typeof location < `u` && e.hostname !== location.hostname) ||
						n !== e.port);
			}
		}
		doWrite(e, t) {
			let n = this.request({ method: `POST`, data: e });
			n.on(`success`, t),
				n.on(`error`, (e, t) => {
					this.onError(`xhr post error`, e, t);
				});
		}
		doPoll() {
			let e = this.request();
			e.on(`data`, this.onData.bind(this)),
				e.on(`error`, (e, t) => {
					this.onError(`xhr poll error`, e, t);
				}),
				(this.pollXhr = e);
		}
	},
	NU = class e extends YB {
		constructor(e, t, n) {
			super(),
				(this.createRequest = e),
				kU(this, n),
				(this._opts = n),
				(this._method = n.method || `GET`),
				(this._uri = t),
				(this._data = n.data === void 0 ? null : n.data),
				this._create();
		}
		_create() {
			var t;
			let n = OU(
				this._opts,
				`agent`,
				`pfx`,
				`key`,
				`passphrase`,
				`cert`,
				`ca`,
				`ciphers`,
				`rejectUnauthorized`,
				`autoUnref`,
			);
			n.xdomain = !!this._opts.xd;
			let r = (this._xhr = this.createRequest(n));
			try {
				r.open(this._method, this._uri, !0);
				try {
					if (this._opts.extraHeaders) {
						r.setDisableHeaderCheck && r.setDisableHeaderCheck(!0);
						for (let e in this._opts.extraHeaders)
							this._opts.extraHeaders.hasOwnProperty(e) &&
								r.setRequestHeader(e, this._opts.extraHeaders[e]);
					}
				} catch {}
				if (this._method === `POST`)
					try {
						r.setRequestHeader(`Content-type`, `text/plain;charset=UTF-8`);
					} catch {}
				try {
					r.setRequestHeader(`Accept`, `*/*`);
				} catch {}
				(t = this._opts.cookieJar) == null || t.addCookies(r),
					`withCredentials` in r &&
						(r.withCredentials = this._opts.withCredentials),
					this._opts.requestTimeout && (r.timeout = this._opts.requestTimeout),
					(r.onreadystatechange = () => {
						var e;
						r.readyState === 3 &&
							((e = this._opts.cookieJar) == null ||
								e.parseCookies(r.getResponseHeader(`set-cookie`))),
							r.readyState === 4 &&
								(r.status === 200 || r.status === 1223
									? this._onLoad()
									: this.setTimeoutFn(() => {
											this._onError(typeof r.status == `number` ? r.status : 0);
										}, 0));
					}),
					r.send(this._data);
			} catch (e) {
				this.setTimeoutFn(() => {
					this._onError(e);
				}, 0);
				return;
			}
			typeof document < `u` &&
				((this._index = e.requestsCount++), (e.requests[this._index] = this));
		}
		_onError(e) {
			this.emitReserved(`error`, e, this._xhr), this._cleanup(!0);
		}
		_cleanup(t) {
			if (!(this._xhr === void 0 || this._xhr === null)) {
				if (((this._xhr.onreadystatechange = Dze), t))
					try {
						this._xhr.abort();
					} catch {}
				typeof document < `u` && delete e.requests[this._index],
					(this._xhr = null);
			}
		}
		_onLoad() {
			let e = this._xhr.responseText;
			e !== null &&
				(this.emitReserved(`data`, e),
				this.emitReserved(`success`),
				this._cleanup());
		}
		abort() {
			this._cleanup();
		}
	};
if (((NU.requestsCount = 0), (NU.requests = {}), typeof document < `u`)) {
	if (typeof attachEvent == `function`) attachEvent(`onunload`, PU);
	else if (typeof addEventListener == `function`) {
		let e = `onpagehide` in DU ? `pagehide` : `unload`;
		addEventListener(e, PU, !1);
	}
}
function PU() {
	for (let e in NU.requests)
		NU.requests.hasOwnProperty(e) && NU.requests[e].abort();
}
var kze = (function () {
		let e = FU({ xdomain: !1 });
		return e && e.responseType !== null;
	})(),
	Aze = class extends Oze {
		constructor(e) {
			super(e);
			let t = e && e.forceBase64;
			this.supportsBinary = kze && !t;
		}
		request(e = {}) {
			return (
				Object.assign(e, { xd: this.xd }, this.opts), new NU(FU, this.uri(), e)
			);
		}
	};
function FU(e) {
	let t = e.xdomain;
	try {
		if (typeof XMLHttpRequest < `u` && (!t || Eze)) return new XMLHttpRequest();
	} catch {}
	if (!t)
		try {
			return new DU[[`Active`, `Object`].join(`X`)](`Microsoft.XMLHTTP`);
		} catch {}
}
var IU =
		typeof navigator < `u` &&
		typeof navigator.product == `string` &&
		navigator.product.toLowerCase() === `reactnative`,
	jze = class extends jU {
		get name() {
			return `websocket`;
		}
		doOpen() {
			let e = this.uri(),
				t = this.opts.protocols,
				n = IU
					? {}
					: OU(
							this.opts,
							`agent`,
							`perMessageDeflate`,
							`pfx`,
							`key`,
							`passphrase`,
							`cert`,
							`ca`,
							`ciphers`,
							`rejectUnauthorized`,
							`localAddress`,
							`protocolVersion`,
							`origin`,
							`maxPayload`,
							`family`,
							`checkServerIdentity`,
						);
			this.opts.extraHeaders && (n.headers = this.opts.extraHeaders);
			try {
				this.ws = this.createSocket(e, t, n);
			} catch (e) {
				return this.emitReserved(`error`, e);
			}
			(this.ws.binaryType = this.socket.binaryType), this.addEventListeners();
		}
		addEventListeners() {
			(this.ws.onopen = () => {
				this.opts.autoUnref && this.ws._socket.unref(), this.onOpen();
			}),
				(this.ws.onclose = (e) =>
					this.onClose({
						description: `websocket connection closed`,
						context: e,
					})),
				(this.ws.onmessage = (e) => this.onData(e.data)),
				(this.ws.onerror = (e) => this.onError(`websocket error`, e));
		}
		write(e) {
			this.writable = !1;
			for (let t = 0; t < e.length; t++) {
				let n = e[t],
					r = t === e.length - 1;
				hU(n, this.supportsBinary, (e) => {
					try {
						this.doWrite(n, e);
					} catch {}
					r &&
						EU(() => {
							(this.writable = !0), this.emitReserved(`drain`);
						}, this.setTimeoutFn);
				});
			}
		}
		doClose() {
			this.ws !== void 0 &&
				((this.ws.onerror = () => {}), this.ws.close(), (this.ws = null));
		}
		uri() {
			let e = this.opts.secure ? `wss` : `ws`,
				t = this.query || {};
			return (
				this.opts.timestampRequests && (t[this.opts.timestampParam] = AU()),
				this.supportsBinary || (t.b64 = 1),
				this.createUri(e, t)
			);
		}
	},
	LU = DU.WebSocket || DU.MozWebSocket,
	Mze = {
		websocket: class extends jze {
			createSocket(e, t, n) {
				return IU ? new LU(e, t, n) : t ? new LU(e, t) : new LU(e);
			}
			doWrite(e, t) {
				this.ws.send(t);
			}
		},
		webtransport: class extends jU {
			get name() {
				return `webtransport`;
			}
			doOpen() {
				try {
					this._transport = new WebTransport(
						this.createUri(`https`),
						this.opts.transportOptions[this.name],
					);
				} catch (e) {
					return this.emitReserved(`error`, e);
				}
				this._transport.closed
					.then(() => {
						this.onClose();
					})
					.catch((e) => {
						this.onError(`webtransport error`, e);
					}),
					this._transport.ready.then(() => {
						this._transport.createBidirectionalStream().then((e) => {
							let t = hze(2 ** 53 - 1, this.socket.binaryType),
								n = e.readable.pipeThrough(t).getReader(),
								r = mze();
							r.readable.pipeTo(e.writable),
								(this._writer = r.writable.getWriter());
							let i = () => {
								n.read()
									.then(({ done: e, value: t }) => {
										e || (this.onPacket(t), i());
									})
									.catch((e) => {});
							};
							i();
							let a = { type: `open` };
							this.query.sid && (a.data = `{"sid":"${this.query.sid}"}`),
								this._writer.write(a).then(() => this.onOpen());
						});
					});
			}
			write(e) {
				this.writable = !1;
				for (let t = 0; t < e.length; t++) {
					let n = e[t],
						r = t === e.length - 1;
					this._writer.write(n).then(() => {
						r &&
							EU(() => {
								(this.writable = !0), this.emitReserved(`drain`);
							}, this.setTimeoutFn);
					});
				}
			}
			doClose() {
				var e;
				(e = this._transport) == null || e.close();
			}
		},
		polling: Aze,
	},
	Nze =
		/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,
	Pze = [
		`source`,
		`protocol`,
		`authority`,
		`userInfo`,
		`user`,
		`password`,
		`host`,
		`port`,
		`relative`,
		`path`,
		`directory`,
		`file`,
		`query`,
		`anchor`,
	];
function RU(e) {
	if (e.length > 8e3) throw `URI too long`;
	let t = e,
		n = e.indexOf(`[`),
		r = e.indexOf(`]`);
	n != -1 &&
		r != -1 &&
		(e =
			e.substring(0, n) +
			e.substring(n, r).replace(/:/g, `;`) +
			e.substring(r, e.length));
	let i = Nze.exec(e || ``),
		a = {},
		o = 14;
	for (; o--; ) a[Pze[o]] = i[o] || ``;
	return (
		n != -1 &&
			r != -1 &&
			((a.source = t),
			(a.host = a.host.substring(1, a.host.length - 1).replace(/;/g, `:`)),
			(a.authority = a.authority
				.replace(`[`, ``)
				.replace(`]`, ``)
				.replace(/;/g, `:`)),
			(a.ipv6uri = !0)),
		(a.pathNames = Fze(a, a.path)),
		(a.queryKey = Ize(a, a.query)),
		a
	);
}
function Fze(e, t) {
	let n = t.replace(/\/{2,9}/g, `/`).split(`/`);
	return (
		(t.slice(0, 1) == `/` || t.length === 0) && n.splice(0, 1),
		t.slice(-1) == `/` && n.splice(n.length - 1, 1),
		n
	);
}
function Ize(e, t) {
	let n = {};
	return (
		t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function (e, t, r) {
			t && (n[t] = r);
		}),
		n
	);
}
var zU =
		typeof addEventListener == `function` &&
		typeof removeEventListener == `function`,
	BU = [];
zU &&
	addEventListener(
		`offline`,
		() => {
			BU.forEach((e) => e());
		},
		!1,
	);
var VU = class e extends YB {
	constructor(e, t) {
		if (
			(super(),
			(this.binaryType = gze),
			(this.writeBuffer = []),
			(this._prevBufferLen = 0),
			(this._pingInterval = -1),
			(this._pingTimeout = -1),
			(this._maxPayload = -1),
			(this._pingTimeoutTime = 1 / 0),
			e && typeof e == `object` && ((t = e), (e = null)),
			e)
		) {
			let n = RU(e);
			(t.hostname = n.host),
				(t.secure = n.protocol === `https` || n.protocol === `wss`),
				(t.port = n.port),
				n.query && (t.query = n.query);
		} else t.host && (t.hostname = RU(t.host).host);
		kU(this, t),
			(this.secure =
				t.secure == null
					? typeof location < `u` && location.protocol === `https:`
					: t.secure),
			t.hostname && !t.port && (t.port = this.secure ? `443` : `80`),
			(this.hostname =
				t.hostname ||
				(typeof location < `u` ? location.hostname : `localhost`)),
			(this.port =
				t.port ||
				(typeof location < `u` && location.port
					? location.port
					: this.secure
						? `443`
						: `80`)),
			(this.transports = []),
			(this._transportsByName = {}),
			t.transports.forEach((e) => {
				let t = e.prototype.name;
				this.transports.push(t), (this._transportsByName[t] = e);
			}),
			(this.opts = Object.assign(
				{
					path: `/engine.io`,
					agent: !1,
					withCredentials: !1,
					upgrade: !0,
					timestampParam: `t`,
					rememberUpgrade: !1,
					addTrailingSlash: !0,
					rejectUnauthorized: !0,
					perMessageDeflate: { threshold: 1024 },
					transportOptions: {},
					closeOnBeforeunload: !1,
				},
				t,
			)),
			(this.opts.path =
				this.opts.path.replace(/\/$/, ``) +
				(this.opts.addTrailingSlash ? `/` : ``)),
			typeof this.opts.query == `string` &&
				(this.opts.query = Cze(this.opts.query)),
			zU &&
				(this.opts.closeOnBeforeunload &&
					((this._beforeunloadEventListener = () => {
						this.transport &&
							(this.transport.removeAllListeners(), this.transport.close());
					}),
					addEventListener(
						`beforeunload`,
						this._beforeunloadEventListener,
						!1,
					)),
				this.hostname !== `localhost` &&
					((this._offlineEventListener = () => {
						this._onClose(`transport close`, {
							description: `network connection lost`,
						});
					}),
					BU.push(this._offlineEventListener))),
			this.opts.withCredentials && (this._cookieJar = void 0),
			this._open();
	}
	createTransport(e) {
		let t = Object.assign({}, this.opts.query);
		(t.EIO = 4), (t.transport = e), this.id && (t.sid = this.id);
		let n = Object.assign(
			{},
			this.opts,
			{
				query: t,
				socket: this,
				hostname: this.hostname,
				secure: this.secure,
				port: this.port,
			},
			this.opts.transportOptions[e],
		);
		return new this._transportsByName[e](n);
	}
	_open() {
		if (this.transports.length === 0) {
			this.setTimeoutFn(() => {
				this.emitReserved(`error`, `No transports available`);
			}, 0);
			return;
		}
		let t =
			this.opts.rememberUpgrade &&
			e.priorWebsocketSuccess &&
			this.transports.indexOf(`websocket`) !== -1
				? `websocket`
				: this.transports[0];
		this.readyState = `opening`;
		let n = this.createTransport(t);
		n.open(), this.setTransport(n);
	}
	setTransport(e) {
		this.transport && this.transport.removeAllListeners(),
			(this.transport = e),
			e
				.on(`drain`, this._onDrain.bind(this))
				.on(`packet`, this._onPacket.bind(this))
				.on(`error`, this._onError.bind(this))
				.on(`close`, (e) => this._onClose(`transport close`, e));
	}
	onOpen() {
		(this.readyState = `open`),
			(e.priorWebsocketSuccess = this.transport.name === `websocket`),
			this.emitReserved(`open`),
			this.flush();
	}
	_onPacket(e) {
		if (
			this.readyState === `opening` ||
			this.readyState === `open` ||
			this.readyState === `closing`
		)
			switch (
				(this.emitReserved(`packet`, e), this.emitReserved(`heartbeat`), e.type)
			) {
				case `open`:
					this.onHandshake(JSON.parse(e.data));
					break;
				case `ping`:
					this._sendPacket(`pong`),
						this.emitReserved(`ping`),
						this.emitReserved(`pong`),
						this._resetPingTimeout();
					break;
				case `error`:
					let t = Error(`server error`);
					(t.code = e.data), this._onError(t);
					break;
				case `message`:
					this.emitReserved(`data`, e.data),
						this.emitReserved(`message`, e.data);
					break;
			}
	}
	onHandshake(e) {
		this.emitReserved(`handshake`, e),
			(this.id = e.sid),
			(this.transport.query.sid = e.sid),
			(this._pingInterval = e.pingInterval),
			(this._pingTimeout = e.pingTimeout),
			(this._maxPayload = e.maxPayload),
			this.onOpen(),
			this.readyState !== `closed` && this._resetPingTimeout();
	}
	_resetPingTimeout() {
		this.clearTimeoutFn(this._pingTimeoutTimer);
		let e = this._pingInterval + this._pingTimeout;
		(this._pingTimeoutTime = Date.now() + e),
			(this._pingTimeoutTimer = this.setTimeoutFn(() => {
				this._onClose(`ping timeout`);
			}, e)),
			this.opts.autoUnref && this._pingTimeoutTimer.unref();
	}
	_onDrain() {
		this.writeBuffer.splice(0, this._prevBufferLen),
			(this._prevBufferLen = 0),
			this.writeBuffer.length === 0 ? this.emitReserved(`drain`) : this.flush();
	}
	flush() {
		if (
			this.readyState !== `closed` &&
			this.transport.writable &&
			!this.upgrading &&
			this.writeBuffer.length
		) {
			let e = this._getWritablePackets();
			this.transport.send(e),
				(this._prevBufferLen = e.length),
				this.emitReserved(`flush`);
		}
	}
	_getWritablePackets() {
		if (
			!(
				this._maxPayload &&
				this.transport.name === `polling` &&
				this.writeBuffer.length > 1
			)
		)
			return this.writeBuffer;
		let e = 1;
		for (let t = 0; t < this.writeBuffer.length; t++) {
			let n = this.writeBuffer[t].data;
			if ((n && (e += bze(n)), t > 0 && e > this._maxPayload))
				return this.writeBuffer.slice(0, t);
			e += 2;
		}
		return this.writeBuffer;
	}
	_hasPingExpired() {
		if (!this._pingTimeoutTime) return !0;
		let e = Date.now() > this._pingTimeoutTime;
		return (
			e &&
				((this._pingTimeoutTime = 0),
				EU(() => {
					this._onClose(`ping timeout`);
				}, this.setTimeoutFn)),
			e
		);
	}
	write(e, t, n) {
		return this._sendPacket(`message`, e, t, n), this;
	}
	send(e, t, n) {
		return this._sendPacket(`message`, e, t, n), this;
	}
	_sendPacket(e, t, n, r) {
		if (
			(typeof t == `function` && ((r = t), (t = void 0)),
			typeof n == `function` && ((r = n), (n = null)),
			this.readyState === `closing` || this.readyState === `closed`)
		)
			return;
		(n ||= {}), (n.compress = !1 !== n.compress);
		let i = { type: e, data: t, options: n };
		this.emitReserved(`packetCreate`, i),
			this.writeBuffer.push(i),
			r && this.once(`flush`, r),
			this.flush();
	}
	close() {
		let e = () => {
				this._onClose(`forced close`), this.transport.close();
			},
			t = () => {
				this.off(`upgrade`, t), this.off(`upgradeError`, t), e();
			},
			n = () => {
				this.once(`upgrade`, t), this.once(`upgradeError`, t);
			};
		return (
			(this.readyState === `opening` || this.readyState === `open`) &&
				((this.readyState = `closing`),
				this.writeBuffer.length
					? this.once(`drain`, () => {
							this.upgrading ? n() : e();
						})
					: this.upgrading
						? n()
						: e()),
			this
		);
	}
	_onError(t) {
		if (
			((e.priorWebsocketSuccess = !1),
			this.opts.tryAllTransports &&
				this.transports.length > 1 &&
				this.readyState === `opening`)
		)
			return this.transports.shift(), this._open();
		this.emitReserved(`error`, t), this._onClose(`transport error`, t);
	}
	_onClose(e, t) {
		if (
			this.readyState === `opening` ||
			this.readyState === `open` ||
			this.readyState === `closing`
		) {
			if (
				(this.clearTimeoutFn(this._pingTimeoutTimer),
				this.transport.removeAllListeners(`close`),
				this.transport.close(),
				this.transport.removeAllListeners(),
				zU &&
					(this._beforeunloadEventListener &&
						removeEventListener(
							`beforeunload`,
							this._beforeunloadEventListener,
							!1,
						),
					this._offlineEventListener))
			) {
				let e = BU.indexOf(this._offlineEventListener);
				e !== -1 && BU.splice(e, 1);
			}
			(this.readyState = `closed`),
				(this.id = null),
				this.emitReserved(`close`, e, t),
				(this.writeBuffer = []),
				(this._prevBufferLen = 0);
		}
	}
};
VU.protocol = 4;
var Lze = class extends VU {
		constructor() {
			super(...arguments), (this._upgrades = []);
		}
		onOpen() {
			if ((super.onOpen(), this.readyState === `open` && this.opts.upgrade))
				for (let e = 0; e < this._upgrades.length; e++)
					this._probe(this._upgrades[e]);
		}
		_probe(e) {
			let t = this.createTransport(e),
				n = !1;
			VU.priorWebsocketSuccess = !1;
			let r = () => {
				n ||
					(t.send([{ type: `ping`, data: `probe` }]),
					t.once(`packet`, (e) => {
						if (!n)
							if (e.type === `pong` && e.data === `probe`) {
								if (
									((this.upgrading = !0), this.emitReserved(`upgrading`, t), !t)
								)
									return;
								(VU.priorWebsocketSuccess = t.name === `websocket`),
									this.transport.pause(() => {
										n ||
											(this.readyState !== `closed` &&
												(l(),
												this.setTransport(t),
												t.send([{ type: `upgrade` }]),
												this.emitReserved(`upgrade`, t),
												(t = null),
												(this.upgrading = !1),
												this.flush()));
									});
							} else {
								let e = Error(`probe error`);
								(e.transport = t.name), this.emitReserved(`upgradeError`, e);
							}
					}));
			};
			function i() {
				n || ((n = !0), l(), t.close(), (t = null));
			}
			let a = (e) => {
				let n = Error(`probe error: ` + e);
				(n.transport = t.name), i(), this.emitReserved(`upgradeError`, n);
			};
			function o() {
				a(`transport closed`);
			}
			function s() {
				a(`socket closed`);
			}
			function c(e) {
				t && e.name !== t.name && i();
			}
			let l = () => {
				t.removeListener(`open`, r),
					t.removeListener(`error`, a),
					t.removeListener(`close`, o),
					this.off(`close`, s),
					this.off(`upgrading`, c);
			};
			t.once(`open`, r),
				t.once(`error`, a),
				t.once(`close`, o),
				this.once(`close`, s),
				this.once(`upgrading`, c),
				this._upgrades.indexOf(`webtransport`) !== -1 && e !== `webtransport`
					? this.setTimeoutFn(() => {
							n || t.open();
						}, 200)
					: t.open();
		}
		onHandshake(e) {
			(this._upgrades = this._filterUpgrades(e.upgrades)), super.onHandshake(e);
		}
		_filterUpgrades(e) {
			let t = [];
			for (let n = 0; n < e.length; n++)
				~this.transports.indexOf(e[n]) && t.push(e[n]);
			return t;
		}
	},
	HU = class extends Lze {
		constructor(e, t = {}) {
			let n = typeof e == `object`,
				r = n ? { ...e } : { ...t };
			(!r.transports || (r.transports && typeof r.transports[0] == `string`)) &&
				(r.transports = (
					r.transports || [`polling`, `websocket`, `webtransport`]
				)
					.map((e) => Mze[e])
					.filter((e) => !!e)),
				super(n ? r : e, r);
		}
	};
HU.protocol;
function Rze(e, t = ``, n) {
	let r = e;
	(n ||= typeof location < `u` && location),
		(e ??= n.protocol + `//` + n.host),
		typeof e == `string` &&
			(e.charAt(0) === `/` &&
				(e = e.charAt(1) === `/` ? n.protocol + e : n.host + e),
			/^(https?|wss?):\/\//.test(e) ||
				(e = n === void 0 ? `https://` + e : n.protocol + `//` + e),
			(r = RU(e))),
		r.port ||
			(/^(http|ws)$/.test(r.protocol)
				? (r.port = `80`)
				: /^(http|ws)s$/.test(r.protocol) && (r.port = `443`)),
		(r.path = r.path || `/`);
	let i = r.host.indexOf(`:`) === -1 ? r.host : `[` + r.host + `]`;
	return (
		(r.id = r.protocol + `://` + i + `:` + r.port + t),
		(r.href =
			r.protocol + `://` + i + (n && n.port === r.port ? `` : `:` + r.port)),
		r
	);
}
var zze = typeof ArrayBuffer == `function`,
	Bze = (e) =>
		typeof ArrayBuffer.isView == `function`
			? ArrayBuffer.isView(e)
			: e.buffer instanceof ArrayBuffer,
	UU = Object.prototype.toString,
	Vze =
		typeof Blob == `function` ||
		(typeof Blob < `u` && UU.call(Blob) === `[object BlobConstructor]`),
	Hze =
		typeof File == `function` ||
		(typeof File < `u` && UU.call(File) === `[object FileConstructor]`);
function WU(e) {
	return (
		(zze && (e instanceof ArrayBuffer || Bze(e))) ||
		(Vze && e instanceof Blob) ||
		(Hze && e instanceof File)
	);
}
function GU(e, t) {
	if (!e || typeof e != `object`) return !1;
	if (Array.isArray(e)) {
		for (let t = 0, n = e.length; t < n; t++) if (GU(e[t])) return !0;
		return !1;
	}
	if (WU(e)) return !0;
	if (e.toJSON && typeof e.toJSON == `function` && arguments.length === 1)
		return GU(e.toJSON(), !0);
	for (let t in e)
		if (Object.prototype.hasOwnProperty.call(e, t) && GU(e[t])) return !0;
	return !1;
}
function Uze(e) {
	let t = [],
		n = e.data,
		r = e;
	return (
		(r.data = KU(n, t)), (r.attachments = t.length), { packet: r, buffers: t }
	);
}
function KU(e, t) {
	if (!e) return e;
	if (WU(e)) {
		let n = { _placeholder: !0, num: t.length };
		return t.push(e), n;
	} else if (Array.isArray(e)) {
		let n = Array(e.length);
		for (let r = 0; r < e.length; r++) n[r] = KU(e[r], t);
		return n;
	} else if (typeof e == `object` && !(e instanceof Date)) {
		let n = {};
		for (let r in e)
			Object.prototype.hasOwnProperty.call(e, r) && (n[r] = KU(e[r], t));
		return n;
	}
	return e;
}
function Wze(e, t) {
	return (e.data = qU(e.data, t)), delete e.attachments, e;
}
function qU(e, t) {
	if (!e) return e;
	if (e && e._placeholder === !0) {
		if (typeof e.num == `number` && e.num >= 0 && e.num < t.length)
			return t[e.num];
		throw Error(`illegal attachments`);
	} else if (Array.isArray(e))
		for (let n = 0; n < e.length; n++) e[n] = qU(e[n], t);
	else if (typeof e == `object`)
		for (let n in e)
			Object.prototype.hasOwnProperty.call(e, n) && (e[n] = qU(e[n], t));
	return e;
}
var Gze = r({
		Decoder: () => qze,
		Encoder: () => Kze,
		PacketType: () => YU,
		isPacketValid: () => Qze,
		protocol: () => 5,
	}),
	JU = [
		`connect`,
		`connect_error`,
		`disconnect`,
		`disconnecting`,
		`newListener`,
		`removeListener`,
	],
	YU;
(function (e) {
	(e[(e.CONNECT = 0)] = `CONNECT`),
		(e[(e.DISCONNECT = 1)] = `DISCONNECT`),
		(e[(e.EVENT = 2)] = `EVENT`),
		(e[(e.ACK = 3)] = `ACK`),
		(e[(e.CONNECT_ERROR = 4)] = `CONNECT_ERROR`),
		(e[(e.BINARY_EVENT = 5)] = `BINARY_EVENT`),
		(e[(e.BINARY_ACK = 6)] = `BINARY_ACK`);
})((YU ||= {}));
var Kze = class {
		constructor(e) {
			this.replacer = e;
		}
		encode(e) {
			return (e.type === YU.EVENT || e.type === YU.ACK) && GU(e)
				? this.encodeAsBinary({
						type: e.type === YU.EVENT ? YU.BINARY_EVENT : YU.BINARY_ACK,
						nsp: e.nsp,
						data: e.data,
						id: e.id,
					})
				: [this.encodeAsString(e)];
		}
		encodeAsString(e) {
			let t = `` + e.type;
			return (
				(e.type === YU.BINARY_EVENT || e.type === YU.BINARY_ACK) &&
					(t += e.attachments + `-`),
				e.nsp && e.nsp !== `/` && (t += e.nsp + `,`),
				e.id != null && (t += e.id),
				e.data != null && (t += JSON.stringify(e.data, this.replacer)),
				t
			);
		}
		encodeAsBinary(e) {
			let t = Uze(e),
				n = this.encodeAsString(t.packet),
				r = t.buffers;
			return r.unshift(n), r;
		}
	},
	qze = class e extends YB {
		constructor(e) {
			super(),
				(this.opts = Object.assign(
					{ reviver: void 0, maxAttachments: 10 },
					typeof e == `function` ? { reviver: e } : e,
				));
		}
		add(e) {
			let t;
			if (typeof e == `string`) {
				if (this.reconstructor)
					throw Error(`got plaintext data when reconstructing a packet`);
				t = this.decodeString(e);
				let n = t.type === YU.BINARY_EVENT;
				n || t.type === YU.BINARY_ACK
					? ((t.type = n ? YU.EVENT : YU.ACK),
						(this.reconstructor = new Jze(t)),
						t.attachments === 0 && super.emitReserved(`decoded`, t))
					: super.emitReserved(`decoded`, t);
			} else if (WU(e) || e.base64)
				if (this.reconstructor)
					(t = this.reconstructor.takeBinaryData(e)),
						t &&
							((this.reconstructor = null), super.emitReserved(`decoded`, t));
				else throw Error(`got binary data when not reconstructing a packet`);
			else throw Error(`Unknown type: ` + e);
		}
		decodeString(t) {
			let n = 0,
				r = { type: Number(t.charAt(0)) };
			if (YU[r.type] === void 0) throw Error(`unknown packet type ` + r.type);
			if (r.type === YU.BINARY_EVENT || r.type === YU.BINARY_ACK) {
				let e = n + 1;
				for (; t.charAt(++n) !== `-` && n != t.length; );
				let i = t.substring(e, n);
				if (i != Number(i) || t.charAt(n) !== `-`)
					throw Error(`Illegal attachments`);
				let a = Number(i);
				if (!XU(a) || a < 0) throw Error(`Illegal attachments`);
				if (a > this.opts.maxAttachments) throw Error(`too many attachments`);
				r.attachments = a;
			}
			if (t.charAt(n + 1) === `/`) {
				let e = n + 1;
				for (; ++n && !(t.charAt(n) === `,` || n === t.length); );
				r.nsp = t.substring(e, n);
			} else r.nsp = `/`;
			let i = t.charAt(n + 1);
			if (i !== `` && Number(i) == i) {
				let e = n + 1;
				for (; ++n; ) {
					let e = t.charAt(n);
					if (e == null || Number(e) != e) {
						--n;
						break;
					}
					if (n === t.length) break;
				}
				r.id = Number(t.substring(e, n + 1));
			}
			if (t.charAt(++n)) {
				let i = this.tryParse(t.substr(n));
				if (e.isPayloadValid(r.type, i)) r.data = i;
				else throw Error(`invalid payload`);
			}
			return r;
		}
		tryParse(e) {
			try {
				return JSON.parse(e, this.opts.reviver);
			} catch {
				return !1;
			}
		}
		static isPayloadValid(e, t) {
			switch (e) {
				case YU.CONNECT:
					return ZU(t);
				case YU.DISCONNECT:
					return t === void 0;
				case YU.CONNECT_ERROR:
					return typeof t == `string` || ZU(t);
				case YU.EVENT:
				case YU.BINARY_EVENT:
					return (
						Array.isArray(t) &&
						(typeof t[0] == `number` ||
							(typeof t[0] == `string` && JU.indexOf(t[0]) === -1))
					);
				case YU.ACK:
				case YU.BINARY_ACK:
					return Array.isArray(t);
			}
		}
		destroy() {
			this.reconstructor &&=
				(this.reconstructor.finishedReconstruction(), null);
		}
	},
	Jze = class {
		constructor(e) {
			(this.packet = e), (this.buffers = []), (this.reconPack = e);
		}
		takeBinaryData(e) {
			if (
				(this.buffers.push(e),
				this.buffers.length === this.reconPack.attachments)
			) {
				let e = Wze(this.reconPack, this.buffers);
				return this.finishedReconstruction(), e;
			}
			return null;
		}
		finishedReconstruction() {
			(this.reconPack = null), (this.buffers = []);
		}
	};
function Yze(e) {
	return typeof e == `string`;
}
var XU =
	Number.isInteger ||
	function (e) {
		return typeof e == `number` && isFinite(e) && Math.floor(e) === e;
	};
function Xze(e) {
	return e === void 0 || XU(e);
}
function ZU(e) {
	return Object.prototype.toString.call(e) === `[object Object]`;
}
function Zze(e, t) {
	switch (e) {
		case YU.CONNECT:
			return t === void 0 || ZU(t);
		case YU.DISCONNECT:
			return t === void 0;
		case YU.EVENT:
			return (
				Array.isArray(t) &&
				(typeof t[0] == `number` ||
					(typeof t[0] == `string` && JU.indexOf(t[0]) === -1))
			);
		case YU.ACK:
			return Array.isArray(t);
		case YU.CONNECT_ERROR:
			return typeof t == `string` || ZU(t);
		default:
			return !1;
	}
}
function Qze(e) {
	return Yze(e.nsp) && Xze(e.id) && Zze(e.type, e.data);
}
function QU(e, t, n) {
	return (
		e.on(t, n),
		function () {
			e.off(t, n);
		}
	);
}
var $ze = Object.freeze({
		connect: 1,
		connect_error: 1,
		disconnect: 1,
		disconnecting: 1,
		newListener: 1,
		removeListener: 1,
	}),
	$U = class extends YB {
		constructor(e, t, n) {
			super(),
				(this.connected = !1),
				(this.recovered = !1),
				(this.receiveBuffer = []),
				(this.sendBuffer = []),
				(this._queue = []),
				(this._queueSeq = 0),
				(this.ids = 0),
				(this.acks = {}),
				(this.flags = {}),
				(this.io = e),
				(this.nsp = t),
				n && n.auth && (this.auth = n.auth),
				(this._opts = Object.assign({}, n)),
				this.io._autoConnect && this.open();
		}
		get disconnected() {
			return !this.connected;
		}
		subEvents() {
			if (this.subs) return;
			let e = this.io;
			this.subs = [
				QU(e, `open`, this.onopen.bind(this)),
				QU(e, `packet`, this.onpacket.bind(this)),
				QU(e, `error`, this.onerror.bind(this)),
				QU(e, `close`, this.onclose.bind(this)),
			];
		}
		get active() {
			return !!this.subs;
		}
		connect() {
			return this.connected
				? this
				: (this.subEvents(),
					this.io._reconnecting || this.io.open(),
					this.io._readyState === `open` && this.onopen(),
					this);
		}
		open() {
			return this.connect();
		}
		send(...e) {
			return e.unshift(`message`), this.emit.apply(this, e), this;
		}
		emit(e, ...t) {
			if ($ze.hasOwnProperty(e))
				throw Error(`"` + e.toString() + `" is a reserved event name`);
			if (
				(t.unshift(e),
				this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
			)
				return this._addToQueue(t), this;
			let n = { type: YU.EVENT, data: t };
			if (
				((n.options = {}),
				(n.options.compress = this.flags.compress !== !1),
				typeof t[t.length - 1] == `function`)
			) {
				let e = this.ids++,
					r = t.pop();
				this._registerAckCallback(e, r), (n.id = e);
			}
			let r = this.io.engine?.transport?.writable,
				i = this.connected && !this.io.engine?._hasPingExpired();
			return (
				(this.flags.volatile && !r) ||
					(i
						? (this.notifyOutgoingListeners(n), this.packet(n))
						: this.sendBuffer.push(n)),
				(this.flags = {}),
				this
			);
		}
		_registerAckCallback(e, t) {
			let n = this.flags.timeout ?? this._opts.ackTimeout;
			if (n === void 0) {
				this.acks[e] = t;
				return;
			}
			let r = this.io.setTimeoutFn(() => {
					delete this.acks[e];
					for (let t = 0; t < this.sendBuffer.length; t++)
						this.sendBuffer[t].id === e && this.sendBuffer.splice(t, 1);
					t.call(this, Error(`operation has timed out`));
				}, n),
				i = (...e) => {
					this.io.clearTimeoutFn(r), t.apply(this, e);
				};
			(i.withError = !0), (this.acks[e] = i);
		}
		emitWithAck(e, ...t) {
			return new Promise((n, r) => {
				let i = (e, t) => (e ? r(e) : n(t));
				(i.withError = !0), t.push(i), this.emit(e, ...t);
			});
		}
		_addToQueue(e) {
			let t;
			typeof e[e.length - 1] == `function` && (t = e.pop());
			let n = {
				id: this._queueSeq++,
				tryCount: 0,
				pending: !1,
				args: e,
				flags: Object.assign({ fromQueue: !0 }, this.flags),
			};
			e.push(
				(e, ...r) => (
					this._queue[0],
					e === null
						? (this._queue.shift(), t && t(null, ...r))
						: n.tryCount > this._opts.retries &&
							(this._queue.shift(), t && t(e)),
					(n.pending = !1),
					this._drainQueue()
				),
			),
				this._queue.push(n),
				this._drainQueue();
		}
		_drainQueue(e = !1) {
			if (!this.connected || this._queue.length === 0) return;
			let t = this._queue[0];
			(t.pending && !e) ||
				((t.pending = !0),
				t.tryCount++,
				(this.flags = t.flags),
				this.emit.apply(this, t.args));
		}
		packet(e) {
			(e.nsp = this.nsp), this.io._packet(e);
		}
		onopen() {
			typeof this.auth == `function`
				? this.auth((e) => {
						this._sendConnectPacket(e);
					})
				: this._sendConnectPacket(this.auth);
		}
		_sendConnectPacket(e) {
			this.packet({
				type: YU.CONNECT,
				data: this._pid
					? Object.assign({ pid: this._pid, offset: this._lastOffset }, e)
					: e,
			});
		}
		onerror(e) {
			this.connected || this.emitReserved(`connect_error`, e);
		}
		onclose(e, t) {
			(this.connected = !1),
				delete this.id,
				this.emitReserved(`disconnect`, e, t),
				this._clearAcks();
		}
		_clearAcks() {
			Object.keys(this.acks).forEach((e) => {
				if (!this.sendBuffer.some((t) => String(t.id) === e)) {
					let t = this.acks[e];
					delete this.acks[e],
						t.withError && t.call(this, Error(`socket has been disconnected`));
				}
			});
		}
		onpacket(e) {
			if (e.nsp === this.nsp)
				switch (e.type) {
					case YU.CONNECT:
						e.data && e.data.sid
							? this.onconnect(e.data.sid, e.data.pid)
							: this.emitReserved(
									`connect_error`,
									Error(
										`It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)`,
									),
								);
						break;
					case YU.EVENT:
					case YU.BINARY_EVENT:
						this.onevent(e);
						break;
					case YU.ACK:
					case YU.BINARY_ACK:
						this.onack(e);
						break;
					case YU.DISCONNECT:
						this.ondisconnect();
						break;
					case YU.CONNECT_ERROR:
						this.destroy();
						let t = Error(e.data.message);
						(t.data = e.data.data), this.emitReserved(`connect_error`, t);
						break;
				}
		}
		onevent(e) {
			let t = e.data || [];
			e.id != null && t.push(this.ack(e.id)),
				this.connected
					? this.emitEvent(t)
					: this.receiveBuffer.push(Object.freeze(t));
		}
		emitEvent(e) {
			if (this._anyListeners && this._anyListeners.length) {
				let t = this._anyListeners.slice();
				for (let n of t) n.apply(this, e);
			}
			super.emit.apply(this, e),
				this._pid &&
					e.length &&
					typeof e[e.length - 1] == `string` &&
					(this._lastOffset = e[e.length - 1]);
		}
		ack(e) {
			let t = this,
				n = !1;
			return function (...r) {
				n || ((n = !0), t.packet({ type: YU.ACK, id: e, data: r }));
			};
		}
		onack(e) {
			let t = this.acks[e.id];
			typeof t == `function` &&
				(delete this.acks[e.id],
				t.withError && e.data.unshift(null),
				t.apply(this, e.data));
		}
		onconnect(e, t) {
			(this.id = e),
				(this.recovered = t && this._pid === t),
				(this._pid = t),
				(this.connected = !0),
				this.emitBuffered(),
				this._drainQueue(!0),
				this.emitReserved(`connect`);
		}
		emitBuffered() {
			this.receiveBuffer.forEach((e) => this.emitEvent(e)),
				(this.receiveBuffer = []),
				this.sendBuffer.forEach((e) => {
					this.notifyOutgoingListeners(e), this.packet(e);
				}),
				(this.sendBuffer = []);
		}
		ondisconnect() {
			this.destroy(), this.onclose(`io server disconnect`);
		}
		destroy() {
			(this.subs &&= (this.subs.forEach((e) => e()), void 0)),
				this.io._destroy(this);
		}
		disconnect() {
			return (
				this.connected && this.packet({ type: YU.DISCONNECT }),
				this.destroy(),
				this.connected && this.onclose(`io client disconnect`),
				this
			);
		}
		close() {
			return this.disconnect();
		}
		compress(e) {
			return (this.flags.compress = e), this;
		}
		get volatile() {
			return (this.flags.volatile = !0), this;
		}
		timeout(e) {
			return (this.flags.timeout = e), this;
		}
		onAny(e) {
			return (
				(this._anyListeners = this._anyListeners || []),
				this._anyListeners.push(e),
				this
			);
		}
		prependAny(e) {
			return (
				(this._anyListeners = this._anyListeners || []),
				this._anyListeners.unshift(e),
				this
			);
		}
		offAny(e) {
			if (!this._anyListeners) return this;
			if (e) {
				let t = this._anyListeners;
				for (let n = 0; n < t.length; n++)
					if (e === t[n]) return t.splice(n, 1), this;
			} else this._anyListeners = [];
			return this;
		}
		listenersAny() {
			return this._anyListeners || [];
		}
		onAnyOutgoing(e) {
			return (
				(this._anyOutgoingListeners = this._anyOutgoingListeners || []),
				this._anyOutgoingListeners.push(e),
				this
			);
		}
		prependAnyOutgoing(e) {
			return (
				(this._anyOutgoingListeners = this._anyOutgoingListeners || []),
				this._anyOutgoingListeners.unshift(e),
				this
			);
		}
		offAnyOutgoing(e) {
			if (!this._anyOutgoingListeners) return this;
			if (e) {
				let t = this._anyOutgoingListeners;
				for (let n = 0; n < t.length; n++)
					if (e === t[n]) return t.splice(n, 1), this;
			} else this._anyOutgoingListeners = [];
			return this;
		}
		listenersAnyOutgoing() {
			return this._anyOutgoingListeners || [];
		}
		notifyOutgoingListeners(e) {
			if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
				let t = this._anyOutgoingListeners.slice();
				for (let n of t) n.apply(this, e.data);
			}
		}
	};
function eW(e) {
	(e ||= {}),
		(this.ms = e.min || 100),
		(this.max = e.max || 1e4),
		(this.factor = e.factor || 2),
		(this.jitter = e.jitter > 0 && e.jitter <= 1 ? e.jitter : 0),
		(this.attempts = 0);
}
(eW.prototype.duration = function () {
	var e = this.ms * this.factor ** +this.attempts++;
	if (this.jitter) {
		var t = Math.random(),
			n = Math.floor(t * this.jitter * e);
		e = Math.floor(t * 10) & 1 ? e + n : e - n;
	}
	return Math.min(e, this.max) | 0;
}),
	(eW.prototype.reset = function () {
		this.attempts = 0;
	}),
	(eW.prototype.setMin = function (e) {
		this.ms = e;
	}),
	(eW.prototype.setMax = function (e) {
		this.max = e;
	}),
	(eW.prototype.setJitter = function (e) {
		this.jitter = e;
	});
var tW = class extends YB {
		constructor(e, t) {
			super(),
				(this.nsps = {}),
				(this.subs = []),
				e && typeof e == `object` && ((t = e), (e = void 0)),
				(t ||= {}),
				(t.path = t.path || `/socket.io`),
				(this.opts = t),
				kU(this, t),
				this.reconnection(t.reconnection !== !1),
				this.reconnectionAttempts(t.reconnectionAttempts || 1 / 0),
				this.reconnectionDelay(t.reconnectionDelay || 1e3),
				this.reconnectionDelayMax(t.reconnectionDelayMax || 5e3),
				this.randomizationFactor(t.randomizationFactor ?? 0.5),
				(this.backoff = new eW({
					min: this.reconnectionDelay(),
					max: this.reconnectionDelayMax(),
					jitter: this.randomizationFactor(),
				})),
				this.timeout(t.timeout == null ? 2e4 : t.timeout),
				(this._readyState = `closed`),
				(this.uri = e);
			let n = t.parser || Gze;
			(this.encoder = new n.Encoder()),
				(this.decoder = new n.Decoder()),
				(this._autoConnect = t.autoConnect !== !1),
				this._autoConnect && this.open();
		}
		reconnection(e) {
			return arguments.length
				? ((this._reconnection = !!e), e || (this.skipReconnect = !0), this)
				: this._reconnection;
		}
		reconnectionAttempts(e) {
			return e === void 0
				? this._reconnectionAttempts
				: ((this._reconnectionAttempts = e), this);
		}
		reconnectionDelay(e) {
			var t;
			return e === void 0
				? this._reconnectionDelay
				: ((this._reconnectionDelay = e),
					(t = this.backoff) == null || t.setMin(e),
					this);
		}
		randomizationFactor(e) {
			var t;
			return e === void 0
				? this._randomizationFactor
				: ((this._randomizationFactor = e),
					(t = this.backoff) == null || t.setJitter(e),
					this);
		}
		reconnectionDelayMax(e) {
			var t;
			return e === void 0
				? this._reconnectionDelayMax
				: ((this._reconnectionDelayMax = e),
					(t = this.backoff) == null || t.setMax(e),
					this);
		}
		timeout(e) {
			return arguments.length ? ((this._timeout = e), this) : this._timeout;
		}
		maybeReconnectOnOpen() {
			!this._reconnecting &&
				this._reconnection &&
				this.backoff.attempts === 0 &&
				this.reconnect();
		}
		open(e) {
			if (~this._readyState.indexOf(`open`)) return this;
			this.engine = new HU(this.uri, this.opts);
			let t = this.engine,
				n = this;
			(this._readyState = `opening`), (this.skipReconnect = !1);
			let r = QU(t, `open`, function () {
					n.onopen(), e && e();
				}),
				i = (t) => {
					this.cleanup(),
						(this._readyState = `closed`),
						this.emitReserved(`error`, t),
						e ? e(t) : this.maybeReconnectOnOpen();
				},
				a = QU(t, `error`, i);
			if (!1 !== this._timeout) {
				let e = this._timeout,
					n = this.setTimeoutFn(() => {
						r(), i(Error(`timeout`)), t.close();
					}, e);
				this.opts.autoUnref && n.unref(),
					this.subs.push(() => {
						this.clearTimeoutFn(n);
					});
			}
			return this.subs.push(r), this.subs.push(a), this;
		}
		connect(e) {
			return this.open(e);
		}
		onopen() {
			this.cleanup(), (this._readyState = `open`), this.emitReserved(`open`);
			let e = this.engine;
			this.subs.push(
				QU(e, `ping`, this.onping.bind(this)),
				QU(e, `data`, this.ondata.bind(this)),
				QU(e, `error`, this.onerror.bind(this)),
				QU(e, `close`, this.onclose.bind(this)),
				QU(this.decoder, `decoded`, this.ondecoded.bind(this)),
			);
		}
		onping() {
			this.emitReserved(`ping`);
		}
		ondata(e) {
			try {
				this.decoder.add(e);
			} catch (e) {
				this.onclose(`parse error`, e);
			}
		}
		ondecoded(e) {
			EU(() => {
				this.emitReserved(`packet`, e);
			}, this.setTimeoutFn);
		}
		onerror(e) {
			this.emitReserved(`error`, e);
		}
		socket(e, t) {
			let n = this.nsps[e];
			return (
				n
					? this._autoConnect && !n.active && n.connect()
					: ((n = new $U(this, e, t)), (this.nsps[e] = n)),
				n
			);
		}
		_destroy(e) {
			let t = Object.keys(this.nsps);
			for (let e of t) if (this.nsps[e].active) return;
			this._close();
		}
		_packet(e) {
			let t = this.encoder.encode(e);
			for (let n = 0; n < t.length; n++) this.engine.write(t[n], e.options);
		}
		cleanup() {
			this.subs.forEach((e) => e()),
				(this.subs.length = 0),
				this.decoder.destroy();
		}
		_close() {
			(this.skipReconnect = !0),
				(this._reconnecting = !1),
				this.onclose(`forced close`);
		}
		disconnect() {
			return this._close();
		}
		onclose(e, t) {
			var n;
			this.cleanup(),
				(n = this.engine) == null || n.close(),
				this.backoff.reset(),
				(this._readyState = `closed`),
				this.emitReserved(`close`, e, t),
				this._reconnection && !this.skipReconnect && this.reconnect();
		}
		reconnect() {
			if (this._reconnecting || this.skipReconnect) return this;
			let e = this;
			if (this.backoff.attempts >= this._reconnectionAttempts)
				this.backoff.reset(),
					this.emitReserved(`reconnect_failed`),
					(this._reconnecting = !1);
			else {
				let t = this.backoff.duration();
				this._reconnecting = !0;
				let n = this.setTimeoutFn(() => {
					e.skipReconnect ||
						(this.emitReserved(`reconnect_attempt`, e.backoff.attempts),
						!e.skipReconnect &&
							e.open((t) => {
								t
									? ((e._reconnecting = !1),
										e.reconnect(),
										this.emitReserved(`reconnect_error`, t))
									: e.onreconnect();
							}));
				}, t);
				this.opts.autoUnref && n.unref(),
					this.subs.push(() => {
						this.clearTimeoutFn(n);
					});
			}
		}
		onreconnect() {
			let e = this.backoff.attempts;
			(this._reconnecting = !1),
				this.backoff.reset(),
				this.emitReserved(`reconnect`, e);
		}
	},
	nW = {};
function rW(e, t) {
	typeof e == `object` && ((t = e), (e = void 0)), (t ||= {});
	let n = Rze(e, t.path || `/socket.io`),
		r = n.source,
		i = n.id,
		a = n.path,
		o = nW[i] && a in nW[i].nsps,
		s = t.forceNew || t[`force new connection`] || !1 === t.multiplex || o,
		c;
	return (
		s ? (c = new tW(r, t)) : (nW[i] || (nW[i] = new tW(r, t)), (c = nW[i])),
		n.query && !t.query && (t.query = n.queryKey),
		c.socket(n.path, t)
	);
}
Object.assign(rW, { Manager: tW, Socket: $U, io: rW, connect: rW });
var iW = 32,
	aW = 1024 * 1024,
	oW = new (class {
		active = !1;
		sections = new Map();
		counts = new Map();
		requestedSeconds = 0;
		startWall = 0;
		wallMs = 0;
		frames = 0;
		ticks = 0;
		drawCallsSum = 0;
		trianglesSum = 0;
		drawCallsPeak = 0;
		heapStartMB = 0;
		heapEndMB = 0;
		lastFrameWall = 0;
		lastHeapBytes = 0;
		allocBytes = 0;
		gcCount = 0;
		gcReclaimedBytes = 0;
		heapPeakBytes = 0;
		frameGapMax = 0;
		jankCount = 0;
		jankMsSum = 0;
		game = null;
		masterRenderer = null;
		options = null;
		get running() {
			return this.active;
		}
		measure(e, t, n) {
			if (!this.active) return n();
			let r = this.heapBytes(),
				i = performance.now();
			try {
				return n();
			} finally {
				let n = performance.now() - i,
					a = this.heapBytes() - r;
				this.record(e, t, n, a > 0 ? a : 0);
			}
		}
		measureEvent(e, t) {
			if (!this.active) return t();
			let n = performance.now(),
				r = this.heapBytes();
			try {
				return t();
			} finally {
				let t = this.heapBytes() - r;
				this.record(`event`, e, performance.now() - n, t > 0 ? t : 0);
			}
		}
		recordEvent(e, t, n = 0) {
			this.active && this.record(`event`, e, t, n > 0 ? n : 0);
		}
		heapBytes() {
			let e = performance.memory;
			return e ? e.usedJSHeapSize : 0;
		}
		record(e, t, n, r = 0) {
			let i = e + `:` + t,
				a = this.sections.get(i);
			a ||
				((a = { kind: e, name: t, total: 0, calls: 0, max: 0, alloc: 0 }),
				this.sections.set(i, a)),
				(a.total += n),
				a.calls++,
				(a.alloc += r),
				n > a.max && (a.max = n);
		}
		frame() {
			if (!this.active) return;
			this.frames++;
			try {
				let e = this.masterRenderer?.renderer?.info?.render;
				e &&
					((this.drawCallsSum += e.calls),
					(this.trianglesSum += e.triangles),
					e.calls > this.drawCallsPeak && (this.drawCallsPeak = e.calls));
			} catch {}
			let e = performance.now(),
				t = this.heapBytes();
			if (this.lastFrameWall > 0) {
				let n = e - this.lastFrameWall;
				n > this.frameGapMax && (this.frameGapMax = n),
					n > iW && (this.jankCount++, (this.jankMsSum += n));
				let r = t - this.lastHeapBytes;
				r >= 0
					? (this.allocBytes += r)
					: (this.gcCount++, (this.gcReclaimedBytes += -r));
			}
			(this.lastFrameWall = e),
				(this.lastHeapBytes = t),
				t > this.heapPeakBytes && (this.heapPeakBytes = t);
		}
		tick() {
			this.active && this.ticks++;
		}
		count(e, t = 1) {
			this.active && this.counts.set(e, (this.counts.get(e) ?? 0) + t);
		}
		async run(e = 5) {
			if (this.active) return console.warn(`[profiler] already running`), ``;
			([this.game, this.masterRenderer, this.options] = await Promise.all([
				Jr(
					() =>
						Promise.resolve()
							.then(() => Z9)
							.then((e) => e.default),
					void 0,
				),
				Jr(
					() =>
						Promise.resolve()
							.then(() => SWe)
							.then((e) => e.default),
					void 0,
				),
				Jr(
					() =>
						import(`./GuiToast-DnUz_gU_.js`)
							.then((e) => e.m)
							.then((e) => e.default),
					__vite__mapDeps([2, 1, 3, 4, 5]),
				),
			])),
				this.reset(),
				(this.requestedSeconds = e),
				(this.heapStartMB = this.heapMB()),
				(this.lastHeapBytes = this.heapBytes()),
				(this.heapPeakBytes = this.lastHeapBytes),
				(this.lastFrameWall = 0),
				(this.active = !0),
				(this.startWall = performance.now()),
				console.log(
					`%c[profiler] profiling for ${e}s…`,
					`color:#6cf;font-weight:bold`,
				),
				await new Promise((t) => setTimeout(t, e * 1e3)),
				(this.active = !1),
				(this.wallMs = performance.now() - this.startWall),
				(this.heapEndMB = this.heapMB());
			let t = this.buildReport();
			console.log(t);
			try {
				await navigator.clipboard.writeText(t),
					console.log(
						`%c[profiler] report copied to clipboard ✔`,
						`color:#6f6;font-weight:bold`,
					);
			} catch {
				console.log(
					`%c[profiler] (clipboard unavailable — copy the text above)`,
					`color:#fc6`,
				);
			}
			return t;
		}
		reset() {
			this.sections.clear(),
				this.counts.clear(),
				(this.frames = 0),
				(this.ticks = 0),
				(this.drawCallsSum = 0),
				(this.trianglesSum = 0),
				(this.drawCallsPeak = 0),
				(this.wallMs = 0),
				(this.allocBytes = 0),
				(this.gcCount = 0),
				(this.gcReclaimedBytes = 0),
				(this.heapPeakBytes = 0),
				(this.frameGapMax = 0),
				(this.jankCount = 0),
				(this.jankMsSum = 0),
				(this.lastFrameWall = 0),
				(this.lastHeapBytes = 0);
		}
		heapMB() {
			return this.heapBytes() / aW;
		}
		buildReport() {
			let e = this.wallMs / 1e3,
				t = this.frames / e,
				n = this.ticks / e,
				r = [],
				i = `=`.repeat(86);
			if (
				(r.push(i),
				r.push(`MINIBLOX CPU PROFILE`),
				r.push(i),
				r.push(`when         : ${new Date().toISOString()}`),
				r.push(
					`duration     : ${e.toFixed(2)} s wall (requested ${this.requestedSeconds} s)`,
				),
				r.push(
					`frames       : ${this.frames} (${t.toFixed(1)} fps, ${(this.frames ? this.wallMs / this.frames : 0).toFixed(2)} ms/frame avg)`,
				),
				r.push(`ticks        : ${this.ticks} (${n.toFixed(1)} tps)`),
				r.push(``),
				r.push(...this.contextLines()),
				r.push(``),
				r.push(...this.memoryLines()),
				r.push(``),
				r.push(
					`--- PER FRAME (avg over the window; share = % of measured frame time) ---`,
				),
				r.push(this.sectionTable(`frame`, this.frames, `frame`)),
				r.push(``),
				this.hasKind(`render`) &&
					(r.push(`--- render breakdown (subset of master.render) ---`),
					r.push(this.sectionTable(`render`, this.frames, `render`)),
					r.push(``)),
				this.hasKind(`tick`) &&
					(r.push(
						`--- PER TICK (avg over the window; share = % of measured tick time) ---`,
					),
					r.push(this.sectionTable(`tick`, this.ticks, `tick`)),
					r.push(``)),
				this.hasKind(`event`) &&
					(r.push(
						`--- EVENT-DRIVEN (network / worker; totals over the window) ---`,
					),
					r.push(this.eventTable()),
					r.push(``)),
				this.counts.size)
			) {
				let e = this.wallMs / 1e3 || 1;
				r.push(`--- COUNTERS (totals over the window) ---`);
				let t = [...this.counts.entries()]
					.sort((e, t) => t[1] - e[1])
					.map(([t, n]) => [t, String(n), (n / e).toFixed(1)]);
				r.push(this.render([`counter`, `total`, `per s`], t, [`l`, `r`, `r`])),
					r.push(``);
			}
			return (
				r.push(i),
				r.push(`Paste everything between the rules to Claude for analysis.`),
				r.push(i),
				r.join(`
`)
			);
		}
		contextLines() {
			let e = (e, t) => {
					try {
						return e();
					} catch {
						return t;
					}
				},
				t = this.game,
				n = this.masterRenderer,
				r = this.options,
				i = this.frames ? this.drawCallsSum / this.frames : 0,
				a = this.frames ? this.trianglesSum / this.frames : 0,
				o = e(() => {
					let e = 0;
					for (let n of t.world.playersIterator()) e++;
					return e;
				}, -1);
			return [
				`context:`,
				`  renderDistance ${e(() => r.renderDistance.value, `?`)}   loadedChunks ${e(() => t.world.chunkProvider.getLoadedChunkCount(), `?`)}   entities ${e(() => t.world.entities.size, `?`)} (players ${o})   particles ${e(() => t.gameScene.effectRenderer.particleCount, `?`)}`,
				`  drawCalls ${i.toFixed(0)} avg / ${this.drawCallsPeak} peak   triangles ${(a / 1e6).toFixed(2)}M avg   programs ${e(() => n.renderer.info.programs?.length ?? `?`, `?`)}`,
				`  graphics: ` +
					e(
						() =>
							[
								`fastRender ${r.fastRender.value ? `on` : `off`}`,
								`entities ${r.entities.value}`,
								`lighting ${r.lighting.value}`,
								`clouds ${r.clouds.value}`,
								`water ${r.waterShaders.value ? `on` : `off`}`,
								`godRays ${r.godRays.value}`,
								`shadows ${r.shadows.value ? `on` : `off`}`,
								`resolution ${r.resolution.value}%`,
								`particles ${r.particles.value}%`,
							].join(`, `),
						`unavailable`,
					),
			];
		}
		memoryLines() {
			let e = 1024 * 1024,
				t = this.wallMs / 1e3 || 1,
				n = this.allocBytes / e,
				r = this.gcReclaimedBytes / e;
			return [
				`memory / GC:`,
				`  heap ${this.heapStartMB.toFixed(0)} -> ${this.heapEndMB.toFixed(0)} MB (peak ${(this.heapPeakBytes / e).toFixed(0)} MB)`,
				`  allocated ${n.toFixed(0)} MB total, ${(n / t).toFixed(1)} MB/s`,
				`  GC ${this.gcCount} collections (${(this.gcCount / t).toFixed(1)}/s), ${r.toFixed(0)} MB reclaimed (${(r / (this.gcCount || 1)).toFixed(1)} MB avg)`,
				`  jank ${this.jankCount} frames > ${iW}ms (worst ${this.frameGapMax.toFixed(1)}ms), ${this.jankMsSum.toFixed(0)}ms total in those frames`,
			];
		}
		hasKind(e) {
			for (let t of this.sections.values()) if (t.kind === e) return !0;
			return !1;
		}
		sectionTable(e, t, n) {
			let r = [...this.sections.values()]
					.filter((t) => t.kind === e)
					.sort((e, t) => t.total - e.total),
				i = r.reduce((e, t) => e + t.total, 0) || 1,
				a = r.reduce((e, t) => e + t.alloc, 0),
				o = t || 1,
				s = this.wallMs / 1e3 || 1,
				c = r.map((e) => [
					e.name,
					(e.total / o).toFixed(3),
					((e.total / i) * 100).toFixed(1) + `%`,
					e.max.toFixed(2),
					e.total.toFixed(1),
					String(e.calls),
					(e.alloc / aW).toFixed(1),
					(e.alloc / aW / s).toFixed(1),
				]);
			return (
				c.push([
					`TOTAL`,
					(i / o).toFixed(3),
					`100.0%`,
					``,
					i.toFixed(1),
					``,
					(a / aW).toFixed(1),
					(a / aW / s).toFixed(1),
				]),
				this.render(
					[
						`phase`,
						`ms/${n}`,
						`share`,
						`max ms`,
						`total ms`,
						`calls`,
						`alloc MB`,
						`MB/s`,
					],
					c,
					[`l`, `r`, `r`, `r`, `r`, `r`, `r`, `r`],
				)
			);
		}
		eventTable() {
			let e = [...this.sections.values()]
					.filter((e) => e.kind === `event`)
					.sort((e, t) => t.total - e.total),
				t = this.wallMs / 1e3 || 1,
				n = e.map((e) => [
					e.name,
					e.total.toFixed(1),
					String(e.calls),
					(e.calls / t).toFixed(1),
					(e.total / (e.calls || 1)).toFixed(2),
					e.max.toFixed(2),
					(e.alloc / aW).toFixed(1),
					(e.alloc / aW / (e.calls || 1)).toFixed(2),
				]);
			return this.render(
				[
					`op`,
					`total ms`,
					`calls`,
					`calls/s`,
					`avg ms`,
					`max ms`,
					`alloc MB`,
					`MB/call`,
				],
				n,
				[`l`, `r`, `r`, `r`, `r`, `r`, `r`, `r`],
			);
		}
		render(e, t, n) {
			let r = e.map((e, n) =>
					Math.max(e.length, ...t.map((e) => (e[n] ?? ``).length)),
				),
				i = (e) =>
					e
						.map((e, t) =>
							n[t] === `r` ? (e ?? ``).padStart(r[t]) : (e ?? ``).padEnd(r[t]),
						)
						.join(`  `),
				a = r.map((e) => `-`.repeat(e)).join(`  `);
			return [i(e), a, ...t.map(i)].join(`
`);
		}
	})(),
	eBe = 16384,
	tBe = [0, 0, 255, 255],
	nBe = r({
		BrotliDecStream: () => uBe,
		BrotliDecStreamErrCode: () => cBe,
		BrotliStreamResult: () => CW,
		BrotliStreamResultCode: () => lBe,
		DecompressStream: () => dBe,
		brotli_dec: () => iBe,
		decompress: () => aBe,
		default: () => EW,
		initSync: () => pBe,
	}),
	sW,
	cW =
		typeof TextDecoder < `u`
			? new TextDecoder(`utf-8`, { ignoreBOM: !0, fatal: !0 })
			: {
					decode: () => {
						throw Error(`TextDecoder not available`);
					},
				};
typeof TextDecoder < `u` && cW.decode();
var lW = null;
function uW() {
	return (
		(lW === null || lW.byteLength === 0) &&
			(lW = new Uint8Array(sW.memory.buffer)),
		lW
	);
}
function dW(e, t) {
	return (e >>>= 0), cW.decode(uW().subarray(e, e + t));
}
var fW = Array(128).fill(void 0);
fW.push(void 0, null, !0, !1);
var pW = fW.length;
function mW(e) {
	pW === fW.length && fW.push(fW.length + 1);
	let t = pW;
	return (pW = fW[t]), (fW[t] = e), t;
}
function hW(e) {
	return fW[e];
}
function rBe(e) {
	e < 132 || ((fW[e] = pW), (pW = e));
}
function gW(e) {
	let t = hW(e);
	return rBe(e), t;
}
var _W = 0;
function vW(e, t) {
	let n = t(e.length * 1, 1) >>> 0;
	return uW().set(e, n / 1), (_W = e.length), n;
}
var yW = null;
function bW() {
	return (
		(yW === null || yW.byteLength === 0) &&
			(yW = new Int32Array(sW.memory.buffer)),
		yW
	);
}
function xW(e, t) {
	return (e >>>= 0), uW().subarray(e / 1, e / 1 + t);
}
function iBe(e) {
	try {
		let a = sW.__wbindgen_add_to_stack_pointer(-16),
			o = vW(e, sW.__wbindgen_malloc),
			s = _W;
		sW.brotli_dec(a, o, s);
		var t = bW()[a / 4 + 0],
			n = bW()[a / 4 + 1],
			r = bW()[a / 4 + 2];
		if (bW()[a / 4 + 3]) throw gW(r);
		var i = xW(t, n).slice();
		return sW.__wbindgen_free(t, n * 1, 1), i;
	} finally {
		sW.__wbindgen_add_to_stack_pointer(16);
	}
}
function aBe(e) {
	try {
		let a = sW.__wbindgen_add_to_stack_pointer(-16),
			o = vW(e, sW.__wbindgen_malloc),
			s = _W;
		sW.brotli_dec(a, o, s);
		var t = bW()[a / 4 + 0],
			n = bW()[a / 4 + 1],
			r = bW()[a / 4 + 2];
		if (bW()[a / 4 + 3]) throw gW(r);
		var i = xW(t, n).slice();
		return sW.__wbindgen_free(t, n * 1, 1), i;
	} finally {
		sW.__wbindgen_add_to_stack_pointer(16);
	}
}
var SW =
		typeof TextEncoder < `u`
			? new TextEncoder(`utf-8`)
			: {
					encode: () => {
						throw Error(`TextEncoder not available`);
					},
				},
	oBe =
		typeof SW.encodeInto == `function`
			? function (e, t) {
					return SW.encodeInto(e, t);
				}
			: function (e, t) {
					let n = SW.encode(e);
					return t.set(n), { read: e.length, written: n.length };
				};
function sBe(e, t, n) {
	if (n === void 0) {
		let n = SW.encode(e),
			r = t(n.length, 1) >>> 0;
		return (
			uW()
				.subarray(r, r + n.length)
				.set(n),
			(_W = n.length),
			r
		);
	}
	let r = e.length,
		i = t(r, 1) >>> 0,
		a = uW(),
		o = 0;
	for (; o < r; o++) {
		let t = e.charCodeAt(o);
		if (t > 127) break;
		a[i + o] = t;
	}
	if (o !== r) {
		o !== 0 && (e = e.slice(o)), (i = n(i, r, (r = o + e.length * 3), 1) >>> 0);
		let t = uW().subarray(i + o, i + r),
			a = oBe(e, t);
		o += a.written;
	}
	return (_W = o), i;
}
var cBe = Object.freeze({
		BROTLI_DECODER_ERROR_FORMAT_EXUBERANT_NIBBLE: 1,
		1: `BROTLI_DECODER_ERROR_FORMAT_EXUBERANT_NIBBLE`,
		BROTLI_DECODER_ERROR_FORMAT_RESERVED: 2,
		2: `BROTLI_DECODER_ERROR_FORMAT_RESERVED`,
		BROTLI_DECODER_ERROR_FORMAT_EXUBERANT_META_NIBBLE: 3,
		3: `BROTLI_DECODER_ERROR_FORMAT_EXUBERANT_META_NIBBLE`,
		BROTLI_DECODER_ERROR_FORMAT_SIMPLE_HUFFMAN_ALPHABET: 4,
		4: `BROTLI_DECODER_ERROR_FORMAT_SIMPLE_HUFFMAN_ALPHABET`,
		BROTLI_DECODER_ERROR_FORMAT_SIMPLE_HUFFMAN_SAME: 5,
		5: `BROTLI_DECODER_ERROR_FORMAT_SIMPLE_HUFFMAN_SAME`,
		BROTLI_DECODER_ERROR_FORMAT_CL_SPACE: 6,
		6: `BROTLI_DECODER_ERROR_FORMAT_CL_SPACE`,
		BROTLI_DECODER_ERROR_FORMAT_HUFFMAN_SPACE: 7,
		7: `BROTLI_DECODER_ERROR_FORMAT_HUFFMAN_SPACE`,
		BROTLI_DECODER_ERROR_FORMAT_CONTEXT_MAP_REPEAT: 8,
		8: `BROTLI_DECODER_ERROR_FORMAT_CONTEXT_MAP_REPEAT`,
		BROTLI_DECODER_ERROR_FORMAT_BLOCK_LENGTH_1: 9,
		9: `BROTLI_DECODER_ERROR_FORMAT_BLOCK_LENGTH_1`,
		BROTLI_DECODER_ERROR_FORMAT_BLOCK_LENGTH_2: 10,
		10: `BROTLI_DECODER_ERROR_FORMAT_BLOCK_LENGTH_2`,
		BROTLI_DECODER_ERROR_FORMAT_TRANSFORM: 11,
		11: `BROTLI_DECODER_ERROR_FORMAT_TRANSFORM`,
		BROTLI_DECODER_ERROR_FORMAT_DICTIONARY: 12,
		12: `BROTLI_DECODER_ERROR_FORMAT_DICTIONARY`,
		BROTLI_DECODER_ERROR_FORMAT_WINDOW_BITS: 13,
		13: `BROTLI_DECODER_ERROR_FORMAT_WINDOW_BITS`,
		BROTLI_DECODER_ERROR_FORMAT_PADDING_1: 14,
		14: `BROTLI_DECODER_ERROR_FORMAT_PADDING_1`,
		BROTLI_DECODER_ERROR_FORMAT_PADDING_2: 15,
		15: `BROTLI_DECODER_ERROR_FORMAT_PADDING_2`,
		BROTLI_DECODER_ERROR_FORMAT_DISTANCE: 16,
		16: `BROTLI_DECODER_ERROR_FORMAT_DISTANCE`,
		BROTLI_DECODER_ERROR_DICTIONARY_NOT_SET: 19,
		19: `BROTLI_DECODER_ERROR_DICTIONARY_NOT_SET`,
		BROTLI_DECODER_ERROR_INVALID_ARGUMENTS: 20,
		20: `BROTLI_DECODER_ERROR_INVALID_ARGUMENTS`,
		BROTLI_DECODER_ERROR_ALLOC_CONTEXT_MODES: 21,
		21: `BROTLI_DECODER_ERROR_ALLOC_CONTEXT_MODES`,
		BROTLI_DECODER_ERROR_ALLOC_TREE_GROUPS: 22,
		22: `BROTLI_DECODER_ERROR_ALLOC_TREE_GROUPS`,
		BROTLI_DECODER_ERROR_ALLOC_CONTEXT_MAP: 25,
		25: `BROTLI_DECODER_ERROR_ALLOC_CONTEXT_MAP`,
		BROTLI_DECODER_ERROR_ALLOC_RING_BUFFER_1: 26,
		26: `BROTLI_DECODER_ERROR_ALLOC_RING_BUFFER_1`,
		BROTLI_DECODER_ERROR_ALLOC_RING_BUFFER_2: 27,
		27: `BROTLI_DECODER_ERROR_ALLOC_RING_BUFFER_2`,
		BROTLI_DECODER_ERROR_ALLOC_BLOCK_TYPE_TREES: 30,
		30: `BROTLI_DECODER_ERROR_ALLOC_BLOCK_TYPE_TREES`,
		BROTLI_DECODER_ERROR_UNREACHABLE: 31,
		31: `BROTLI_DECODER_ERROR_UNREACHABLE`,
	}),
	lBe = Object.freeze({
		ResultSuccess: 1,
		1: `ResultSuccess`,
		NeedsMoreInput: 2,
		2: `NeedsMoreInput`,
		NeedsMoreOutput: 3,
		3: `NeedsMoreOutput`,
	}),
	uBe = class {
		__destroy_into_raw() {
			let e = this.__wbg_ptr;
			return (this.__wbg_ptr = 0), e;
		}
		free() {
			let e = this.__destroy_into_raw();
			sW.__wbg_brotlidecstream_free(e);
		}
		constructor() {
			let e = sW.brotlidecstream_new();
			return (this.__wbg_ptr = e >>> 0), this;
		}
		dec(e, t) {
			try {
				let i = sW.__wbindgen_add_to_stack_pointer(-16),
					a = vW(e, sW.__wbindgen_malloc),
					o = _W;
				sW.brotlidecstream_dec(i, this.__wbg_ptr, a, o, t);
				var n = bW()[i / 4 + 0],
					r = bW()[i / 4 + 1];
				if (bW()[i / 4 + 2]) throw gW(r);
				return CW.__wrap(n);
			} finally {
				sW.__wbindgen_add_to_stack_pointer(16);
			}
		}
		decompress(e, t) {
			try {
				let i = sW.__wbindgen_add_to_stack_pointer(-16),
					a = vW(e, sW.__wbindgen_malloc),
					o = _W;
				sW.brotlidecstream_dec(i, this.__wbg_ptr, a, o, t);
				var n = bW()[i / 4 + 0],
					r = bW()[i / 4 + 1];
				if (bW()[i / 4 + 2]) throw gW(r);
				return CW.__wrap(n);
			} finally {
				sW.__wbindgen_add_to_stack_pointer(16);
			}
		}
		total_out() {
			return sW.brotlidecstream_total_out(this.__wbg_ptr) >>> 0;
		}
	},
	CW = class e {
		static __wrap(t) {
			t >>>= 0;
			let n = Object.create(e.prototype);
			return (n.__wbg_ptr = t), n;
		}
		__destroy_into_raw() {
			let e = this.__wbg_ptr;
			return (this.__wbg_ptr = 0), e;
		}
		free() {
			let e = this.__destroy_into_raw();
			sW.__wbg_brotlistreamresult_free(e);
		}
		get code() {
			return sW.__wbg_get_brotlistreamresult_code(this.__wbg_ptr);
		}
		set code(e) {
			sW.__wbg_set_brotlistreamresult_code(this.__wbg_ptr, e);
		}
		get buf() {
			try {
				let r = sW.__wbindgen_add_to_stack_pointer(-16);
				sW.__wbg_get_brotlistreamresult_buf(r, this.__wbg_ptr);
				var e = bW()[r / 4 + 0],
					t = bW()[r / 4 + 1],
					n = xW(e, t).slice();
				return sW.__wbindgen_free(e, t * 1, 1), n;
			} finally {
				sW.__wbindgen_add_to_stack_pointer(16);
			}
		}
		set buf(e) {
			let t = vW(e, sW.__wbindgen_malloc),
				n = _W;
			sW.__wbg_set_brotlistreamresult_buf(this.__wbg_ptr, t, n);
		}
		get input_offset() {
			return sW.__wbg_get_brotlistreamresult_input_offset(this.__wbg_ptr) >>> 0;
		}
		set input_offset(e) {
			sW.__wbg_set_brotlistreamresult_input_offset(this.__wbg_ptr, e);
		}
	},
	dBe = class {
		__destroy_into_raw() {
			let e = this.__wbg_ptr;
			return (this.__wbg_ptr = 0), e;
		}
		free() {
			let e = this.__destroy_into_raw();
			sW.__wbg_decompressstream_free(e);
		}
		constructor() {
			let e = sW.decompressstream_new();
			return (this.__wbg_ptr = e >>> 0), this;
		}
		decompress(e, t) {
			try {
				let i = sW.__wbindgen_add_to_stack_pointer(-16),
					a = vW(e, sW.__wbindgen_malloc),
					o = _W;
				sW.brotlidecstream_dec(i, this.__wbg_ptr, a, o, t);
				var n = bW()[i / 4 + 0],
					r = bW()[i / 4 + 1];
				if (bW()[i / 4 + 2]) throw gW(r);
				return CW.__wrap(n);
			} finally {
				sW.__wbindgen_add_to_stack_pointer(16);
			}
		}
		total_out() {
			return sW.brotlidecstream_total_out(this.__wbg_ptr) >>> 0;
		}
	};
async function fBe(e, t) {
	if (typeof Response == `function` && e instanceof Response) {
		if (typeof WebAssembly.instantiateStreaming == `function`)
			try {
				return await WebAssembly.instantiateStreaming(e, t);
			} catch (t) {
				if (e.headers.get(`Content-Type`) != `application/wasm`)
					console.warn(
						"`WebAssembly.instantiateStreaming` failed because your server does not serve wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",
						t,
					);
				else throw t;
			}
		let n = await e.arrayBuffer();
		return await WebAssembly.instantiate(n, t);
	} else {
		let n = await WebAssembly.instantiate(e, t);
		return n instanceof WebAssembly.Instance ? { instance: n, module: e } : n;
	}
}
function wW() {
	let e = {};
	return (
		(e.wbg = {}),
		(e.wbg.__wbindgen_error_new = function (e, t) {
			return mW(Error(dW(e, t)));
		}),
		(e.wbg.__wbindgen_object_drop_ref = function (e) {
			gW(e);
		}),
		(e.wbg.__wbg_new_abda76e883ba8a5f = function () {
			return mW(Error());
		}),
		(e.wbg.__wbg_stack_658279fe44541cf6 = function (e, t) {
			let n = hW(t).stack,
				r = sBe(n, sW.__wbindgen_malloc, sW.__wbindgen_realloc),
				i = _W;
			(bW()[e / 4 + 1] = i), (bW()[e / 4 + 0] = r);
		}),
		(e.wbg.__wbg_error_f851667af71bcfc6 = function (e, t) {
			let n, r;
			try {
				(n = e), (r = t), console.error(dW(e, t));
			} finally {
				sW.__wbindgen_free(n, r, 1);
			}
		}),
		(e.wbg.__wbindgen_throw = function (e, t) {
			throw Error(dW(e, t));
		}),
		e
	);
}
function TW(e, t) {
	return (
		(sW = e.exports),
		(EW.__wbindgen_wasm_module = t),
		(yW = null),
		(lW = null),
		sW
	);
}
function pBe(e) {
	if (sW !== void 0) return sW;
	let t = wW();
	return (
		e instanceof WebAssembly.Module || (e = new WebAssembly.Module(e)),
		TW(new WebAssembly.Instance(e, t), e)
	);
}
async function EW(e) {
	if (sW !== void 0) return sW;
	e === void 0 &&
		(e = new URL(`/assets/index_bg-CTaA02px.wasm`, `` + import.meta.url));
	let t = wW();
	(typeof e == `string` ||
		(typeof Request == `function` && e instanceof Request) ||
		(typeof URL == `function` && e instanceof URL)) &&
		(e = fetch(e));
	let { instance: n, module: r } = await fBe(await e, t);
	return TW(n, r);
}
var DW = EW().then(() => nBe),
	mBe = 4,
	OW = 0,
	kW = 1,
	hBe = 2;
function AW(e) {
	let t = e.length;
	for (; --t >= 0; ) e[t] = 0;
}
var gBe = 0,
	jW = 1,
	_Be = 2,
	MW = 29,
	NW = 256,
	PW = 286,
	FW = 30,
	IW = 19,
	LW = 573,
	RW = 15,
	zW = 16,
	vBe = 7,
	BW = 256,
	VW = 16,
	HW = 17,
	UW = 18,
	WW = new Uint8Array([
		0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
		5, 5, 5, 0,
	]),
	GW = new Uint8Array([
		0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
		11, 11, 12, 12, 13, 13,
	]),
	yBe = new Uint8Array([
		0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7,
	]),
	KW = new Uint8Array([
		16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
	]),
	bBe = 512,
	qW = Array(288 * 2);
AW(qW);
var JW = Array(FW * 2);
AW(JW);
var YW = Array(bBe);
AW(YW);
var XW = Array(256);
AW(XW);
var ZW = Array(MW);
AW(ZW);
var QW = Array(FW);
AW(QW);
function $W(e, t, n, r, i) {
	(this.static_tree = e),
		(this.extra_bits = t),
		(this.extra_base = n),
		(this.elems = r),
		(this.max_length = i),
		(this.has_stree = e && e.length);
}
var eG, tG, nG;
function rG(e, t) {
	(this.dyn_tree = e), (this.max_code = 0), (this.stat_desc = t);
}
var iG = (e) => (e < 256 ? YW[e] : YW[256 + (e >>> 7)]),
	aG = (e, t) => {
		(e.pending_buf[e.pending++] = t & 255),
			(e.pending_buf[e.pending++] = (t >>> 8) & 255);
	},
	oG = (e, t, n) => {
		e.bi_valid > zW - n
			? ((e.bi_buf |= (t << e.bi_valid) & 65535),
				aG(e, e.bi_buf),
				(e.bi_buf = t >> (zW - e.bi_valid)),
				(e.bi_valid += n - zW))
			: ((e.bi_buf |= (t << e.bi_valid) & 65535), (e.bi_valid += n));
	},
	sG = (e, t, n) => {
		oG(e, n[t * 2], n[t * 2 + 1]);
	},
	cG = (e, t) => {
		let n = 0;
		do (n |= e & 1), (e >>>= 1), (n <<= 1);
		while (--t > 0);
		return n >>> 1;
	},
	xBe = (e) => {
		e.bi_valid === 16
			? (aG(e, e.bi_buf), (e.bi_buf = 0), (e.bi_valid = 0))
			: e.bi_valid >= 8 &&
				((e.pending_buf[e.pending++] = e.bi_buf & 255),
				(e.bi_buf >>= 8),
				(e.bi_valid -= 8));
	},
	SBe = (e, t) => {
		let n = t.dyn_tree,
			r = t.max_code,
			i = t.stat_desc.static_tree,
			a = t.stat_desc.has_stree,
			o = t.stat_desc.extra_bits,
			s = t.stat_desc.extra_base,
			c = t.stat_desc.max_length,
			l,
			u,
			d,
			f,
			p,
			m,
			h = 0;
		for (f = 0; f <= RW; f++) e.bl_count[f] = 0;
		for (n[e.heap[e.heap_max] * 2 + 1] = 0, l = e.heap_max + 1; l < LW; l++)
			(u = e.heap[l]),
				(f = n[n[u * 2 + 1] * 2 + 1] + 1),
				f > c && ((f = c), h++),
				(n[u * 2 + 1] = f),
				!(u > r) &&
					(e.bl_count[f]++,
					(p = 0),
					u >= s && (p = o[u - s]),
					(m = n[u * 2]),
					(e.opt_len += m * (f + p)),
					a && (e.static_len += m * (i[u * 2 + 1] + p)));
		if (h !== 0) {
			do {
				for (f = c - 1; e.bl_count[f] === 0; ) f--;
				e.bl_count[f]--, (e.bl_count[f + 1] += 2), e.bl_count[c]--, (h -= 2);
			} while (h > 0);
			for (f = c; f !== 0; f--)
				for (u = e.bl_count[f]; u !== 0; )
					(d = e.heap[--l]),
						!(d > r) &&
							(n[d * 2 + 1] !== f &&
								((e.opt_len += (f - n[d * 2 + 1]) * n[d * 2]),
								(n[d * 2 + 1] = f)),
							u--);
		}
	},
	lG = (e, t, n) => {
		let r = Array(16),
			i = 0,
			a,
			o;
		for (a = 1; a <= RW; a++) (i = (i + n[a - 1]) << 1), (r[a] = i);
		for (o = 0; o <= t; o++) {
			let t = e[o * 2 + 1];
			t !== 0 && (e[o * 2] = cG(r[t]++, t));
		}
	},
	CBe = () => {
		let e,
			t,
			n,
			r,
			i,
			a = Array(16);
		for (n = 0, r = 0; r < MW - 1; r++)
			for (ZW[r] = n, e = 0; e < 1 << WW[r]; e++) XW[n++] = r;
		for (XW[n - 1] = r, i = 0, r = 0; r < 16; r++)
			for (QW[r] = i, e = 0; e < 1 << GW[r]; e++) YW[i++] = r;
		for (i >>= 7; r < FW; r++)
			for (QW[r] = i << 7, e = 0; e < 1 << (GW[r] - 7); e++) YW[256 + i++] = r;
		for (t = 0; t <= RW; t++) a[t] = 0;
		for (e = 0; e <= 143; ) (qW[e * 2 + 1] = 8), e++, a[8]++;
		for (; e <= 255; ) (qW[e * 2 + 1] = 9), e++, a[9]++;
		for (; e <= 279; ) (qW[e * 2 + 1] = 7), e++, a[7]++;
		for (; e <= 287; ) (qW[e * 2 + 1] = 8), e++, a[8]++;
		for (lG(qW, 287, a), e = 0; e < FW; e++)
			(JW[e * 2 + 1] = 5), (JW[e * 2] = cG(e, 5));
		(eG = new $W(qW, WW, 257, PW, RW)),
			(tG = new $W(JW, GW, 0, FW, RW)),
			(nG = new $W([], yBe, 0, IW, vBe));
	},
	uG = (e) => {
		let t;
		for (t = 0; t < PW; t++) e.dyn_ltree[t * 2] = 0;
		for (t = 0; t < FW; t++) e.dyn_dtree[t * 2] = 0;
		for (t = 0; t < IW; t++) e.bl_tree[t * 2] = 0;
		(e.dyn_ltree[BW * 2] = 1),
			(e.opt_len = e.static_len = 0),
			(e.sym_next = e.matches = 0);
	},
	dG = (e) => {
		e.bi_valid > 8
			? aG(e, e.bi_buf)
			: e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf),
			(e.bi_buf = 0),
			(e.bi_valid = 0);
	},
	fG = (e, t, n, r) => {
		let i = t * 2,
			a = n * 2;
		return e[i] < e[a] || (e[i] === e[a] && r[t] <= r[n]);
	},
	pG = (e, t, n) => {
		let r = e.heap[n],
			i = n << 1;
		for (
			;
			i <= e.heap_len &&
			(i < e.heap_len && fG(t, e.heap[i + 1], e.heap[i], e.depth) && i++,
			!fG(t, r, e.heap[i], e.depth));
		)
			(e.heap[n] = e.heap[i]), (n = i), (i <<= 1);
		e.heap[n] = r;
	},
	mG = (e, t, n) => {
		let r,
			i,
			a = 0,
			o,
			s;
		if (e.sym_next !== 0)
			do
				(r = e.pending_buf[e.sym_buf + a++] & 255),
					(r += (e.pending_buf[e.sym_buf + a++] & 255) << 8),
					(i = e.pending_buf[e.sym_buf + a++]),
					r === 0
						? sG(e, i, t)
						: ((o = XW[i]),
							sG(e, o + NW + 1, t),
							(s = WW[o]),
							s !== 0 && ((i -= ZW[o]), oG(e, i, s)),
							r--,
							(o = iG(r)),
							sG(e, o, n),
							(s = GW[o]),
							s !== 0 && ((r -= QW[o]), oG(e, r, s)));
			while (a < e.sym_next);
		sG(e, BW, t);
	},
	hG = (e, t) => {
		let n = t.dyn_tree,
			r = t.stat_desc.static_tree,
			i = t.stat_desc.has_stree,
			a = t.stat_desc.elems,
			o,
			s,
			c = -1,
			l;
		for (e.heap_len = 0, e.heap_max = LW, o = 0; o < a; o++)
			n[o * 2] === 0
				? (n[o * 2 + 1] = 0)
				: ((e.heap[++e.heap_len] = c = o), (e.depth[o] = 0));
		for (; e.heap_len < 2; )
			(l = e.heap[++e.heap_len] = c < 2 ? ++c : 0),
				(n[l * 2] = 1),
				(e.depth[l] = 0),
				e.opt_len--,
				i && (e.static_len -= r[l * 2 + 1]);
		for (t.max_code = c, o = e.heap_len >> 1; o >= 1; o--) pG(e, n, o);
		l = a;
		do
			(o = e.heap[1]),
				(e.heap[1] = e.heap[e.heap_len--]),
				pG(e, n, 1),
				(s = e.heap[1]),
				(e.heap[--e.heap_max] = o),
				(e.heap[--e.heap_max] = s),
				(n[l * 2] = n[o * 2] + n[s * 2]),
				(e.depth[l] = (e.depth[o] >= e.depth[s] ? e.depth[o] : e.depth[s]) + 1),
				(n[o * 2 + 1] = n[s * 2 + 1] = l),
				(e.heap[1] = l++),
				pG(e, n, 1);
		while (e.heap_len >= 2);
		(e.heap[--e.heap_max] = e.heap[1]), SBe(e, t), lG(n, c, e.bl_count);
	},
	gG = (e, t, n) => {
		let r,
			i = -1,
			a,
			o = t[1],
			s = 0,
			c = 7,
			l = 4;
		for (
			o === 0 && ((c = 138), (l = 3)), t[(n + 1) * 2 + 1] = 65535, r = 0;
			r <= n;
			r++
		)
			(a = o),
				(o = t[(r + 1) * 2 + 1]),
				!(++s < c && a === o) &&
					(s < l
						? (e.bl_tree[a * 2] += s)
						: a === 0
							? s <= 10
								? e.bl_tree[HW * 2]++
								: e.bl_tree[UW * 2]++
							: (a !== i && e.bl_tree[a * 2]++, e.bl_tree[VW * 2]++),
					(s = 0),
					(i = a),
					o === 0
						? ((c = 138), (l = 3))
						: a === o
							? ((c = 6), (l = 3))
							: ((c = 7), (l = 4)));
	},
	_G = (e, t, n) => {
		let r,
			i = -1,
			a,
			o = t[1],
			s = 0,
			c = 7,
			l = 4;
		for (o === 0 && ((c = 138), (l = 3)), r = 0; r <= n; r++)
			if (((a = o), (o = t[(r + 1) * 2 + 1]), !(++s < c && a === o))) {
				if (s < l)
					do sG(e, a, e.bl_tree);
					while (--s !== 0);
				else
					a === 0
						? s <= 10
							? (sG(e, HW, e.bl_tree), oG(e, s - 3, 3))
							: (sG(e, UW, e.bl_tree), oG(e, s - 11, 7))
						: (a !== i && (sG(e, a, e.bl_tree), s--),
							sG(e, VW, e.bl_tree),
							oG(e, s - 3, 2));
				(s = 0),
					(i = a),
					o === 0
						? ((c = 138), (l = 3))
						: a === o
							? ((c = 6), (l = 3))
							: ((c = 7), (l = 4));
			}
	},
	wBe = (e) => {
		let t;
		for (
			gG(e, e.dyn_ltree, e.l_desc.max_code),
				gG(e, e.dyn_dtree, e.d_desc.max_code),
				hG(e, e.bl_desc),
				t = IW - 1;
			t >= 3 && e.bl_tree[KW[t] * 2 + 1] === 0;
			t--
		);
		return (e.opt_len += 3 * (t + 1) + 5 + 5 + 4), t;
	},
	TBe = (e, t, n, r) => {
		let i;
		for (oG(e, t - 257, 5), oG(e, n - 1, 5), oG(e, r - 4, 4), i = 0; i < r; i++)
			oG(e, e.bl_tree[KW[i] * 2 + 1], 3);
		_G(e, e.dyn_ltree, t - 1), _G(e, e.dyn_dtree, n - 1);
	},
	EBe = (e) => {
		let t = 4093624447,
			n;
		for (n = 0; n <= 31; n++, t >>>= 1)
			if (t & 1 && e.dyn_ltree[n * 2] !== 0) return OW;
		if (e.dyn_ltree[18] !== 0 || e.dyn_ltree[20] !== 0 || e.dyn_ltree[26] !== 0)
			return kW;
		for (n = 32; n < NW; n++) if (e.dyn_ltree[n * 2] !== 0) return kW;
		return OW;
	},
	DBe = !1,
	OBe = (e) => {
		(DBe ||= (CBe(), !0)),
			(e.l_desc = new rG(e.dyn_ltree, eG)),
			(e.d_desc = new rG(e.dyn_dtree, tG)),
			(e.bl_desc = new rG(e.bl_tree, nG)),
			(e.bi_buf = 0),
			(e.bi_valid = 0),
			uG(e);
	},
	vG = (e, t, n, r) => {
		oG(e, (gBe << 1) + +!!r, 3),
			dG(e),
			aG(e, n),
			aG(e, ~n),
			n && e.pending_buf.set(e.window.subarray(t, t + n), e.pending),
			(e.pending += n);
	},
	kBe = {
		_tr_init: OBe,
		_tr_stored_block: vG,
		_tr_flush_block: (e, t, n, r) => {
			let i,
				a,
				o = 0;
			e.level > 0
				? (e.strm.data_type === hBe && (e.strm.data_type = EBe(e)),
					hG(e, e.l_desc),
					hG(e, e.d_desc),
					(o = wBe(e)),
					(i = (e.opt_len + 3 + 7) >>> 3),
					(a = (e.static_len + 3 + 7) >>> 3),
					a <= i && (i = a))
				: (i = a = n + 5),
				n + 4 <= i && t !== -1
					? vG(e, t, n, r)
					: e.strategy === mBe || a === i
						? (oG(e, (jW << 1) + +!!r, 3), mG(e, qW, JW))
						: (oG(e, (_Be << 1) + +!!r, 3),
							TBe(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, o + 1),
							mG(e, e.dyn_ltree, e.dyn_dtree)),
				uG(e),
				r && dG(e);
		},
		_tr_tally: (e, t, n) => (
			(e.pending_buf[e.sym_buf + e.sym_next++] = t),
			(e.pending_buf[e.sym_buf + e.sym_next++] = t >> 8),
			(e.pending_buf[e.sym_buf + e.sym_next++] = n),
			t === 0
				? e.dyn_ltree[n * 2]++
				: (e.matches++,
					t--,
					e.dyn_ltree[(XW[n] + NW + 1) * 2]++,
					e.dyn_dtree[iG(t) * 2]++),
			e.sym_next === e.sym_end
		),
		_tr_align: (e) => {
			oG(e, jW << 1, 3), sG(e, BW, qW), xBe(e);
		},
	},
	yG = (e, t, n, r) => {
		let i = (e & 65535) | 0,
			a = ((e >>> 16) & 65535) | 0,
			o = 0;
		for (; n !== 0; ) {
			(o = n > 2e3 ? 2e3 : n), (n -= o);
			do (i = (i + t[r++]) | 0), (a = (a + i) | 0);
			while (--o);
			(i %= 65521), (a %= 65521);
		}
		return i | (a << 16) | 0;
	},
	ABe = new Uint32Array(
		(() => {
			let e,
				t = [];
			for (var n = 0; n < 256; n++) {
				e = n;
				for (var r = 0; r < 8; r++)
					e = e & 1 ? 3988292384 ^ (e >>> 1) : e >>> 1;
				t[n] = e;
			}
			return t;
		})(),
	),
	bG = (e, t, n, r) => {
		let i = ABe,
			a = r + n;
		e ^= -1;
		for (let n = r; n < a; n++) e = (e >>> 8) ^ i[(e ^ t[n]) & 255];
		return e ^ -1;
	},
	xG = {
		2: `need dictionary`,
		1: `stream end`,
		0: ``,
		"-1": `file error`,
		"-2": `stream error`,
		"-3": `data error`,
		"-4": `insufficient memory`,
		"-5": `buffer error`,
		"-6": `incompatible version`,
	},
	SG = {
		Z_NO_FLUSH: 0,
		Z_PARTIAL_FLUSH: 1,
		Z_SYNC_FLUSH: 2,
		Z_FULL_FLUSH: 3,
		Z_FINISH: 4,
		Z_BLOCK: 5,
		Z_TREES: 6,
		Z_OK: 0,
		Z_STREAM_END: 1,
		Z_NEED_DICT: 2,
		Z_ERRNO: -1,
		Z_STREAM_ERROR: -2,
		Z_DATA_ERROR: -3,
		Z_MEM_ERROR: -4,
		Z_BUF_ERROR: -5,
		Z_NO_COMPRESSION: 0,
		Z_BEST_SPEED: 1,
		Z_BEST_COMPRESSION: 9,
		Z_DEFAULT_COMPRESSION: -1,
		Z_FILTERED: 1,
		Z_HUFFMAN_ONLY: 2,
		Z_RLE: 3,
		Z_FIXED: 4,
		Z_DEFAULT_STRATEGY: 0,
		Z_BINARY: 0,
		Z_TEXT: 1,
		Z_UNKNOWN: 2,
		Z_DEFLATED: 8,
	},
	{
		_tr_init: jBe,
		_tr_stored_block: CG,
		_tr_flush_block: MBe,
		_tr_tally: wG,
		_tr_align: NBe,
	} = kBe,
	{
		Z_NO_FLUSH: TG,
		Z_PARTIAL_FLUSH: PBe,
		Z_FULL_FLUSH: FBe,
		Z_FINISH: EG,
		Z_BLOCK: DG,
		Z_OK: OG,
		Z_STREAM_END: kG,
		Z_STREAM_ERROR: AG,
		Z_DATA_ERROR: IBe,
		Z_BUF_ERROR: jG,
		Z_DEFAULT_COMPRESSION: LBe,
		Z_FILTERED: RBe,
		Z_HUFFMAN_ONLY: MG,
		Z_RLE: zBe,
		Z_FIXED: BBe,
		Z_DEFAULT_STRATEGY: VBe,
		Z_UNKNOWN: HBe,
		Z_DEFLATED: NG,
	} = SG,
	UBe = 9,
	WBe = 15,
	GBe = 8,
	KBe = 573,
	PG = 3,
	FG = 258,
	IG = 262,
	qBe = 32,
	LG = 42,
	RG = 57,
	zG = 69,
	BG = 73,
	VG = 91,
	HG = 103,
	UG = 113,
	WG = 666,
	GG = 1,
	KG = 2,
	qG = 3,
	JG = 4,
	JBe = 3,
	YG = (e, t) => ((e.msg = xG[t]), t),
	XG = (e) => e * 2 - (e > 4 ? 9 : 0),
	ZG = (e) => {
		let t = e.length;
		for (; --t >= 0; ) e[t] = 0;
	},
	YBe = (e) => {
		let t,
			n,
			r,
			i = e.w_size;
		(t = e.hash_size), (r = t);
		do (n = e.head[--r]), (e.head[r] = n >= i ? n - i : 0);
		while (--t);
		(t = i), (r = t);
		do (n = e.prev[--r]), (e.prev[r] = n >= i ? n - i : 0);
		while (--t);
	},
	QG = (e, t, n) => ((t << e.hash_shift) ^ n) & e.hash_mask,
	$G = (e, t) => {
		let n;
		if (e.legacy_hash) n = e.ins_h = QG(e, e.ins_h, e.window[t + PG - 1]);
		else {
			let r = e.window,
				i = r[t] | (r[t + 1] << 8) | (r[t + 2] << 16) | (r[t + 3] << 24);
			n = e.ins_h = ((Math.imul(i, 66521) + 66521) >>> 16) & e.hash_mask;
		}
		let r = (e.prev[t & e.w_mask] = e.head[n]);
		return (e.head[n] = t), r;
	},
	eK = (e) => {
		let t = e.state,
			n = t.pending;
		n > e.avail_out && (n = e.avail_out),
			n !== 0 &&
				(e.output.set(
					t.pending_buf.subarray(t.pending_out, t.pending_out + n),
					e.next_out,
				),
				(e.next_out += n),
				(t.pending_out += n),
				(e.total_out += n),
				(e.avail_out -= n),
				(t.pending -= n),
				t.pending === 0 && (t.pending_out = 0));
	},
	tK = (e, t) => {
		MBe(
			e,
			e.block_start >= 0 ? e.block_start : -1,
			e.strstart - e.block_start,
			t,
		),
			(e.block_start = e.strstart),
			eK(e.strm);
	},
	nK = (e, t) => {
		e.pending_buf[e.pending++] = t;
	},
	rK = (e, t) => {
		(e.pending_buf[e.pending++] = (t >>> 8) & 255),
			(e.pending_buf[e.pending++] = t & 255);
	},
	iK = (e, t, n, r) => {
		let i = e.avail_in;
		return (
			i > r && (i = r),
			i === 0
				? 0
				: ((e.avail_in -= i),
					t.set(e.input.subarray(e.next_in, e.next_in + i), n),
					e.state.wrap === 1
						? (e.adler = yG(e.adler, t, i, n))
						: e.state.wrap === 2 && (e.adler = bG(e.adler, t, i, n)),
					(e.next_in += i),
					(e.total_in += i),
					i)
		);
	},
	aK = (e, t) => {
		let n = e.max_chain_length,
			r = e.strstart,
			i,
			a,
			o = e.prev_length,
			s = e.nice_match,
			c = e.strstart > e.w_size - IG ? e.strstart - (e.w_size - IG) : 0,
			l = e.window,
			u = e.w_mask,
			d = e.prev,
			f = e.strstart + FG,
			p = l[r + o - 1],
			m = l[r + o];
		e.prev_length >= e.good_match && (n >>= 2),
			s > e.lookahead && (s = e.lookahead);
		do {
			if (
				((i = t),
				l[i + o] !== m ||
					l[i + o - 1] !== p ||
					l[i] !== l[r] ||
					l[++i] !== l[r + 1])
			)
				continue;
			(r += 2), i++;
			do;
			while (
				l[++r] === l[++i] &&
				l[++r] === l[++i] &&
				l[++r] === l[++i] &&
				l[++r] === l[++i] &&
				l[++r] === l[++i] &&
				l[++r] === l[++i] &&
				l[++r] === l[++i] &&
				l[++r] === l[++i] &&
				r < f
			);
			if (((a = FG - (f - r)), (r = f - FG), a > o)) {
				if (((e.match_start = t), (o = a), a >= s)) break;
				(p = l[r + o - 1]), (m = l[r + o]);
			}
		} while ((t = d[t & u]) > c && --n !== 0);
		return o <= e.lookahead ? o : e.lookahead;
	},
	oK = (e) => {
		let t = e.w_size,
			n,
			r,
			i;
		do {
			if (
				((r = e.window_size - e.lookahead - e.strstart),
				e.strstart >= t + (t - IG) &&
					(e.window.set(e.window.subarray(t, t + t - r), 0),
					(e.match_start -= t),
					(e.strstart -= t),
					(e.block_start -= t),
					e.insert > e.strstart && (e.insert = e.strstart),
					YBe(e),
					(r += t)),
				e.strm.avail_in === 0)
			)
				break;
			if (
				((n = iK(e.strm, e.window, e.strstart + e.lookahead, r)),
				(e.lookahead += n),
				!e.legacy_hash)
			) {
				if (e.lookahead + e.insert > PG)
					for (
						i = e.strstart - e.insert;
						e.insert &&
						($G(e, i), i++, e.insert--, !(e.lookahead + e.insert <= PG));
					);
			} else if (e.lookahead + e.insert >= PG)
				for (
					i = e.strstart - e.insert,
						e.ins_h = e.window[i],
						e.ins_h = QG(e, e.ins_h, e.window[i + 1]);
					e.insert &&
					($G(e, i), i++, e.insert--, !(e.lookahead + e.insert < PG));
				);
		} while (e.lookahead < IG && e.strm.avail_in !== 0);
	},
	sK = (e, t) => {
		let n =
				e.pending_buf_size - 5 > e.w_size ? e.w_size : e.pending_buf_size - 5,
			r,
			i,
			a,
			o = 0,
			s = e.strm.avail_in;
		do {
			if (
				((r = 65535),
				(a = (e.bi_valid + 42) >> 3),
				e.strm.avail_out < a ||
					((a = e.strm.avail_out - a),
					(i = e.strstart - e.block_start),
					r > i + e.strm.avail_in && (r = i + e.strm.avail_in),
					r > a && (r = a),
					r < n &&
						((r === 0 && t !== EG) || t === TG || r !== i + e.strm.avail_in)))
			)
				break;
			(o = +(t === EG && r === i + e.strm.avail_in)),
				CG(e, 0, 0, o),
				(e.pending_buf[e.pending - 4] = r),
				(e.pending_buf[e.pending - 3] = r >> 8),
				(e.pending_buf[e.pending - 2] = ~r),
				(e.pending_buf[e.pending - 1] = ~r >> 8),
				eK(e.strm),
				i &&
					(i > r && (i = r),
					e.strm.output.set(
						e.window.subarray(e.block_start, e.block_start + i),
						e.strm.next_out,
					),
					(e.strm.next_out += i),
					(e.strm.avail_out -= i),
					(e.strm.total_out += i),
					(e.block_start += i),
					(r -= i)),
				r &&
					(iK(e.strm, e.strm.output, e.strm.next_out, r),
					(e.strm.next_out += r),
					(e.strm.avail_out -= r),
					(e.strm.total_out += r));
		} while (o === 0);
		return (
			(s -= e.strm.avail_in),
			s &&
				(s >= e.w_size
					? ((e.matches = 2),
						e.window.set(
							e.strm.input.subarray(e.strm.next_in - e.w_size, e.strm.next_in),
							0,
						),
						(e.strstart = e.w_size),
						(e.insert = e.strstart))
					: (e.window_size - e.strstart <= s &&
							((e.strstart -= e.w_size),
							e.window.set(
								e.window.subarray(e.w_size, e.w_size + e.strstart),
								0,
							),
							e.matches < 2 && e.matches++,
							e.insert > e.strstart && (e.insert = e.strstart)),
						e.window.set(
							e.strm.input.subarray(e.strm.next_in - s, e.strm.next_in),
							e.strstart,
						),
						(e.strstart += s),
						(e.insert += s > e.w_size - e.insert ? e.w_size - e.insert : s)),
				(e.block_start = e.strstart)),
			e.high_water < e.strstart && (e.high_water = e.strstart),
			o
				? JG
				: t !== TG &&
						t !== EG &&
						e.strm.avail_in === 0 &&
						e.strstart === e.block_start
					? KG
					: ((a = e.window_size - e.strstart),
						e.strm.avail_in > a &&
							e.block_start >= e.w_size &&
							((e.block_start -= e.w_size),
							(e.strstart -= e.w_size),
							e.window.set(
								e.window.subarray(e.w_size, e.w_size + e.strstart),
								0,
							),
							e.matches < 2 && e.matches++,
							(a += e.w_size),
							e.insert > e.strstart && (e.insert = e.strstart)),
						a > e.strm.avail_in && (a = e.strm.avail_in),
						a &&
							(iK(e.strm, e.window, e.strstart, a),
							(e.strstart += a),
							(e.insert += a > e.w_size - e.insert ? e.w_size - e.insert : a)),
						e.high_water < e.strstart && (e.high_water = e.strstart),
						(a = (e.bi_valid + 42) >> 3),
						(a =
							e.pending_buf_size - a > 65535 ? 65535 : e.pending_buf_size - a),
						(n = a > e.w_size ? e.w_size : a),
						(i = e.strstart - e.block_start),
						(i >= n ||
							((i || t === EG) &&
								t !== TG &&
								e.strm.avail_in === 0 &&
								i <= a)) &&
							((r = i > a ? a : i),
							(o = +(t === EG && e.strm.avail_in === 0 && r === i)),
							CG(e, e.block_start, r, o),
							(e.block_start += r),
							eK(e.strm)),
						o ? qG : GG)
		);
	},
	cK = (e, t) => {
		let n, r;
		for (;;) {
			if (e.lookahead < IG) {
				if ((oK(e), e.lookahead < IG && t === TG)) return GG;
				if (e.lookahead === 0) break;
			}
			if (
				((n = 0),
				e.lookahead >= PG && (n = $G(e, e.strstart)),
				n !== 0 &&
					e.strstart - n <= e.w_size - IG &&
					(e.match_length = aK(e, n)),
				e.match_length >= PG)
			)
				if (
					((r = wG(e, e.strstart - e.match_start, e.match_length - PG)),
					(e.lookahead -= e.match_length),
					e.match_length <= e.max_lazy_match && e.lookahead >= PG)
				) {
					e.match_length--;
					do e.strstart++, (n = $G(e, e.strstart));
					while (--e.match_length !== 0);
					e.strstart++;
				} else
					(e.strstart += e.match_length),
						(e.match_length = 0),
						e.legacy_hash &&
							((e.ins_h = e.window[e.strstart]),
							(e.ins_h = QG(e, e.ins_h, e.window[e.strstart + 1])));
			else (r = wG(e, 0, e.window[e.strstart])), e.lookahead--, e.strstart++;
			if (r && (tK(e, !1), e.strm.avail_out === 0)) return GG;
		}
		return (
			(e.insert = e.strstart < PG - 1 ? e.strstart : PG - 1),
			t === EG
				? (tK(e, !0), e.strm.avail_out === 0 ? qG : JG)
				: e.sym_next && (tK(e, !1), e.strm.avail_out === 0)
					? GG
					: KG
		);
	},
	lK = (e, t) => {
		let n, r, i;
		for (;;) {
			if (e.lookahead < IG) {
				if ((oK(e), e.lookahead < IG && t === TG)) return GG;
				if (e.lookahead === 0) break;
			}
			if (
				((n = 0),
				e.lookahead >= PG && (n = $G(e, e.strstart)),
				(e.prev_length = e.match_length),
				(e.prev_match = e.match_start),
				(e.match_length = PG - 1),
				n !== 0 &&
					e.prev_length < e.max_lazy_match &&
					e.strstart - n <= e.w_size - IG &&
					((e.match_length = aK(e, n)),
					e.match_length <= 5 &&
						(e.strategy === RBe ||
							(e.match_length === PG && e.strstart - e.match_start > 4096)) &&
						(e.match_length = PG - 1)),
				e.prev_length >= PG && e.match_length <= e.prev_length)
			) {
				(i = e.strstart + e.lookahead - PG),
					(r = wG(e, e.strstart - 1 - e.prev_match, e.prev_length - PG)),
					(e.lookahead -= e.prev_length - 1),
					(e.prev_length -= 2);
				do ++e.strstart <= i && (n = $G(e, e.strstart));
				while (--e.prev_length !== 0);
				if (
					((e.match_available = 0),
					(e.match_length = PG - 1),
					e.strstart++,
					r && (tK(e, !1), e.strm.avail_out === 0))
				)
					return GG;
			} else if (e.match_available) {
				if (
					((r = wG(e, 0, e.window[e.strstart - 1])),
					r && tK(e, !1),
					e.strstart++,
					e.lookahead--,
					e.strm.avail_out === 0)
				)
					return GG;
			} else (e.match_available = 1), e.strstart++, e.lookahead--;
		}
		return (
			(e.match_available &&= ((r = wG(e, 0, e.window[e.strstart - 1])), 0)),
			(e.insert = e.strstart < PG - 1 ? e.strstart : PG - 1),
			t === EG
				? (tK(e, !0), e.strm.avail_out === 0 ? qG : JG)
				: e.sym_next && (tK(e, !1), e.strm.avail_out === 0)
					? GG
					: KG
		);
	},
	XBe = (e, t) => {
		let n,
			r,
			i,
			a,
			o = e.window;
		for (;;) {
			if (e.lookahead <= FG) {
				if ((oK(e), e.lookahead <= FG && t === TG)) return GG;
				if (e.lookahead === 0) break;
			}
			if (
				((e.match_length = 0),
				e.lookahead >= PG &&
					e.strstart > 0 &&
					((i = e.strstart - 1),
					(r = o[i]),
					r === o[++i] && r === o[++i] && r === o[++i]))
			) {
				a = e.strstart + FG;
				do;
				while (
					r === o[++i] &&
					r === o[++i] &&
					r === o[++i] &&
					r === o[++i] &&
					r === o[++i] &&
					r === o[++i] &&
					r === o[++i] &&
					r === o[++i] &&
					i < a
				);
				(e.match_length = FG - (a - i)),
					e.match_length > e.lookahead && (e.match_length = e.lookahead);
			}
			if (
				(e.match_length >= PG
					? ((n = wG(e, 1, e.match_length - PG)),
						(e.lookahead -= e.match_length),
						(e.strstart += e.match_length),
						(e.match_length = 0))
					: ((n = wG(e, 0, e.window[e.strstart])), e.lookahead--, e.strstart++),
				n && (tK(e, !1), e.strm.avail_out === 0))
			)
				return GG;
		}
		return (
			(e.insert = 0),
			t === EG
				? (tK(e, !0), e.strm.avail_out === 0 ? qG : JG)
				: e.sym_next && (tK(e, !1), e.strm.avail_out === 0)
					? GG
					: KG
		);
	},
	ZBe = (e, t) => {
		let n;
		for (;;) {
			if (e.lookahead === 0 && (oK(e), e.lookahead === 0)) {
				if (t === TG) return GG;
				break;
			}
			if (
				((e.match_length = 0),
				(n = wG(e, 0, e.window[e.strstart])),
				e.lookahead--,
				e.strstart++,
				n && (tK(e, !1), e.strm.avail_out === 0))
			)
				return GG;
		}
		return (
			(e.insert = 0),
			t === EG
				? (tK(e, !0), e.strm.avail_out === 0 ? qG : JG)
				: e.sym_next && (tK(e, !1), e.strm.avail_out === 0)
					? GG
					: KG
		);
	};
function uK(e, t, n, r, i) {
	(this.good_length = e),
		(this.max_lazy = t),
		(this.nice_length = n),
		(this.max_chain = r),
		(this.func = i);
}
var dK = [
		new uK(0, 0, 0, 0, sK),
		new uK(4, 4, 8, 4, cK),
		new uK(4, 5, 16, 8, cK),
		new uK(4, 6, 32, 32, cK),
		new uK(4, 4, 16, 16, lK),
		new uK(8, 16, 32, 32, lK),
		new uK(8, 16, 128, 128, lK),
		new uK(8, 32, 128, 256, lK),
		new uK(32, 128, 258, 1024, lK),
		new uK(32, 258, 258, 4096, lK),
	],
	QBe = (e) => {
		(e.window_size = 2 * e.w_size),
			ZG(e.head),
			(e.max_lazy_match = dK[e.level].max_lazy),
			(e.good_match = dK[e.level].good_length),
			(e.nice_match = dK[e.level].nice_length),
			(e.max_chain_length = dK[e.level].max_chain),
			(e.strstart = 0),
			(e.block_start = 0),
			(e.lookahead = 0),
			(e.insert = 0),
			(e.match_length = e.prev_length = PG - 1),
			(e.match_available = 0),
			(e.ins_h = 0);
	};
function $Be() {
	(this.strm = null),
		(this.status = 0),
		(this.pending_buf = null),
		(this.pending_buf_size = 0),
		(this.pending_out = 0),
		(this.pending = 0),
		(this.wrap = 0),
		(this.gzhead = null),
		(this.gzindex = 0),
		(this.method = NG),
		(this.last_flush = -1),
		(this.w_size = 0),
		(this.w_bits = 0),
		(this.w_mask = 0),
		(this.window = null),
		(this.window_size = 0),
		(this.prev = null),
		(this.head = null),
		(this.ins_h = 0),
		(this.legacy_hash = 0),
		(this.hash_size = 0),
		(this.hash_bits = 0),
		(this.hash_mask = 0),
		(this.hash_shift = 0),
		(this.block_start = 0),
		(this.match_length = 0),
		(this.prev_match = 0),
		(this.match_available = 0),
		(this.strstart = 0),
		(this.match_start = 0),
		(this.lookahead = 0),
		(this.prev_length = 0),
		(this.max_chain_length = 0),
		(this.max_lazy_match = 0),
		(this.level = 0),
		(this.strategy = 0),
		(this.good_match = 0),
		(this.nice_match = 0),
		(this.dyn_ltree = new Uint16Array(KBe * 2)),
		(this.dyn_dtree = new Uint16Array(122)),
		(this.bl_tree = new Uint16Array(78)),
		ZG(this.dyn_ltree),
		ZG(this.dyn_dtree),
		ZG(this.bl_tree),
		(this.l_desc = null),
		(this.d_desc = null),
		(this.bl_desc = null),
		(this.bl_count = new Uint16Array(16)),
		(this.heap = new Uint16Array(573)),
		ZG(this.heap),
		(this.heap_len = 0),
		(this.heap_max = 0),
		(this.depth = new Uint16Array(573)),
		ZG(this.depth),
		(this.sym_buf = 0),
		(this.lit_bufsize = 0),
		(this.sym_next = 0),
		(this.sym_end = 0),
		(this.opt_len = 0),
		(this.static_len = 0),
		(this.matches = 0),
		(this.insert = 0),
		(this.bi_buf = 0),
		(this.bi_valid = 0);
}
var fK = (e) => {
		if (!e) return 1;
		let t = e.state;
		return +(
			!t ||
			t.strm !== e ||
			(t.status !== LG &&
				t.status !== RG &&
				t.status !== zG &&
				t.status !== BG &&
				t.status !== VG &&
				t.status !== HG &&
				t.status !== UG &&
				t.status !== WG)
		);
	},
	pK = (e) => {
		if (fK(e)) return YG(e, AG);
		(e.total_in = e.total_out = 0), (e.data_type = HBe);
		let t = e.state;
		return (
			(t.pending = 0),
			(t.pending_out = 0),
			t.wrap < 0 && (t.wrap = -t.wrap),
			(t.status = t.wrap === 2 ? RG : t.wrap ? LG : UG),
			(e.adler = t.wrap === 2 ? 0 : 1),
			(t.last_flush = -2),
			jBe(t),
			OG
		);
	},
	mK = (e) => {
		let t = pK(e);
		return t === OG && QBe(e.state), t;
	},
	eVe = (e, t) =>
		fK(e) || e.state.wrap !== 2 ? AG : ((e.state.gzhead = t), OG),
	hK = (e, t, n, r, i, a, o) => {
		if (!e) return AG;
		let s = 1;
		if (
			(t === LBe && (t = 6),
			r < 0 ? ((s = 0), (r = -r)) : r > 15 && ((s = 2), (r -= 16)),
			i < 1 ||
				i > UBe ||
				n !== NG ||
				r < 8 ||
				r > 15 ||
				t < 0 ||
				t > 9 ||
				a < 0 ||
				a > BBe ||
				(r === 8 && s !== 1))
		)
			return YG(e, AG);
		r === 8 && (r = 9);
		let c = new $Be();
		return (
			(e.state = c),
			(c.strm = e),
			(c.status = LG),
			(c.wrap = s),
			(c.gzhead = null),
			(c.w_bits = r),
			(c.w_size = 1 << c.w_bits),
			(c.w_mask = c.w_size - 1),
			(c.legacy_hash = +!!o),
			(c.hash_bits = i + 7),
			!c.legacy_hash && c.hash_bits < 15 && (c.hash_bits = 15),
			(c.hash_size = 1 << c.hash_bits),
			(c.hash_mask = c.hash_size - 1),
			(c.hash_shift = ~~((c.hash_bits + PG - 1) / PG)),
			(c.window = new Uint8Array(c.w_size * 2)),
			(c.head = new Uint16Array(c.hash_size)),
			(c.prev = new Uint16Array(c.w_size)),
			(c.lit_bufsize = 1 << (i + 6)),
			(c.pending_buf_size = c.lit_bufsize * 4),
			(c.pending_buf = new Uint8Array(c.pending_buf_size)),
			(c.sym_buf = c.lit_bufsize),
			(c.sym_end = (c.lit_bufsize - 1) * 3),
			(c.level = t),
			(c.strategy = a),
			(c.method = n),
			mK(e)
		);
	},
	gK = {
		deflateInit: (e, t) => hK(e, t, NG, WBe, GBe, VBe),
		deflateInit2: hK,
		deflateReset: mK,
		deflateResetKeep: pK,
		deflateSetHeader: eVe,
		deflate: (e, t) => {
			if (fK(e) || t > DG || t < 0) return e ? YG(e, AG) : AG;
			let n = e.state;
			if (
				!e.output ||
				(e.avail_in !== 0 && !e.input) ||
				(n.status === WG && t !== EG)
			)
				return YG(e, e.avail_out === 0 ? jG : AG);
			let r = n.last_flush;
			if (((n.last_flush = t), n.pending !== 0)) {
				if ((eK(e), e.avail_out === 0)) return (n.last_flush = -1), OG;
			} else if (e.avail_in === 0 && XG(t) <= XG(r) && t !== EG)
				return YG(e, jG);
			if (n.status === WG && e.avail_in !== 0) return YG(e, jG);
			if (
				(n.status === LG && n.wrap === 0 && (n.status = UG), n.status === LG)
			) {
				let t = (NG + ((n.w_bits - 8) << 4)) << 8,
					r = -1;
				if (
					((r =
						n.strategy >= MG || n.level < 2
							? 0
							: n.level < 6
								? 1
								: n.level === 6
									? 2
									: 3),
					(t |= r << 6),
					n.strstart !== 0 && (t |= qBe),
					(t += 31 - (t % 31)),
					rK(n, t),
					n.strstart !== 0 && (rK(n, e.adler >>> 16), rK(n, e.adler & 65535)),
					(e.adler = 1),
					(n.status = UG),
					eK(e),
					n.pending !== 0)
				)
					return (n.last_flush = -1), OG;
			}
			if (n.status === RG) {
				if (((e.adler = 0), nK(n, 31), nK(n, 139), nK(n, 8), n.gzhead))
					nK(
						n,
						+!!n.gzhead.text +
							(n.gzhead.hcrc ? 2 : 0) +
							(n.gzhead.extra ? 4 : 0) +
							(n.gzhead.name ? 8 : 0) +
							(n.gzhead.comment ? 16 : 0),
					),
						nK(n, n.gzhead.time & 255),
						nK(n, (n.gzhead.time >> 8) & 255),
						nK(n, (n.gzhead.time >> 16) & 255),
						nK(n, (n.gzhead.time >> 24) & 255),
						nK(n, n.level === 9 ? 2 : n.strategy >= MG || n.level < 2 ? 4 : 0),
						nK(n, n.gzhead.os & 255),
						n.gzhead.extra &&
							n.gzhead.extra.length &&
							(nK(n, n.gzhead.extra.length & 255),
							nK(n, (n.gzhead.extra.length >> 8) & 255)),
						n.gzhead.hcrc &&
							(e.adler = bG(e.adler, n.pending_buf, n.pending, 0)),
						(n.gzindex = 0),
						(n.status = zG);
				else if (
					(nK(n, 0),
					nK(n, 0),
					nK(n, 0),
					nK(n, 0),
					nK(n, 0),
					nK(n, n.level === 9 ? 2 : n.strategy >= MG || n.level < 2 ? 4 : 0),
					nK(n, JBe),
					(n.status = UG),
					eK(e),
					n.pending !== 0)
				)
					return (n.last_flush = -1), OG;
			}
			if (n.status === zG) {
				if (n.gzhead.extra) {
					let t = n.pending,
						r = (n.gzhead.extra.length & 65535) - n.gzindex;
					for (; n.pending + r > n.pending_buf_size; ) {
						let i = n.pending_buf_size - n.pending;
						if (
							(n.pending_buf.set(
								n.gzhead.extra.subarray(n.gzindex, n.gzindex + i),
								n.pending,
							),
							(n.pending = n.pending_buf_size),
							n.gzhead.hcrc &&
								n.pending > t &&
								(e.adler = bG(e.adler, n.pending_buf, n.pending - t, t)),
							(n.gzindex += i),
							eK(e),
							n.pending !== 0)
						)
							return (n.last_flush = -1), OG;
						(t = 0), (r -= i);
					}
					let i = new Uint8Array(n.gzhead.extra);
					n.pending_buf.set(i.subarray(n.gzindex, n.gzindex + r), n.pending),
						(n.pending += r),
						n.gzhead.hcrc &&
							n.pending > t &&
							(e.adler = bG(e.adler, n.pending_buf, n.pending - t, t)),
						(n.gzindex = 0);
				}
				n.status = BG;
			}
			if (n.status === BG) {
				if (n.gzhead.name) {
					let t = n.pending,
						r;
					do {
						if (n.pending === n.pending_buf_size) {
							if (
								(n.gzhead.hcrc &&
									n.pending > t &&
									(e.adler = bG(e.adler, n.pending_buf, n.pending - t, t)),
								eK(e),
								n.pending !== 0)
							)
								return (n.last_flush = -1), OG;
							t = 0;
						}
						(r =
							n.gzindex < n.gzhead.name.length
								? n.gzhead.name.charCodeAt(n.gzindex++) & 255
								: 0),
							nK(n, r);
					} while (r !== 0);
					n.gzhead.hcrc &&
						n.pending > t &&
						(e.adler = bG(e.adler, n.pending_buf, n.pending - t, t)),
						(n.gzindex = 0);
				}
				n.status = VG;
			}
			if (n.status === VG) {
				if (n.gzhead.comment) {
					let t = n.pending,
						r;
					do {
						if (n.pending === n.pending_buf_size) {
							if (
								(n.gzhead.hcrc &&
									n.pending > t &&
									(e.adler = bG(e.adler, n.pending_buf, n.pending - t, t)),
								eK(e),
								n.pending !== 0)
							)
								return (n.last_flush = -1), OG;
							t = 0;
						}
						(r =
							n.gzindex < n.gzhead.comment.length
								? n.gzhead.comment.charCodeAt(n.gzindex++) & 255
								: 0),
							nK(n, r);
					} while (r !== 0);
					n.gzhead.hcrc &&
						n.pending > t &&
						(e.adler = bG(e.adler, n.pending_buf, n.pending - t, t));
				}
				n.status = HG;
			}
			if (n.status === HG) {
				if (n.gzhead.hcrc) {
					if (n.pending + 2 > n.pending_buf_size && (eK(e), n.pending !== 0))
						return (n.last_flush = -1), OG;
					nK(n, e.adler & 255), nK(n, (e.adler >> 8) & 255), (e.adler = 0);
				}
				if (((n.status = UG), eK(e), n.pending !== 0))
					return (n.last_flush = -1), OG;
			}
			if (
				e.avail_in !== 0 ||
				n.lookahead !== 0 ||
				(t !== TG && n.status !== WG)
			) {
				let r =
					n.level === 0
						? sK(n, t)
						: n.strategy === MG
							? ZBe(n, t)
							: n.strategy === zBe
								? XBe(n, t)
								: dK[n.level].func(n, t);
				if (((r === qG || r === JG) && (n.status = WG), r === GG || r === qG))
					return e.avail_out === 0 && (n.last_flush = -1), OG;
				if (
					r === KG &&
					(t === PBe
						? NBe(n)
						: t !== DG &&
							(CG(n, 0, 0, !1),
							t === FBe &&
								(ZG(n.head),
								n.lookahead === 0 &&
									((n.strstart = 0), (n.block_start = 0), (n.insert = 0)))),
					eK(e),
					e.avail_out === 0)
				)
					return (n.last_flush = -1), OG;
			}
			return t === EG
				? n.wrap <= 0
					? kG
					: (n.wrap === 2
							? (nK(n, e.adler & 255),
								nK(n, (e.adler >> 8) & 255),
								nK(n, (e.adler >> 16) & 255),
								nK(n, (e.adler >> 24) & 255),
								nK(n, e.total_in & 255),
								nK(n, (e.total_in >> 8) & 255),
								nK(n, (e.total_in >> 16) & 255),
								nK(n, (e.total_in >> 24) & 255))
							: (rK(n, e.adler >>> 16), rK(n, e.adler & 65535)),
						eK(e),
						n.wrap > 0 && (n.wrap = -n.wrap),
						n.pending === 0 ? kG : OG)
				: OG;
		},
		deflateEnd: (e) => {
			if (fK(e)) return AG;
			let t = e.state.status;
			return (e.state = null), t === UG ? YG(e, IBe) : OG;
		},
		deflateSetDictionary: (e, t) => {
			let n = t.length;
			if (fK(e)) return AG;
			let r = e.state,
				i = r.wrap;
			if (i === 2 || (i === 1 && r.status !== LG) || r.lookahead) return AG;
			if (
				(i === 1 && (e.adler = yG(e.adler, t, n, 0)),
				(r.wrap = 0),
				n >= r.w_size)
			) {
				i === 0 &&
					(ZG(r.head), (r.strstart = 0), (r.block_start = 0), (r.insert = 0));
				let e = new Uint8Array(r.w_size);
				e.set(t.subarray(n - r.w_size, n), 0), (t = e), (n = r.w_size);
			}
			let a = e.avail_in,
				o = e.next_in,
				s = e.input;
			for (
				e.avail_in = n, e.next_in = 0, e.input = t, oK(r);
				r.lookahead >= PG;
			) {
				let e = r.strstart,
					t = r.lookahead - (PG - 1);
				do $G(r, e), e++;
				while (--t);
				(r.strstart = e), (r.lookahead = PG - 1), oK(r);
			}
			return (
				(r.strstart += r.lookahead),
				(r.block_start = r.strstart),
				(r.insert = r.lookahead),
				(r.lookahead = 0),
				(r.match_length = r.prev_length = PG - 1),
				(r.match_available = 0),
				(e.next_in = o),
				(e.input = s),
				(e.avail_in = a),
				(r.wrap = i),
				OG
			);
		},
		deflateInfo: `pako deflate (from Nodeca project)`,
	},
	tVe = (e, t) => Object.prototype.hasOwnProperty.call(e, t),
	_K = {
		assign: function (e) {
			let t = Array.prototype.slice.call(arguments, 1);
			for (; t.length; ) {
				let n = t.shift();
				if (n) {
					if (typeof n != `object`) throw TypeError(n + `must be non-object`);
					for (let t in n) tVe(n, t) && (e[t] = n[t]);
				}
			}
			return e;
		},
		flattenChunks: (e) => {
			let t = 0;
			for (let n = 0, r = e.length; n < r; n++) t += e[n].length;
			let n = new Uint8Array(t);
			for (let t = 0, r = 0, i = e.length; t < i; t++) {
				let i = e[t];
				n.set(i, r), (r += i.length);
			}
			return n;
		},
	},
	vK = !0;
try {
	String.fromCharCode.apply(null, new Uint8Array(1));
} catch {
	vK = !1;
}
var yK = new Uint8Array(256);
for (let e = 0; e < 256; e++)
	yK[e] =
		e >= 252
			? 6
			: e >= 248
				? 5
				: e >= 240
					? 4
					: e >= 224
						? 3
						: e >= 192
							? 2
							: 1;
yK[254] = yK[255] = 1;
var nVe = (e) => {
		if (typeof TextEncoder == `function` && TextEncoder.prototype.encode)
			return new TextEncoder().encode(e);
		let t,
			n,
			r,
			i,
			a,
			o = e.length,
			s = 0;
		for (i = 0; i < o; i++)
			(n = e.charCodeAt(i)),
				(n & 64512) == 55296 &&
					i + 1 < o &&
					((r = e.charCodeAt(i + 1)),
					(r & 64512) == 56320 &&
						((n = 65536 + ((n - 55296) << 10) + (r - 56320)), i++)),
				(s += n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4);
		for (t = new Uint8Array(s), a = 0, i = 0; a < s; i++)
			(n = e.charCodeAt(i)),
				(n & 64512) == 55296 &&
					i + 1 < o &&
					((r = e.charCodeAt(i + 1)),
					(r & 64512) == 56320 &&
						((n = 65536 + ((n - 55296) << 10) + (r - 56320)), i++)),
				n < 128
					? (t[a++] = n)
					: n < 2048
						? ((t[a++] = 192 | (n >>> 6)), (t[a++] = 128 | (n & 63)))
						: n < 65536
							? ((t[a++] = 224 | (n >>> 12)),
								(t[a++] = 128 | ((n >>> 6) & 63)),
								(t[a++] = 128 | (n & 63)))
							: ((t[a++] = 240 | (n >>> 18)),
								(t[a++] = 128 | ((n >>> 12) & 63)),
								(t[a++] = 128 | ((n >>> 6) & 63)),
								(t[a++] = 128 | (n & 63)));
		return t;
	},
	rVe = (e, t) => {
		if (t < 65534 && e.subarray && vK)
			return String.fromCharCode.apply(
				null,
				e.length === t ? e : e.subarray(0, t),
			);
		let n = ``;
		for (let r = 0; r < t; r++) n += String.fromCharCode(e[r]);
		return n;
	},
	bK = {
		string2buf: nVe,
		buf2string: (e, t) => {
			let n = t || e.length;
			if (typeof TextDecoder == `function` && TextDecoder.prototype.decode)
				return new TextDecoder().decode(e.subarray(0, t));
			let r,
				i,
				a = Array(n * 2);
			for (i = 0, r = 0; r < n; ) {
				let t = e[r++];
				if (t < 128) {
					a[i++] = t;
					continue;
				}
				let o = yK[t];
				if (o > 4) {
					(a[i++] = 65533), (r += o - 1);
					continue;
				}
				for (t &= o === 2 ? 31 : o === 3 ? 15 : 7; o > 1 && r < n; )
					(t = (t << 6) | (e[r++] & 63)), o--;
				if (o > 1) {
					a[i++] = 65533;
					continue;
				}
				t < 65536
					? (a[i++] = t)
					: ((t -= 65536),
						(a[i++] = 55296 | ((t >> 10) & 1023)),
						(a[i++] = 56320 | (t & 1023)));
			}
			return rVe(a, i);
		},
		utf8border: (e, t) => {
			(t ||= e.length), t > e.length && (t = e.length);
			let n = t - 1;
			for (; n >= 0 && (e[n] & 192) == 128; ) n--;
			return n < 0 || n === 0 ? t : n + yK[e[n]] > t ? n : t;
		},
	};
function iVe() {
	(this.input = null),
		(this.next_in = 0),
		(this.avail_in = 0),
		(this.total_in = 0),
		(this.output = null),
		(this.next_out = 0),
		(this.avail_out = 0),
		(this.total_out = 0),
		(this.msg = ``),
		(this.state = null),
		(this.data_type = 2),
		(this.adler = 0);
}
var xK = iVe,
	SK = Object.prototype.toString,
	{
		Z_NO_FLUSH: aVe,
		Z_SYNC_FLUSH: oVe,
		Z_FULL_FLUSH: sVe,
		Z_FINISH: cVe,
		Z_OK: CK,
		Z_STREAM_END: lVe,
		Z_DEFAULT_COMPRESSION: uVe,
		Z_DEFAULT_STRATEGY: dVe,
		Z_DEFLATED: fVe,
	} = SG,
	pVe = {
		level: uVe,
		method: fVe,
		chunkSize: 16384,
		windowBits: 15,
		memLevel: 8,
		strategy: dVe,
		legacyHash: !0,
	};
function wK(e) {
	this.options = _K.assign({}, pVe, e || {});
	let t = this.options;
	t.raw && t.windowBits > 0
		? (t.windowBits = -t.windowBits)
		: t.gzip && t.windowBits > 0 && t.windowBits < 16 && (t.windowBits += 16),
		(this.err = 0),
		(this.msg = ``),
		(this.ended = !1),
		(this.chunks = []),
		(this.strm = new xK()),
		(this.strm.avail_out = 0);
	let n = gK.deflateInit2(
		this.strm,
		t.level,
		t.method,
		t.windowBits,
		t.memLevel,
		t.strategy,
		t.legacyHash,
	);
	if (n !== CK) throw Error(xG[n]);
	if ((t.header && gK.deflateSetHeader(this.strm, t.header), t.dictionary)) {
		let e;
		if (
			((e =
				typeof t.dictionary == `string`
					? bK.string2buf(t.dictionary)
					: SK.call(t.dictionary) === `[object ArrayBuffer]`
						? new Uint8Array(t.dictionary)
						: t.dictionary),
			(n = gK.deflateSetDictionary(this.strm, e)),
			n !== CK)
		)
			throw Error(xG[n]);
		this._dict_set = !0;
	}
}
(wK.prototype.push = function (e, t) {
	let n = this.strm,
		r = this.options.chunkSize,
		i,
		a;
	if (this.ended) return !1;
	for (
		a = t === ~~t ? t : t === !0 ? cVe : aVe,
			typeof e == `string`
				? (n.input = bK.string2buf(e))
				: SK.call(e) === `[object ArrayBuffer]`
					? (n.input = new Uint8Array(e))
					: (n.input = e),
			n.next_in = 0,
			n.avail_in = n.input.length;
		;
	) {
		if (
			(n.avail_out === 0 &&
				((n.output = new Uint8Array(r)), (n.next_out = 0), (n.avail_out = r)),
			(a === oVe || a === sVe) && n.avail_out <= 6)
		) {
			this.onData(n.output.subarray(0, n.next_out)), (n.avail_out = 0);
			continue;
		}
		if (((i = gK.deflate(n, a)), i === lVe))
			return (
				n.next_out > 0 && this.onData(n.output.subarray(0, n.next_out)),
				(i = gK.deflateEnd(this.strm)),
				this.onEnd(i),
				(this.ended = !0),
				i === CK
			);
		if (n.avail_out === 0) {
			this.onData(n.output);
			continue;
		}
		if (a > 0 && n.next_out > 0) {
			this.onData(n.output.subarray(0, n.next_out)), (n.avail_out = 0);
			continue;
		}
		if (n.avail_in === 0) break;
	}
	return !0;
}),
	(wK.prototype.onData = function (e) {
		this.chunks.push(e);
	}),
	(wK.prototype.onEnd = function (e) {
		e === CK && (this.result = _K.flattenChunks(this.chunks)),
			(this.chunks = []),
			(this.err = e),
			(this.msg = this.strm.msg);
	});
function TK(e, t) {
	let n = new wK(t);
	if ((n.push(e, !0), n.err)) throw n.msg || xG[n.err];
	return n.result;
}
function mVe(e, t) {
	return (t ||= {}), (t.raw = !0), TK(e, t);
}
function hVe(e, t) {
	return (t ||= {}), (t.gzip = !0), TK(e, t);
}
var gVe = {
		Deflate: wK,
		deflate: TK,
		deflateRaw: mVe,
		gzip: hVe,
		constants: SG,
	},
	EK = 16209,
	_Ve = 16191,
	vVe = function (e, t) {
		let n,
			r,
			i,
			a,
			o,
			s,
			c,
			l,
			u,
			d,
			f,
			p,
			m,
			h,
			g,
			_,
			v,
			y,
			b,
			ee,
			te,
			ne,
			re,
			x,
			ie = e.state;
		(n = e.next_in),
			(re = e.input),
			(r = n + (e.avail_in - 5)),
			(i = e.next_out),
			(x = e.output),
			(a = i - (t - e.avail_out)),
			(o = i + (e.avail_out - 257)),
			(s = ie.dmax),
			(c = ie.wsize),
			(l = ie.whave),
			(u = ie.wnext),
			(d = ie.window),
			(f = ie.hold),
			(p = ie.bits),
			(m = ie.lencode),
			(h = ie.distcode),
			(g = (1 << ie.lenbits) - 1),
			(_ = (1 << ie.distbits) - 1);
		top: do {
			p < 15 && ((f += re[n++] << p), (p += 8), (f += re[n++] << p), (p += 8)),
				(v = m[f & g]);
			dolen: for (;;) {
				if (
					((y = v >>> 24),
					(f >>>= y),
					(p -= y),
					(y = (v >>> 16) & 255),
					y === 0)
				)
					x[i++] = v & 65535;
				else if (y & 16) {
					(b = v & 65535),
						(y &= 15),
						y &&
							(p < y && ((f += re[n++] << p), (p += 8)),
							(b += f & ((1 << y) - 1)),
							(f >>>= y),
							(p -= y)),
						p < 15 &&
							((f += re[n++] << p), (p += 8), (f += re[n++] << p), (p += 8)),
						(v = h[f & _]);
					dodist: for (;;) {
						if (
							((y = v >>> 24),
							(f >>>= y),
							(p -= y),
							(y = (v >>> 16) & 255),
							y & 16)
						) {
							if (
								((ee = v & 65535),
								(y &= 15),
								p < y &&
									((f += re[n++] << p),
									(p += 8),
									p < y && ((f += re[n++] << p), (p += 8))),
								(ee += f & ((1 << y) - 1)),
								ee > s)
							) {
								(e.msg = `invalid distance too far back`), (ie.mode = EK);
								break top;
							}
							if (((f >>>= y), (p -= y), (y = i - a), ee > y)) {
								if (((y = ee - y), y > l && ie.sane)) {
									(e.msg = `invalid distance too far back`), (ie.mode = EK);
									break top;
								}
								if (((te = 0), (ne = d), u === 0)) {
									if (((te += c - y), y < b)) {
										b -= y;
										do x[i++] = d[te++];
										while (--y);
										(te = i - ee), (ne = x);
									}
								} else if (u < y) {
									if (((te += c + u - y), (y -= u), y < b)) {
										b -= y;
										do x[i++] = d[te++];
										while (--y);
										if (((te = 0), u < b)) {
											(y = u), (b -= y);
											do x[i++] = d[te++];
											while (--y);
											(te = i - ee), (ne = x);
										}
									}
								} else if (((te += u - y), y < b)) {
									b -= y;
									do x[i++] = d[te++];
									while (--y);
									(te = i - ee), (ne = x);
								}
								for (; b > 2; )
									(x[i++] = ne[te++]),
										(x[i++] = ne[te++]),
										(x[i++] = ne[te++]),
										(b -= 3);
								b && ((x[i++] = ne[te++]), b > 1 && (x[i++] = ne[te++]));
							} else {
								te = i - ee;
								do
									(x[i++] = x[te++]),
										(x[i++] = x[te++]),
										(x[i++] = x[te++]),
										(b -= 3);
								while (b > 2);
								b && ((x[i++] = x[te++]), b > 1 && (x[i++] = x[te++]));
							}
						} else if (y & 64) {
							(e.msg = `invalid distance code`), (ie.mode = EK);
							break top;
						} else {
							v = h[(v & 65535) + (f & ((1 << y) - 1))];
							continue dodist;
						}
						break;
					}
				} else if (!(y & 64)) {
					v = m[(v & 65535) + (f & ((1 << y) - 1))];
					continue dolen;
				} else if (y & 32) {
					ie.mode = _Ve;
					break top;
				} else {
					(e.msg = `invalid literal/length code`), (ie.mode = EK);
					break top;
				}
				break;
			}
		} while (n < r && i < o);
		(b = p >> 3),
			(n -= b),
			(p -= b << 3),
			(f &= (1 << p) - 1),
			(e.next_in = n),
			(e.next_out = i),
			(e.avail_in = n < r ? 5 + (r - n) : 5 - (n - r)),
			(e.avail_out = i < o ? 257 + (o - i) : 257 - (i - o)),
			(ie.hold = f),
			(ie.bits = p);
	},
	DK = 15,
	OK = 852,
	kK = 592,
	AK = 0,
	jK = 1,
	MK = 2,
	yVe = new Uint16Array([
		3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67,
		83, 99, 115, 131, 163, 195, 227, 258, 0, 0,
	]),
	bVe = new Uint8Array([
		16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19,
		19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 199, 75,
	]),
	xVe = new Uint16Array([
		1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513,
		769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0,
	]),
	SVe = new Uint8Array([
		16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24,
		24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64,
	]),
	NK = (e, t, n, r, i, a, o, s) => {
		let c = s.bits,
			l = 0,
			u = 0,
			d = 0,
			f = 0,
			p = 0,
			m = 0,
			h = 0,
			g = 0,
			_ = 0,
			v = 0,
			y,
			b,
			ee,
			te,
			ne,
			re = null,
			x,
			ie = new Uint16Array(16),
			ae = new Uint16Array(16),
			oe = null,
			se,
			ce,
			le;
		for (l = 0; l <= DK; l++) ie[l] = 0;
		for (u = 0; u < r; u++) ie[t[n + u]]++;
		for (p = c, f = DK; f >= 1 && ie[f] === 0; f--);
		if ((p > f && (p = f), f === 0))
			return (i[a++] = 20971520), (i[a++] = 20971520), (s.bits = 1), 0;
		for (d = 1; d < f && ie[d] === 0; d++);
		for (p < d && (p = d), g = 1, l = 1; l <= DK; l++)
			if (((g <<= 1), (g -= ie[l]), g < 0)) return -1;
		if (g > 0 && (e === AK || f !== 1)) return -1;
		for (ae[1] = 0, l = 1; l < DK; l++) ae[l + 1] = ae[l] + ie[l];
		for (u = 0; u < r; u++) t[n + u] !== 0 && (o[ae[t[n + u]]++] = u);
		if (
			(e === AK
				? ((re = oe = o), (x = 20))
				: e === jK
					? ((re = yVe), (oe = bVe), (x = 257))
					: ((re = xVe), (oe = SVe), (x = 0)),
			(v = 0),
			(u = 0),
			(l = d),
			(ne = a),
			(m = p),
			(h = 0),
			(ee = -1),
			(_ = 1 << p),
			(te = _ - 1),
			(e === jK && _ > OK) || (e === MK && _ > kK))
		)
			return 1;
		for (;;) {
			(se = l - h),
				o[u] + 1 < x
					? ((ce = 0), (le = o[u]))
					: o[u] >= x
						? ((ce = oe[o[u] - x]), (le = re[o[u] - x]))
						: ((ce = 96), (le = 0)),
				(y = 1 << (l - h)),
				(b = 1 << m),
				(d = b);
			do (b -= y), (i[ne + (v >> h) + b] = (se << 24) | (ce << 16) | le | 0);
			while (b !== 0);
			for (y = 1 << (l - 1); v & y; ) y >>= 1;
			if ((y === 0 ? (v = 0) : ((v &= y - 1), (v += y)), u++, --ie[l] === 0)) {
				if (l === f) break;
				l = t[n + o[u]];
			}
			if (l > p && (v & te) !== ee) {
				for (
					h === 0 && (h = p), ne += d, m = l - h, g = 1 << m;
					m + h < f && ((g -= ie[m + h]), !(g <= 0));
				)
					m++, (g <<= 1);
				if (((_ += 1 << m), (e === jK && _ > OK) || (e === MK && _ > kK)))
					return 1;
				(ee = v & te), (i[ee] = (p << 24) | (m << 16) | (ne - a) | 0);
			}
		}
		return v !== 0 && (i[ne + v] = ((l - h) << 24) | 4194304), (s.bits = p), 0;
	},
	CVe = 0,
	PK = 1,
	FK = 2,
	{
		Z_FINISH: IK,
		Z_BLOCK: wVe,
		Z_TREES: LK,
		Z_OK: RK,
		Z_STREAM_END: TVe,
		Z_NEED_DICT: EVe,
		Z_STREAM_ERROR: zK,
		Z_DATA_ERROR: BK,
		Z_MEM_ERROR: VK,
		Z_BUF_ERROR: DVe,
		Z_DEFLATED: HK,
	} = SG,
	UK = 16180,
	WK = 16181,
	GK = 16182,
	KK = 16183,
	qK = 16184,
	JK = 16185,
	YK = 16186,
	XK = 16187,
	ZK = 16188,
	QK = 16189,
	$K = 16190,
	eq = 16191,
	tq = 16192,
	nq = 16193,
	rq = 16194,
	iq = 16195,
	aq = 16196,
	oq = 16197,
	sq = 16198,
	cq = 16199,
	lq = 16200,
	uq = 16201,
	dq = 16202,
	fq = 16203,
	pq = 16204,
	mq = 16205,
	hq = 16206,
	gq = 16207,
	_q = 16208,
	vq = 16209,
	yq = 16210,
	bq = 16211,
	OVe = 852,
	kVe = 592,
	AVe = 15,
	xq = (e) =>
		((e >>> 24) & 255) +
		((e >>> 8) & 65280) +
		((e & 65280) << 8) +
		((e & 255) << 24);
function jVe() {
	(this.strm = null),
		(this.mode = 0),
		(this.last = !1),
		(this.wrap = 0),
		(this.havedict = !1),
		(this.flags = 0),
		(this.dmax = 0),
		(this.check = 0),
		(this.total = 0),
		(this.head = null),
		(this.wbits = 0),
		(this.wsize = 0),
		(this.whave = 0),
		(this.wnext = 0),
		(this.window = null),
		(this.hold = 0),
		(this.bits = 0),
		(this.length = 0),
		(this.offset = 0),
		(this.extra = 0),
		(this.lencode = null),
		(this.distcode = null),
		(this.lenbits = 0),
		(this.distbits = 0),
		(this.ncode = 0),
		(this.nlen = 0),
		(this.ndist = 0),
		(this.have = 0),
		(this.next = null),
		(this.lens = new Uint16Array(320)),
		(this.work = new Uint16Array(288)),
		(this.lendyn = null),
		(this.distdyn = null),
		(this.sane = 0),
		(this.back = 0),
		(this.was = 0);
}
var Sq = (e) => {
		if (!e) return 1;
		let t = e.state;
		return +(!t || t.strm !== e || t.mode < UK || t.mode > bq);
	},
	Cq = (e) => {
		if (Sq(e)) return zK;
		let t = e.state;
		return (
			(e.total_in = e.total_out = t.total = 0),
			(e.msg = ``),
			t.wrap && (e.adler = t.wrap & 1),
			(t.mode = UK),
			(t.last = 0),
			(t.havedict = 0),
			(t.flags = -1),
			(t.dmax = 32768),
			(t.head = null),
			(t.hold = 0),
			(t.bits = 0),
			(t.lencode = t.lendyn = new Int32Array(OVe)),
			(t.distcode = t.distdyn = new Int32Array(kVe)),
			(t.sane = 1),
			(t.back = -1),
			RK
		);
	},
	wq = (e) => {
		if (Sq(e)) return zK;
		let t = e.state;
		return (t.wsize = 0), (t.whave = 0), (t.wnext = 0), Cq(e);
	},
	Tq = (e, t) => {
		let n;
		if (Sq(e)) return zK;
		let r = e.state;
		return (
			t < 0 ? ((n = 0), (t = -t)) : ((n = (t >> 4) + 5), t < 48 && (t &= 15)),
			t && (t < 8 || t > 15)
				? zK
				: (r.window !== null && r.wbits !== t && (r.window = null),
					(r.wrap = n),
					(r.wbits = t),
					wq(e))
		);
	},
	Eq = (e, t) => {
		if (!e) return zK;
		let n = new jVe();
		(e.state = n), (n.strm = e), (n.window = null), (n.mode = UK);
		let r = Tq(e, t);
		return r !== RK && (e.state = null), r;
	},
	MVe = (e) => Eq(e, AVe),
	Dq = !0,
	Oq,
	kq,
	NVe = (e) => {
		if (Dq) {
			(Oq = new Int32Array(512)), (kq = new Int32Array(32));
			let t = 0;
			for (; t < 144; ) e.lens[t++] = 8;
			for (; t < 256; ) e.lens[t++] = 9;
			for (; t < 280; ) e.lens[t++] = 7;
			for (; t < 288; ) e.lens[t++] = 8;
			for (NK(PK, e.lens, 0, 288, Oq, 0, e.work, { bits: 9 }), t = 0; t < 32; )
				e.lens[t++] = 5;
			NK(FK, e.lens, 0, 32, kq, 0, e.work, { bits: 5 }), (Dq = !1);
		}
		(e.lencode = Oq), (e.lenbits = 9), (e.distcode = kq), (e.distbits = 5);
	},
	Aq = (e, t, n, r) => {
		let i,
			a = e.state;
		return (
			a.window === null && (a.window = new Uint8Array(1 << a.wbits)),
			a.wsize === 0 && ((a.wsize = 1 << a.wbits), (a.wnext = 0), (a.whave = 0)),
			r >= a.wsize
				? (a.window.set(t.subarray(n - a.wsize, n), 0),
					(a.wnext = 0),
					(a.whave = a.wsize))
				: ((i = a.wsize - a.wnext),
					i > r && (i = r),
					a.window.set(t.subarray(n - r, n - r + i), a.wnext),
					(r -= i),
					r
						? (a.window.set(t.subarray(n - r, n), 0),
							(a.wnext = r),
							(a.whave = a.wsize))
						: ((a.wnext += i),
							a.wnext === a.wsize && (a.wnext = 0),
							a.whave < a.wsize && (a.whave += i))),
			0
		);
	},
	jq = {
		inflateReset: wq,
		inflateReset2: Tq,
		inflateResetKeep: Cq,
		inflateInit: MVe,
		inflateInit2: Eq,
		inflate: (e, t) => {
			let n,
				r,
				i,
				a,
				o,
				s,
				c,
				l,
				u,
				d,
				f,
				p,
				m,
				h,
				g = 0,
				_,
				v,
				y,
				b,
				ee,
				te,
				ne,
				re,
				x = new Uint8Array(4),
				ie,
				ae,
				oe = new Uint8Array([
					16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
				]);
			if (Sq(e) || !e.output || (!e.input && e.avail_in !== 0)) return zK;
			(n = e.state),
				n.mode === eq && (n.mode = tq),
				(o = e.next_out),
				(i = e.output),
				(c = e.avail_out),
				(a = e.next_in),
				(r = e.input),
				(s = e.avail_in),
				(l = n.hold),
				(u = n.bits),
				(d = s),
				(f = c),
				(re = RK);
			inf_leave: for (;;)
				switch (n.mode) {
					case UK:
						if (n.wrap === 0) {
							n.mode = tq;
							break;
						}
						for (; u < 16; ) {
							if (s === 0) break inf_leave;
							s--, (l += r[a++] << u), (u += 8);
						}
						if (n.wrap & 2 && l === 35615) {
							n.wbits === 0 && (n.wbits = 15),
								(n.check = 0),
								(x[0] = l & 255),
								(x[1] = (l >>> 8) & 255),
								(n.check = bG(n.check, x, 2, 0)),
								(l = 0),
								(u = 0),
								(n.mode = WK);
							break;
						}
						if (
							(n.head && (n.head.done = !1),
							!(n.wrap & 1) || (((l & 255) << 8) + (l >> 8)) % 31)
						) {
							(e.msg = `incorrect header check`), (n.mode = vq);
							break;
						}
						if ((l & 15) !== HK) {
							(e.msg = `unknown compression method`), (n.mode = vq);
							break;
						}
						if (
							((l >>>= 4),
							(u -= 4),
							(ne = (l & 15) + 8),
							n.wbits === 0 && (n.wbits = ne),
							ne > 15 || ne > n.wbits)
						) {
							(e.msg = `invalid window size`), (n.mode = vq);
							break;
						}
						(n.dmax = 1 << n.wbits),
							(n.flags = 0),
							(e.adler = n.check = 1),
							(n.mode = l & 512 ? QK : eq),
							(l = 0),
							(u = 0);
						break;
					case WK:
						for (; u < 16; ) {
							if (s === 0) break inf_leave;
							s--, (l += r[a++] << u), (u += 8);
						}
						if (((n.flags = l), (n.flags & 255) !== HK)) {
							(e.msg = `unknown compression method`), (n.mode = vq);
							break;
						}
						if (n.flags & 57344) {
							(e.msg = `unknown header flags set`), (n.mode = vq);
							break;
						}
						n.head && (n.head.text = (l >> 8) & 1),
							n.flags & 512 &&
								n.wrap & 4 &&
								((x[0] = l & 255),
								(x[1] = (l >>> 8) & 255),
								(n.check = bG(n.check, x, 2, 0))),
							(l = 0),
							(u = 0),
							(n.mode = GK);
					case GK:
						for (; u < 32; ) {
							if (s === 0) break inf_leave;
							s--, (l += r[a++] << u), (u += 8);
						}
						n.head && (n.head.time = l),
							n.flags & 512 &&
								n.wrap & 4 &&
								((x[0] = l & 255),
								(x[1] = (l >>> 8) & 255),
								(x[2] = (l >>> 16) & 255),
								(x[3] = (l >>> 24) & 255),
								(n.check = bG(n.check, x, 4, 0))),
							(l = 0),
							(u = 0),
							(n.mode = KK);
					case KK:
						for (; u < 16; ) {
							if (s === 0) break inf_leave;
							s--, (l += r[a++] << u), (u += 8);
						}
						n.head && ((n.head.xflags = l & 255), (n.head.os = l >> 8)),
							n.flags & 512 &&
								n.wrap & 4 &&
								((x[0] = l & 255),
								(x[1] = (l >>> 8) & 255),
								(n.check = bG(n.check, x, 2, 0))),
							(l = 0),
							(u = 0),
							(n.mode = qK);
					case qK:
						if (n.flags & 1024) {
							for (; u < 16; ) {
								if (s === 0) break inf_leave;
								s--, (l += r[a++] << u), (u += 8);
							}
							(n.length = l),
								n.head && (n.head.extra_len = l),
								n.flags & 512 &&
									n.wrap & 4 &&
									((x[0] = l & 255),
									(x[1] = (l >>> 8) & 255),
									(n.check = bG(n.check, x, 2, 0))),
								(l = 0),
								(u = 0);
						} else n.head && (n.head.extra = null);
						n.mode = JK;
					case JK:
						if (
							n.flags & 1024 &&
							((p = n.length),
							p > s && (p = s),
							p &&
								(n.head &&
									((ne = n.head.extra_len - n.length),
									n.head.extra ||
										(n.head.extra = new Uint8Array(n.head.extra_len)),
									n.head.extra.set(r.subarray(a, a + p), ne)),
								n.flags & 512 && n.wrap & 4 && (n.check = bG(n.check, r, p, a)),
								(s -= p),
								(a += p),
								(n.length -= p)),
							n.length)
						)
							break inf_leave;
						(n.length = 0), (n.mode = YK);
					case YK:
						if (n.flags & 2048) {
							if (s === 0) break inf_leave;
							p = 0;
							do
								(ne = r[a + p++]),
									n.head &&
										ne &&
										n.length < 65536 &&
										(n.head.name += String.fromCharCode(ne));
							while (ne && p < s);
							if (
								(n.flags & 512 &&
									n.wrap & 4 &&
									(n.check = bG(n.check, r, p, a)),
								(s -= p),
								(a += p),
								ne)
							)
								break inf_leave;
						} else n.head && (n.head.name = null);
						(n.length = 0), (n.mode = XK);
					case XK:
						if (n.flags & 4096) {
							if (s === 0) break inf_leave;
							p = 0;
							do
								(ne = r[a + p++]),
									n.head &&
										ne &&
										n.length < 65536 &&
										(n.head.comment += String.fromCharCode(ne));
							while (ne && p < s);
							if (
								(n.flags & 512 &&
									n.wrap & 4 &&
									(n.check = bG(n.check, r, p, a)),
								(s -= p),
								(a += p),
								ne)
							)
								break inf_leave;
						} else n.head && (n.head.comment = null);
						n.mode = ZK;
					case ZK:
						if (n.flags & 512) {
							for (; u < 16; ) {
								if (s === 0) break inf_leave;
								s--, (l += r[a++] << u), (u += 8);
							}
							if (n.wrap & 4 && l !== (n.check & 65535)) {
								(e.msg = `header crc mismatch`), (n.mode = vq);
								break;
							}
							(l = 0), (u = 0);
						}
						n.head && ((n.head.hcrc = (n.flags >> 9) & 1), (n.head.done = !0)),
							(e.adler = n.check = 0),
							(n.mode = eq);
						break;
					case QK:
						for (; u < 32; ) {
							if (s === 0) break inf_leave;
							s--, (l += r[a++] << u), (u += 8);
						}
						(e.adler = n.check = xq(l)), (l = 0), (u = 0), (n.mode = $K);
					case $K:
						if (n.havedict === 0)
							return (
								(e.next_out = o),
								(e.avail_out = c),
								(e.next_in = a),
								(e.avail_in = s),
								(n.hold = l),
								(n.bits = u),
								EVe
							);
						(e.adler = n.check = 1), (n.mode = eq);
					case eq:
						if (t === wVe || t === LK) break inf_leave;
					case tq:
						if (n.last) {
							(l >>>= u & 7), (u -= u & 7), (n.mode = hq);
							break;
						}
						for (; u < 3; ) {
							if (s === 0) break inf_leave;
							s--, (l += r[a++] << u), (u += 8);
						}
						switch (((n.last = l & 1), (l >>>= 1), --u, l & 3)) {
							case 0:
								n.mode = nq;
								break;
							case 1:
								if ((NVe(n), (n.mode = cq), t === LK)) {
									(l >>>= 2), (u -= 2);
									break inf_leave;
								}
								break;
							case 2:
								n.mode = aq;
								break;
							case 3:
								(e.msg = `invalid block type`), (n.mode = vq);
						}
						(l >>>= 2), (u -= 2);
						break;
					case nq:
						for (l >>>= u & 7, u -= u & 7; u < 32; ) {
							if (s === 0) break inf_leave;
							s--, (l += r[a++] << u), (u += 8);
						}
						if ((l & 65535) != ((l >>> 16) ^ 65535)) {
							(e.msg = `invalid stored block lengths`), (n.mode = vq);
							break;
						}
						if (
							((n.length = l & 65535),
							(l = 0),
							(u = 0),
							(n.mode = rq),
							t === LK)
						)
							break inf_leave;
					case rq:
						n.mode = iq;
					case iq:
						if (((p = n.length), p)) {
							if ((p > s && (p = s), p > c && (p = c), p === 0))
								break inf_leave;
							i.set(r.subarray(a, a + p), o),
								(s -= p),
								(a += p),
								(c -= p),
								(o += p),
								(n.length -= p);
							break;
						}
						n.mode = eq;
						break;
					case aq:
						for (; u < 14; ) {
							if (s === 0) break inf_leave;
							s--, (l += r[a++] << u), (u += 8);
						}
						if (
							((n.nlen = (l & 31) + 257),
							(l >>>= 5),
							(u -= 5),
							(n.ndist = (l & 31) + 1),
							(l >>>= 5),
							(u -= 5),
							(n.ncode = (l & 15) + 4),
							(l >>>= 4),
							(u -= 4),
							n.nlen > 286 || n.ndist > 30)
						) {
							(e.msg = `too many length or distance symbols`), (n.mode = vq);
							break;
						}
						(n.have = 0), (n.mode = oq);
					case oq:
						for (; n.have < n.ncode; ) {
							for (; u < 3; ) {
								if (s === 0) break inf_leave;
								s--, (l += r[a++] << u), (u += 8);
							}
							(n.lens[oe[n.have++]] = l & 7), (l >>>= 3), (u -= 3);
						}
						for (; n.have < 19; ) n.lens[oe[n.have++]] = 0;
						if (
							((n.lencode = n.lendyn),
							(n.lenbits = 7),
							(ie = { bits: n.lenbits }),
							(re = NK(CVe, n.lens, 0, 19, n.lencode, 0, n.work, ie)),
							(n.lenbits = ie.bits),
							re)
						) {
							(e.msg = `invalid code lengths set`), (n.mode = vq);
							break;
						}
						(n.have = 0), (n.mode = sq);
					case sq:
						for (; n.have < n.nlen + n.ndist; ) {
							for (
								;
								(g = n.lencode[l & ((1 << n.lenbits) - 1)]),
									(_ = g >>> 24),
									(v = (g >>> 16) & 255),
									(y = g & 65535),
									!(_ <= u);
							) {
								if (s === 0) break inf_leave;
								s--, (l += r[a++] << u), (u += 8);
							}
							if (y < 16) (l >>>= _), (u -= _), (n.lens[n.have++] = y);
							else {
								if (y === 16) {
									for (ae = _ + 2; u < ae; ) {
										if (s === 0) break inf_leave;
										s--, (l += r[a++] << u), (u += 8);
									}
									if (((l >>>= _), (u -= _), n.have === 0)) {
										(e.msg = `invalid bit length repeat`), (n.mode = vq);
										break;
									}
									(ne = n.lens[n.have - 1]),
										(p = 3 + (l & 3)),
										(l >>>= 2),
										(u -= 2);
								} else if (y === 17) {
									for (ae = _ + 3; u < ae; ) {
										if (s === 0) break inf_leave;
										s--, (l += r[a++] << u), (u += 8);
									}
									(l >>>= _),
										(u -= _),
										(ne = 0),
										(p = 3 + (l & 7)),
										(l >>>= 3),
										(u -= 3);
								} else {
									for (ae = _ + 7; u < ae; ) {
										if (s === 0) break inf_leave;
										s--, (l += r[a++] << u), (u += 8);
									}
									(l >>>= _),
										(u -= _),
										(ne = 0),
										(p = 11 + (l & 127)),
										(l >>>= 7),
										(u -= 7);
								}
								if (n.have + p > n.nlen + n.ndist) {
									(e.msg = `invalid bit length repeat`), (n.mode = vq);
									break;
								}
								for (; p--; ) n.lens[n.have++] = ne;
							}
						}
						if (n.mode === vq) break;
						if (n.lens[256] === 0) {
							(e.msg = `invalid code -- missing end-of-block`), (n.mode = vq);
							break;
						}
						if (
							((n.lenbits = 9),
							(ie = { bits: n.lenbits }),
							(re = NK(PK, n.lens, 0, n.nlen, n.lencode, 0, n.work, ie)),
							(n.lenbits = ie.bits),
							re)
						) {
							(e.msg = `invalid literal/lengths set`), (n.mode = vq);
							break;
						}
						if (
							((n.distbits = 6),
							(n.distcode = n.distdyn),
							(ie = { bits: n.distbits }),
							(re = NK(FK, n.lens, n.nlen, n.ndist, n.distcode, 0, n.work, ie)),
							(n.distbits = ie.bits),
							re)
						) {
							(e.msg = `invalid distances set`), (n.mode = vq);
							break;
						}
						if (((n.mode = cq), t === LK)) break inf_leave;
					case cq:
						n.mode = lq;
					case lq:
						if (s >= 6 && c >= 258) {
							(e.next_out = o),
								(e.avail_out = c),
								(e.next_in = a),
								(e.avail_in = s),
								(n.hold = l),
								(n.bits = u),
								vVe(e, f),
								(o = e.next_out),
								(i = e.output),
								(c = e.avail_out),
								(a = e.next_in),
								(r = e.input),
								(s = e.avail_in),
								(l = n.hold),
								(u = n.bits),
								n.mode === eq && (n.back = -1);
							break;
						}
						for (
							n.back = 0;
							(g = n.lencode[l & ((1 << n.lenbits) - 1)]),
								(_ = g >>> 24),
								(v = (g >>> 16) & 255),
								(y = g & 65535),
								!(_ <= u);
						) {
							if (s === 0) break inf_leave;
							s--, (l += r[a++] << u), (u += 8);
						}
						if (v && !(v & 240)) {
							for (
								b = _, ee = v, te = y;
								(g = n.lencode[te + ((l & ((1 << (b + ee)) - 1)) >> b)]),
									(_ = g >>> 24),
									(v = (g >>> 16) & 255),
									(y = g & 65535),
									!(b + _ <= u);
							) {
								if (s === 0) break inf_leave;
								s--, (l += r[a++] << u), (u += 8);
							}
							(l >>>= b), (u -= b), (n.back += b);
						}
						if (
							((l >>>= _), (u -= _), (n.back += _), (n.length = y), v === 0)
						) {
							n.mode = mq;
							break;
						}
						if (v & 32) {
							(n.back = -1), (n.mode = eq);
							break;
						}
						if (v & 64) {
							(e.msg = `invalid literal/length code`), (n.mode = vq);
							break;
						}
						(n.extra = v & 15), (n.mode = uq);
					case uq:
						if (n.extra) {
							for (ae = n.extra; u < ae; ) {
								if (s === 0) break inf_leave;
								s--, (l += r[a++] << u), (u += 8);
							}
							(n.length += l & ((1 << n.extra) - 1)),
								(l >>>= n.extra),
								(u -= n.extra),
								(n.back += n.extra);
						}
						(n.was = n.length), (n.mode = dq);
					case dq:
						for (
							;
							(g = n.distcode[l & ((1 << n.distbits) - 1)]),
								(_ = g >>> 24),
								(v = (g >>> 16) & 255),
								(y = g & 65535),
								!(_ <= u);
						) {
							if (s === 0) break inf_leave;
							s--, (l += r[a++] << u), (u += 8);
						}
						if (!(v & 240)) {
							for (
								b = _, ee = v, te = y;
								(g = n.distcode[te + ((l & ((1 << (b + ee)) - 1)) >> b)]),
									(_ = g >>> 24),
									(v = (g >>> 16) & 255),
									(y = g & 65535),
									!(b + _ <= u);
							) {
								if (s === 0) break inf_leave;
								s--, (l += r[a++] << u), (u += 8);
							}
							(l >>>= b), (u -= b), (n.back += b);
						}
						if (((l >>>= _), (u -= _), (n.back += _), v & 64)) {
							(e.msg = `invalid distance code`), (n.mode = vq);
							break;
						}
						(n.offset = y), (n.extra = v & 15), (n.mode = fq);
					case fq:
						if (n.extra) {
							for (ae = n.extra; u < ae; ) {
								if (s === 0) break inf_leave;
								s--, (l += r[a++] << u), (u += 8);
							}
							(n.offset += l & ((1 << n.extra) - 1)),
								(l >>>= n.extra),
								(u -= n.extra),
								(n.back += n.extra);
						}
						if (n.offset > n.dmax) {
							(e.msg = `invalid distance too far back`), (n.mode = vq);
							break;
						}
						n.mode = pq;
					case pq:
						if (c === 0) break inf_leave;
						if (((p = f - c), n.offset > p)) {
							if (((p = n.offset - p), p > n.whave && n.sane)) {
								(e.msg = `invalid distance too far back`), (n.mode = vq);
								break;
							}
							p > n.wnext
								? ((p -= n.wnext), (m = n.wsize - p))
								: (m = n.wnext - p),
								p > n.length && (p = n.length),
								(h = n.window);
						} else (h = i), (m = o - n.offset), (p = n.length);
						p > c && (p = c), (c -= p), (n.length -= p);
						do i[o++] = h[m++];
						while (--p);
						n.length === 0 && (n.mode = lq);
						break;
					case mq:
						if (c === 0) break inf_leave;
						(i[o++] = n.length), c--, (n.mode = lq);
						break;
					case hq:
						if (n.wrap) {
							for (; u < 32; ) {
								if (s === 0) break inf_leave;
								s--, (l |= r[a++] << u), (u += 8);
							}
							if (
								((f -= c),
								(e.total_out += f),
								(n.total += f),
								n.wrap & 4 &&
									f &&
									(e.adler = n.check =
										n.flags
											? bG(n.check, i, f, o - f)
											: yG(n.check, i, f, o - f)),
								(f = c),
								n.wrap & 4 && (n.flags ? l : xq(l)) !== n.check)
							) {
								(e.msg = `incorrect data check`), (n.mode = vq);
								break;
							}
							(l = 0), (u = 0);
						}
						n.mode = gq;
					case gq:
						if (n.wrap && n.flags) {
							for (; u < 32; ) {
								if (s === 0) break inf_leave;
								s--, (l += r[a++] << u), (u += 8);
							}
							if (n.wrap & 4 && l !== (n.total & 4294967295)) {
								(e.msg = `incorrect length check`), (n.mode = vq);
								break;
							}
							(l = 0), (u = 0);
						}
						n.mode = _q;
					case _q:
						re = TVe;
						break inf_leave;
					case vq:
						re = BK;
						break inf_leave;
					case yq:
						return VK;
					case bq:
					default:
						return zK;
				}
			return (
				(e.next_out = o),
				(e.avail_out = c),
				(e.next_in = a),
				(e.avail_in = s),
				(n.hold = l),
				(n.bits = u),
				(n.wsize ||
					(f !== e.avail_out && n.mode < vq && (n.mode < hq || t !== IK))) &&
					Aq(e, e.output, e.next_out, f - e.avail_out),
				(d -= e.avail_in),
				(f -= e.avail_out),
				(e.total_in += d),
				(e.total_out += f),
				(n.total += f),
				n.wrap & 4 &&
					f &&
					(e.adler = n.check =
						n.flags
							? bG(n.check, i, f, e.next_out - f)
							: yG(n.check, i, f, e.next_out - f)),
				(e.data_type =
					n.bits +
					(n.last ? 64 : 0) +
					(n.mode === eq ? 128 : 0) +
					(n.mode === cq || n.mode === rq ? 256 : 0)),
				((d === 0 && f === 0) || t === IK) && re === RK && (re = DVe),
				re
			);
		},
		inflateEnd: (e) => {
			if (Sq(e)) return zK;
			let t = e.state;
			return (t.window &&= null), (e.state = null), RK;
		},
		inflateGetHeader: (e, t) => {
			if (Sq(e)) return zK;
			let n = e.state;
			return n.wrap & 2 ? ((n.head = t), (t.done = !1), RK) : zK;
		},
		inflateSetDictionary: (e, t) => {
			let n = t.length,
				r,
				i,
				a;
			return Sq(e) || ((r = e.state), r.wrap !== 0 && r.mode !== $K)
				? zK
				: r.mode === $K && ((i = 1), (i = yG(i, t, n, 0)), i !== r.check)
					? BK
					: ((a = Aq(e, t, n, n)),
						a ? ((r.mode = yq), VK) : ((r.havedict = 1), RK));
		},
		inflateInfo: `pako inflate (from Nodeca project)`,
	};
function PVe() {
	(this.text = 0),
		(this.time = 0),
		(this.xflags = 0),
		(this.os = 0),
		(this.extra = null),
		(this.extra_len = 0),
		(this.name = ``),
		(this.comment = ``),
		(this.hcrc = 0),
		(this.done = !1);
}
var FVe = PVe,
	Mq = Object.prototype.toString,
	{
		Z_NO_FLUSH: IVe,
		Z_FINISH: Nq,
		Z_OK: Pq,
		Z_STREAM_END: Fq,
		Z_NEED_DICT: Iq,
		Z_STREAM_ERROR: LVe,
		Z_DATA_ERROR: Lq,
		Z_MEM_ERROR: RVe,
		Z_BUF_ERROR: Rq,
	} = SG,
	zVe = { chunkSize: 1024 * 64, windowBits: 15, to: `` };
function zq(e) {
	this.options = _K.assign({}, zVe, e || {});
	let t = this.options;
	t.raw &&
		t.windowBits >= 0 &&
		t.windowBits < 16 &&
		((t.windowBits = -t.windowBits),
		t.windowBits === 0 && (t.windowBits = -15)),
		t.windowBits >= 0 &&
			t.windowBits < 16 &&
			!(e && e.windowBits) &&
			(t.windowBits += 32),
		t.windowBits > 15 &&
			t.windowBits < 48 &&
			(t.windowBits & 15 || (t.windowBits |= 15)),
		(this.err = 0),
		(this.msg = ``),
		(this.ended = !1),
		(this.chunks = []),
		(this.strm = new xK()),
		(this.strm.avail_out = 0);
	let n = jq.inflateInit2(this.strm, t.windowBits);
	if (
		n !== Pq ||
		((this.header = new FVe()),
		jq.inflateGetHeader(this.strm, this.header),
		t.dictionary &&
			(typeof t.dictionary == `string`
				? (t.dictionary = bK.string2buf(t.dictionary))
				: Mq.call(t.dictionary) === `[object ArrayBuffer]` &&
					(t.dictionary = new Uint8Array(t.dictionary)),
			t.raw &&
				((n = jq.inflateSetDictionary(this.strm, t.dictionary)), n !== Pq)))
	)
		throw Error(xG[n]);
}
(zq.prototype.push = function (e, t) {
	let n = this.strm,
		r = this.options.chunkSize,
		i = this.options.dictionary,
		a,
		o,
		s;
	if (this.ended) return !1;
	for (
		o = t === ~~t ? t : t === !0 ? Nq : IVe,
			Mq.call(e) === `[object ArrayBuffer]`
				? (n.input = new Uint8Array(e))
				: (n.input = e),
			n.next_in = 0,
			n.avail_in = n.input.length;
		;
	) {
		for (
			n.avail_out === 0 &&
				((n.output = new Uint8Array(r)), (n.next_out = 0), (n.avail_out = r)),
				a = jq.inflate(n, o),
				a === Iq &&
					i &&
					((a = jq.inflateSetDictionary(n, i)),
					a === Pq ? (a = jq.inflate(n, o)) : a === Lq && (a = Iq));
			n.avail_in > 0 &&
			a === Fq &&
			n.state.wrap & 2 &&
			n.state.flags !== 0 &&
			n.input[n.next_in] !== 0;
		)
			jq.inflateReset(n), (a = jq.inflate(n, o));
		switch (a) {
			case LVe:
			case Lq:
			case Iq:
			case RVe:
				return this.onEnd(a), (this.ended = !0), !1;
		}
		if (
			((s = n.avail_out),
			n.next_out && (n.avail_out === 0 || a === Fq || o > 0))
		)
			if (this.options.to === `string`) {
				let e = bK.utf8border(n.output, n.next_out),
					t = n.next_out - e,
					i = bK.buf2string(n.output, e);
				(n.next_out = t),
					(n.avail_out = r - t),
					t && n.output.set(n.output.subarray(e, e + t), 0),
					this.onData(i);
			} else
				this.onData(
					n.output.length === n.next_out
						? n.output
						: n.output.subarray(0, n.next_out),
				),
					(n.avail_out = 0),
					(n.next_out = 0);
		if (!((a === Pq || a === Rq) && s === 0)) {
			if (a === Fq)
				return (
					(a = jq.inflateEnd(this.strm)), this.onEnd(a), (this.ended = !0), !0
				);
			if (n.avail_in === 0) {
				if (o === Nq)
					return (
						(a = jq.inflateEnd(this.strm)),
						this.onEnd(a === Pq ? Rq : a),
						(this.ended = !0),
						!1
					);
				break;
			}
		}
	}
	return !0;
}),
	(zq.prototype.onData = function (e) {
		this.chunks.push(e);
	}),
	(zq.prototype.onEnd = function (e) {
		e === Pq &&
			(this.options.to === `string`
				? (this.result = this.chunks.join(``))
				: (this.result = _K.flattenChunks(this.chunks))),
			(this.chunks = []),
			(this.err = e),
			(this.msg = this.strm.msg);
	});
function Bq(e, t) {
	let n = new zq(t);
	if ((n.push(e, !0), n.err)) throw n.msg || xG[n.err];
	return n.result;
}
function BVe(e, t) {
	return (t ||= {}), (t.raw = !0), Bq(e, t);
}
var VVe = {
		Inflate: zq,
		inflate: Bq,
		inflateRaw: BVe,
		ungzip: Bq,
		constants: SG,
	},
	{ Deflate: HVe, deflate: UVe, deflateRaw: WVe, gzip: GVe } = gVe,
	{ Inflate: KVe, inflate: qVe, inflateRaw: JVe, ungzip: YVe } = VVe,
	Vq = KVe,
	XVe = JVe,
	Hq = null;
DW.then(
	() => {
		Hq = !0;
	},
	() => {
		Hq = !1;
	},
);
function Uq() {
	return Hq;
}
var Wq = class extends Error {
	context;
	constructor(e, t) {
		let n = e.packetName ?? `id=${e.wireId}`,
			r = t instanceof Error ? t.message : String(t);
		super(
			`frame decode failed [${n} ${e.path}${e.compressed ? ` compressed` : ``}]: ${r}`,
		),
			(this.name = `FrameDecodeError`),
			(this.context = e),
			(this.cause = t);
	}
};
function ZVe(e) {
	let t = Math.min(16, e.byteLength),
		n = ``;
	for (let r = 0; r < t; r++) n += e[r].toString(16).padStart(2, `0`);
	return n;
}
var Gq = null;
function Kq() {
	return (
		Gq ||
			((Gq = Jr(
				() =>
					import(`./decompress-CLvpFoG2.js`)
						.then((t) => e(t.default, 1))
						.then((e) => e.default),
				__vite__mapDeps([6, 1]),
			)),
			Gq.catch(() => {
				Gq = null;
			})),
		Gq
	);
}
async function qq(e, t) {
	if (t) return (await Kq())(Buffer.from(e));
	let n = await DW.catch(() => null),
		r;
	if (n)
		try {
			return n.decompress(e);
		} catch (e) {
			r = e instanceof Error ? e.message : String(e);
		}
	else r = `wasm-init-failed`;
	let i = await Kq();
	try {
		return i(Buffer.from(e));
	} catch (e) {
		throw (r !== void 0 && e instanceof Error && (e.__brotliWasmCause = r), e);
	}
}
function Jq(e, t = bM) {
	let n = new Vq({ raw: !0, dictionary: t });
	if ((n.push(e, !0), n.err))
		throw Error(`inflateRaw+dict failed: ${n.msg || n.err}`);
	return n.result;
}
var QVe = 2,
	$Ve = new Uint8Array(tBe),
	eHe = class {
		inflator;
		chunks = [];
		constructor() {
			(this.inflator = new Vq({ raw: !0, dictionary: bM, chunkSize: 4096 })),
				(this.inflator.onData = (e) => {
					this.chunks.push(e);
				});
		}
		next(e) {
			if (
				((this.chunks = []),
				!(this.inflator.push(e, !1) && this.inflator.push($Ve, QVe)) ||
					this.inflator.err)
			)
				throw Error(
					`frame stream inflate failed: ${this.inflator.msg || this.inflator.err}`,
				);
			let t = this.chunks;
			if (((this.chunks = []), t.length === 1)) return t[0];
			let n = 0;
			for (let e of t) n += e.byteLength;
			let r = new Uint8Array(n),
				i = 0;
			for (let e of t) r.set(e, i), (i += e.byteLength);
			return r;
		}
	};
function Yq(e = !0) {
	return { prime: !1, prev: null, offered: e, stream: null };
}
function tHe(e) {
	let t = e.byteLength > 16384 ? e.subarray(e.byteLength - eBe) : e,
		n = new Uint8Array(bM.byteLength + t.byteLength);
	return n.set(bM, 0), n.set(t, bM.byteLength), n;
}
function Xq(e, t) {
	return (
		e.offered &&
		bM.byteLength > 0 &&
		t?.frameDictHash === `d90f920f3a399b27` &&
		t?.framePrimeEnabled === !0
	);
}
var nHe = 0,
	Zq = !1;
function Qq(e, t) {
	nHe++,
		!Zq &&
			((Zq = !0),
			console.warn(
				`combined-frame decode fell back (${e}); counting further occurrences silently`,
				t,
			));
}
var $q = `wireBytes`;
function eJ(e, t) {
	e[$q] = t == null ? e.toBinary() : t.slice();
}
async function rHe(e, t, n, r = nU, i = !1, a) {
	let o = new Uint8Array(e)[0],
		s = o & 1,
		c = new Uint8Array(e, 1, e.byteLength - 1),
		l = [];
	if (!s) {
		let e = (o >> 5) & 7;
		return l.push({ type: e, nsp: `/`, data: XLe(c) }), l;
	}
	let u = o >> 2,
		d = !!(o & 2),
		f = r[u],
		p = f?.typeName,
		m = ZVe(c),
		h = bM.byteLength > 0,
		g = `none`,
		_ = !1,
		v = (t) => ({
			wireId: u,
			packetName: p,
			compressed: d,
			path: g,
			dictLoaded: h,
			frameBytes: e.byteLength,
			payloadHead: m,
			brotliWasm: Uq(),
			wasmCause: t,
			resyncNeeded: _,
		});
	try {
		if (f == null) throw Error(`no packet constructor for wire id ${u}`);
		let e = n ? n.shouldProfile(f.typeName) : !1;
		if (d) {
			let r = n ? performance.now() : 0;
			if (
				(n && n.beginPhase(e),
				(_ = f.typeName === `ClientBoundCombined` && bM.byteLength > 0),
				_ && a?.prime)
			) {
				let e = c[0],
					t = c.subarray(1);
				if (e === 2)
					(g = `stream`), (a.stream ??= new eHe()), (c = a.stream.next(t));
				else if (e === 1) {
					if (((g = `primed`), a.prev == null))
						throw Error(
							`primed combined frame arrived with no prev-frame state`,
						);
					c = Jq(t, tHe(a.prev));
				} else if (e === 0) (g = `primed-keyframe`), (c = Jq(t));
				else throw Error(`unknown combined frame flag ${e}`);
			} else if (_ && i) {
				g = `dict-deflate`;
				try {
					c = Jq(c);
				} catch (e) {
					Qq(`deflate->brotli`, e), (c = await qq(c, t));
				}
			} else if (_) {
				g = `brotli`;
				try {
					c = await qq(c, t);
				} catch (e) {
					Qq(`brotli->deflate`, e), (c = Jq(c));
				}
			} else (g = `brotli`), (c = await qq(c, t));
			n && n.onDecompress(f.typeName, performance.now() - r, e);
		}
		a?.prime && f.typeName === `ClientBoundCombined` && (a.prev = c);
		let r = n ? performance.now() : 0;
		n && n.beginPhase(e);
		let o = f.fromBinary(c);
		if (
			(n && n.onParse(f.typeName, performance.now() - r, e),
			f.typeName === `ClientBoundCombined`)
		)
			o.packets.forEach((e) => {
				if (a && e.packet.case === `CPacketServerInfo`) {
					let t = Xq(a, e.packet.value);
					t !== a.prime && ((a.prime = t), (a.prev = null), (a.stream = null));
				}
				e.packet.case === `CPacketChunkData` && eJ(e.packet.value, null),
					l.push({
						type: XB.EVENT,
						nsp: `/`,
						data: [e.packet.case, e.packet.value],
					});
			});
		else {
			if (
				(f.typeName === `CPacketChunkData` && eJ(o, c),
				a && f.typeName === `CPacketJoinGame`)
			)
				(a.prime = Xq(a, o.serverInfo)), (a.prev = null), (a.stream = null);
			else if (a && f.typeName === `CPacketServerInfo`) {
				let e = Xq(a, o);
				e !== a.prime && ((a.prime = e), (a.prev = null), (a.stream = null));
			}
			l.push({ type: XB.EVENT, nsp: `/`, data: [f.typeName, o] });
		}
		return l;
	} catch (e) {
		if (e instanceof Wq) throw e;
		let t = e?.__brotliWasmCause;
		throw new Wq(v(t), e);
	}
}
var tJ = !1,
	nJ = !0,
	rJ = null;
function iHe() {
	return tJ;
}
function aHe(e) {
	nJ = e;
}
function iJ(e) {
	(e &&= nJ), (tJ = e), rJ?.(e);
}
function oHe(e) {
	rJ = e;
}
var aJ = !1,
	oJ = null;
function sJ(e) {
	aJ = e && nJ;
}
function sHe(e) {
	oJ = e;
}
function cJ() {
	aJ && oJ?.();
}
var cHe = {
		enabled: !1,
		latencyMs: 0,
		jitterMs: 0,
		packetLoss: 0,
		duplication: 0,
		allowReorder: !1,
	},
	lHe = class {
		config = { ...cHe };
		pendingTimers = [];
		lastDeliveryAt = { recv: 0, send: 0 };
		deliveryQueue = { recv: [], send: [] };
		draining = { recv: !1, send: !1 };
		enable(e = 150, t = 50) {
			(this.config.enabled = !0),
				(this.config.latencyMs = e),
				(this.config.jitterMs = t),
				(this.lastDeliveryAt.recv = this.lastDeliveryAt.send =
					performance.now()),
				S.info(
					`[NetworkSimulator] enabled – latency=${e}ms jitter=±${t}ms reorder=${this.config.allowReorder}`,
				);
		}
		disable() {
			(this.config.enabled = !1),
				this.flush(),
				S.info(`[NetworkSimulator] disabled – all pending packets flushed`);
		}
		preset(e) {
			switch (e) {
				case `good`:
					return this.set({
						enabled: !0,
						latencyMs: 60,
						jitterMs: 15,
						packetLoss: 0,
						duplication: 0,
					});
				case `bad`:
					return this.set({
						enabled: !0,
						latencyMs: 200,
						jitterMs: 80,
						packetLoss: 0.02,
						duplication: 0,
					});
				case `terrible`:
					return this.set({
						enabled: !0,
						latencyMs: 500,
						jitterMs: 200,
						packetLoss: 0.05,
						duplication: 0.01,
					});
				case `lossy`:
					return this.set({
						enabled: !0,
						latencyMs: 100,
						jitterMs: 30,
						packetLoss: 0.15,
						duplication: 0,
					});
			}
		}
		set(e) {
			Object.assign(this.config, e),
				S.info(`[NetworkSimulator] config updated`, this.config);
		}
		ZLLNMPTB(e, t = `recv`) {
			return this.config.enabled
				? this.config.packetLoss > 0 && Math.random() < this.config.packetLoss
					? !1
					: (this.config.allowReorder
							? (this.scheduleUnordered(t, e),
								this.config.duplication > 0 &&
									Math.random() < this.config.duplication &&
									this.scheduleUnordered(t, e))
							: (this.enqueue(t, e),
								this.config.duplication > 0 &&
									Math.random() < this.config.duplication &&
									this.enqueue(t, e)),
						!0)
				: (e(), !0);
		}
		enqueue(e, t) {
			let n = Math.max(
				performance.now() + this.ZyMWtRihsyyf(),
				this.lastDeliveryAt[e],
			);
			(this.lastDeliveryAt[e] = n),
				this.deliveryQueue[e].push({ deliverAt: n, action: t }),
				this.drain(e);
		}
		drain(e) {
			if (this.draining[e]) return;
			let t = this.deliveryQueue[e];
			if (t.length === 0) return;
			this.draining[e] = !0;
			let n = Math.max(0, t[0].deliverAt - performance.now()),
				r = setTimeout(() => {
					this.COwbuoLWKVH(r), (this.draining[e] = !1);
					let n = t.shift();
					try {
						n?.action();
					} finally {
						this.drain(e);
					}
				}, n);
			this.pendingTimers.push(r);
		}
		scheduleUnordered(e, t) {
			let n = setTimeout(() => {
				this.COwbuoLWKVH(n), t();
			}, this.ZyMWtRihsyyf());
			this.pendingTimers.push(n);
		}
		ZyMWtRihsyyf() {
			let { latencyMs: e, jitterMs: t } = this.config,
				n = t > 0 ? (Math.random() * 2 - 1) * t : 0;
			return Math.max(0, e + n);
		}
		flush() {
			for (let e of this.pendingTimers) clearTimeout(e);
			(this.pendingTimers = []),
				(this.deliveryQueue.recv = []),
				(this.deliveryQueue.send = []),
				(this.draining.recv = this.draining.send = !1),
				(this.lastDeliveryAt.recv = this.lastDeliveryAt.send =
					performance.now());
		}
		COwbuoLWKVH(e) {
			let t = this.pendingTimers.indexOf(e);
			t !== -1 && this.pendingTimers.splice(t, 1);
		}
	},
	uHe = 50,
	dHe = 256,
	fHe = 0.5,
	pHe = 0.15,
	mHe = 250,
	hHe = 2;
function lJ(e, t) {
	let n = (t - e) % (Math.PI * 2);
	return (
		n > Math.PI && (n -= Math.PI * 2), n < -Math.PI && (n += Math.PI * 2), n
	);
}
var gHe = class {
		samples = [];
		clock = 0;
		clockValid = !1;
		errSmoothed = 0;
		clear() {
			(this.samples.length = 0), (this.clockValid = !1), (this.errSmoothed = 0);
		}
		push(e, t, n, r, i, a) {
			let o = this.samples,
				s = o.length > 0 ? o[o.length - 1] : null,
				c = s ? Math.max(s.s + uHe, e) : e;
			o.push({ s: c, x: t, y: n, z: r, yaw: i, pitch: a }),
				o.length > dHe && o.shift(),
				(this.clockValid ||= ((this.clock = c - 500), !0));
		}
		sample(e, t) {
			let n = this.samples;
			if (!this.clockValid || n.length === 0) return !1;
			let r = n[n.length - 1].s,
				i = this.clock + e,
				a = r - 500 - i;
			if (a > mHe) (i = r - 500), (this.errSmoothed = 0);
			else {
				this.errSmoothed +=
					(a - this.errSmoothed) * (1 - Math.exp((-e / 1e3) * hHe));
				let t = this.errSmoothed * (1 - Math.exp((-e / 1e3) * fHe)),
					n = e * pHe;
				(i += Math.min(n, Math.max(-n, t))), i > r && (i = r);
			}
			for (this.clock = i; n.length >= 2 && n[1].s <= i; ) n.shift();
			let o = n[0],
				s = n.length > 1 ? n[1] : null;
			if (s && i > o.s) {
				let e = Math.min(1, (i - o.s) / (s.s - o.s)),
					n = s.x - o.x,
					r = s.y - o.y,
					a = s.z - o.z;
				if (n * n + r * r + a * a > 256) {
					let n = e < 0.5 ? o : s;
					(t.x = n.x),
						(t.y = n.y),
						(t.z = n.z),
						(t.yaw = n.yaw),
						(t.pitch = n.pitch);
				} else
					(t.x = o.x + n * e),
						(t.y = o.y + r * e),
						(t.z = o.z + a * e),
						(t.yaw = o.yaw + lJ(o.yaw, s.yaw) * e),
						(t.pitch = o.pitch + lJ(o.pitch, s.pitch) * e);
			} else
				(t.x = o.x),
					(t.y = o.y),
					(t.z = o.z),
					(t.yaw = o.yaw),
					(t.pitch = o.pitch);
			return !0;
		}
	},
	_He = 8192,
	vHe = new Set([
		`CPacketPlayerPosLook`,
		`CPacketPlayerPosition`,
		`CPacketPlayerReconciliation`,
		`CPacketPong`,
		`CPacketDisconnect`,
		`CPacketChangeServers`,
		`CPacketServerInfo`,
	]),
	yHe = new Set([
		`CPacketEntityPositionAndRotation`,
		`CPacketEntityRelativePositionAndRotation`,
	]),
	uJ = new (class {
		queue = [];
		targetId = null;
		draining = !1;
		flushRequested = !1;
		get active() {
			return this.targetId != null;
		}
		get queued() {
			return this.queue.length;
		}
		exempt(e, t) {
			return vHe.has(e) || (t != null && t === this.targetId && yHe.has(e));
		}
		enqueue(e, t = performance.now()) {
			this.queue.push({ arrival: t, run: e }),
				this.queue.length > _He && this.queue.shift().run();
		}
		pump(e = performance.now()) {
			this.queue.length !== 0 && this.drain(e);
		}
		begin(e) {
			this.targetId != null && this.targetId !== e && this.flushNow(),
				(this.targetId = e);
		}
		end() {
			this.targetId != null && ((this.targetId = null), this.flushNow());
		}
		drop() {
			(this.queue.length = 0),
				(this.targetId = null),
				(this.flushRequested = !1);
		}
		flushNow() {
			if (this.draining) {
				this.flushRequested = !0;
				return;
			}
			(this.flushRequested = !0), this.drain(0);
		}
		drain(e) {
			if (!this.draining) {
				this.draining = !0;
				try {
					for (
						;
						this.queue.length > 0 &&
						(this.flushRequested || this.queue[0].arrival + 500 <= e);
					)
						this.queue.shift().run();
				} finally {
					(this.draining = !1), (this.flushRequested = !1);
				}
			}
		}
	})(),
	dJ = sU,
	fJ = ``,
	bHe = 5,
	xHe = 25,
	pJ = null;
function SHe() {
	pJ?.();
}
function CHe() {
	try {
		let e = localStorage.getItem(`protocolPerm`);
		if (e != null) {
			let t = Number.parseInt(e, 10);
			if (Number.isInteger(t) && t >= 0 && t <= 2) return t;
		}
	} catch {}
	return 1;
}
function wHe() {
	let e = new Uint8Array(16);
	return (
		crypto.getRandomValues(e),
		Array.from(e, (e) => e.toString(16).padStart(2, `0`)).join(``)
	);
}

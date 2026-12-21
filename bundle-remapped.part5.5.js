function X5(e) {
	let t = M9e.exec(e)?.[1]?.toLowerCase();
	return t && A9e[t] && (t = A9e[t]), t && t in Y5 ? t : null;
}
var Z5 = new (class {
	slug = null;
	listeners = new Set();
	started = !1;
	start() {
		this.started ||
			typeof window > `u` ||
			((this.started = !0),
			(this.slug = X5(window.location.pathname)),
			window.addEventListener(`popstate`, () => this.syncFromUrl()));
	}
	syncFromUrl = () => {
		(this.slug = X5(window.location.pathname)),
			this.applyDocumentTitle(),
			this.emit();
	};
	applyDocumentTitle() {
		typeof document > `u` ||
			(document.title = this.slug ? Y5[this.slug].seoTitle : N9e);
	}
	subscribe = (e) => (
		this.start(), this.listeners.add(e), () => this.listeners.delete(e)
	);
	getSnapshot = () => (this.start(), this.slug);
	open(e) {
		if (!(e in Y5)) return;
		this.slug = e;
		let t = typeof window < `u` ? k1(window.location.pathname) : null,
			n = t ? `/${t}/game/${e}` : `/game/${e}`;
		typeof window < `u` &&
			window.location.pathname !== n &&
			(window.history.pushState({ modeDetail: e }, ``, n),
			this.applyDocumentTitle()),
			this.emit();
	}
	openByCatalogKey(e) {
		let t = Object.values(Y5).find((t) => t.catalogKey === e);
		return t ? (this.open(t.slug), !0) : !1;
	}
	close() {
		if (
			((this.slug = null), typeof window < `u` && X5(window.location.pathname))
		) {
			let e = k1(window.location.pathname);
			window.history.pushState({}, ``, e ? `/${e}` : `/`),
				this.applyDocumentTitle();
		}
		this.emit();
	}
	emit() {
		for (let e of this.listeners) e();
	}
})();
function P9e() {
	let [e, t] = (0, k.useState)(() => Z5.getSnapshot());
	return (
		(0, k.useEffect)(() => {
			let e = () => t(Z5.getSnapshot());
			return e(), Z5.subscribe(e);
		}, []),
		e
	);
}
var F9e = 5 * 6e4,
	I9e = 10 * 6e4,
	L9e = 1440 * 6e4,
	R9e = `followNudgeAskedV1`,
	z9e = `followNudgeLastAtV1`,
	Q5 = `followNudgePendingV1`,
	$5 = null;
function B9e(e, t) {
	$5 =
		e == null
			? null
			: { planetId: e, name: t ?? `this planet`, startedAt: Date.now() };
}
function V9e() {
	let e = $5;
	if ((($5 = null), !(!e || Date.now() - e.startedAt < F9e)))
		try {
			localStorage.setItem(
				Q5,
				JSON.stringify({ planetId: e.planetId, name: e.name, ts: Date.now() }),
			);
		} catch {}
}
function H9e() {
	try {
		let e = JSON.parse(localStorage.getItem(R9e) ?? `[]`);
		return Array.isArray(e) ? e.filter((e) => typeof e == `number`) : [];
	} catch {
		return [];
	}
}
function U9e(e) {
	try {
		let t = localStorage.getItem(Q5);
		if (!t) return null;
		let n = JSON.parse(t),
			r = typeof n.planetId == `number` ? n.planetId : null,
			i = typeof n.ts == `number` ? n.ts : 0;
		if (
			(localStorage.removeItem(Q5), r == null || Date.now() - i > I9e || e(r))
		)
			return null;
		let a = H9e();
		if (a.includes(r)) return null;
		let o = Number(localStorage.getItem(z9e)) || 0;
		return Date.now() - o < L9e
			? null
			: (localStorage.setItem(R9e, JSON.stringify([...a, r].slice(-100))),
				localStorage.setItem(z9e, String(Date.now())),
				{
					planetId: r,
					name: typeof n.name == `string` ? n.name : `this planet`,
				});
	} catch {
		return null;
	}
}
function W9e(e) {
	return (e ?? []).reduce(
		(e, t) => e + (t.isOwner === !1 ? 0 : (t.plays ?? 0)),
		0,
	);
}
function G9e(e) {
	return v0e(W9e(e));
}
function e7(e, t) {
	return Cee(e) || b0e(t);
}
function K9e(e, t, n) {
	let r = i6(e, n),
		i = i6(e, n, t),
		a = t ? t6.find((e) => e.tier === t) : null,
		o = i > r && a ? `Raised from ${r} by your ${a.label} status` : null,
		s = null;
	for (let r of t6) {
		if (n6(r.tier) <= n6(t)) continue;
		let a = i6(e, n, r.tier);
		if (a > i) {
			s = `Reach ${r.label} (${r.minPlays.toLocaleString()} plays) to unlock ${a}`;
			break;
		}
	}
	return { boosted: o, teaser: s };
}
function q9e(e) {
	return V0e(void 0, e);
}
function J9e(e) {
	return `${e.TICK_BUDGET_MS} ms / tick`;
}
function Y9e(e) {
	return `${e.MAX_SCRIPTS} scripts · ${H0e(e.MAX_SCRIPT_SOURCE_BYTES)} each · ${e.MAX_SCRIPT_BOTS} bots`;
}
function X9e(e, t) {
	let n = x0e(e);
	return !n || n.level <= t
		? null
		: {
				minRecentPlayers: n.minRecentPlayers,
				tickMs: q9e(n.level).TICK_BUDGET_MS,
			};
}
r6[r6.length - 1].level;
var t7 = new (class {
	state = { open: !1, tab: `quests` };
	listeners = new Set();
	open(e = `quests`) {
		(this.state = { open: !0, tab: e }), this.emit();
	}
	close() {
		this.state.open &&
			((this.state = { ...this.state, open: !1 }), this.emit());
	}
	getSnapshot = () => this.state;
	subscribe = (e) => (
		this.listeners.add(e),
		() => {
			this.listeners.delete(e);
		}
	);
	emit() {
		for (let e of this.listeners) e();
	}
})();
function Z9e() {
	let [e, t] = (0, k.useState)(t7.getSnapshot());
	return (0, k.useEffect)(() => t7.subscribe(() => t(t7.getSnapshot())), []), e;
}
var n7 = ({ rank: e }) => {
		let t = x(e);
		return (0, K.jsx)(w, {
			as: `span`,
			color: t,
			fontWeight: `bold`,
			textShadow: `0 0 8px ${t}`,
			mx: `0.5em`,
			children: e.toUpperCase(),
		});
	},
	r7 = RGe / 6e4,
	Q9e = ({ tier: e, available: t, claiming: n, onClaim: r }) => {
		let i = x(e.rank);
		return (0, K.jsxs)(q, {
			w: `full`,
			gap: 3,
			children: [
				(0, K.jsxs)(C, {
					flex: 1,
					position: `relative`,
					bg: F8,
					border: `thick`,
					h: `2.4em`,
					overflow: `hidden`,
					children: [
						(0, K.jsx)(C, {
							position: `absolute`,
							inset: 0,
							w: `${Math.min((t / e.nextCost) * 100, 100)}%`,
							bg: `${i}44`,
							transition: `width 0.3s`,
						}),
						(0, K.jsxs)(q, {
							position: `relative`,
							h: `full`,
							px: 3,
							justifyContent: `space-between`,
							children: [
								(0, K.jsxs)(q, {
									gap: 0,
									children: [
										(0, K.jsx)(n7, { rank: e.rank }),
										(0, K.jsxs)(w, {
											fontSize: D.caption,
											color: `whiteAlpha.700`,
											children: [
												30,
												` days`,
												e.timesClaimed > 0 ? ` · renews for ${e.renewal}` : ``,
											],
										}),
									],
								}),
								(0, K.jsxs)(w, {
									fontSize: D.caption,
									color: `whiteAlpha.900`,
									children: [Math.min(t, e.nextCost), `/`, e.nextCost],
								}),
							],
						}),
					],
				}),
				(0, K.jsx)(Wr, {
					w: `auto`,
					flexShrink: 0,
					whiteSpace: `nowrap`,
					colorScheme: `green`,
					disabled: !e.claimable || n,
					tooltip: e.claimable
						? `Spends ${e.nextCost} of your qualified referrals`
						: `${e.nextCost} unspent qualified referrals needed`,
					onClick: () => {
						e.claimable && !n && (Fr(), r(e.rank));
					},
					children: `Claim`,
				}),
			],
		});
	},
	$9e = ({ squad: e }) => {
		let t = e?.friends ?? 0,
			n = e?.network ?? 0;
		return (0, K.jsxs)(O, {
			gap: 2,
			w: `full`,
			alignItems: `stretch`,
			children: [
				(0, K.jsxs)(q, {
					justifyContent: `space-between`,
					children: [
						(0, K.jsxs)(w, {
							fontSize: D.body,
							fontWeight: `bold`,
							children: [`Friends you brought: `, t],
						}),
						(0, K.jsx)(Pr, {
							label: `Your friends plus the friends they brought`,
							"aria-label": `Friends of friends`,
							children: (0, K.jsxs)(w, {
								fontSize: D.caption,
								color: n >= 25 ? `yellow.300` : `whiteAlpha.700`,
								children: [`With their friends: `, n],
							}),
						}),
					],
				}),
				uee.map((e) => {
					let n = t >= e.friends;
					return (0, K.jsxs)(
						q,
						{
							w: `full`,
							gap: 3,
							children: [
								(0, K.jsxs)(C, {
									flex: 1,
									position: `relative`,
									bg: F8,
									border: `thick`,
									h: `2.4em`,
									overflow: `hidden`,
									children: [
										(0, K.jsx)(C, {
											position: `absolute`,
											inset: 0,
											w: `${Math.min((t / e.friends) * 100, 100)}%`,
											bg: `rgba(85, 255, 255, 0.27)`,
											transition: `width 0.3s`,
										}),
										(0, K.jsxs)(q, {
											position: `relative`,
											h: `full`,
											px: 3,
											justifyContent: `space-between`,
											children: [
												(0, K.jsx)(w, {
													fontSize: D.caption,
													children: e.label,
												}),
												(0, K.jsxs)(w, {
													fontSize: D.caption,
													color: `whiteAlpha.900`,
													children: [Math.min(t, e.friends), `/`, e.friends],
												}),
											],
										}),
									],
								}),
								(0, K.jsxs)(q, {
									color: n ? `green.300` : `whiteAlpha.500`,
									gap: 2,
									px: 2,
									flexShrink: 0,
									minW: `6em`,
									children: [
										(0, K.jsx)(S4, { size: 14 }),
										(0, K.jsx)(w, {
											fontSize: D.caption,
											children: n ? `Unlocked` : `Locked`,
										}),
									],
								}),
							],
						},
						e.key,
					);
				}),
			],
		});
	},
	eet = ({ active: e }) => {
		let { profile: t, updateProfile: n } = (0, k.useContext)(yQ),
			r = new URLSearchParams(window.location.search),
			[i, a] = k.useState(null),
			[o, s] = k.useState(!1),
			c = WX(),
			l = `${window.location.origin}/?invite=${t?.username}${c ? `&ref=${c}` : ``}`;
		r.get(`nggPlayUrl`) &&
			(l =
				r.get(`nggPlayUrl`) +
				`/?nggForwardParams=` +
				encodeURIComponent(`invite=${t?.username}`));
		let u = () =>
			We.userRequest(`/accounts/referrals`, {})
				.then(a)
				.catch(() => {
					$t({
						title: `Failed to load your referrals, please check back later.`,
					});
				});
		if (
			((0, k.useEffect)(() => {
				e && u();
			}, [e]),
			!t)
		)
			return (0, K.jsx)(w, {
				fontSize: D.caption,
				color: `whiteAlpha.700`,
				textAlign: `center`,
				py: 4,
				children: `Sign in to invite friends and earn ranks.`,
			});
		let d = (e) => {
				o ||
					(s(!0),
					We.userRequest(`/accounts/referrals/claim`, { rank: e })
						.then(
							(e) => (
								$t({ title: e.msg, status: e.success ? `success` : `error` }),
								e.success && n(),
								u()
							),
						)
						.catch(() => {
							$t({
								title: `Failed to claim your reward, please check back later.`,
							});
						})
						.finally(() => s(!1)));
			},
			f = i?.availableCount ?? 0,
			p =
				i?.tiers ??
				PX.map((e) => ({
					...e,
					timesClaimed: 0,
					nextCost: e.referrals,
					claimable: !1,
				}));
		return (0, K.jsxs)(O, {
			gap: 4,
			w: `full`,
			alignItems: `stretch`,
			children: [
				(0, K.jsx)($9e, { squad: i?.squad }),
				(0, K.jsxs)(w, {
					fontSize: D.body,
					textAlign: `center`,
					children: [
						FX.referrals,
						` friends`,
						(0, K.jsx)(n7, { rank: FX.rank }),
						(0, K.jsx)(`b`, { children: `forever` }),
						` — plus monthly`,
						(0, K.jsx)(n7, { rank: PX[0].rank }),
						`and`,
						(0, K.jsx)(n7, { rank: PX[1].rank }),
						`on top!`,
					],
				}),
				(0, K.jsxs)(w, {
					fontSize: D.caption,
					textAlign: `center`,
					color: `whiteAlpha.800`,
					children: [
						`Share your invite link — or any in-game `,
						(0, K.jsx)(`b`, { children: `Copy Invite` }),
						` link. A referral counts once your friend signs up (or saves their guest account) and plays at least `,
						(0, K.jsxs)(`b`, { children: [r7, ` minutes`] }),
						`. Every new friend who plays that long also earns you`,
						` `,
						(0, K.jsxs)(`b`, { children: [500, ` coins`] }),
						` (up to `,
						10,
						` a day), including friends you invite on CrazyGames. Fake accounts will be banned.`,
					],
				}),
				i?.rewards &&
					(i.rewards.rewardedCount > 0 || i.rewards.pendingCount > 0) &&
					(0, K.jsxs)(w, {
						fontSize: D.caption,
						textAlign: `center`,
						children: [
							`Earned `,
							(0, K.jsxs)(`b`, { children: [i.rewards.coinsPaid, ` coins`] }),
							` from `,
							i.rewards.rewardedCount,
							` invited`,
							` `,
							i.rewards.rewardedCount === 1 ? `friend` : `friends`,
							i.rewards.coinsHeld > 0 &&
								(0, K.jsxs)(K.Fragment, {
									children: [
										` (`,
										i.rewards.coinsHeld,
										` more once you save your account)`,
									],
								}),
							i.rewards.pendingCount > 0 &&
								(0, K.jsxs)(K.Fragment, {
									children: [
										`, `,
										i.rewards.pendingCount,
										` still playing toward it`,
									],
								}),
							`.`,
						],
					}),
				(0, K.jsxs)(q, {
					children: [
						(0, K.jsx)(j3, { value: l, disabled: !0 }),
						(0, K.jsx)(Pr, {
							label: `Copy to clipboard`,
							"aria-label": `Copy to clipboard`,
							children: (0, K.jsx)(Wr, {
								onClick: () => {
									K8(l);
								},
								w: `2.6em`,
								h: `2.6em`,
								p: 0,
								flexShrink: 0,
								children: (0, K.jsx)(D4, {}),
							}),
						}),
					],
				}),
				i?.activeRank &&
					(0, K.jsxs)(w, {
						fontSize: D.caption,
						textAlign: `center`,
						children: [
							`Active reward:`,
							(0, K.jsx)(n7, { rank: i.activeRank.rank }),
							`— renews `,
							new Date(i.activeRank.expiresAt).toLocaleDateString(),
							` if you have enough referrals`,
						],
					}),
				(0, K.jsxs)(O, {
					gap: 2,
					w: `full`,
					alignItems: `stretch`,
					children: [
						(0, K.jsxs)(q, {
							w: `full`,
							gap: 3,
							children: [
								(0, K.jsxs)(C, {
									flex: 1,
									position: `relative`,
									bg: F8,
									border: `thick`,
									h: `2.4em`,
									overflow: `hidden`,
									children: [
										(0, K.jsx)(C, {
											position: `absolute`,
											inset: 0,
											w: `${Math.min(((i?.qualifiedCount ?? 0) / FX.referrals) * 100, 100)}%`,
											bg: `${x(FX.rank)}44`,
											transition: `width 0.3s`,
										}),
										(0, K.jsxs)(q, {
											position: `relative`,
											h: `full`,
											px: 3,
											justifyContent: `space-between`,
											children: [
												(0, K.jsxs)(q, {
													gap: 0,
													children: [
														(0, K.jsx)(n7, { rank: FX.rank }),
														(0, K.jsx)(w, {
															fontSize: D.caption,
															color: `whiteAlpha.700`,
															children: `permanent`,
														}),
													],
												}),
												(0, K.jsxs)(w, {
													fontSize: D.caption,
													color: `whiteAlpha.900`,
													children: [
														Math.min(i?.qualifiedCount ?? 0, FX.referrals),
														`/`,
														FX.referrals,
													],
												}),
											],
										}),
									],
								}),
								(0, K.jsxs)(q, {
									color: i?.legend.earned ? `green.300` : `whiteAlpha.500`,
									gap: 2,
									px: 2,
									flexShrink: 0,
									minW: `6em`,
									children: [
										(0, K.jsx)(S4, { size: 14 }),
										(0, K.jsx)(w, {
											fontSize: D.caption,
											children: i?.legend.earned ? `Earned!` : `Not yet`,
										}),
									],
								}),
							],
						}),
						p.map((e) =>
							(0, K.jsx)(
								Q9e,
								{ tier: e, available: f, claiming: o, onClaim: d },
								e.rank,
							),
						),
					],
				}),
				(0, K.jsxs)(O, {
					gap: 1,
					w: `full`,
					alignItems: `stretch`,
					children: [
						(0, K.jsx)(w, {
							fontSize: D.body,
							fontWeight: `bold`,
							children: `Your referrals`,
						}),
						i != null &&
							i.referrals.length === 0 &&
							(0, K.jsx)(w, {
								fontSize: D.caption,
								color: `whiteAlpha.700`,
								children: `No referrals yet — share your link to get started!`,
							}),
						i == null &&
							(0, K.jsx)(w, {
								fontSize: D.caption,
								color: `whiteAlpha.700`,
								children: `Loading...`,
							}),
						(0, K.jsx)(C, {
							maxH: `10em`,
							overflowY: `auto`,
							children: i?.referrals.map((e, t) =>
								(0, K.jsxs)(
									q,
									{
										justifyContent: `space-between`,
										py: `0.15em`,
										children: [
											(0, K.jsx)(w, {
												fontSize: D.caption,
												children: e.username,
											}),
											e.qualified && e.duplicate
												? (0, K.jsx)(w, {
														fontSize: D.caption,
														color: `orange.300`,
														children: `Duplicate device — not counted`,
													})
												: e.qualified
													? (0, K.jsxs)(q, {
															gap: 2,
															color: `green.300`,
															children: [
																(0, K.jsx)(S4, { size: 12 }),
																(0, K.jsx)(w, {
																	fontSize: D.caption,
																	children: `Qualified`,
																}),
															],
														})
													: (0, K.jsxs)(w, {
															fontSize: D.caption,
															color: `whiteAlpha.700`,
															children: [
																Math.min(Math.floor(e.playtime / 6e4), r7),
																`/`,
																r7,
																` min played`,
															],
														}),
										],
									},
									t,
								),
							),
						}),
					],
				}),
			],
		});
	},
	tet = [`oitq`, `murder`, `blockhunt`, `blitzbuild`],
	i7 = 1440 * 60 * 1e3,
	net = Date.UTC(2026, 11, 16);
function ret(e = Date.now()) {
	let t = Math.floor((e - net) / i7),
		n = tet.length,
		r = net + t * i7;
	return { mode: tet[((t % n) + n) % n], startsAt: r, endsAt: r + i7 };
}
function iet() {
	return (0, k2.useFlag)(`weekly-special-off`) ? null : ret();
}
function aet(e, t) {
	return t == null ? e : { ...e, [t.mode]: !0 };
}
var oet = 4320 * 60 * 1e3,
	set = T6(
		() =>
			Jr(
				() => import(`./PlanetsModal-CxteZNWr.js`),
				__vite__mapDeps([
					12, 1, 2, 3, 4, 5, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
					24, 25, 26,
				]),
			),
		{ fallback: (0, K.jsx)(E6, {}) },
	),
	cet = T6(
		() =>
			Jr(
				() => import(`./PlanetSettingsModal-D4og7OJ-.js`).then((e) => e.n),
				__vite__mapDeps([
					22, 1, 3, 2, 4, 5, 9, 10, 14, 16, 23, 24, 19, 21, 18, 25,
				]),
			),
		{ fallback: (0, K.jsx)(E6, {}) },
	),
	uet = T6(() =>
		Jr(
			() => import(`./SandboxPlanetModal-C3BAf5yz.js`),
			__vite__mapDeps([
				27, 1, 2, 3, 4, 5, 9, 10, 13, 14, 15, 16, 17, 18, 19, 22, 23, 24, 21,
				25, 26,
			]),
		),
	),
	det = {
		label: `title.badge.hot`,
		bg: `linear-gradient(135deg, #ff8a00 0%, #ff3d2e 100%)`,
	},
	fet = {
		label: `title.badge.updated`,
		bg: `linear-gradient(135deg, #3ad07a 0%, #1f9d57 100%)`,
	},
	pet = {
		label: `title.badge.dailySpecial`,
		bg: `linear-gradient(135deg, #b46bff 0%, #6a3df0 100%)`,
	},
	met = {
		label: `title.badge.community`,
		bg: `linear-gradient(135deg, #7ed957 0%, #3f9e2f 100%)`,
	},
	a7 = (e, t, n = !1) => {
		if (n) return [pet];
		if (t) return [det];
		if (x7e(e)) return [fet];
	},
	het = [
		`creative`,
		`superflat`,
		`plots`,
		`oneblock`,
		`kitpvp`,
		`skywars`,
		`eggwars`,
		`duels_bridge`,
		`parkour`,
		`pvp`,
		`oitq`,
		`eggheist`,
		`safari`,
		`murder`,
		`blockhunt`,
		`blitzbuild`,
		`spleef`,
	],
	get = [`survival`, `eggwars`, `creative`],
	_et = [`kitpvp`, `spleef`, `skywars`, `pvp`, `duels_bridge`],
	o7 = [`survival`, `skyblock`, ...het],
	vet = `titleModeOrder`,
	yet = `titleRailSnapshot`,
	bet = 4e3,
	xet = 4320 * 60 * 1e3,
	Cet = 20,
	s7 = {
		recency: 1,
		friendsOnline: 0.5,
		live: 0.15,
		follow: 0.12,
		friendsRecent: 0.1,
		pop: 0.1,
	};
function c7(e, t) {
	let n = 0;
	return (
		e.lastJoinAt == null
			? e.recentRank != null && (n = 0.85 ** e.recentRank)
			: (n = 0.5 ** ((t - e.lastJoinAt) / xet)),
		s7.recency * n +
			(e.online ? s7.live : 0) +
			s7.pop * Math.min(1, (e.playerCount ?? 0) / Cet) +
			s7.friendsOnline * Math.min(1, (e.friendsOnline ?? 0) / 2) +
			s7.friendsRecent * Math.min(1, (e.friendsRecent ?? 0) / 3) +
			(e.followed ? s7.follow : 0)
	);
}
var l7 = new Set(),
	u7 = ({ railKey: e, children: t }) => {
		let n = (0, k.useRef)(null);
		return (
			(0, k.useEffect)(() => {
				if (l7.has(e)) return;
				let t = n.current;
				if (!t || typeof IntersectionObserver > `u`) return;
				let r = new IntersectionObserver(
					(t) => {
						t.some((e) => e.isIntersecting) &&
							!l7.has(e) &&
							(l7.add(e), GDe(e), r.disconnect());
					},
					{ threshold: 0 },
				);
				return r.observe(t), () => r.disconnect();
			}, [e]),
			(0, K.jsx)(C, { ref: n, children: t })
		);
	},
	d7 = ({ icon: e, label: t }) =>
		(0, K.jsxs)(q, {
			gap: `0.5em`,
			align: `center`,
			css: { "& svg": { width: `1.1em`, height: `1.1em` } },
			children: [
				e,
				(0, K.jsx)(w, {
					fontSize: D.small,
					letterSpacing: `0.08em`,
					textTransform: `uppercase`,
					color: `whiteAlpha.900`,
					css: { textShadow: `0 1px 3px rgba(0, 0, 0, 0.9)` },
					children: t,
				}),
			],
		}),
	f7 = ({ label: e, onClick: t }) =>
		(0, K.jsx)(C, {
			role: `button`,
			onClick: () => {
				Kr(), t();
			},
			px: `0.7em`,
			py: `0.25em`,
			bg: `rgba(0, 0, 0, 0.55)`,
			border: `1px solid rgba(255, 255, 255, 0.3)`,
			borderRadius: 6,
			fontSize: D.tiny,
			color: `whiteAlpha.900`,
			letterSpacing: `0.06em`,
			textTransform: `uppercase`,
			cursor: `pointer`,
			whiteSpace: `nowrap`,
			transition: `background 0.15s ease, border-color 0.15s ease`,
			_hover: {
				bg: `rgba(0, 0, 0, 0.8)`,
				background: `rgba(0, 0, 0, 0.8)`,
				borderColor: y5,
			},
			children: e,
		}),
	p7 = ({
		icon: e,
		title: t,
		subtitle: n,
		onClick: r,
		disabled: i,
		tooltip: a,
	}) => {
		let o = (0, K.jsxs)(O, {
			role: `button`,
			onClick: i ? void 0 : r,
			w: `full`,
			h: `full`,
			minH: [`4.2em`, `4.4em`, `4.6em`],
			gap: `0.3em`,
			align: `center`,
			justify: `center`,
			p: `0.6em`,
			layerStyle: `acrylic`,
			border: `thick`,
			borderRadius: 8,
			cursor: i ? `not-allowed` : `pointer`,
			opacity: i ? 0.5 : 1,
			transition: `background 0.15s ease, border-color 0.15s ease, transform 0.15s ease`,
			_hover: i
				? {}
				: {
						bg: `#545454`,
						background: `rgba(84, 84, 84, 0.6)`,
						borderColor: y5,
						transform: `translateY(-2px)`,
					},
			css: { "& svg": { width: `1.4em`, height: `1.4em` } },
			children: [
				e,
				(0, K.jsxs)(O, {
					gap: `0`,
					align: `center`,
					children: [
						(0, K.jsx)(w, {
							fontSize: D.small,
							lineHeight: 1.1,
							textAlign: `center`,
							children: t,
						}),
						n &&
							(0, K.jsx)(w, {
								fontSize: D.tiny,
								color: `whiteAlpha.700`,
								lineHeight: 1.1,
								textAlign: `center`,
								children: n,
							}),
					],
				}),
			],
		});
		return a ? (0, K.jsx)(Pr, { label: a, children: o }) : o;
	},
	wet = [`2.3em`],
	Tet = 130,
	Eet = `3.5em`,
	Det = 80,
	Oet = 640,
	ket = ({ dir: e, onClick: t, disabled: n }) =>
		(0, K.jsx)(C, {
			role: `button`,
			"aria-label": e === `left` ? `Previous page` : `Next page`,
			onClick: n ? void 0 : t,
			position: `absolute`,
			top: `50%`,
			...(e === `left` ? { left: 0 } : { right: 0 }),
			transform: `translate(${e === `left` ? `-` : ``}${Tet}%, -50%)`,
			zIndex: 2,
			display: `flex`,
			alignItems: `center`,
			justifyContent: `center`,
			w: wet,
			h: wet,
			bg: `surface.nested`,
			border: `thick`,
			borderRadius: 8,
			boxShadow: `0 0.3em 0.8em rgba(0,0,0,0.5)`,
			cursor: n ? `not-allowed` : `pointer`,
			opacity: n ? 0.35 : 1,
			transition: `background 0.15s ease, border-color 0.15s ease, transform 0.15s ease`,
			_hover: n ? {} : { bg: `surface.nestedHover`, borderColor: y5 },
			css: {
				"& svg": {
					width: `1.1em`,
					height: `1.1em`,
					transform: e === `left` ? `rotate(180deg)` : void 0,
				},
			},
			children: (0, K.jsx)(v4, { color: `white` }),
		}),
	Aet = ({ rows: e, children: t }) =>
		(0, K.jsx)(C, {
			display: `grid`,
			gridAutoFlow: `column`,
			gridTemplateRows: `repeat(${e}, auto)`,
			gridAutoColumns: `clamp(8.5em, 44%, 13em)`,
			gap: [`0.6em`, `0.7em`, `0.8em`],
			overflowX: `auto`,
			overflowY: `hidden`,
			pb: `0.3em`,
			css: {
				scrollSnapType: `x mandatory`,
				WebkitOverflowScrolling: `touch`,
				scrollbarWidth: `none`,
				"&::-webkit-scrollbar": { display: `none` },
				"& > *": { scrollSnapAlign: `start`, minWidth: 0 },
			},
			children: t,
		}),
	jet = () => {
		let e = y6(`(orientation: portrait), (max-width: ${Oet}px)`);
		return Q.isMobile && e;
	},
	Met = {
		base: `calc((100% - 0.6em) / 2)`,
		sm: `calc((100% - 1.4em) / 3)`,
		md: `calc((100% - 1.6em) / 3)`,
		lg: `calc((100% - 2.4em) / 4)`,
	},
	m7 = ({ icon: e, label: t, items: n, rows: r = 2, action: i }) => {
		let a = jet(),
			o = uS(Lr(2, 3, 4), { ssr: !1 }) ?? 2,
			s = o * r,
			c = Math.max(1, Math.ceil(n.length / s)),
			l = (0, k.useMemo)(() => {
				if (r <= 1) return n;
				let e = [];
				for (let t = 0; t < n.length; t += s) {
					let i = n.slice(t, t + s);
					for (let n = 0; n < o; n++)
						for (let a = 0; a < r; a++) {
							let r = a * o + n;
							e.push(
								r < i.length
									? i[r]
									: (0, K.jsx)(
											C,
											{ "aria-hidden": !0, visibility: `hidden` },
											`rail-pad-${t}-${n}-${a}`,
										),
							);
						}
				}
				return e;
			}, [n, o, r, s]),
			u = (0, k.useRef)(null),
			[d, f] = (0, k.useState)(0),
			[p, m] = (0, k.useState)(!0),
			[h, g] = (0, k.useState)(!1),
			_ = () => {
				let e = u.current;
				if (!e) return;
				let t = e.scrollWidth - e.clientWidth,
					n = e.scrollLeft >= t - 1;
				m(e.scrollLeft <= 1), g(n);
				let r =
					e.clientWidth > 0 ? Math.round(e.scrollLeft / e.clientWidth) : 0;
				f(Math.min(c - 1, n && t > 0 ? c - 1 : r));
			};
		(0, k.useEffect)(
			() => (
				_(),
				window.addEventListener(`resize`, _),
				() => window.removeEventListener(`resize`, _)
			),
			[n.length, o, c],
		);
		let v = (e) => {
			let t = u.current;
			t && (Kr(), t.scrollBy({ left: e * t.clientWidth, behavior: `smooth` }));
		};
		return (0, K.jsxs)(O, {
			align: `stretch`,
			gap: `0.7em`,
			children: [
				(0, K.jsxs)(q, {
					justify: `space-between`,
					align: `center`,
					children: [
						(0, K.jsxs)(q, {
							gap: `0.9em`,
							align: `center`,
							children: [(0, K.jsx)(d7, { icon: e, label: t }), i],
						}),
						!a &&
							c > 1 &&
							(0, K.jsxs)(w, {
								fontSize: D.tiny,
								color: `whiteAlpha.800`,
								letterSpacing: `0.04em`,
								css: { textShadow: `0 1px 3px rgba(0, 0, 0, 0.9)` },
								children: [Math.min(d, c - 1) + 1, ` / `, c],
							}),
					],
				}),
				a
					? (0, K.jsx)(Aet, { rows: r, children: n })
					: (0, K.jsxs)(C, {
							position: `relative`,
							children: [
								(0, K.jsx)(C, {
									ref: u,
									onScroll: _,
									display: `grid`,
									gridAutoFlow: `column`,
									gridTemplateRows: `repeat(${r}, auto)`,
									gridAutoColumns: Met,
									gap: [`0.6em`, `0.7em`, `0.8em`],
									overflowX: `auto`,
									overflowY: `hidden`,
									pt: `0.4em`,
									pb: `0.8em`,
									mt: `-0.4em`,
									mb: `-0.8em`,
									css: {
										scrollSnapType: `x mandatory`,
										WebkitOverflowScrolling: `touch`,
										scrollbarWidth: `none`,
										"&::-webkit-scrollbar": { display: `none` },
										"& > *": { scrollSnapAlign: `start`, minWidth: 0 },
									},
									children: l,
								}),
								c > 1 &&
									(0, K.jsx)(ket, {
										dir: `left`,
										onClick: () => v(-1),
										disabled: p,
									}),
								c > 1 &&
									(0, K.jsx)(ket, {
										dir: `right`,
										onClick: () => v(1),
										disabled: h,
									}),
							],
						}),
			],
		});
	},
	h7 = ({ icon: e, label: t, rows: n }) =>
		(0, K.jsxs)(O, {
			align: `stretch`,
			gap: `0.7em`,
			"aria-hidden": !0,
			css: { pointerEvents: `none` },
			children: [
				(0, K.jsx)(q, {
					justify: `space-between`,
					align: `center`,
					children: (0, K.jsx)(q, {
						gap: `0.9em`,
						align: `center`,
						children: (0, K.jsx)(d7, { icon: e, label: t }),
					}),
				}),
				(0, K.jsx)(C, {
					display: `grid`,
					gridAutoFlow: `column`,
					gridTemplateRows: `repeat(${n}, auto)`,
					gridAutoColumns: Met,
					gap: [`0.6em`, `0.7em`, `0.8em`],
					overflow: `hidden`,
					pt: `0.4em`,
					pb: `0.8em`,
					mt: `-0.4em`,
					mb: `-0.8em`,
					children: Array.from({ length: n * 5 }).map((e, t) =>
						(0, K.jsx)(
							C,
							{
								h: j5.full,
								border: `thick`,
								borderRadius: 8,
								layerStyle: `acrylic`,
								opacity: 0.5,
								css: { animation: `heartbeat 1.5s ease-in-out infinite` },
							},
							t,
						),
					),
				}),
			],
		}),
	g7 = (e) => ({
		id: e.liveServer ?? `world:${e.id}`,
		category: `planets`,
		playerCount: 0,
		maxPlayers: 0,
		worldName: e.name,
		gameMode: e.gameMode,
		worldType: e.type,
		timeAllocated: null,
		ownerUsername: e.ownerUsername ?? null,
		ownerRank: null,
		scriptingEnabled: null,
		alwaysStayOn: null,
		splashArtUrl: e.splashArtUrl ?? null,
		planetId: e.id,
	}),
	Net = L2(function () {
		let { t: e } = Rw(),
			t = (0, k.useContext)(Jj),
			{
				profile: n,
				hasAccount: r,
				loading: i,
				servers: a,
				modeTrending: o,
				modePlays: s,
				planets: c,
				planetsLoading: l,
				planetsRefresh: u,
				refreshServers: d,
				yourPlanets: f,
				refreshYourPlanets: p,
				followedPlanetIds: m,
				toggleFollowPlanet: h,
			} = (0, k.useContext)(yQ),
			g = Gz(),
			_ = n?.isGuest === !0,
			v = !n || _,
			y = Ar(),
			b = Ar(),
			[ee, te] = (0, k.useState)({ id: ``, displayName: `` }),
			[ne, re] = (0, k.useState)(null);
		(0, k.useEffect)(() => {
			if (!r || f == null) return;
			let e = new Set((c ?? []).map((e) => e.id)),
				t = U9e((t) => m.has(t) || e.has(t));
			t && re(t);
		}, [r, f]);
		let x = (0, k2.useFlag)(`referral`) && !Q.isCrazyGames,
			[ie, ae] = (0, k.useState)(
				() =>
					Date.now() -
						Number(localStorage.getItem(`referralPromoDismissedAt`) ?? 0) <
					oet,
			),
			{ startAuth: oe } = N6(),
			[se, ce] = (0, k.useState)(null);
		(0, k.useEffect)(() => {
			if (!r) {
				ce(null), f5.offer(null);
				return;
			}
			We.userRequest(`/creator/notices`, { persistDigest: !0 })
				.then((e) => {
					f5.offer(e.notices.find((e) => e.type === `digest`) ?? null),
						ce(e.notices.find((e) => e.type !== `digest`) ?? null);
				})
				.catch(() => {});
		}, [r]);
		let [le, ue] = (0, k.useState)(null);
		(0, k.useEffect)(() => {
			if (!r) {
				ue(null);
				return;
			}
			We.userRequest(`/badges/notices`, {})
				.then((e) => ue(e.notices[0] ?? null))
				.catch(() => {});
		}, [r]);
		let [fe, pe] = (0, k.useState)(null),
			me = (e) => {
				if (e.type === `milestone`) {
					let t = (c ?? []).find((t) => t.id === e.planetId);
					if (t) {
						pe(t);
						return;
					}
				}
				Ee(`stats`);
			},
			[he, ge] = (0, k.useState)([]),
			[_e, ve] = (0, k.useState)(!1);
		(0, k.useEffect)(() => {
			if (!r) {
				ge([]), ve(!1);
				return;
			}
			We.userRequest(`/planets/friends_playing`, {})
				.then((e) => ge(e.planets))
				.catch(() => {})
				.finally(() => ve(!0));
		}, [r]);
		let [ye, be] = (0, k.useState)([]);
		(0, k.useEffect)(() => {
			We.publicRequest(`/minigames/published`, void 0)
				.then((e) => be(e.minigames))
				.catch(() => {});
		}, []);
		let xe = $6e();
		(0, k.useEffect)(() => {
			set.preload().catch(() => {});
		}, []);
		let Se = Ar(),
			Ce = P9e(),
			we = Ce ? Y5[Ce] : null,
			Te = we ? P5[we.catalogKey] : null,
			Ee = (e) => p5.open(e);
		(0, k.useEffect)(() => {
			r && u();
		}, [r]),
			(0, k.useEffect)(() => {
				d(), p();
			}, [r]);
		let De = (0, k.useMemo)(() => {
				let e = (a ?? []).filter((e) => e.category === `planets`);
				return z8(
					!n || !n.rank ? e.filter((e) => e.playerCount < e.maxPlayers) : e,
				);
			}, [a, n?.rank]),
			Oe = De.length,
			ke = de(n?.rank) >= Le.LEVEL.admin.permLevel,
			Ae = (0, k.useMemo)(() => {
				let e = {};
				for (let t of a ?? [])
					t.modeKey && (e[t.modeKey] = (e[t.modeKey] ?? 0) + t.playerCount);
				return e;
			}, [a]),
			je = (e, t) => (ke ? I5(Ae, F5(e, t)) : void 0),
			Me = (e, t) => {
				let n = I5(s, F5(e, t));
				return n > 0 ? n : void 0;
			},
			Ne = (e) => {
				let t = j9e[e];
				return t ? `/game/${t}` : void 0;
			},
			Pe = (e, t) => {
				if (!ke) return;
				let n = J8[t];
				if (!n) return 0;
				let r = 0;
				for (let t of a ?? [])
					t.category === e && t.worldName?.includes(n) && (r += t.playerCount);
				return r;
			},
			Fe = (0, k.useMemo)(() => De.slice(0, 16), [De]),
			Ie = (0, k.useMemo)(() => {
				let e = new Set(Fe.slice(0, 8).map((e) => e.id));
				return l6e(
					De.filter((t) => t.risingRank != null && !e.has(t.id)),
				).slice(0, 8);
			}, [De, Fe]),
			Re = (0, k.useMemo)(() => zte() === `rows`, []),
			ze = (0, k.useMemo)(() => (Re ? k7e(De) : []), [Re, De]),
			Be = (0, k.useMemo)(
				() =>
					c?.length
						? c.reduce((e, t) =>
								new Date(t.lastLoad).getTime() > new Date(e.lastLoad).getTime()
									? t
									: e,
							)
						: null,
				[c],
			),
			Ve = iet(),
			He = aet(
				{
					skywars: (0, k2.useFlag)(`skywars`),
					spleef: (0, k2.useFlag)(`spleef`),
					kitpvp: (0, k2.useFlag)(`kitpvp`),
					pvp: (0, k2.useFlag)(`pvp`),
					eggwars: (0, k2.useFlag)(`eggwars`),
					eggwars2: (0, k2.useFlag)(`eggwars2`),
					eggwars3: (0, k2.useFlag)(`eggwars3`),
					eggwars4: (0, k2.useFlag)(`eggwars4`),
					duels_bridge: (0, k2.useFlag)(`duels_bridge`),
					oitq: (0, k2.useFlag)(`oitq`),
					eggheist: (0, k2.useFlag)(`eggheist`),
					safari: (0, k2.useFlag)(`safari`),
					blockhunt: (0, k2.useFlag)(`blockhunt`),
					murder: (0, k2.useFlag)(`murder`),
					blitzbuild: (0, k2.useFlag)(`blitzbuild`),
				},
				Ve,
			),
			Ue = B8e(),
			Ge = (e, t) =>
				t.subModes
					? !Ue || t.subModes.some((e) => !(e.key in He) || He[e.key])
					: !((Ue && e in He && !He[e]) || (t.create && !n?.verified)),
			Ke = (e) => e.subModes?.filter((e) => !Ue || !(e.key in He) || He[e.key]),
			qe = (e) => {
				Kr(),
					Q.maybeAutoFullscreen(),
					we &&
						Te?.subModeMinigameId &&
						(Z8(we.catalogKey),
						wX(`menu`, Je.current),
						t.queue(Te.subModeMinigameId, e.config));
			},
			Je = (0, k.useRef)(`popular_games`),
			Ye = (e, r, i = Je.current) => {
				if (((Je.current = i), r.subModes)) {
					Kr(), Z5.openByCatalogKey(e);
					return;
				}
				if ((Kr(), Q.maybeAutoFullscreen(), r.create)) {
					if (!n) {
						$t({
							description: `You must be logged in to join ${r.name}`,
							status: `error`,
						});
						return;
					}
					te({ id: e, displayName: r.name }), b.onOpen();
				} else
					r.select
						? (te({
								id: r.select.minigameId,
								displayName: r.name,
								variant: r.variant,
								image: r.image,
								catalogKey: e,
							}),
							y.onOpen())
						: r.queue == null
							? (Z8(e), wX(`menu`, i), t.connect(e))
							: (Z8(e),
								wX(`menu`, i),
								t.queue(r.queue.minigameId, r.queue.config));
			},
			Xe = (e) => {
				Kr(),
					Q.maybeAutoFullscreen(),
					wX(`menu`, `popular_games`),
					t.queue(`user`, { publishedId: e.publishedId, version: e.version });
			},
			Ze = (e, t, n = `popular_games`) => {
				if (((Je.current = n), Z5.openByCatalogKey(e))) {
					Kr();
					return;
				}
				Ye(e, t, n);
			},
			Qe = (n, r = `recent_rail`) => {
				if (
					(Q.maybeAutoFullscreen(), C6e(n), wX(`menu`, r), n.liveServer != null)
				) {
					t.connect(n.liveServer, !1, !1, { planet: { worldId: n.id } });
					return;
				}
				g(`/connecting/${e(`planet.connecting.loading`)}`),
					t.loadPlanet(n.id, n.accessControl);
			},
			$e = (e) => {
				Kr(),
					Q.maybeAutoFullscreen(),
					x6e({
						minigameId: e.minigameId,
						catalogKey: e.catalogKey,
						map: e.map,
						config: e.config,
						variantName: e.variantName,
					}),
					wX(`menu`, `recent_rail`),
					t.queue(e.minigameId, e.config);
			},
			et = (0, k.useRef)(null);
		if (et.current == null)
			try {
				let e = JSON.parse(localStorage.getItem(vet) ?? `null`);
				Array.isArray(e) &&
					e.every((e) => typeof e == `string`) &&
					(et.current = e);
			} catch {}
		let tt = (0, k.useRef)(null);
		if (tt.current == null)
			try {
				let e = JSON.parse(localStorage.getItem(yet) ?? `null`);
				tt.current = e && typeof e == `object` ? e : {};
			} catch {
				tt.current = {};
			}
		let nt = tt.current ?? {},
			rt = a != null && (!r || (f != null && _e && !l)),
			[it, at] = (0, k.useState)(!1);
		(0, k.useEffect)(() => {
			if (rt) {
				at(!0);
				return;
			}
			let e = setTimeout(() => at(!0), bet);
			return () => clearTimeout(e);
		}, [rt]),
			(0, k.useEffect)(() => {
				if (!o) return;
				let e = Object.keys(P5),
					t = (e) => I5(o, F5(e, P5[e])),
					n = (e) => I5(Ae, F5(e, P5[e])),
					r = Math.max(0, ...e.map(t)),
					i = Math.max(0, ...e.map(n)),
					a = (e) => c6e(t(e), n(e), r, i),
					s = (e) => {
						let t = o7.indexOf(e);
						return t === -1 ? o7.length : t;
					},
					c = e.sort((e, t) => a(t) - a(e) || s(e) - s(t));
				try {
					localStorage.setItem(vet, JSON.stringify(c));
				} catch {}
			}, [o, Ae]);
		let ot = (0, k.useMemo)(() => {
				let e = (et.current ?? o7).filter((e) => e in P5 && Ge(e, P5[e])),
					t = Object.keys(P5).filter((t) => Ge(t, P5[t]) && !e.includes(t));
				return [...e, ...t];
			}, [n?.verified, JSON.stringify(He), Ue]),
			st = (0, k.useMemo)(() => Ite(), []) === `features`,
			ct = (0, k.useMemo)(() => ine(), []),
			[lt, ut] = (0, k.useState)(!1),
			dt = (0, k.useMemo)(
				() =>
					ct
						? ene.filter((e) => ot.includes(e)).slice(0, 4)
						: st
							? get.filter((e) => ot.includes(e))
							: [],
				[ct, st, ot],
			),
			ft = (0, k.useMemo)(() => {
				let e = ot;
				if (Q.isMobile) {
					let t = e.filter((e) => P5[e]?.mobileFriendly),
						n = e.filter((e) => !P5[e]?.mobileFriendly);
					e = [...t, ...n];
				}
				let t = Ve?.mode;
				return (
					t != null && e.includes(t) && (e = [t, ...e.filter((e) => e !== t)]),
					!st && !ct
						? e
						: ((e = e.filter((e) => !dt.includes(e))),
							ct && !lt && (e = e.filter((e) => e === t || !oa.has(e))),
							[
								...e.filter((e) => e === t || !_et.includes(e)),
								...e.filter((e) => e !== t && _et.includes(e)),
							])
				);
			}, [ot, st, ct, lt, dt, Ve?.mode]),
			pt = ct ? ot.filter((e) => oa.has(e) && e !== Ve?.mode).length : 0,
			mt = s7e(),
			ht = (0, k.useMemo)(
				() => new Set(mt.flatMap((e) => (e.kind === `mode` ? [e.key] : []))),
				[mt],
			),
			gt = (0, k.useMemo)(
				() =>
					new Set(mt.flatMap((e) => (e.kind === `planet` ? [e.planetId] : []))),
				[mt],
			),
			_t = (e, t) => ({
				pinned: ht.has(e),
				onTogglePin: () => r7e({ kind: `mode`, key: e }, t.name),
			}),
			vt = (e) => e.planetId == null || !gt.has(e.planetId),
			yt = (0, k.useMemo)(
				() =>
					ft.reduce((e, t) => {
						let n = P5[t];
						return n ? e + I5(Ae, F5(t, n)) : e;
					}, 0),
				[ft, Ae],
			),
			bt = a != null && yt < Det;
		(0, k.useEffect)(() => {
			o &&
				S.info(
					`Title modes by popularity — Popular Games: ${ft
						.map((e) => {
							let t = F5(e, P5[e]);
							return `${e} (j${I5(o, t)}/p${I5(Ae, t)})`;
						})
						.join(`, `)}`,
				);
		}, [ft]);
		let xt = (0, k.useMemo)(() => {
				let e = new Map();
				for (let t of De)
					e.set(`id:${t.id}`, t),
						t.ownerUsername &&
							t.worldName &&
							e.set(`name:${t.ownerUsername}/${t.worldName}`, t);
				let t = new Map();
				for (let e of c ?? []) t.set(e.id, e);
				let n = new Set((f ?? []).map((e) => e.planetId)),
					r = Date.now(),
					i = new Map();
				for (let e of he)
					e.friendsOnline > 0 && i.set(e.planetId, e.friendsOnline);
				let a = [],
					o = (e, t, n) => a.push({ node: e, pid: t, score: n }),
					s = new Set();
				return (
					Y8().forEach((a, c) => {
						if (a.kind === `mode`) {
							let e = P5[a.id];
							e &&
								!e.select &&
								Ge(a.id, e) &&
								o(
									(0, K.jsx)(
										A5,
										{
											name: e.name,
											image: e.image,
											description: e.description,
											playerCount: je(a.id, e),
											plays: Me(a.id, e),
											variant: `grid`,
											onClick: () => Ye(a.id, e, `recent_rail`),
											..._t(a.id, e),
										},
										`mode:${a.id}`,
									),
									void 0,
									c7({ recentRank: c }, r),
								);
						} else if (a.kind === `map`) {
							let e = P5[a.catalogKey];
							if (e && Ge(a.catalogKey, e)) {
								let t =
									a.variantName && a.variantName !== e.name
										? `${e.name} · ${a.variantName}`
										: e.name;
								o(
									(0, K.jsx)(
										A5,
										{
											name: J8[a.map] ?? e.name,
											image: e.image,
											description: t,
											playerCount: Pe(a.minigameId, a.map),
											variant: `grid`,
											onClick: () => $e(a),
										},
										`map:${a.minigameId}:${a.map}`,
									),
									void 0,
									c7({ recentRank: c }, r),
								);
							}
						} else if (a.worldId != null) {
							let e = t.get(a.worldId),
								i = `world:${a.worldId}`;
							e &&
								!n.has(a.worldId) &&
								!s.has(i) &&
								(s.add(i),
								o(
									(0, K.jsx)(
										M5,
										{ server: g7(e), recent: !0, onClick: () => Qe(e) },
										i,
									),
									a.worldId,
									c7({ recentRank: c, online: !1, followed: !0 }, r),
								));
						} else {
							let t =
								(a.ownerUsername &&
									a.worldName &&
									e.get(`name:${a.ownerUsername}/${a.worldName}`)) ||
								e.get(`id:${a.id}`);
							if (
								t &&
								!s.has(t.id) &&
								!(t.planetId != null && n.has(t.planetId))
							) {
								s.add(t.id);
								let e = t.planetId == null ? 0 : (i.get(t.planetId) ?? 0);
								o(
									(0, K.jsx)(
										M5,
										{
											server: t,
											recent: !0,
											friendBadge: e > 0 ? { count: e, online: !0 } : void 0,
											joinSource: `recent_rail`,
										},
										`planet:${t.id}`,
									),
									t.planetId ?? void 0,
									c7(
										{
											recentRank: c,
											online: !0,
											playerCount: t.playerCount,
											friendsOnline: e,
										},
										r,
									),
								);
							}
						}
					}),
					a
				);
			}, [De, c, f, he, n?.verified, JSON.stringify(He), Ue, a, Ae, ke]),
			St = (0, k.useMemo)(() => {
				if (!f?.length) return [];
				let e = new Map();
				for (let t of a ?? [])
					t.category === `planets` &&
						t.planetId != null &&
						!e.has(t.planetId) &&
						e.set(t.planetId, t);
				let t = new Map((c ?? []).map((e) => [e.id, e])),
					n = new Map();
				for (let e of he)
					e.friendsOnline > 0 && n.set(e.planetId, e.friendsOnline);
				let r = Date.now();
				return f.map((i) => {
					let a = e.get(i.planetId),
						o = n.get(i.planetId) ?? 0;
					if (a)
						return {
							node: (0, K.jsx)(
								M5,
								{
									server: a,
									presence: o > 0 || a.dormant ? void 0 : `online`,
									friendBadge: o > 0 ? { count: o, online: !0 } : void 0,
									joinSource: `your_planets`,
								},
								`your:${i.planetId}`,
							),
							pid: i.planetId,
							score: c7(
								{
									lastJoinAt: i.lastJoinAt,
									online: !a.dormant,
									playerCount: a.playerCount,
									friendsOnline: o,
									followed: i.followed,
								},
								r,
							),
						};
					let s = t.get(i.planetId);
					if (s)
						return {
							node: (0, K.jsx)(
								M5,
								{ server: g7(s), onClick: () => Qe(s) },
								`your:${i.planetId}`,
							),
							pid: i.planetId,
							score: c7(
								{
									lastJoinAt: i.lastJoinAt,
									online: !1,
									friendsOnline: o,
									followed: i.followed,
								},
								r,
							),
						};
					let c = i.alwaysStayOn || i.anyoneCanOpen,
						l = c || ke;
					return {
						node: (0, K.jsx)(
							M5,
							{
								server: {
									id: `planet:${i.planetId}`,
									category: `planets`,
									playerCount: 0,
									maxPlayers: 0,
									worldName: i.name,
									gameMode: i.gameMode,
									worldType: i.worldType,
									timeAllocated: null,
									ownerUsername: i.ownerUsername,
									ownerRank: i.ownerRank,
									scriptingEnabled: null,
									alwaysStayOn: i.alwaysStayOn,
									splashArtUrl: i.splashArtUrl,
									dormant: l,
									planetId: i.planetId,
								},
								presence: c ? void 0 : `offline`,
								joinSource: `your_planets`,
								onClick: l
									? void 0
									: () =>
											$t({
												status: `info`,
												position: `top-right`,
												title: `This planet is offline right now — check back later!`,
											}),
							},
							`your:${i.planetId}`,
						),
						pid: i.planetId,
						score: c7(
							{
								lastJoinAt: i.lastJoinAt,
								online: !1,
								friendsOnline: o,
								followed: i.followed,
							},
							r,
						),
					};
				});
			}, [f, a, c, he, ke]),
			Ct = (0, k.useMemo)(() => {
				if (!he.length) return [];
				let e = new Set((f ?? []).map((e) => e.planetId)),
					t = new Map();
				for (let e of a ?? [])
					e.category === `planets` &&
						e.planetId != null &&
						!t.has(e.planetId) &&
						t.set(e.planetId, e);
				let n = Date.now();
				return he
					.filter((t) => !e.has(t.planetId))
					.map((e) => {
						let r = {
							count: Math.max(
								e.friendsOnline,
								e.friendsRecent,
								e.friendsFollowing,
							),
							online: e.friendsOnline > 0,
						};
						r.online && (r.count = e.friendsOnline);
						let i = t.get(e.planetId),
							a = c7(
								{
									online: !!i && !i.dormant,
									playerCount: i?.playerCount,
									friendsOnline: e.friendsOnline,
									friendsRecent: e.friendsRecent,
								},
								n,
							);
						if (i)
							return {
								node: (0, K.jsx)(
									M5,
									{
										server: i,
										friendBadge: r,
										friendNames: e.friendNames,
										joinSource: `friends_rail`,
									},
									`friends:${e.planetId}`,
								),
								pid: e.planetId,
								score: a,
							};
						let o = e.alwaysStayOn || e.anyoneCanOpen || ke;
						return {
							node: (0, K.jsx)(
								M5,
								{
									server: {
										id: `planet:${e.planetId}`,
										category: `planets`,
										playerCount: 0,
										maxPlayers: 0,
										worldName: e.name,
										gameMode: e.gameMode,
										worldType: e.worldType,
										timeAllocated: null,
										ownerUsername: e.ownerUsername,
										ownerRank: e.ownerRank,
										scriptingEnabled: null,
										alwaysStayOn: e.alwaysStayOn,
										splashArtUrl: e.splashArtUrl,
										dormant: o,
										planetId: e.planetId,
									},
									friendBadge: r,
									friendNames: e.friendNames,
									joinSource: `friends_rail`,
									onClick: o
										? void 0
										: () =>
												$t({
													status: `info`,
													position: `top-right`,
													title: `This planet is offline right now — check back later!`,
												}),
								},
								`friends:${e.planetId}`,
							),
							pid: e.planetId,
							score: a,
						};
					});
			}, [he, f, a, ke]),
			wt = (0, k.useMemo)(() => {
				let e = new Map(),
					t = [];
				for (let n of [...Ct, ...St, ...xt]) {
					if (n.pid == null) {
						t.push(n);
						continue;
					}
					let r = e.get(n.pid);
					(!r || n.score > r.score) && e.set(n.pid, n);
				}
				return [...e.values(), ...t]
					.sort((e, t) => t.score - e.score)
					.map((e) => e.node);
			}, [Ct, St, xt]);
		(0, k.useEffect)(() => {
			if (!it) return;
			let e = {
				jumpBackIn: wt.length > 0,
				rising: Ie.length > 0,
				topPlanets: Fe.length > 0,
			};
			try {
				localStorage.setItem(yet, JSON.stringify(e));
			} catch {}
		}, [it, wt, Ie, Fe]);
		let Tt = (() => {
				let e = new Map();
				for (let t of a ?? [])
					t.category === `planets` &&
						t.planetId != null &&
						!e.has(t.planetId) &&
						e.set(t.planetId, t);
				let t = new Map((c ?? []).map((e) => [e.id, e])),
					n = [];
				for (let r of mt) {
					if (r.kind === `mode`) {
						let e = P5[r.key];
						if (!e || !Ge(r.key, e)) continue;
						n.push(
							(0, K.jsx)(
								A5,
								{
									name: e.name,
									image: e.image,
									description: e.description,
									badges: a7(e, !1, r.key === Ve?.mode),
									playerCount: je(r.key, e),
									plays: Me(r.key, e),
									variant: `grid`,
									href: Ne(r.key),
									onClick: () => Ze(r.key, e, `pinned_rail`),
									..._t(r.key, e),
								},
								`pin:mode:${r.key}`,
							),
						);
						continue;
					}
					let i = `pin:planet:${r.planetId}`,
						o = e.get(r.planetId);
					if (o) {
						n.push((0, K.jsx)(M5, { server: o, joinSource: `pinned_rail` }, i));
						continue;
					}
					let s = t.get(r.planetId);
					if (s) {
						n.push((0, K.jsx)(M5, { server: g7(s), onClick: () => Qe(s) }, i));
						continue;
					}
					let c = a != null,
						l = !c || !!r.planet.alwaysStayOn || ke,
						u = {
							id: `planet:${r.planetId}`,
							category: `planets`,
							playerCount: 0,
							maxPlayers: 0,
							worldName: r.planet.worldName,
							gameMode: r.planet.gameMode,
							worldType: r.planet.worldType,
							timeAllocated: null,
							ownerUsername: r.planet.ownerUsername,
							ownerRank: r.planet.ownerRank,
							scriptingEnabled: null,
							alwaysStayOn: r.planet.alwaysStayOn,
							splashArtUrl: r.planet.splashArtUrl,
							dormant: l,
							planetId: r.planetId,
						};
					n.push(
						(0, K.jsx)(
							M5,
							{
								server: u,
								presence: c && !r.planet.alwaysStayOn ? `offline` : void 0,
								joinSource: `pinned_rail`,
								onClick: l
									? void 0
									: () =>
											$t({
												status: `info`,
												position: `top-right`,
												title: `This planet is offline right now — check back later!`,
											}),
							},
							i,
						),
					);
				}
				return n;
			})(),
			Et =
				Tt.length > 0 &&
				(0, K.jsx)(u7, {
					railKey: `pinned_rail`,
					children: (0, K.jsx)(m7, {
						icon: (0, K.jsx)(n3, { color: `#f2c84b`, size: `1.1em` }),
						label: e(`title.rail.pinned`),
						items: Tt,
						rows: 1,
					}),
				}),
			Dt = (0, K.jsx)(K.Fragment, {
				children:
					dt.length > 0 &&
					(0, K.jsx)(u7, {
						railKey: `featured`,
						children: (0, K.jsxs)(O, {
							align: `stretch`,
							gap: `0.7em`,
							children: [
								(0, K.jsx)(d7, {
									icon: (0, K.jsx)(t3, { color: `#ffd24a`, size: `1.1em` }),
									label: e(`title.rail.featured`),
								}),
								(0, K.jsx)(yw, {
									columns: Q.isMobile && dt.length > 3 ? 2 : dt.length,
									gap: [`0.5em`, `0.7em`, `0.8em`],
									children: dt.map((e, t) => {
										let n = P5[e];
										return (0, K.jsx)(
											A5,
											{
												name: n.name,
												image: n.image,
												description: Q.isMobile ? void 0 : n.description,
												badges: a7(n, t === 0, e === Ve?.mode),
												playerCount: je(e, n),
												plays: Me(e, n),
												variant: `featured`,
												href: Ne(e),
												onClick: () => Ze(e, n, `featured`),
												..._t(e, n),
											},
											e,
										);
									}),
								}),
							],
						}),
					}),
			}),
			Ot = (0, K.jsx)(K.Fragment, {
				children: (0, K.jsx)(u7, {
					railKey: `popular_games`,
					children: (0, K.jsx)(m7, {
						icon: (0, K.jsx)(E4, { color: `#9b8cff`, size: `1.1em` }),
						label: e(st || ct ? `title.rail.moreGames` : `title.rail.topGames`),
						action:
							pt > 0
								? (0, K.jsx)(f7, {
										label: lt
											? e(`title.rail.showFewerGames`)
											: e(`title.rail.showAllGames`, { count: pt }),
										onClick: () => ut((e) => !e),
									})
								: void 0,
						rows: bt ? 1 : 2,
						items: [
							...ft
								.filter((e) => !ht.has(e))
								.map((e) => {
									let t = P5[e];
									return (0, K.jsx)(
										A5,
										{
											name: t.name,
											image: t.image,
											description: t.description,
											badges: a7(t, !1, e === Ve?.mode),
											playerCount: je(e, t),
											plays: Me(e, t),
											variant: `grid`,
											href: Ne(e),
											onClick: () => Ze(e, t, `popular_games`),
											..._t(e, t),
										},
										e,
									);
								}),
							...ye.map((t) =>
								(0, K.jsx)(
									A5,
									{
										name: t.title,
										image:
											t.coverArtUrl ??
											i5({
												worldName: t.title,
												worldType: null,
												gameMode: null,
											}),
										description: `${t.ownerUsername ? e(`title.rail.byCreator`, { name: t.ownerUsername }) : e(`title.rail.communityGame`)}${t.plays > 0 ? ` · ${e(`title.playsCount`, { count: t.plays, formatted: t.plays >= 1e3 ? (t.plays / 1e3).toFixed(1) + `k` : String(t.plays) })}` : ``}`,
										badges: [met],
										playerCount: t.playerCount,
										variant: `grid`,
										onClick: () => Xe(t),
									},
									`published:${t.publishedId}`,
								),
							),
						],
					}),
				}),
			}),
			kt =
				!Re || !r || v || c == null
					? null
					: Be
						? (0, K.jsx)(
								u7,
								{
									railKey: `my_world`,
									children: (0, K.jsx)(M5, {
										server: g7(Be),
										tag: e(`title.rail.myWorld`),
										onClick: () => Qe(Be, `my_world`),
									}),
								},
								`my-world`,
							)
						: (0, K.jsx)(
								u7,
								{
									railKey: `my_world`,
									children: (0, K.jsx)(C, {
										h: j5.full,
										children: (0, K.jsx)(p7, {
											icon: (0, K.jsx)(J4, { color: `#5eead4` }),
											title: e(`title.rail.myWorld`),
											subtitle: e(`title.rail.myWorldCreate`),
											onClick: () => Ee(`create`),
										}),
									}),
								},
								`my-world`,
							),
			At =
				it &&
				ze.map((t) =>
					(0, K.jsx)(
						u7,
						{
							railKey: `genre_rail`,
							children: (0, K.jsx)(m7, {
								icon:
									t.key === `new`
										? (0, K.jsx)(t3, { color: `#ffd24a`, size: `1.1em` })
										: (0, K.jsx)(E4, { color: `#5eead4`, size: `1.1em` }),
								label: e(`title.genre.${t.key}`),
								rows: 1,
								items: t.servers.map((e) =>
									(0, K.jsx)(M5, { server: e, joinSource: `genre_rail` }, e.id),
								),
							}),
						},
						t.key,
					),
				),
			jt = (0, K.jsxs)(K.Fragment, {
				children: [
					it
						? Fe.length > 0 &&
							(0, K.jsx)(u7, {
								railKey: `top_rail`,
								children: (0, K.jsx)(m7, {
									icon: (0, K.jsx)(E3, { color: `#7ed1ff`, size: `1.1em` }),
									label: e(`title.rail.topCustomGames`),
									action: (0, K.jsxs)(q, {
										gap: `1em`,
										align: `center`,
										children: [
											(0, K.jsx)(f7, {
												label: e(`title.rail.joinWithCode`),
												onClick: Se.onOpen,
											}),
											(0, K.jsx)(f7, {
												label: e(`title.rail.browseAll`, { count: Oe }),
												onClick: () => Ee(`browse`),
											}),
										],
									}),
									items: [
										...(kt ? [kt] : []),
										...Fe.filter(vt)
											.filter((e) => !kt || Be == null || e.planetId !== Be.id)
											.map((e) =>
												(0, K.jsx)(
													M5,
													{ server: e, joinSource: `top_rail` },
													e.id,
												),
											),
									],
								}),
							})
						: nt.topPlanets &&
							(0, K.jsx)(h7, {
								icon: (0, K.jsx)(E3, { color: `#7ed1ff`, size: `1.1em` }),
								label: e(`title.rail.topCustomGames`),
								rows: 2,
							}),
					At,
				],
			});
		return (0, K.jsxs)(O, {
			align: `stretch`,
			gap: [`1.2em`, `1.4em`, `1.6em`],
			w: `full`,
			children: [
				(0, K.jsx)(S5, { isOpen: y.open, onClose: y.onClose, minigame: ee }),
				r &&
					(0, K.jsx)(uet, {
						isOpen: b.open,
						onClose: b.onClose,
						worldType: ee.id.toUpperCase(),
						displayName: ee.displayName,
					}),
				we &&
					(0, K.jsx)(O9e, {
						content: we,
						subModes: Te ? Ke(Te) : void 0,
						onPlaySubMode: qe,
						onClose: () => Z5.close(),
						onPlay: (e) => {
							let t = P5[e.catalogKey];
							t && Ye(e.catalogKey, t);
						},
					}),
				(0, K.jsx)(C, {
					display: { base: `none`, xl: `block` },
					children: (0, K.jsx)(y7e, {}),
				}),
				!ne && (0, K.jsx)(h7e, {}),
				ne &&
					(0, K.jsxs)(C, {
						position: `fixed`,
						bottom: `1rem`,
						right: `1rem`,
						zIndex: 40,
						maxW: `320px`,
						bg: `rgba(18, 18, 18, 0.97)`,
						border: `thick`,
						borderColor: `#ffd24a`,
						borderRadius: 8,
						boxShadow: `0 8px 24px rgba(0, 0, 0, 0.6)`,
						px: `1em`,
						py: `0.9em`,
						children: [
							(0, K.jsxs)(q, {
								gap: 2,
								mb: 1,
								align: `center`,
								children: [
									(0, K.jsx)(t3, { color: `#ffd24a`, size: `1.1em` }),
									(0, K.jsxs)(w, {
										fontWeight: `bold`,
										fontSize: `md`,
										lineClamp: 1,
										children: [
											`Enjoyed `,
											(0, K.jsx)(Pt, { data: ne.name, fontWeight: `bold` }),
											`?`,
										],
									}),
								],
							}),
							(0, K.jsx)(w, {
								fontSize: `sm`,
								color: `gray.300`,
								mb: 3,
								children: `Follow it and it'll be waiting for you in Your Planets — with a live "online now" badge.`,
							}),
							(0, K.jsxs)(q, {
								gap: 2,
								children: [
									(0, K.jsx)(Wr, {
										flex: 1,
										minH: `2.4em`,
										p: 2,
										fontSize: `sm`,
										bg: `#b8860b`,
										_hover: { bg: `#a0750a`, background: `#a0750a` },
										leftIcon: (0, K.jsx)(t3, {}),
										onClick: () => {
											h(ne.planetId), re(null);
										},
										children: `Follow`,
									}),
									(0, K.jsx)(Wr, {
										flex: 1,
										minH: `2.4em`,
										p: 2,
										fontSize: `sm`,
										onClick: () => re(null),
										children: `No thanks`,
									}),
								],
							}),
						],
					}),
				le &&
					(0, K.jsx)(C, {
						bg: `rgba(18, 18, 18, 0.9)`,
						border: `thick`,
						borderColor: H5[le.tier] ?? `#ffd24a`,
						borderRadius: 8,
						px: `1em`,
						py: `0.8em`,
						boxShadow: `0 4px 16px rgba(0, 0, 0, 0.45)`,
						children: (0, K.jsxs)(q, {
							justify: `space-between`,
							align: `center`,
							gap: 3,
							flexWrap: `wrap`,
							children: [
								(0, K.jsxs)(C, {
									minW: 0,
									flex: 1,
									children: [
										(0, K.jsxs)(w, {
											fontWeight: `bold`,
											fontSize: `md`,
											children: [`Badge Unlocked — `, le.title],
										}),
										(0, K.jsx)(w, {
											fontSize: `sm`,
											color: `gray.300`,
											children: le.description,
										}),
									],
								}),
								(0, K.jsxs)(q, {
									gap: 2,
									flexShrink: 0,
									children: [
										(0, K.jsx)(Wr, {
											minH: `2.2em`,
											p: 2,
											px: 3,
											fontSize: `sm`,
											bg: `#b8860b`,
											_hover: { bg: `#a0750a`, background: `#a0750a` },
											onClick: () => t7.open(`badges`),
											children: `View badges`,
										}),
										(0, K.jsx)(Wr, {
											minH: `2.2em`,
											p: 2,
											px: 3,
											fontSize: `sm`,
											bg: `#2f9e44`,
											_hover: { bg: `#2b8a3e`, background: `#2b8a3e` },
											onClick: () => ue(null),
											children: `Nice ✓`,
										}),
									],
								}),
							],
						}),
					}),
				se &&
					(0, K.jsx)(C, {
						bg: `rgba(18, 18, 18, 0.9)`,
						border: `thick`,
						borderColor: `#ffd24a`,
						borderRadius: 8,
						px: `1em`,
						py: `0.8em`,
						boxShadow: `0 4px 16px rgba(0, 0, 0, 0.45)`,
						children: (0, K.jsxs)(q, {
							justify: `space-between`,
							align: `center`,
							gap: 3,
							flexWrap: `wrap`,
							children: [
								(0, K.jsx)(C, {
									minW: 0,
									flex: 1,
									children:
										se.type === `tier`
											? (0, K.jsxs)(K.Fragment, {
													children: [
														(0, K.jsxs)(w, {
															fontWeight: `bold`,
															fontSize: `md`,
															children: [
																s5[se.tier]?.emoji ?? `🏆`,
																` You're now a`,
																` `,
																s5[se.tier]?.label ?? `top creator`,
																`!`,
															],
														}),
														(0, K.jsxs)(w, {
															fontSize: `sm`,
															color: `gray.300`,
															children: [
																`Your planets have `,
																se.totalPlays.toLocaleString(),
																` total plays — your badge now shows on all your worlds.`,
																(() => {
																	let e = i6(n?.rank, !1, se.tier),
																		t = i6(n?.rank, !1),
																		r = [];
																	return (
																		e > t &&
																			r.push(
																				`planets now hold up to ${e} players`,
																			),
																		e7(n?.rank, se.tier) &&
																			!e7(n?.rank, null) &&
																			r.push(`world backups`),
																		r.length > 0
																			? ` Unlocked: ${r.join(`, `)}.`
																			: ``
																	);
																})(),
															],
														}),
													],
												})
											: se.type === `milestone`
												? (0, K.jsxs)(K.Fragment, {
														children: [
															(0, K.jsxs)(w, {
																fontWeight: `bold`,
																fontSize: `md`,
																lineClamp: 2,
																children: [
																	se.kind === `first_players` && `🚀 `,
																	se.kind === `plays` && `🎉 `,
																	se.kind === `followers` && `⭐ `,
																	se.kind === `peak` && `🔥 `,
																	(0, K.jsx)(Pt, {
																		data: se.planetName,
																		fontWeight: `bold`,
																	}),
																	se.kind === `first_players` &&
																		` had its first visitors!`,
																	se.kind === `plays` &&
																		` hit ${se.value.toLocaleString()} plays!`,
																	se.kind === `followers` &&
																		(se.value === 1
																			? ` has its first follower!`
																			: ` now has ${se.value.toLocaleString()} followers!`),
																	se.kind === `peak` &&
																		` peaked at ${se.value} players at once!`,
																],
															}),
															se.returners != null &&
																se.returners > 0 &&
																(0, K.jsxs)(w, {
																	fontSize: `sm`,
																	color: `gray.300`,
																	children: [
																		se.returners.toLocaleString(),
																		` player`,
																		se.returners === 1 ? ` has` : `s have`,
																		` come back for more.`,
																	],
																}),
														],
													})
												: null,
								}),
								(0, K.jsxs)(q, {
									gap: 2,
									flexShrink: 0,
									children: [
										(0, K.jsx)(Wr, {
											minH: `2.2em`,
											p: 2,
											px: 3,
											fontSize: `sm`,
											bg: `#b8860b`,
											_hover: { bg: `#a0750a`, background: `#a0750a` },
											onClick: () => me(se),
											children: `View stats`,
										}),
										(0, K.jsx)(Wr, {
											minH: `2.2em`,
											p: 2,
											px: 3,
											fontSize: `sm`,
											bg: `#2f9e44`,
											_hover: { bg: `#2b8a3e`, background: `#2b8a3e` },
											onClick: () => ce(null),
											children: `Nice ✓`,
										}),
									],
								}),
							],
						}),
					}),
				x &&
					!ie &&
					(0, K.jsx)(C, {
						bg: `rgba(18, 18, 18, 0.9)`,
						border: `thick`,
						borderColor: `#ffb54d`,
						borderRadius: 8,
						px: `1em`,
						py: `0.8em`,
						boxShadow: `0 4px 16px rgba(0, 0, 0, 0.45)`,
						children: (0, K.jsxs)(q, {
							justify: `space-between`,
							align: `center`,
							gap: 3,
							flexWrap: `wrap`,
							children: [
								(0, K.jsxs)(C, {
									minW: 0,
									flex: 1,
									children: [
										(0, K.jsx)(w, {
											fontWeight: `bold`,
											fontSize: `md`,
											children: e(`title.referral.promo`),
										}),
										(0, K.jsx)(w, {
											fontSize: `sm`,
											color: `gray.300`,
											children: (0, K.jsx)(Lw, {
												i18nKey: `title.referral.milestone`,
												values: { count: FX.referrals },
												components: {
													legend: (0, K.jsx)(n7, { rank: FX.rank }),
													tier1: (0, K.jsx)(n7, { rank: PX[0].rank }),
													tier2: (0, K.jsx)(n7, { rank: PX[1].rank }),
												},
											}),
										}),
									],
								}),
								(0, K.jsxs)(q, {
									gap: 2,
									flexShrink: 0,
									children: [
										(0, K.jsx)(Wr, {
											w: `auto`,
											flexShrink: 0,
											whiteSpace: `nowrap`,
											minH: `2.2em`,
											p: 2,
											px: 3,
											fontSize: `sm`,
											bg: `#2f9e44`,
											_hover: { bg: `#2b8a3e`, background: `#2b8a3e` },
											onClick: () => {
												n ? t7.open(`referrals`) : oe(`signup`);
											},
											children: e(
												n
													? `title.referral.invite`
													: `title.referral.signInToInvite`,
											),
										}),
										(0, K.jsx)(Wr, {
											w: `auto`,
											flexShrink: 0,
											whiteSpace: `nowrap`,
											minH: `2.2em`,
											minW: `2.2em`,
											p: 2,
											px: 3,
											fontSize: `sm`,
											onClick: () => {
												localStorage.setItem(
													`referralPromoDismissedAt`,
													String(Date.now()),
												),
													ae(!0);
											},
											children: `✕`,
										}),
									],
								}),
							],
						}),
					}),
				Et,
				it
					? wt.length > 0 &&
						(0, K.jsx)(u7, {
							railKey: `jump_back_in`,
							children: (0, K.jsx)(m7, {
								icon: (0, K.jsx)(p3, { color: `#c89bff`, size: `1.1em` }),
								label: e(`title.rail.jumpBackIn`),
								items: wt,
								rows: 1,
							}),
						})
					: nt.jumpBackIn &&
						(0, K.jsx)(h7, {
							icon: (0, K.jsx)(p3, { color: `#c89bff`, size: `1.1em` }),
							label: e(`title.rail.jumpBackIn`),
							rows: 1,
						}),
				ct
					? Q.isMobile
						? (0, K.jsxs)(K.Fragment, { children: [Dt, jt, Ot] })
						: (0, K.jsxs)(K.Fragment, { children: [jt, Dt, Ot] })
					: st
						? (0, K.jsxs)(K.Fragment, { children: [Dt, jt, Ot] })
						: (0, K.jsxs)(K.Fragment, { children: [Ot, jt] }),
				it
					? Ie.length > 0 &&
						(0, K.jsx)(u7, {
							railKey: `rising_rail`,
							children: (0, K.jsx)(m7, {
								icon: (0, K.jsx)(F4, { color: `#ff7849`, size: `1.1em` }),
								label: e(`title.rail.rising`),
								rows: 1,
								items: Ie.filter(vt).map((e) =>
									(0, K.jsx)(
										M5,
										{ server: e, joinSource: `rising_rail` },
										e.id,
									),
								),
							}),
						})
					: nt.rising &&
						(0, K.jsx)(h7, {
							icon: (0, K.jsx)(F4, { color: `#ff7849`, size: `1.1em` }),
							label: e(`title.rail.rising`),
							rows: 1,
						}),
				r &&
					!v &&
					(0, K.jsxs)(O, {
						align: `stretch`,
						gap: `0.7em`,
						children: [
							(0, K.jsx)(d7, {
								icon: (0, K.jsx)(J4, { color: `#7ed957`, size: `1.1em` }),
								label: e(`title.rail.createYourOwn`),
							}),
							(0, K.jsxs)(yw, {
								columns: 4,
								gap: [`0.6em`, `0.7em`, `0.8em`],
								children: [
									(0, K.jsx)(p7, {
										icon: (0, K.jsx)(J4, { color: `#7ed957` }),
										title: e(`quicklaunch.create`),
										subtitle: e(`title.rail.buildANewWorld`),
										onClick: () => Ee(`create`),
										tooltip: e(`quicklaunch.createTooltip`),
									}),
									(0, K.jsx)(p7, {
										icon: (0, K.jsx)(E3, { color: `#ffd24a` }),
										title: e(`title.rail.myPlanets`),
										subtitle:
											c == null
												? void 0
												: e(`title.rail.worldsCount`, { count: c.length }),
										onClick: () => Ee(`load`),
									}),
								],
							}),
						],
					}),
				xe.open &&
					(0, K.jsx)(set, {
						isOpen: xe.open,
						onClose: () => p5.close(),
						initialTab: xe.tab,
					}),
				fe &&
					(0, K.jsx)(cet, {
						world: fe,
						isOpen: !0,
						onClose: () => pe(null),
						initialTab: `stats`,
					}),
				Se.open && (0, K.jsx)(H8e, { isOpen: Se.open, onClose: Se.onClose }),
			],
		});
	}),
	Pet = ({ setShowUpdatePopup: e }) => (0, K.jsx)(K.Fragment, {}),
	_7 = { minigameId: `survival`, config: { difficulty: `normal` } },
	Fet = ({ onClose: e }) => {
		let t = (0, k.useContext)(Jj),
			[n, r] = (0, k.useState)(!0),
			i = () => {
				r(!1), e();
			};
		return (0, K.jsx)(m4, {
			isOpen: n,
			onClose: i,
			icon: (0, K.jsx)(L4, {}),
			accent: `#4caf50`,
			title: `Welcome to Miniblox!`,
			subtitle: `Free block survival with players online right now. No download, no sign-up.`,
			children: (0, K.jsxs)(O, {
				gap: 3,
				w: `full`,
				children: [
					(0, K.jsx)(Wr, {
						colorScheme: `green`,
						w: `full`,
						fontSize: D.subheading,
						py: `0.7em`,
						onClick: () => {
							Kr(),
								Q.maybeAutoFullscreen(),
								w6e({
									minigameId: _7.minigameId,
									catalogKey: `survival`,
									variantKey: `normal`,
									variantName: `Normal`,
									config: { ..._7.config },
								}),
								wX(`instant_mp`),
								i(),
								t.queue(_7.minigameId, { ..._7.config });
						},
						children: `Play now`,
					}),
					(0, K.jsx)(Wr, {
						variant: `ghost`,
						w: `full`,
						onClick: i,
						children: `Browse all games`,
					}),
					(0, K.jsx)(w, {
						fontSize: D.caption,
						color: `whiteAlpha.600`,
						textAlign: `center`,
						children: `You can switch to EggWars, Skywars, Creative and more any time from the menu.`,
					}),
				],
			}),
		});
	},
	Iet = `/textures/lootchest/0001.webp`,
	Let = T6(() =>
		Jr(
			() => import(`./AccountAvatarHead-D_-Njpyl.js`),
			__vite__mapDeps([28, 1, 2, 3, 4, 5]),
		),
	);
function Ret() {
	let [e, t] = k.useState(() => Y.menuTexturesLoaded);
	return (
		k.useEffect(() => {
			if (e) return;
			let n = !1;
			return (
				Y.ensureMenuTextures().then(() => {
					n || t(!0);
				}),
				() => {
					n = !0;
				}
			);
		}, [e]),
		e
	);
}
var v7 = (e) => {
		let t = k.useContext(yQ),
			n = e.profile ?? t.profile,
			r = Ret(),
			i = Let.useLoaded(r),
			a = (0, K.jsx)(i8, {
				skin: n?.cosmetics?.skin,
				uuid: n?.uuid,
				size: `${e.size}px`,
			});
		return !r || !i ? a : (0, K.jsx)(Let, { ...e });
	},
	zet = ({ icon: e, value: t, tooltip: n, onClick: r }) => {
		let i = (0, K.jsxs)(q, {
			gap: `0.4em`,
			align: `center`,
			px: `0.7em`,
			py: `0.4em`,
			w: `full`,
			justify: `center`,
			children: [
				e,
				(0, K.jsx)(w, { fontSize: D.small, children: t.toLocaleString() }),
			],
		});
		return (0, K.jsx)(C, {
			flex: 1,
			minW: 0,
			bg: `#0f1017`,
			border: `2px solid`,
			borderColor: `whiteAlpha.200`,
			borderRadius: 0,
			cursor: r ? `pointer` : `default`,
			transition: `background 0.12s`,
			_hover: r ? { bg: `#1b1c26` } : void 0,
			role: r ? `button` : void 0,
			onClick: r,
			children: (0, K.jsx)(Pr, {
				label: n,
				shouldWrapChildren: !0,
				children: i,
			}),
		});
	},
	Bet = () =>
		(0, K.jsx)(C, {
			position: `relative`,
			w: `1.5em`,
			h: `1.5em`,
			overflow: `hidden`,
			flexShrink: 0,
			children: (0, K.jsx)(nw, {
				src: Iet,
				alt: `lootboxes`,
				position: `absolute`,
				w: `2.25em`,
				h: `2.25em`,
				maxW: `none`,
				left: `-0.4em`,
				top: `-0.71em`,
				css: { imageRendering: `pixelated` },
			}),
		}),
	Vet = ({ value: e, onClick: t }) =>
		(0, K.jsx)(zet, {
			icon: (0, K.jsx)(Bet, {}),
			value: e,
			tooltip: `Lootboxes`,
			onClick: t,
		}),
	Het = ({ value: e, onClick: t }) =>
		(0, K.jsx)(zet, {
			icon: (0, K.jsx)(Z6, {
				src: L6,
				alt: `coins`,
				width: `1.5em`,
				height: `1.5em`,
			}),
			value: e,
			tooltip: `Coins`,
			onClick: t,
		}),
	y7 = [
		{
			min: 7,
			label: `On fire`,
			border: `#ff9d3c`,
			glow: `rgba(255,140,0,0.85)`,
			text: `orange.100`,
			filter: `drop-shadow(0 0 3px rgba(255,140,0,0.9))`,
			speed: `2.8s`,
		},
		{
			min: 14,
			label: `Blazing`,
			border: `#ffce3c`,
			glow: `rgba(255,190,0,0.9)`,
			text: `yellow.100`,
			filter: `drop-shadow(0 0 4px rgba(255,180,0,1)) saturate(1.3)`,
			speed: `2.2s`,
		},
		{
			min: 21,
			label: `Inferno`,
			border: `#ff5a2c`,
			glow: `rgba(255,70,0,0.95)`,
			text: `red.100`,
			filter: `drop-shadow(0 0 5px rgba(255,70,0,1)) saturate(1.5)`,
			speed: `1.7s`,
		},
		{
			min: 28,
			label: `Blue flame`,
			border: `#4cc3ff`,
			glow: `rgba(70,150,255,0.95)`,
			text: `blue.100`,
			filter: `drop-shadow(0 0 6px rgba(70,150,255,1)) hue-rotate(180deg) saturate(1.5)`,
			speed: `1.4s`,
		},
	];
function Uet(e) {
	for (let t = y7.length - 1; t >= 0; t--) if (e >= y7[t].min) return y7[t];
	return null;
}
var Wet = ({ streak: e, onClick: t }) => {
		if (e <= 0) return null;
		let n = Uet(e);
		return (0, K.jsxs)(q, {
			position: `absolute`,
			top: `-0.35em`,
			right: `-0.35em`,
			gap: `0.15em`,
			bg: `#13131c`,
			border: `3px solid`,
			borderColor: n ? n.border : `orange.400`,
			borderRadius: 6,
			minW: `1.6em`,
			px: `0.25em`,
			lineHeight: 1.2,
			align: `center`,
			justify: `center`,
			title: `${e}-day login streak${n ? ` • ${n.label}` : ``}`,
			cursor: t ? `pointer` : void 0,
			css: n
				? {
						"--shiny-glow": n.glow,
						animation: `glow ${n.speed} ease-in-out infinite`,
					}
				: void 0,
			onClick: t
				? (e) => {
						e.stopPropagation(), t();
					}
				: void 0,
			children: [
				(0, K.jsx)(Z6, {
					src: a8,
					alt: `login streak`,
					width: `0.9em`,
					height: `0.9em`,
					sx: n ? { filter: n.filter } : void 0,
				}),
				(0, K.jsx)(w, {
					fontSize: D.tiny,
					color: n ? n.text : void 0,
					children: e,
				}),
			],
		});
	},
	Get = (e) => 1 - (1 - e) ** 4;
function Ket(e, t, n = !0, r = !0) {
	let i = (0, k.useRef)([]);
	i.current.length !== e.length &&
		(i.current = e.map((e, t) => (t < i.current.length ? i.current[t] : 0)));
	let [a, o] = (0, k.useState)(() =>
		e.map((e, t) => (e.initial === void 0 ? i.current[t] : e.initial)),
	);
	return (
		(0, k.useEffect)(() => {
			let a = null,
				s = e.map((e, t) => i.current[t]),
				c = e.map((e) => e.target),
				l = (t) =>
					e.map((e, n) => {
						let r = s[n] + (c[n] - s[n]) * t;
						return e.round ? Math.floor(r) : r;
					}),
				u = (e) => {
					a ||= e;
					let n = e - a;
					o(l(Get(Math.min(n / t, 1)))),
						n < t
							? requestAnimationFrame(u)
							: (o(c.slice()), r || (i.current = c.slice()));
				};
			return (
				n && requestAnimationFrame(u),
				r && (i.current = c.slice()),
				() => {
					a = null;
				}
			);
		}, [e.map((e) => `${e.target}:${+!!e.round}`).join(`|`), t, n, r]),
		a
	);
}
function qet(e, t, n = !0) {
	return Ket([{ target: e, round: !0 }], t, n)[0];
}
var Jet = ({
		profile: e,
		barHeight: t = `2em`,
		textSize: n = D.body,
		maxW: r = `40em`,
	}) => {
		let i =
				e.totalXpToNextLevel > 0
					? (1 - e.neededXpToNextLevel / e.totalXpToNextLevel) * 100
					: 100,
			[a, o] = Ket(
				[
					{ target: e.totalXpToNextLevel - e.neededXpToNextLevel, round: !0 },
					{ target: i, round: !1, initial: i },
				],
				2e3,
				!0,
				!1,
			);
		return (0, K.jsx)(q, {
			w: `full`,
			fontSize: n,
			children: (0, K.jsxs)(nS, {
				w: `full`,
				maxW: r,
				children: [
					(0, K.jsx)(tw, {
						gridRow: 1,
						gridColumn: 1,
						zIndex: 1,
						alignSelf: `center`,
						children:
							e.totalXpToNextLevel > 0
								? (0, K.jsxs)(w, {
										fontSize: n,
										w: `full`,
										textAlign: `center`,
										lineHeight: 1,
										children: [
											a.toLocaleString(),
											` / `,
											e.totalXpToNextLevel.toLocaleString(),
										],
									})
								: (0, K.jsx)(w, {
										fontSize: n,
										w: `full`,
										textAlign: `center`,
										lineHeight: 1,
										children: `Max Level`,
									}),
					}),
					(0, K.jsx)(tw, {
						gridRow: 1,
						gridColumn: 1,
						children: (0, K.jsx)(fw, {
							colorPalette: `blue`,
							value: o,
							w: `full`,
							h: t,
							border: `3px black solid`,
							children: (0, K.jsx)(pw, {
								h: `full`,
								w: `full`,
								bg: `gray.600`,
								children: (0, K.jsx)(mw, {}),
							}),
						}),
					}),
				],
			}),
		});
	},
	Yet = [
		{
			icon: w3,
			titleKey: `title.account.benefit.saveProgress`,
			descKey: `title.account.benefit.saveProgressDesc`,
		},
		{
			icon: R4,
			titleKey: `title.account.benefit.dailyRewards`,
			descKey: `title.account.benefit.dailyRewardsDesc`,
		},
		{
			icon: u3,
			titleKey: `title.account.benefit.friends`,
			descKey: `title.account.benefit.friendsDesc`,
		},
		{
			icon: o3,
			titleKey: `title.account.benefit.cosmetics`,
			descKey: `title.account.benefit.cosmeticsDesc`,
		},
		{
			icon: A4,
			titleKey: `title.account.benefit.crossDevice`,
			descKey: `title.account.benefit.crossDeviceDesc`,
		},
	],
	b7 = { animation: `heartbeat 1.5s ease-in-out infinite` },
	Xet = L2(function ({
		onOpenProfile: e,
		onOpenShop: t,
		onOpenDailyBonus: n,
		onOpenBadges: r,
	}) {
		let { t: i } = Rw(),
			a = Gz(),
			{ loading: o, error: s, profile: c, signout: l } = k.useContext(yQ),
			u = qet(c ? c.coins : 0, 3500, !!c),
			{ startAuth: d, busy: p } = N6(),
			m = (0, k.useMemo)(() => {
				let e = new eI();
				return (
					e.setUsername(xa()),
					(e.cosmetics.skin = Math.random() > 0.5 ? `alice` : `bob`),
					(e.uuid = `guest-${e.username}`),
					e
				);
			}, []),
			[h, g] = (0, k.useState)(null),
			_ = (0, k.useRef)(null),
			v = (0, k.useCallback)((e) => {
				if ((_.current?.disconnect(), !e)) return;
				let t = () => g(e.offsetHeight);
				t(),
					!(typeof ResizeObserver > `u`) &&
						((_.current = new ResizeObserver(t)), _.current.observe(e));
			}, []);
		if (Q.isPoki) return null;
		let y = c?.isGuest === !0,
			b = (0, K.jsxs)(O, {
				gap: `0.4em`,
				align: `stretch`,
				children: [
					(0, K.jsx)(Wr, {
						h: `2.1em`,
						minH: 0,
						py: `0.2em`,
						w: `full`,
						fontSize: D.small,
						whiteSpace: `nowrap`,
						loading: p,
						onClick: () => d(`signin`),
						leftIcon: (0, K.jsx)($4, { size: `1em` }),
						children: i(`title.account.login`),
					}),
					(0, K.jsx)(Wr, {
						h: `2.1em`,
						minH: 0,
						py: `0.2em`,
						w: `full`,
						fontSize: D.small,
						whiteSpace: `nowrap`,
						colorScheme: `green`,
						loading: p,
						onClick: () => d(`signup`),
						leftIcon: (0, K.jsx)(c3, { size: `1em` }),
						children: i(`title.account.createAccount`),
					}),
				],
			}),
			ee = (0, K.jsx)(x5, {
				p: `1em`,
				w: `full`,
				display: { base: `none`, xl: `block` },
				children: (0, K.jsxs)(O, {
					align: `stretch`,
					gap: `0.7em`,
					children: [
						(0, K.jsx)(w, {
							fontSize: D.small,
							fontWeight: `bold`,
							letterSpacing: `0.04em`,
							color: `whiteAlpha.900`,
							children: i(`title.account.whyCreate`),
						}),
						Yet.map(({ icon: e, titleKey: t, descKey: n }) =>
							(0, K.jsxs)(
								q,
								{
									gap: `0.7em`,
									align: `center`,
									children: [
										(0, K.jsx)(C, {
											flexShrink: 0,
											w: `1.8em`,
											display: `flex`,
											alignItems: `center`,
											justifyContent: `center`,
											children: (0, K.jsx)(e, { size: `1.4em`, color: y5 }),
										}),
										(0, K.jsxs)(O, {
											align: `stretch`,
											gap: 0,
											minW: 0,
											flex: 1,
											children: [
												(0, K.jsx)(w, {
													fontSize: D.small,
													lineHeight: 1.15,
													children: i(t),
												}),
												(0, K.jsx)(w, {
													fontSize: D.tiny,
													color: `whiteAlpha.700`,
													lineHeight: 1.2,
													children: i(n),
												}),
											],
										}),
									],
								},
								t,
							),
						),
					],
				}),
			});
		if (o && !c && !Q.isCrazyGames)
			return (0, K.jsx)(O, {
				gap: `0.7em`,
				align: `stretch`,
				w: `full`,
				children: (0, K.jsx)(x5, {
					p: `1em`,
					w: `full`,
					cursor: `pointer`,
					role: `button`,
					"aria-label": `View your profile`,
					onClick: e,
					transition: `box-shadow 0.12s, border-color 0.15s ease, transform 0.15s ease`,
					_hover: {
						boxShadow: `inset 0 0 0 100vmax rgba(255,255,255,0.06)`,
						borderColor: y5,
						transform: `translateY(-2px)`,
					},
					children: (0, K.jsxs)(q, {
						gap: `0.9em`,
						align: `center`,
						children: [
							(0, K.jsx)(C, {
								position: `relative`,
								flexShrink: 0,
								w: h ? `${h}px` : `4.4em`,
								h: h ? `${h}px` : `4.4em`,
								children: (0, K.jsx)(C, {
									position: `absolute`,
									inset: 0,
									borderRadius: 6,
									bg: `surface.nested`,
									css: b7,
								}),
							}),
							(0, K.jsxs)(O, {
								ref: v,
								align: `stretch`,
								gap: 0,
								minW: 0,
								flex: 1,
								children: [
									(0, K.jsxs)(O, {
										align: `stretch`,
										gap: `0.1em`,
										minW: 0,
										pt: `0.2em`,
										pb: 0,
										children: [
											(0, K.jsx)(w, {
												fontSize: D.subheading,
												lineHeight: 1.05,
												children: (0, K.jsx)(C, {
													as: `span`,
													display: `inline-block`,
													verticalAlign: `middle`,
													w: `70%`,
													h: `0.85em`,
													borderRadius: 4,
													bg: `surface.nested`,
													css: b7,
												}),
											}),
											(0, K.jsx)(w, {
												fontSize: D.subheading,
												children: (0, K.jsx)(C, {
													as: `span`,
													display: `inline-block`,
													verticalAlign: `middle`,
													w: `45%`,
													h: `0.7em`,
													borderRadius: 4,
													bg: `surface.nested`,
													css: b7,
												}),
											}),
										],
									}),
									(0, K.jsx)(C, {
										h: `1.7em`,
										border: `3px black solid`,
										bg: `gray.600`,
										css: b7,
									}),
									(0, K.jsxs)(q, {
										gap: `0.6em`,
										align: `stretch`,
										mt: `0.6em`,
										children: [
											(0, K.jsx)(C, {
												flex: 1,
												h: `2.3em`,
												bg: `#0f1017`,
												border: `2px solid`,
												borderColor: `whiteAlpha.200`,
												css: b7,
											}),
											(0, K.jsx)(C, {
												flex: 1,
												h: `2.3em`,
												bg: `#0f1017`,
												border: `2px solid`,
												borderColor: `whiteAlpha.200`,
												css: b7,
											}),
										],
									}),
								],
							}),
						],
					}),
				}),
			});
		if (s && !Q.isCrazyGames)
			return (0, K.jsx)(x5, {
				p: `1em`,
				w: `full`,
				children: (0, K.jsxs)(O, {
					gap: `0.6em`,
					align: `stretch`,
					children: [
						(0, K.jsx)(w, {
							fontSize: D.small,
							textAlign: `center`,
							children: typeof s == `string` ? s : `Failed to load account`,
						}),
						(0, K.jsx)(Wr, {
							colorScheme: `red`,
							onClick: () => l(a),
							w: `full`,
							children: `Sign Out`,
						}),
					],
				}),
			});
		if (!c) {
			let e = m.username.length,
				t = e > 14 ? D.small : e > 10 ? D.body : D.subheading;
			return (0, K.jsxs)(O, {
				gap: `0.7em`,
				align: `stretch`,
				w: `full`,
				children: [
					(0, K.jsx)(x5, {
						p: `1em`,
						w: `full`,
						children: (0, K.jsxs)(q, {
							gap: `0.9em`,
							align: `center`,
							children: [
								(0, K.jsx)(C, {
									position: `relative`,
									flexShrink: 0,
									w: h ? `${h}px` : `4.4em`,
									h: h ? `${h}px` : `4.4em`,
									children: (0, K.jsx)(C, {
										position: `absolute`,
										inset: 0,
										overflow: `hidden`,
										borderRadius: 6,
										children: h
											? (0, K.jsx)(v7, { size: h, profile: m })
											: null,
									}),
								}),
								(0, K.jsxs)(O, {
									ref: v,
									align: `stretch`,
									gap: 0,
									minW: 0,
									flex: 1,
									children: [
										(0, K.jsx)(O, {
											align: `stretch`,
											gap: `0.1em`,
											minW: 0,
											pt: `0.2em`,
											pb: 0,
											children: (0, K.jsx)(w, {
												fontSize: t,
												lineHeight: 1.05,
												truncate: !0,
												children: m.username,
											}),
										}),
										(0, K.jsx)(C, { mt: `0.2em`, children: b }),
									],
								}),
							],
						}),
					}),
					ee,
				],
			});
		}
		let te = x(c.rank),
			ne = Pe(c.rank),
			re = f[c.level],
			ie = c.loginBonusClaimStreak,
			ae = c.username.length,
			oe = ae > 14 ? D.small : ae > 10 ? D.body : D.subheading;
		return (0, K.jsxs)(O, {
			gap: `0.7em`,
			align: `stretch`,
			w: `full`,
			children: [
				(0, K.jsx)(x5, {
					p: `1em`,
					w: `full`,
					cursor: `pointer`,
					role: `button`,
					"aria-label": `View your profile`,
					onClick: e,
					transition: `box-shadow 0.12s, border-color 0.15s ease, transform 0.15s ease`,
					_hover: {
						boxShadow: `inset 0 0 0 100vmax rgba(255,255,255,0.06)`,
						borderColor: y5,
						transform: `translateY(-2px)`,
					},
					children: (0, K.jsxs)(q, {
						gap: `0.9em`,
						align: `center`,
						children: [
							(0, K.jsxs)(C, {
								position: `relative`,
								flexShrink: 0,
								w: h ? `${h}px` : `4.4em`,
								h: h ? `${h}px` : `4.4em`,
								children: [
									(0, K.jsx)(C, {
										position: `absolute`,
										inset: 0,
										overflow: `hidden`,
										borderRadius: 6,
										border: `2px ${re} solid`,
										children: h ? (0, K.jsx)(v7, { size: h }) : null,
									}),
									(0, K.jsx)(C, {
										position: `absolute`,
										top: `-0.35em`,
										left: `-0.35em`,
										bg: `#13131c`,
										border: `3px ${re} solid`,
										borderRadius: 6,
										minW: `1.6em`,
										textAlign: `center`,
										px: `0.25em`,
										lineHeight: 1.2,
										children: (0, K.jsx)(w, {
											fontSize: D.tiny,
											children: c.level,
										}),
									}),
									(0, K.jsx)(Wet, { streak: ie, onClick: n }),
									r &&
										(0, K.jsx)(Pr, {
											label: i(`title.account.achievements`),
											placement: `top`,
											shouldWrapChildren: !0,
											children: (0, K.jsx)(C, {
												position: `absolute`,
												bottom: `-0.35em`,
												right: `-0.35em`,
												bg: `#13131c`,
												border: `3px #ffce54 solid`,
												borderRadius: 6,
												minW: `1.6em`,
												h: `1.6em`,
												display: `flex`,
												alignItems: `center`,
												justifyContent: `center`,
												color: `#ffce54`,
												lineHeight: 1,
												zIndex: 2,
												cursor: `pointer`,
												role: `button`,
												"aria-label": `View achievements`,
												onClick: (e) => {
													e.stopPropagation(), r();
												},
												_hover: { bg: `#1c1c28` },
												children: (0, K.jsx)(a3, { size: 11 }),
											}),
										}),
								],
							}),
							(0, K.jsxs)(O, {
								ref: v,
								align: `stretch`,
								gap: 0,
								minW: 0,
								flex: 1,
								children: [
									(0, K.jsxs)(O, {
										align: `stretch`,
										gap: `0.1em`,
										minW: 0,
										pt: `0.2em`,
										pb: 0,
										children: [
											(0, K.jsx)(w, {
												fontSize: oe,
												lineHeight: 1.05,
												truncate: !0,
												color: c.discordBoosting ? `transparent` : void 0,
												css: c.discordBoosting ? dt() : void 0,
												children: c.username,
											}),
											c.rank
												? (0, K.jsx)(w, {
														fontSize: D.subheading,
														letterSpacing: `0.06em`,
														color: ne ? `transparent` : te,
														textShadow: ne ? `none` : `0px 0px 8px ${te}`,
														css: ne ? en(te) : void 0,
														children: c.rank.toUpperCase(),
													})
												: (0, K.jsx)(w, {
														fontSize: D.subheading,
														color: `whiteAlpha.600`,
														children: `MEMBER`,
													}),
										],
									}),
									(0, K.jsx)(Jet, {
										profile: c,
										barHeight: `1.7em`,
										textSize: D.tiny,
										maxW: `full`,
									}),
									(0, K.jsxs)(q, {
										gap: `0.6em`,
										align: `stretch`,
										mt: `0.6em`,
										onClick: (e) => e.stopPropagation(),
										children: [
											(0, K.jsx)(Vet, {
												value: c.lootchests,
												onClick: t ? () => t(`lootboxes`) : void 0,
											}),
											(0, K.jsx)(Het, {
												value: u,
												onClick: t ? () => t(`coins`) : void 0,
											}),
										],
									}),
								],
							}),
						],
					}),
				}),
				y &&
					(0, K.jsxs)(K.Fragment, {
						children: [
							(0, K.jsx)(x5, { p: `1em`, w: `full`, children: b }),
							ee,
						],
					}),
			],
		});
	}),
	Zet = ({ count: e }) =>
		(0, K.jsx)(C, {
			minW: `1.4em`,
			h: `1.4em`,
			px: `0.28em`,
			borderRadius: `0.7em`,
			bg: `#ec3f43`,
			border: `0.14em solid`,
			borderColor: `rgba(10,6,20,0.85)`,
			boxShadow: `0 0.08em 0.16em rgba(0,0,0,0.45)`,
			display: `flex`,
			alignItems: `center`,
			justifyContent: `center`,
			children: (0, K.jsx)(w, {
				fontSize: `0.72em`,
				fontWeight: `bold`,
				lineHeight: 1,
				color: `white`,
				css: { fontVariantNumeric: `tabular-nums` },
				children: e > 99 ? `99+` : e,
			}),
		}),
	Qet = k.createContext(null);
function x7() {
	let [e, t] = k.useState(null),
		n = e != null,
		r = k.useRef(null),
		i = k.useRef(!1);
	return (
		k.useEffect(() => {
			if (!n) return;
			let e = (e) => {
				let t = r.current;
				i.current = !!(t && e.target instanceof Node && t.contains(e.target));
			};
			return (
				document.addEventListener(`pointerdown`, e, !0),
				() => document.removeEventListener(`pointerdown`, e, !0)
			);
		}, [n]),
		{
			target: e?.target ?? null,
			anchor: e?.anchor ?? null,
			open: n,
			openAt: (e) => (n) => {
				if ((n.preventDefault(), n.stopPropagation(), i.current)) {
					(i.current = !1), (r.current = null), t(null);
					return;
				}
				(r.current = n.currentTarget),
					t({ target: e, anchor: { x: n.clientX, y: n.clientY } });
			},
			close: () => t(null),
		}
	);
}
var $et = `rgba(18, 18, 22, 0.97)`,
	S7 = 8,
	C7 = ({ open: e, anchor: t, onClose: n, items: r }) => {
		let i = (0, k.useRef)(null),
			a = k.useContext(Qet),
			[o, s] = (0, k.useState)(null);
		return (
			(0, k.useLayoutEffect)(() => {
				if (!e || !t) {
					s(null);
					return;
				}
				let n = i.current;
				if (!n) return;
				let { width: r, height: o } = n.getBoundingClientRect(),
					c = a?.current ?? null,
					l = c ? c.getBoundingClientRect() : null,
					u = l ? l.left : 0,
					d = l ? l.top : 0,
					f = l ? l.right : window.innerWidth,
					p = l ? l.bottom : window.innerHeight,
					m = t.x,
					h = t.y;
				m + r > f - S7 && (m = Math.max(u + S7, f - S7 - r)),
					h + o > p - S7 && (h = Math.max(d + S7, p - S7 - o)),
					s({ left: m - u, top: h - d });
			}, [e, t?.x, t?.y, r.length, a]),
			(0, k.useEffect)(() => {
				if (!e) return;
				let t = (e) => {
						(i.current &&
							e.target instanceof Node &&
							i.current.contains(e.target)) ||
							n();
					},
					r = (e) => {
						e.key === `Escape` && n();
					},
					a = () => n(),
					o = window.setTimeout(() => {
						document.addEventListener(`pointerdown`, t, !0),
							window.addEventListener(`scroll`, a, !0),
							window.addEventListener(`resize`, a);
					}, 0);
				return (
					document.addEventListener(`keydown`, r, !0),
					() => {
						window.clearTimeout(o),
							document.removeEventListener(`pointerdown`, t, !0),
							document.removeEventListener(`keydown`, r, !0),
							window.removeEventListener(`scroll`, a, !0),
							window.removeEventListener(`resize`, a);
					}
				);
			}, [e, n]),
			!e || !t || r.length === 0
				? null
				: (0, K.jsx)(fn, {
						container: a ?? void 0,
						children: (0, K.jsx)(C, {
							ref: i,
							role: `menu`,
							position: a ? `absolute` : `fixed`,
							left: `${o ? o.left : 0}px`,
							top: `${o ? o.top : 0}px`,
							visibility: o ? `visible` : `hidden`,
							zIndex: 1700,
							minW: `13rem`,
							py: 1,
							color: `white`,
							bg: $et,
							backdropFilter: `blur(8px)`,
							border: `thick`,
							boxShadow: `0 6px 18px rgba(0, 0, 0, 0.5)`,
							onContextMenu: (e) => e.preventDefault(),
							children: r.map((e) =>
								(0, K.jsxs)(
									k.Fragment,
									{
										children: [
											e.divider &&
												(0, K.jsx)(C, {
													h: `2px`,
													my: 1,
													mx: 2,
													bg: `whiteAlpha.200`,
												}),
											(0, K.jsxs)(C, {
												role: `menuitem`,
												"aria-disabled": e.disabled || void 0,
												onClick: () => {
													e.disabled || (Kr(), e.onClick?.(), n());
												},
												display: `flex`,
												alignItems: `center`,
												gap: 3,
												px: 3,
												py: 2,
												userSelect: `none`,
												cursor: e.disabled ? `not-allowed` : `pointer`,
												opacity: e.disabled ? 0.4 : 1,
												color: e.danger ? `#ff8a8a` : `white`,
												_hover: e.disabled
													? {}
													: {
															bg: e.danger
																? `rgba(155, 44, 44, 0.55)`
																: `whiteAlpha.200`,
														},
												children: [
													e.icon != null &&
														(0, K.jsx)(C, {
															as: `span`,
															display: `inline-flex`,
															alignItems: `center`,
															justifyContent: `center`,
															w: `1.25em`,
															fontSize: `1.05em`,
															flexShrink: 0,
															children: e.icon,
														}),
													(0, K.jsx)(w, {
														as: `span`,
														fontSize: D.caption,
														lineHeight: 1.1,
														children: e.label,
													}),
												],
											}),
										],
									},
									e.key,
								),
							),
						}),
					})
		);
	},
	ett = `/assets/join-discord-DLhArRQf.webp`,
	w7 = `#5865F2`,
	ttt = `#4752C4`,
	T7 = `88,101,242`,
	ntt = [
		{
			icon: (0, K.jsx)(u3, {}),
			text: `Find teammates and squad up for any mode`,
		},
		{
			icon: (0, K.jsx)(b4, {}),
			text: `Be first to hear about updates and new content`,
		},
		{
			icon: (0, K.jsx)(R4, {}),
			text: `Giveaways, events and booster-only perks`,
		},
		{
			icon: (0, K.jsx)(T4, {}),
			text: `Chat with the devs and the rest of the community`,
		},
	],
	rtt = ({ isOpen: e, onClose: t }) => {
		let [n] = T.fastRender.useValue(),
			r = () => window.open(ne, `_blank`, `noopener,noreferrer`);
		return (0, K.jsxs)(p4, {
			isOpen: e,
			onClose: t,
			isCentered: !0,
			size: `lg`,
			scrollBehavior: `inside`,
			children: [
				(0, K.jsx)(s4, {}),
				(0, K.jsxs)(c4, {
					overflow: `hidden`,
					children: [
						(0, K.jsx)(f4, { zIndex: 2 }),
						(0, K.jsx)(C, { h: `3px`, bg: w7, flexShrink: 0 }),
						(0, K.jsxs)(u4, {
							p: 0,
							children: [
								(0, K.jsx)(C, {
									pos: `relative`,
									pt: [6, 7],
									pb: [4, 5],
									px: [4, 6],
									backgroundImage: `radial-gradient(120% 150% at 50% 0%, rgba(${T7},0.5) 0%, rgba(${T7},0.14) 45%, rgba(${T7},0) 78%)`,
									children: (0, K.jsx)(nw, {
										src: ett,
										alt: `Join our Discord`,
										role: `button`,
										onClick: r,
										cursor: `pointer`,
										w: `full`,
										maxW: [`15em`, `19em`],
										mx: `auto`,
										transition: `transform 0.15s ease, filter 0.15s ease`,
										style: { imageRendering: `pixelated` },
										filter: n
											? void 0
											: `drop-shadow(0 6px 18px rgba(${T7},0.55))`,
										_hover: {
											transform: `translateY(-2px)`,
											filter: n
												? void 0
												: `drop-shadow(0 8px 22px rgba(${T7},0.75))`,
										},
									}),
								}),
								(0, K.jsxs)(O, {
									px: [5, 6],
									pb: [5, 6],
									gap: [3, 4],
									align: `stretch`,
									children: [
										(0, K.jsxs)(O, {
											gap: 1,
											children: [
												(0, K.jsx)(w, {
													fontSize: D.heading,
													textAlign: `center`,
													lineHeight: 1.15,
													children: `Join the Miniblox community`,
												}),
												(0, K.jsx)(w, {
													fontSize: D.small,
													color: `whiteAlpha.700`,
													textAlign: `center`,
													maxW: `26em`,
													lineHeight: 1.4,
													children: `Thousands of players are already in. Squad up, keep up with updates and grab perks you won't find anywhere else.`,
												}),
											],
										}),
										(0, K.jsx)(O, {
											gap: 2,
											align: `stretch`,
											children: ntt.map((e, t) =>
												(0, K.jsxs)(
													q,
													{
														gap: 3,
														align: `center`,
														children: [
															(0, K.jsx)(GC, {
																w: `2em`,
																h: `2em`,
																flexShrink: 0,
																borderRadius: 8,
																bg: `rgba(${T7},0.18)`,
																color: w7,
																fontSize: `0.95em`,
																children: e.icon,
															}),
															(0, K.jsx)(w, {
																fontSize: D.small,
																color: `whiteAlpha.900`,
																lineHeight: 1.3,
																children: e.text,
															}),
														],
													},
													t,
												),
											),
										}),
										(0, K.jsx)(Wr, {
											onClick: r,
											leftIcon: (0, K.jsx)(j4, {}),
											rightIcon: (0, K.jsx)(v4, {}),
											fontSize: D.body,
											bg: w7,
											bgBlendMode: `normal`,
											borderColor: `#000`,
											_hover: { bg: ttt, background: ttt },
											boxShadow: n ? void 0 : `0 0 16px rgba(${T7},0.6)`,
											children: `Join the Discord`,
										}),
										(0, K.jsxs)(O, {
											gap: 1.5,
											align: `stretch`,
											children: [
												(0, K.jsx)(w, {
													fontSize: D.caption,
													color: `whiteAlpha.600`,
													textAlign: `center`,
													children: `or copy the invite link`,
												}),
												(0, K.jsxs)(q, {
													w: `full`,
													children: [
														(0, K.jsx)(j3, { value: ne, disabled: !0 }),
														(0, K.jsx)(Pr, {
															label: `Copy to clipboard`,
															children: (0, K.jsx)(Wr, {
																onClick: () => K8(ne),
																w: `auto`,
																px: 3,
																children: (0, K.jsx)(D4, {}),
															}),
														}),
													],
												}),
											],
										}),
									],
								}),
							],
						}),
					],
				}),
			],
		});
	},
	E7 = (e) => T6(e, { fallback: (0, K.jsx)(E6, {}) }),
	itt = E7(() =>
		Jr(
			() => import(`./Leaderboards-CA9O3tfL.js`),
			__vite__mapDeps([29, 1, 2, 3, 4, 5, 9, 10, 20]),
		),
	),
	att = E7(() =>
		Jr(
			() => import(`./ReportsModal-Bl0YTxU8.js`),
			__vite__mapDeps([30, 1, 2, 3, 4, 5, 9, 10, 31, 11]),
		),
	),
	ott = E7(() =>
		Jr(
			() => import(`./NewsModal-DXFHNScH.js`),
			__vite__mapDeps([32, 1, 2, 3, 4, 5, 9, 10, 31, 19, 33]),
		),
	),
	stt = E7(() =>
		Jr(
			() => import(`./MirrorsModal-DqZPNXpt.js`),
			__vite__mapDeps([34, 1, 2, 3, 4, 5, 9, 10, 33]),
		),
	);
function ctt() {
	let { profile: e } = (0, k.useContext)(yQ),
		t = Ar(),
		n = Ar(),
		r = Ar(),
		i = Ar(),
		a = Ar(),
		[o, s] = (0, k.useState)(!1);
	return (
		(0, k.useEffect)(() => {
			let e = !0;
			return (
				_X()
					.then((t) => e && s(bGe(t.items)))
					.catch(() => {}),
				() => {
					e = !1;
				}
			);
		}, []),
		(0, k.useEffect)(() => {
			CGe({ loggedIn: !!e, username: e?.username });
		}, [e]),
		{
			modals: (0, K.jsxs)(K.Fragment, {
				children: [
					t.open && (0, K.jsx)(itt, { isOpen: t.open, onClose: t.onClose }),
					n.open && (0, K.jsx)(att, { isOpen: n.open, onClose: n.onClose }),
					r.open && (0, K.jsx)(ott, { isOpen: r.open, onClose: r.onClose }),
					a.open && (0, K.jsx)(stt, { isOpen: a.open, onClose: a.onClose }),
					(0, K.jsx)(rtt, { isOpen: i.open, onClose: i.onClose }),
				],
			}),
			openAchievements: () => t7.open(`quests`),
			openRankings: t.onOpen,
			openReports: n.onOpen,
			openNews: () => {
				s(!1), r.onOpen();
			},
			openDiscord: () => i.onOpen(),
			openMirrors: a.onOpen,
			newsUnread: o,
		}
	);
}
function ltt(e = { crazyGames: Ai(), hostname: window.location.hostname }) {
	return e.crazyGames ? !1 : !/(^|\.)poki(-gdn)?\.com$/.test(e.hostname);
}
function utt(e) {
	let {
			onOpenShop: t,
			shopAvailable: n,
			onOpenFriends: r,
			onOpenSettings: i,
		} = e,
		{ t: a } = Rw(),
		{ profile: o } = (0, k.useContext)(yQ),
		{
			modals: s,
			openAchievements: c,
			openRankings: l,
			openReports: u,
			openDiscord: d,
			openNews: f,
			openMirrors: p,
			newsUnread: m,
		} = ctt(),
		h = de(o?.rank) >= 3,
		g = o ? o.inboundFriendRequestCount : 0,
		_ = $.whispers.totalUnread;
	return {
		modals: s,
		primary: [
			{
				key: `settings`,
				label: a(`title.nav.settings`),
				Icon: C4,
				color: `#cfd3dc`,
				onClick: i,
				show: !0,
			},
			{
				key: `friends`,
				label: a(`social.title`),
				Icon: u3,
				color: `#5aa8ff`,
				onClick: r,
				show: !0,
				requiresAccount: !0,
				disabledTooltip: a(`title.nav.accountRequiredSocial`),
				badge: g,
			},
			{
				key: `messages`,
				label: a(`messages.title`),
				Icon: v3,
				color: `#b794ff`,
				onClick: () => $.info.menus.open(`messages`),
				show: !0,
				requiresAccount: !0,
				disabledTooltip: a(`title.nav.accountRequiredMessages`),
				badge: _,
			},
			{
				key: `planets`,
				label: a(`quicklaunch.planets`),
				Icon: E3,
				color: `#7ed1ff`,
				onClick: () => p5.open(`browse`),
				show: !0,
			},
			{
				key: `quests`,
				label: a(`title.nav.achievements`),
				Icon: a3,
				color: `#ffce54`,
				onClick: c,
				show: !0,
			},
			{
				key: `shop`,
				label: a(`title.nav.shop`),
				Icon: Q4,
				color: `#ff7ac0`,
				onClick: t,
				show: n,
				requiresAccount: !0,
				disabledTooltip: a(`title.nav.accountRequiredShop`),
			},
			{
				key: `rankings`,
				label: a(`title.nav.rankings`),
				Icon: C3,
				color: `#f2c84b`,
				onClick: l,
				show: !0,
			},
			{
				key: `mirrors`,
				label: a(`title.nav.unblocked`),
				Icon: z4,
				color: `#5ad1c0`,
				onClick: p,
				show: ltt(),
			},
			{
				key: `reports`,
				label: a(`title.nav.reports`),
				Icon: I4,
				color: `#ff7a7a`,
				onClick: u,
				show: h,
			},
		].map((e) => ({
			...e,
			onClick: () => {
				VDe(e.key), e.onClick();
			},
		})),
		openDiscord: d,
		openNews: f,
		newsUnread: m,
	};
}
var dtt = `1.7em`,
	D7 = ({ icon: e, label: t, onClick: n, active: r, badge: i, dot: a }) =>
		(0, K.jsxs)(C, {
			flex: `1 1 0`,
			minW: 0,
			h: `3.5em`,
			pos: `relative`,
			children: [
				(0, K.jsxs)(Wr, {
					variant: `ghost`,
					onClick: n,
					pos: `absolute`,
					inset: 0,
					w: `auto`,
					h: `auto`,
					minH: 0,
					p: `0.15em`,
					gap: `0.1em`,
					flexDirection: `column`,
					justifyContent: `center`,
					alignItems: `center`,
					borderRadius: 12,
					...(r
						? { bg: `rgba(${b5}, 0.32)`, _hover: { bg: `rgba(${b5}, 0.32)` } }
						: {}),
					css: { "& svg": { width: dtt, height: dtt } },
					children: [
						e,
						(0, K.jsx)(w, {
							fontSize: `0.62em`,
							lineHeight: 1,
							letterSpacing: `-0.04em`,
							textAlign: `center`,
							whiteSpace: `nowrap`,
							w: `full`,
							children: t,
						}),
					],
				}),
				i != null &&
					i > 0 &&
					(0, K.jsx)(C, {
						pos: `absolute`,
						top: `-0.1em`,
						right: `0.35em`,
						fontSize: `0.8em`,
						pointerEvents: `none`,
						children: (0, K.jsx)(Zet, { count: i }),
					}),
				a &&
					(0, K.jsx)(C, {
						pos: `absolute`,
						top: `0.3em`,
						right: `0.85em`,
						w: `0.45em`,
						h: `0.45em`,
						borderRadius: `full`,
						bg: `red.500`,
						pointerEvents: `none`,
					}),
			],
		}),
	O7 = 6,
	ftt = new Set([`discord`, `news`]),
	ptt = L2(function ({
		onOpenShop: e,
		shopAvailable: t,
		onOpenFriends: n,
		onOpenSettings: r,
	}) {
		let { t: i } = Rw(),
			{ profile: a } = (0, k.useContext)(yQ),
			{
				modals: o,
				primary: s,
				openNews: c,
				openDiscord: l,
				newsUnread: u,
			} = utt({
				onOpenShop: e,
				shopAvailable: t,
				onOpenFriends: n,
				onOpenSettings: r,
			}),
			d = x7(),
			f = s
				.filter((e) => e.show && (!e.requiresAccount || a))
				.map((e) => ({
					key: e.key,
					icon: (0, K.jsx)(e.Icon, { color: e.color }),
					label: e.label,
					onClick: e.onClick,
					badge: e.badge,
				})),
			p = [
				{
					key: `discord`,
					icon: (0, K.jsx)(j4, { color: `#5865F2` }),
					label: `Discord`,
					onClick: l,
				},
				{
					key: `news`,
					icon: (0, K.jsx)(G4, { color: `#ffb454` }),
					label: i(`title.nav.news`),
					onClick: c,
					dot: u,
				},
			],
			m = [...f, ...p],
			h = m.length <= O7 - 1,
			g = h ? m : m.slice(0, O7 - 2),
			_ = h ? [] : m.slice(O7 - 2),
			v = _.map((e, t) => ({
				key: e.key,
				label: e.label,
				icon: e.icon,
				onClick: e.onClick,
				divider: ftt.has(e.key) && t > 0 && !ftt.has(_[t - 1].key),
			})),
			y = _.some((e) => e.dot || (e.badge != null && e.badge > 0));
		return (0, K.jsxs)(K.Fragment, {
			children: [
				o,
				(0, K.jsx)(C7, {
					open: d.open,
					anchor: d.anchor,
					onClose: d.close,
					items: v,
				}),
				(0, K.jsx)(C, {
					pos: `fixed`,
					bottom: 0,
					left: 0,
					right: 0,
					zIndex: 20,
					px: `0.5em`,
					pt: `0.4em`,
					pb: `calc(0.4em + env(safe-area-inset-bottom))`,
					children: (0, K.jsxs)(C, {
						layerStyle: `acrylic`,
						border: `thick`,
						borderRadius: 16,
						mx: `auto`,
						maxW: `34em`,
						display: `flex`,
						alignItems: `stretch`,
						px: `0.2em`,
						py: `0.15em`,
						children: [
							(0, K.jsx)(D7, {
								icon: (0, K.jsx)(V4, { color: `#c9b8ff` }),
								label: i(`title.nav.home`),
								onClick: () => {},
								active: !0,
							}),
							g.map((e) =>
								(0, K.jsx)(
									D7,
									{
										icon: e.icon,
										label: e.label,
										onClick: e.onClick,
										badge: e.badge,
										dot: e.dot,
									},
									e.key,
								),
							),
							_.length > 0 &&
								(0, K.jsx)(D7, {
									icon: (0, K.jsx)(M4, { color: `#cfd3dc` }),
									label: i(`title.nav.more`),
									onClick: (e) => d.openAt(null)(e),
									dot: y,
								}),
						],
					}),
				}),
			],
		});
	}),
	k7 = globalThis.Translator,
	A7 = globalThis.LanguageDetector;
function j7() {
	return !!k7 && !!A7;
}
function mtt(e) {
	return e === `zh-CN` ? `zh` : e === `pt-BR` ? `pt` : e;
}
var htt = 1e3;
function gtt(e, t, n) {
	if ((e.set(t, n), e.size > htt)) {
		let t = e.keys().next().value;
		t !== void 0 && e.delete(t);
	}
	return n;
}
var _tt = new Map(),
	vtt = new Map(),
	ytt = null;
function btt() {
	return A7
		? ((ytt ||= (async () => {
				try {
					return (await A7.availability()) === `unavailable`
						? null
						: await A7.create();
				} catch {
					return null;
				}
			})()),
			ytt)
		: Promise.resolve(null);
}
var xtt = new Map();
function Stt(e, t) {
	let n = `${e}>${t}`,
		r = xtt.get(n);
	return (
		r ||
			((r = (async () => {
				try {
					return !k7 ||
						(await k7.availability({
							sourceLanguage: e,
							targetLanguage: t,
						})) === `unavailable`
						? null
						: await k7.create({ sourceLanguage: e, targetLanguage: t });
				} catch {
					return null;
				}
			})()),
			xtt.set(n, r)),
		r
	);
}
var Ctt = 0.5;
async function wtt(e) {
	let t = vtt.get(e);
	if (t !== void 0) return t;
	let n = null,
		r = await btt();
	if (r)
		try {
			let t = (await r.detect(e))?.[0];
			t &&
				t.confidence >= Ctt &&
				t.detectedLanguage &&
				t.detectedLanguage !== `und` &&
				(n = t.detectedLanguage);
		} catch {}
	return gtt(vtt, e, n);
}
var M7 = /\\[^\\]*\\/g;
function Ttt(e) {
	let t = [],
		n = 0,
		r;
	for (M7.lastIndex = 0; (r = M7.exec(e)) !== null; )
		r.index > n && t.push({ markup: !1, value: e.slice(n, r.index) }),
			t.push({ markup: !0, value: r[0] }),
			(n = M7.lastIndex);
	return n < e.length && t.push({ markup: !1, value: e.slice(n) }), t;
}
function Ett(e) {
	let t = e.trim();
	return !(
		t.length < 2 ||
		!/\p{L}/u.test(t) ||
		/^\S+:$/.test(t) ||
		/^[[(].*[\])]$/.test(t)
	);
}
var Dtt = /^(\s*[^\s:]+:\s+)(\S[\s\S]*)$/;
async function Ott(e, t) {
	let n = e.match(/^\s*/)[0],
		r = e.match(/\s*$/)[0],
		i = e.slice(n.length, e.length - r.length);
	if (!i) return e;
	let a = await wtt(i);
	if (!a || a === t) return e;
	let o = await Stt(a, t);
	if (!o) return e;
	try {
		return n + (await o.translate(i)) + r;
	} catch {
		return e;
	}
}
async function ktt(e, t) {
	let n = Ttt(e),
		r = !1,
		i = !1,
		a = [];
	for (let e of n) {
		if (e.markup || !Ett(e.value)) {
			a.push(e.value);
			continue;
		}
		let n = ``,
			o = e.value;
		if (!i) {
			i = !0;
			let t = e.value.match(Dtt);
			t && ((n = t[1]), (o = t[2]));
		}
		let s = n + (await Ott(o, t));
		s !== e.value && (r = !0), a.push(s);
	}
	return r ? a.join(``) : e;
}
async function Att(e, t) {
	if (!e || !j7()) return e;
	let n = mtt(t),
		r = `${n} ${e}`,
		i = _tt.get(r);
	if (i !== void 0) return i;
	let a;
	try {
		a = await ktt(e, n);
	} catch {
		a = e;
	}
	return gtt(_tt, r, a);
}
function N7(e) {
	return e.replace(M7, ``).trim();
}
function jtt(e) {
	let [t] = T.translateChat.useValue(),
		[n] = T.language.useValue(),
		[r, i] = (0, k.useState)(e),
		[a, o] = (0, k.useState)(!1);
	return (
		(0, k.useEffect)(() => {
			if ((i(e), o(!1), !t || !e || !j7())) return;
			let r = !1;
			return (
				Att(e, n).then((t) => {
					r || t === e || (i(t), o(!0));
				}),
				() => {
					r = !0;
				}
			);
		}, [e, t, n]),
		{ text: r, translated: a }
	);
}
function Mtt(e, t, n = 10) {
	if (e <= n) return [0, e];
	let r = Math.max(0, Math.min(t - Math.floor(n / 2), e - n));
	return [r, r + n];
}
function Ntt(e) {
	let {
			items: t,
			index: n,
			fontSize: r,
			renderRow: i,
			onHover: a,
			onPick: o,
			maxRows: s,
		} = e,
		[c, l] = Mtt(t.length, n, s),
		u = k.useRef(null),
		d = (e, t) => {
			let n = u.current;
			(u.current = { x: e.clientX, y: e.clientY }),
				n && (n.x !== e.clientX || n.y !== e.clientY) && a(t);
		};
	return (0, K.jsx)(C, {
		w: `full`,
		p: 1,
		border: `1.5px solid black`,
		borderBottom: `none`,
		layerStyle: `acrylic`,
		fontSize: r,
		children: t.slice(c, l).map((e, t) => {
			let r = c + t,
				a = r === n;
			return (0, K.jsx)(
				q,
				{
					gap: 2,
					px: 2,
					py: 1,
					borderRadius: `4px`,
					cursor: `pointer`,
					bg: a ? `whiteAlpha.300` : `transparent`,
					onMouseMove: (e) => d(e, r),
					onMouseDown: (e) => {
						e.preventDefault(), o(r);
					},
					children: i(e, a),
				},
				r,
			);
		}),
	});
}
var Ptt = {
		onPointerDown: (e) => e.preventDefault(),
		onMouseDown: (e) => e.preventDefault(),
	},
	Ftt = {
		"data-hud-touch": ``,
		as: `button`,
		type: `button`,
		minW: `2.6em`,
		h: `2.2em`,
		px: 2,
		display: `flex`,
		alignItems: `center`,
		justifyContent: `center`,
		flexShrink: 0,
		border: `2px solid black`,
		bg: `rgba(0, 0, 0, 0.55)`,
		color: `white`,
		fontWeight: 700,
		_active: { bg: `rgba(255, 255, 255, 0.25)` },
	},
	P7 = ({ label: e, aria: t, onPress: n }) =>
		(0, K.jsx)(C, {
			...Ftt,
			"aria-label": t,
			...Ptt,
			onClick: () => {
				Vt.tap(), n();
			},
			children: e,
		}),
	Itt = L2(function ({ inputRef: e, fontSize: t }) {
		let n = $.chat,
			r = n.autoComplete,
			i = (t) => {
				requestAnimationFrame(() => {
					let n = e.current;
					if (!n) return;
					let r =
						t === `end`
							? n.value.length
							: Math.max(0, Math.min(n.value.length, t));
					n.focus(), n.setSelectionRange(r, r);
				});
			},
			a = (t) => {
				let n = e.current;
				if (!n) return;
				let r = (t < 0 ? n.selectionStart : n.selectionEnd) ?? n.value.length,
					i = Math.max(0, Math.min(n.value.length, r + t));
				n.setSelectionRange(i, i);
			},
			o = (e) => {
				n.chooseAutoComplete(e), n.queueAutoComplete(), i(`end`);
			},
			s = () => {
				if (n.inputValue === `` && $.inGame()) {
					n.isInputCommandMode
						? (n.isInputWorldEditMode ||= !0)
						: (n.isInputCommandMode = !0);
					return;
				}
				let t = e.current,
					r = t?.selectionStart ?? n.inputValue.length,
					a = t?.selectionEnd ?? r;
				(n.inputValue = n.inputValue.slice(0, r) + `/` + n.inputValue.slice(a)),
					n.queueAutoComplete(),
					i(r + 1);
			},
			c = () => {
				r.active
					? (n.confirmTabComplete(), n.queueAutoComplete())
					: n.isInputCommandMode || n.inputValue !== ``
						? n.requestTabComplete(!1)
						: n.cycleChannel(!1),
					i(`end`);
			},
			l = (e) => {
				r.active ? n.requestTabComplete(e) : n.getHistory(e ? `up` : `down`),
					i(`end`);
			};
		return (0, K.jsxs)(C, {
			w: `full`,
			"data-mobile-chat-bar": ``,
			fontSize: t,
			children: [
				r.active &&
					r.list.length > 0 &&
					(0, K.jsx)(q, {
						gap: 1.5,
						p: 1,
						overflowX: `auto`,
						w: `full`,
						border: `1.5px solid black`,
						borderBottom: `none`,
						layerStyle: `acrylic`,
						css: {
							scrollbarWidth: `none`,
							"&::-webkit-scrollbar": { display: `none` },
						},
						"data-mobile-chat-suggestions": ``,
						children: r.list.map((e, t) =>
							(0, K.jsx)(
								C,
								{
									...Ftt,
									bg:
										t === r.index
											? `rgba(255, 255, 255, 0.3)`
											: `rgba(0, 0, 0, 0.45)`,
									fontWeight: 600,
									...Ptt,
									onClick: () => {
										Vt.tap(), o(t);
									},
									children: (0, K.jsx)(w, {
										as: `span`,
										whiteSpace: `nowrap`,
										children: e,
									}),
								},
								`${t}:${e}`,
							),
						),
					}),
				(0, K.jsxs)(q, {
					gap: 1.5,
					p: 1,
					w: `full`,
					overflowX: `auto`,
					css: {
						scrollbarWidth: `none`,
						"&::-webkit-scrollbar": { display: `none` },
					},
					children: [
						(0, K.jsx)(P7, { label: `/`, aria: `Command`, onPress: s }),
						(0, K.jsx)(P7, { label: `Tab`, aria: `Tab`, onPress: c }),
						(0, K.jsx)(P7, { label: `▲`, aria: `Up`, onPress: () => l(!0) }),
						(0, K.jsx)(P7, { label: `▼`, aria: `Down`, onPress: () => l(!1) }),
						(0, K.jsx)(P7, {
							label: `◀`,
							aria: `Caret left`,
							onPress: () => a(-1),
						}),
						(0, K.jsx)(P7, {
							label: `▶`,
							aria: `Caret right`,
							onPress: () => a(1),
						}),
						(0, K.jsx)(P7, {
							label: `✕`,
							aria: `Clear`,
							onPress: () => {
								(n.inputValue = ``), n.queueAutoComplete(), i(0);
							},
						}),
					],
				}),
			],
		});
	}),
	F7 = {
		onPointerDown: (e) => e.preventDefault(),
		onMouseDown: (e) => e.preventDefault(),
	},
	I7 = {
		as: `button`,
		type: `button`,
		"data-hud-touch": ``,
		display: `flex`,
		alignItems: `center`,
		gap: `0.35em`,
		px: `0.6em`,
		h: `1.9em`,
		flexShrink: 0,
		whiteSpace: `nowrap`,
		borderWidth: `1.5px`,
		borderStyle: `solid`,
		color: `white`,
	},
	Ltt = L2(function ({ fontSize: e }) {
		let { t } = Rw(),
			n = (0, k.useContext)(Jj),
			r = n.chat,
			i = E$(r.channel);
		(0, k.useEffect)(() => {
			i && n.inGame() && rZ.refreshPresence();
		}, [i]),
			rZ.presenceAt;
		let a = r.channels.filter((e) => r.isChannelAvailable(e)),
			o = (e) => {
				if (e === `game`)
					return { label: t(`messages.channelAll`), color: `white`, unread: 0 };
				if (e === `team`)
					return { label: t(`messages.channelTeam`), color: `lime`, unread: 0 };
				if (e === `party`)
					return { label: t(`messages.party`), color: `aqua`, unread: 0 };
				let r = n.whispers.conversations.get(E$(e) ?? ``);
				return {
					label: r?.username ?? `?`,
					color: `violet`,
					unread: r?.unread ?? 0,
				};
			},
			s = OX(),
			c = !1,
			l = [];
		r.inputValue === `` &&
			!s &&
			(i
				? ({ join: c, phrases: l } = rZ.suggestionsFor(i, 4))
				: n.inGame() && (l = rZ.publicSuggestions()));
		let u = (e) => {
				if ((Vt.tap(), i)) {
					rZ.sendQuick(i, e), r.closeInput();
					return;
				}
				(r.inputValue = $X(e, Be.language)), r.submit(n);
			},
			d = () => {
				Vt.tap(), r.closeInput(), EB(), n.info.menus.open(`messages`);
			};
		return a.length <= 1 && l.length === 0 && !c
			? null
			: (0, K.jsxs)(q, {
					"data-chat-channel-bar": ``,
					w: `full`,
					gap: 1.5,
					pb: 1,
					fontSize: e,
					overflowX: `auto`,
					css: {
						scrollbarWidth: `none`,
						"&::-webkit-scrollbar": { display: `none` },
					},
					children: [
						a.map((e) => {
							let { label: t, color: n, unread: i } = o(e),
								a = e === r.channel;
							return (0, k.createElement)(
								C,
								{
									...I7,
									key: e,
									...F7,
									"aria-pressed": a,
									borderColor: a ? n : `blackAlpha.800`,
									bg: a ? `rgba(255, 255, 255, 0.22)` : `rgba(0, 0, 0, 0.6)`,
									onClick: () => {
										Vt.tap(), r.setChannel(e);
									},
								},
								(0, K.jsx)(w, {
									as: `span`,
									color: n,
									maxW: `9em`,
									truncate: !0,
									children: t,
								}),
								i > 0 &&
									!a &&
									(0, K.jsx)(w, {
										as: `span`,
										bg: `hotpink`,
										color: `black`,
										px: `0.35em`,
										fontSize: `0.8em`,
										fontWeight: `bold`,
										lineHeight: `1.4`,
										children: i,
									}),
							);
						}),
						n.inGame() &&
							(0, K.jsx)(C, {
								...I7,
								...F7,
								"aria-label": t(`messages.openPanel`),
								title: t(`messages.openPanel`),
								borderColor: `blackAlpha.800`,
								bg: `rgba(0, 0, 0, 0.6)`,
								onClick: d,
								children: `+`,
							}),
						(c || l.length > 0) &&
							(0, K.jsx)(C, {
								w: `1px`,
								alignSelf: `stretch`,
								bg: `whiteAlpha.400`,
								flexShrink: 0,
								mx: 0.5,
							}),
						c &&
							i &&
							(0, K.jsx)(C, {
								...I7,
								...F7,
								borderColor: `green.300`,
								bg: `green.700`,
								onClick: () => {
									Vt.tap(), r.closeInput(), rZ.joinFriend(i);
								},
								children: t(`messages.joinGame`),
							}),
						l.map((e) =>
							(0, k.createElement)(
								C,
								{
									...I7,
									key: e,
									...F7,
									borderColor: `whiteAlpha.500`,
									bg: `rgba(40, 40, 60, 0.85)`,
									onClick: () => u(e),
								},
								rZ.label(e),
							),
						),
					],
				});
	}),
	L7 = {
		Enter: `enter`,
		Escape: `esc`,
		Space: `space`,
		ArrowLeft: `left`,
		ArrowUp: `up`,
		ArrowRight: `right`,
		ArrowDown: `down`,
		ShiftLeft: `shift`,
		ControlLeft: `ctrl`,
		AltLeft: `alt`,
		Tab: `tab`,
		Slash: `slash`,
		BracketLeft: `minimapZoomOut`,
		BracketRight: `minimapZoomIn`,
		KeyA: `a`,
		KeyB: `b`,
		KeyC: `alt`,
		KeyD: `d`,
		KeyE: `e`,
		KeyF: `f`,
		KeyG: `g`,
		KeyH: `h`,
		KeyI: `i`,
		KeyJ: `j`,
		KeyK: `k`,
		KeyL: `l`,
		KeyM: `m`,
		KeyN: `n`,
		KeyO: `o`,
		KeyP: `p`,
		KeyQ: `q`,
		KeyR: `r`,
		KeyS: `s`,
		KeyT: `t`,
		KeyU: `u`,
		KeyV: `v`,
		KeyW: `w`,
		KeyX: `x`,
		KeyY: `y`,
		KeyZ: `z`,
		Digit0: `0`,
		Digit1: `1`,
		Digit2: `2`,
		Digit3: `3`,
		Digit4: `4`,
		Digit5: `5`,
		Digit6: `6`,
		Digit7: `7`,
		Digit8: `8`,
		Digit9: `9`,
		F1: `f1`,
		F2: `f2`,
		F3: `f3`,
		F4: `f4`,
		F5: `f5`,
		F6: `f6`,
		F7: `f7`,
		F8: `f8`,
		F9: `f9`,
		F10: `f10`,
		F11: `f11`,
		F12: `f12`,
	},
	R7 = `keybinds`;
function z7() {
	let e = localStorage.getItem(R7),
		t = e ? JSON.parse(e) : L7;
	if (e) {
		let e = new Set(Object.values(t));
		for (let [n, r] of Object.entries(L7)) !(n in t) && !e.has(r) && (t[n] = r);
	}
	for (let e in Tu) delete Tu[e];
	Object.assign(Tu, t);
}
function Rtt() {
	let [e, t] = (0, k.useState)(Tu);
	return [
		e,
		(n, r, i) => {
			let a = { ...e };
			if ((i && delete a[i], n)) {
				a[n] = r;
				let e = Object.keys(a).filter((e) => a[e] === r && e !== n);
				for (; e.length > 1; ) delete a[e.shift()];
			}
			localStorage.setItem(R7, JSON.stringify(a)), z7(), t(a);
		},
		() => {
			localStorage.setItem(R7, JSON.stringify(L7)), z7(), t(L7);
		},
	];
}
function ztt(e, t) {
	if (!t) return `NONE`;
	for (let n in e) if (e[n] === t) return n;
	return `NONE`;
}
function Btt(e, t) {
	if (!t) return [];
	let n = [];
	for (let r in e) e[r] === t && n.push(r);
	return n;
}
var Vtt = {
	Space: `Space`,
	Enter: `Enter`,
	Tab: `Tab`,
	Escape: `Esc`,
	Backspace: `Backspace`,
	Delete: `Del`,
	CapsLock: `Caps`,
	ArrowUp: `↑`,
	ArrowDown: `↓`,
	ArrowLeft: `←`,
	ArrowRight: `→`,
	ShiftLeft: `L Shift`,
	ShiftRight: `R Shift`,
	ControlLeft: `L Ctrl`,
	ControlRight: `R Ctrl`,
	AltLeft: `L Alt`,
	AltRight: `R Alt`,
	MetaLeft: `L Meta`,
	MetaRight: `R Meta`,
	Slash: `/`,
	Backslash: `\\`,
	Period: `.`,
	Comma: `,`,
	Semicolon: `;`,
	Quote: `'`,
	Backquote: "`",
	Minus: `-`,
	Equal: `=`,
	BracketLeft: `[`,
	BracketRight: `]`,
};
function Htt(e) {
	if (!e || e === `NONE`) return `—`;
	if (Vtt[e]) return Vtt[e];
	let t = /^Key([A-Z])$/.exec(e);
	if (t) return t[1];
	let n = /^Digit([0-9])$/.exec(e);
	if (n) return n[1];
	let r = /^Numpad(.+)$/.exec(e);
	return r ? `Num ${r[1]}` : e;
}
function Utt(e) {
	return Htt(ztt(Tu, e));
}
function Wtt(e) {
	return e.isComposing || e.keyCode === 229;
}
var Gtt = L2(function ({ leftOffset: e }) {
	let { t } = Rw(),
		n = (0, k.useRef)(null),
		r = (0, k.useContext)(Jj),
		i = r.chat,
		a = i.autoComplete,
		o = i.emojiAutoComplete,
		s = Q.isEscapeMenuOpen();
	(0, k.useEffect)(() => {
		i.showInput ? n.current?.focus() : n.current?.blur();
	}, [i.showInput]),
		(0, k.useEffect)(() => {
			let e = (e) => {
				if (
					Wtt(e) ||
					e.key !== `Enter` ||
					e.repeat ||
					!i.showInput ||
					i.emojiAutoComplete.active
				)
					return;
				let t = document.activeElement;
				(!t?.closest(`[data-chat-ui]`) &&
					t &&
					(t.tagName === `INPUT` ||
						t.tagName === `TEXTAREA` ||
						t.isContentEditable)) ||
					(e.preventDefault(), e.stopImmediatePropagation(), i.submit(r));
			};
			return (
				window.addEventListener(`keydown`, e, !0),
				() => window.removeEventListener(`keydown`, e, !0)
			);
		}, [i, r]);
	function c(e) {
		i.updateEmojiAutoComplete(e.value, e.selectionStart ?? e.value.length);
	}
	function l(e) {
		let t = i.confirmEmojiSelection(e);
		if (t == null) return !1;
		let r = n.current;
		return (
			requestAnimationFrame(() => {
				r?.focus(), r?.setSelectionRange(t, t);
			}),
			!0
		);
	}
	function u(e) {
		if (!Wtt(e.nativeEvent)) {
			if (o.active)
				switch (e.key) {
					case `ArrowUp`:
						e.preventDefault(), i.moveEmojiSelection(-1);
						return;
					case `ArrowDown`:
						e.preventDefault(), i.moveEmojiSelection(1);
						return;
					case `Tab`:
					case `Enter`:
						e.preventDefault(), l();
						return;
					case `Escape`:
						e.preventDefault(),
							e.stopPropagation(),
							e.nativeEvent.stopImmediatePropagation(),
							i.setEmojiAutoCompleteDefault();
						return;
				}
			switch (e.key) {
				case `Tab`:
					e.preventDefault(),
						i.autoComplete.active || i.isInputCommandMode || i.inputValue !== ``
							? i.requestTabComplete(r.info.shiftDown)
							: i.cycleChannel(r.info.shiftDown);
					break;
				case `Enter`:
					i.submit(r);
					break;
				case `ArrowUp`:
					e.preventDefault(),
						i.autoComplete.active
							? i.requestTabComplete(!0)
							: i.getHistory(`up`);
					break;
				case `ArrowDown`:
					e.preventDefault(),
						i.autoComplete.active
							? i.requestTabComplete(!1)
							: i.getHistory(`down`);
					break;
				case `ArrowRight`:
					if (i.autoComplete.active) {
						let t = e.currentTarget;
						(t.selectionStart ?? 0) === t.value.length &&
							t.selectionStart === t.selectionEnd &&
							(e.preventDefault(), i.confirmTabComplete());
					}
					break;
				case `Escape`:
					i.autoComplete.active &&
						(e.preventDefault(),
						e.stopPropagation(),
						e.nativeEvent.stopImmediatePropagation(),
						i.setAutoCompleteDefault());
					break;
				case `/`:
					i.inputValue === `` &&
						r.inGame() &&
						(i.isInputCommandMode
							? (i.isInputWorldEditMode ||= !0)
							: (i.isInputCommandMode = !0),
						e.preventDefault());
					break;
				case `Backspace`:
					i.inputValue === `` &&
						(i.isInputWorldEditMode
							? ((i.isInputWorldEditMode = !1), e.preventDefault())
							: (i.isInputCommandMode &&= !1));
					break;
			}
		}
	}
	let d = Q.isMobile,
		f = i.dmTargetName,
		p = i.isInputWorldEditMode
			? { label: `//`, color: `white` }
			: i.isInputCommandMode
				? { label: `/`, color: `white` }
				: f
					? { label: `[→ ${f}] >`, color: `violet` }
					: i.channel === `team`
						? { label: `[TEAM] >`, color: `lime` }
						: i.channel === `party`
							? { label: `[PARTY] >`, color: `aqua` }
							: { label: `>`, color: `white` },
		m = i.hasMultipleChannels,
		h = D.small;
	return (
		Q.isCrazyGames && Q.isMobile && (h = `16px`),
		(0, K.jsx)(K.Fragment, {
			children: (0, K.jsxs)(O, {
				"data-chat-ui": !0,
				zIndex: s ? a6e : 4,
				pointerEvents: i.showInput ? `auto` : `none`,
				position: `fixed`,
				bottom: `calc(5px + env(safe-area-inset-bottom))`,
				left: e ?? `env(safe-area-inset-left)`,
				right: i.showInput ? `env(safe-area-inset-right)` : void 0,
				p: 2,
				w: i.showInput ? `auto` : `fit-content`,
				gap: 0,
				children: [
					i.showInput &&
						o.active &&
						(0, K.jsx)(Ntt, {
							items: o.matches,
							index: o.index,
							fontSize: h,
							maxRows: d ? 4 : void 0,
							onHover: (e) => (o.index = e),
							onPick: (e) => l(e),
							renderRow: (e, t) =>
								(0, K.jsxs)(K.Fragment, {
									children: [
										(0, K.jsx)(w, {
											as: `span`,
											fontSize: `1.25em`,
											lineHeight: `1`,
											flexShrink: 0,
											children: e.char,
										}),
										(0, K.jsxs)(w, {
											as: `span`,
											color: t ? `white` : `whiteAlpha.700`,
											whiteSpace: `nowrap`,
											children: [`:`, e.name, `:`],
										}),
									],
								}),
						}),
					i.showInput &&
						!i.isInputCommandMode &&
						!a.active &&
						!o.active &&
						(0, K.jsx)(Ltt, { fontSize: h }),
					i.showInput && d && (0, K.jsx)(Itt, { inputRef: n, fontSize: h }),
					i.showInput &&
						!d &&
						a.active &&
						(0, K.jsx)(Ntt, {
							items: a.list,
							index: a.index,
							fontSize: h,
							onHover: (e) => i.previewAutoComplete(e),
							onPick: (e) => {
								i.chooseAutoComplete(e), n.current?.focus();
							},
							renderRow: (e, t) =>
								(0, K.jsx)(w, {
									as: `span`,
									color: t ? `white` : `whiteAlpha.700`,
									whiteSpace: `nowrap`,
									children: e,
								}),
						}),
					(0, K.jsxs)(q, {
						gap: 1,
						p: 2,
						w: i.showInput ? `full` : `fit-content`,
						layerStyle: i.showInput ? `acrylic` : void 0,
						...(i.showInput ? { border: `1.5px solid black` } : { zIndex: -2 }),
						children: [
							!d &&
								!i.showInput &&
								r.inGame() &&
								r.whispers.totalUnread > 0 &&
								(0, K.jsxs)(w, {
									as: `span`,
									"data-chat-unread": ``,
									color: `black`,
									bg: `hotpink`,
									px: `0.4em`,
									fontWeight: `bold`,
									whiteSpace: `nowrap`,
									flexShrink: 0,
									children: [
										t(`messages.newCount`, { count: r.whispers.totalUnread }),
										` [`,
										Utt(`m`),
										`]`,
									],
								}),
							(!d || i.showInput) &&
								(0, K.jsx)(w, {
									as: `span`,
									color: p.color,
									whiteSpace: `nowrap`,
									flexShrink: 0,
									children: p.label,
								}),
							(0, K.jsx)(rw, {
								ref: n,
								value: i.inputValue,
								maxLength: 1020,
								onChange: (e) => {
									let t = i.inputValue,
										n = e.target.value;
									if (
										d &&
										n === t + ` ` &&
										e.target.selectionStart === n.length &&
										i.acceptSuggestionOnSpace(t)
									) {
										i.queueAutoComplete();
										let t = e.target;
										requestAnimationFrame(() =>
											t.setSelectionRange(t.value.length, t.value.length),
										);
										return;
									}
									(i.inputValue = n), i.queueAutoComplete(), c(e.target);
								},
								onSelect: (e) => c(e.currentTarget),
								height: `60%`,
								pl: 0,
								w: i.showInput ? void 0 : `13em`,
								flexShrink: i.showInput ? void 0 : 0,
								placeholder: d
									? ``
									: i.showInput
										? !i.isInputCommandMode && m
											? t(`gui.chat.switchChannels`)
											: ``
										: t(`gui.chat.placeholder`),
								bg: `transparent`,
								autoComplete: `new-password`,
								...A3,
								css: {
									"&::-webkit-contacts-auto-fill-button, &::-webkit-credentials-auto-fill-button":
										{
											visibility: `hidden`,
											display: `none !important`,
											pointerEvents: `none`,
											position: `absolute`,
											right: 0,
											width: 0,
											height: 0,
											margin: 0,
										},
								},
								style: { touchAction: `none` },
								fontSize: h,
								borderRadius: 0,
								border: `none`,
								_focus: { boxShadow: `none` },
								textDecoration: `none`,
								textShadow: mee,
								outline: `none`,
								color: `white`,
								_placeholder: { color: `whiteAlpha.500` },
								onKeyDown: u,
								onFocus: () => {
									i.showInput || i.openInput();
								},
								onBlur: () => {
									d && Date.now() - i.lastOpenedAt < 300
										? n.current?.focus()
										: i.interactingWithLog || (i.showInput && i.closeInput());
								},
							}),
						],
					}),
				],
			}),
		})
	);
});
function B7() {
	let { t: e } = Rw(),
		t = async (t, n) => {
			try {
				let r = await AX.block(t);
				return (
					$t({
						title: r.success
							? e(`friends.blocked.toast.blocked`, { user: t })
							: (r.message ?? e(`friends.blocked.toast.blockError`)),
						status: r.success ? `success` : `error`,
						position: `top-right`,
					}),
					r.success && n?.(),
					r.success
				);
			} catch {
				return (
					$t({
						title: e(`friends.blocked.toast.blockError`),
						status: `error`,
						position: `top-right`,
					}),
					!1
				);
			}
		};
	return {
		block: t,
		toggleBlock: async (n, r, i) => {
			if (AX.isBlocked(n)) {
				try {
					await AX.unblock(n),
						$t({
							title: e(`friends.blocked.toast.unblocked`, { user: r }),
							status: `info`,
							position: `top-right`,
						}),
						i?.();
				} catch {
					$t({
						title: e(`friends.blocked.toast.blockError`),
						status: `error`,
						position: `top-right`,
					});
				}
				return;
			}
			await t(r, i);
		},
	};
}
var V7 = new (class {
	target = null;
	anchor = null;
	constructor() {
		hc(this);
	}
	open(e, t) {
		(this.target = e), (this.anchor = t);
	}
	close() {
		(this.target = null), (this.anchor = null);
	}
})();
function Ktt(e) {
	for (let t of $.playerList.playerDataMap.values()) {
		if (t.uuid !== e) continue;
		let n =
			(t.id == null ? void 0 : $.world?.getPlayerById(t.id))?.profile
				?.username ?? (t.name ? N7(t.name).trim() : void 0);
		if (n) return { username: n, skin: t.skin };
	}
	let t = eX();
	for (let n of [t?.active, t?.in, t?.out]) {
		let t = n?.find((t) => t.uuid === e);
		if (t?.username) return { username: t.username, skin: t.skin };
	}
	let n = $.party.members.find((t) => t.uuid === e);
	if (n) return { username: n.username, skin: n.skin };
	let r = g1.players.find((t) => t.uuid === e);
	return r?.username ? { username: r.username, skin: r.skin } : {};
}
var qtt = `rgba(18, 18, 22, 0.97)`,
	H7 = 8,
	Jtt = L2(function () {
		let { t: e } = Rw(),
			t = (0, k.useContext)(Jj),
			{ profile: n } = (0, k.useContext)(yQ),
			{ toggleBlock: r } = B7(),
			i = (0, k.useRef)(null),
			[a, o] = (0, k.useState)(null),
			s = V7.target,
			c = V7.anchor,
			l = t.chat.showInput;
		if (
			((0, k.useEffect)(() => {
				!l && s && V7.close();
			}, [l, s]),
			(0, k.useLayoutEffect)(() => {
				if (!s || !c || !i.current) {
					o(null);
					return;
				}
				let { width: e, height: t } = i.current.getBoundingClientRect(),
					n = c.x + 6,
					r = c.y - t - 6;
				r < H7 && (r = Math.min(window.innerHeight - t - H7, c.y + 6)),
					n + e > window.innerWidth - H7 &&
						(n = Math.max(H7, window.innerWidth - H7 - e)),
					o({ left: n, top: Math.max(H7, r) });
			}, [s, c?.x, c?.y]),
			(0, k.useEffect)(() => {
				if (!s) return;
				let e = (e) => {
						(i.current &&
							e.target instanceof Node &&
							i.current.contains(e.target)) ||
							V7.close();
					},
					t = (e) => {
						e.key === `Escape` && V7.close();
					},
					n = window.setTimeout(
						() => document.addEventListener(`pointerdown`, e, !0),
						0,
					);
				return (
					document.addEventListener(`keydown`, t, !0),
					() => {
						window.clearTimeout(n),
							document.removeEventListener(`pointerdown`, e, !0),
							document.removeEventListener(`keydown`, t, !0);
					}
				);
			}, [s]),
			!s || !c)
		)
			return null;
		let u = Ktt(s.uuid),
			d = s.username ?? u.username,
			f = s.skin ?? u.skin,
			p = !!n && s.uuid === t.player?.profile?.uuid,
			m = !!n,
			h = HY.isFriend(s.uuid),
			g = eX(),
			_ = !h && !!g?.in?.some((e) => e.uuid === s.uuid),
			v = !h && !!g?.out?.some((e) => e.uuid === s.uuid),
			y = AX.isBlocked(s.uuid),
			b = [];
		return (
			p ||
				(_ && d
					? b.push({
							key: `accept`,
							label: e(`social.card.acceptRequest`),
							icon: (0, K.jsx)(s3, {}),
							onClick: () => void t.party.acceptFriendRequest(s.uuid, d),
						})
					: h ||
						b.push({
							key: `friend`,
							label: e(v ? `social.card.requestSent` : `social.menu.addFriend`),
							icon: (0, K.jsx)(c3, {}),
							disabled: !m || !d || v,
							onClick: () =>
								$3(We.userRequest(`/friends/add`, { target: d }), {
									success: e(`friends.toast.requestSent`),
									error: e(`friends.toast.requestError`),
									successCheck: (e) => e.success,
									messageOf: (e) => e.message,
									onSuccess: () => void oX(),
								}),
						}),
				h &&
					b.push({
						key: `message`,
						label: e(`social.menu.message`),
						icon: (0, K.jsx)(T4, {}),
						onClick: () => {
							t.whispers.openConversation({
								uuid: s.uuid,
								username: d ?? ``,
								skin: f,
							}),
								t.chat.setChannel(T$(s.uuid));
						},
					}),
				b.push({
					key: `party`,
					label: e(`social.menu.invite`),
					icon: (0, K.jsx)(_4, {}),
					disabled: !m || !d || !t.party.connected,
					onClick: () =>
						t.party.invitePlayerToParty({ uuid: s.uuid, username: d }),
				}),
				h &&
					t.inGame() &&
					b.push({
						key: `game`,
						label: e(`social.menu.inviteToGame`),
						icon: (0, K.jsx)(L4, {}),
						onClick: () =>
							t.party.inviteToGame({ uuid: s.uuid, username: d ?? `` }),
					})),
			d &&
				b.push({
					key: `profile`,
					label: e(`social.menu.viewProfile`),
					icon: (0, K.jsx)(x4, {}),
					onClick: () => x2e(d),
				}),
			p ||
				b.push({
					key: `block`,
					label: e(y ? `social.menu.unblock` : `social.menu.block`),
					icon: (0, K.jsx)(y4, {}),
					danger: !0,
					disabled: !m || !d,
					onClick: () => void r(s.uuid, d),
				}),
			(0, K.jsx)(fn, {
				children: (0, K.jsxs)(C, {
					ref: i,
					"data-chat-ui": !0,
					"data-testid": `player-card`,
					role: `dialog`,
					position: `fixed`,
					left: `${a?.left ?? 0}px`,
					top: `${a?.top ?? 0}px`,
					visibility: a ? `visible` : `hidden`,
					zIndex: 1800,
					minW: `14rem`,
					color: `white`,
					bg: qtt,
					backdropFilter: `blur(8px)`,
					border: `thick`,
					boxShadow: `0 6px 18px rgba(0, 0, 0, 0.5)`,
					pointerEvents: `auto`,
					onMouseDown: () => {
						t.chat.interactingWithLog = !0;
					},
					onContextMenu: (e) => e.preventDefault(),
					children: [
						(0, K.jsxs)(on, {
							align: `center`,
							gap: 3,
							px: 3,
							py: 2.5,
							borderBottom: `2px solid`,
							borderColor: `whiteAlpha.200`,
							children: [
								(0, K.jsx)(i8, { skin: f, uuid: s.uuid, size: `40px` }),
								(0, K.jsxs)(C, {
									minW: 0,
									children: [
										(0, K.jsx)(w, {
											fontSize: `md`,
											fontWeight: `bold`,
											truncate: !0,
											children: d ?? e(`social.card.unknownPlayer`),
										}),
										(h || p) &&
											(0, K.jsxs)(on, {
												align: `center`,
												gap: 1,
												color: `#5ad65a`,
												fontSize: `xs`,
												fontWeight: `bold`,
												children: [
													h && (0, K.jsx)(s3, {}),
													(0, K.jsx)(w, {
														as: `span`,
														children: e(
															p ? `social.card.you` : `social.card.friend`,
														),
													}),
												],
											}),
									],
								}),
							],
						}),
						(0, K.jsx)(C, {
							py: 1,
							children: b.map((e) =>
								(0, K.jsxs)(
									on,
									{
										role: `menuitem`,
										"aria-disabled": e.disabled || void 0,
										align: `center`,
										gap: 3,
										px: 3,
										py: 1.5,
										fontSize: `sm`,
										cursor: e.disabled ? `default` : `pointer`,
										opacity: e.disabled ? 0.45 : 1,
										color: e.danger ? `#ff6b6b` : void 0,
										_hover: e.disabled ? void 0 : { bg: `whiteAlpha.200` },
										onClick: () => {
											e.disabled || (Kr(), e.onClick(), V7.close());
										},
										children: [
											e.icon,
											(0, K.jsx)(w, { as: `span`, children: e.label }),
										],
									},
									e.key,
								),
							),
						}),
					],
				}),
			})
		);
	}),
	Ytt = 5e3,
	Xtt = 300;
function Ztt(e) {
	let t = new Date(e ?? Date.now());
	return `[${t.getHours().toString().padStart(2, `0`)}:${t.getMinutes().toString().padStart(2, `0`)}:${t.getSeconds().toString().padStart(2, `0`)}]`;
}
var Qtt = ({ skin: e, uuid: t, level: n, onClick: r }) => {
		let [i, a] = (0, k.useState)(null),
			s = x1(),
			c = r8(t, e);
		return (
			(0, k.useEffect)(() => {
				let e = !1;
				return (
					S1((t) => {
						e || a(t);
					}, c),
					() => {
						e = !0;
					}
				);
			}, [c, s]),
			i
				? (0, K.jsx)(nw, {
						src: i,
						display: `inline-block`,
						verticalAlign: `text-bottom`,
						width: `1.4em`,
						height: `1.4em`,
						mr: `0.35em`,
						alt: ``,
						border: `0.14em solid`,
						borderColor: o(n),
						css: { imageRendering: `pixelated`, boxSizing: `border-box` },
						cursor: r ? `pointer` : void 0,
						onClick: r,
						"data-testid": r ? `chat-head` : void 0,
					})
				: null
		);
	},
	$tt = L2(function ({ data: e, showAll: t }) {
		let { chat: n } = (0, k.useContext)(Jj),
			r = n.showInput,
			[i] = T.alwaysShowChat.useValue(),
			[a] = T.chatTimestamps.useValue(),
			[o, s] = (0, k.useState)(!0),
			[c, l] = (0, k.useState)(!1),
			u = e.text ?? ``,
			{ text: d, translated: f } = jtt(u);
		if (
			((0, k.useEffect)(() => {
				if (i || r) {
					l(!1), s(!0);
					return;
				}
				let e,
					t = setTimeout(() => {
						l(!0), (e = setTimeout(() => s(!1), Xtt));
					}, Ytt);
				return () => {
					clearTimeout(t), clearTimeout(e);
				};
			}, [i, r, t]),
			!o)
		)
			return null;
		let p = e.from,
			m = HY.isFriend(p),
			h =
				p && p !== Z.profile.uuid
					? (t) => {
							t.preventDefault(),
								t.stopPropagation(),
								V7.open(
									{ uuid: p, skin: e.headSkin },
									{ x: t.clientX, y: t.clientY },
								);
						}
					: void 0;
		return (0, K.jsx)(C, {
			m: 0,
			p: 0,
			opacity: +!c,
			transition: `opacity ${Xtt / 1e3}s ease-out`,
			css: { contentVisibility: `auto`, containIntrinsicSize: `auto 1em` },
			children: (0, K.jsx)(YC, {
				width: `auto`,
				display: `inline-block`,
				p: 0,
				pl: `4px`,
				pr: `10px`,
				wordBreak: `break-word`,
				title: f ? N7(u) : void 0,
				children: (0, K.jsxs)(w, {
					fontSize: [`2xs`, `2xs`, `xs`, `sm`],
					color: e.color,
					as: `span`,
					overflowWrap: `break-word`,
					children: [
						a &&
							(0, K.jsx)(w, {
								as: `span`,
								color: `rgba(255, 255, 255, 0.5)`,
								mr: `0.4em`,
								children: Ztt(e.t),
							}),
						m &&
							(0, K.jsx)(C, {
								as: `span`,
								display: `inline-block`,
								verticalAlign: `text-bottom`,
								mr: `0.3em`,
								color: `#5ad65a`,
								title: `Friend`,
								"data-testid": `chat-friend-icon`,
								cursor: h ? `pointer` : void 0,
								onClick: h,
								children: (0, K.jsx)(s3, {}),
							}),
						e.headSkin &&
							(0, K.jsx)(Qtt, {
								skin: e.headSkin,
								uuid: e.from,
								level: e.headLevel,
								onClick: h,
							}),
						(0, K.jsx)(Pt, {
							data: d,
							color: e.color,
							whiteSpace: `pre-wrap`,
							allowCommandLinks: !0,
							allowUrlLinks: !0,
						}),
						(0, K.jsx)(`br`, {}),
					],
				}),
			}),
		});
	}),
	ent = L2(function ({ leftOffset: e }) {
		let { chat: t } = (0, k.useContext)(Jj),
			n = t.showInput,
			[r] = T.hideChat.useValue(),
			i = Z.profile.uuid,
			a = r
				? t.log.filter((e) => !(e.publicChat && e.from && e.from !== i))
				: t.log,
			[o] = T.chatMaxMessages.useValue(),
			s = o >= 550 ? a.length : o,
			[c] = T.chatScale.useValue(),
			[l, u] = k.useState(0),
			d = Q.isEscapeMenuOpen() && n,
			f = Q.isChatHidden(),
			[p] = T.streamerMode.useValue(),
			m = (0, k.useRef)(null);
		if (
			((0, k.useEffect)(() => {
				n || m.current?.scrollTo(0, 0), n && u((e) => e + 1);
			}, [n]),
			(0, k.useEffect)(() => {
				let e = () => {
					t.interactingWithLog = !1;
				};
				return (
					window.addEventListener(`mouseup`, e),
					() => window.removeEventListener(`mouseup`, e)
				);
			}, [t]),
			(0, k.useEffect)(() => {
				if (!n) return;
				let e = (e) => {
					e.target?.closest(`[data-chat-ui]`) || t.closeInput();
				};
				return (
					window.addEventListener(`mousedown`, e, !0),
					() => window.removeEventListener(`mousedown`, e, !0)
				);
			}, [t, n]),
			f)
		)
			return null;
		let h = (0, K.jsxs)(K.Fragment, {
			children: [
				(0, K.jsx)(Gtt, { leftOffset: e }),
				(0, K.jsx)(Jtt, {}),
				(0, K.jsx)(C, {
					ref: m,
					"data-chat-ui": !0,
					zIndex: d ? a6e : 3,
					position: `fixed`,
					left: e ?? `env(safe-area-inset-left)`,
					ml: 2,
					bottom: Q.isMobile && n ? `8.6em` : `6em`,
					width: `45vw`,
					maxWidth: `600px`,
					maxHeight: n ? `65vh` : `30vh`,
					lineHeight: [`0.6em`, `0.8em`, `1em`, `1.2em`],
					transform: `scale(${c / 100})`,
					transformOrigin: `bottom left`,
					display: `flex`,
					overflow: n ? `auto` : `hidden`,
					flexDirection: `column-reverse`,
					userSelect: n ? `text` : `none`,
					pointerEvents: n ? `auto` : `none`,
					cursor: n ? `text` : void 0,
					onMouseDown: () => {
						n && (t.interactingWithLog = !0);
					},
					layerStyle: `acrylic`,
					children: (0, K.jsx)(`div`, {
						children: a.slice(-s).map((e, t) => {
							let n = a.length - s + t;
							return (0, K.jsx)($tt, { data: e, showAll: l }, n);
						}),
					}),
				}),
			],
		});
		return d
			? (0, K.jsx)(fn, {
					children: (0, K.jsx)(C, {
						visibility: p ? `hidden` : `inherit`,
						children: h,
					}),
				})
			: h;
	}),
	tnt = L2(function ({ navOnLeft: e }) {
		let t = (0, k.useContext)(Jj),
			n = t.party.inParty || t.whispers.hasActiveSession;
		return (
			(0, k.useEffect)(() => {
				n && t.chat.ensureChannelAvailable();
			}, [n, t]),
			(0, k.useEffect)(() => {
				let e = (e) => {
					if (e.key !== `Enter` || e.repeat || !n || t.chat.showInput) return;
					let r = document.activeElement;
					(r && r !== document.body) ||
						(e.preventDefault(),
						t.chat.ensureChannelAvailable(),
						t.chat.openInput());
				};
				return (
					window.addEventListener(`keydown`, e),
					() => window.removeEventListener(`keydown`, e)
				);
			}, [t, n]),
			!n || (!t.party.inParty && !t.chat.showInput)
				? null
				: (0, K.jsx)(ent, { leftOffset: e ? G8e : void 0 })
		);
	}),
	nnt = (e) =>
		(0, K.jsx)(M6, {
			isOpen: e.isOpen,
			onClose: () => {
				e.onClose();
			},
			title: `Partner Sites`,
			size: `xl`,
			children: (0, K.jsxs)(O, {
				alignItems: `flex-start`,
				pb: `1em`,
				children: [
					(0, K.jsx)(Ut, {
						href: `https://crazygames.com`,
						target: `_blank`,
						rel: `noopener noreferrer`,
						children: `crazygames.com`,
					}),
					!Q.isCrazyGames &&
						(0, K.jsxs)(K.Fragment, {
							children: [
								(0, K.jsx)(Ut, {
									href: `https://now.gg`,
									target: `_blank`,
									rel: `noopener noreferrer`,
									children: `now.gg`,
								}),
								(0, K.jsx)(Ut, {
									href: `https://iogames.space`,
									target: `_blank`,
									rel: `noopener noreferrer`,
									children: `iogames.space`,
								}),
								(0, K.jsx)(Ut, {
									href: `https://policies.google.com/technologies/partner-sites`,
									target: `_blank`,
									rel: `noopener noreferrer`,
									children: `Google Policies`,
								}),
								(0, K.jsx)(Ut, {
									href: `https://kevin.games/`,
									target: `_blank`,
									title: `Free Online Games`,
									children: `Kevin Games`,
								}),
								(0, K.jsx)(Ut, {
									href: `https://iogamesonly.com`,
									target: `_blank`,
									rel: `noopener noreferrer`,
									children: `iogamesonly.com`,
								}),
							],
						}),
				],
			}),
		}),
	U7 = ({ isOpen: e, onClose: t, title: n, children: r }) =>
		(0, K.jsxs)(p4, {
			isOpen: e,
			onClose: t,
			isCentered: !0,
			size: `2xl`,
			scrollBehavior: `inside`,
			children: [
				(0, K.jsx)(s4, {}),
				(0, K.jsxs)(c4, {
					children: [
						(0, K.jsx)(l4, { fontSize: D.heading, pr: `3em`, children: n }),
						(0, K.jsx)(f4, {}),
						(0, K.jsx)(u4, {
							pb: 6,
							css: {
								"& p": { mb: 3, lineHeight: 1.6 },
								"& ul, & ol": { pl: 6, mb: 3 },
								"& li": { mb: 1 },
							},
							children: r,
						}),
					],
				}),
			],
		}),
	rnt = {
		comment: `// mapping of name to internally hard coded key which represents the action`,
		TODO: `// TODO: add in future // ['HEADER', 'Gameplay'], // ['Attack/Destroy', ''], // ['Pick Block', ''], // ['Use Item/Place Block', ''], `,
		rows: [
			[`HEADER`, `Movement`],
			[`Jump`, `space`],
			[`Crouch`, `alt`],
			[`Sprint`, `shift`],
			[`Strafe Left`, `a`],
			[`Strafe Right`, `d`],
			[`Walk Backwards`, `s`],
			[`Walk Forwards`, `w`],
			[`HEADER`, `Multiplayer`],
			[`List Players`, `tab`],
			[`Open Chat`, `enter`],
			[`Open Command`, `slash`],
			[`Open Messages`, `m`],
			[`HEADER`, `Miscellaneous`],
			[`Toggle HUD`, `f1`],
			[`Take Screenshot`, `f2`],
			[`Toggle Perspective`, `f5`],
			[`Emote Wheel`, `v`],
			[`Zoom`, `x`],
			[`Minimap Zoom In`, `minimapZoomIn`],
			[`Minimap Zoom Out`, `minimapZoomOut`],
			[`Debug Info`, `f3`],
			[`Cinematic Mode`, `f8`],
			[`Streamer Mode`, `f9`],
			[`HEADER`, `Inventory`],
			[`Drop Selected Item`, `q`],
			[`Swap Item With Off-Hand`, `f`],
			[`Open/Close Inventory`, `e`],
			[`Hotbar Slot 1`, `1`],
			[`Hotbar Slot 2`, `2`],
			[`Hotbar Slot 3`, `3`],
			[`Hotbar Slot 4`, `4`],
			[`Hotbar Slot 5`, `5`],
			[`Hotbar Slot 6`, `6`],
			[`Hotbar Slot 7`, `7`],
			[`Hotbar Slot 8`, `8`],
			[`Hotbar Slot 9`, `9`],
		],
	},
	W7 = ({ children: e }) =>
		(0, K.jsx)(w, { fontSize: D.body, opacity: 0.95, children: e }),
	G7 = ({ children: e }) => (0, K.jsx)(lS, { size: `sm`, pt: 1, children: e }),
	K7 = ({ children: e }) =>
		(0, K.jsx)(w, { fontSize: D.small, opacity: 0.85, children: e }),
	q7 = ({ items: e }) =>
		(0, K.jsx)(cw, {
			as: `ul`,
			listStyleType: `disc`,
			ps: `1em`,
			gap: 1,
			pl: 4,
			fontSize: D.small,
			opacity: 0.85,
			children: e.map((e, t) => (0, K.jsx)(lw, { children: e }, t)),
		}),
	int = (e) => {
		let t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
		if (!t) return null;
		let n = parseInt(t[1], 16);
		return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
	},
	ant = ({ index: e, accentRgb: t, accent: n, children: r }) =>
		(0, K.jsxs)(q, {
			gap: 2.5,
			align: `start`,
			children: [
				(0, K.jsx)(GC, {
					w: `1.6em`,
					h: `1.6em`,
					flexShrink: 0,
					borderRadius: 6,
					bg: `rgba(${t},0.18)`,
					color: n,
					fontSize: D.caption,
					fontWeight: 700,
					mt: `0.1em`,
					children: e + 1,
				}),
				(0, K.jsx)(w, {
					fontSize: D.small,
					opacity: 0.9,
					lineHeight: 1.4,
					children: r,
				}),
			],
		}),
	ont = ({
		name: e,
		image: t,
		description: n,
		content: r,
		open: i,
		onToggle: a,
	}) => {
		let { i18n: o } = Rw(),
			s = r ? x9e[o.language]?.[r.slug] : void 0,
			c = s?.tagline ?? r?.tagline ?? n,
			l = s?.how ?? r?.how ?? [],
			u = r?.color ?? `#14b8a6`,
			d = int(u) ?? `20,184,166`,
			f = !!r;
		return (0, K.jsxs)(C, {
			borderRadius: `md`,
			bg: `rgba(255, 255, 255, 0.06)`,
			border: `1px solid`,
			borderColor: i ? `rgba(${d},0.55)` : `transparent`,
			children: [
				(0, K.jsxs)(q, {
					as: f ? `button` : void 0,
					onClick: f ? a : void 0,
					align: `center`,
					gap: 3,
					p: 2,
					w: `full`,
					textAlign: `start`,
					cursor: f ? `pointer` : void 0,
					_hover: f ? { bg: `rgba(255, 255, 255, 0.05)` } : void 0,
					children: [
						(0, K.jsx)(nw, {
							src: t,
							alt: e,
							boxSize: `3.25em`,
							flexShrink: 0,
							borderRadius: `md`,
							objectFit: `cover`,
							draggable: !1,
						}),
						(0, K.jsxs)(C, {
							flex: 1,
							minW: 0,
							children: [
								(0, K.jsx)(w, {
									fontSize: D.small,
									fontWeight: 700,
									children: e,
								}),
								(0, K.jsx)(w, {
									fontSize: D.caption,
									opacity: 0.8,
									children: c,
								}),
							],
						}),
						f &&
							(0, K.jsx)(C, {
								flexShrink: 0,
								opacity: 0.7,
								transform: i ? `rotate(90deg)` : void 0,
								transition: `transform 0.15s ease`,
								children: (0, K.jsx)(S3, {}),
							}),
					],
				}),
				i &&
					r &&
					(0, K.jsxs)(O, {
						align: `stretch`,
						gap: 3,
						px: 3,
						pb: 3,
						pt: 1,
						children: [
							r.objective &&
								(0, K.jsxs)(q, {
									gap: 2,
									align: `start`,
									children: [
										(0, K.jsx)(C, {
											color: u,
											mt: `0.15em`,
											flexShrink: 0,
											children: (0, K.jsx)(a3, {}),
										}),
										(0, K.jsxs)(w, {
											fontSize: D.small,
											opacity: 0.95,
											children: [
												(0, K.jsx)(`strong`, { children: `Goal:` }),
												` `,
												r.objective,
											],
										}),
									],
								}),
							(0, K.jsx)(O, {
								align: `stretch`,
								gap: 2,
								children: l.map((e, t) =>
									(0, K.jsx)(
										ant,
										{ index: t, accent: u, accentRgb: d, children: e },
										t,
									),
								),
							}),
							r.tips &&
								r.tips.length > 0 &&
								(0, K.jsxs)(C, {
									children: [
										(0, K.jsxs)(q, {
											gap: 2,
											pb: 1,
											children: [
												(0, K.jsx)(C, {
													color: u,
													children: (0, K.jsx)(H4, {}),
												}),
												(0, K.jsx)(w, {
													fontSize: D.small,
													fontWeight: 700,
													children: `Tips`,
												}),
											],
										}),
										(0, K.jsx)(q7, { items: r.tips }),
									],
								}),
						],
					}),
			],
		});
	},
	snt = ({ servers: e }) => {
		let [t, n] = (0, k.useState)(null);
		return (0, K.jsx)(O, {
			align: `stretch`,
			gap: 2,
			children: Object.entries(e).map(([e, r]) =>
				(0, K.jsx)(
					ont,
					{
						name: r.name,
						image: r.image,
						description: r.description,
						content: k9e[e],
						open: t === e,
						onToggle: () => n((t) => (t === e ? null : e)),
					},
					e,
				),
			),
		});
	},
	cnt = {
		space: `Space`,
		shift: `Shift`,
		alt: `Alt`,
		ctrl: `Ctrl`,
		tab: `Tab`,
		enter: `Enter`,
		slash: `/`,
		esc: `Esc`,
		up: `↑`,
		down: `↓`,
		left: `←`,
		right: `→`,
	},
	lnt = (e) => cnt[e] ?? e.toUpperCase(),
	unt = (() => {
		let e = [];
		for (let [t, n] of rnt.rows)
			t === `HEADER`
				? e.push({ header: n, rows: [] })
				: e.length && e[e.length - 1].rows.push([t, n]);
		return e;
	})(),
	J7 = ({ children: e }) =>
		(0, K.jsx)(C, {
			as: `span`,
			display: `inline-flex`,
			alignItems: `center`,
			justifyContent: `center`,
			minW: `1.9em`,
			px: 2,
			py: `0.15em`,
			bg: `rgba(0, 0, 0, 0.35)`,
			border: `1px solid rgba(255, 255, 255, 0.25)`,
			borderRadius: `2px`,
			fontSize: D.caption,
			fontWeight: 700,
			lineHeight: 1.4,
			color: `rgba(255, 255, 255, 0.92)`,
			whiteSpace: `nowrap`,
			children: e,
		}),
	Y7 = ({ action: e, keys: t }) =>
		(0, K.jsxs)(q, {
			justify: `space-between`,
			w: `full`,
			py: 0.5,
			children: [
				(0, K.jsx)(w, { fontSize: D.small, opacity: 0.9, children: e }),
				(0, K.jsx)(C, { flexShrink: 0, children: t }),
			],
		}),
	X7 = [
		{
			id: `overview`,
			label: `Overview`,
			icon: (0, K.jsx)(E4, { color: `#7fb6ff` }),
			content: (0, K.jsxs)(O, {
				align: `stretch`,
				gap: 4,
				children: [
					(0, K.jsx)(W7, {
						children: `Welcome to Miniblox — a free, multiplayer voxel sandbox you play right in your browser, no download required. Mine, build, craft and battle across survival worlds, creative builds and dozens of competitive minigames, on desktop or mobile.`,
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Getting started` }),
							(0, K.jsx)(q7, {
								items: [
									(0, K.jsxs)(K.Fragment, {
										children: [
											`Press `,
											(0, K.jsx)(`strong`, { children: `Play` }),
											` and pick a game mode or minigame to jump straight in.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											`Choose `,
											(0, K.jsx)(`strong`, { children: `Browse` }),
											` to see the list of active games and join one that already has players.`,
										],
									}),
									(0, K.jsx)(K.Fragment, {
										children: `Creating an account is optional but recommended — it saves your coins, skins, friends and stats across devices.`,
									}),
								],
							}),
						],
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Around the title screen` }),
							(0, K.jsx)(q7, {
								items: [
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Settings` }),
											` — graphics, audio, controls, language and more.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Friends & Party` }),
											` — add friends and team up to queue together.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Achievements` }),
											` — complete quests and unlock lifetime badges.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Shop` }),
											` — spend coins on skins and cosmetics.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Rankings` }),
											` — see how you stack up on the leaderboards.`,
										],
									}),
								],
							}),
						],
					}),
					(0, K.jsx)(K7, {
						children: `Use the tabs on the left to dig into game modes, minigames, your own planets, controls and more.`,
					}),
				],
			}),
		},
		{
			id: `gamemodes`,
			label: `Game Modes`,
			icon: (0, K.jsx)(k4, { color: `#6fd08a` }),
			content: (0, K.jsxs)(O, {
				align: `stretch`,
				gap: 4,
				children: [
					(0, K.jsx)(W7, {
						children: `The sandbox modes are where you build, mine and survive at your own pace. Start one solo or open it up to friends as your own planet. Click a mode to see its full guide.`,
					}),
					(0, K.jsx)(snt, { servers: S7e }),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Survival vs. Creative` }),
							(0, K.jsxs)(K7, {
								children: [
									`In `,
									(0, K.jsx)(`strong`, { children: `Survival` }),
									` you start with nothing: gather resources, manage your hunger and health, fight off monsters at night and craft your way to better gear. `,
									(0, K.jsx)(`strong`, { children: `Creative` }),
									` gives you unlimited blocks and free flight so you can build anything you can imagine. `,
									(0, K.jsx)(`strong`, { children: `SkyBlock` }),
									` and `,
									(0, K.jsx)(`strong`, { children: `OneBlock` }),
									` are survival twists that strand you on a tiny island — or a single block — and challenge you to expand from almost nothing.`,
								],
							}),
						],
					}),
				],
			}),
		},
		{
			id: `minigames`,
			label: `Minigames`,
			icon: (0, K.jsx)(L4, { color: `#e0b48c` }),
			content: (0, K.jsxs)(O, {
				align: `stretch`,
				gap: 4,
				children: [
					(0, K.jsx)(W7, {
						children: `Jump into fast-paced, competitive rounds with players from around the world. Win matches to climb the leaderboards and earn coins. Click a minigame to learn its goal, how a round plays out, and a few tips to win.`,
					}),
					(0, K.jsx)(snt, { servers: N5 }),
				],
			}),
		},
		{
			id: `planets`,
			label: `Planets`,
			icon: (0, K.jsx)(z4, { color: `#f2c84b` }),
			content: (0, K.jsxs)(O, {
				align: `stretch`,
				gap: 4,
				children: [
					(0, K.jsx)(W7, {
						children: `Planets are your own persistent worlds. Create one, build it up over time, and invite friends to join you — your progress is saved so you can pick up right where you left off.`,
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Creating a planet` }),
							(0, K.jsxs)(K7, {
								children: [
									`Open `,
									(0, K.jsx)(`strong`, { children: `Planets` }),
									` from the play menu and create a new world. You choose its name, game mode (Survival, Creative or Adventure) and world type, then it's yours to shape.`,
								],
							}),
						],
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `World types` }),
							(0, K.jsx)(q7, {
								items: [
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Normal` }),
											` — varied terrain with biomes, caves and structures to explore.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Flat` }),
											` — a clean, level canvas, ideal for building.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Void` }),
											` — empty space to build from scratch.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `SkyBlock / OneBlock` }),
											` — survival challenge worlds that start from a single island or block.`,
										],
									}),
								],
							}),
						],
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Sharing & access` }),
							(0, K.jsx)(K7, {
								children: `Set a planet to public so anyone can drop in, or keep it private and invite only your friends. You control who can access and build, and you can manage members at any time from the planet's settings. Use custom seeds to generate a world exactly the way you like it.`,
							}),
						],
					}),
				],
			}),
		},
		{
			id: `social`,
			label: `Social`,
			icon: (0, K.jsx)(u3, { color: `#5aa8ff` }),
			content: (0, K.jsxs)(O, {
				align: `stretch`,
				gap: 4,
				children: [
					(0, K.jsx)(W7, {
						children: `Miniblox is better with friends. Add them, party up, and take on minigames or build together as a team.`,
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Friends` }),
							(0, K.jsxs)(K7, {
								children: [
									`Send and accept friend requests from the `,
									(0, K.jsx)(`strong`, { children: `Friends` }),
									` panel. See who's online and jump into games together.`,
								],
							}),
						],
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Parties` }),
							(0, K.jsxs)(K7, {
								children: [
									`Invite friends to a `,
									(0, K.jsx)(`strong`, { children: `Party` }),
									` to queue for minigames as a group — you'll be placed on the same team and join games together.`,
								],
							}),
						],
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Invites & custom rooms` }),
							(0, K.jsx)(K7, {
								children: `Host your own planet and share an invite so friends can join directly. You can also hop into any active game from the Browse list.`,
							}),
						],
					}),
				],
			}),
		},
		{
			id: `progression`,
			label: `Progression`,
			icon: (0, K.jsx)(w4, { color: `#ffcf4b` }),
			content: (0, K.jsxs)(O, {
				align: `stretch`,
				gap: 4,
				children: [
					(0, K.jsx)(W7, {
						children: `Earn rewards as you play and show off your style and skill.`,
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Coins` }),
							(0, K.jsxs)(K7, {
								children: [
									`Collect coins by playing games and from your daily login bonus, then spend them in the `,
									(0, K.jsx)(`strong`, { children: `Shop` }),
									` on new skins and cosmetics. Logging in every day keeps the bonus stacking up.`,
								],
							}),
						],
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Achievements` }),
							(0, K.jsxs)(K7, {
								children: [
									`Open `,
									(0, K.jsx)(`strong`, { children: `Achievements` }),
									` for daily and weekly `,
									(0, K.jsx)(`strong`, { children: `Quests` }),
									` (extra coins) and lifetime`,
									` `,
									(0, K.jsx)(`strong`, { children: `Badges` }),
									` that show on your profile — objectives to chip away at every time you play.`,
								],
							}),
						],
					}),
					(0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(G7, { children: `Rankings & stats` }),
							(0, K.jsxs)(K7, {
								children: [
									`Win minigames to climb the `,
									(0, K.jsx)(`strong`, { children: `Rankings` }),
									` leaderboards. Your wins, kills and other stats are tracked on your profile so you can measure your progress over time.`,
								],
							}),
						],
					}),
				],
			}),
		},
		{
			id: `controls`,
			label: `Controls`,
			icon: (0, K.jsx)(_1e, { color: `#c98cff` }),
			content: (0, K.jsx)(
				() =>
					(0, K.jsxs)(O, {
						align: `stretch`,
						gap: 4,
						children: [
							(0, K.jsxs)(W7, {
								children: [
									`Miniblox plays like a classic voxel sandbox. Move with the keyboard, look and interact with the mouse, and open menus with the keys below. Every binding here can be remapped under `,
									(0, K.jsx)(`strong`, { children: `Settings → Controls` }),
									`.`,
								],
							}),
							(0, K.jsxs)(C, {
								children: [
									(0, K.jsx)(G7, { children: `Mouse` }),
									(0, K.jsxs)(O, {
										align: `stretch`,
										gap: 0,
										pt: 1,
										children: [
											(0, K.jsx)(Y7, {
												action: `Look around`,
												keys: (0, K.jsx)(w, {
													fontSize: D.caption,
													opacity: 0.7,
													children: `Move mouse`,
												}),
											}),
											(0, K.jsx)(Y7, {
												action: `Break block / Attack`,
												keys: (0, K.jsx)(J7, { children: `Left Click` }),
											}),
											(0, K.jsx)(Y7, {
												action: `Place block / Use item`,
												keys: (0, K.jsx)(J7, { children: `Right Click` }),
											}),
											(0, K.jsx)(Y7, {
												action: `Change hotbar slot`,
												keys: (0, K.jsx)(w, {
													fontSize: D.caption,
													opacity: 0.7,
													children: `Scroll wheel`,
												}),
											}),
										],
									}),
								],
							}),
							unt.map((e) =>
								(0, K.jsxs)(
									C,
									{
										children: [
											(0, K.jsx)(G7, { children: e.header }),
											(0, K.jsx)(O, {
												align: `stretch`,
												gap: 0,
												pt: 1,
												children: e.rows.map(([e, t]) =>
													(0, K.jsx)(
														Y7,
														{
															action: e,
															keys: (0, K.jsx)(J7, { children: lnt(t) }),
														},
														e,
													),
												),
											}),
										],
									},
									e.header,
								),
							),
							(0, K.jsx)(vw, { opacity: 0.2 }),
							(0, K.jsx)(K7, {
								children: `Playing on a phone or tablet? Miniblox has full touch controls — an on-screen joystick to move, a jump button, and tap-to-place / tap-to-break gestures. Rotate your device to landscape for the best experience.`,
							}),
						],
					}),
				{},
			),
		},
		{
			id: `tips`,
			label: `Tips & FAQ`,
			icon: (0, K.jsx)(H4, { color: `#f28cae` }),
			content: (0, K.jsx)(
				() =>
					(0, K.jsxs)(O, {
						align: `stretch`,
						gap: 4,
						children: [
							(0, K.jsx)(W7, {
								children: `A few pointers to get the most out of Miniblox.`,
							}),
							(0, K.jsx)(q7, {
								items: [
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Running slow?` }),
											` Open `,
											(0, K.jsx)(`strong`, { children: `Settings → Graphics` }),
											` and lower the render distance, or hit`,
											` `,
											(0, K.jsx)(`strong`, { children: `Optimize FPS` }),
											` for a one-tap performance preset.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Make it yours.` }),
											` Remap any key under `,
											(0, K.jsx)(`strong`, { children: `Settings → Controls` }),
											`, and swap textures or shaders to change the look.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Stuck or need help?` }),
											` Use `,
											(0, K.jsx)(`strong`, { children: `Contact` }),
											` to report a bug, report a player, or message us on Discord.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Play fair.` }),
											` Hacks, autoclickers and cheats are against the rules — check the Game Rules in the footer.`,
										],
									}),
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(`strong`, { children: `Join the community.` }),
											` Hop into our Discord to find teammates, share builds and keep up with updates.`,
										],
									}),
								],
							}),
							Q.isMobile &&
								(0, K.jsx)(K7, {
									children: `On mobile, rotate to landscape and use the on-screen joystick and buttons. You can fine-tune touch controls in Settings.`,
								}),
						],
					}),
				{},
			),
		},
	],
	dnt = {
		"&::-webkit-scrollbar": { width: `8px` },
		"&::-webkit-scrollbar-thumb": { background: `rgba(255, 255, 255, 0.25)` },
		"&::-webkit-scrollbar-track": { background: `transparent` },
	},
	fnt = () => {
		let [e, t] = (0, k.useState)(X7[0].id),
			n = X7.find((t) => t.id === e) ?? X7[0];
		return (0, K.jsxs)(C, {
			display: `flex`,
			flexDirection: `row`,
			flex: `1`,
			minH: 0,
			h: `full`,
			w: `full`,
			overflow: `hidden`,
			children: [
				(0, K.jsx)(O, {
					w: [`4em`, `12em`],
					flexShrink: 0,
					align: `stretch`,
					gap: 1,
					py: 2,
					borderRight: `thick`,
					overflowY: `auto`,
					children: X7.map((n) => {
						let r = e === n.id;
						return (0, K.jsxs)(
							q,
							{
								as: `button`,
								onClick: () => t(n.id),
								gap: 3,
								px: 3,
								py: 2,
								border: `2px solid`,
								borderColor: r ? `#fff` : `transparent`,
								bg: r ? L8 : `transparent`,
								_hover: {
									bg: r ? L8 : `hsla(0, 0.00%, 100.00%, 0.08)`,
									cursor: `pointer`,
								},
								justifyContent: [`center`, `flex-start`],
								children: [
									(0, K.jsx)(GC, {
										boxSize: `1.6em`,
										flexShrink: 0,
										fontSize: `lg`,
										children: n.icon,
									}),
									(0, K.jsx)(w, {
										display: [`none`, `block`],
										fontSize: `md`,
										whiteSpace: `nowrap`,
										children: n.label,
									}),
								],
							},
							n.id,
						);
					}),
				}),
				(0, K.jsxs)(O, {
					flex: 1,
					minH: 0,
					align: `stretch`,
					gap: 0,
					children: [
						(0, K.jsx)(C, {
							flexShrink: 0,
							px: [3, 4],
							pt: [3, 4],
							pb: 3,
							pr: [`3em`, `3.5em`],
							children: (0, K.jsx)(lS, {
								size: `lg`,
								textAlign: [`center`, `left`],
								children: n.label,
							}),
						}),
						(0, K.jsx)(C, {
							flex: 1,
							minH: 0,
							w: `full`,
							px: [3, 4],
							pb: 4,
							overflowY: `auto`,
							overflowX: `hidden`,
							css: dnt,
							fontSize: D.body,
							children: n.content,
						}),
					],
				}),
			],
		});
	},
	pnt = ({ isOpen: e, onClose: t }) =>
		(0, K.jsxs)(p4, {
			isOpen: e,
			onClose: t,
			isCentered: !0,
			children: [
				(0, K.jsx)(s4, {}),
				(0, K.jsxs)(c4, {
					w: [`96vw`, `92vw`, `90vw`],
					maxW: `950px`,
					h: Jee,
					maxH: `760px`,
					children: [
						(0, K.jsx)(f4, { zIndex: 3 }),
						(0, K.jsx)(u4, {
							px: 0,
							py: 0,
							display: `flex`,
							flexDirection: `row`,
							flex: `1`,
							minH: 0,
							overflow: `hidden`,
							children: (0, K.jsx)(fnt, {}),
						}),
					],
				}),
			],
		}),
	mnt = () =>
		(0, K.jsxs)(K.Fragment, {
			children: [
				(0, K.jsx)(`p`, {
					children: `At Miniblox, accessible from https://miniblox.io, we respect the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Miniblox and how we use it.`,
				}),
				(0, K.jsx)(`p`, {
					children: `If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at support@miniblox.io`,
				}),
				(0, K.jsx)(`p`, {
					children: `This Privacy Policy applies only to our online activities and is valid for visitors to our website with regards to the information that they shared and/or collect in Miniblox. This policy is not applicable to any information collected offline or via channels other than this website.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Consent` }),
				(0, K.jsx)(`p`, {
					children: `By using our website, you hereby consent to our Privacy Policy and agree to its terms.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Information we collect` }),
				(0, K.jsx)(`p`, {
					children: `The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.`,
				}),
				(0, K.jsx)(`p`, {
					children: `If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.`,
				}),
				(0, K.jsx)(`p`, {
					children: `When you register for an Account, we may ask for your contact information, including items such as name, company name, address, email address, and telephone number.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `How we use your information` }),
				(0, K.jsx)(`p`, {
					children: `We use the information we collect in various ways, including to:`,
				}),
				(0, K.jsxs)(`ul`, {
					children: [
						(0, K.jsx)(`li`, {
							children: `Provide, operate, and maintain our website`,
						}),
						(0, K.jsx)(`li`, {
							children: `Improve, personalize, and expand our website`,
						}),
						(0, K.jsx)(`li`, {
							children: `Understand and analyze how you use our website`,
						}),
						(0, K.jsx)(`li`, {
							children: `Develop new products, services, features, and functionality`,
						}),
						(0, K.jsx)(`li`, {
							children: `Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes`,
						}),
						(0, K.jsx)(`li`, { children: `Send you emails` }),
						(0, K.jsx)(`li`, { children: `Find and prevent fraud` }),
					],
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Log Files` }),
				(0, K.jsx)(`p`, {
					children: `Miniblox follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users' movement on the website, and gathering demographic information.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Cookies and Web Beacons` }),
				(0, K.jsx)(`p`, {
					children: `Like any other website, Miniblox uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, {
					size: `md`,
					children: `Google DoubleClick DART Cookie`,
				}),
				(0, K.jsxs)(`p`, {
					children: [
						`Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to this site and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL -`,
						` `,
						(0, K.jsx)(`a`, {
							href: `https://policies.google.com/technologies/ads`,
							children: `https://policies.google.com/technologies/ads`,
						}),
					],
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, {
					size: `md`,
					children: `Advertising Partners Privacy Policies`,
				}),
				(0, K.jsx)(`p`, {
					children: `You may consult this list to find the Privacy Policy for each of the advertising partners of Miniblox.`,
				}),
				(0, K.jsx)(`p`, {
					children: `Third-party ad servers or ad networks uses technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on Miniblox, which are sent directly to users' browser. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit.`,
				}),
				(0, K.jsx)(`p`, {
					children: `Note that Miniblox has no access to or control over these cookies that are used by third-party advertisers.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, {
					size: `md`,
					children: `Third Party Privacy Policies`,
				}),
				(0, K.jsx)(`p`, {
					children: `Miniblox's Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options.`,
				}),
				(0, K.jsx)(`p`, {
					children: `You can choose to disable cookies through your individual browser options. To know more detailed information about cookie management with specific web browsers, it can be found at the browsers' respective websites.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, {
					size: `md`,
					children: `CCPA Privacy Rights (Do Not Sell My Personal Information)`,
				}),
				(0, K.jsx)(`p`, {
					children: `Under the CCPA, among other rights, California consumers have the right to:`,
				}),
				(0, K.jsx)(`p`, {
					children: `Request that a business that collects a consumer's personal data disclose the categories and specific pieces of personal data that a business has collected about consumers.`,
				}),
				(0, K.jsx)(`p`, {
					children: `Request that a business delete any personal data about the consumer that a business has collected.`,
				}),
				(0, K.jsx)(`p`, {
					children: `Request that a business that sells a consumer's personal data, not sell the consumer's personal data.`,
				}),
				(0, K.jsx)(`p`, {
					children: `If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `GDPR Data Protection Rights` }),
				(0, K.jsx)(`p`, {
					children: `We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following:`,
				}),
				(0, K.jsx)(`p`, {
					children: `The right to access – You have the right to request copies of your personal data. We may charge you a small fee for this service.`,
				}),
				(0, K.jsx)(`p`, {
					children: `The right to rectification – You have the right to request that we correct any information you believe is inaccurate. You also have the right to request that we complete the information you believe is incomplete.`,
				}),
				(0, K.jsx)(`p`, {
					children: `The right to erasure – You have the right to request that we erase your personal data, under certain conditions.`,
				}),
				(0, K.jsx)(`p`, {
					children: `The right to restrict processing – You have the right to request that we restrict the processing of your personal data, under certain conditions.`,
				}),
				(0, K.jsx)(`p`, {
					children: `The right to object to processing – You have the right to object to our processing of your personal data, under certain conditions.`,
				}),
				(0, K.jsx)(`p`, {
					children: `The right to data portability – You have the right to request that we transfer the data that we have collected to another organization, or directly to you, under certain conditions.`,
				}),
				(0, K.jsx)(`p`, {
					children: `If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Children's Information` }),
				(0, K.jsx)(`p`, {
					children: `Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.`,
				}),
				(0, K.jsx)(`p`, {
					children: `Miniblox does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.`,
				}),
			],
		}),
	hnt = () =>
		(0, K.jsxs)(K.Fragment, {
			children: [
				(0, K.jsx)(lS, { size: `md`, children: `Definitions` }),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`br`, {}),
						`Miniblox: means the online multiplayer game entitled Miniblox, as available on the Site and all related games, software, applications, products or services relating to Miniblox;`,
						(0, K.jsx)(`br`, {}),
						`Miniblox Inc.: is the owner of all intellectual property rights (“IPRs”) in the Site and Miniblox;`,
						(0, K.jsx)(`br`, {}),
						`Intellectual Property: means all registered and unregistered (whether capable of registration or not) IPRs), including but not limited to copyright, design, goodwill, graphics, images, patents and trade marks;`,
						(0, K.jsx)(`br`, {}),
						`Site: means the URL at: https://miniblox.io;`,
						(0, K.jsx)(`br`, {}),
						`We, our or us: The developers of the Miniblox Game;`,
						(0, K.jsx)(`br`, {}),
						`You: means the actual or potential user of the Site`,
						(0, K.jsx)(`br`, {}),
					],
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Terms of use` }),
				(0, K.jsxs)(`p`, {
					children: [
						`These Terms and Conditions govern the content and your use of the Site and/or Miniblox and the resulting service that we may provide to you.`,
						(0, K.jsx)(`br`, {}),
						`Your use of the Site and/or Miniblox (which includes viewing or accessing them in any way) signifies your acceptance of these Terms and Conditions detailed below and constitutes a legally binding acceptance of this agreement. If you do not agree to these Terms and Conditions you must not access or use our Site and/or the Miniblox and you should refrain from doing so unless you consent to these Terms and Conditions.`,
						(0, K.jsx)(`br`, {}),
						`A minor (being anyone under the age of 13) should seek consent from their legal guardian before using the Site and/or Miniblox.`,
						(0, K.jsx)(`br`, {}),
						`Changes to terms`,
						(0, K.jsx)(`br`, {}),
						`We reserve the right to modify, alter and update the content of these Terms and Conditions at any time - it is your responsibility to check these Terms and Conditions regularly so that you are aware of any such changes. Your continuing use of the Site constitutes your agreement to the changes. The current terms and conditions will be posted at https://miniblox.io/?path=/eula`,
						(0, K.jsx)(`br`, {}),
					],
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, {
					size: `md`,
					children: `Uploading content to the Site`,
				}),
				(0, K.jsxs)(`p`, {
					children: [
						`Any content that you upload to the Site, including, but not limited to, skins for players, will be considered non-confidential and non-proprietary. You agree to transfer all ownership rights in any content you upload to us so that we can use, store, copy, distribute and make it available to users of the Site and third parties.`,
						(0, K.jsx)(`br`, {}),
						`We reserve the right to remove any content that you upload to the Site, without notice to you, if we believe that it is not in accordance with these Terms and Conditions our User Rules and therefore unacceptable for display on the Site.`,
						(0, K.jsx)(`br`, {}),
						`We reserve the right to change or alter the content of the Site and/or Miniblox at any time. `,
						(0, K.jsx)(`br`, {}),
					],
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Age restrictions` }),
				(0, K.jsx)(`p`, {
					children: `We do not target Miniblox or its services to users under 13 of age. We may place certain access restrictions in relation to users under 13 years of age. You agree that if you assist users under 13 years old to access Miniblox with your computer, internet enabled device, internet connection and/or facilities (whether owned, leased or borrowed) that you will assume full responsibility and liability for any consequences and that UNDER NO CIRCUMSTANCES, TO THE EXTENT PERMITTED BY LAW, WILL NEITHER US, ANY THIRD PARTY CONTENT PROVIDER NOR THEIR RESPECTIVE AGENTS SHALL BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE USE OF OR INABILITY TO USE THE SITE BY USERS UNDER 13 YEARS OF AGE, EVEN IF SUCH PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Links` }),
				(0, K.jsx)(`p`, {
					children: `We accept no responsibility for third party the links to or from the Site and/or Miniblox. The inclusion of these links does not mean that we endorse the material or content of the sites.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `User Rules` }),
				(0, K.jsxs)(`p`, {
					children: [
						`You must treat all users with respect and comply with all terms, conditions and policies connected to the Site from time to time.`,
						(0, K.jsx)(`br`, {}),
						`Please respect other users of the Site and/or Miniblox. Inappropriate language and/or inappropriate behaviour are prohibited on the Site and/or Miniblox. Users may be banned or accounts suspended or terminated on the entire Site and/or Miniblox if users use inappropriate language or inappropriate behaviour as determined by us. We are not responsible for user content, postings, chat, and/or communications. Users are responsible for their own actions and all consequences that may arise therefrom. You agree not to do any of the following:`,
						(0, K.jsx)(`br`, {}),
						(0, K.jsxs)(`ol`, {
							children: [
								(0, K.jsx)(`li`, {
									children: `Post, distribute, or otherwise make available or transmit any data, text, message, skins or computer file that we deem to be: (a) defamatory, abusive, harassing, insulting, threatening, or that could be deemed to be stalking; (b) bigoted, hateful, or racially offensive; (c) vulgar, obscene, or sexually explicit (language or images); or that (d) encourages or advocates illegal activity or the discussion of illegal activities with the intent to commit them;`,
								}),
								(0, K.jsx)(`li`, {
									children: `Post, distribute, or otherwise make available or transmit any data, text, message, skin(s), computer file, or other material that infringes and/or violates any right of a third party or any domestic or international law, rule, or regulation, including but not limited to: (a) copyright, patent, trademark, or other proprietary rights; (b) right of privacy (specifically, you must not distribute another person's personal information of any kind without their express permission) or publicity; (c) any confidentiality obligation;`,
								}),
								(0, K.jsx)(`li`, {
									children: `Advertise or sell any products, services or otherwise (whether or not for profit), or solicit others or use any skin for commercial purposes of any kind;`,
								}),
								(0, K.jsx)(`li`, {
									children: `Post, distribute, or otherwise make available or transmit any software or other computer files that contain a virus or other harmful component;`,
								}),
								(0, K.jsx)(`li`, {
									children: `Impersonate any person or entity or misrepresent your identity or affiliation with any person or entity;`,
								}),
								(0, K.jsx)(`li`, {
									children: `Engage in antisocial, disruptive, or destructive acts, including "flaming," "spamming," "flooding," "trolling," and "griefing" as those terms are commonly understood and used on the Internet;`,
								}),
								(0, K.jsx)(`li`, {
									children: `Create or use any server emulators;`,
								}),
								(0, K.jsx)(`li`, {
									children: `Delete any legal notices, disclaimers, or proprietary notices such as copyright or trademark symbols, or modify any logos that you do not own or have express permission to modify; and`,
								}),
								(0, K.jsx)(`li`, {
									children: `Upload any skins or use any names on any player that we deem to be offensive or that you are not authorised to use.`,
								}),
							],
						}),
					],
				}),
				(0, K.jsx)(`p`, {
					children: `We reserve the right to remove any material, and, if we deem appropriate, to turn over to law enforcement officials, any material that is in violation of these Terms and Conditions. We also reserve the right to remove messages, or postings that do not pertain to the designated topic or theme of the service as determined by us.`,
				}),
				(0, K.jsx)(`p`, {
					children: `We also reserve the right to comply with any order or otherwise cooperate with law enforcement officials regarding the identification of any user alleged to be using the Site or Miniblox in violation of the law.`,
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Availability` }),
				(0, K.jsxs)(`p`, {
					children: [
						`We aim to provide a stable and reliable website. However, there may be times when the Site and/or Miniblox are unavailable due to maintenance of the system or technical problems. We may also suspend or permanently remove the Site and/or any Miniblox for any reason without needing your consent or giving prior notice.`,
						(0, K.jsx)(`br`, {}),
						`We do not make any warranty that the website is free from infection from viruses; nor does any provider of content to the site or their respective agents make any warranty as to the results to be obtained from use of the site. We will not be liable for any loss, damage or upset that you suffer as a consequence of using the Site and/or Miniblox.`,
						(0, K.jsx)(`br`, {}),
						`In using the Internet to access the Site, you are responsible for ensuring that your computer has suitable anti-virus software that is up to date. We will not be liable for any loss, damage, corruption of data or upset that you suffer as a consequence of receiving a virus or other malicious software through use of the Site.`,
						(0, K.jsx)(`br`, {}),
					],
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Advertisements` }),
				(0, K.jsxs)(`p`, {
					children: [
						`If you click on any advert, you will be dealing with external companies responsible for that advert. We do not control the actions of these companies or the content of their websites.`,
						(0, K.jsx)(`br`, {}),
						`Please report any advert that you find offensive or inappropriate to support@miniblox.io. If we find that such advertisement breaches our advertising standards, then we will take appropriate action.`,
						(0, K.jsx)(`br`, {}),
						`We accept no responsibility for any third party advertisements that may appear on the Site and/or Miniblox.`,
						(0, K.jsx)(`br`, {}),
						`We will not be liable for any loss, damage or upset which you suffer as a result of viewing or clicking on advertisements in any circumstance. Any claim for loss should be directed against the external company responsible for the advert.`,
						(0, K.jsx)(`br`, {}),
					],
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Other users` }),
				(0, K.jsxs)(`p`, {
					children: [
						`If you feel that the behaviour of another user breaches these Terms and Conditions then please let us know by sending an email to support@miniblox.io. We will take reasonable steps to investigate and deal with any breach appropriately.`,
						(0, K.jsx)(`br`, {}),
						`We will not be liable for any loss, damage or upset that you suffer as a consequence of the actions of another user. Any such claim should be directed against the user responsible.`,
					],
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Limitation of Liability` }),
				(0, K.jsxs)(`p`, {
					children: [
						`Although we attempt to ensure that all information contained on this website is error-free, we accept no liability for any omissions.`,
						(0, K.jsx)(`br`, {}),
						`We will not be liable for any loss, damage or upset that you suffer as a consequence of the Site and/or Miniblox becoming temporarily or permanently unavailable.`,
						(0, K.jsx)(`br`, {}),
						`UNDER NO CIRCUMSTANCES SHALL THE DEVELOPERS OF MINIBLOX OR ITS RESPECTIVE AGENTS BE LIABLE TO THE EXTENT PERMITTED BY LAW FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE USE OF OR INABILITY TO USE THE SITE, AND RELEATED SOFTWARE AND/OR SERVICES, EVEN IF SUCH PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.`,
						(0, K.jsx)(`br`, {}),
						`YOU AGREE TO ASSUME ALL RISK RELATED TO YOUR USE OF THE SITE AND MINIBLOX, INCLUDING BUT NOT LIMITED TO, THE RISK OF COMMUNICATIONS WITH OTHER PEOPLE OR DAMAGE TO YOUR COMPUTER.`,
						(0, K.jsx)(`br`, {}),
					],
				}),
				(0, K.jsx)(`br`, {}),
				(0, K.jsx)(lS, { size: `md`, children: `Contact us` }),
				(0, K.jsx)(`p`, {
					children: `For any business or legal enquiries, please email: support@miniblox.io`,
				}),
			],
		}),
	gnt = () =>
		(0, K.jsxs)(K.Fragment, {
			children: [
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, { children: `1. Respectful Conduct` }),
						(0, K.jsx)(`br`, {}),
						`Treat all players with respect and kindness. Do not engage in any behavior that disrupts a friendly gaming environment.`,
					],
				}),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, { children: `2. No Harassment or Bullying` }),
						(0, K.jsx)(`br`, {}),
						`Harassing or bullying other players, whether through chat or in-game actions, is strictly prohibited.`,
					],
				}),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, {
							children: `3. No Discrimination or Hate Speech`,
						}),
						(0, K.jsx)(`br`, {}),
						`Any discriminatory jokes or hate speech based on race, ethnicity, nationality, gender, sexual orientation, religious beliefs, or disabilities are not allowed.`,
					],
				}),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, { children: `4. Cursing Policy` }),
						(0, K.jsx)(`br`, {}),
						`Avoid the use of offensive language or bypassing the swear filter with creative spellings. Keep the in-game chat clean and respectful.`,
					],
				}),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, { children: `5. No Spamming` }),
						(0, K.jsx)(`br`, {}),
						`Do not engage in any form of spam, including excessive messaging, repeated actions, or flooding the chat with unrelated content.`,
					],
				}),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, { children: `6. No Link Posting` }),
						(0, K.jsx)(`br`, {}),
						`The game does not allow posting links for security reasons. Please refrain from trying to post any links in the chat.`,
					],
				}),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, {
							children: `7. No NSFW or Sexually Suggestive Content`,
						}),
						(0, K.jsx)(`br`, {}),
						`Do not create, share, or engage in any NSFW (Not Safe for Work) or sexually suggestive content within the game.`,
					],
				}),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, { children: `8. Appropriate Usernames` }),
						(0, K.jsx)(`br`, {}),
						`Use appropriate and non-offensive usernames. Avoid any names that could be considered offensive or inappropriate.`,
					],
				}),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, { children: `9. No Impersonation` }),
						(0, K.jsx)(`br`, {}),
						`Do not impersonate staff members or developers. This rule also applies to players attempting to impersonate others.`,
					],
				}),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, {
							children: `10. No Hacking, Cheating, or Autoclicking`,
						}),
						(0, K.jsx)(`br`, {}),
						`Using hacks, cheats, or autoclickers to gain an unfair advantage is strictly against the rules.`,
					],
				}),
				(0, K.jsxs)(`p`, {
					children: [
						(0, K.jsx)(`strong`, { children: `11. No Dating Servers` }),
						(0, K.jsx)(`br`, {}),
						`We allow roleplay servers, however, any roleplay servers that involve dating or romantic relationships are not allowed.`,
					],
				}),
			],
		}),
	_nt = `v${it}`,
	vnt = () => {
		let { t: e } = Rw(),
			{ open: t, onClose: n, onOpen: r } = Ar(),
			i = Ar(),
			a = Ar(),
			o = Ar(),
			s = Ar();
		return (0, K.jsxs)(K.Fragment, {
			children: [
				(0, K.jsx)(nnt, { isOpen: t, onClose: n }),
				i.open &&
					(0, K.jsx)(U7, {
						isOpen: i.open,
						onClose: i.onClose,
						title: e(`title.footer.privacyPolicy`),
						children: (0, K.jsx)(mnt, {}),
					}),
				a.open &&
					(0, K.jsx)(U7, {
						isOpen: a.open,
						onClose: a.onClose,
						title: e(`title.footer.termsOfService`),
						children: (0, K.jsx)(hnt, {}),
					}),
				o.open &&
					(0, K.jsx)(U7, {
						isOpen: o.open,
						onClose: o.onClose,
						title: e(`title.footer.gameRules`),
						children: (0, K.jsx)(gnt, {}),
					}),
				s.open && (0, K.jsx)(pnt, { isOpen: s.open, onClose: s.onClose }),
				(0, K.jsxs)(w, {
					fontSize: D.caption,
					opacity: 0.85,
					children: [
						_nt,
						` | `,
						(0, K.jsx)(Ut, {
							onClick: i.onOpen,
							cursor: `pointer`,
							role: `button`,
							children: e(`title.footer.privacy`),
						}),
						` | `,
						(0, K.jsx)(Ut, {
							onClick: a.onOpen,
							cursor: `pointer`,
							role: `button`,
							children: e(`title.footer.terms`),
						}),
						` `,
						` | `,
						(0, K.jsx)(Ut, {
							onClick: r,
							cursor: `pointer`,
							role: `button`,
							children: e(`title.footer.partnerSites`),
						}),
						` | `,
						(0, K.jsx)(Ut, {
							onClick: i.onOpen,
							cursor: `pointer`,
							role: `button`,
							children: e(`title.footer.cookies`),
						}),
						` | `,
						(0, K.jsx)(Ut, {
							onClick: Rne,
							cursor: `pointer`,
							role: `button`,
							children: e(`title.footer.privacySettings`),
						}),
						` | `,
						(0, K.jsx)(Ut, {
							onClick: o.onOpen,
							cursor: `pointer`,
							role: `button`,
							children: e(`title.footer.gameRules`),
						}),
						` | `,
						(0, K.jsx)(Ut, {
							onClick: s.onOpen,
							cursor: `pointer`,
							role: `button`,
							children: e(`title.footer.howToPlay`),
						}),
						` | `,
						(0, K.jsx)(Ut, {
							onClick: () => aB.navigate(`/docs`),
							cursor: `pointer`,
							role: `button`,
							children: e(`title.footer.scripting`),
						}),
					],
				}),
			],
		});
	},
	Z7 = (0, k.createContext)({
		loading: !0,
		error: !0,
		createFriendRequestOpen: !1,
		friends: void 0,
		outboundRequests: [],
		inboundRequests: [],
		refresh: async () => {},
		setCreateFriendRequestOpen: () => {},
	});
function ynt() {
	let e = eX(),
		[t, n] = (0, k.useState)(e === void 0),
		[r, i] = (0, k.useState)(!1),
		[a, o] = (0, k.useState)(e?.active ?? []),
		[s, c] = (0, k.useState)(e?.out ?? []),
		[l, u] = (0, k.useState)(e?.in ?? []),
		[d, f] = (0, k.useState)(!1);
	async function p(e) {
		try {
			let t = await $Y(e);
			$.whispers.retainFriends(t.active), o(t.active), c(t.out), u(t.in);
		} catch {
			i(!0);
		} finally {
			n(!1);
		}
	}
	return (
		(0, k.useEffect)(
			() => (
				p(!1),
				gGe((e) => {
					$.whispers.retainFriends(e.active),
						o(e.active),
						c(e.out),
						u(e.in),
						n(!1);
				})
			),
			[],
		),
		{
			loading: t,
			error: r,
			friends: a,
			outboundRequests: s,
			inboundRequests: l,
			refresh: () => p(!0),
			createFriendRequestOpen: d,
			setCreateFriendRequestOpen: f,
		}
	);
}
var bnt = ({
	isOpen: e,
	onClose: t,
	onConfirm: n,
	title: r,
	message: i,
	confirmText: a,
	cancelText: o,
	confirmColor: s,
}) => {
	let { t: c } = Rw(),
		l = () => t();
	return (0, K.jsxs)(M6, {
		isOpen: e,
		onClose: l,
		title: r,
		size: `lg`,
		children: [
			i,
			(0, K.jsxs)(q, {
				mt: 4,
				children: [
					(0, K.jsx)(Wr, {
						type: `submit`,
						colorScheme: `red`,
						backgroundColor: s,
						onClick: () => {
							n(), l();
						},
						children: a,
					}),
					(0, K.jsx)(Wr, {
						type: `submit`,
						onClick: l,
						children: o ?? c(`common.cancel`),
					}),
				],
			}),
		],
	});
};
function Q7({ ref: e, handler: t, enabled: n = !0 }) {
	let r = k.useRef(t);
	(r.current = t),
		k.useEffect(() => {
			if (!n) return;
			let t = (t) => {
				let n = e.current;
				!n || n.contains(t.target) || r.current(t);
			};
			return (
				document.addEventListener(`pointerdown`, t, !0),
				() => document.removeEventListener(`pointerdown`, t, !0)
			);
		}, [e, n]);
}
var xnt = ({
		loading: e,
		error: t,
		empty: n,
		loadingNode: r,
		errorNode: i,
		emptyNode: a,
		children: o,
	}) =>
		e
			? (0, K.jsx)(K.Fragment, {
					children:
						r ?? (0, K.jsx)(GC, { py: 10, children: (0, K.jsx)(Kt, {}) }),
				})
			: t
				? (0, K.jsx)(K.Fragment, { children: i ?? null })
				: n
					? (0, K.jsx)(K.Fragment, { children: a ?? null })
					: (0, K.jsx)(K.Fragment, { children: o }),
	$7 = ({ maxH: e = `11em`, children: t }) =>
		(0, K.jsx)(cw, {
			position: `absolute`,
			top: `100%`,
			left: 0,
			right: 0,
			mt: `2px`,
			zIndex: 20,
			bg: `black`,
			border: `2px solid rgba(160, 160, 160, 1)`,
			maxH: e,
			overflowY: `auto`,
			children: t,
		}),
	Snt = ({ highlighted: e, onHover: t, onSelect: n, children: r }) =>
		(0, K.jsx)(lw, {
			px: 2,
			py: 1,
			cursor: `pointer`,
			bg: e ? `rgba(255, 255, 255, 0.12)` : `transparent`,
			_hover: { bg: `rgba(255, 255, 255, 0.12)` },
			role: `button`,
			onMouseEnter: t,
			onMouseDown: (e) => {
				e.preventDefault(), n();
			},
			children: r,
		}),
	e9 = ({ children: e }) =>
		(0, K.jsx)(lw, {
			px: 2,
			py: 1,
			fontSize: D.caption,
			color: `gray.500`,
			children: e,
		}),
	Cnt = r({ default: () => t9 }),
	wnt = ({ options: e, value: t, onChange: n }) => {
		let [r, i] = (0, k.useState)(!1),
			a = (0, k.useRef)(null);
		return (
			Q7({ ref: a, handler: () => i(!1) }),
			(0, K.jsxs)(C, {
				ref: a,
				position: `relative`,
				w: `full`,
				children: [
					(0, K.jsxs)(on, {
						as: `button`,
						w: `full`,
						align: `center`,
						gap: 2,
						px: 3.5,
						py: 2.5,
						borderRadius: 12,
						bg: `whiteAlpha.50`,
						border: `1px solid`,
						borderColor: `whiteAlpha.100`,
						boxShadow: `0 1px 3px rgba(0,0,0,0.25)`,
						transition: `background 0.12s, border-color 0.12s`,
						_hover: { bg: `whiteAlpha.100`, borderColor: `whiteAlpha.200` },
						onClick: () => i((e) => !e),
						children: [
							(0, K.jsx)(QC, { as: L4, boxSize: 4, color: `blue.200` }),
							(0, K.jsx)(w, {
								fontSize: D.small,
								fontWeight: `bold`,
								color: `gray.50`,
								children: t,
							}),
							(0, K.jsx)(bw, {}),
							(0, K.jsx)(QC, {
								as: S3,
								boxSize: 5,
								color: `blue.200`,
								transition: `transform 0.15s`,
								transform: r ? `rotate(-90deg)` : `rotate(90deg)`,
							}),
						],
					}),
					r &&
						(0, K.jsx)($7, {
							maxH: `14em`,
							children: e.map((e) =>
								(0, K.jsx)(
									lw,
									{
										px: 3,
										py: 2,
										cursor: `pointer`,
										fontSize: D.small,
										color: e === t ? `blue.200` : `gray.100`,
										bg: e === t ? `whiteAlpha.100` : `transparent`,
										_hover: { bg: `whiteAlpha.200` },
										role: `button`,
										onClick: () => {
											n(e), i(!1);
										},
										children: e,
									},
									e,
								),
							),
						}),
				],
			})
		);
	},
	Tnt = ({ profile: e, onJoin: t }) => {
		let { servers: n, profile: r } = (0, k.useContext)(yQ),
			i = nt(r?.rank),
			a = e.tier ? s5[e.tier] : null;
		if (e.planets.length === 0) return null;
		let o = new Map();
		for (let e of n ?? [])
			e.category === `planets` &&
				e.planetId != null &&
				!o.has(e.planetId) &&
				o.set(e.planetId, e);
		let s = (n) => {
			if ($.inGame()) {
				$t({
					status: `info`,
					position: `top-right`,
					title: `Leave your current game first to join this planet!`,
				});
				return;
			}
			let r = o.get(n.planetId) ?? {
				id: `planet:${n.planetId}`,
				category: `planets`,
				playerCount: 0,
				maxPlayers: 0,
				worldName: n.name,
				gameMode: n.gameMode,
				worldType: n.worldType,
				timeAllocated: null,
				ownerUsername: e.username,
				ownerRank: null,
				scriptingEnabled: null,
				alwaysStayOn: n.alwaysStayOn,
				splashArtUrl: n.splashArtUrl,
				dormant: n.alwaysStayOn || n.anyoneCanOpen || i,
				planetId: n.planetId,
			};
			if (!o.has(n.planetId) && !n.alwaysStayOn && !n.anyoneCanOpen && !i) {
				$t({
					status: `info`,
					position: `top-right`,
					title: `This planet is offline right now — check back later!`,
				});
				return;
			}
			t(), o5($, r, `creator_profile`);
		};
		return (0, K.jsxs)(O, {
			align: `stretch`,
			gap: 2,
			children: [
				(0, K.jsxs)(q, {
					gap: 2,
					align: `center`,
					children: [
						(0, K.jsx)(E3, { color: `#7ed1ff`, size: `1.1em` }),
						(0, K.jsx)(w, {
							fontSize: D.small,
							fontWeight: `bold`,
							letterSpacing: `0.06em`,
							textTransform: `uppercase`,
							color: `whiteAlpha.800`,
							children: `Creator`,
						}),
						a &&
							(0, K.jsxs)(w, {
								fontSize: D.tiny,
								color: a.color,
								fontWeight: `bold`,
								children: [a.emoji, ` `, a.label],
							}),
						(0, K.jsx)(bw, {}),
						(0, K.jsxs)(w, {
							fontSize: D.tiny,
							color: `whiteAlpha.600`,
							children: [
								n5(e.totalPlays),
								` plays`,
								e.totalFollowers > 0 && ` · ${n5(e.totalFollowers)} followers`,
							],
						}),
					],
				}),
				(0, K.jsx)(yw, {
					columns: [2, 3],
					gap: 2,
					children: e.planets.map((e) =>
						(0, K.jsxs)(
							C,
							{
								role: `button`,
								onClick: () => s(e),
								borderRadius: 10,
								overflow: `hidden`,
								border: `1px solid`,
								borderColor: `whiteAlpha.100`,
								bg: `whiteAlpha.50`,
								cursor: `pointer`,
								transition: `border-color 0.15s ease, transform 0.15s ease`,
								_hover: {
									borderColor: `#14b8a6`,
									transform: `translateY(-2px)`,
								},
								children: [
									(0, K.jsx)(C, {
										h: `4.5em`,
										backgroundImage: `url("${e.splashArtUrl ?? i5({ worldType: e.worldType, gameMode: e.gameMode, worldName: e.name })}")`,
										backgroundSize: `cover`,
										backgroundPosition: `center`,
									}),
									(0, K.jsxs)(C, {
										px: `0.5em`,
										py: `0.4em`,
										children: [
											(0, K.jsx)(w, {
												fontSize: D.tiny,
												fontWeight: `bold`,
												lineClamp: 1,
												children: (0, K.jsx)(Pt, {
													data: e.name,
													fontWeight: `bold`,
												}),
											}),
											(0, K.jsxs)(w, {
												fontSize: `0.65em`,
												color: `whiteAlpha.600`,
												children: [
													n5(e.plays),
													` plays`,
													e.followers >= 3 && ` · ⭐ ${n5(e.followers)}`,
												],
											}),
										],
									}),
								],
							},
							e.planetId,
						),
					),
				}),
			],
		});
	},
	Ent = ({ children: e, color: t, borderColor: n }) =>
		(0, K.jsx)(C, {
			px: 2.5,
			py: 1,
			borderRadius: 8,
			bg: `whiteAlpha.50`,
			border: `1px solid`,
			borderStyle: `solid`,
			borderColor: n ?? `whiteAlpha.200`,
			fontSize: D.tiny,
			fontWeight: `bold`,
			color: t ?? `whiteAlpha.800`,
			lineHeight: 1.2,
			children: e,
		}),
	Dnt = ({ username: e, memberSince: t, topCreator: n }) => {
		let r = b2e(t);
		return (0, K.jsxs)(q, {
			gap: 2,
			flexWrap: `wrap`,
			children: [
				n &&
					(0, K.jsx)(Ent, {
						color: `#ffd257`,
						borderColor: `rgba(255, 210, 87, 0.55)`,
						children: `★ Top Creator`,
					}),
				r && (0, K.jsxs)(Ent, { children: [`Joined `, r] }),
				(0, K.jsx)(bw, {}),
				(0, K.jsx)(C, {
					as: `button`,
					px: 2.5,
					py: 1,
					borderRadius: 8,
					bg: `blue.600`,
					_hover: { bg: `blue.500` },
					fontSize: D.tiny,
					fontWeight: `bold`,
					onClick: () => void K8(y2e(e), { success: `Profile link copied!` }),
					children: `Copy profile link`,
				}),
			],
		});
	},
	t9 = ({
		isOpen: e,
		onClose: t,
		username: n,
		skin: r,
		uuid: i,
		onResolved: a,
	}) => {
		let { profile: o } = (0, k.useContext)(yQ),
			[s, c] = (0, k.useState)(() => {
				let e = pX(n);
				return e ? { player: e } : {};
			});
		(0, k.useEffect)(() => {
			if (!e) return;
			let t = !1,
				r = pX(n);
			return (
				c(r ? { player: r } : {}),
				_Ge(n)
					.then((e) => {
						t ||
							(c({ player: e }),
							e.profile.username !== n && a?.(e.profile.username));
					})
					.catch((e) => {
						t ||
							c((t) =>
								t.player
									? t
									: { error: e instanceof dX ? `missing` : `failed` },
							);
					}),
				() => {
					t = !0;
				}
			);
		}, [e, n]);
		let l = s.player,
			[u, d] = (0, k.useState)(null);
		(0, k.useEffect)(() => {
			d(null),
				!(!e || !o) &&
					We.userRequest(`/planets/by_creator`, { username: n })
						.then((e) => d(e.profile))
						.catch(() => {});
		}, [e, n, o?.uuid]);
		let f = u ?? s.player?.creator ?? null,
			[p, m] = (0, k.useState)(`Overview`);
		(0, k.useEffect)(() => {
			e && m(`Overview`);
		}, [e, n]);
		let h = s.player?.profile,
			g = h,
			_ = s.player?.badges,
			v = l ? f9e(l) : [],
			y = v.find((e) => e.title === p) ?? v[0],
			b = y ? y.data : [];
		return (0, K.jsxs)(p4, {
			isOpen: e,
			onClose: t,
			isCentered: !0,
			size: `3xl`,
			scrollBehavior: `inside`,
			children: [
				(0, K.jsx)(s4, {}),
				(0, K.jsxs)(c4, {
					children: [
						(0, K.jsx)(f4, {}),
						(0, K.jsx)(u4, {
							p: [3, 4, 6],
							children: (0, K.jsx)(xnt, {
								loading: !s.player && !s.error,
								error: !s.player && !!s.error,
								loadingNode: (0, K.jsx)(GC, {
									py: 10,
									children: (0, K.jsx)(Kt, {}),
								}),
								errorNode: (0, K.jsx)(GC, {
									py: 10,
									children: (0, K.jsx)(w, {
										color: `whiteAlpha.700`,
										children:
											s.error === `missing`
												? `There's no player called ${n}.`
												: `Couldn't load ${n}'s profile.`,
									}),
								}),
								children: (0, K.jsxs)(O, {
									align: `stretch`,
									gap: 4,
									children: [
										g
											? (0, K.jsx)(q7e, { profile: g, skin: r, uuid: i })
											: (0, K.jsx)(w, { fontSize: D.subheading, children: n }),
										h &&
											(0, K.jsx)(Dnt, {
												username: h.username,
												memberSince: h.memberSince,
												topCreator: h.topCreator,
											}),
										_ && (0, K.jsx)(U5, { badges: _ }),
										v.length === 0
											? (0, K.jsx)(GC, {
													py: 4,
													children: (0, K.jsx)(w, {
														color: `whiteAlpha.700`,
														fontSize: D.caption,
														children: `No stats to show yet.`,
													}),
												})
											: (0, K.jsxs)(O, {
													align: `stretch`,
													gap: 3,
													children: [
														v.length > 1 &&
															(0, K.jsx)(wnt, {
																options: v.map((e) => e.title),
																value: y?.title ?? `Overview`,
																onChange: m,
															}),
														b.length > 0
															? (0, K.jsx)(K7e, {
																	title: y?.title ?? `Overview`,
																	rows: b,
																	playtime: l?.playtime,
																})
															: (0, K.jsx)(GC, {
																	py: 4,
																	children: (0, K.jsxs)(w, {
																		color: `whiteAlpha.700`,
																		fontSize: D.caption,
																		children: [
																			`No stats recorded for `,
																			y?.title,
																			`.`,
																		],
																	}),
																}),
													],
												}),
										f && (0, K.jsx)(Tnt, { profile: f, onJoin: t }),
									],
								}),
							}),
						}),
					],
				}),
			],
		});
	},
	Ont = 2,
	knt = ({
		value: e,
		onChange: t,
		disabled: n,
		autoFocus: r,
		placeholder: i,
	}) => {
		let [a, o] = (0, k.useState)(!1),
			[s, c] = (0, k.useState)([]),
			[l, u] = (0, k.useState)(!1),
			[d, f] = (0, k.useState)(0),
			p = (0, k.useRef)(null),
			m = g6(e, 300);
		Q7({ ref: p, handler: () => o(!1) }),
			(0, k.useEffect)(() => {
				let e = m.trim();
				if (e.length < Ont) {
					c([]), u(!1);
					return;
				}
				let t = !1;
				return (
					u(!0),
					We.userRequest(`/friends/search`, { target: e })
						.then((e) => {
							t || c((e.results ?? []).map((e) => e.username));
						})
						.catch(() => {
							t || c([]);
						})
						.finally(() => {
							t || u(!1);
						}),
					() => {
						t = !0;
					}
				);
			}, [m]);
		let h = (e) => {
				t(e), o(!1), f(0);
			},
			g = (e) => {
				if (e.key === `ArrowDown`)
					e.preventDefault(), o(!0), f((e) => Math.min(e + 1, s.length - 1));
				else if (e.key === `ArrowUp`)
					e.preventDefault(), f((e) => Math.max(e - 1, 0));
				else if (e.key === `Enter`) {
					let t = s[d];
					a && t && (e.preventDefault(), h(t));
				} else e.key === `Escape` && o(!1);
			},
			_ = a && !n && m.trim().length >= Ont;
		return (0, K.jsxs)(C, {
			ref: p,
			position: `relative`,
			w: `full`,
			children: [
				(0, K.jsx)(rw, {
					value: e,
					disabled: n,
					placeholder: i,
					autoFocus: r,
					spellCheck: !1,
					autoComplete: `off`,
					...A3,
					maxLength: 20,
					size: [`sm`, `md`, `lg`],
					...k3,
					px: 3,
					onChange: (e) => {
						t(e.target.value.replace(` `, `_`)), o(!0), f(0);
					},
					onFocus: () => o(!0),
					onKeyDown: g,
				}),
				_ &&
					(0, K.jsx)($7, {
						children:
							l && s.length === 0
								? (0, K.jsx)(e9, { children: `Searching…` })
								: s.length === 0
									? (0, K.jsx)(e9, { children: `No players found` })
									: s.map((e, t) =>
											(0, K.jsx)(
												Snt,
												{
													highlighted: t === d,
													onHover: () => f(t),
													onSelect: () => h(e),
													children: e,
												},
												e,
											),
										),
					}),
			],
		});
	},
	Ant = ({ value: e, disabled: t, colorScheme: n, children: r, ...i }) =>
		(0, K.jsxs)(eye, {
			value: e,
			disabled: t,
			colorPalette: n,
			onMouseUp: () => {
				Kr();
			},
			...i,
			children: [
				(0, K.jsx)(rye, {}),
				(0, K.jsx)(nye, {
					borderWidth: `2px`,
					borderStyle: `solid`,
					borderColor: `rgba(160, 160, 160, 1)`,
				}),
				r != null && r !== `` && (0, K.jsx)(tye, { children: r }),
			],
		}),
	jnt = 1280,
	Mnt = 0.82;
`${Zt}`;
function Nnt(e) {
	return new Promise((t, n) => {
		let r = new Image();
		(r.onload = () => {
			let e = Math.min(1, jnt / Math.max(1, r.width, r.height)),
				i = Math.max(1, Math.round(r.width * e)),
				a = Math.max(1, Math.round(r.height * e)),
				o = document.createElement(`canvas`);
			(o.width = i), (o.height = a);
			let s = o.getContext(`2d`);
			if (!s) return n(Error(`2D context unavailable`));
			s.drawImage(r, 0, 0, i, a), t(o.toDataURL(`image/jpeg`, Mnt));
		}),
			(r.onerror = () => n(Error(`failed to decode image`))),
			(r.src = e);
	});
}
async function Pnt() {
	let e = LY.captureScreenDataURL();
	if (!e) return null;
	let t = await Nnt(e),
		n = t.indexOf(`,`);
	return { base64: n === -1 ? t : t.slice(n + 1), previewUrl: t };
}
async function Fnt(e) {
	if (!e.type.startsWith(`image/`)) throw Error(`Please choose an image file`);
	let t = await Nnt(
			await new Promise((t, n) => {
				let r = new FileReader();
				(r.onload = () => t(r.result)),
					(r.onerror = () => n(Error(`failed to read file`))),
					r.readAsDataURL(e);
			}),
		),
		n = t.indexOf(`,`);
	return { base64: n === -1 ? t : t.slice(n + 1), previewUrl: t };
}
var Int = L2(
	({ isOpen: e, onClose: t, initialUsername: n, lockUsername: r }) => {
		let [i, a] = (0, k.useState)(n ?? ``),
			[o, s] = (0, k.useState)(`1`),
			[c, l] = (0, k.useState)(``),
			[u, d] = (0, k.useState)(!1),
			[f, p] = (0, k.useState)(null),
			[m, h] = (0, k.useState)(``),
			[g, _] = (0, k.useState)(!1),
			v = (0, k.useRef)(null),
			[y, b] = (0, k.useState)(`capturing`),
			ee = (0, k.useRef)(!1),
			{ profile: te } = (0, k.useContext)(yQ),
			ne = !!te,
			re = y !== `unavailable`;
		(0, k.useEffect)(() => {
			if (ee.current) return;
			ee.current = !0;
			let e = !1;
			return (
				(async () => {
					try {
						let t = await Pnt();
						if (e) return;
						t ? (p(t), b(`captured`)) : b(`unavailable`);
					} catch (t) {
						if (e) return;
						b(`failed`),
							h(
								`Couldn't capture your screen automatically. Retake or attach an image.`,
							),
							console.error(`[report] auto screenshot capture failed`, t);
					}
				})(),
				() => {
					e = !0;
				}
			);
		}, []);
		let x = async () => {
				h(``), b(`capturing`);
				try {
					let e = await Pnt();
					e ? (p(e), b(`captured`)) : (p(null), b(`unavailable`));
				} catch (e) {
					p(null),
						b(`failed`),
						h(`Couldn't capture your screen. Try again or attach an image.`),
						console.error(`[report] screenshot retake failed`, e);
				}
			},
			ie = async (e) => {
				if (e) {
					h(``);
					try {
						p(await Fnt(e)), b((e) => (e === `failed` ? `captured` : e));
					} catch (e) {
						p(null),
							h(
								typeof e == `string`
									? e
									: (e?.message ?? `Could not load that image`),
							);
					}
				}
			},
			ae = () => {
				if (!i) {
					$t({
						title: `Please choose a player to report`,
						status: `error`,
						position: `top-right`,
					});
					return;
				}
				if (re && !f) {
					$t({
						title: `A screenshot is required — please retake it or attach one.`,
						status: `error`,
						position: `top-right`,
					});
					return;
				}
				$3(
					We.userRequest(
						`/accounts/punishment/report`,
						{
							suspect: i,
							reason: c,
							category: parseInt(o),
							serverId: $.serverInfo?.serverId ?? null,
							image: f?.base64 ?? null,
						},
						d,
					),
					{
						success: `Report submitted`,
						error: `Could not submit report`,
						errorOf: Z3,
						onSuccess: t,
					},
				);
			};
		return (0, K.jsxs)(p4, {
			isOpen: e,
			onClose: t,
			isCentered: !0,
			size: `xl`,
			scrollBehavior: `inside`,
			children: [
				(0, K.jsx)(s4, {}),
				(0, K.jsxs)(c4, {
					children: [
						(0, K.jsx)(f4, {}),
						(0, K.jsx)(u4, {
							p: [3, 4, 6],
							children: (0, K.jsx)(GC, {
								w: `full`,
								children: (0, K.jsxs)(O, {
									gap: 4,
									w: `full`,
									children: [
										(0, K.jsx)(w, {
											fontSize: D.title,
											children: `Report a Player`,
										}),
										ne &&
											(0, K.jsxs)(w, {
												as: `button`,
												fontSize: `sm`,
												color: `#7fd3ff`,
												textDecoration: `underline`,
												mt: -2,
												onClick: () => {
													t(), jX.open();
												},
												children: [
													`View my reports`,
													jX.unread > 0 ? ` (${jX.unread} new)` : ``,
												],
											}),
										(0, K.jsxs)(O, {
											gap: 4,
											w: `full`,
											children: [
												(0, K.jsx)(M3, {
													text: `Username`,
													children: r
														? (0, K.jsx)(j3, {
																value: i,
																width: `100%`,
																disabled: !0,
																inputProps: { maxLength: 20 },
															})
														: (0, K.jsx)(knt, {
																value: i,
																onChange: a,
																disabled: !ne,
																autoFocus: !0,
																placeholder: `Search players...`,
															}),
												}),
												(0, K.jsx)(M3, {
													text: `Reason`,
													children: (0, K.jsx)(_w, {
														onValueChange: (e) => {
															e.value != null && s(e.value);
														},
														value: o,
														disabled: !ne,
														children: (0, K.jsx)(O, {
															alignItems: `flex-start`,
															children: Object.keys(_e).map((e) =>
																(0, K.jsx)(
																	Ant,
																	{ value: e, children: _e[e] },
																	e,
																),
															),
														}),
													}),
												}),
												(0, K.jsxs)(M3, {
													text: `Details`,
													children: [
														(0, K.jsx)(xw, {
															maxLength: 250,
															value: c,
															onChange: (e) => l(e.target.value),
															disabled: !ne,
															spellCheck: !1,
															...k3,
														}),
														(0, K.jsx)(w, {
															textAlign: `end`,
															children: 250 - c.length,
														}),
													],
												}),
												(0, K.jsxs)(M3, {
													text: `Screenshot`,
													children: [
														y === `capturing`
															? (0, K.jsx)(GC, {
																	minH: `6em`,
																	p: `1em`,
																	border: `3px dashed rgba(255,255,255,0.35)`,
																	bg: `rgba(0,0,0,0.2)`,
																	children: (0, K.jsxs)(q, {
																		gap: 3,
																		children: [
																			(0, K.jsx)(Kt, { size: `sm` }),
																			(0, K.jsx)(w, {
																				fontSize: `sm`,
																				children: `Capturing your screen…`,
																			}),
																		],
																	}),
																})
															: f
																? (0, K.jsxs)(O, {
																		w: `full`,
																		gap: 2,
																		alignItems: `stretch`,
																		children: [
																			(0, K.jsx)(nw, {
																				src: f.previewUrl,
																				alt: `Report screenshot`,
																				maxH: `12em`,
																				w: `full`,
																				objectFit: `contain`,
																				border: `thick`,
																				bg: `rgba(0,0,0,0.2)`,
																			}),
																			(0, K.jsxs)(q, {
																				w: `full`,
																				children: [
																					re
																						? (0, K.jsx)(Wr, {
																								onClick: x,
																								w: `full`,
																								disabled: !ne,
																								children: `Retake`,
																							})
																						: (0, K.jsx)(Wr, {
																								onClick: () => p(null),
																								w: `full`,
																								colorScheme: `red`,
																								disabled: !ne,
																								children: `Remove`,
																							}),
																					(0, K.jsx)(Wr, {
																						onClick: () =>
																							ne && v.current?.click(),
																						w: `full`,
																						disabled: !ne,
																						children: `Upload image`,
																					}),
																				],
																			}),
																		],
																	})
																: (0, K.jsxs)(O, {
																		w: `full`,
																		gap: 2,
																		align: `stretch`,
																		children: [
																			(0, K.jsx)(GC, {
																				role: `button`,
																				cursor: ne ? `pointer` : `not-allowed`,
																				onClick: () => ne && v.current?.click(),
																				onDragOver: (e) => {
																					ne && (e.preventDefault(), _(!0));
																				},
																				onDragLeave: () => _(!1),
																				onDrop: (e) => {
																					ne &&
																						(e.preventDefault(),
																						_(!1),
																						ie(e.dataTransfer.files?.[0]));
																				},
																				minH: `6em`,
																				p: `1em`,
																				textAlign: `center`,
																				border: `3px dashed ${g ? `#7fd3ff` : `rgba(255,255,255,0.35)`}`,
																				bg: g
																					? `rgba(127,211,255,0.12)`
																					: `rgba(0,0,0,0.2)`,
																				_hover: ne
																					? { bg: `rgba(255,255,255,0.08)` }
																					: void 0,
																				children: (0, K.jsx)(w, {
																					fontSize: `sm`,
																					children: `Click or drop an image to attach a screenshot`,
																				}),
																			}),
																			re &&
																				(0, K.jsx)(Wr, {
																					onClick: x,
																					w: `full`,
																					disabled: !ne,
																					children: `Retake screenshot`,
																				}),
																		],
																	}),
														(0, K.jsx)(`input`, {
															ref: v,
															type: `file`,
															accept: `image/*`,
															style: { display: `none` },
															onChange: (e) => ie(e.target.files?.[0]),
														}),
														(0, K.jsx)(w, {
															fontSize: `sm`,
															color: `whiteAlpha.700`,
															mt: 1,
															children: re
																? `A screenshot of your screen is attached automatically so staff can see what you're reporting.`
																: `Attaching a screenshot of the rule-break helps staff act on your report faster.`,
														}),
														m &&
															(0, K.jsx)(C, {
																border: `2px solid #ff6b6b`,
																bg: `rgba(255,107,107,0.12)`,
																p: `0.5em`,
																mt: 1,
																children: (0, K.jsx)(w, {
																	fontSize: `sm`,
																	color: `#ff6b6b`,
																	children: m,
																}),
															}),
													],
												}),
											],
										}),
										(0, K.jsxs)(q, {
											w: `full`,
											children: [
												(0, K.jsx)(Wr, {
													onClick: t,
													w: `50%`,
													children: `Back`,
												}),
												(0, K.jsx)(Wr, {
													onClick: ae,
													w: `50%`,
													colorScheme: `green`,
													loading: u,
													disabled: !ne,
													children: `Submit`,
												}),
											],
										}),
										!ne &&
											(0, K.jsx)(w, {
												fontSize: `lg`,
												color: `red`,
												children: `You must be logged in to report a player`,
											}),
									],
								}),
							}),
						}),
					],
				}),
			],
		});
	},
);
function n9(e, t = `friend_list`) {
	let { t: n } = Rw(),
		r = (0, k.useContext)(Jj),
		i = r.party,
		a = x7(),
		[o, s] = (0, k.useState)(null),
		[c, l] = (0, k.useState)(null),
		[u, d] = (0, k.useState)(null),
		{ block: f } = B7(),
		p = (t) =>
			$3(
				We.userRequest(`/friends/favorite`, {
					friendId: t.friendId,
					favorite: !t.favorite,
				}),
				{ error: n(`friends.toast.favoriteError`), onSuccess: () => e() },
			),
		m = (t) =>
			$3(We.userRequest(`/friends/remove`, { friendId: t.friendId }), {
				success: n(`friends.toast.removed`),
				error: n(`friends.toast.removeError`),
				onSuccess: () => e(),
			}),
		h = (t) => f(t.username, e),
		g = (e) =>
			$3(We.userRequest(`/friends/add`, { target: e.username }), {
				success: n(`friends.toast.requestSent`),
				error: n(`friends.toast.requestError`),
				successCheck: (e) => e.success,
				messageOf: (e) => e.message,
			}),
		_ = (e, t, a) => {
			let o = [];
			if (
				(i.isLeader &&
					!a &&
					(o.push({
						key: `promote`,
						label: n(`social.party.promote`),
						icon: (0, K.jsx)(O4, {}),
						onClick: () => i.promoteMember(t),
					}),
					o.push({
						key: `kick`,
						label: n(`social.party.kick`),
						icon: (0, K.jsx)(l3, {}),
						danger: !0,
						onClick: () => i.kickMember(t),
					})),
				a)
			)
				return (
					o.push({
						key: `leave`,
						label: n(`social.party.leave`),
						icon: (0, K.jsx)(X4, {}),
						danger: !0,
						onClick: () => i.leaveParty(),
					}),
					o
				);
			let c = o.length > 0;
			return (
				e.friendId ||
					o.push({
						key: `add`,
						label: n(`social.menu.addFriend`),
						icon: (0, K.jsx)(c3, {}),
						divider: c,
						onClick: () => g(e),
					}),
				e.friendId &&
					o.push({
						key: `message`,
						label: n(`social.menu.message`),
						icon: (0, K.jsx)(T4, {}),
						divider: c,
						onClick: () => {
							r.whispers.openConversation({
								uuid: e.uuid,
								username: e.username,
								rank: e.rank,
								skin: e.skin,
							}),
								r.info.menus.open(`messages`);
						},
					}),
				o.push({
					key: `profile`,
					label: n(`social.menu.viewProfile`),
					icon: (0, K.jsx)(x4, {}),
					onClick: () =>
						d({ username: e.username, uuid: e.uuid, skin: e.skin }),
				}),
				e.friendId &&
					(o.push({
						key: `favorite`,
						label: e.favorite
							? n(`social.menu.unfavorite`)
							: n(`social.menu.favorite`),
						icon: (0, K.jsx)(t3, {}),
						onClick: () => p(e),
					}),
					o.push({
						key: `remove`,
						label: n(`social.menu.remove`),
						icon: (0, K.jsx)(i3, {}),
						onClick: () => s({ type: `remove`, friend: e }),
					})),
				o.push({
					key: `report`,
					label: n(`social.menu.report`),
					icon: (0, K.jsx)(I4, {}),
					danger: !0,
					divider: !0,
					onClick: () => l(e.username),
				}),
				o.push({
					key: `block`,
					label: n(`social.menu.block`),
					icon: (0, K.jsx)(y4, {}),
					danger: !0,
					onClick: () => s({ type: `block`, friend: e }),
				}),
				o
			);
		},
		v = (0, K.jsxs)(K.Fragment, {
			children: [
				(0, K.jsx)(C7, {
					open: a.open,
					anchor: a.anchor,
					onClose: a.close,
					items: a.target
						? ((e) => {
								let a = i.inParty
									? i.members.find((t) => t.uuid === e.uuid)
									: void 0;
								if (a)
									return _(
										e,
										a,
										!!r.player?.profile?.uuid &&
											e.uuid === r.player.profile.uuid,
									);
								let o = !!(e.liveServerId || e.liveServerName),
									c = i.members.some((t) => t.uuid === e.uuid),
									u = !!e.inParty,
									f =
										o &&
										!c &&
										!u &&
										(i.inParty
											? i.isLeader &&
												i.members.length < 10 &&
												!!e.uuid &&
												!i.isInvited(e.uuid)
											: i.connected),
									m = u && !c && !i.inParty && i.connected && !!e.uuid,
									h = e.liveServerId,
									g = h === r.serverInfo.serverId,
									v = !!e.liveServerName && !!e.joinable && !g && h !== `lobby`,
									y = [
										{
											key: `party`,
											label: n(`social.menu.addToParty`),
											icon: (0, K.jsx)(_4, {}),
											disabled: !f,
											onClick: () => i.addToParty(e),
										},
										{
											key: `message`,
											label: n(`social.menu.message`),
											icon: (0, K.jsx)(T4, {}),
											onClick: () => {
												r.whispers.openConversation({
													uuid: e.uuid,
													username: e.username,
													rank: e.rank,
													skin: e.skin,
												}),
													r.info.menus.open(`messages`);
											},
										},
									];
								return (
									r.inGame() &&
										o &&
										!g &&
										y.push({
											key: `inviteGame`,
											label: n(`social.menu.inviteToGame`),
											icon: (0, K.jsx)(L4, {}),
											onClick: () => i.inviteToGame(e),
										}),
									u &&
										!c &&
										y.push({
											key: `joinParty`,
											label: n(`social.menu.joinParty`),
											icon: (0, K.jsx)($4, {}),
											disabled: !m,
											onClick: () => i.joinPartyByUser(e),
										}),
									v &&
										y.push({
											key: `join`,
											label: n(`social.menu.joinServer`),
											icon: (0, K.jsx)(v4, {}),
											onClick: () => {
												EX(t), r.connect(h);
											},
										}),
									y.push({
										key: `profile`,
										label: n(`social.menu.viewProfile`),
										icon: (0, K.jsx)(x4, {}),
										onClick: () =>
											d({ username: e.username, uuid: e.uuid, skin: e.skin }),
									}),
									y.push({
										key: `favorite`,
										label: e.favorite
											? n(`social.menu.unfavorite`)
											: n(`social.menu.favorite`),
										icon: (0, K.jsx)(t3, {}),
										onClick: () => p(e),
									}),
									y.push({
										key: `remove`,
										label: n(`social.menu.remove`),
										icon: (0, K.jsx)(i3, {}),
										onClick: () => s({ type: `remove`, friend: e }),
									}),
									y.push({
										key: `report`,
										label: n(`social.menu.report`),
										icon: (0, K.jsx)(I4, {}),
										danger: !0,
										divider: !0,
										onClick: () => l(e.username),
									}),
									y.push({
										key: `block`,
										label: n(`social.menu.block`),
										icon: (0, K.jsx)(y4, {}),
										danger: !0,
										onClick: () => s({ type: `block`, friend: e }),
									}),
									y
								);
							})(a.target)
						: [],
				}),
				o &&
					(0, K.jsx)(bnt, {
						isOpen: !0,
						onClose: () => s(null),
						onConfirm: () => {
							o.type === `block` ? h(o.friend) : m(o.friend), s(null);
						},
						title:
							o.type === `block`
								? n(`friends.confirmBlock`, { user: o.friend.username })
								: n(`friends.confirmRemove`),
						confirmText:
							o.type === `block`
								? n(`friends.blocked.block`)
								: n(`friends.unfriend`),
					}),
				c &&
					(0, K.jsx)(Int, {
						isOpen: !0,
						onClose: () => l(null),
						initialUsername: c,
						lockUsername: !0,
					}),
				u &&
					(0, K.jsx)(t9, {
						isOpen: !0,
						onClose: () => d(null),
						username: u.username,
						uuid: u.uuid,
						skin: u.skin,
					}),
			],
		});
	return { openMenu: a.openAt, elements: v };
}
function Lnt() {
	let { t: e } = Rw(),
		t = x7(),
		[n, r] = (0, k.useState)(null),
		i = (0, K.jsxs)(K.Fragment, {
			children: [
				(0, K.jsx)(C7, {
					open: t.open,
					anchor: t.anchor,
					onClose: t.close,
					items: t.target
						? [
								{
									key: `profile`,
									label: e(`social.menu.viewProfile`),
									icon: (0, K.jsx)(x4, {}),
									onClick: () =>
										r({
											username: t.target.username,
											uuid: t.target.uuid,
											skin: t.target.skin,
										}),
								},
							]
						: [],
				}),
				n &&
					(0, K.jsx)(t9, {
						isOpen: !0,
						onClose: () => r(null),
						username: n.username,
						uuid: n.uuid,
						skin: n.skin,
					}),
			],
		});
	return { openAt: t.openAt, node: i };
}
var Rnt = i((e, t) => {
		(function (n, r) {
			typeof e == `object` && t !== void 0
				? (t.exports = r())
				: typeof define == `function` && define.amd
					? define(r)
					: ((n =
							typeof globalThis < `u`
								? globalThis
								: n || self).dayjs_plugin_duration = r());
		})(e, function () {
			var e,
				t,
				n = 1e3,
				r = 6e4,
				i = 36e5,
				a = 864e5,
				o = 31536e6,
				s = 2628e6,
				c =
					/^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/,
				l = /\[([^\]]+)]|YYYY|YY|Y|M{1,2}|D{1,2}|H{1,2}|m{1,2}|s{1,2}|SSS/g,
				u = {
					years: o,
					months: s,
					days: a,
					hours: i,
					minutes: r,
					seconds: n,
					milliseconds: 1,
					weeks: 6048e5,
				},
				d = function (e) {
					return e instanceof v;
				},
				f = function (e, t, n) {
					return new v(e, n, t.$l);
				},
				p = function (e) {
					return t.p(e) + `s`;
				},
				m = function (e) {
					return e < 0;
				},
				h = function (e) {
					return m(e) ? Math.ceil(e) : Math.floor(e);
				},
				g = function (e) {
					return Math.abs(e);
				},
				_ = function (e, t) {
					return e
						? m(e)
							? { negative: !0, format: `` + g(e) + t }
							: { negative: !1, format: `` + e + t }
						: { negative: !1, format: `` };
				},
				v = (function () {
					function m(e, t, n) {
						var r = this;
						if (
							((this.$d = {}),
							(this.$l = n),
							e === void 0 && ((this.$ms = 0), this.parseFromMilliseconds()),
							t)
						)
							return f(e * u[p(t)], this);
						if (typeof e == `number`)
							return (this.$ms = e), this.parseFromMilliseconds(), this;
						if (typeof e == `object`)
							return (
								Object.keys(e).forEach(function (t) {
									r.$d[p(t)] = e[t];
								}),
								this.calMilliseconds(),
								this
							);
						if (typeof e == `string`) {
							var i = e.match(c);
							if (i) {
								var a = i.slice(2).map(function (e) {
									return e == null ? 0 : Number(e);
								});
								return (
									(this.$d.years = a[0]),
									(this.$d.months = a[1]),
									(this.$d.weeks = a[2]),
									(this.$d.days = a[3]),
									(this.$d.hours = a[4]),
									(this.$d.minutes = a[5]),
									(this.$d.seconds = a[6]),
									this.calMilliseconds(),
									this
								);
							}
						}
						return this;
					}
					var g = m.prototype;
					return (
						(g.calMilliseconds = function () {
							var e = this;
							this.$ms = Object.keys(this.$d).reduce(function (t, n) {
								return t + (e.$d[n] || 0) * u[n];
							}, 0);
						}),
						(g.parseFromMilliseconds = function () {
							var e = this.$ms;
							(this.$d.years = h(e / o)),
								(e %= o),
								(this.$d.months = h(e / s)),
								(e %= s),
								(this.$d.days = h(e / a)),
								(e %= a),
								(this.$d.hours = h(e / i)),
								(e %= i),
								(this.$d.minutes = h(e / r)),
								(e %= r),
								(this.$d.seconds = h(e / n)),
								(e %= n),
								(this.$d.milliseconds = e);
						}),
						(g.toISOString = function () {
							var e = _(this.$d.years, `Y`),
								t = _(this.$d.months, `M`),
								n = +this.$d.days || 0;
							this.$d.weeks && (n += 7 * this.$d.weeks);
							var r = _(n, `D`),
								i = _(this.$d.hours, `H`),
								a = _(this.$d.minutes, `M`),
								o = this.$d.seconds || 0;
							this.$d.milliseconds &&
								((o += this.$d.milliseconds / 1e3),
								(o = Math.round(1e3 * o) / 1e3));
							var s = _(o, `S`),
								c =
									e.negative ||
									t.negative ||
									r.negative ||
									i.negative ||
									a.negative ||
									s.negative,
								l = i.format || a.format || s.format ? `T` : ``,
								u =
									(c ? `-` : ``) +
									`P` +
									e.format +
									t.format +
									r.format +
									l +
									i.format +
									a.format +
									s.format;
							return u === `P` || u === `-P` ? `P0D` : u;
						}),
						(g.toJSON = function () {
							return this.toISOString();
						}),
						(g.format = function (e) {
							var n = e || `YYYY-MM-DDTHH:mm:ss`,
								r = {
									Y: this.$d.years,
									YY: t.s(this.$d.years, 2, `0`),
									YYYY: t.s(this.$d.years, 4, `0`),
									M: this.$d.months,
									MM: t.s(this.$d.months, 2, `0`),
									D: this.$d.days,
									DD: t.s(this.$d.days, 2, `0`),
									H: this.$d.hours,
									HH: t.s(this.$d.hours, 2, `0`),
									m: this.$d.minutes,
									mm: t.s(this.$d.minutes, 2, `0`),
									s: this.$d.seconds,
									ss: t.s(this.$d.seconds, 2, `0`),
									SSS: t.s(this.$d.milliseconds, 3, `0`),
								};
							return n.replace(l, function (e, t) {
								return t || String(r[e]);
							});
						}),
						(g.as = function (e) {
							return this.$ms / u[p(e)];
						}),
						(g.get = function (e) {
							var t = this.$ms,
								n = p(e);
							return (
								n === `milliseconds`
									? (t %= 1e3)
									: (t = n === `weeks` ? h(t / u[n]) : this.$d[n]),
								t || 0
							);
						}),
						(g.add = function (e, t, n) {
							var r;
							return (
								(r = t ? e * u[p(t)] : d(e) ? e.$ms : f(e, this).$ms),
								f(this.$ms + r * (n ? -1 : 1), this)
							);
						}),
						(g.subtract = function (e, t) {
							return this.add(e, t, !0);
						}),
						(g.locale = function (e) {
							var t = this.clone();
							return (t.$l = e), t;
						}),
						(g.clone = function () {
							return f(this.$ms, this);
						}),
						(g.humanize = function (t) {
							return e().add(this.$ms, `ms`).locale(this.$l).fromNow(!t);
						}),
						(g.valueOf = function () {
							return this.asMilliseconds();
						}),
						(g.milliseconds = function () {
							return this.get(`milliseconds`);
						}),
						(g.asMilliseconds = function () {
							return this.as(`milliseconds`);
						}),
						(g.seconds = function () {
							return this.get(`seconds`);
						}),
						(g.asSeconds = function () {
							return this.as(`seconds`);
						}),
						(g.minutes = function () {
							return this.get(`minutes`);
						}),
						(g.asMinutes = function () {
							return this.as(`minutes`);
						}),
						(g.hours = function () {
							return this.get(`hours`);
						}),
						(g.asHours = function () {
							return this.as(`hours`);
						}),
						(g.days = function () {
							return this.get(`days`);
						}),
						(g.asDays = function () {
							return this.as(`days`);
						}),
						(g.weeks = function () {
							return this.get(`weeks`);
						}),
						(g.asWeeks = function () {
							return this.as(`weeks`);
						}),
						(g.months = function () {
							return this.get(`months`);
						}),
						(g.asMonths = function () {
							return this.as(`months`);
						}),
						(g.years = function () {
							return this.get(`years`);
						}),
						(g.asYears = function () {
							return this.as(`years`);
						}),
						m
					);
				})(),
				y = function (e, t, n) {
					return e
						.add(t.years() * n, `y`)
						.add(t.months() * n, `M`)
						.add(t.days() * n, `d`)
						.add(t.hours() * n, `h`)
						.add(t.minutes() * n, `m`)
						.add(t.seconds() * n, `s`)
						.add(t.milliseconds() * n, `ms`);
				};
			return function (n, r, i) {
				(e = i),
					(t = i().$utils()),
					(i.duration = function (e, t) {
						return f(e, { $l: i.locale() }, t);
					}),
					(i.isDuration = d);
				var a = r.prototype.add,
					o = r.prototype.subtract;
				(r.prototype.add = function (e, t) {
					return d(e) ? y(this, e, 1) : a.bind(this)(e, t);
				}),
					(r.prototype.subtract = function (e, t) {
						return d(e) ? y(this, e, -1) : o.bind(this)(e, t);
					});
			};
		});
	}),
	znt = i((e, t) => {
		(function (n, r) {
			typeof e == `object` && t !== void 0
				? (t.exports = r())
				: typeof define == `function` && define.amd
					? define(r)
					: ((n =
							typeof globalThis < `u`
								? globalThis
								: n || self).dayjs_plugin_relativeTime = r());
		})(e, function () {
			return function (e, t, n) {
				e ||= {};
				var r = t.prototype,
					i = {
						future: `in %s`,
						past: `%s ago`,
						s: `a few seconds`,
						m: `a minute`,
						mm: `%d minutes`,
						h: `an hour`,
						hh: `%d hours`,
						d: `a day`,
						dd: `%d days`,
						M: `a month`,
						MM: `%d months`,
						y: `a year`,
						yy: `%d years`,
					};
				function a(e, t, n, i) {
					return r.fromToBase(e, t, n, i);
				}
				(n.en.relativeTime = i),
					(r.fromToBase = function (t, r, a, o, s) {
						for (
							var c,
								l,
								u,
								d = a.$locale().relativeTime || i,
								f = e.thresholds || [
									{ l: `s`, r: 44, d: `second` },
									{ l: `m`, r: 89 },
									{ l: `mm`, r: 44, d: `minute` },
									{ l: `h`, r: 89 },
									{ l: `hh`, r: 21, d: `hour` },
									{ l: `d`, r: 35 },
									{ l: `dd`, r: 25, d: `day` },
									{ l: `M`, r: 45 },
									{ l: `MM`, r: 10, d: `month` },
									{ l: `y`, r: 17 },
									{ l: `yy`, d: `year` },
								],
								p = f.length,
								m = 0;
							m < p;
							m += 1
						) {
							var h = f[m];
							h.d && (c = o ? n(t).diff(a, h.d, !0) : a.diff(t, h.d, !0));
							var g = (e.rounding || Math.round)(Math.abs(c));
							if (((u = c > 0), g <= h.r || !h.r)) {
								g <= 1 && m > 0 && (h = f[m - 1]);
								var _ = d[h.l];
								s && (g = s(`` + g)),
									(l =
										typeof _ == `string`
											? _.replace(`%d`, g)
											: _(g, r, h.l, u));
								break;
							}
						}
						if (r) return l;
						var v = u ? d.future : d.past;
						return typeof v == `function` ? v(l) : v.replace(`%s`, l);
					}),
					(r.to = function (e, t) {
						return a(e, t, this, !0);
					}),
					(r.from = function (e, t) {
						return a(e, t, this);
					});
				var o = function (e) {
					return e.$u ? n.utc() : n();
				};
				(r.toNow = function (e) {
					return this.to(o(this), e);
				}),
					(r.fromNow = function (e) {
						return this.from(o(this), e);
					});
			};
		});
	}),
	Bnt = e(Rnt(), 1),
	Vnt = e(znt(), 1);
m5.default.extend(Vnt.default), m5.default.extend(Bnt.default);
var Hnt = m5.default,
	Unt = 7,
	r9 = ({
		username: e,
		rank: t,
		boosting: n,
		color: r,
		streak: i,
		uuid: a,
		skin: o,
		level: s,
		subtitle: c,
		dotColor: l,
		onMenu: u,
		hoverBorder: d,
		children: f,
	}) =>
		(0, K.jsxs)(q, {
			w: `full`,
			gap: `0.6em`,
			align: `center`,
			px: `0.5em`,
			py: `0.45em`,
			borderRadius: 6,
			border: d ? `1px solid transparent` : void 0,
			cursor: u ? `pointer` : void 0,
			transition: u || d ? `background 0.12s, border-color 0.12s` : void 0,
			_hover:
				u || d
					? { bg: `whiteAlpha.100`, ...(d ? { borderColor: `white` } : {}) }
					: void 0,
			role: u ? `button` : void 0,
			onClick: u,
			onContextMenu: u,
			children: [
				(0, K.jsxs)(C, {
					position: `relative`,
					flexShrink: 0,
					title: (i ?? 0) >= Unt ? `On a ${i}-day login streak` : void 0,
					children: [
						(i ?? 0) >= Unt &&
							(0, K.jsx)(C, {
								position: `absolute`,
								inset: `-2px`,
								borderRadius: `3px`,
								pointerEvents: `none`,
								css: {
									padding: `2px`,
									background: `conic-gradient(from var(--streak-ring-angle), #ff4d00, #ffd23c, #ff9d00, #ffe7a8, #ff4d00)`,
									WebkitMask: `linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)`,
									WebkitMaskComposite: `xor`,
									mask: `linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)`,
									maskComposite: `exclude`,
									animation: `streak-ring-spin 3s linear infinite`,
									filter: `drop-shadow(0 0 3px rgba(255,130,0,0.5))`,
								},
							}),
						(0, K.jsx)(i8, { skin: o, uuid: a, size: `2em`, level: s }),
						l &&
							(0, K.jsx)(C, {
								position: `absolute`,
								bottom: `-0.15em`,
								right: `-0.15em`,
								w: `0.7em`,
								h: `0.7em`,
								borderRadius: `full`,
								bg: l,
								border: `2px solid #13131c`,
							}),
					],
				}),
				(0, K.jsxs)(O, {
					align: `stretch`,
					gap: `0`,
					minW: 0,
					flex: 1,
					children: [
						(0, K.jsx)(C, {
							truncate: !0,
							children: (0, K.jsx)(G8, {
								username: e,
								rank: t,
								boosting: n,
								color: r,
								fontSize: D.small,
							}),
						}),
						c,
					],
				}),
				f != null &&
					(0, K.jsx)(q, {
						gap: `0.35em`,
						flexShrink: 0,
						onClick: (e) => e.stopPropagation(),
						onContextMenu: (e) => e.stopPropagation(),
						children: f,
					}),
			],
		});
function Wnt(e) {
	return !e.liveServerId && !e.liveServerName
		? `offline`
		: e.away
			? `away`
			: `online`;
}
var Gnt = { online: `#3ecf5b`, away: `#ff9f43`, offline: `#6b7280` },
	Knt = ({ friend: e }) => {
		let { t } = Rw(),
			n = e.liveServerName,
			r = e.liveServerId,
			i = (e, t) =>
				(0, K.jsx)(w, {
					fontSize: D.tiny,
					color: t,
					lineHeight: 1.1,
					truncate: !0,
					children: e,
				});
		return r === `lobby`
			? e.away
				? i(t(`friends.status.away`), `#ff9f43`)
				: i(t(`friends.status.inTitle`), `lime`)
			: n
				? i(
						(0, K.jsx)(Pt, {
							color: `lime`,
							data: t(`friends.status.playing`, {
								server: `${n}\\reset\\`,
								time: Hnt(e.joinTime).fromNow(!0),
							}),
						}),
					)
				: i(
						t(`friends.status.offline`, { time: Hnt(e.lastSeen).fromNow(!0) }),
						`gray.400`,
					);
	},
	qnt = ({ friend: e, onMenu: t }) =>
		(0, K.jsx)(r9, {
			username: e.username,
			rank: e.rank,
			boosting: e.discordBoosting,
			color: e.color,
			streak: e.streak,
			uuid: e.uuid,
			skin: e.skin,
			level: e.level,
			subtitle: (0, K.jsx)(Knt, { friend: e }),
			onMenu: t,
			hoverBorder: !0,
		}),
	Jnt = ({ request: e, onMenu: t }) => {
		let { t: n } = Rw(),
			{ refresh: r } = (0, k.useContext)(Z7);
		return (0, K.jsxs)(r9, {
			username: e.username,
			rank: e.rank,
			boosting: e.discordBoosting,
			color: e.color,
			uuid: e.uuid,
			skin: e.skin,
			level: e.level,
			subtitle: (0, K.jsx)(w, {
				fontSize: D.tiny,
				color: `whiteAlpha.500`,
				lineHeight: 1.1,
				truncate: !0,
				children:
					e.level == null
						? n(`friends.requests.wantsToBeFriends`)
						: n(`social.online.level`, { level: e.level }),
			}),
			onMenu: t,
			hoverBorder: !0,
			children: [
				(0, K.jsx)(Pr, {
					label: n(`friends.requests.deny`),
					children: (0, K.jsx)(Hr, {
						"aria-label": `Deny`,
						colorScheme: `red`,
						icon: (0, K.jsx)(f3, { size: 11 }),
						onClick: () =>
							$3(We.userRequest(`/friends/remove`, { friendId: e.userId }), {
								success: n(`friends.toast.requestRemoved`),
								error: n(`friends.toast.requestRemoveError`),
								onSuccess: r,
							}),
						w: `2em`,
						h: `2em`,
						p: `0.3em`,
						minH: 0,
						minW: 0,
						ml: 0,
					}),
				}),
				(0, K.jsx)(Pr, {
					label: n(`friends.requests.accept`),
					children: (0, K.jsx)(Hr, {
						"aria-label": `Accept`,
						colorScheme: `green`,
						icon: (0, K.jsx)(S4, { size: 11 }),
						onClick: () =>
							$3(We.userRequest(`/friends/accept`, { friendId: e.userId }), {
								success: n(`friends.toast.accepted`),
								error: n(`friends.toast.acceptError`),
								onSuccess: r,
							}),
						w: `2em`,
						h: `2em`,
						p: `0.3em`,
						minH: 0,
						minW: 0,
						ml: 0,
					}),
				}),
			],
		});
	};
async function Ynt(e, t) {
	let n = ZQe(e);
	if (
		(0, Ei.default)({ tablet: !0 }) &&
		typeof navigator < `u` &&
		typeof navigator.share == `function`
	)
		try {
			await navigator.share({ title: t.title, text: t.message, url: n });
			return;
		} catch (e) {
			if (e?.name === `AbortError`) return;
		}
	await K8(n, { success: t.copied });
}
function i9() {
	let { t: e } = Rw(),
		{ profile: t } = (0, k.useContext)(yQ),
		n = t && !t.isGuest ? t.username : null;
	return n
		? () =>
				void Ynt(n, {
					title: e(`friends.link.shareTitle`),
					message: e(`friends.link.shareMessage`, { user: n }),
					copied: e(`friends.link.copied`),
				})
		: null;
}
var Xnt = ({ isOpen: e, onClose: t }) => {
		let { t: n } = Rw(),
			[r, i] = (0, k.useState)(``),
			[a, o] = (0, k.useState)(!1),
			s = (0, k.useContext)(Z7),
			c = i9(),
			l = r.trim();
		return (0, K.jsx)(m4, {
			isOpen: e,
			onClose: t,
			icon: (0, K.jsx)(c3, {}),
			accent: `#3ecf5b`,
			title: n(`friends.addModal.title`),
			subtitle: n(`friends.addModal.subtitle`),
			children: (0, K.jsxs)(O, {
				gap: 4,
				w: `full`,
				children: [
					(0, K.jsx)(knt, {
						value: r,
						onChange: i,
						autoFocus: !0,
						placeholder: n(`friends.search.placeholder`),
					}),
					(0, K.jsx)(Wr, {
						onClick: () => {
							l &&
								$3(We.userRequest(`/friends/add`, { target: l }, o), {
									success: n(`friends.toast.requestSent`),
									error: n(`friends.toast.requestError`),
									successCheck: (e) => e.success,
									messageOf: (e) => e.message,
									onSuccess: () => {
										s.refresh(), t();
									},
								});
						},
						w: `full`,
						colorScheme: `green`,
						loading: a,
						disabled: !l,
						leftIcon: (0, K.jsx)(c3, {}),
						children: n(`friends.search.addFriends`),
					}),
					c &&
						(0, K.jsxs)(O, {
							gap: 1,
							w: `full`,
							pt: 2,
							borderTop: `2px solid`,
							borderColor: `whiteAlpha.200`,
							children: [
								(0, K.jsx)(Wr, {
									w: `full`,
									leftIcon: (0, K.jsx)(D4, {}),
									"data-testid": `copy-friend-link`,
									onClick: c,
									children: n(`friends.link.share`),
								}),
								(0, K.jsx)(w, {
									fontSize: `xs`,
									color: `whiteAlpha.700`,
									textAlign: `center`,
									children: n(`friends.link.hint`),
								}),
							],
						}),
				],
			}),
		});
	},
	Znt = ({ isOpen: e, onClose: t }) => {
		let { t: n } = Rw(),
			{ party: r } = (0, k.useContext)(Jj),
			[i, a] = (0, k.useState)(``),
			o = i.trim(),
			s = () => {
				o && (r.joinParty(o), a(``), t());
			};
		return (0, K.jsx)(m4, {
			isOpen: e,
			onClose: t,
			icon: (0, K.jsx)(_4, {}),
			accent: `#5aa8ff`,
			title: n(`party.joinHeader`),
			subtitle: n(`party.joinSubtitle`),
			children: (0, K.jsxs)(O, {
				gap: 4,
				w: `full`,
				children: [
					(0, K.jsx)(j3, {
						value: i,
						onChange: (e) => a(e.target.value.toUpperCase()),
						onKeyPress: (e) => {
							e.key === `Enter` && s();
						},
						autoFocus: !0,
						placeholder: n(`party.codePlaceholder`),
						style: {
							textAlign: `center`,
							letterSpacing: `0.15em`,
							fontWeight: 700,
						},
					}),
					(0, K.jsx)(Wr, {
						onClick: s,
						w: `full`,
						colorScheme: `blue`,
						disabled: !o,
						leftIcon: (0, K.jsx)(_4, {}),
						children: n(`party.join`),
					}),
				],
			}),
		});
	},
	a9 = `#FFCD4D`,
	Qnt = `#3ecf5b`,
	o9 = ({ tooltip: e, colorScheme: t, onClick: n, children: r, small: i }) =>
		(0, K.jsx)(Pr, {
			label: e,
			children: (0, K.jsx)(Wr, {
				w: i ? `auto` : Rr,
				h: i ? `auto` : Rr,
				minH: 0,
				p: i ? 2 : 0,
				fontSize: `sm`,
				lineHeight: 1,
				flexShrink: 0,
				colorScheme: t,
				onClick: n,
				children: r,
			}),
		}),
	$nt = L2(function ({
		member: e,
		isSelf: t,
		isLeaderView: n,
		compact: r,
		color: i,
		onMenu: a,
	}) {
		let { t: o } = Rw(),
			{ party: s } = (0, k.useContext)(Jj),
			c = !!a,
			l =
				n &&
				!t &&
				(0, K.jsxs)(q, {
					gap: r ? 1 : 2,
					flexShrink: 0,
					onClick: (e) => e.stopPropagation(),
					onContextMenu: (e) => e.stopPropagation(),
					children: [
						(0, K.jsx)(o9, {
							small: r,
							tooltip: o(`social.party.promote`),
							colorScheme: `green`,
							onClick: () => s.promoteMember(e),
							children: (0, K.jsx)(O4, {}),
						}),
						(0, K.jsx)(o9, {
							small: r,
							tooltip: o(`social.party.kick`),
							colorScheme: `red`,
							onClick: () => s.kickMember(e),
							children: (0, K.jsx)(l3, {}),
						}),
					],
				});
		return r
			? (0, K.jsxs)(q, {
					gap: `0.6em`,
					align: `center`,
					px: `0.5em`,
					py: `0.45em`,
					borderRadius: 6,
					cursor: c ? `pointer` : `default`,
					transition: `background 0.12s`,
					_hover: c ? { bg: `whiteAlpha.100` } : void 0,
					role: c ? `button` : void 0,
					onClick: a,
					onContextMenu: a,
					children: [
						(0, K.jsxs)(C, {
							position: `relative`,
							flexShrink: 0,
							children: [
								(0, K.jsx)(i8, { skin: e.skin, uuid: e.uuid, size: `2em` }),
								(0, K.jsx)(C, {
									position: `absolute`,
									bottom: `-0.15em`,
									right: `-0.15em`,
									w: `0.7em`,
									h: `0.7em`,
									borderRadius: `full`,
									bg: Qnt,
									border: `2px solid #13131c`,
								}),
							],
						}),
						(0, K.jsxs)(O, {
							align: `stretch`,
							gap: 0,
							minW: 0,
							flex: 1,
							children: [
								(0, K.jsxs)(q, {
									gap: `0.4em`,
									minW: 0,
									children: [
										(0, K.jsx)(C, {
											truncate: !0,
											children: (0, K.jsx)(G8, {
												username: e.username,
												rank: e.rank,
												color: i,
												fontSize: D.small,
											}),
										}),
										e.isLeader &&
											(0, K.jsx)(C, {
												as: `span`,
												color: a9,
												display: `inline-flex`,
												flexShrink: 0,
												children: (0, K.jsx)(O4, {}),
											}),
										t &&
											(0, K.jsxs)(w, {
												fontSize: D.tiny,
												color: `whiteAlpha.600`,
												flexShrink: 0,
												children: [`(`, o(`social.party.you`), `)`],
											}),
									],
								}),
								(0, K.jsx)(w, {
									fontSize: D.tiny,
									color: e.isLeader ? a9 : `whiteAlpha.600`,
									lineHeight: 1.1,
									truncate: !0,
									children: e.isLeader
										? o(`social.party.leader`)
										: o(`social.party.member`),
								}),
							],
						}),
						l,
					],
				})
			: (0, K.jsxs)(q, {
					position: `relative`,
					w: `full`,
					p: 2,
					justifyContent: `space-between`,
					borderWidth: `2px`,
					borderStyle: `solid`,
					borderColor: `whiteAlpha.200`,
					bg: F8,
					cursor: c ? `pointer` : `default`,
					transition: `background 0.12s`,
					_hover: c ? { bg: I8 } : {},
					_before: {
						content: `""`,
						position: `absolute`,
						top: `-2px`,
						bottom: `-2px`,
						left: `-2px`,
						width: `4px`,
						bg: e.isLeader ? a9 : `whiteAlpha.300`,
					},
					role: c ? `button` : void 0,
					onClick: a,
					onContextMenu: a,
					children: [
						(0, K.jsxs)(q, {
							gap: 3,
							minW: 0,
							alignItems: `center`,
							children: [
								(0, K.jsx)(i8, { skin: e.skin, uuid: e.uuid }),
								(0, K.jsxs)(O, {
									alignItems: `flex-start`,
									gap: 0,
									minW: 0,
									children: [
										(0, K.jsxs)(q, {
											gap: 2,
											minW: 0,
											children: [
												(0, K.jsx)(G8, {
													username: e.username,
													rank: e.rank,
													color: i,
												}),
												e.isLeader &&
													(0, K.jsx)(C, {
														as: `span`,
														color: a9,
														display: `inline-flex`,
														flexShrink: 0,
														children: (0, K.jsx)(O4, {}),
													}),
												t &&
													(0, K.jsxs)(w, {
														fontSize: `xs`,
														color: `whiteAlpha.600`,
														flexShrink: 0,
														children: [`(`, o(`social.party.you`), `)`],
													}),
											],
										}),
										(0, K.jsx)(w, {
											fontSize: `sm`,
											color: e.isLeader ? a9 : `whiteAlpha.600`,
											children: e.isLeader
												? o(`social.party.leader`)
												: o(`social.party.member`),
										}),
									],
								}),
							],
						}),
						l,
					],
				});
	}),
	ert = L2(function ({ compact: e }) {
		let { t } = Rw(),
			n = (0, k.useContext)(Jj),
			{ party: r } = n,
			{ friends: i, refresh: a } = (0, k.useContext)(Z7),
			{ openMenu: o, elements: s } = n9(a);
		if (!r.inParty) return null;
		let c = n.player?.profile?.uuid,
			l = r.isLeader,
			u = r.members
				.slice()
				.sort((e, t) => (e.isLeader === t.isLeader ? 0 : e.isLeader ? -1 : 1)),
			d = (e) =>
				i?.find((t) => t.uuid === e.uuid) ?? {
					uuid: e.uuid,
					userId: e.uuid,
					username: e.username,
					rank: e.rank ?? ``,
					skin: e.skin,
					lastSeen: 0,
					liveServerName: ``,
					liveServerId: ``,
					joinTime: 0,
				};
		return (0, K.jsxs)(O, {
			w: `full`,
			gap: 0,
			alignItems: `stretch`,
			children: [
				(0, K.jsxs)(q, {
					justifyContent: `space-between`,
					alignItems: `center`,
					px: e ? `0.55em` : 1,
					pt: e ? `0.7em` : 2,
					pb: e ? `0.15em` : 1,
					children: [
						(0, K.jsxs)(w, {
							fontSize: e ? D.tiny : `sm`,
							color: e ? `whiteAlpha.600` : void 0,
							opacity: e ? void 0 : 0.7,
							textTransform: `uppercase`,
							letterSpacing: e ? `0.06em` : void 0,
							children: [
								t(`social.party.section`),
								` (`,
								r.members.length,
								`/`,
								10,
								`)`,
							],
						}),
						(0, K.jsxs)(q, {
							gap: e ? `0.5em` : 2,
							children: [
								(0, K.jsx)(o9, {
									small: !0,
									tooltip: t(`social.party.openChat`),
									onClick: () => {
										r.requestPartyThread(), n.info.menus.open(`messages`);
									},
									children: (0, K.jsx)(T4, {}),
								}),
								(0, K.jsx)(o9, {
									small: !0,
									colorScheme: `gray`,
									tooltip: t(`social.party.copyCodeTip`, { code: r.code }),
									onClick: async () => {
										zi(`invite_copied`),
											await K8(r.code, {
												success: t(`social.party.copied`),
												error: t(`social.party.copyFailed`),
												position: `top-right`,
											});
									},
									children: (0, K.jsx)(D4, {}),
								}),
								(0, K.jsx)(o9, {
									small: !0,
									tooltip: t(`social.party.leave`),
									colorScheme: `red`,
									onClick: () => r.leaveParty(),
									children: (0, K.jsx)(X4, {}),
								}),
							],
						}),
					],
				}),
				(0, K.jsx)(O, {
					w: `full`,
					gap: e ? 0 : `0.4em`,
					alignItems: `stretch`,
					maxH: `30vh`,
					overflowY: `auto`,
					children: u.map((t, n) => {
						let r = t.uuid === c,
							a = i?.find((e) => e.uuid === t.uuid)?.color;
						return (0, K.jsx)(
							$nt,
							{
								member: t,
								isSelf: r,
								isLeaderView: l,
								compact: e,
								color: a,
								onMenu: o(d(t)),
							},
							t.uuid ?? n,
						);
					}),
				}),
				s,
			],
		});
	}),
	trt = L2(function () {
		let { t: e } = Rw(),
			{ party: t } = (0, k.useContext)(Jj);
		if (!t.inviteCode || t.inParty) return null;
		let n = t.inviteMembers.find((e) => e.isLeader);
		return (0, K.jsxs)(q, {
			w: `full`,
			justifyContent: `space-between`,
			gap: 3,
			p: 3,
			mb: 2,
			border: `thick`,
			bg: F8,
			children: [
				(0, K.jsxs)(q, {
					minW: 0,
					gap: 3,
					children: [
						(0, K.jsx)(i8, { skin: n?.skin, uuid: n?.uuid }),
						(0, K.jsx)(w, {
							fontSize: `sm`,
							children: e(`social.party.invitedYou`, {
								username: n?.username ?? `Someone`,
							}),
						}),
					],
				}),
				(0, K.jsxs)(q, {
					gap: 2,
					flexShrink: 0,
					children: [
						(0, K.jsx)(o9, {
							small: !0,
							tooltip: e(`social.party.accept`),
							colorScheme: `green`,
							onClick: () => t.acceptPartyInvite(),
							children: (0, K.jsx)(S4, {}),
						}),
						(0, K.jsx)(o9, {
							small: !0,
							tooltip: e(`social.party.decline`),
							colorScheme: `red`,
							onClick: () => t.declinePartyInvite(),
							children: (0, K.jsx)(f3, {}),
						}),
					],
				}),
			],
		});
	});
function s9(e, t) {
	let n = e.liveServerName || e.liveServerId ? 1 : 0,
		r = t.liveServerName || t.liveServerId ? 1 : 0;
	return n === r ? (e.lastSeen > t.lastSeen ? -1 : 1) : r - n;
}
var nrt = ({ label: e, count: t }) =>
		(0, K.jsxs)(w, {
			fontSize: D.tiny,
			color: `whiteAlpha.600`,
			textTransform: `uppercase`,
			letterSpacing: `0.06em`,
			px: `0.55em`,
			pt: `0.7em`,
			pb: `0.15em`,
			children: [e, ` (`, t, `)`],
		}),
	rrt = 3,
	irt = ({ requests: e, onOpenRequests: t, onRequestMenu: n }) => {
		let { t: r } = Rw(),
			i = e.length;
		return i === 0
			? null
			: i > rrt
				? (0, K.jsx)(C, {
						px: `0.4em`,
						pt: `0.3em`,
						pb: `0.5em`,
						children: (0, K.jsxs)(q, {
							w: `full`,
							gap: `0.6em`,
							align: `center`,
							px: `0.7em`,
							py: `0.6em`,
							borderRadius: 8,
							bg: `whiteAlpha.100`,
							border: `2px solid rgba(126,217,87,0.35)`,
							cursor: `pointer`,
							transition: `background 0.12s`,
							_hover: { bg: `whiteAlpha.200` },
							role: `button`,
							"aria-label": r(`friends.requests.bucket`, { count: i }),
							onClick: t,
							children: [
								(0, K.jsx)(C, {
									flexShrink: 0,
									color: `#7ed957`,
									children: (0, K.jsx)(Y4, { size: 18 }),
								}),
								(0, K.jsxs)(O, {
									align: `stretch`,
									gap: `0`,
									minW: 0,
									flex: 1,
									children: [
										(0, K.jsx)(w, {
											fontSize: D.small,
											lineHeight: 1.15,
											truncate: !0,
											children: r(`friends.requests.bucket`, { count: i }),
										}),
										(0, K.jsx)(w, {
											fontSize: D.tiny,
											color: `whiteAlpha.600`,
											lineHeight: 1.1,
											truncate: !0,
											children: r(`friends.requests.bucketHint`),
										}),
									],
								}),
								(0, K.jsx)(C, {
									flexShrink: 0,
									color: `whiteAlpha.500`,
									children: (0, K.jsx)(v4, { size: 14 }),
								}),
							],
						}),
					})
				: (0, K.jsxs)(C, {
						children: [
							(0, K.jsx)(nrt, { label: r(`friends.tab.requests`), count: i }),
							e.map((e) =>
								(0, K.jsx)(Jnt, { request: e, onMenu: n(e) }, e.userId),
							),
						],
					});
	},
	art = ({ count: e, onOpen: t }) => {
		let { t: n } = Rw();
		if (e <= 0) return null;
		let r =
			e === 1
				? n(`messages.unreadBucketOne`)
				: n(`messages.unreadBucket`, { count: e });
		return (0, K.jsx)(C, {
			px: `0.4em`,
			pt: `0.3em`,
			pb: `0.5em`,
			children: (0, K.jsxs)(q, {
				w: `full`,
				gap: `0.6em`,
				align: `center`,
				px: `0.7em`,
				py: `0.6em`,
				borderRadius: 8,
				bg: `whiteAlpha.100`,
				border: `2px solid rgba(183,148,255,0.35)`,
				cursor: `pointer`,
				transition: `background 0.12s`,
				_hover: { bg: `whiteAlpha.200` },
				role: `button`,
				"aria-label": r,
				onClick: t,
				children: [
					(0, K.jsx)(C, {
						flexShrink: 0,
						color: `#b794ff`,
						children: (0, K.jsx)(v3, { size: 18 }),
					}),
					(0, K.jsxs)(O, {
						align: `stretch`,
						gap: `0`,
						minW: 0,
						flex: 1,
						children: [
							(0, K.jsx)(w, {
								fontSize: D.small,
								lineHeight: 1.15,
								truncate: !0,
								children: r,
							}),
							(0, K.jsx)(w, {
								fontSize: D.tiny,
								color: `whiteAlpha.600`,
								lineHeight: 1.1,
								truncate: !0,
								children: n(`messages.unreadBucketHint`),
							}),
						],
					}),
					(0, K.jsx)(C, {
						flexShrink: 0,
						color: `whiteAlpha.500`,
						children: (0, K.jsx)(v4, { size: 14 }),
					}),
				],
			}),
		});
	},
	ort = L2(function ({
		onOpenFriends: e,
		onOpenFriendsSearch: t,
		onOpenFriendRequests: n,
	}) {
		let { t: r } = Rw(),
			i = ynt(),
			{ friends: a, loading: o, refresh: s, inboundRequests: c } = i,
			{ openMenu: l, elements: u } = n9(s),
			d = Lnt(),
			[f, p] = k.useState(!1),
			m = i9(),
			[h, g] = k.useState(!1),
			_ = k.useContext(Jj),
			v = _.party,
			y = a?.length ?? 0,
			b = (a ?? []).filter((e) => e.liveServerName || e.liveServerId).length,
			ee = k.useMemo(() => {
				let e = a ?? [],
					t = new Set((v.inParty ? v.members : []).map((e) => e.uuid)),
					n = e.filter((e) => !t.has(e.uuid)),
					r = n.filter((e) => e.favorite).sort(s9),
					i = n
						.filter((e) => !e.favorite && (e.liveServerName || e.liveServerId))
						.sort(s9),
					o = n
						.filter((e) => !e.favorite && !e.liveServerName && !e.liveServerId)
						.sort(s9);
				return [
					{ id: `favorites`, friends: r },
					{ id: `online`, friends: i },
					{ id: `offline`, friends: o },
				].filter((e) => e.friends.length > 0);
			}, [a, v.inParty, v.members]);
		return (0, K.jsx)(Z7.Provider, {
			value: i,
			children: (0, K.jsxs)(x5, {
				w: `full`,
				flex: 1,
				minH: 0,
				display: `flex`,
				flexDirection: `column`,
				overflow: `hidden`,
				children: [
					(0, K.jsxs)(q, {
						justify: `space-between`,
						align: `center`,
						px: `0.9em`,
						py: `0.7em`,
						flexShrink: 0,
						borderBottom: `2px solid rgba(255,255,255,0.12)`,
						cursor: `pointer`,
						transition: `background 0.12s`,
						_hover: { bg: `whiteAlpha.100` },
						role: `button`,
						"aria-label": r(`friends.viewAll`),
						onClick: e,
						children: [
							(0, K.jsxs)(q, {
								gap: `0.4em`,
								align: `baseline`,
								minW: 0,
								children: [
									(0, K.jsx)(w, {
										fontSize: D.small,
										letterSpacing: `0.06em`,
										textTransform: `uppercase`,
										children: r(`friends.title`),
									}),
									(0, K.jsxs)(w, {
										fontSize: D.tiny,
										color: `whiteAlpha.700`,
										children: [`(`, y, `)`],
									}),
									b > 0 &&
										(0, K.jsx)(w, {
											fontSize: D.tiny,
											color: `#3ecf5b`,
											children: r(`friends.onlineCount`, { count: b }),
										}),
								],
							}),
							(0, K.jsxs)(q, {
								gap: `0.5em`,
								flexShrink: 0,
								onClick: (e) => e.stopPropagation(),
								children: [
									(0, K.jsx)(Pr, {
										label: r(`friends.search.joinParty`),
										children: (0, K.jsx)(Hr, {
											"aria-label": r(`friends.search.joinParty`),
											colorScheme: `blue`,
											icon: (0, K.jsx)(_4, { size: 16 }),
											onClick: () => g(!0),
											w: `2.4em`,
											h: `2.4em`,
											p: `0.4em`,
											minH: 0,
											minW: 0,
											ml: 0,
										}),
									}),
									(0, K.jsx)(Pr, {
										label: r(`friends.search.addFriends`),
										children: (0, K.jsx)(Hr, {
											"aria-label": r(`friends.search.addFriends`),
											colorScheme: `green`,
											icon: (0, K.jsx)(c3, { size: 16 }),
											onClick: () => p(!0),
											w: `2.4em`,
											h: `2.4em`,
											p: `0.4em`,
											minH: 0,
											minW: 0,
											ml: 0,
										}),
									}),
									m &&
										(0, K.jsx)(Pr, {
											label: r(`friends.link.share`),
											children: (0, K.jsx)(Hr, {
												"aria-label": r(`friends.link.share`),
												"data-testid": `share-friend-link`,
												colorScheme: `green`,
												icon: (0, K.jsx)(D4, { size: 16 }),
												onClick: m,
												w: `2.4em`,
												h: `2.4em`,
												p: `0.4em`,
												minH: 0,
												minW: 0,
												ml: 0,
											}),
										}),
									(0, K.jsx)(Pr, {
										label: r(`friends.findFriends`),
										children: (0, K.jsx)(Hr, {
											"aria-label": r(`friends.findFriends`),
											icon: (0, K.jsx)(T3, { size: 16 }),
											onClick: t,
											w: `2.4em`,
											h: `2.4em`,
											p: `0.4em`,
											minH: 0,
											minW: 0,
											ml: 0,
										}),
									}),
								],
							}),
						],
					}),
					(0, K.jsxs)(C, {
						flex: 1,
						minH: 0,
						overflowY: `auto`,
						px: `0.4em`,
						py: `0.4em`,
						children: [
							(0, K.jsx)(irt, {
								requests: c,
								onOpenRequests: n,
								onRequestMenu: d.openAt,
							}),
							(0, K.jsx)(art, {
								count: _.whispers.totalUnread,
								onOpen: () => _.info.menus.open(`messages`),
							}),
							(0, K.jsx)(trt, {}),
							(0, K.jsx)(ert, { compact: !0 }),
							o && y === 0
								? (0, K.jsx)(O, {
										py: `1em`,
										children: (0, K.jsx)(w, {
											fontSize: D.tiny,
											color: `whiteAlpha.700`,
											children: r(`friends.loadingFriends`),
										}),
									})
								: y === 0
									? (0, K.jsx)(O, {
											py: `1.2em`,
											gap: `0.5em`,
											px: `0.5em`,
											children: (0, K.jsx)(w, {
												fontSize: D.tiny,
												color: `whiteAlpha.700`,
												textAlign: `center`,
												children: r(`friends.panelEmpty`),
											}),
										})
									: ee.map((e) =>
											(0, K.jsxs)(
												C,
												{
													children: [
														(0, K.jsx)(nrt, {
															label: r(`friends.section.${e.id}`),
															count: e.friends.length,
														}),
														e.friends.map((e) =>
															(0, K.jsx)(
																qnt,
																{ friend: e, onMenu: l(e) },
																e.uuid ?? e.friendId ?? e.userId,
															),
														),
													],
												},
												e.id,
											),
										),
						],
					}),
					(0, K.jsx)(C, {
						flexShrink: 0,
						borderTop: `2px solid rgba(255,255,255,0.12)`,
						children: (0, K.jsx)(Wr, {
							variant: `ghost`,
							onClick: e,
							w: `full`,
							h: `auto`,
							minH: 0,
							p: `0.6em`,
							fontSize: D.caption,
							children: r(`friends.viewAll`),
						}),
					}),
					u,
					d.node,
					(0, K.jsx)(Xnt, { isOpen: f, onClose: () => p(!1) }),
					(0, K.jsx)(Znt, { isOpen: h, onClose: () => g(!1) }),
				],
			}),
		});
	}),
	srt = 10,
	crt = (e) =>
		e === 1
			? {
					bg: `linear-gradient(145deg, #ffe07a 0%, #e8941c 100%)`,
					ring: `#ffec9e`,
					glow: `0 0 0.7em rgba(245,176,35,0.65)`,
				}
			: e === 2
				? {
						bg: `linear-gradient(145deg, #f0f4fa 0%, #95a2b8 100%)`,
						ring: `#ffffff`,
						glow: `0 0 0.6em rgba(185,200,225,0.55)`,
					}
				: e === 3
					? {
							bg: `linear-gradient(145deg, #f0aa64 0%, #ad5a1c 100%)`,
							ring: `#f4c391`,
							glow: `0 0 0.6em rgba(205,120,50,0.55)`,
						}
					: {
							bg: `linear-gradient(145deg, #3c3656 0%, #241f33 100%)`,
							ring: `rgba(255,255,255,0.18)`,
							glow: ``,
						},
	lrt = ({ src: e, fallback: t }) => {
		let [n, r] = (0, k.useState)(!1);
		return (0, K.jsx)(C, {
			flexShrink: 0,
			w: `2.6em`,
			h: `2.6em`,
			borderRadius: 6,
			overflow: `hidden`,
			bg: `surface.nested`,
			border: `2px solid rgba(255,255,255,0.12)`,
			backgroundImage: `url("${n && t ? t : e}")`,
			backgroundRepeat: `no-repeat`,
			backgroundPosition: `center`,
			backgroundSize: `cover`,
			children:
				t &&
				!n &&
				(0, K.jsx)(`img`, {
					src: e,
					alt: ``,
					style: { display: `none` },
					onError: () => r(!0),
				}),
		});
	},
	urt = ({ rank: e, image: t, fallback: n, name: r, plays: i, onClick: a }) => {
		let { t: o } = Rw(),
			s = crt(e),
			c = [
				s.glow,
				`0 2px 4px rgba(0,0,0,0.45)`,
				`inset 0 1px 0 rgba(255,255,255,0.3)`,
			]
				.filter(Boolean)
				.join(`, `);
		return (0, K.jsxs)(q, {
			role: `button`,
			onClick: a,
			gap: `0.7em`,
			align: `center`,
			px: `0.6em`,
			py: `0.45em`,
			borderRadius: 8,
			cursor: `pointer`,
			transition: `background 0.12s`,
			_hover: { bg: `whiteAlpha.100` },
			children: [
				(0, K.jsx)(C, {
					flexShrink: 0,
					w: `1.9em`,
					h: `1.9em`,
					display: `flex`,
					alignItems: `center`,
					justifyContent: `center`,
					borderRadius: 6,
					bg: s.bg,
					border: `1.5px solid`,
					borderColor: s.ring,
					color: `white`,
					fontSize: D.small,
					fontWeight: `bold`,
					boxShadow: c,
					css: { textShadow: `0 1px 2px rgba(0,0,0,0.6)` },
					children: e,
				}),
				(0, K.jsx)(lrt, { src: t, fallback: n }),
				(0, K.jsxs)(C, {
					flex: 1,
					minW: 0,
					children: [
						(0, K.jsx)(w, {
							fontSize: D.small,
							lineHeight: 1.15,
							truncate: !0,
							children: r,
						}),
						i > 0 &&
							(0, K.jsx)(w, {
								fontSize: D.tiny,
								color: `whiteAlpha.700`,
								lineHeight: 1.2,
								mt: `0.15em`,
								truncate: !0,
								children: o(`title.playsCount`, {
									count: i,
									formatted: i.toLocaleString(),
								}),
							}),
					],
				}),
			],
		});
	},
	drt = L2(function () {
		let { t: e } = Rw(),
			t = (0, k.useContext)(Jj),
			{
				loading: n,
				profile: r,
				servers: i,
				modeTrending: a,
				modePlays: o,
			} = (0, k.useContext)(yQ),
			s = Ar(),
			[c, l] = (0, k.useState)({ id: ``, displayName: `` }),
			u = iet(),
			d = (0, k.useMemo)(() => ine(), []),
			f = aet(
				{
					skywars: (0, k2.useFlag)(`skywars`),
					spleef: (0, k2.useFlag)(`spleef`),
					kitpvp: (0, k2.useFlag)(`kitpvp`),
					pvp: (0, k2.useFlag)(`pvp`),
					eggwars: (0, k2.useFlag)(`eggwars`),
					eggwars2: (0, k2.useFlag)(`eggwars2`),
					eggwars3: (0, k2.useFlag)(`eggwars3`),
					eggwars4: (0, k2.useFlag)(`eggwars4`),
					duels_bridge: (0, k2.useFlag)(`duels_bridge`),
					oitq: (0, k2.useFlag)(`oitq`),
					eggheist: (0, k2.useFlag)(`eggheist`),
					safari: (0, k2.useFlag)(`safari`),
					blockhunt: (0, k2.useFlag)(`blockhunt`),
					murder: (0, k2.useFlag)(`murder`),
					blitzbuild: (0, k2.useFlag)(`blitzbuild`),
				},
				u,
			),
			p = (e, t) =>
				t.subModes
					? t.subModes.some((e) => !(e.key in f) || f[e.key])
					: !(
							(e in f && !f[e]) ||
							(t.create && !r?.verified) ||
							(d && oa.has(e) && u?.mode !== e)
						),
			m = (0, k.useMemo)(() => {
				let e = {};
				for (let t of i ?? [])
					t.modeKey && (e[t.modeKey] = (e[t.modeKey] ?? 0) + t.playerCount);
				return e;
			}, [i]),
			h = (0, k.useMemo)(() => {
				let e = (i ?? []).filter((e) => e.category === `planets`);
				return z8(
					!r || !r.rank ? e.filter((e) => e.playerCount < e.maxPlayers) : e,
				);
			}, [i, r?.rank]),
			g = (0, k.useMemo)(() => {
				let e = Object.keys(P5).filter((e) => p(e, P5[e])),
					t = (e) => I5(a, F5(e, P5[e])),
					n = (e) => I5(m, F5(e, P5[e])),
					r = (e) => I5(o, F5(e, P5[e])),
					i = Math.max(0, ...e.map(t)),
					s = Math.max(0, ...e.map(n)),
					c = (e) => c6e(t(e), n(e), i, s),
					l = [...e]
						.sort((e, t) => c(t) - c(e))
						.map((e, t) => ({
							kind: `mode`,
							id: `mode:${e}`,
							key: e,
							mode: P5[e],
							name: P5[e].name,
							image: J5e(P5[e].image),
							plays: r(e),
							hint: t,
						})),
					u = h.map((e, t) => ({
						kind: `planet`,
						id: `planet:${e.id}`,
						server: e,
						name: e.worldName ?? ``,
						image: e.splashArtUrl || i5(e),
						fallback: i5(e),
						plays: e.plays ?? 0,
						hint: l.length + t,
					}));
				return [...l, ...u]
					.sort((e, t) => t.plays - e.plays || e.hint - t.hint)
					.slice(0, srt);
			}, [i, a, o, h, m, r?.verified, JSON.stringify(f)]),
			_ = (e) => {
				if (e.kind === `mode` && e.mode.subModes) {
					Kr(), Z5.openByCatalogKey(e.key);
					return;
				}
				if ((Kr(), Q.maybeAutoFullscreen(), e.kind === `planet`)) {
					o5(t, e.server);
					return;
				}
				let { key: n, mode: r } = e;
				r.select
					? (l({
							id: r.select.minigameId,
							displayName: r.name,
							variant: r.variant,
							image: r.image,
							catalogKey: n,
						}),
						s.onOpen())
					: r.queue == null
						? (Z8(n), t.connect(n))
						: (Z8(n), t.queue(r.queue.minigameId, r.queue.config));
			};
		return n || Q.isPoki || g.length === 0
			? null
			: (0, K.jsxs)(x5, {
					w: `full`,
					flex: 1,
					minH: 0,
					display: `flex`,
					flexDirection: `column`,
					overflow: `hidden`,
					children: [
						(0, K.jsx)(S5, { isOpen: s.open, onClose: s.onClose, minigame: c }),
						(0, K.jsxs)(q, {
							gap: `0.5em`,
							align: `center`,
							px: `0.9em`,
							py: `0.7em`,
							flexShrink: 0,
							borderBottom: `2px solid rgba(255,255,255,0.12)`,
							css: { "& svg": { width: `1.05em`, height: `1.05em` } },
							children: [
								(0, K.jsx)(F4, { color: `#ff8a3c` }),
								(0, K.jsx)(w, {
									fontSize: D.small,
									letterSpacing: `0.06em`,
									textTransform: `uppercase`,
									children: e(`title.popularNow`),
								}),
							],
						}),
						(0, K.jsx)(C, {
							flex: 1,
							minH: 0,
							overflowY: `auto`,
							px: `0.4em`,
							py: `0.4em`,
							children: (0, K.jsx)(O, {
								align: `stretch`,
								gap: `0.1em`,
								children: g.map((e, t) =>
									(0, K.jsx)(
										urt,
										{
											rank: t + 1,
											image: e.image,
											fallback: e.fallback,
											name:
												e.kind === `planet`
													? (0, K.jsx)(Pt, { data: e.name })
													: e.name,
											plays: e.plays,
											onClick: () => _(e),
										},
										e.id,
									),
								),
							}),
						}),
					],
				});
	}),
	frt = L2(function ({
		onOpenDailyHub: e,
		onOpenLootboxes: t,
		onOpenLootboxOpener: n,
	}) {
		let { t: r } = Rw(),
			{ profile: i } = (0, k.useContext)(yQ),
			a = v3e();
		if (!i) return null;
		let o = i.lootchests,
			s = !!t && o > 0;
		return a === 0 && !s
			? null
			: (0, K.jsxs)(O, {
					gap: `0.6em`,
					align: `stretch`,
					w: `full`,
					children: [
						a > 0 &&
							(0, K.jsx)(x5, {
								p: `0.7em`,
								w: `full`,
								cursor: `pointer`,
								role: `button`,
								onClick: e,
								transition: `background 0.12s, box-shadow 0.18s`,
								_hover: { bg: `whiteAlpha.100` },
								css: { boxShadow: `0 0 0.8em rgba(20,184,166,0.6)` },
								children: (0, K.jsxs)(q, {
									gap: `0.7em`,
									align: `center`,
									children: [
										(0, K.jsx)(C, {
											flexShrink: 0,
											w: `2.6em`,
											h: `2.6em`,
											borderRadius: 8,
											bg: `surface.nested`,
											border: `2px solid`,
											borderColor: `whiteAlpha.200`,
											display: `flex`,
											alignItems: `center`,
											justifyContent: `center`,
											css: { "& svg": { width: `1.5em`, height: `1.5em` } },
											children: (0, K.jsx)(R4, {
												color: `#ffb454`,
												size: `1.5em`,
											}),
										}),
										(0, K.jsxs)(O, {
											align: `stretch`,
											gap: `0.1em`,
											minW: 0,
											flex: 1,
											children: [
												(0, K.jsx)(w, {
													fontSize: D.small,
													lineHeight: 1.1,
													children: r(`dailyHub.title`),
												}),
												(0, K.jsx)(w, {
													fontSize: D.tiny,
													color: `#7ed957`,
													lineHeight: 1.1,
													children: r(`dailyHub.rewardsReady`, { n: a }),
												}),
											],
										}),
									],
								}),
							}),
						s &&
							(0, K.jsx)(x5, {
								p: `0.7em`,
								w: `full`,
								cursor: `pointer`,
								role: `button`,
								onClick: t,
								transition: `background 0.12s`,
								_hover: { bg: `whiteAlpha.100` },
								children: (0, K.jsxs)(q, {
									gap: `0.7em`,
									align: `center`,
									children: [
										(0, K.jsx)(C, {
											flexShrink: 0,
											w: `2.6em`,
											h: `2.6em`,
											display: `flex`,
											alignItems: `center`,
											justifyContent: `center`,
											children: (0, K.jsx)(nw, {
												src: `/textures/lootchest/0001.webp`,
												width: `2.4em`,
												height: `2.4em`,
												css: { imageRendering: `pixelated` },
												alt: `lootboxes`,
											}),
										}),
										(0, K.jsxs)(O, {
											align: `stretch`,
											gap: `0.1em`,
											minW: 0,
											flex: 1,
											children: [
												(0, K.jsx)(w, {
													fontSize: D.small,
													lineHeight: 1.1,
													children: `Lootboxes`,
												}),
												(0, K.jsx)(w, {
													fontSize: D.tiny,
													color: `whiteAlpha.700`,
													lineHeight: 1.1,
													children: `${o.toLocaleString()} ready to open`,
												}),
											],
										}),
										(0, K.jsx)(Wr, {
											onClick: (e) => {
												e.stopPropagation(), n?.();
											},
											w: `auto`,
											h: `auto`,
											minH: 0,
											px: `0.8em`,
											py: `0.4em`,
											flexShrink: 0,
											fontSize: D.caption,
											animation: `changeColor 2s infinite`,
											children: `Open Now`,
										}),
									],
								}),
							}),
					],
				});
	}),
	prt = `/assets/discord-logo-DNXdum6J.png`,
	mrt = (e) => {
		let t = (0, k.useContext)(Jj),
			{ t: n } = Rw(),
			[r, i] = _6(`Direct Connect URL`, ``),
			a = r.includes(`://`),
			o = r.trim();
		return (0, K.jsx)(m4, {
			isOpen: e.isOpen,
			onClose: e.onClose,
			icon: (0, K.jsx)(q4, {}),
			accent: `#5aa8ff`,
			title: n(`quicklaunch.directConnect.title`),
			subtitle: n(`quicklaunch.directConnect.subtitle`),
			children: (0, K.jsx)(`form`, {
				onSubmit: (n) => {
					n.preventDefault(), o && (e.onClose(), t.connect(o, a));
				},
				style: { width: `100%` },
				children: (0, K.jsxs)(O, {
					gap: 4,
					w: `full`,
					children: [
						(0, K.jsx)(j3, {
							type: `text`,
							value: r,
							onChange: (e) => i(e.target.value),
							width: `100%`,
							placeholder: n(`quicklaunch.directConnect.placeholder`),
							autoFocus: !0,
						}),
						(0, K.jsx)(Wr, {
							type: `submit`,
							colorScheme: `blue`,
							w: `full`,
							disabled: !o,
							rightIcon: (0, K.jsx)(v4, {}),
							children: n(`quicklaunch.directConnect.connect`),
						}),
					],
				}),
			}),
		});
	},
	hrt = {
		scrollbarWidth: `none`,
		msOverflowStyle: `none`,
		"&::-webkit-scrollbar": { display: `none` },
	},
	grt = `2em`;
function _rt(e, t, n = grt) {
	return !e && !t
		? `none`
		: `linear-gradient(to bottom, ${e ? `transparent 0, black ${n}` : `black 0`}, ${t ? `black calc(100% - ${n}), transparent 100%` : `black 100%`})`;
}
function vrt(e = grt) {
	let t = (0, k.useRef)(null),
		n = (0, k.useRef)(0),
		[r, i] = (0, k.useState)({ top: !1, bottom: !1 }),
		a = (0, k.useCallback)(() => {
			n.current ||= requestAnimationFrame(() => {
				n.current = 0;
				let e = t.current;
				if (!e) return;
				let r = e.scrollTop,
					a = e.scrollHeight - (e.scrollTop + e.clientHeight);
				i((e) => {
					let t = e.top ? r > 1 : r > 4,
						n = e.bottom ? a > 1 : a > 4;
					return e.top === t && e.bottom === n ? e : { top: t, bottom: n };
				});
			});
		}, []);
	(0, k.useEffect)(a),
		(0, k.useEffect)(() => {
			let e = t.current;
			if (!e || typeof ResizeObserver > `u`) return;
			let r = new ResizeObserver(a);
			r.observe(e);
			for (let t of Array.from(e.children)) r.observe(t);
			return () => {
				r.disconnect(), n.current && cancelAnimationFrame(n.current);
			};
		}, [a]);
	let o = _rt(r.top, r.bottom, e);
	return {
		ref: t,
		onScroll: a,
		css: {
			...hrt,
			maskImage: o,
			WebkitMaskImage: o,
			maskRepeat: `no-repeat`,
			WebkitMaskRepeat: `no-repeat`,
		},
	};
}
var c9 = `2em`,
	l9 = { base: `1.5em`, sm: `2em`, md: `2em` },
	u9 = `3em`,
	yrt = {
		base: `calc(${l9.base} + ${u9})`,
		sm: `calc(${l9.sm} + ${u9})`,
		md: `calc(${l9.md} + ${u9})`,
	},
	d9 = ({
		icon: e,
		label: t,
		onClick: n,
		disabled: r,
		disabledTooltip: i,
		tooltip: a,
		badge: o,
		dot: s,
	}) => {
		let c = uS({ base: !1, sm: !0 }, { ssr: !1 }) ?? !0;
		return (0, K.jsx)(Pr, {
			label: r ? i : (a ?? (c ? void 0 : t)),
			placement: `right`,
			shouldWrapChildren: !0,
			children: (0, K.jsxs)(C, {
				w: yrt,
				h: yrt,
				maxW: `full`,
				flexShrink: 0,
				alignSelf: `flex-start`,
				pos: `relative`,
				children: [
					(0, K.jsxs)(Wr, {
						onClick: n,
						disabled: r,
						pos: `absolute`,
						inset: 0,
						w: `auto`,
						h: `auto`,
						minH: 0,
						p: `0.2em`,
						gap: `0.2em`,
						flexDirection: `column`,
						justifyContent: `center`,
						alignItems: `center`,
						borderRadius: 12,
						layerStyle: `acrylic`,
						transition: `background 0.15s ease, border-color 0.15s ease, transform 0.15s ease`,
						_hover: r
							? {}
							: {
									bg: `#545454`,
									background: `rgba(84, 84, 84, 0.6)`,
									borderColor: y5,
									transform: `translateY(-2px)`,
								},
						css: { "& svg, & img": { width: l9, height: l9 } },
						children: [
							e,
							(0, K.jsx)(w, {
								fontSize: `0.75em`,
								lineHeight: 1,
								letterSpacing: `-0.04em`,
								textAlign: `center`,
								whiteSpace: `nowrap`,
								w: `full`,
								display: [`none`, `block`],
								children: t,
							}),
						],
					}),
					o != null &&
						o > 0 &&
						(0, K.jsx)(C, {
							pos: `absolute`,
							top: `-0.35em`,
							right: `-0.35em`,
							pointerEvents: `none`,
							children: (0, K.jsx)(Zet, { count: o }),
						}),
					s &&
						(0, K.jsx)(C, {
							pos: `absolute`,
							top: `0.35em`,
							right: `0.55em`,
							w: `0.5em`,
							h: `0.5em`,
							borderRadius: `full`,
							bg: `red.500`,
							pointerEvents: `none`,
						}),
				],
			}),
		});
	},
	brt = L2(function ({
		topPad: e,
		onOpenShop: t,
		shopAvailable: n,
		onOpenFriends: r,
		onOpenSettings: i,
	}) {
		let { t: a } = Rw(),
			{ profile: o } = (0, k.useContext)(yQ),
			s = (0, k.useContext)(Jj),
			{
				modals: c,
				primary: l,
				openNews: u,
				openDiscord: d,
				newsUnread: f,
			} = utt({
				onOpenShop: t,
				shopAvailable: n,
				onOpenFriends: r,
				onOpenSettings: i,
			}),
			p = Ar(),
			m = vrt(),
			h = Xt(o?.rank) >= 100,
			[g, _] = (0, k.useState)(!1);
		(0, k.useEffect)(() => {
			if (!h) return;
			let e = (e) => e.code === `AltLeft` && _(!0),
				t = (e) => e.code === `AltLeft` && _(!1),
				n = () => _(!1);
			return (
				window.addEventListener(`keydown`, e),
				window.addEventListener(`keyup`, t),
				window.addEventListener(`blur`, n),
				() => {
					window.removeEventListener(`keydown`, e),
						window.removeEventListener(`keyup`, t),
						window.removeEventListener(`blur`, n);
				}
			);
		}, [h]);
		let v = (0, K.jsxs)(K.Fragment, {
				children: [
					l.map(
						(e) =>
							e.show &&
							(0, K.jsx)(
								d9,
								{
									icon: (0, K.jsx)(e.Icon, { color: e.color, size: c9 }),
									label: e.label,
									onClick: e.onClick,
									disabled: e.requiresAccount && !o,
									disabledTooltip: e.disabledTooltip,
									badge: e.badge,
								},
								e.key,
							),
					),
					h &&
						(0, K.jsx)(d9, {
							icon: (0, K.jsx)(q4, {
								color: g ? `#7ec8ff` : `#9b8cff`,
								size: c9,
							}),
							label: a(`title.nav.connect`),
							tooltip: a(`title.nav.connectTooltip`),
							onClick: (e) => (e.altKey ? p.onOpen() : s.connect(`localhost`)),
						}),
				],
			}),
			y = (0, K.jsxs)(K.Fragment, {
				children: [
					(0, K.jsx)(d9, {
						icon: (0, K.jsx)(nw, { src: prt, alt: `Discord` }),
						label: `Discord`,
						onClick: d,
					}),
					(0, K.jsx)(d9, {
						icon: (0, K.jsx)(G4, { color: `#ffb454`, size: c9 }),
						label: a(`title.nav.news`),
						dot: f,
						onClick: u,
					}),
				],
			});
		return (0, K.jsxs)(K.Fragment, {
			children: [
				c,
				p.open && (0, K.jsx)(mrt, { isOpen: p.open, onClose: p.onClose }),
				Q.isMobile
					? (0, K.jsxs)(O, {
							...m,
							h: `full`,
							w: `full`,
							align: `stretch`,
							justify: `flex-start`,
							gap: `0.5em`,
							pt: e,
							pb: `0.7em`,
							px: `0.4em`,
							overflowY: `auto`,
							children: [v, y],
						})
					: (0, K.jsxs)(O, {
							...m,
							h: `full`,
							w: `full`,
							align: `stretch`,
							justify: `flex-start`,
							gap: `0.5em`,
							pt: e,
							pb: `0.7em`,
							pl: `0.7em`,
							pr: `0.4em`,
							overflowY: `auto`,
							children: [
								v,
								(0, K.jsx)(O, {
									align: `stretch`,
									gap: `0.5em`,
									flexShrink: 0,
									mt: `auto`,
									children: y,
								}),
							],
						}),
			],
		});
	}),
	xrt = 40;
function f9(e, t) {
	let n = Math.sin(e * 12.9898 + t * 78.233) * 43758.5453;
	return n - Math.floor(n);
}
var Srt = `
@keyframes mb-snow-fall {
  from { transform: translate3d(0, -10vh, 0); }
  to { transform: translate3d(var(--mb-drift), 105vh, 0); }
}
@media (prefers-reduced-motion: reduce) {
  .mb-snowflake { animation: none !important; display: none; }
}
`,
	Crt = () => {
		let e = (0, k.useMemo)(
			() =>
				Array.from({ length: xrt }, (e, t) => ({
					left: f9(t, 1) * 100,
					size: 4 + f9(t, 2) * 6,
					duration: 9 + f9(t, 3) * 9,
					delay: -f9(t, 4) * 18,
					drift: (f9(t, 5) - 0.5) * 12,
					opacity: 0.45 + f9(t, 6) * 0.45,
				})),
			[],
		);
		return (0, K.jsxs)(`div`, {
			"aria-hidden": !0,
			style: {
				position: `fixed`,
				inset: 0,
				pointerEvents: `none`,
				overflow: `hidden`,
				zIndex: 1,
			},
			"data-testid": `title-snowfall`,
			children: [
				(0, K.jsx)(`style`, { children: Srt }),
				e.map((e, t) =>
					(0, K.jsx)(
						`span`,
						{
							className: `mb-snowflake`,
							style: {
								position: `absolute`,
								top: 0,
								left: `${e.left}%`,
								width: e.size,
								height: e.size,
								borderRadius: `50%`,
								background: `white`,
								opacity: e.opacity,
								willChange: `transform`,
								animation: `mb-snow-fall ${e.duration}s linear ${e.delay}s infinite`,
								"--mb-drift": `${e.drift}vw`,
							},
						},
						t,
					),
				),
			],
		});
	},
	p9 = (e) => `html[data-title-look="vivid"] ${e}`,
	wrt = `
/* ── vivid: a brighter, punchier scene behind SOLID dark panels, so the colour
   comes from the scene and the tiles while text stays white-on-near-black. ─────────────────── */
${p9(`.titleBg`)} {
  filter: brightness(1.3) saturate(1.65) contrast(1.12);
}
/* No full-screen wash: only a vignette at the edges, so the middle of the scene stays bright. */
${p9(`.titleScrim`)} {
  background: radial-gradient(ellipse 75% 70% at 50% 40%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%) !important;
}
${p9(`.titleDash`)} {
  --acrylic-bg: rgba(10, 12, 26, 0.9);
  --acrylic-raised-bg: rgba(255, 255, 255, 0.16);
  --chakra-borders-thick: 2px solid rgba(255, 255, 255, 0.85);
  --featured-ring-w: 2px;
}
${p9(`.titleTile`)} {
  transition: transform 0.18s ease, border-color 0.15s ease;
}
${p9(`.titleTile .modeCardScrim`)}, ${p9(`.titleTile .planetTileScrim`)} {
  background: linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.35) 32%, rgba(0,0,0,0) 55%);
}

/* ── vivid: buttons (the left rail, Log In / Create Account, the action cards, the page arrows)
   take a 1px frame so they read lighter than the tiles; tiles keep the 2px frame above. ──── */
${p9(`.titleDash button:not(.titleTile)`)}, ${p9(`.titleDash [role="button"]:not(.titleTile)`)} {
  border-width: 1px;
}

/* ── vivid: crisp white tile frames; hover lifts the tile a little (no zoom: the rails clip
   anything that grows past the tile's box) and turns the frame gold. ─────────────────────── */
html[data-title-look="vivid"] .titleTile {
  border-color: #ffffff;
}
html[data-title-look="vivid"] .titleTile:hover {
  transform: translateY(-3px);
  border-color: #ffd23f;
  box-shadow: none;
}

@media (prefers-reduced-motion: reduce) {
  html[data-title-look] .titleTile:hover { transform: none; }
}
`,
	Trt = ({ look: e, active: t }) => (
		(0, k.useEffect)(() => {
			if (!t) return;
			let n = document.documentElement;
			return (
				(n.dataset.titleLook = e),
				() => {
					delete n.dataset.titleLook;
				}
			);
		}, [e, t]),
		(0, K.jsx)(`style`, { children: wrt })
	),
	Ert = [`classic`, `vivid`],
	Drt = `vivid`,
	Ort = `titleLook`;
function krt(e) {
	return typeof e == `string` && Ert.includes(e);
}
function Art(e = typeof location < `u` ? location.search : ``) {
	try {
		let t = new URLSearchParams(e).get(`titleLook`);
		if (krt(t)) return localStorage.setItem(Ort, t), t;
		let n = localStorage.getItem(Ort);
		if (krt(n)) return n;
	} catch {}
	return Drt;
}
function jrt(e) {
	return (e.type === `skin` ? ga[e.id]?.name : ma[e.id]?.name) ?? e.id;
}
function m9(e) {
	return vte(yi(e), jrt).join(`, `);
}
var h9 = ({ id: e, size: t = `2.6em`, border: n = !0 }) =>
		(0, K.jsx)(C, {
			flexShrink: 0,
			w: t,
			h: `calc(${t} * 17 / 11)`,
			css: {
				backgroundImage: `url(textures/entity/capes/${e}.png)`,
				backgroundSize: `${(64 / 11) * 100}% ${(32 / 17) * 100}%`,
				backgroundPosition: `0 0`,
				imageRendering: `pixelated`,
				border: n ? `2px solid rgba(255,255,255,0.25)` : void 0,
			},
		}),
	g9 = `#9fd8ff`,
	_9 = `#ffd36b`,
	v9 = `#7ed957`,
	y9 = `2.6em`,
	Mrt = `/textures/lootchest/0001.webp`,
	Nrt = 1440 * 60 * 1e3;
function Prt(e) {
	if (e <= 0) return `Ended`;
	let t = Math.floor(e / Nrt),
		n = Math.floor((e % Nrt) / (3600 * 1e3));
	return t > 0
		? `${t}d ${n}h left`
		: `${n}h ${Math.max(1, Math.floor((e % (3600 * 1e3)) / 6e4))}m left`;
}
var b9 = ({ children: e }) =>
		(0, K.jsx)(w, {
			position: `absolute`,
			bottom: `-0.1em`,
			right: `0.1em`,
			fontSize: `0.62em`,
			lineHeight: 1,
			color: `white`,
			css: {
				textShadow: `1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000`,
			},
			children: e,
		}),
	Frt = ({ door: e }) => {
		let t = yi(e);
		return t.rankTrial
			? (0, K.jsx)(C, {
					color: _9,
					lineHeight: 0,
					children: (0, K.jsx)(O4, { size: 20 }),
				})
			: t.cosmetic?.type === `cape`
				? (0, K.jsx)(h9, { id: t.cosmetic.id, size: `1.05em`, border: !1 })
				: t.cosmetic?.type === `skin`
					? (0, K.jsx)(i8, { skin: t.cosmetic.id, size: `1.7em` })
					: t.lootchests > 0
						? (0, K.jsxs)(K.Fragment, {
								children: [
									(0, K.jsx)(nw, {
										src: Mrt,
										alt: ``,
										boxSize: `1.8em`,
										objectFit: `contain`,
										css: { imageRendering: `pixelated` },
									}),
									(0, K.jsxs)(b9, { children: [`×`, t.lootchests] }),
								],
							})
						: t.xpBoosterHours > 0
							? (0, K.jsxs)(K.Fragment, {
									children: [
										(0, K.jsx)(nw, {
											src: o8,
											alt: ``,
											boxSize: `1.6em`,
											objectFit: `contain`,
										}),
										(0, K.jsxs)(b9, { children: [t.xpBoosterHours, `h`] }),
									],
								})
							: t.streakFreezes > 0
								? (0, K.jsx)(nw, {
										src: i3e,
										alt: ``,
										boxSize: `1.6em`,
										objectFit: `contain`,
									})
								: (0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(C, {
												color: g9,
												lineHeight: 0,
												children: (0, K.jsx)(e3, { size: 18 }),
											}),
											(0, K.jsx)(b9, { children: t.snowflakes }),
										],
									});
	},
	Irt = (e, t) =>
		e === `today`
			? _9
			: e === `claimed`
				? v9
				: t
					? `rgba(255, 211, 107, 0.55)`
					: `rgba(159, 216, 255, 0.35)`,
	Lrt = ({
		label: e,
		state: t,
		title: n,
		milestone: r = !1,
		door: i,
		children: a,
	}) =>
		(0, K.jsxs)(O, {
			gap: `0.2em`,
			flexShrink: 0,
			"data-door": i,
			title: n,
			children: [
				(0, K.jsxs)(C, {
					position: `relative`,
					w: y9,
					h: y9,
					display: `flex`,
					alignItems: `center`,
					justifyContent: `center`,
					bg:
						t === `claimed`
							? `rgba(126, 217, 87, 0.16)`
							: r
								? `linear-gradient(180deg, rgba(255, 211, 107, 0.22), rgba(30, 40, 80, 0.9))`
								: `linear-gradient(180deg, rgba(120, 180, 240, 0.22), rgba(20, 30, 70, 0.9))`,
					borderWidth: `2px`,
					borderStyle: `solid`,
					borderColor: Irt(t, r),
					opacity: t === `missed` ? 0.4 : 1,
					css: {
						filter: t === `missed` ? `grayscale(1)` : void 0,
						...(t === `today`
							? {
									boxShadow: `0 0 0.7em ${_9}`,
									animation: `pulse 2s ease-in-out infinite`,
								}
							: {}),
					},
					children: [
						a,
						t === `claimed` &&
							(0, K.jsx)(C, {
								position: `absolute`,
								top: `-0.45em`,
								right: `-0.45em`,
								bg: v9,
								color: `#0d2a07`,
								p: `0.15em`,
								lineHeight: 0,
								children: (0, K.jsx)(S4, { size: 9 }),
							}),
					],
				}),
				(0, K.jsx)(w, {
					fontSize: D.tiny,
					lineHeight: 1,
					color:
						t === `today` || r ? _9 : t === `claimed` ? v9 : `whiteAlpha.700`,
					whiteSpace: `nowrap`,
					children: e,
				}),
			],
		}),
	Rrt = ({ lit: e }) =>
		(0, K.jsx)(C, {
			flexShrink: 0,
			w: `0.7em`,
			h: `4px`,
			mt: `calc(${y9} / 2 - 2px)`,
			bg: e ? g9 : `rgba(159, 216, 255, 0.2)`,
			css: e ? { boxShadow: `0 0 0.35em ${g9}` } : void 0,
		});
function zrt(e) {
	(0, k.useEffect)(() => {
		let t = e.current;
		if (!t) return;
		let n = (e) => {
			if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
			let n = t.scrollWidth - t.clientWidth;
			if (n <= 0) return;
			let r = Math.max(0, Math.min(n, t.scrollLeft + e.deltaY));
			r !== t.scrollLeft && (e.preventDefault(), (t.scrollLeft = r));
		};
		return (
			t.addEventListener(`wheel`, n, { passive: !1 }),
			() => t.removeEventListener(`wheel`, n)
		);
	}, [e]);
}
var Brt = () => {
	let e = l8(),
		{ view: t, claimed: n } = h8(e),
		r = (0, k.useRef)(null);
	zrt(r);
	let i = t?.door ?? hi(),
		a = t?.claimedMask ?? 0,
		o = new Set(t?.owned ?? []),
		s = m8(t) || (!t?.canClaim && i != null);
	if (
		((0, k.useEffect)(() => {
			let e = r.current;
			if (!e || i == null) return;
			let t = e.querySelector(`[data-door="${i}"]`);
			if (!t) return;
			let n =
				t.getBoundingClientRect().left -
				e.getBoundingClientRect().left +
				e.scrollLeft;
			e.scrollLeft = Math.max(0, n - e.clientWidth / 3);
		}, [i, e]),
		!e)
	)
		return null;
	let c = (e) =>
			Si(a, e)
				? `claimed`
				: i == null
					? Date.now() >= mi
						? `missed`
						: `future`
					: e === i
						? `today`
						: e < i
							? `missed`
							: `future`,
		l = [];
	for (let e = 1; e <= 25; e++) {
		let t = c(e);
		e > 1 && l.push((0, K.jsx)(Rrt, { lit: i != null && e <= i }, `l${e}`)),
			l.push(
				(0, K.jsx)(
					Lrt,
					{
						door: e,
						label: t === `today` ? `Today` : `Dec ${e}`,
						state: t,
						title: `Door ${e}: ${m9(e)}`,
						children: (0, K.jsx)(Frt, { door: e }),
					},
					e,
				),
			);
		let r = xi.find((t) => t.doors === e);
		if (r) {
			let t = o.has(r.cape);
			l.push((0, K.jsx)(Rrt, { lit: t }, `m${e}l`)),
				l.push(
					(0, K.jsx)(
						Lrt,
						{
							milestone: !0,
							label: `${r.doors} doors`,
							state: t ? `claimed` : `future`,
							title: `${ma[r.cape]?.name ?? r.cape} cape: open ${r.doors} doors (${Math.min(n, r.doors)} / ${r.doors})`,
							children: (0, K.jsx)(h9, {
								id: r.cape,
								size: `1.05em`,
								border: !1,
							}),
						},
						`m${e}`,
					),
				);
		}
	}
	return (0, K.jsx)(C, {
		mb: `1em`,
		p: `0.45em`,
		role: `button`,
		cursor: `pointer`,
		onClick: () => n8.open(),
		"data-testid": `frostfall-banner`,
		background: `linear-gradient(90deg, rgba(40, 90, 160, 0.85), rgba(25, 40, 90, 0.85))`,
		borderWidth: `2px`,
		borderStyle: `solid`,
		borderColor: s ? g9 : `whiteAlpha.300`,
		css: s ? { boxShadow: `0 0 0.8em rgba(159,216,255,0.5)` } : void 0,
		children: (0, K.jsxs)(on, {
			direction: { base: `column`, md: `row` },
			gap: `0.45em`,
			align: { base: `stretch`, md: `center` },
			children: [
				(0, K.jsxs)(q, {
					gap: `0.45em`,
					flexShrink: 0,
					align: `stretch`,
					children: [
						(0, K.jsxs)(O, {
							align: `stretch`,
							justify: `center`,
							gap: `0.1em`,
							px: `0.8em`,
							py: `0.35em`,
							flex: { base: 1, md: `none` },
							bg: `rgba(12, 20, 48, 0.85)`,
							borderWidth: `2px`,
							borderStyle: `solid`,
							borderColor: `rgba(159, 216, 255, 0.45)`,
							children: [
								(0, K.jsxs)(q, {
									gap: `0.4em`,
									color: `#cfeeff`,
									children: [
										(0, K.jsx)(e3, { size: 16 }),
										(0, K.jsx)(w, {
											fontSize: D.small,
											lineHeight: 1.1,
											color: `white`,
											children: `Frostfall`,
										}),
									],
								}),
								(0, K.jsx)(w, {
									fontSize: D.caption,
									lineHeight: 1.1,
									color: `whiteAlpha.800`,
									whiteSpace: `nowrap`,
									children: Prt(mi - Date.now()),
								}),
							],
						}),
						(0, K.jsxs)(O, {
							justify: `center`,
							gap: `0.1em`,
							px: `0.7em`,
							py: `0.35em`,
							bg: `rgba(12, 20, 48, 0.85)`,
							borderWidth: `2px`,
							borderStyle: `solid`,
							borderColor: s ? _9 : `rgba(255, 211, 107, 0.45)`,
							children: [
								(0, K.jsxs)(q, {
									gap: `0.35em`,
									color: g9,
									children: [
										(0, K.jsx)(e3, { size: 13 }),
										(0, K.jsx)(w, {
											fontSize: D.small,
											lineHeight: 1.1,
											color: `white`,
											children: (t?.snowflakes ?? 0).toLocaleString(),
										}),
									],
								}),
								(0, K.jsx)(w, {
									fontSize: D.tiny,
									lineHeight: 1.1,
									color: s ? _9 : `whiteAlpha.700`,
									whiteSpace: `nowrap`,
									children: s && i != null ? `Door ready!` : `${n}/25 doors`,
								}),
							],
						}),
					],
				}),
				(0, K.jsx)(C, {
					ref: r,
					flex: 1,
					minW: 0,
					overflowX: `auto`,
					overflowY: `hidden`,
					pt: `0.55em`,
					pb: `0.2em`,
					px: `0.5em`,
					css: {
						scrollbarWidth: `none`,
						"&::-webkit-scrollbar": { display: `none` },
						maskImage: `linear-gradient(90deg, transparent 0, #000 0.6em, #000 calc(100% - 1.6em), transparent 100%)`,
					},
					children: (0, K.jsx)(q, {
						gap: 0,
						align: `flex-start`,
						w: `max-content`,
						children: l,
					}),
				}),
			],
		}),
	});
};
function Vrt() {
	try {
		return new URLSearchParams(window.location.search).get(`event`);
	} catch {
		return null;
	}
}
function Hrt(e = Date.now()) {
	let t = Vrt();
	return t ? $2e(t) : Q2e(e);
}
function Urt(e, t = Date.now()) {
	return t >= e.end && Z2e(t)?.id !== e.id && !Vrt();
}
var x9 = null,
	S9 = null,
	C9 = new Set();
function Wrt(e = !1) {
	return (
		(!e && S9) ||
			(S9 = We.userRequest(`/timed_event`, {})
				.then((e) => ((x9 = e), C9.forEach((t) => t(e)), e))
				.catch(() => x9)
				.finally(() => {
					S9 = null;
				})),
		S9
	);
}
function Grt(e) {
	let [t, n] = (0, k.useState)(x9);
	return (
		(0, k.useEffect)(() => {
			if (e)
				return (
					C9.add(n),
					Wrt(),
					() => {
						C9.delete(n);
					}
				);
		}, [e]),
		{ view: t, refresh: (0, k.useCallback)(() => Wrt(!0), []) }
	);
}
function Krt(e, t) {
	return !t || t.eventId !== e.id
		? []
		: e.steps
				.filter(
					(e) => t.points >= e.points && !t.claimed.includes(e.cosmetic.id),
				)
				.map((e) => e.cosmetic.id);
}
var qrt = (e) => We.userRequest(`/timed_event/claim`, { id: e }),
	Jrt = 1440 * 60 * 1e3;
function Yrt(e) {
	if (e <= 0) return `Ended`;
	let t = Math.floor(e / Jrt),
		n = Math.floor((e % Jrt) / (3600 * 1e3));
	return t > 0
		? `${t}d ${n}h left`
		: `${n}h ${Math.max(1, Math.floor((e % (3600 * 1e3)) / 6e4))}m left`;
}
var w9 = !1,
	T9 = new Set(),
	Xrt = {
		open() {
			(w9 = !0), T9.forEach((e) => e());
		},
		close() {
			w9 && ((w9 = !1), T9.forEach((e) => e()));
		},
	};
function Zrt() {
	let [e, t] = (0, k.useState)(w9);
	return (
		(0, k.useEffect)(() => {
			let e = () => t(w9);
			return (
				T9.add(e),
				() => {
					T9.delete(e);
				}
			);
		}, []),
		e
	);
}
var E9 = `#7ed957`,
	Qrt = `2.6em`,
	$rt = () => {
		let e = (0, k.useMemo)(() => Hrt(), []),
			{ view: t } = Grt(e != null);
		if (!e) return null;
		let { accent: n, glow: r, bg: i } = e.colors,
			a = t?.eventId === e.id ? t.points : 0,
			o = new Set(t?.eventId === e.id ? t.claimed : []),
			s = Krt(e, t).length > 0,
			c = Urt(e),
			l = s
				? `Reward ready!`
				: c
					? `Claim your capes!`
					: Yrt(e.end - Date.now());
		return (0, K.jsx)(C, {
			mb: `1em`,
			p: `0.45em`,
			role: `button`,
			cursor: `pointer`,
			onClick: () => Xrt.open(),
			"data-testid": `timed-event-banner`,
			background: `linear-gradient(90deg, ${i}f0, ${r}55)`,
			borderWidth: `2px`,
			borderStyle: `solid`,
			borderColor: s ? n : `whiteAlpha.300`,
			css: s ? { boxShadow: `0 0 0.8em ${n}88` } : void 0,
			children: (0, K.jsxs)(on, {
				direction: { base: `column`, md: `row` },
				gap: `0.45em`,
				align: { base: `stretch`, md: `center` },
				children: [
					(0, K.jsxs)(O, {
						align: `stretch`,
						justify: `center`,
						gap: `0.1em`,
						px: `0.8em`,
						py: `0.35em`,
						flexShrink: 0,
						bg: `rgba(10, 8, 30, 0.85)`,
						borderWidth: `2px`,
						borderStyle: `solid`,
						borderColor: s ? n : `${n}73`,
						children: [
							(0, K.jsxs)(q, {
								gap: `0.4em`,
								color: n,
								children: [
									(0, K.jsx)(t3, { size: 16 }),
									(0, K.jsx)(w, {
										fontSize: D.small,
										lineHeight: 1.1,
										color: `white`,
										children: e.name,
									}),
								],
							}),
							(0, K.jsxs)(w, {
								fontSize: D.caption,
								lineHeight: 1.1,
								color: s ? n : `whiteAlpha.800`,
								whiteSpace: `nowrap`,
								children: [l, ` · `, a, ` pts`],
							}),
						],
					}),
					(0, K.jsx)(q, {
						flex: 1,
						minW: 0,
						gap: `0.5em`,
						px: `0.5em`,
						pt: `0.3em`,
						justify: { base: `space-between`, md: `flex-start` },
						overflow: `hidden`,
						children: e.steps.map((e) => {
							let t = o.has(e.cosmetic.id),
								r = !t && a >= e.points;
							return (0, K.jsxs)(
								O,
								{
									gap: `0.2em`,
									flexShrink: 0,
									children: [
										(0, K.jsxs)(C, {
											position: `relative`,
											w: Qrt,
											h: Qrt,
											display: `flex`,
											alignItems: `center`,
											justifyContent: `center`,
											bg: t
												? `rgba(126, 217, 87, 0.16)`
												: `rgba(10, 8, 30, 0.8)`,
											borderWidth: `2px`,
											borderStyle: `solid`,
											borderColor: r ? n : t ? E9 : `${n}59`,
											css: r ? { boxShadow: `0 0 0.7em ${n}` } : void 0,
											children: [
												(0, K.jsx)(h9, {
													id: e.cosmetic.id,
													size: `1.05em`,
													border: !1,
												}),
												t &&
													(0, K.jsx)(C, {
														position: `absolute`,
														top: `-0.45em`,
														right: `-0.45em`,
														bg: E9,
														color: `#0d2a07`,
														p: `0.15em`,
														lineHeight: 0,
														children: (0, K.jsx)(S4, { size: 9 }),
													}),
											],
										}),
										(0, K.jsx)(w, {
											fontSize: D.tiny,
											lineHeight: 1,
											color: r ? n : t ? E9 : `whiteAlpha.700`,
											whiteSpace: `nowrap`,
											children: r ? `Ready` : `${e.points}`,
										}),
									],
								},
								e.cosmetic.id,
							);
						}),
					}),
				],
			}),
		});
	},
	D9 = `rgba(255, 255, 255, 0.14)`,
	O9 = `#7ed957`,
	eit = ({ isOpen: e, onClose: t }) => {
		let n = (0, k.useMemo)(() => Hrt(), []),
			{ view: r, refresh: i } = Grt(e && n != null),
			{ updateProfile: a, updateInventory: o } = (0, k.useContext)(yQ),
			[s, c] = (0, k.useState)(!1);
		if (!n) return null;
		let { accent: l } = n.colors,
			u = r?.eventId === n.id ? r : null,
			d = u?.points ?? 0,
			f = u?.today ?? 0,
			p = new Set(u?.claimed ?? []),
			m = Urt(n),
			h = n.steps[n.steps.length - 1].points,
			g = async (e) => {
				if (!s) {
					c(!0);
					try {
						let t = await qrt(e);
						nn.banner({
							title: t.success ? n.name : `Not yet`,
							description: t.message,
							accent: l,
							silent: !t.success,
						}),
							t.success && (o(), await Promise.allSettled([i(), a()]));
					} catch (e) {
						nn.banner({
							title: `Not yet`,
							description:
								typeof e == `string`
									? e
									: `Sign in or play a few minutes first.`,
							silent: !0,
						});
					} finally {
						c(!1);
					}
				}
			};
		return (0, K.jsx)(M6, {
			isOpen: e,
			onClose: t,
			size: `lg`,
			title: n.name,
			headerProps: { pb: 1 },
			bodyProps: { mb: 4 },
			children: (0, K.jsxs)(O, {
				align: `stretch`,
				gap: 2.5,
				w: `full`,
				"data-testid": `timed-event-modal`,
				children: [
					(0, K.jsxs)(w, {
						fontSize: D.caption,
						color: `whiteAlpha.800`,
						children: [
							n.tagline,
							` `,
							m
								? `The event is over, but you can still claim capes you earned.`
								: Yrt(n.end - Date.now()) + `.`,
						],
					}),
					(0, K.jsxs)(O, {
						align: `stretch`,
						gap: 1.5,
						px: 2.5,
						py: 2,
						bg: F8,
						border: `2px solid`,
						borderColor: D9,
						borderLeft: `3px solid ${l}`,
						children: [
							(0, K.jsxs)(q, {
								justify: `space-between`,
								children: [
									(0, K.jsxs)(q, {
										gap: 2,
										color: l,
										children: [
											(0, K.jsx)(t3, { size: 16 }),
											(0, K.jsxs)(w, {
												fontSize: D.small,
												children: [d, ` points`],
											}),
										],
									}),
									(0, K.jsxs)(w, {
										fontSize: D.caption,
										color: `whiteAlpha.700`,
										children: [`Today: `, f, ` / `, u?.dailyCap ?? 60],
									}),
								],
							}),
							(0, K.jsx)(C, {
								h: `0.5em`,
								bg: `rgba(0,0,0,0.45)`,
								border: `1px solid`,
								borderColor: D9,
								children: (0, K.jsx)(C, {
									h: `full`,
									w: `${Math.min(100, (d / h) * 100)}%`,
									bg: l,
								}),
							}),
							(0, K.jsxs)(w, {
								fontSize: D.tiny,
								color: `whiteAlpha.700`,
								children: [
									`Earn 1 point for every minute you play any mode`,
									n.featuredModeName ? `, 2x in ${n.featuredModeName}` : ``,
									`. Up to `,
									u?.dailyCap ?? 60,
									` points a day, so come back on different days. Points update when you leave a game.`,
								],
							}),
						],
					}),
					(0, K.jsx)(O, {
						align: `stretch`,
						gap: `0.45em`,
						children: n.steps.map((e) => {
							let t = p.has(e.cosmetic.id),
								n = !t && d >= e.points && u != null;
							return (0, K.jsxs)(
								q,
								{
									gap: 2.5,
									p: 2,
									bg: F8,
									border: `2px solid`,
									borderColor: t ? O9 : n ? l : D9,
									children: [
										(0, K.jsx)(h9, { id: e.cosmetic.id, size: `1.9em` }),
										(0, K.jsxs)(O, {
											align: `stretch`,
											gap: 0.5,
											flex: 1,
											minW: 0,
											children: [
												(0, K.jsxs)(w, {
													fontSize: D.small,
													lineClamp: 1,
													children: [
														ma[e.cosmetic.id]?.name ?? e.cosmetic.id,
														` cape`,
													],
												}),
												(0, K.jsx)(w, {
													fontSize: D.tiny,
													color: t ? O9 : `whiteAlpha.600`,
													children: t
														? `Yours to keep. Equip it in your Profile.`
														: `${Math.min(d, e.points)} / ${e.points} points`,
												}),
											],
										}),
										t
											? (0, K.jsx)(C, {
													color: O9,
													pr: 2,
													children: (0, K.jsx)(S4, { size: 14 }),
												})
											: n
												? (0, K.jsx)(Wr, {
														w: `auto`,
														px: 3,
														py: 1,
														minH: `2.2em`,
														fontSize: D.caption,
														colorScheme: `green`,
														disabled: s,
														pressSound: Gr,
														onClick: () => g(e.cosmetic.id),
														children: `Claim`,
													})
												: (0, K.jsx)(C, {
														color: `whiteAlpha.500`,
														pr: 2,
														children: (0, K.jsx)(U4, { size: 14 }),
													}),
									],
								},
								e.cosmetic.id,
							);
						}),
					}),
					(0, K.jsx)(w, {
						fontSize: D.tiny,
						color: `whiteAlpha.600`,
						children: `Event capes can come back in a later event, so missing one is never forever.`,
					}),
				],
			}),
		});
	},
	tit = ({ step: e, taken: t, size: n = `1.5em`, color: r = `#ffd36b` }) =>
		(0, K.jsx)(q, {
			gap: `0.15em`,
			flexShrink: 0,
			children: (t ? e.options.filter((e) => e.id === t) : e.options).map(
				(e) =>
					e.type === `skin`
						? (0, K.jsx)(i8, { skin: e.id, size: n }, e.id)
						: e.type === `cape`
							? (0, K.jsx)(
									h9,
									{ id: e.id, size: `calc(${n} * 0.62)`, border: !1 },
									e.id,
								)
							: (0, K.jsx)(
									C,
									{
										color: r,
										lineHeight: 0,
										w: n,
										h: n,
										display: `flex`,
										alignItems: `center`,
										justifyContent: `center`,
										children: (0, K.jsx)(R4, { size: `70%` }),
									},
									e.id,
								),
			),
		}),
	k9 = !1,
	A9 = new Set(),
	nit = () => A9.forEach((e) => e()),
	j9 = {
		open() {
			(k9 = !0), nit();
		},
		close() {
			k9 && ((k9 = !1), nit());
		},
		subscribe(e) {
			return (
				A9.add(e),
				() => {
					A9.delete(e);
				}
			);
		},
		getSnapshot: () => k9,
	};
function rit() {
	let [e, t] = (0, k.useState)(k9);
	return (0, k.useEffect)(() => j9.subscribe(() => t(j9.getSnapshot())), []), e;
}
var M9 = `#ffd36b`,
	N9 = `#7ed957`,
	iit = `2.6em`,
	ait = () => {
		let e = Ma(5e3);
		if (e.kind === `hidden` || e.kind === `done`) return null;
		let t = e.kind === `teaser` ? [] : e.claimed,
			n = e.kind === `ready`,
			r =
				e.kind === `ready`
					? `${Pa(e.step)} ready!`
					: e.kind === `teaser`
						? e.playedMs >= 3e5
							? `Free skin unlocking...`
							: `Play ${b8(Math.max(6e4, Ca - e.playedMs))} for a free skin`
						: e.msLeft < 3600 * 1e3
							? `${Pa(e.step)} in ${b8(Math.max(6e4, e.msLeft))}`
							: `${Pa(e.step)} ${Fa(e.opensAt, Date.now())}`;
		return (0, K.jsx)(C, {
			mb: `1em`,
			p: `0.45em`,
			role: `button`,
			cursor: `pointer`,
			onClick: () => j9.open(),
			"data-testid": `wardrobe-banner`,
			background: `linear-gradient(90deg, rgba(120, 82, 20, 0.9), rgba(60, 38, 14, 0.9))`,
			borderWidth: `2px`,
			borderStyle: `solid`,
			borderColor: n ? M9 : `whiteAlpha.300`,
			css: n ? { boxShadow: `0 0 0.8em rgba(255, 211, 107, 0.5)` } : void 0,
			children: (0, K.jsxs)(on, {
				direction: { base: `column`, md: `row` },
				gap: `0.45em`,
				align: { base: `stretch`, md: `center` },
				children: [
					(0, K.jsxs)(O, {
						align: `stretch`,
						justify: `center`,
						gap: `0.1em`,
						px: `0.8em`,
						py: `0.35em`,
						flexShrink: 0,
						bg: `rgba(30, 20, 8, 0.85)`,
						borderWidth: `2px`,
						borderStyle: `solid`,
						borderColor: n ? M9 : `rgba(255, 211, 107, 0.45)`,
						children: [
							(0, K.jsxs)(q, {
								gap: `0.4em`,
								color: M9,
								children: [
									(0, K.jsx)(o3, { size: 16 }),
									(0, K.jsx)(w, {
										fontSize: D.small,
										lineHeight: 1.1,
										color: `white`,
										children: `Starter Wardrobe`,
									}),
								],
							}),
							(0, K.jsx)(w, {
								fontSize: D.caption,
								lineHeight: 1.1,
								color: n ? M9 : `whiteAlpha.800`,
								whiteSpace: `nowrap`,
								children: r,
							}),
						],
					}),
					(0, K.jsx)(q, {
						flex: 1,
						minW: 0,
						gap: `0.5em`,
						px: `0.5em`,
						pt: `0.3em`,
						justify: { base: `space-between`, md: `flex-start` },
						overflow: `hidden`,
						children: ua.map((e, r) => {
							let i = r < t.length,
								a = n && r === t.length;
							return (0, K.jsxs)(
								O,
								{
									gap: `0.2em`,
									flexShrink: 0,
									children: [
										(0, K.jsxs)(C, {
											position: `relative`,
											minW: iit,
											h: iit,
											px: `0.25em`,
											display: `flex`,
											alignItems: `center`,
											justifyContent: `center`,
											bg: i
												? `rgba(126, 217, 87, 0.16)`
												: `rgba(20, 14, 6, 0.8)`,
											borderWidth: `2px`,
											borderStyle: `solid`,
											borderColor: a
												? M9
												: i
													? N9
													: `rgba(255, 211, 107, 0.35)`,
											css: a ? { boxShadow: `0 0 0.7em ${M9}` } : void 0,
											children: [
												(0, K.jsx)(tit, {
													step: e,
													taken: t[r],
													size: e.options.length > 1 && !i ? `1.25em` : `1.7em`,
												}),
												i &&
													(0, K.jsx)(C, {
														position: `absolute`,
														top: `-0.45em`,
														right: `-0.45em`,
														bg: N9,
														color: `#0d2a07`,
														p: `0.15em`,
														lineHeight: 0,
														children: (0, K.jsx)(S4, { size: 9 }),
													}),
											],
										}),
										(0, K.jsx)(w, {
											fontSize: D.tiny,
											lineHeight: 1,
											color: a ? M9 : i ? N9 : `whiteAlpha.700`,
											whiteSpace: `nowrap`,
											children: a ? `Ready` : `Day ${e.day}`,
										}),
									],
								},
								r,
							);
						}),
					}),
				],
			}),
		});
	},
	P9 = `#9fd8ff`,
	F9 = `#ffd36b`,
	I9 = `rgba(255, 255, 255, 0.14)`,
	oit = ({ id: e, size: t = `2.6em` }) =>
		(0, K.jsx)(C, {
			flexShrink: 0,
			w: t,
			h: `calc(${t} * 1.6)`,
			display: `flex`,
			alignItems: `center`,
			justifyContent: `center`,
			border: `2px solid rgba(255,255,255,0.25)`,
			children: (0, K.jsx)(C, {
				w: t,
				h: t,
				css: {
					backgroundImage: `url(${B4e(`scarf`, e) ?? ``})`,
					backgroundSize: `contain`,
					imageRendering: `pixelated`,
				},
			}),
		}),
	sit = ({ door: e, state: t, busy: n, selected: r, onOpen: i, onPeek: a }) => {
		let o = t === `today`,
			s = yi(e),
			c = s.rankTrial
				? (0, K.jsx)(O4, { size: 9 })
				: s.cosmetic
					? (0, K.jsx)(o3, { size: 9 })
					: null;
		return (0, K.jsxs)(C, {
			role: `button`,
			onClick: o ? (n ? void 0 : i) : a,
			cursor: `pointer`,
			position: `relative`,
			aspectRatio: `1`,
			display: `flex`,
			flexDirection: `column`,
			alignItems: `center`,
			justifyContent: `center`,
			gap: `0.15em`,
			bg: t === `claimed` ? `rgba(126, 217, 87, 0.15)` : F8,
			border: `2px solid`,
			borderColor: o ? F9 : t === `claimed` ? `#7ed957` : r ? P9 : I9,
			opacity: t === `missed` ? 0.45 : 1,
			css: o
				? {
						boxShadow: `0 0 0.7em ${F9}`,
						animation: `pulse 2s ease-in-out infinite`,
					}
				: void 0,
			title: m9(e),
			children: [
				c &&
					(0, K.jsx)(C, {
						position: `absolute`,
						top: `0.2em`,
						right: `0.25em`,
						color: F9,
						lineHeight: 0,
						children: c,
					}),
				(0, K.jsx)(w, {
					fontSize: D.small,
					lineHeight: 1,
					color: o ? F9 : `whiteAlpha.900`,
					children: e,
				}),
				(0, K.jsx)(C, {
					color: t === `claimed` ? `#7ed957` : o ? F9 : `whiteAlpha.500`,
					fontSize: `0.8em`,
					children:
						t === `claimed`
							? (0, K.jsx)(S4, { size: 11 })
							: t === `future`
								? (0, K.jsx)(U4, { size: 10 })
								: t === `today`
									? (0, K.jsx)(R4, { size: 12 })
									: null,
				}),
			],
		});
	},
	cit = ({ isOpen: e, onClose: t }) => {
		let { updateProfile: n, updateInventory: r } = (0, k.useContext)(yQ),
			i = S8(),
			{ view: a, refresh: o, claimed: s } = h8(e),
			[c, l] = (0, k.useState)(`calendar`),
			[u, d] = (0, k.useState)(!1),
			[f, p] = (0, k.useState)(null),
			m = a?.door ?? hi(),
			h = a?.claimedMask ?? 0,
			g = new Set(a?.owned ?? []),
			_ = a?.snowflakes ?? 0,
			v = !!a?.canClaim && !i,
			y = (e) =>
				Si(h, e)
					? `claimed`
					: m == null
						? Date.now() >= mi
							? `missed`
							: `future`
						: e === m
							? `today`
							: e < m
								? `missed`
								: `future`,
			b = async (e) => {
				if (!u) {
					d(!0);
					try {
						let t = await e();
						nn.banner({
							title: t.success ? `Frostfall` : `Not this time`,
							description: t.message,
							accent: P9,
							silent: !t.success,
						}),
							t.success && (r(), await Promise.allSettled([o(), n()]));
					} catch (e) {
						nn.banner({
							title: `Not this time`,
							description: typeof e == `string` ? e : `Something went wrong.`,
							silent: !0,
						});
					} finally {
						d(!1);
					}
				}
			},
			ee = gte(),
			te = m != null && !Si(h, m);
		return (0, K.jsx)(M6, {
			isOpen: e,
			onClose: t,
			size: `lg`,
			title: `Frostfall`,
			headerProps: { pb: 1 },
			bodyProps: { mb: 4 },
			children: (0, K.jsxs)(O, {
				align: `stretch`,
				gap: 2.5,
				w: `full`,
				children: [
					(0, K.jsxs)(q, {
						justify: `space-between`,
						px: 2.5,
						py: 2,
						bg: F8,
						border: `2px solid`,
						borderColor: I9,
						borderLeft: `3px solid ${P9}`,
						children: [
							(0, K.jsxs)(q, {
								gap: 2,
								color: P9,
								children: [
									(0, K.jsx)(e3, { size: 16 }),
									(0, K.jsxs)(w, {
										fontSize: D.small,
										children: [_.toLocaleString(), ` snowflakes`],
									}),
								],
							}),
							(0, K.jsxs)(w, {
								fontSize: D.caption,
								color: `whiteAlpha.700`,
								children: [s, ` / `, 25, ` doors opened`],
							}),
						],
					}),
					(0, K.jsxs)(q, {
						gap: 2,
						children: [
							(0, K.jsx)(Wr, {
								flex: 1,
								variant: c === `calendar` ? void 0 : `ghost`,
								onClick: () => l(`calendar`),
								children: `Advent Calendar`,
							}),
							(0, K.jsx)(Wr, {
								flex: 1,
								variant: c === `shop` ? void 0 : `ghost`,
								onClick: () => l(`shop`),
								children: `Snowflake Shop`,
							}),
						],
					}),
					c === `calendar`
						? (0, K.jsxs)(K.Fragment, {
								children: [
									(0, K.jsxs)(w, {
										fontSize: D.caption,
										color: `whiteAlpha.700`,
										children: [
											`Open one door every day for winter skins, capes, lootboxes and snowflakes.`,
											` `,
											te
												? `Today's door is ready!`
												: ee == null
													? ``
													: `Next door opens in ${b8(ee)}.`,
										],
									}),
									(0, K.jsx)(yw, {
										columns: 5,
										gap: `0.45em`,
										children: Array.from({ length: 25 }, (e, t) => t + 1).map(
											(e) =>
												(0, K.jsx)(
													sit,
													{
														door: e,
														state: y(e),
														busy: u,
														selected: f === e,
														onOpen: () => v && b(() => g8(e)),
														onPeek: () => p(e),
													},
													e,
												),
										),
									}),
									(f ?? m) != null &&
										(0, K.jsxs)(w, {
											fontSize: D.caption,
											color: `whiteAlpha.800`,
											children: [
												(0, K.jsxs)(w, {
													as: `span`,
													color: F9,
													children: [
														f != null && f !== m ? `Door ${f}` : `Today's door`,
														`:`,
													],
												}),
												` `,
												m9(f ?? m),
											],
										}),
									te &&
										m != null &&
										(0, K.jsx)(Wr, {
											colorScheme: v ? `green` : void 0,
											disabled: u || !v,
											tooltip: v
												? void 0
												: `Create a free account to unlock this — your progress carries over.`,
											pressSound: `random.cashout`,
											onClick: () => b(() => g8(m)),
											children: v ? `Open door ${m}` : `Sign up to open doors`,
										}),
									(0, K.jsx)(w, {
										fontSize: D.caption,
										color: `whiteAlpha.600`,
										textTransform: `uppercase`,
										letterSpacing: `0.04em`,
										mt: 1,
										children: `Milestone capes`,
									}),
									(0, K.jsx)(yw, {
										columns: 3,
										gap: `0.5em`,
										children: xi.map((e) => {
											let t = g.has(e.cape);
											return (0, K.jsxs)(
												q,
												{
													gap: 2,
													p: 2,
													bg: F8,
													border: `2px solid`,
													borderColor: t ? `#7ed957` : I9,
													children: [
														(0, K.jsx)(h9, { id: e.cape, size: `1.8em` }),
														(0, K.jsxs)(O, {
															align: `stretch`,
															gap: 0,
															minW: 0,
															children: [
																(0, K.jsx)(w, {
																	fontSize: D.caption,
																	lineClamp: 1,
																	children: ma[e.cape]?.name,
																}),
																(0, K.jsx)(w, {
																	fontSize: D.tiny,
																	color: t ? `#7ed957` : `whiteAlpha.600`,
																	children: t
																		? `Unlocked`
																		: `${Math.min(s, e.doors)} / ${e.doors} doors`,
																}),
															],
														}),
													],
												},
												e.cape,
											);
										}),
									}),
								],
							})
						: (0, K.jsxs)(K.Fragment, {
								children: [
									(0, K.jsx)(w, {
										fontSize: D.caption,
										color: `whiteAlpha.700`,
										children: `Spend snowflakes on winter capes and scarves. Earn snowflakes from advent doors and winter quests. Leftover snowflakes turn into coins when the event ends.`,
									}),
									(0, K.jsx)(yw, {
										columns: [1, 2],
										gap: `0.5em`,
										children: Ci.map((e) => {
											let t = g.has(e.id),
												n = _ >= e.cost;
											return (0, K.jsxs)(
												q,
												{
													gap: 2.5,
													p: 2,
													bg: F8,
													border: `2px solid`,
													borderColor: t ? `#7ed957` : I9,
													children: [
														e.type === `scarf`
															? (0, K.jsx)(oit, { id: e.id })
															: (0, K.jsx)(h9, { id: e.id }),
														(0, K.jsxs)(O, {
															align: `stretch`,
															gap: 1,
															flex: 1,
															minW: 0,
															children: [
																(0, K.jsx)(w, {
																	fontSize: D.small,
																	lineClamp: 1,
																	children:
																		e.type === `scarf`
																			? pa[e.id]?.name
																			: ma[e.id]?.name,
																}),
																t
																	? (0, K.jsxs)(q, {
																			gap: 1,
																			color: `#7ed957`,
																			children: [
																				(0, K.jsx)(S4, { size: 11 }),
																				(0, K.jsx)(w, {
																					fontSize: D.caption,
																					children: `Owned. Equip it in your Profile.`,
																				}),
																			],
																		})
																	: (0, K.jsx)(Wr, {
																			w: `auto`,
																			alignSelf: `flex-start`,
																			px: 3,
																			py: 1,
																			minH: `2.2em`,
																			fontSize: D.caption,
																			colorScheme: n && v ? `blue` : void 0,
																			disabled: u || !n || !v,
																			tooltip: v ? void 0 : x8,
																			onClick: () => b(() => l3e(e.id)),
																			children: (0, K.jsxs)(q, {
																				gap: 1,
																				children: [
																					(0, K.jsx)(e3, { size: 11 }),
																					(0, K.jsx)(w, { children: e.cost }),
																				],
																			}),
																		}),
															],
														}),
													],
												},
												e.id,
											);
										}),
									}),
								],
							}),
				],
			}),
		});
	},
	L9 = `modShareId`,
	R9 = new (class {
		state = { open: !1, modId: null };
		listeners = new Set();
		open(e) {
			if (!(!Number.isInteger(e) || e <= 0)) {
				this.state = { open: !0, modId: e };
				try {
					sessionStorage.setItem(L9, String(e));
				} catch {}
				this.emit();
			}
		}
		close() {
			if (this.state.open) {
				this.state = { ...this.state, open: !1 };
				try {
					sessionStorage.removeItem(L9);
				} catch {}
				this.emit();
			}
		}
		restorePending() {
			try {
				let e = sessionStorage.getItem(L9);
				e != null && this.open(parseInt(e, 10));
			} catch {}
		}
		getSnapshot = () => this.state;
		subscribe = (e) => (
			this.listeners.add(e),
			() => {
				this.listeners.delete(e);
			}
		);
		emit() {
			for (let e of this.listeners) e();
		}
	})();
function lit() {
	let [e, t] = (0, k.useState)(R9.getSnapshot());
	return (0, k.useEffect)(() => R9.subscribe(() => t(R9.getSnapshot())), []), e;
}
var uit = L2(function () {
		let { t: e } = Rw(),
			{ profile: t } = (0, k.useContext)(yQ),
			{ openAuth: n } = r4(),
			r = T2.username,
			[i, a] = (0, k.useState)(!1),
			[o, s] = (0, k.useState)(null);
		if (
			((0, k.useEffect)(() => {
				if ((s(null), !r || !t || t.isGuest)) return;
				let e = !1;
				return (
					We.userRequest(`/friends/search`, { target: r })
						.then((t) => {
							if (e) return;
							let n = t.results?.find(
								(e) => e.username.toLowerCase() === r.toLowerCase(),
							);
							n && s({ uuid: n.uuid, skin: n.skin });
						})
						.catch(() => {}),
					() => {
						e = !0;
					}
				);
			}, [r, t?.uuid]),
			!r)
		)
			return null;
		let c = () => T2.close(),
			l = !!t && t.username?.toLowerCase() === r.toLowerCase(),
			u = !!o?.uuid && HY.isFriend(o.uuid),
			d = !t || t.isGuest === !0;
		return (0, K.jsx)(m4, {
			isOpen: !0,
			onClose: c,
			icon: (0, K.jsx)(c3, {}),
			accent: `#3ecf5b`,
			title: e(`friends.link.title`, { user: r }),
			subtitle: l
				? e(`friends.link.self`)
				: e(`friends.link.subtitle`, { user: r }),
			children: (0, K.jsxs)(O, {
				gap: 4,
				w: `full`,
				children: [
					(0, K.jsxs)(q, {
						gap: 3,
						children: [
							(0, K.jsx)(i8, { skin: o?.skin, uuid: o?.uuid, size: `48px` }),
							(0, K.jsx)(w, {
								fontSize: `lg`,
								fontWeight: `bold`,
								children: r,
							}),
						],
					}),
					l
						? null
						: d
							? (0, K.jsx)(Wr, {
									w: `full`,
									colorScheme: `green`,
									onClick: () => n(t ? `signup` : `signin`),
									children: e(`friends.link.signIn`),
								})
							: u
								? (0, K.jsx)(Wr, {
										w: `full`,
										disabled: !0,
										leftIcon: (0, K.jsx)(s3, {}),
										children: e(`friends.link.alreadyFriends`),
									})
								: (0, K.jsx)(Wr, {
										w: `full`,
										colorScheme: `green`,
										loading: i,
										onClick: () =>
											$3(We.userRequest(`/friends/add`, { target: r }, a), {
												success: e(`friends.toast.requestSent`),
												error: e(`friends.toast.requestError`),
												successCheck: (e) => e.success,
												messageOf: (e) => e.message,
												onSuccess: () => {
													oX(), c();
												},
											}),
										leftIcon: (0, K.jsx)(c3, {}),
										"data-testid": `friend-link-add`,
										children: e(`friends.link.send`),
									}),
				],
			}),
		});
	}),
	dit = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,
	fit = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uImage;
uniform sampler2D uDepth;
uniform vec2 uShift;   // parallax vector, image-UV units, for a depth-1 (nearest) pixel
uniform vec2 uWin;     // cover-fit sample window size in image UV
uniform vec2 uWinOff;  // cover-fit sample window origin in image UV
const float FOCUS = 0.3;
void main() {
  vec2 base = uWinOff + vec2(vUv.x, 1.0 - vUv.y) * uWin;
  vec2 uv = base;
  for (int i = 0; i < 6; i++) {
    float d = texture2D(uDepth, uv).r;
    uv = base + uShift * (d - FOCUS);
  }
  gl_FragColor = texture2D(uImage, uv);
}
`,
	z9 = 1.07,
	pit = 0.022,
	mit = 0.08,
	hit = 2;
function git(e, t, n, r) {
	let i = e.getContext(`webgl`, {
		antialias: !1,
		alpha: !1,
		depth: !1,
		stencil: !1,
	});
	if (!i) return null;
	let a = (e, t) => {
			let n = i.createShader(e);
			if (
				(i.shaderSource(n, t),
				i.compileShader(n),
				!i.getShaderParameter(n, i.COMPILE_STATUS))
			)
				throw Error(`title parallax shader: ${i.getShaderInfoLog(n)}`);
			return n;
		},
		o = !1,
		s = 0,
		c = !1,
		l = 0,
		u = 0,
		d = 0,
		f = 0,
		p,
		m,
		h,
		g;
	try {
		if (
			((p = i.createProgram()),
			i.attachShader(p, a(i.VERTEX_SHADER, dit)),
			i.attachShader(p, a(i.FRAGMENT_SHADER, fit)),
			i.linkProgram(p),
			!i.getProgramParameter(p, i.LINK_STATUS))
		)
			return null;
		i.useProgram(p);
		let e = i.createBuffer();
		i.bindBuffer(i.ARRAY_BUFFER, e),
			i.bufferData(
				i.ARRAY_BUFFER,
				new Float32Array([-1, -1, 3, -1, -1, 3]),
				i.STATIC_DRAW,
			);
		let t = i.getAttribLocation(p, `aPos`);
		i.enableVertexAttribArray(t),
			i.vertexAttribPointer(t, 2, i.FLOAT, !1, 0, 0),
			(m = i.getUniformLocation(p, `uShift`)),
			(h = i.getUniformLocation(p, `uWin`)),
			(g = i.getUniformLocation(p, `uWinOff`)),
			i.uniform1i(i.getUniformLocation(p, `uImage`), 0),
			i.uniform1i(i.getUniformLocation(p, `uDepth`), 1);
	} catch {
		return null;
	}
	let _ = (e, t) => {
			i.activeTexture(i.TEXTURE0 + e),
				i.bindTexture(i.TEXTURE_2D, i.createTexture()),
				i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE),
				i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE),
				i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR),
				i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR),
				i.texImage2D(i.TEXTURE_2D, 0, i.RGB, i.RGB, i.UNSIGNED_BYTE, t);
		},
		v = 16 / 9,
		y = () => {
			let t = Math.min(window.devicePixelRatio || 1, hit),
				n = Math.round(e.clientWidth * t) || 1,
				r = Math.round(e.clientHeight * t) || 1;
			(e.width !== n || e.height !== r) && ((e.width = n), (e.height = r)),
				i.viewport(0, 0, n, r);
			let a = n / r,
				o,
				s;
			a > v
				? ((o = 1 / z9), (s = v / a / z9))
				: ((s = 1 / z9), (o = a / v / z9)),
				i.uniform2f(h, o, s),
				i.uniform2f(g, (1 - o) / 2, (1 - s) / 2);
		},
		b = () => {
			i.uniform2f(m, d, f), i.drawArrays(i.TRIANGLES, 0, 3);
		},
		ee = () => {
			(d += (l - d) * mit),
				(f += (u - f) * mit),
				b(),
				(s =
					Math.abs(l - d) > 5e-5 || Math.abs(u - f) > 5e-5
						? requestAnimationFrame(ee)
						: 0);
		},
		te = (e) => {
			c &&
				((l = -(e.clientX / window.innerWidth - 0.5) * 2 * pit),
				(u = -(e.clientY / window.innerHeight - 0.5) * 2 * pit),
				(s ||= requestAnimationFrame(ee)));
		},
		ne = new ResizeObserver(() => {
			!c || e.clientWidth === 0 || (y(), b());
		}),
		re = (e) =>
			new Promise((t, n) => {
				let r = new Image();
				(r.onload = () => t(r)), (r.onerror = n), (r.src = e);
			});
	return (
		Promise.all([re(t), re(n)]).then(
			([e, t]) => {
				o ||
					((v = e.naturalWidth / e.naturalHeight),
					_(0, e),
					_(1, t),
					(c = !0),
					y(),
					b(),
					r());
			},
			() => {},
		),
		window.addEventListener(`mousemove`, te),
		ne.observe(e),
		() => {
			(o = !0),
				window.removeEventListener(`mousemove`, te),
				ne.disconnect(),
				s && cancelAnimationFrame(s),
				i.getExtension(`WEBGL_lose_context`)?.loseContext();
		}
	);
}
function _it(e) {
	let { width: t, height: n } = e;
	return n < 480
		? null
		: t >= 760 && n >= 700
			? A6.Leaderboard
			: t >= 340
				? A6.MobileBanner
				: null;
}
function vit(e, t) {
	let { width: n, height: r } = t;
	return n <= 0 || r <= 0 ? null : e && n >= 760 && r >= 700 ? a$ : XJe;
}
function yit(e) {
	return parseInt(e.split(`x`)[1], 10);
}
function bit(e) {
	let [t, n] = (0, k.useState)({ width: 0, height: 0 });
	return (
		(0, k.useEffect)(() => {
			let t = e.current;
			if (!t) return;
			let r = () => {
				let e = t.clientWidth,
					r = t.clientHeight;
				n((t) =>
					t.width === e && t.height === r ? t : { width: e, height: r },
				);
			};
			if ((r(), typeof ResizeObserver > `u`)) return;
			let i = new ResizeObserver(r);
			return i.observe(t), () => i.disconnect();
		}, [e]),
		t
	);
}
var B9 = (e) => T6(e, { fallback: (0, K.jsx)(E6, {}) }),
	xit = B9(() =>
		Jr(
			() => import(`./Account-BqHTu4Ng.js`),
			__vite__mapDeps([35, 1, 2, 3, 4, 5, 9, 10, 15, 36, 20, 37, 19, 21, 38]),
		),
	),
	Sit = B9(() =>
		Jr(
			() => import(`./NewcomerTrackModal-CMPllPPY.js`),
			__vite__mapDeps([39, 1, 2, 3, 4, 5, 9, 10]),
		),
	),
	Cit = B9(() =>
		Jr(
			() => import(`./Shop-DRO-faZI.js`),
			__vite__mapDeps([40, 1, 2, 3, 4, 5, 9, 10, 20, 21, 38]),
		),
	),
	wit = B9(() =>
		Jr(
			() => import(`./Friends-DOi--o_3.js`).then((e) => e.n),
			__vite__mapDeps([41, 1, 2, 3, 4, 5, 9, 10, 20]),
		),
	),
	Tit = B9(() =>
		Jr(
			() => import(`./SettingsModal-DARCK3CC.js`).then((e) => e.n),
			__vite__mapDeps([42, 1, 2, 3, 4, 5, 9, 10, 14, 24, 20, 37, 19, 21]),
		),
	),
	Eit = B9(() =>
		Jr(
			() => import(`./AchievementsModal-DFMINYZS.js`).then((e) => e.n),
			__vite__mapDeps([43, 1, 2, 3, 4, 5, 9, 10, 37]),
		),
	),
	Dit = B9(() =>
		Jr(
			() => import(`./ModShareModal-BqRS-pC7.js`),
			__vite__mapDeps([44, 1, 2, 3, 4, 5, 9, 10, 16, 17, 13, 14, 15, 18, 19]),
		),
	),
	V9 = [`0.9em`, `1.1em`, `1.3em`],
	Oit = `(min-height: 480px)`,
	H9 = `0.6em`,
	kit = (e) => `calc(${e.height}px + 2 * ${H9})`,
	Ait = ({ slot: e }) => (
		(0, k.useEffect)(() => {
			p$.showCrazyGamesBanner(e === a$ ? `title_wide` : `title`, e);
		}, [e]),
		(0, K.jsx)(`div`, {
			id: e.id,
			style: { width: `${e.width}px`, height: `${e.height}px` },
		})
	),
	jit = L2(function () {
		let { t: e } = Rw();
		Gz();
		let {
				profile: t,
				canClaimLoginBonus: n,
				loading: r,
			} = (0, k.useContext)(yQ),
			i = jet(),
			a = V2(),
			o = S$e(),
			s = a ? o : T$e,
			[c, l] = _6(`showUpdatePopupV2`, !0),
			[u, d] = k.useState(!1),
			f = Q6e(),
			[p, m] = k.useState(!1),
			h = n3e(),
			g = Zrt(),
			_ = rit(),
			v = k.useMemo(() => l8(), []),
			y = Ar(),
			[b, ee] = k.useState(`profile`),
			te = (e) => {
				ee(e), y.onOpen();
			},
			ne = Z9e(),
			re = lit(),
			x = Ar(),
			[ie, ae] = k.useState(`featured`),
			oe = (e = `featured`) => {
				t && (ae(e), x.onOpen());
			},
			se = !Q.isDiscordActivity && !Q.isPoki,
			ce = Ar(),
			[le, ue] = k.useState(!1),
			[de, fe] = k.useState(`friends`),
			pe = (e = !1, n = `friends`) => {
				t && (ue(e), fe(n), ce.onOpen());
			},
			me = Ar(),
			he = Ar(),
			ge = (0, k.useContext)(Jj),
			_e = ge.info,
			ve = _e.connectionState >= 6,
			[ye, be] = k.useState(() => Yte());
		(0, k.useEffect)(() => {
			ve && ye && (Xte(), be(!1));
		}, [ve, ye]),
			(0, k.useEffect)(() => {
				let e = (e) => {
					if (e.repeat || Tu[e.code] !== `m` || ge.chat.showInput) return;
					let t = document.activeElement;
					(t &&
						(t.tagName === `INPUT` ||
							t.tagName === `TEXTAREA` ||
							t.isContentEditable)) ||
						(e.preventDefault(),
						_e.menus.isOpen(`messages`)
							? _e.menus.close(`messages`)
							: _e.menus.open(`messages`));
				};
				return (
					window.addEventListener(`keydown`, e),
					() => window.removeEventListener(`keydown`, e)
				);
			}, [ge, _e]);
		let xe = y6(`(orientation: portrait)`),
			Se = uS({ base: !0, lg: !1 }, { ssr: !1 }) ?? !1,
			Ce = (Q.isMobile && xe) || (!Q.isMobile && Se),
			we = Q.isMobile || Ce ? `0px` : `1.2em`,
			Te = { base: V9[0], sm: V9[1], md: V9[2], xl: we },
			Ee = (uS({ base: !0, sm: !1 }, { ssr: !1 }) ?? !1) && xe,
			De = y6(Oit),
			Oe = Q.isCrazyGames && De,
			ke = (0, k.useRef)(null),
			Ae = bit(ke),
			je = !r && H2e(ge, t) ? _it(Ae) : null,
			Me = je ? `${yit(je) + 14}px` : null,
			Ne = `calc(5em + env(safe-area-inset-bottom))`,
			Pe = Ce ? Ne : V9,
			Fe = Q.isCrazyGames ? vit(Oe, Ae) : null,
			Ie = Oe ? (Fe ? kit(Fe) : null) : Me,
			Le = Ie
				? typeof Pe == `string`
					? `calc(${Pe} + ${Ie})`
					: Pe.map((e) => `calc(${e} + ${Ie})`)
				: Pe,
			Re = vrt(`2.5em`);
		(0, k.useEffect)(() => {
			xit.preload(), Cit.preload(), wit.preload(), Tit.preload();
		}, []);
		let ze = k.useRef(null),
			Be = T2.username !== null;
		(0, k.useEffect)(() => {
			ve ||
				!t ||
				!n ||
				Be ||
				(ze.current !== t.uuid && ((ze.current = t.uuid), d(!0)));
		}, [n, ve, t, Be]);
		let [Ve, S] = k.useState(!1),
			He = k.useRef(null);
		(0, k.useEffect)(() => {
			if (ve || !t?.isGuest || !va(t.username) || He.current === t.uuid) return;
			He.current = t.uuid;
			let e = `guest_username_prompt_shown_${t.uuid}`;
			try {
				if (localStorage.getItem(e)) return;
				localStorage.setItem(e, `1`);
			} catch {}
			S(!0);
		}, [ve, t]);
		let Ue = k.useRef(null),
			We = k.useMemo(() => Art(), []),
			Ge = k.useRef(null),
			[Ke, qe] = k.useState(!1);
		(0, k.useEffect)(() => {
			if (ve || !s) return;
			let e = Ge.current;
			if (!e || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)
				return;
			let t = git(e, a || U2, s, () => qe(!0));
			if (t)
				return () => {
					t(), qe(!1);
				};
		}, [ve, a, s]),
			(0, k.useEffect)(() => {
				if (ve || Ke) return;
				let e = Ue.current;
				if (!e || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)
					return;
				let t = 1.07,
					n = 0.06,
					r = 0.08;
				e.style.transform = `scale(${t})`;
				let i = 0,
					a = 0,
					o = 0,
					s = 0,
					c = 0,
					l = () => {
						(s += (a - s) * r),
							(c += (o - c) * r),
							(e.style.transform = `scale(${t}) translate3d(${s}px, ${c}px, 0)`),
							(i =
								Math.abs(a - s) > 0.1 || Math.abs(o - c) > 0.1
									? requestAnimationFrame(l)
									: 0);
					},
					u = (e) => {
						(a =
							-(e.clientX / window.innerWidth - 0.5) * window.innerWidth * n),
							(o =
								-(e.clientY / window.innerHeight - 0.5) *
								window.innerHeight *
								n),
							(i ||= requestAnimationFrame(l));
					};
				return (
					window.addEventListener(`mousemove`, u),
					() => {
						window.removeEventListener(`mousemove`, u),
							i && cancelAnimationFrame(i),
							(e.style.transform = ``);
					}
				);
			}, [ve, Ke]);
		let Je = {
			onOpenProfile: () => te(`profile`),
			onOpenShop: se ? oe : void 0,
			onOpenDailyBonus: () => d(!0),
			onOpenBadges: t ? () => t7.open(`badges`) : void 0,
		};
		return (0, K.jsxs)(K.Fragment, {
			children: [
				(0, K.jsxs)(K.Fragment, {
					children: [
						u &&
							(0, K.jsx)(r6e, {
								isOpen: u,
								onClose: () => d(!1),
								onOpenCalendar: () => m(!0),
								onOpenLootboxes: me.onOpen,
							}),
						f &&
							!ve &&
							!u &&
							!Be &&
							!Ve &&
							(0, K.jsx)(J6e, {
								digest: f,
								onAcknowledge: () => f5.acknowledge(),
								onViewStats: () => {
									f5.acknowledge(), p5.open(`stats`);
								},
							}),
						h && (0, K.jsx)(cit, { isOpen: h, onClose: () => n8.close() }),
						g && (0, K.jsx)(eit, { isOpen: g, onClose: () => Xrt.close() }),
						_ && (0, K.jsx)(Sit, { isOpen: _, onClose: () => j9.close() }),
						p && (0, K.jsx)(c8e, { isOpen: p, onClose: () => m(!1) }),
						Ve && (0, K.jsx)(Y4e, { isOpen: Ve, onClose: () => S(!1) }),
						y.open &&
							(0, K.jsx)(xit, {
								isOpen: y.open,
								onClose: y.onClose,
								initialTab: b,
							}),
						ne.open &&
							(0, K.jsx)(Eit, {
								isOpen: ne.open,
								onClose: () => t7.close(),
								initialTab: ne.tab,
							}),
						x.open &&
							(0, K.jsx)(Cit, {
								isOpen: x.open,
								onClose: x.onClose,
								initialSection: ie,
							}),
						(ce.open || _e.menus.isOpen(`messages`)) &&
							(0, K.jsx)(wit, {
								isOpen: ce.open || _e.menus.isOpen(`messages`),
								view: _e.menus.isOpen(`messages`) ? `messages` : `social`,
								onClose: () => {
									ce.onClose(), _e.menus.close(`messages`);
								},
								autoFocusSearch: le,
								initialSection: de,
							}),
						he.open &&
							(0, K.jsx)(Tit, { isOpen: he.open, onClose: he.onClose }),
						re.open && (0, K.jsx)(Dit, {}),
						(0, K.jsx)(uit, {}),
						me.open &&
							(0, K.jsx)(j8e, { isOpen: me.open, onClose: me.onClose }),
						(0, K.jsx)(X4e, {}),
						(0, K.jsx)(z8e, {}),
					],
				}),
				(0, K.jsx)(nw, {
					ref: Ue,
					className: `titleBg`,
					src: a || U2,
					loading: `eager`,
					pos: `fixed`,
					top: `0`,
					left: `0`,
					width: `100vw`,
					height: `100vh`,
					objectFit: `cover`,
					display: ve ? `none` : `block`,
				}),
				!ve &&
					s &&
					(0, K.jsx)(`canvas`, {
						ref: Ge,
						className: `titleBg`,
						style: {
							position: `fixed`,
							top: 0,
							left: 0,
							width: `100vw`,
							height: `100vh`,
							display: Ke ? `block` : `none`,
						},
					}),
				!ve &&
					(0, K.jsx)(C, {
						className: `titleScrim`,
						pos: `fixed`,
						inset: 0,
						zIndex: 1,
						pointerEvents: `none`,
						background: `linear-gradient(180deg, rgba(8,6,18,0.55) 0%, rgba(8,6,18,0.35) 45%, rgba(8,6,18,0.7) 100%)`,
					}),
				(0, K.jsx)(Trt, { look: We, active: !ve }),
				!ve && v && (0, K.jsx)(Crt, {}),
				ye &&
					!ve &&
					(0, K.jsx)(Fet, {
						onClose: () => {
							Xte(), be(!1);
						},
					}),
				c && (0, K.jsx)(Pet, { setShowUpdatePopup: l }),
				(0, K.jsxs)(C, {
					className: `titleDash`,
					pos: `fixed`,
					inset: 0,
					zIndex: 2,
					display: ve ? `none` : `flex`,
					fontSize: D.body,
					pl: `env(safe-area-inset-left)`,
					pr: `env(safe-area-inset-right)`,
					pt: `env(safe-area-inset-top)`,
					children: [
						!Ce &&
							(0, K.jsx)(C, {
								flexShrink: 0,
								w: G8e,
								h: `full`,
								zIndex: 3,
								children: (0, K.jsx)(brt, {
									topPad: Te,
									onOpenShop: () => oe(),
									shopAvailable: se,
									onOpenFriends: () => pe(!1),
									onOpenSettings: he.onOpen,
								}),
							}),
						(0, K.jsxs)(C, {
							ref: ke,
							pos: `relative`,
							flex: 1,
							minW: 0,
							h: `full`,
							display: `flex`,
							flexDirection: `column`,
							overflow: `hidden`,
							pt: 0,
							children: [
								(0, K.jsx)(C, {
									ref: Re.ref,
									onScroll: Re.onScroll,
									flex: 1,
									minW: 0,
									overflowY: `auto`,
									overflowX: `hidden`,
									css: Re.css,
									px: i ? [`0.9em`, `1.2em`, `1.6em`] : Eet,
									pt: V9,
									pb: Le,
									children: (0, K.jsxs)(J8e, {
										children: [
											(0, K.jsx)(R8e, {}),
											(0, K.jsx)(ait, {}),
											(0, K.jsx)($rt, {}),
											(0, K.jsx)(Brt, {}),
											(0, K.jsxs)(Nr, {
												display: { base: `flex`, xl: `none` },
												direction: Ee ? `column` : `row`,
												align: `center`,
												gap: `1.2em`,
												mb: `1em`,
												children: [
													(0, K.jsx)(C, {
														flex: 1,
														minW: 0,
														children: (0, K.jsx)(y7e, { compact: !0 }),
													}),
													(0, K.jsx)(C, {
														flexShrink: 0,
														w: Ee ? `full` : `22em`,
														maxW: q8e,
														children: (0, K.jsx)(Xet, { ...Je }),
													}),
												],
											}),
											(0, K.jsx)(Net, {}),
											!Oe &&
												Fe &&
												(0, K.jsx)(C, {
													display: `flex`,
													justifyContent: `center`,
													pt: `1.5em`,
													children: (0, K.jsx)(
														Ait,
														{ slot: Fe },
														`flow-${Fe.width}`,
													),
												}),
											(0, K.jsx)(C, {
												display: `flex`,
												justifyContent: `center`,
												pt: `1.5em`,
												children: (0, K.jsx)(vnt, {}),
											}),
										],
									}),
								}),
								Oe &&
									Fe &&
									(0, K.jsx)(C, {
										pos: `absolute`,
										left: 0,
										right: 0,
										bottom: Ce ? `calc(${Ne} + ${H9})` : H9,
										display: `flex`,
										justifyContent: `center`,
										pointerEvents: `none`,
										css: {
											"& #title-banner-container": { pointerEvents: `auto` },
											"& #title-banner-container:empty": {
												pointerEvents: `none`,
											},
										},
										children: (0, K.jsx)(
											Ait,
											{ slot: Fe },
											`pinned-${Fe.width}`,
										),
									}),
								je &&
									(0, K.jsx)(C, {
										pos: `absolute`,
										left: 0,
										right: 0,
										bottom: Ce ? Ne : `0.6em`,
										display: `flex`,
										justifyContent: `center`,
										pointerEvents: `none`,
										children: (0, K.jsx)(
											V2e,
											{ size: je, style: { position: `relative` } },
											je,
										),
									}),
							],
						}),
						(0, K.jsxs)(C, {
							flexShrink: 0,
							display: { base: `none`, xl: `flex` },
							flexDirection: `column`,
							w: K8e,
							h: `full`,
							gap: `0.7em`,
							p: `0.7em`,
							pt: we,
							zIndex: 3,
							children: [
								(0, K.jsx)(Xet, { ...Je }),
								(0, K.jsx)(frt, {
									onOpenDailyHub: () => d(!0),
									onOpenLootboxes: se ? () => oe(`lootboxes`) : void 0,
									onOpenLootboxOpener: me.onOpen,
								}),
								t
									? (0, K.jsx)(C, {
											display: { base: `none`, xl: `flex` },
											flex: 1,
											minH: 0,
											flexDirection: `column`,
											children: (0, K.jsx)(ort, {
												onOpenFriends: () => pe(!1),
												onOpenFriendsSearch: () => pe(!0),
												onOpenFriendRequests: () => pe(!1, `requests`),
											}),
										})
									: (0, K.jsx)(C, {
											display: { base: `none`, xl: `flex` },
											flex: 1,
											minH: 0,
											flexDirection: `column`,
											children: (0, K.jsx)(drt, {}),
										}),
							],
						}),
						Ce &&
							(0, K.jsx)(ptt, {
								onOpenShop: () => oe(),
								shopAvailable: se,
								onOpenFriends: () => pe(!1),
								onOpenSettings: he.onOpen,
							}),
					],
				}),
				(0, K.jsx)(tnt, { navOnLeft: !Ce }),
			],
		});
	}),
	Mit = () => {
		let e = Gz();
		return (0, K.jsxs)(GC, {
			h: `full`,
			w: `full`,
			position: `fixed`,
			children: [
				(0, K.jsxs)(O, {
					children: [
						(0, K.jsx)(Z4, { size: `5em` }),
						(0, K.jsx)(lS, { fontSize: `4xl`, children: `Rotate Device` }),
					],
				}),
				(0, K.jsxs)(q, {
					position: `fixed`,
					bottom: `20px`,
					children: [
						(0, K.jsx)(Wr, {
							w: `auto`,
							onClick: () => e(-1),
							children: `Dismiss`,
						}),
						document.fullscreenEnabled &&
							(0, K.jsx)(Wr, {
								w: `auto`,
								onClick: () => Q.enterFullscreen(),
								bg: `green.500`,
								children: `Rotate`,
							}),
					],
				}),
			],
		});
	},
	Nit = T6(() =>
		Jr(
			() => import(`./GuiHud-zKa0lxgr.js`),
			__vite__mapDeps([
				45, 1, 3, 2, 4, 5, 9, 10, 14, 41, 20, 42, 24, 37, 19, 21, 46, 47, 43,
				36, 15, 23, 18,
			]),
		),
	),
	Pit = T6(() =>
		Jr(
			() => import(`./ReferralInvite-D2iF0A59.js`),
			__vite__mapDeps([48, 1, 2, 3, 4, 5]),
		),
	),
	Fit = T6(() => Jr(() => Promise.resolve().then(() => B$e), void 0)),
	Iit = T6(() =>
		Jr(
			() => import(`./EULA-B6UYGkji.js`),
			__vite__mapDeps([49, 1, 2, 3, 4, 5, 9, 10]),
		),
	),
	Lit = T6(() =>
		Jr(
			() => import(`./Privacy-BN19Nznz.js`),
			__vite__mapDeps([50, 1, 2, 3, 4, 5, 9, 10]),
		),
	),
	Rit = T6(() =>
		Jr(
			() => import(`./Rules-BDDygPEW.js`),
			__vite__mapDeps([51, 1, 2, 3, 4, 5, 9, 10]),
		),
	),
	zit = T6(() =>
		Jr(
			() => import(`./ScriptingDocs-CyUKAAiy.js`).then((e) => e.n),
			__vite__mapDeps([52, 1, 2, 3, 4, 5, 9, 10]),
		),
	),
	Bit = T6(() =>
		Jr(
			() => import(`./Tutorial-C9DFicx5.js`),
			__vite__mapDeps([53, 1, 2, 3, 4, 5, 9, 10]),
		),
	),
	Vit = () => {
		let e = Gz();
		return (
			(0, k.useEffect)(() => {
				t7.open(`referrals`), e(`/`, { replace: !0 });
			}, [e]),
			null
		);
	},
	Hit = () => {
		aB.useMountHooks();
		let e = Uz();
		return (
			(0, k.useEffect)(() => {
				e.pathname;
			}, [e.pathname]),
			(0, K.jsx)(eB, {})
		);
	};
L2(function ({ game: e }) {
	let t = Gz(),
		n = Uz(),
		r = e.info.connectionState === _M.IN_GAME;
	return (
		(0, k.useEffect)(() => {
			r && n.pathname !== `/play` && t(`/play`, { replace: !0 });
		}, [r, n.pathname, t]),
		null
	);
});
var Uit = fDe(
		hDe((e) => {
			let t = new URLSearchParams(window.location.search),
				n = window.location.pathname.match(/^\/docs(\/[a-z0-9-]+)?\/?$/),
				r = t.get(`path`) || (n ? `/docs${n[1] ?? ``}` : `/`),
				i = t.get(`path`) != null || n != null,
				[a] = (0, k.useState)(() =>
					i ? { initialPath: r, droppedInGame: !1 } : _$e(e.game.state, r),
				),
				o = a.initialPath;
			(0, k.useEffect)(() => {
				a.droppedInGame &&
					$t({
						title: `Hot reload dropped your game`,
						description: `A full page reload can't keep a live session — rejoin to continue.`,
						status: `warning`,
						duration: 6e3,
					});
			}, [a.droppedInGame]);
			let s = fJe(e.game),
				c = W$e(),
				l = t.get(`invite`);
			(0, k.useEffect)(() => {
				l != null &&
					(window.history.replaceState(null, ``, `/`),
					/^[A-Za-z0-9_]{1,20}$/.test(l) &&
						Ri({ source: `referral_link`, by: l, ref: t.get(`ref`) }),
					aB.navigate(`/invite/${l}`));
			}, []);
			let u = t.get(`connect`),
				d =
					window.location.pathname.match(/^\/join\/([A-Za-z0-9]+)/)?.[1] ??
					t.get(`join`),
				f = t.get(`party`),
				p = t.get(`planet`),
				m = window.location.pathname.match(/^\/m\/(\d+)/)?.[1] ?? t.get(`mod`),
				h = D6(window.location.pathname) ?? t.get(`player`),
				g = QQe(window.location.pathname, t);
			return (
				(0, k.useEffect)(() => {
					g == null
						? T2.restorePending()
						: (window.history.replaceState(null, ``, `/`), T2.open(g));
				}, []),
				(0, k.useEffect)(() => {
					if (m != null) {
						let e = parseInt(m, 10);
						Number.isInteger(e) &&
							e > 0 &&
							(window.history.replaceState(null, ``, `/`), R9.open(e));
					} else R9.restorePending();
					if (
						(O6(h) &&
							(D6(window.location.pathname) ??
								window.history.replaceState(null, ``, `/`),
							k6.open(h)),
						(u != null || d != null || p != null || f != null) &&
							(NX.launchInviteHandled = !0),
						(u != null || d != null || p != null) &&
							(window.history.replaceState(null, ``, `/`),
							d != null &&
								!Q.isCrazyGames &&
								/^[A-Za-z0-9]+$/.test(d) &&
								window.history.pushState({ joinPushed: !0 }, ``, `/join/${d}`),
							aB.navigate(`/connecting/Joining server`)),
						u != null)
					) {
						wX(`deep_link`), e.game.connect(u);
						return;
					}
					if (d != null) {
						wX(`invite`),
							Ri({
								source: Ai() ? `cg_server` : `link`,
								ref: t.get(`ref`),
								by: t.get(`by`),
								code: d,
							});
						let n = t.get(`by`);
						n &&
							/^[A-Za-z0-9_]{1,20}$/.test(n) &&
							(sessionStorage.setItem(`inviteCode`, n),
							$t({ title: `${n} invited you — joining their game!` })),
							e.game.connectWithCode(d);
						return;
					}
					if (f != null) {
						window.history.replaceState(null, ``, `/`);
						let n = VX({ party: f, ref: t.get(`ref`) });
						Ri({
							source: Ai() ? `cg_party` : `party_link`,
							ref: n?.ref,
							code: n?.code,
						}),
							n && JX(e.game, n);
						return;
					}
					if (p != null) {
						let t = parseInt(p, 10);
						Number.isNaN(t) || (wX(`deep_link`), e.game.joinPlanet(t));
						return;
					}
				}, []),
				(0, K.jsx)(ie, {
					value: St,
					children: (0, K.jsx)(k2.FlagProvider, {
						unleashClient: e.game.unleash,
						children: (0, K.jsx)(e$e, {
							clientId: ye,
							children: (0, K.jsx)(Jj.Provider, {
								value: e.game,
								children: (0, K.jsx)(yQ.Provider, {
									value: s,
									children: (0, K.jsx)(n4.Provider, {
										value: c,
										children: (0, K.jsxs)(VIe, {
											initialEntries: [`/`, o],
											children: [
												!1,
												(0, K.jsx)(G2e, {}),
												(0, K.jsx)(I2e, {}),
												(0, K.jsx)(nee, {}),
												(0, K.jsx)(l2e, {}),
												(0, K.jsx)(w2e, {}),
												(0, K.jsx)(E2e, {}),
												(0, K.jsx)(K2e, {}),
												s.rankCelebration && (0, K.jsx)(Y2e, {}),
												(0, K.jsx)(k.Suspense, {
													fallback: null,
													children: (0, K.jsx)(UIe, {
														children: (0, K.jsxs)(tB, {
															element: (0, K.jsx)(Hit, {}),
															children: [
																(0, K.jsx)(tB, {
																	path: `/oauth/signup`,
																	children: (0, K.jsx)(tB, {
																		path: `discord`,
																		element: (0, K.jsx)(O2e, {
																			type: `discord`,
																			flow: `signup`,
																		}),
																	}),
																}),
																(0, K.jsx)(tB, {
																	path: `/oauth/signin`,
																	children: (0, K.jsx)(tB, {
																		path: `discord`,
																		element: (0, K.jsx)(O2e, {
																			type: `discord`,
																			flow: `signin`,
																		}),
																	}),
																}),
																(0, K.jsx)(tB, {
																	path: `/connections`,
																	children: (0, K.jsx)(tB, {
																		path: `discord`,
																		element: (0, K.jsx)(D2e, {
																			type: `discord`,
																		}),
																	}),
																}),
																(0, K.jsx)(tB, {
																	path: `/invite/:inviteCode`,
																	element: (0, K.jsx)(Pit, {}),
																}),
																(0, K.jsx)(tB, {
																	path: `/*`,
																	element: (0, K.jsx)(jit, {}),
																}),
																(0, K.jsx)(tB, {
																	path: `/play`,
																	element: (0, K.jsx)(Nit, {}),
																}),
																(0, K.jsx)(tB, {
																	path: `/signin`,
																	element: (0, K.jsx)(C6, { mode: `signin` }),
																}),
																(0, K.jsx)(tB, {
																	path: `/signup/start`,
																	element: (0, K.jsx)(C6, { mode: `signup` }),
																}),
																(0, K.jsx)(tB, {
																	path: `/signup/finish`,
																	element: (0, K.jsx)(C6, {
																		mode: `signup`,
																		step: `signup-finish`,
																	}),
																}),
																(0, K.jsx)(tB, {
																	path: `/account/reset_password/start`,
																	element: (0, K.jsx)(C6, { mode: `reset` }),
																}),
																(0, K.jsx)(tB, {
																	path: `/account/reset_password/submit`,
																	element: (0, K.jsx)(C6, {
																		mode: `reset`,
																		step: `reset-submit`,
																		withToken: !0,
																	}),
																}),
																(0, K.jsxs)(tB, {
																	element: (0, K.jsx)(E$e, {}),
																	children: [
																		(0, K.jsx)(tB, {
																			path: `/rotatescreen`,
																			element: (0, K.jsx)(Mit, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/privacy`,
																			element: (0, K.jsx)(Lit, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/eula`,
																			element: (0, K.jsx)(Iit, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/rules`,
																			element: (0, K.jsx)(Rit, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/docs`,
																			element: (0, K.jsx)(zit, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/docs/:pageId`,
																			element: (0, K.jsx)(zit, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/tutorial`,
																			element: (0, K.jsx)(Bit, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/connecting/:message`,
																			element: (0, K.jsx)(z$e, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/infoscreen/:message`,
																			element: (0, K.jsx)(Fit, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/referral`,
																			element: (0, K.jsx)(Vit, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/purchase_success/:rank`,
																			element: (0, K.jsx)(V$e, {}),
																		}),
																		(0, K.jsx)(tB, {
																			path: `/purchase_cancel`,
																			element: (0, K.jsx)(H$e, {}),
																		}),
																	],
																}),
															],
														}),
													}),
												}),
											],
										}),
									}),
								}),
							}),
						}),
					}),
				})
			);
		}, {}),
	),
	Wit = /^\/join\/([A-Za-z0-9]+)\/?$/i,
	Git = (e) => Wit.test(e),
	Kit = (e) => Wit.exec(e)?.[1] ?? null;
function qit(e, t) {
	let n = t && IX.test(t) ? t : null;
	return `/join/${e}${n ? `?ref=${n}` : ``}`;
}
function Jit(e, t) {
	if (typeof window > `u` || !e) return;
	let n = qit(e, t);
	window.location.pathname + window.location.search !== n &&
		(Git(window.location.pathname)
			? window.history.replaceState(window.history.state, ``, n)
			: window.history.pushState({ joinPushed: !0 }, ``, n));
}
function Yit() {
	typeof window > `u` ||
		(Git(window.location.pathname) &&
			(window.history.state?.joinPushed
				? window.history.back()
				: window.history.replaceState({}, ``, `/`)));
}
var U9 = {
		like: `👍`,
		love: `❤️`,
		laugh: `😂`,
		wow: `😮`,
		sad: `😢`,
		fire: `🔥`,
	},
	Xit = Object.keys(U9);
function W9(e) {
	return typeof e == `string` && Object.prototype.hasOwnProperty.call(U9, e);
}
function Zit(e) {
	return W9(e) ? U9[e] : null;
}
function Qit(e) {
	if (!e) return;
	let t = {};
	return (
		W9(e.mine) && (t.mine = e.mine),
		W9(e.theirs) && (t.theirs = e.theirs),
		t.mine || t.theirs ? t : void 0
	);
}
var $it = 9e3,
	eat = class e {
		conversations = new Map();
		activePeer = null;
		lastWhisperPeer = null;
		alert = null;
		alertSeq = 0;
		alertTimer = null;
		hydratedUuid = null;
		knownFriends = null;
		hydrateEpoch = 0;
		readTimers = new Map();
		static ACTIVE_SESSION_MS = 600 * 1e3;
		constructor() {
			hc(this);
		}
		get list() {
			let e = (e) =>
				e.messages.length ? e.messages[e.messages.length - 1].ts : 1 / 0;
			return [...this.conversations.values()].sort((t, n) => e(n) - e(t));
		}
		get totalUnread() {
			let e = 0;
			for (let t of this.conversations.values()) e += t.unread;
			return e;
		}
		get replyTarget() {
			return this.lastWhisperPeer
				? (this.conversations.get(this.lastWhisperPeer) ?? null)
				: null;
		}
		ensure(e, t, n, r) {
			let i = this.conversations.get(e);
			return (
				i
					? ((i.username = t), (i.rank = n), r && (i.skin = r))
					: (this.conversations.set(e, {
							uuid: e,
							username: t,
							rank: n,
							skin: r,
							messages: [],
							unread: 0,
						}),
						(i = this.conversations.get(e))),
				i
			);
		}
		isReachable(t) {
			let n = this.conversations.get(t);
			if (!n) return !1;
			if (n.unread > 0 || this.activePeer === t) return !0;
			let r = n.messages[n.messages.length - 1];
			return !!r && Date.now() - r.ts <= e.ACTIVE_SESSION_MS;
		}
		get hasActiveSession() {
			for (let e of this.conversations.keys())
				if (this.isReachable(e)) return !0;
			return !1;
		}
		openConversation(e) {
			return e.uuid
				? (this.ensure(e.uuid, e.username, e.rank ?? null, e.skin),
					this.setActive(e.uuid),
					e.uuid)
				: null;
		}
		closeConversation(e) {
			this.dropConversation(e),
				We.userRequest(`/dm/clear`, { peer: e }).catch((e) =>
					S.error(`Failed to clear DM conversation`, e),
				);
		}
		retainFriends(e) {
			let t = new Set();
			for (let n of e) n?.uuid && t.add(n.uuid);
			let n = this.knownFriends;
			if (((this.knownFriends = t), n))
				for (let e of [...this.conversations.keys()])
					n.has(e) && !t.has(e) && this.dropConversation(e);
		}
		dropConversation(e) {
			let t = this.readTimers.get(e);
			t && (clearTimeout(t), this.readTimers.delete(e)),
				this.conversations.delete(e),
				this.activePeer === e && (this.activePeer = null),
				this.lastWhisperPeer === e && (this.lastWhisperPeer = null),
				this.alert?.uuid === e && this.dismissAlert();
		}
		setActive(e) {
			if (((this.activePeer = e), e)) {
				this.alert?.uuid === e && this.dismissAlert();
				let t = this.conversations.get(e);
				t && (t.unread = 0), this.markReadOnServer(e);
			}
		}
		markReadOnServer(e) {
			let t = this.readTimers.get(e);
			t && clearTimeout(t),
				this.readTimers.set(
					e,
					setTimeout(() => {
						this.readTimers.delete(e),
							We.userRequest(`/dm/read`, { peer: e }).catch((e) =>
								S.error(`Failed to mark DM read`, e),
							);
					}, 1500),
				);
		}
		send(e, t) {
			let n = t.trim();
			!n || !e || $.party.sendWhisper(e, n);
		}
		react(e, t, n) {
			e && $.party.sendReaction(e, t, n);
		}
		receiveReaction(e) {
			if (
				!e?.from ||
				!e?.to ||
				typeof e.ts != `number` ||
				(e.reaction !== null && !W9(e.reaction)) ||
				OX()
			)
				return;
			let t = $.player?.profile?.uuid,
				n = e.from === t,
				r = n ? e.to : e.from;
			if (!n && AX.isBlocked(e.from)) return;
			let i = this.conversations.get(r);
			if (i)
				for (let t = i.messages.length - 1; t >= 0; t--) {
					let r = i.messages[t];
					if (r.kind !== `msg` || r.ts !== e.ts) continue;
					let a = { ...r.reactions },
						o = n ? `mine` : `theirs`,
						s = a[o];
					if (
						(e.reaction ? (a[o] = e.reaction) : delete a[o],
						(r.reactions = a.mine || a.theirs ? a : void 0),
						!n && r.outgoing && e.reaction && e.reaction !== s)
					) {
						let t = DL(i.rank),
							n = i.rank ? x(i.rank) : `white`,
							a = `${t ? t + ` ` : ``}\\${n}\\${i.username}\\reset\\`,
							o = Yt(r.text),
							s = o.length > 24 ? o.slice(0, 24) + `...` : o;
						$.chat.addChat({
							text: `\\hotpink\\Whisper >\\reset\\ ${a} reacted ${Zit(e.reaction)} to "${s}"`,
							from: e.from,
						});
					}
					return;
				}
		}
		receive(e) {
			if (!e?.from?.uuid || !e?.to?.uuid) return;
			let t = $.player?.profile?.uuid,
				n = e.from.uuid === t,
				r = n ? e.to : e.from;
			if ((!n && AX.isBlocked(e.from.uuid)) || OX()) return;
			let i = nZ(e.text, Be.language),
				a = this.ensure(r.uuid, r.name, r.rank ?? null);
			if (
				(a.messages.push({
					kind: `msg`,
					outgoing: n,
					text: i,
					ts: e.ts,
					quick: tZ(e.text) ?? void 0,
				}),
				(this.lastWhisperPeer = r.uuid),
				n)
			)
				this.alert?.uuid === r.uuid && this.dismissAlert();
			else {
				let t = this.activePeer !== r.uuid;
				t ? a.unread++ : this.markReadOnServer(r.uuid);
				let n = typeof document < `u` && !document.hasFocus();
				(t || n) && kt.play(`random.orb`, 1, 1, void 0, `notifications`),
					n &&
						st({ from: e.from.name, text: i, tag: `whisper:${e.from.uuid}` }),
					t &&
						this.showAlert({
							kind: `message`,
							uuid: r.uuid,
							username: r.name,
							rank: r.rank ?? null,
							text: i,
						});
			}
			let o = DL(r.rank),
				s = r.rank ? x(r.rank) : `white`,
				c = `${o ? o + ` ` : ``}\\${s}\\${r.name}\\reset\\`;
			$.chat.addChat({
				text: `\\hotpink\\Whisper >\\reset\\ ${n ? `You → ${c}` : c}: ${i}`,
				from: n ? void 0 : e.from.uuid,
			});
		}
		showAlert(e) {
			!$.inGame() ||
				OX() ||
				((this.alert = { ...e, id: ++this.alertSeq }),
				this.alertTimer && clearTimeout(this.alertTimer),
				(this.alertTimer = setTimeout(() => this.dismissAlert(), $it)));
		}
		dismissAlert() {
			this.alertTimer && clearTimeout(this.alertTimer),
				(this.alertTimer = null),
				(this.alert = null);
		}
		get quickReplyPeer() {
			return this.alert ?? this.replyTarget;
		}
		error(e) {
			let t = e?.message;
			if (t) {
				if (e.targetUuid) {
					let n = this.conversations.get(e.targetUuid);
					n && n.messages.push({ kind: `system`, text: t, ts: Date.now() });
				}
				$.chat.addChat({ text: t, color: `#ff5555` });
			}
		}
		async hydrate(e) {
			if (!e || this.hydratedUuid === e || OX()) return;
			let t = ++this.hydrateEpoch;
			this.hydratedUuid = e;
			try {
				let e = await We.userRequest(`/dm/history`, {});
				if (t !== this.hydrateEpoch) return;
				Us(() => {
					let t = new Map(this.conversations);
					this.conversations.clear();
					for (let n of e.conversations) {
						if (!n?.uuid) continue;
						let e = t.get(n.uuid);
						t.delete(n.uuid);
						let r = n.messages.map((e) => ({
							kind: `msg`,
							outgoing: e.outgoing,
							text: nZ(e.text, Be.language),
							ts: e.ts,
							reactions: Qit(e.reactions),
							quick: tZ(e.text) ?? void 0,
						}));
						this.conversations.set(n.uuid, {
							uuid: n.uuid,
							username: e?.username ?? n.username ?? n.uuid,
							rank: e?.rank ?? n.rank ?? null,
							skin: e?.skin,
							messages: e ? [...r, ...e.messages] : r,
							unread: (e?.unread ?? 0) + (n.unread ?? 0),
						});
					}
					for (let [e, n] of t) this.conversations.set(e, n);
				});
			} catch (e) {
				if (t !== this.hydrateEpoch) return;
				(this.hydratedUuid = null), S.error(`Failed to load DM history`, e);
			}
		}
		reset() {
			this.hydrateEpoch++, (this.hydratedUuid = null);
			for (let e of this.readTimers.values()) clearTimeout(e);
			this.readTimers.clear(),
				this.conversations.clear(),
				(this.activePeer = null),
				(this.lastWhisperPeer = null),
				(this.knownFriends = null),
				this.dismissAlert();
		}
	},
	tat = 30,
	nat = 3e4,
	rat = class {
		game;
		timer = null;
		active = !1;
		constructor(e) {
			this.game = e;
		}
		start() {
			if (!this.active) {
				if (((this.active = !0), !this.applyNextStep())) {
					this.active = !1;
					return;
				}
				this.scheduleNextRound();
			}
		}
		stop() {
			(this.active = !1),
				this.timer !== null && (clearTimeout(this.timer), (this.timer = null));
		}
		scheduleNextRound() {
			this.timer = setTimeout(() => this.evaluate(), nat);
		}
		evaluate() {
			if (this.active) {
				if (!this.game.inGame() || !document.hasFocus()) {
					this.scheduleNextRound();
					return;
				}
				if (this.game.resourceMonitor.filteredFPS >= tat) {
					this.stop();
					return;
				}
				if (!this.applyNextStep()) {
					this.stop(),
						nn.success(`Graphics set to the lowest preset for performance`);
					return;
				}
				this.scheduleNextRound();
			}
		}
		applyNextStep() {
			let e = b2();
			if (!e) return !1;
			e.changedRenderDistance && this.game.chunkRenderManager.reload();
			let t = e.changedKeys.length ? ` (${e.changedKeys.join(`, `)})` : ``;
			return S.info(`FPS optimiser: ${e.label}${t}`), nn.success(e.label), !0;
		}
	},
	iat = class {
		loaded = !1;
		maxLoaded = 2;
		counter = 0;
		progress = Vw(0);
		updateProgressBar() {
			if (Q.loadingStatus.progress.value / Q.loadingStatus.maxLoaded > 0.999)
				Q.loadingStatus.finish();
			else {
				let e = document.getElementById(`progress-bar-inner`);
				e &&
					(e.style.width =
						(Q.loadingStatus.progress.value / Q.loadingStatus.maxLoaded) * 100 +
						`%`);
			}
		}
		finish() {
			if (Q.loadingStatus.loaded) return;
			(Q.loadingStatus.loaded = !0),
				document.getElementById(`loading-screen-container`)?.remove();
			let e = document.getElementById(`loading-screen`);
			e && ((e.style.opacity = `0`), (e.style.pointerEvents = `none`)),
				setTimeout(
					() => document.getElementById(`loading-screen`)?.remove(),
					2e3,
				);
		}
		startSection(e) {
			let t = document.getElementById(`progress-text`);
			t && (t.textContent = e), S.info(e);
		}
		endSection() {
			(Q.loadingStatus.counter += 1),
				Q.loadingStatus.progress.set(Q.loadingStatus.counter);
		}
	},
	aat = 2e3;
function oat(e) {
	if (!e || !(e.jsHeapSizeLimit > 0)) return null;
	let t = e.usedJSHeapSize / e.jsHeapSizeLimit,
		n = e.totalJSHeapSize / e.jsHeapSizeLimit;
	return Math.max(t, n);
}
function sat() {
	return performance.memory ?? null;
}
var cat = class {
		game;
		timer = null;
		lastStepAt = 0;
		underPressure = !1;
		constructor(e) {
			(this.game = e), (this.timer = setInterval(() => this.poll(), aat));
		}
		resetSession() {
			this.setUnloadBoost(!1), (this.underPressure = !1), (this.lastStepAt = 0);
		}
		handleEmergencyMemory() {
			this.setUnloadBoost(!0),
				(this.underPressure = !0),
				this.reloadChunksIfReady(),
				S.warn(
					`Memory governor: freed session memory after WebGL context loss (settings left unchanged)`,
				),
				$t({
					status: `warning`,
					title: `Recovered from a graphics memory issue`,
					description: `Your browser briefly ran out of GPU memory, so the game had to rebuild its display. Some memory was freed and your graphics settings were left unchanged. If this keeps happening, try lowering graphics quality or closing other tabs.`,
					duration: 12e3,
					isClosable: !0,
				}),
				uM(`emergency_low`, this.game.serverInfo?.serverCategory);
		}
		pollWithMemory(e, t = Date.now()) {
			return this.evaluate(e, t);
		}
		poll() {
			this.evaluate(sat(), Date.now());
		}
		evaluate(e, t) {
			if (
				!this.game.inGame() ||
				(typeof document < `u` && !document.hasFocus())
			)
				return !1;
			let n = oat(e);
			return n == null
				? !1
				: n >= 0.72
					? (this.setUnloadBoost(!0),
						(this.underPressure = !0),
						this.maybeStep(t))
					: (n < 0.55 &&
							this.underPressure &&
							(this.setUnloadBoost(!1), (this.underPressure = !1)),
						!1);
		}
		maybeStep(e) {
			if ((this.lastStepAt > 0 && e - this.lastStepAt < 12e3) || !x2())
				return !1;
			let t = b2();
			if (!t) return !1;
			(this.lastStepAt = e),
				t.changedRenderDistance && this.reloadChunksIfReady();
			let n = t.changedKeys.length ? ` (${t.changedKeys.join(`, `)})` : ``;
			return (
				S.info(`Memory governor: ${t.label}${n}`),
				nn.success(t.label),
				uM(`governor_step`, this.game.serverInfo?.serverCategory),
				!0
			);
		}
		setUnloadBoost(e) {
			this.game.chunkManager?.setUnloadBoost(e);
		}
		reloadChunksIfReady() {
			this.game.chunkRenderManager && this.game.chunkRenderManager.reload();
		}
	},
	G9 = [1, 0.85, 0.7, 0.6, 0.5],
	lat = 0.5,
	uat = 0.4,
	dat = 27,
	fat = 50,
	pat = 8e3,
	mat = 3e4,
	K9 = 2e3,
	hat = 6e3,
	gat = 1.12,
	_at = 5 * 6e4,
	vat = 10 * 6e4,
	yat = 60 * 6e4,
	bat = class {
		level = 0;
		phase = { kind: `watching` };
		windowMs = 0;
		windowFrames = 0;
		settleUntil = 0;
		downBlockedUntil = 0;
		downFailures = 0;
		upBlockedUntil = 0;
		upFailures = 0;
		keptTrials = 0;
		undoneTrials = 0;
		constructor(e = 0) {
			this.level = xat(e);
		}
		get stepIndex() {
			return this.level;
		}
		get trialsKept() {
			return this.keptTrials;
		}
		get trialsUndone() {
			return this.undoneTrials;
		}
		get scale() {
			return G9[this.level];
		}
		reset() {
			(this.level = 0),
				(this.phase = { kind: `watching` }),
				(this.downBlockedUntil = 0),
				(this.downFailures = 0),
				(this.upBlockedUntil = 0),
				(this.upFailures = 0),
				this.clearWindow(0);
		}
		sample(e) {
			if (!e.eligible || e.elapsedMs <= 0)
				return this.clearWindow(e.now + K9), this.level;
			if (e.now < this.settleUntil) return this.level;
			(this.windowMs += e.elapsedMs), (this.windowFrames += e.frames);
			let t = (this.windowFrames * 1e3) / this.windowMs,
				n = e.fpsCap > 0 ? Math.min(dat, e.fpsCap * 0.8) : dat,
				r = e.fpsCap > 0 ? Math.min(fat, e.fpsCap * 0.95) : fat;
			if (this.phase.kind === `trialDown`)
				return this.windowMs < hat
					? this.level
					: (t >= this.phase.baseline * gat
							? ((this.downFailures = 0), this.keptTrials++)
							: (this.level--,
								this.downFailures++,
								this.undoneTrials++,
								(this.downBlockedUntil = e.now + Sat(_at, this.downFailures))),
						(this.phase = { kind: `watching` }),
						this.clearWindow(e.now + K9),
						this.level);
			if (this.phase.kind === `trialUp`)
				return this.windowMs < hat
					? this.level
					: (t < n
							? (this.level++,
								this.upFailures++,
								(this.upBlockedUntil = e.now + Sat(vat, this.upFailures)))
							: (this.upFailures = 0),
						(this.phase = { kind: `watching` }),
						this.clearWindow(e.now + K9),
						this.level);
			if (this.windowMs >= pat && t < n)
				return e.now >= this.downBlockedUntil &&
					this.canStepDown(e.basePixelRatio, e.minPixelRatio ?? 0.5)
					? (this.level++,
						(this.phase = { kind: `trialDown`, baseline: t }),
						this.clearWindow(e.now + K9),
						this.level)
					: (this.clearWindow(0), this.level);
			if (this.windowMs >= mat) {
				if (t >= r && this.level > 0 && e.now >= this.upBlockedUntil)
					return (
						this.level--,
						(this.phase = { kind: `trialUp` }),
						this.clearWindow(e.now + K9),
						this.level
					);
				this.clearWindow(0);
			}
			return this.level;
		}
		canStepDown(e, t) {
			let n = this.level + 1;
			return n >= G9.length ? !1 : e * G9[n] >= t - 1e-9;
		}
		clearWindow(e) {
			(this.windowMs = 0), (this.windowFrames = 0), (this.settleUntil = e);
		}
	};
function xat(e) {
	return !Number.isInteger(e) || e < 0 ? 0 : Math.min(e, G9.length - 1);
}
function Sat(e, t) {
	return Math.min(yat, e * 2 ** Math.max(0, t - 1));
}
var q9 = [`tick`, `render`, `network`, `upload`, `script`, `outside`, `other`],
	Cat = 0.35;
function wat(e) {
	let t = e.gapMs * Cat,
		n = `other`,
		r = t;
	return (
		e.tickMs >= r && ((r = e.tickMs), (n = `tick`)),
		e.frameMs > r && ((r = e.frameMs), (n = `render`)),
		e.networkMs > r && (n = `network`),
		e.uploadBytes >= 65536 && (n === `render` || n === `other`) ? `upload` : n
	);
}
function Tat(e, t, n) {
	let r = 0;
	for (let i of e) {
		let e = Math.min(i.end, n) - Math.max(i.start, t);
		e > 0 && (r += e);
	}
	return r;
}
var Eat = 400,
	Dat = 1200,
	Oat = class {
		counts = q9.map(() => 0);
		tickMs = 0;
		networkMs = 0;
		uploadBytes = 0;
		pending = [];
		spans = [];
		hasScriptTimings;
		constructor(e = !0) {
			this.hasScriptTimings = e && this.observeScripts();
		}
		addTick(e) {
			this.tickMs += e;
		}
		addNetwork(e) {
			this.networkMs += e;
		}
		addUpload(e) {
			this.uploadBytes += e;
		}
		frame(e, t, n, r, i) {
			if (i && t > r) {
				let r = wat({
					gapMs: t,
					tickMs: this.tickMs,
					frameMs: n,
					networkMs: this.networkMs,
					uploadBytes: this.uploadBytes,
				});
				r === `other`
					? this.hasScriptTimings
						? this.pending.length < Eat
							? this.pending.push({ start: e - t, end: e })
							: this.bump(`outside`)
						: this.bump(`other`)
					: this.bump(r);
			}
			(this.tickMs = 0), (this.networkMs = 0), (this.uploadBytes = 0);
		}
		takeReport() {
			this.resolvePending();
			let e = this.counts;
			return (this.counts = q9.map(() => 0)), e.some((e) => e > 0) ? e : null;
		}
		addScriptSpan(e, t) {
			this.spans.length < Dat && this.spans.push({ start: e, end: t });
		}
		bump(e) {
			this.counts[q9.indexOf(e)]++;
		}
		resolvePending() {
			for (let e of this.pending) {
				let t = Tat(this.spans, e.start, e.end);
				this.bump(t >= (e.end - e.start) * 0.35 ? `script` : `outside`);
			}
			(this.pending.length = 0), (this.spans.length = 0);
		}
		observeScripts() {
			try {
				return PerformanceObserver.supportedEntryTypes?.includes(
					`long-animation-frame`,
				)
					? (new PerformanceObserver((e) => {
							for (let t of e.getEntries()) {
								let e = t.scripts;
								if (e)
									for (let t of e)
										this.addScriptSpan(t.startTime, t.startTime + t.duration);
							}
						}).observe({ type: `long-animation-frame`, buffered: !1 }),
						!0)
					: !1;
			} catch {
				return !1;
			}
		}
	},
	kat = 6e4,
	Aat = 8e3;
function jat(e) {
	if (e.length === 0) return { p95Ms: null, longFrameRatio: null };
	let t = Array.from(e).sort((e, t) => e - t),
		n = Math.min(t.length - 1, Math.floor(t.length * 0.95)),
		r = 0;
	for (let t of e) t > 50 && r++;
	return { p95Ms: t[n], longFrameRatio: r / e.length };
}
function Mat(e, t) {
	return Rt(e) ? `chromeos` : t ? `mobile` : `desktop`;
}
var Nat = 20,
	Pat = 3,
	Fat = 4,
	Iat = 10,
	Lat = 5,
	Rat = 12e3,
	zat = 25,
	Bat = 15e3,
	Vat = 50,
	Hat = class e {
		game;
		beginTime = (performance || Date).now();
		prevTime = this.beginTime;
		instantFPS = 0;
		filteredFPS = 0;
		filteredMaxFPS = 0;
		instantPing = 0;
		filteredPing = 0;
		filteredJitter = 0;
		lastPing = -1;
		lastPongAt = 0;
		pongsThisConnection = 0;
		secondsSincePing = 0;
		monitorRefreshRate = null;
		lastFrameFinishedTimestamp = performance.now();
		lastGraphUpdateTimestamp = performance.now();
		framesSinceGraphUpdate = 0;
		frameTimesSinceReport = [];
		lastFrameMs = 0;
		longFrames = new Oat();
		adRequestsReported = 0;
		updates = [];
		mspt = 0;
		logicTime = 0;
		renderTime = 0;
		canvasTime = 0;
		chunkDecodeMsPerSec = 0;
		chunkDecodeMaxMs = 0;
		chunkIngestMsPerSec = 0;
		chunkIngestAvgMs = 0;
		chunkIngestMaxMs = 0;
		otherDecodeMsPerSec = 0;
		chunkDecodeAccumMs = 0;
		chunkIngestAccumMs = 0;
		chunkIngestCountWindow = 0;
		otherDecodeAccumMs = 0;
		decodeWindowStart = (performance || Date).now();
		gpuInfo;
		OSInfo;
		objects = {};
		lowFPSCount = 0;
		dynamicResolution = new bat(
			T.dynamicResolution.value ? T.dynamicResolutionLevel.value : 0,
		);
		reportedTrialsKept = 0;
		reportedTrialsUndone = 0;
		inGameSince = 0;
		suggestedOptimization = !1;
		lastWatchTimestamp = 0;
		static fpsGraphUpdate = null;
		static memoryGraphUpdate = null;
		static tickTimeGraphUpdate = null;
		constructor(e) {
			(this.game = e),
				pc(this, { monitorRefreshRate: Jo, gpuInfo: Jo, OSInfo: Jo }),
				l2().then((e) => (this.gpuInfo = e)),
				_P(this.dynamicResolution.scale),
				T.resolution.onChange(() => {
					this.dynamicResolution.reset(), this.applyDynamicResolutionStep(0);
				}),
				(this.OSInfo = gPe()),
				setInterval(() => {
					this.updateInstantFPS(), this.updateGraphs(), this.updateNetStats();
				}, 300),
				setInterval(() => {
					this.checkRoundTripPing(),
						r$() !== this.adRequestsReported && this.sendAnalyticsUpdate();
				}, 1e3),
				setInterval(() => this.sendAnalyticsUpdate(), 3e4),
				setTimeout(() => this.calculateMonitorRefreshRate(), 8e3);
		}
		calculateMonitorRefreshRate() {
			requestAnimationFrame((e) =>
				requestAnimationFrame((t) => (this.monitorRefreshRate = 1e3 / (t - e))),
			);
		}
		frameFinished() {
			let t = performance.now(),
				n = t - this.lastFrameFinishedTimestamp;
			n <= 0 && (n = 1);
			let r = 1e3 / n;
			(this.lastFrameFinishedTimestamp = t),
				(this.filteredFPS += (r - this.filteredFPS) / Nat),
				(this.lastFrameMs = n);
			let i = this.game.inGame();
			i &&
				this.frameTimesSinceReport.length < Aat &&
				this.frameTimesSinceReport.push(n),
				this.longFrames.frame(
					t,
					n,
					this.logicTime + this.renderTime + this.canvasTime,
					50,
					i && document.visibilityState === `visible`,
				);
			let a = 1e3 / (this.logicTime + this.renderTime + this.canvasTime);
			(this.filteredMaxFPS += (a - this.filteredMaxFPS) / Nat),
				this.framesSinceGraphUpdate++,
				e.tickTimeGraphUpdate && e.tickTimeGraphUpdate(n);
		}
		updateInstantFPS() {
			let e = performance.now(),
				t = e - this.lastGraphUpdateTimestamp;
			(this.lastGraphUpdateTimestamp = e),
				(this.instantFPS = this.framesSinceGraphUpdate / (t / 1e3)),
				this.updateDynamicResolution(e, t, this.framesSinceGraphUpdate),
				(this.framesSinceGraphUpdate = 0),
				!(!this.game.inGame() || !document.hasFocus()) &&
					(e - this.inGameSince < Bat ||
						(this.instantFPS && this.instantFPS < zat && x2()
							? (this.lowFPSCount++,
								this.lowFPSCount > 20 &&
									!this.suggestedOptimization &&
									(this.game.info.menus.open(`optimizationSuggestion`),
									(this.suggestedOptimization = !0)))
							: this.instantFPS &&
								this.instantFPS > 35 &&
								(this.lowFPSCount = 0)));
		}
		updateGraphs() {
			e.fpsGraphUpdate && e.fpsGraphUpdate(this.instantFPS),
				e.memoryGraphUpdate &&
					e.memoryGraphUpdate(performance.memory.usedJSHeapSize / Ke);
		}
		recordPacketDecode(e, t, n) {
			let r = t + n;
			this.longFrames.addNetwork(r),
				e === `CPacketChunkData`
					? ((this.chunkDecodeAccumMs += r),
						r > this.chunkDecodeMaxMs && (this.chunkDecodeMaxMs = r))
					: (this.otherDecodeAccumMs += r);
		}
		recordChunkIngest(e) {
			this.longFrames.addNetwork(e),
				(this.chunkIngestAccumMs += e),
				this.chunkIngestCountWindow++,
				e > this.chunkIngestMaxMs && (this.chunkIngestMaxMs = e);
		}
		updateDynamicResolution(e, t, n) {
			let r = this.game.inGame();
			if (
				(r
					? this.inGameSince === 0 && (this.inGameSince = e)
					: (this.inGameSince = 0),
				!T.dynamicResolution.value)
			) {
				this.dynamicResolution.stepIndex !== 0 &&
					this.dynamicResolution.reset(),
					this.applyDynamicResolutionStep(0);
				return;
			}
			let i = this.dynamicResolution.sample({
				now: e,
				elapsedMs: t,
				frames: n,
				eligible:
					r &&
					e - this.inGameSince >= Bat &&
					document.hasFocus() &&
					document.visibilityState === `visible`,
				basePixelRatio: mP(),
				fpsCap:
					T.maxFramerateMinFrameMs() > 0 ? 1e3 / T.maxFramerateMinFrameMs() : 0,
				minPixelRatio: Q.isMobile ? uat : lat,
			});
			this.applyDynamicResolutionStep(i);
		}
		dynamicResolutionReport() {
			if (!T.dynamicResolution.value) return {};
			let e = this.dynamicResolution.trialsKept,
				t = this.dynamicResolution.trialsUndone,
				n = {
					dynamicResolutionStep: this.dynamicResolution.stepIndex,
					dynamicResolutionTrialsKept: e - this.reportedTrialsKept || void 0,
					dynamicResolutionTrialsUndone:
						t - this.reportedTrialsUndone || void 0,
				};
			return (this.reportedTrialsKept = e), (this.reportedTrialsUndone = t), n;
		}
		applyDynamicResolutionStep(e) {
			_P(G9[e] ?? 1),
				T.dynamicResolutionLevel.value !== e &&
					(T.dynamicResolutionLevel.value = e);
		}
		updateNetStats() {
			let e = performance.now(),
				t = (e - this.decodeWindowStart) / 1e3;
			if (((this.decodeWindowStart = e), !(t <= 0))) {
				if (
					((this.chunkDecodeMsPerSec +=
						(this.chunkDecodeAccumMs / t - this.chunkDecodeMsPerSec) / 2),
					(this.chunkIngestMsPerSec +=
						(this.chunkIngestAccumMs / t - this.chunkIngestMsPerSec) / 2),
					(this.otherDecodeMsPerSec +=
						(this.otherDecodeAccumMs / t - this.otherDecodeMsPerSec) / 2),
					this.chunkIngestCountWindow > 0)
				) {
					let e = this.chunkIngestAccumMs / this.chunkIngestCountWindow;
					this.chunkIngestAvgMs += (e - this.chunkIngestAvgMs) / 2;
				}
				(this.chunkDecodeAccumMs = 0),
					(this.chunkIngestAccumMs = 0),
					(this.otherDecodeAccumMs = 0),
					(this.chunkIngestCountWindow = 0);
			}
		}
		sendAnalyticsUpdate() {
			let e = jat(this.frameTimesSinceReport);
			this.frameTimesSinceReport.length = 0;
			let t = navigator.deviceMemory,
				n = this.gpuInfo?.tier;
			X.sendPacket(
				new MH({
					fps: this.filteredFPS,
					ping: this.filteredPing,
					renderDistance: T.renderDistance.value,
					graphicsPreset: y2() ?? `custom`,
					deviceClass: Mat(navigator.userAgent, Q.isMobile),
					gpuTier: typeof n == `number` ? n : void 0,
					cpuCores: navigator.hardwareConcurrency || void 0,
					deviceMemoryGb: typeof t == `number` ? t : void 0,
					resolutionScale: T.resolution.value,
					renderPixelRatio: yP(),
					frameTimeP95Ms: e.p95Ms ?? void 0,
					longFrameRatio: e.longFrameRatio ?? void 0,
					longFrameCauses: this.longFrames.takeReport() ?? void 0,
					focused:
						document.hasFocus() && document.visibilityState === `visible`,
					...this.dynamicResolutionReport(),
					surface: Ni(),
					adRequests: (this.adRequestsReported = r$()),
				}),
			);
		}
		checkRoundTripPing() {
			Date.now() - this.lastPongAt > Rat && (this.pongsThisConnection = 0),
				!(!(this.pongsThisConnection < Iat) && ++this.secondsSincePing < Lat) &&
					((this.secondsSincePing = 0),
					X.sendPacket(new LH({ time: BigInt(Date.now()) })));
		}
		handleRoundTripPong(e) {
			let t = Date.now() - Number(e.time);
			if (!(t > kat)) {
				if (
					(t <= 0 && (t = 1),
					(this.lastPongAt = Date.now()),
					this.pongsThisConnection++ === 0
						? ((this.filteredPing = t), (this.lastPing = -1))
						: (this.filteredPing += (t - this.filteredPing) / Pat),
					this.lastPing >= 0)
				) {
					let e = Math.abs(t - this.lastPing);
					this.filteredJitter += (e - this.filteredJitter) / Fat;
				}
				(this.lastPing = t),
					(this.mspt = e.mspt),
					(this.game.world.totalTime = e.tick);
			}
		}
		watch() {
			let e = performance.now();
			if (!(e - this.lastWatchTimestamp < Vat)) {
				this.lastWatchTimestamp = e;
				for (let e in this.objects) {
					let t = this.objects[e];
					if (!t) continue;
					let n = t.prev,
						r = t.getValue();
					n !== r && ((t.prev = r), t.rerender());
				}
			}
		}
	},
	Uat = (0, Ei.default)({ tablet: !0, featureDetect: !0 });
function Wat() {
	let e = window.gtag;
	return typeof e == `function` ? e : null;
}
var J9 = (e) => Math.round(e),
	Y9 = new (class {
		initPhases = {};
		joinMarks = {};
		async initPhase(e, t) {
			let n = performance.now();
			try {
				return await t();
			} finally {
				let t = J9(performance.now() - n);
				(this.initPhases[e] = t), S.info(`[load] ${e}: ${t}ms`);
			}
		}
		reportInit(e) {
			this.emit(`game_init`, {
				...this.initPhases,
				total_ms: J9(e),
				...this.context(),
			}),
				(this.initPhases = {});
		}
		reportEnginePrep() {
			this.emit(`engine_prep`, { ...this.initPhases, ...this.context() }),
				(this.initPhases = {});
		}
		reportPageLoad() {
			try {
				let e = performance.getEntriesByType(`navigation`)[0];
				if (!e) return;
				let t = {
						ttfb_ms: J9(e.responseStart),
						html_ms: J9(e.responseEnd - e.responseStart),
						dom_interactive_ms: J9(e.domInteractive),
						dcl_ms: J9(e.domContentLoadedEventEnd),
						load_ms: J9(e.loadEventEnd),
						...this.context(),
					},
					n = performance.getEntriesByName(`first-contentful-paint`)[0];
				n && (t.fcp_ms = J9(n.startTime));
				let r = (e) => {
						let t = performance.getEntriesByName(e, `measure`)[0];
						return t ? J9(t.duration) : void 0;
					},
					i = r(`mb:bundle-import-eval`);
				i != null && (t.import_eval_ms = i);
				let a = r(`mb:blocks-registry`);
				a != null && (t.blocks_registry_ms = a);
				let o = performance
					.getEntriesByType(`resource`)
					.filter((e) => e.initiatorType === `script`);
				o.length &&
					((t.js_transfer_kb = Math.round(
						o.reduce((e, t) => e + (t.transferSize || 0), 0) / 1024,
					)),
					(t.js_decoded_kb = Math.round(
						o.reduce((e, t) => e + (t.decodedBodySize || 0), 0) / 1024,
					)),
					(t.js_files = o.length)),
					this.emit(`page_load`, t);
			} catch (e) {
				S.warn(`loadTelemetry: page_load report failed`, e);
			}
		}
		joinStarted() {
			this.joinMarks = { start: performance.now() };
		}
		joinMark(e) {
			this.joinMarks.start != null && (this.joinMarks[e] = performance.now());
		}
		joinFinished() {
			let e = this.joinMarks;
			if (e.start == null) return;
			let t = performance.now(),
				n = { total_ms: J9(t - e.start), ...this.context() };
			e.authenticating != null &&
				(n.connect_ms = J9(e.authenticating - e.start)),
				e.authenticating != null &&
					e.loading_chunks != null &&
					(n.auth_ms = J9(e.loading_chunks - e.authenticating)),
				e.loading_chunks != null && (n.chunks_ms = J9(t - e.loading_chunks)),
				this.emit(`world_join`, n),
				(this.joinMarks = {});
		}
		context() {
			try {
				return { mobile: Uat, render_distance: T.renderDistance.value };
			} catch {
				return { mobile: Uat };
			}
		}
		emit(e, t) {
			S.info(`[load] ${e}`, t);
			try {
				Wat()?.(`event`, e, t);
			} catch (e) {
				S.warn(`loadTelemetry: gtag report failed`, e);
			}
			try {
				ok({ category: `load`, message: e, level: `info`, data: t });
			} catch {}
		}
	})();
function Gat(e) {
	if (!e || typeof e != `object`) return null;
	let t = e,
		n =
			typeof t.name == `string`
				? t.name
						.replace(/\\[^\\]*\\/g, ``)
						.trim()
						.slice(0, 64)
				: ``;
	if (t.kind === `planet` && typeof t.worldId == `number` && t.worldId > 0)
		return { kind: `planet`, worldId: t.worldId, name: n };
	if (t.kind === `queue` && typeof t.minigameId == `string` && t.minigameId) {
		let e =
			t.config && typeof t.config == `object` && !Array.isArray(t.config)
				? t.config
				: {};
		return { kind: `queue`, minigameId: t.minigameId, config: e, name: n };
	}
	return null;
}
var Kat = [
		`button`,
		`a[href]`,
		`summary`,
		`[role="button"]`,
		`[role="tab"]`,
		`[role="menuitem"]`,
		`[role="menuitemcheckbox"]`,
		`[role="menuitemradio"]`,
		`[role="switch"]`,
		`[role="checkbox"]`,
		`[role="radio"]`,
		`[role="option"]`,
		`[data-click-sound]`,
	].join(`,`),
	qat = `input, textarea, select, [contenteditable=""], [contenteditable="true"]`,
	Jat = `[data-no-click-sound]`,
	Yat = 10;
function Xat(e) {
	return !!(
		e.hasAttribute(`disabled`) ||
		e.getAttribute(`aria-disabled`) === `true` ||
		e.hasAttribute(`data-disabled`)
	);
}
function Zat(e) {
	if (e.button !== 0) return null;
	let t = e.target;
	if (!t || typeof t.closest != `function` || t.closest(qat)) return null;
	let n = t.closest(Kat);
	return !n || Xat(n) || n.closest(Jat) ? null : n;
}
var X9 = null;
function Qat(e) {
	Mr(), (X9 = null);
	let t = Zat(e);
	if (t) {
		if (e.pointerType === `mouse`) {
			Kr();
			return;
		}
		X9 = {
			hit: t,
			x: e.clientX,
			y: e.clientY,
			pointerId: e.pointerId,
			moved: !1,
		};
	}
}
function $at(e) {
	if (!X9 || e.pointerId !== X9.pointerId) return;
	let t = e.clientX - X9.x,
		n = e.clientY - X9.y;
	t * t + n * n > Yat * Yat && (X9.moved = !0);
}
function eot(e) {
	let t = X9;
	(X9 = null),
		!(!t || e.pointerId !== t.pointerId) &&
			(t.moved || (Zat(e) === t.hit && Kr()));
}
function tot(e) {
	X9 && e.pointerId === X9.pointerId && (X9 = null);
}
function not() {
	Mr();
}
var rot = !1;
function iot() {
	rot ||
		typeof document > `u` ||
		((rot = !0),
		document.addEventListener(`pointerdown`, Qat, !0),
		document.addEventListener(`pointermove`, $at, !0),
		document.addEventListener(`pointerup`, eot, !0),
		document.addEventListener(`pointercancel`, tot, !0),
		document.addEventListener(`keydown`, not, !0));
}
var Z9 = r({ Game: () => Q, default: () => $ });
Tp.init();
var Q = class e {
		get player() {
			return Z.game !== this && (Z.game = this), Z;
		}
		get controller() {
			return vJ;
		}
		gameScene;
		world;
		GameSceneClass;
		playerList = new eXe(this);
		unleash;
		cubicBezier = new p$(this);
		resolveAccountLoaded;
		accountLoaded = new Promise((e) => {
			this.resolveAccountLoaded = e;
		});
		markAccountLoaded() {
			this.resolveAccountLoaded();
		}
		chunkRenderManager;
		chunkManager;
		bootPromise = null;
		enginePrepScheduled = !1;
		menuLoad = null;
		static loadingStatus = new iat();
		prevTime = performance.now();
		lastFixedUpdate = performance.now();
		lastRenderTime = 0;
		tickAccumulator = 0;
		lastTickPump = performance.now();
		static MAX_CATCHUP_TICKS = 5;
		static FRAME_CAP_SLACK_MS = 1.5;
		renderLoopErrored = !1;
		static PRE_ENTRY_WARM_CAP_MS = 6e3;
		preEntryWarmStarted = !1;
		preEntryWarmDone = !1;
		chat = new bYe();
		resourceMonitor;
		fpsOptimizer = new rat(this);
		memoryGovernor = new cat(this);
		info = new wDe();
		escapeMenuOpenedAt = 0;
		stopAdLoop = null;
		titleHeartbeatId = null;
		connectionAttempts = 0;
		joinedWithCredential = !1;
		partyFollowFallback = null;
		queueFallback = null;
		queueRequeueAttempts = 0;
		static QUEUE_REQUEUE_MAX_ATTEMPTS = 3;
		planetJoinFallback = null;
		planetJoinRelaunchAttempts = 0;
		static PLANET_RELAUNCH_MAX_ATTEMPTS = 2;
		planetFullRetries = 0;
		static PLANET_FULL_MAX_RETRIES = 3;
		static MINIGAME_PARTY_CAPS = { duels_bridge: 2 };
		connectionEpoch = 0;
		connectingServerId = null;
		lastLivenessProbeAt = 0;
		pendingTransferNotice = null;
		_state = _M.TITLE_SCREEN;
		respawnWaitStartedAt = 0;
		static RESPAWN_WAIT_TIMEOUT_MS = 1e4;
		static RESPAWN_SETTLE_MS = 150;
		static JOIN_CREDENTIAL_REUSE_MS = 3e4;
		enterWorldListeners = new Set();
		pendingAutoCover = null;
		loadedPlanet = null;
		party = new rKe();
		whispers = new eat();
		static isMobile = (0, Ei.default)({ tablet: !0, featureDetect: !0 });
		static get isCrazyGames() {
			return Ai();
		}
		static get isDiscordActivity() {
			return (
				window.location.hostname.includes(`10.120.1.118`) ||
				window.location.hostname.includes(`bloxbattles.io`) ||
				window.location.hostname.includes(`discord`)
			);
		}
		static get isPoki() {
			return (
				window.location.hostname.includes(`poki`) ||
				window.location.hostname.includes(`miniblox.org`)
			);
		}
		static get isPlaygama() {
			return s$.active;
		}
		get state() {
			return this._state;
		}
		set state(t) {
			switch (((this._state = t), (this.info.connectionState = t), t)) {
				case _M.TITLE_SCREEN:
					e.isCrazyGames || (this.joinCodeInFlight ?? Yit(), Z5.syncFromUrl()),
						(this.info.transferNotice = null);
					break;
				case _M.CONNECTING:
					(this.info.statusModal = null),
						(this.info.transferNotice = this.pendingTransferNotice),
						(this.pendingTransferNotice = null),
						this.info.menus.close(`gameSummary`),
						(this.info.lastGameSummary = null),
						(this.info.replayState = null),
						Y9.joinStarted(),
						aB.navigate(`/connecting/Connecting (Attempt 1)`);
					break;
				case _M.RECONNECTING:
					aB.navigate(
						`/connecting/Connecting (Attempt ${this.connectionAttempts + 1})`,
					);
					break;
				case _M.CONNECTION_ERROR:
					this.showStatus(`Unable to connect to server.`, `Connection Error`);
					break;
				case _M.AUTHENTICATING:
					Y9.joinMark(`authenticating`),
						aB.navigate(`/connecting/Authenticating`);
					break;
				case _M.LOADING_CHUNKS:
					Y9.joinMark(`loading_chunks`),
						aB.navigate(`/connecting/Loading Chunks`);
					break;
				case _M.IN_GAME:
					Y9.joinFinished(),
						zi(`world_joined`),
						setTimeout(() => {
							this.state === _M.IN_GAME && zi(`in_world_30s`);
						}, 3e4),
						(this.info.transferNotice = null),
						(this.joinCodeInFlight = null),
						aB.navigate(`/play`),
						e.isCrazyGames || Jit(this.serverInfo?.inviteCode, WX()),
						this.info.menus.close(`messages`),
						this.chat.setChannel(`game`),
						this.enterWorldListeners.forEach((e) => {
							try {
								e();
							} catch (e) {
								S.error(e);
							}
						});
					break;
			}
		}
		onEnterWorld(e) {
			return (
				this.enterWorldListeners.add(e),
				() => this.enterWorldListeners.delete(e)
			);
		}
		scoreboardLines = [];
		scoreboardTitle = ``;
		delta = 0.1;
		constructor() {
			setInterval(() => this.pumpFixedUpdates(), 50),
				setInterval(() => this.fixedUpdateTS(), 50),
				setInterval(() => this.evictUnreferencedSkins(), 6e4),
				(this.resourceMonitor = new Hat(this)),
				XDe();
		}
		boot() {
			return (
				(Z.game = this),
				(this.bootPromise ||= Jr(
					async () => {
						let { bootEngine: e } = await import(`./bootEngine-Cd0U2uSe.js`);
						return { bootEngine: e };
					},
					__vite__mapDeps([54, 2, 1, 3, 4, 5, 0, 47, 55, 56]),
				)
					.then(({ bootEngine: e }) => {
						this.GameSceneClass = e(this);
					})
					.catch((e) => {
						throw ((this.bootPromise = null), e);
					})),
				this.bootPromise
			);
		}
		prepareEngineWhenIdle() {
			this.enginePrepScheduled ||
				((this.enginePrepScheduled = !0), Va(() => void this.prepareEngine()));
		}
		async prepareEngine() {
			await this.menuLoad;
			try {
				await Y9.initPhase(`boot_ms`, () => this.boot());
			} catch (e) {
				S.warn(`Idle engine prewarm failed; will retry on connect.`, e);
				return;
			}
			this.maybeAutoDetectGraphics(),
				dY.resize(),
				this.chunkRenderManager.chunkRenderWorkerManager.prewarm(),
				this.state === _M.TITLE_SCREEN &&
					(await Y9.initPhase(`shaders_ms`, () =>
						cY
							.ensurePrewarmed()
							.catch((e) =>
								S.warn(
									`Shader prewarm failed (will link lazily on first draw)`,
									e,
								),
							),
					)),
				Y9.reportEnginePrep();
		}
		serverInfo = new mJe();
		inGame() {
			return this.state === _M.IN_GAME;
		}
		evictUnreferencedSkins() {
			if (!this.inGame() || !this.world) return;
			let e = Y?.skinManager;
			if (!e) return;
			let t = new Set(),
				n = (e) => {
					e && t.add(e);
				},
				r = (e) => {
					e instanceof pg &&
						(n(e.profile?.cosmetics?.skin), n(e.profile?.cosmetics?.cape)),
						n(e.mesh?.playerHeadSkin);
				};
			n(Z.profile?.cosmetics?.skin),
				n(Z.profile?.cosmetics?.cape),
				this.world.entities.forEach(r);
			for (let e of this.world.entitySpawnQueue) r(e);
			for (let e of this.playerList.playerDataMap.values()) n(e.skin);
			let i = this.gameScene?.tileEntityRenderer?.tileEntityModels;
			if (i) for (let e of i.values()) n(e.skinName);
			for (let e of Z.inventory.HtvaXYjjeMb()) n(e?.data?.skinOwner);
			e.evictUnreferencedSessionSkins(t);
		}
		get currentPlanetId() {
			let e = this.serverInfo.planetWorldId;
			if (e != null) return e;
			let t = this.loadedPlanet;
			return t && t.serverId === this.serverInfo.serverId ? t.worldId : null;
		}
		gameLoopStarted() {
			return this.state >= _M.LOADING_CHUNKS;
		}
		canEnterWorld() {
			if (
				this.chunkRenderManager.getRenderedChunkCount() < 8 ||
				!this.chunkRenderManager.chunkRenderWorkerManager.isWasmReady()
			)
				return !1;
			let e = this.player.pos.x >> 4,
				t = this.player.pos.z >> 4;
			return this.chunkRenderManager.hasChunk(new Mm(e, t));
		}
		beginRespawnWait() {
			(this.info.awaitingRespawn = !0),
				(this.respawnWaitStartedAt = performance.now());
		}
		finishRespawnWait() {
			(this.info.awaitingRespawn = !1), (this.respawnWaitStartedAt = 0), TB();
		}
		sceneWarmedForEntry() {
			if (this.preEntryWarmDone || jP.active) return !0;
			if (!this.preEntryWarmStarted) {
				(this.preEntryWarmStarted = !0),
					(this.info.shaderCompileActive = !0),
					(this.info.shaderCompileProgress = 0);
				let t = () => {
						(this.info.shaderCompileProgress = 1),
							(this.info.shaderCompileActive = !1),
							(this.preEntryWarmDone = !0);
					},
					n = window.setTimeout(t, e.PRE_ENTRY_WARM_CAP_MS);
				cY.warmActiveScene((e) => {
					e > this.info.shaderCompileProgress &&
						(this.info.shaderCompileProgress = e);
				}).finally(() => {
					window.clearTimeout(n), t();
				});
			}
			return !1;
		}
		static isActive(t = !0) {
			return (
				(OP.enabled || e.isMobile) &&
				$.inGame() &&
				!$.chat.showInput &&
				!e.hasMenuOpen() &&
				aB.location == `/play` &&
				(t == 0 ? !0 : !T.f1Mode.value)
			);
		}
		static isChatting() {
			return $.chat.showInput;
		}
		static isEscapeMenuOpen() {
			return $.info.menus.isOpen(`escapeMenu`);
		}
		static hasMenuOpen() {
			return $.info.menus.blocksGameplay;
		}
		static isChatHidden() {
			return $.info.menus.hidesChat;
		}
		async init() {
			S.info(`Miniblox ${it} (${Qe})`);
			let t = Date.now(),
				n = pXe(window.location.pathname);
			n && ((T.language.value = n), E1()),
				pn(T.language.value),
				T.language.onChange((e) => pn(e)),
				n || dXe(),
				e.isCrazyGames ||
					window.addEventListener(`popstate`, () => {
						let e = Kit(window.location.pathname),
							t = this.state === _M.IN_GAME;
						t && this.serverInfo?.inviteCode && !e
							? window.confirm(gee.t(`gui.leaveGameConfirm`))
								? (this.disconnect(), aB.navigate(`/`))
								: window.history.pushState(
										{ joinPushed: !0 },
										``,
										qit(this.serverInfo.inviteCode, WX()),
									)
							: !t && e && this.connectWithCode(e);
					}),
				this.applyAcrylicEffect(T.acrylicEffect.value),
				T.acrylicEffect.onChange((e) => this.applyAcrylicEffect(e)),
				this.applyGuiScale(T.guiScale.value),
				T.guiScale.onChange((e) => this.applyGuiScale(e)),
				(0, Qae.createRoot)(document.getElementById(`react`)).render(
					k.createElement(Uit, { game: this }),
				),
				requestAnimationFrame(() => e.loadingStatus.finish()),
				iot(),
				A1.start(),
				j1.start(),
				fQ.start(),
				(this.unleash = new qJe()),
				tQ.init(),
				(this.menuLoad = Y9.initPhase(`textures_ms`, async () => {
					await Y.ensureMenuTextures(), await tQ.reconcileInitialLoad();
				})),
				Nae(document.createElement(`canvas`)),
				this.prepareEngineWhenIdle(),
				this.loadAudioWhenReady();
			let r = Date.now() - t;
			S.info(`Initialized game in ` + r + `ms`),
				Y9.reportInit(r),
				zi(`title_ready`),
				dY.resize(),
				Y.preloadWorldAssetsWhenIdle(),
				this.startRecurringAdLoop(),
				this.startTitleHeartbeatLoop();
		}
		applyAcrylicEffect(e) {
			document.documentElement.classList.toggle(`no-acrylic`, !e);
		}
		applyGuiScale(e) {
			let t = String(e / 100);
			document.documentElement.style.getPropertyValue(`--gui-scale`) !== t &&
				document.documentElement.style.setProperty(`--gui-scale`, t);
		}
		loadAudioWhenReady() {
			let e = !1,
				t = () => {
					e ||
						((e = !0),
						window.removeEventListener(`pointerdown`, t),
						window.removeEventListener(`keydown`, t),
						window.removeEventListener(`touchstart`, t),
						kt.loadMenuSounds(),
						kt.startMusic());
				};
			window.addEventListener(`pointerdown`, t),
				window.addEventListener(`keydown`, t),
				window.addEventListener(`touchstart`, t),
				typeof window.requestIdleCallback == `function`
					? window.requestIdleCallback(() => kt.loadMenuSounds(), {
							timeout: 3e3,
						})
					: setTimeout(() => kt.loadMenuSounds(), 3e3);
		}
		async maybeAutoDetectGraphics() {
			if (
				(HQe(),
				UQe(),
				WQe(),
				GQe() && S.info(`Backdrop blur switched off for a constrained device`),
				!T.graphicsAutoDetected.value)
			) {
				if (!KQe()) {
					T.graphicsAutoDetected.value = !0;
					return;
				}
				try {
					let e = await S2();
					_2(e),
						e === `low` && (T.acrylicEffect.value = !1),
						(T.graphicsAutoDetected.value = !0),
						S.info(`Auto-detected graphics preset: ${e}`);
				} catch (e) {
					S.warn(`Graphics auto-detect failed`, e);
				}
			}
		}
		fixedUpdateTS() {
			e.loadingStatus.loaded || e.loadingStatus.updateProgressBar();
		}
		updateFrame = () => this.update();
		update() {
			this.renderLoopErrored,
				this.gameLoopStarted() && requestAnimationFrame(this.updateFrame);
			try {
				let t = performance.now(),
					n = T.maxFramerateMinFrameMs();
				if (n > 0 && t - this.lastRenderTime < n - e.FRAME_CAP_SLACK_MS) {
					this.pumpFixedUpdates();
					return;
				}
				(this.lastRenderTime =
					n > 0 ? Math.max(this.lastRenderTime + n, t - n) : t),
					(this.delta = Math.min((t - this.prevTime) / 1e3, 0.1)),
					(this.prevTime = t),
					this.pumpFixedUpdates();
				let r = Math.min(this.tickAccumulator / 50, 1),
					i = performance.now();
				if (
					(oW.measure(`frame`, `player.update`, () =>
						Z.fXMsURxOlhfY(this.delta),
					),
					oW.measure(`frame`, `entities.render`, () => HL.UoXViKbODSgOVP()),
					jP.active ||
						(oW.measure(`frame`, `tileEntities.render`, () =>
							this.gameScene.tileEntityRenderer.renderTileEntities(),
						),
						oW.measure(`frame`, `particles.render`, () =>
							this.gameScene.effectRenderer.renderParticles(Z, r),
						)),
					this.gameLoopStarted() &&
						(oW.measure(`frame`, `chunkManager.update`, () =>
							this.chunkManager.fixedUpdate(),
						),
						!this.inGame() &&
							this.canEnterWorld() &&
							this.sceneWarmedForEntry() &&
							((this.state = _M.IN_GAME),
							(aB.location === `/` || aB.location.includes(`infoscreen`)) &&
								aB.navigate(`/play`),
							S.info(
								`Successfully joined game ${this.serverInfo.serverId} ${this.serverInfo.serverVersion}`,
							),
							hZ.clear(),
							ZDe(() => this.serverInfo?.serverCategory),
							TB()),
						this.inGame() && this.info.awaitingRespawn))
				) {
					let t = performance.now() - this.respawnWaitStartedAt;
					(t > e.RESPAWN_WAIT_TIMEOUT_MS ||
						(t >= e.RESPAWN_SETTLE_MS && this.canEnterWorld())) &&
						this.finishRespawnWait();
				}
				this.gameScene.camera
					.getWorldQuaternion(this.gameScene.axesHelper.quaternion)
					.invert(),
					(this.resourceMonitor.logicTime = performance.now() - i);
				let a = performance.now();
				oW.measure(`frame`, `scene.update`, () => this.gameScene.update()),
					oW.measure(`frame`, `master.render`, () =>
						jP.active ? jP.frame() : cY.render(),
					),
					(this.resourceMonitor.renderTime = performance.now() - a);
				let o = performance.now();
				oW.measure(`frame`, `gui.update`, () => dY.update()),
					(this.resourceMonitor.canvasTime = performance.now() - o),
					oW.frame(),
					this.resourceMonitor.frameFinished();
			} catch (e) {
				if (!this.renderLoopErrored) throw ((this.renderLoopErrored = !0), e);
			}
		}
		pumpFixedUpdates() {
			let t = performance.now();
			(this.tickAccumulator += t - this.lastTickPump), (this.lastTickPump = t);
			let n = e.MAX_CATCHUP_TICKS * 50;
			for (
				this.tickAccumulator > n && (this.tickAccumulator = n);
				this.tickAccumulator >= 50;
			)
				(this.tickAccumulator -= 50), this.fixedUpdate();
		}
		fixedUpdate() {
			(this.lastFixedUpdate = performance.now()),
				this.inGame() &&
					(oW.measure(`tick`, `texture`, () => Y.fixedUpdate()),
					oW.measure(`tick`, `player`, () => Z.fixedUpdate()),
					oW.measure(`tick`, `entities`, () => HL.fixedUpdate()),
					oW.measure(`tick`, `world.updateEntities`, () =>
						this.world.updateEntities(),
					),
					oW.measure(`tick`, `world.update`, () => this.world.update()),
					oW.measure(`tick`, `world.barrierParticles`, () =>
						this.world.displayBarrierParticles(
							Math.floor(Z.pos.x),
							Math.floor(Z.pos.y),
							Math.floor(Z.pos.z),
						),
					),
					oW.measure(`tick`, `particles.update`, () =>
						this.gameScene.effectRenderer.updateEffects(),
					),
					oW.measure(`tick`, `playerEffects`, () => {
						let e = T.otherPlayerEffects.value;
						for (let t of this.world.playersIterator())
							t.id !== Z.id && t.effects.update(!0, e);
					}),
					oW.tick(),
					this.resourceMonitor.longFrames.addTick(
						performance.now() - this.lastFixedUpdate,
					));
		}
		requestQueue() {
			S.info(`Requesting queue`), X.sendPacket(new Bw());
		}
		async queue(t, n, r = !1) {
			if (
				(S.info(
					`Queueing for minigame ${t} with config ${JSON.stringify(n)}${r ? ` (re-queue)` : ``}`,
				),
				zi(`play_clicked`),
				!r && this.party.inParty && this.party.isLeader)
			) {
				let n = e.MINIGAME_PARTY_CAPS[t];
				if (n != null && this.party.members.length > n) {
					nn.showError(
						`This game fits ${n} players — only a party of ${n} can queue it together. Slim the party down or pick another game.`,
					);
					return;
				}
			}
			r || (this.queueRequeueAttempts = 0),
				await Promise.race([
					this.accountLoaded,
					new Promise((e) => setTimeout(e, 5e3)),
				]),
				await this.cubicBezier.playVideoAd(!0),
				zi(`ad_gate_done`);
			let i = this.connectionEpoch;
			aB.navigate(`/connecting/Finding a server`),
				aB.getInfo(),
				We.publicRequest(`/launch/queue_minigame`, {
					clientVersion: it,
					minigameId: t,
					minigameConfig: n,
					partyCode:
						this.party.inParty && this.party.members.length >= 2
							? this.party.code
							: void 0,
				})
					.then((e) => {
						this.connectionEpoch === i &&
							(e.isClientOutOfDate && this.tryUpdateClient(e.serverId),
							this.connect(e.serverId, !1, !0, {
								minigame: { minigameId: t, minigameConfig: n },
							}));
					})
					.catch((e) => {
						Q8(),
							!this.maybeShowBanStatus(e) &&
								(nn.showError(e),
								this.inGame() ? aB.navigate(`/play`) : aB.navigate(`/`));
					});
		}
		async resolveInviteCode(e) {
			return (await this.resolveInvite(e)).serverId;
		}
		async resolveInvite(e) {
			let t = await We.publicRequest(`/launch/invite_code`, {
				code: e,
				surface: Ni(),
				device: Mi ? `mobile` : `desktop`,
			});
			return { serverId: t.serverId ?? null, fallback: Gat(t.fallback) };
		}
		followInviteFallback(e) {
			$t({
				title: `That game ended. Taking you to${(e.name ? ` ${e.name}` : ``) || ` a new game`}…`,
				status: `info`,
				position: `top-right`,
			}),
				e.kind === `planet`
					? this.joinPlanet(e.worldId)
					: this.queue(e.minigameId, e.config);
		}
		joinCodeInFlight = null;
		connectWithCode(e) {
			this.joinCodeInFlight = e;
			let t = this.connectionEpoch;
			this.resolveInvite(e)
				.then(({ serverId: n, fallback: r }) => {
					if (this.connectionEpoch === t)
						if (n != null) {
							S.info(`Code ${e} converted to id ${n}`), this.connect(n);
							return;
						} else
							r == null
								? this.showStatus(
										`This invite link has either expired or does not exist :(`,
										`Invite Link`,
									)
								: (S.info(
										`Code ${e} expired; following it to ${r.kind} ${r.name}`,
									),
									this.followInviteFallback(r));
				})
				.catch((e) => {
					let t =
						typeof e == `string`
							? e
							: `An error has occurred. Please try again later.`;
					this.showStatus(t, `Error`);
				});
		}
		tryUpdateClient(e) {
			let t = `last_client_update_timestamp`,
				n = parseInt(localStorage.getItem(t) ?? `0`);
			Date.now() - n < 3e4
				? S.error(
						`Not updating client because it was already recently updated at ${n}`,
					)
				: (S.info(`Refreshing page to update client`),
					localStorage.setItem(t, Date.now().toString()),
					(window.onbeforeunload = null),
					window.location.replace(`/?connect=${e}`));
		}
		async connect(t, n = !1, r = !1, i = {}) {
			let a = i.minigame ?? null;
			zi(`play_clicked`);
			let o = kt.loadGameSounds();
			kt.isGameSoundsLoading() &&
				(this.info.beginGameAudioLoad(),
				o.finally(() => this.info.endGameAudioLoad())),
				(this.partyFollowFallback = null),
				(this.queueFallback = null),
				(this.planetJoinFallback = null);
			let s = E6e();
			r ||
				(await Promise.race([
					this.accountLoaded,
					new Promise((e) => setTimeout(e, 5e3)),
				]),
				await this.cubicBezier.playVideoAd(!0)),
				zi(`ad_gate_done`);
			try {
				await this.boot();
			} catch (e) {
				if (e instanceof EJ) {
					vO(e),
						S.error(`Engine boot failed: no WebGL context.`, e),
						this.showStatus(FHe, PHe);
					return;
				}
				throw e;
			}
			dY.resize(),
				this.chunkRenderManager.chunkRenderWorkerManager.prewarm(),
				await Y.ensureWorldAssets(),
				QYe(),
				this.party.inParty && this.party.isLeader && this.party.joinGame(t, a);
			let c = e.isDiscordActivity
					? `https://966152754886225980.discordsays.com`
					: `https://${t}.servers.${l}`,
				u = n ? t : c;
			if ((u.includes(`local`) && (u = Ye), this.state >= _M.CONNECTING)) {
				this.disconnect();
				let e = Date.now() + 4e3;
				for (; this.state !== _M.TITLE_SCREEN && Date.now() < e; )
					await new Promise((e) => setTimeout(e, 50));
			}
			if (this.state != _M.TITLE_SCREEN) return;
			(this.connectionAttempts = 0),
				(this.preEntryWarmStarted = !1),
				(this.preEntryWarmDone = !1),
				(this.state = _M.CONNECTING),
				(this.connectingServerId = n || e.isDiscordActivity ? null : t),
				(this.lastLivenessProbeAt = 0),
				i.partyFollow && a
					? (this.partyFollowFallback = a)
					: a && e.isRequeueableQueue(a) && (this.queueFallback = a),
				i.planet != null &&
					((this.planetJoinFallback = { worldId: i.planet.worldId }),
					i.planet.relaunch || (this.planetJoinRelaunchAttempts = 0),
					i.planet.fullRetry || (this.planetFullRetries = 0));
			let d = Date.now(),
				f = We.gameJoinCredential();
			MXe(!e.isDiscordActivity),
				S.info(`Connecting to ${t} at ${u}`),
				X.setUrl(
					u,
					e.isDiscordActivity ? `/.proxy/servers/${t}/socket.io` : void 0,
				),
				NQe(this),
				(X.forcedResyncHandler = (e) =>
					this.rejoinAfterDecodeDesync(e, t, n, i)),
				X.once(`connect`, async () => {
					S.info(`Socket connected with id: ${X.socket.id}. Authenticating...`),
						iM(`ok`),
						(this.state = _M.AUTHENTICATING);
					let t =
						Date.now() - d < e.JOIN_CREDENTIAL_REUSE_MS
							? await f
							: await We.gameJoinCredential();
					(this.joinedWithCredential = !!t),
						X.sendPacket(
							new kae({
								requestedUuid: t ? void 0 : xa(),
								session: t,
								hydration: localStorage.getItem(`hydration`) ?? `0`,
								prefetch: localStorage.getItem(`px_seg`) ?? void 0,
								metricsId: localStorage.getItem(`metrics_id`) ?? ``,
								clientVersion: it,
								language: T.language.value,
							}),
						);
				}),
				X.once(`CPacketJoinGame`, (n) => {
					if (!n.canConnect) {
						if (
							(this.disconnect(),
							(this.state = _M.TITLE_SCREEN),
							(!(
								n.errorMessage?.includes(`banned`) ||
								n.errorMessage?.includes(`Invalid login session`) ||
								n.errorMessage?.includes(`logged into an account`)
							) &&
								this.tryPartyFollowFallback()) ||
								((this.partyFollowFallback = null),
								n.serverFull && this.tryQueueRequeue()) ||
								((this.queueFallback = null),
								n.serverFull && this.tryPlanetFullRetry()))
						)
							return;
						(this.planetJoinFallback = null),
							this.maybeShowBanStatus(n.errorMessage) ||
								(aB.location != `/` && aB.navigate(`/`),
								$t({ title: n.errorMessage, status: `error` })),
							n.errorMessage?.includes(`Invalid login session`) &&
								localStorage.removeItem(pe);
						return;
					}
					(this.partyFollowFallback = null),
						(this.queueFallback = null),
						(this.planetJoinFallback = null),
						(this.info.scriptData = null),
						(this.info.pendingScriptUi = null);
					let r = (0, qj.default)(it),
						i = (0, qj.default)(n.serverInfo?.serverVersion);
					if (
						r != null &&
						i != null &&
						(((0, Gj.default)(r) < (0, Gj.default)(i) ||
							(0, Kj.default)(r) < (0, Kj.default)(i)) &&
							this.tryUpdateClient(t),
						(0, Gj.default)(r) > (0, Gj.default)(i) ||
							(0, Kj.default)(r) > (0, Kj.default)(i))
					) {
						$t({
							title: `This server is running an outdated version of Miniblox. Please try joining another server.`,
							status: `error`,
						}),
							this.disconnect();
						return;
					}
					this.serverInfo.handlePacket(n.serverInfo);
					let a = VQe({
						category: this.serverInfo.serverCategory,
						isMobile: e.isMobile,
						isChromeOS: Rt(navigator.userAgent),
					});
					a.changed &&
						S.info(
							`Heavy-world mobile graphics clamp: ${a.changedKeys.join(`, `)}`,
						),
						(Z.doEntityCollision = n.enablePlayerCollision ?? !0),
						Z.profile.uuid == `` && (Z.profile.uuid = n.uuid),
						Z.init(X.id, n),
						this.chunkManager?.warmCache(),
						(this.GameSceneClass.tick = Vw(n.tick ?? 0)),
						(this.world.totalTime = n.tick ?? 0),
						(this.world.worldTime = n.tick ?? 0),
						(this.world.spawnPoint = n.spawnPoint
							? new I(n.spawnPoint.x, n.spawnPoint.y, n.spawnPoint.z)
							: null),
						(this.state = _M.LOADING_CHUNKS),
						D6e(s, this.serverInfo.serverName),
						B9e(this.currentPlanetId, this.serverInfo.serverName),
						ete(),
						OGe(this.currentPlanetId),
						EGe(this.serverInfo.serverCategory),
						this.update(),
						this.startRecurringAdLoop(p$.firstLoopAdDelayMs()),
						qX(this);
				}),
				X.connect();
		}
		connectToPartyGame(e, t, n) {
			let r = t ? { minigameId: t, minigameConfig: n ?? {} } : null;
			this.connect(e, !1, !1, { minigame: r, partyFollow: !0 });
		}
		tryPartyFollowFallback() {
			let e = this.partyFollowFallback;
			return e
				? ((this.partyFollowFallback = null),
					S.info(
						`Party follow-connect failed; re-queueing gamemode ${e.minigameId}`,
					),
					$t({
						title: `Couldn't join your party's server — finding another...`,
						status: `info`,
					}),
					this.queue(e.minigameId, e.minigameConfig),
					!0)
				: !1;
		}
		static isRequeueableQueue(e) {
			return !(
				(e.minigameId === `survival` || e.minigameId === `creative`) &&
				e.minigameConfig?.map
			);
		}
		tryQueueRequeue() {
			let t = this.queueFallback;
			return t
				? this.queueRequeueAttempts >= e.QUEUE_REQUEUE_MAX_ATTEMPTS
					? ((this.queueFallback = null),
						S.info(
							`Server full; giving up re-queueing ${t.minigameId} after ${this.queueRequeueAttempts} attempts`,
						),
						!1)
					: (this.queueRequeueAttempts++,
						S.info(
							`Server full; re-queueing ${t.minigameId} (attempt ${this.queueRequeueAttempts}/${e.QUEUE_REQUEUE_MAX_ATTEMPTS})`,
						),
						this.queue(t.minigameId, t.minigameConfig, !0),
						!0)
				: !1;
		}
		canPlanetJoinFallback() {
			return (
				this.planetJoinFallback != null &&
				this.planetJoinRelaunchAttempts < e.PLANET_RELAUNCH_MAX_ATTEMPTS
			);
		}
		tryPlanetFullRetry() {
			let t = this.planetJoinFallback;
			return t == null || this.planetFullRetries >= e.PLANET_FULL_MAX_RETRIES
				? !1
				: ((this.planetJoinFallback = null),
					this.planetFullRetries++,
					S.info(
						`Planet ${t.worldId} is full; asking for an overflow copy (attempt ${this.planetFullRetries}/${e.PLANET_FULL_MAX_RETRIES})`,
					),
					this.joinPlanet(t.worldId, !0, !0),
					!0);
		}
		tryPlanetJoinFallback() {
			let t = this.planetJoinFallback;
			return (
				(this.planetJoinFallback = null),
				t == null
					? !1
					: this.planetJoinRelaunchAttempts >= e.PLANET_RELAUNCH_MAX_ATTEMPTS
						? (S.info(
								`Planet ${t.worldId} server unreachable; giving up after ${this.planetJoinRelaunchAttempts} relaunches`,
							),
							!1)
						: (this.planetJoinRelaunchAttempts++,
							S.info(
								`Planet server gone; relaunching planet ${t.worldId} via /planets/join (attempt ${this.planetJoinRelaunchAttempts}/${e.PLANET_RELAUNCH_MAX_ATTEMPTS})`,
							),
							$t({
								title: `That planet's server had shut down — starting it back up...`,
								status: `info`,
							}),
							this.joinPlanet(t.worldId, !0),
							!0)
			);
		}
		showStatus(e, t = `Disconnected`) {
			(this.info.statusModal = {
				title: t,
				message: e,
				retryJoinCode: this.joinCodeInFlight,
			}),
				(this.joinCodeInFlight = null),
				aB.navigate(`/`);
		}
		maybeShowBanStatus(e) {
			let t = typeof e == `string` ? e : e instanceof Error ? e.message : null;
			return t == null || !t.includes(`banned`)
				? !1
				: (this.showStatus(t, `Banned`), !0);
		}
		disconnect(e) {
			X.disconnect(e ?? null);
		}
		decodeResyncRejoins = [];
		rejoinAfterDecodeDesync(e, t, n, r) {
			let i = Date.now();
			if (
				((this.decodeResyncRejoins = this.decodeResyncRejoins.filter(
					(e) => i - e < 12e4,
				)),
				this.decodeResyncRejoins.length >= 2)
			) {
				S.error(
					`decode resync (${e}) again after ${this.decodeResyncRejoins.length} rejoins; giving up`,
				),
					this.disconnect(`Connection to the server was lost
Reason: decode error`);
				return;
			}
			this.decodeResyncRejoins.push(i),
				S.warn(`decode resync (${e}); rejoining ${t} with plain frames`),
				yO(`decode resync rejoin`, {
					level: `warning`,
					tags: { decode_resync_reason: e },
				}),
				(X.plainFrames = !0),
				aB.navigate(`/infoscreen/Loading...`),
				this.disconnect(),
				this.connect(t, n, !0, {
					...r,
					planet: r?.planet ? { ...r.planet, relaunch: !0 } : r?.planet,
				});
		}
		cancelConnection() {
			this.abortConnection(null);
		}
		abortConnection(e) {
			let t = X.socket?.connected ?? !1;
			X.disconnect(e), t || this.onSocketDisconnect(e);
		}
		static LIVENESS_PROBE_MIN_INTERVAL_MS = 2500;
		async probeConnectingServerLiveness() {
			let t = this.connectingServerId;
			if (
				t == null ||
				(this.state !== _M.CONNECTING && this.state !== _M.RECONNECTING)
			)
				return;
			let n = Date.now();
			if (n - this.lastLivenessProbeAt < e.LIVENESS_PROBE_MIN_INTERVAL_MS)
				return;
			this.lastLivenessProbeAt = n;
			let r = this.connectionEpoch,
				i;
			try {
				i = (
					await We.publicRequest(
						`/servers/status`,
						{ serverId: t },
						void 0,
						We.optionalAuthToken(),
					)
				).live;
			} catch {
				return;
			}
			if (this.connectionEpoch !== r || this.connectingServerId !== t || i)
				return;
			S.info(
				`Liveness probe: server ${t} is no longer running; aborting reconnect.`,
			);
			let a = this.canPlanetJoinFallback();
			this.abortConnection(
				a ? null : `Couldn't connect — this server has shut down.`,
			),
				a && this.tryPlanetJoinFallback();
		}
		startRecurringAdLoop(e) {
			this.stopAdLoop?.(),
				(this.stopAdLoop = sYe(
					() => {
						this.cubicBezier.playVideoAd(!1, !1, !0);
					},
					p$.loopPeriodMs(),
					e,
				));
		}
		static TITLE_HEARTBEAT_MS = 25e3;
		startTitleHeartbeatLoop() {
			clearInterval(this.titleHeartbeatId);
			let t = () => {
				this.state === _M.TITLE_SCREEN &&
					BDe(localStorage.getItem(`metrics_id`) ?? ``);
			};
			t(), (this.titleHeartbeatId = setInterval(t, e.TITLE_HEARTBEAT_MS));
		}
		onSocketDisconnect(t) {
			hZ.noteLeft(
				this.serverInfo.serverId,
				this.serverInfo.serverCategory,
				this.info.gamemode,
			),
				this.connectionEpoch++,
				Q8(),
				DGe(),
				TGe(),
				al(),
				ml.reset(),
				V9e(),
				tte(),
				(window.onbeforeunload = null),
				EB(),
				gM(),
				this.fpsOptimizer.stop(),
				this.memoryGovernor.resetSession(),
				vJ.reset(),
				Z.reset(),
				Z.inventory.clear(),
				Z.activePotionsMap.clear(),
				Z.mountEntity(null),
				Z.pos.set(0, 0, 0),
				this.chunkManager?.clear(),
				this.chunkRenderManager?.clear(),
				this.world?.clear(),
				this.gameScene?.clear(),
				this.playerList.clear(),
				Y?.skinManager?.clearSessionSkins(),
				SAe(),
				nXe(),
				T.preserveChatLog.value || this.chat.clear(),
				this.chat.resetAutoComplete(),
				nn.dismissAll(),
				(this.info.scoreboard = null),
				(this.info.awaitingRespawn = !1),
				(this.respawnWaitStartedAt = 0),
				(this.serverInfo.serverId = null),
				(this.connectingServerId = null),
				this.info.menus.closeMany([
					`escapeMenu`,
					`inventory`,
					`manageServer`,
					`settings`,
					`social`,
					`messages`,
					`plotsDashboard`,
					`guide`,
				]),
				(this.info.inPlotsWorld = !1),
				(this.info.plotsData = null),
				(this.info.guideData = null),
				t ?? (this.joinCodeInFlight = null),
				(this.state = _M.TITLE_SCREEN),
				this.party.inParty && this.party.isLeader && this.party.leaveGame(),
				qX(this),
				t == null
					? (aB.navigate(`/`),
						e.isCrazyGames && this.cubicBezier.playVideoAd(!0))
					: this.showStatus(t);
		}
		static isFullscreen() {
			return document.fullscreenElement != null;
		}
		static maybeAutoFullscreen() {
			document.fullscreenEnabled &&
				!e.isCrazyGames &&
				T.autoFullscreen.value &&
				e.enterFullscreen();
		}
		static enterFullscreen() {
			let t = document.documentElement,
				n = t.requestFullscreen ?? t.webkitRequestFullscreen,
				r = Promise.resolve(n?.call(t)).catch(() => {});
			if (e.isMobile) {
				let e = screen.orientation;
				typeof e?.lock == `function` &&
					r.then(() => e.lock(`landscape-primary`)).catch(() => {});
			}
		}
		static exitFullscreen() {
			let e = screen.orientation;
			if (typeof e?.unlock == `function`)
				try {
					e.unlock();
				} catch {}
			if (document.fullscreenElement) {
				let e = document.exitFullscreen ?? document.webkitExitFullscreen;
				Promise.resolve(e?.call(document)).catch(() => {});
			}
		}
		unfocus() {
			(aB.handleEscape() && !$.inGame()) ||
				(Z.sleeping && X.sendPacket(new zw({ id: Z.id, stopSleeping: !0 })),
				this.chat.showInput
					? this.chat.closeInput()
					: this.info.menus.isOpen(`inventory`)
						? Z.closeScreen()
						: e.isActive()
							? EB()
							: this.info.menus.isOpen(`escapeMenu`) &&
								Date.now() - this.escapeMenuOpenedAt > 250 &&
								((this.info.returningToGame = !0), TB()));
		}
		resume() {
			NX.resume(), s$.sendMessage(`level_resumed`);
		}
		pause() {
			(typeof document < `u` && !document.hasFocus()) ||
				(NX.pause(), s$.sendMessage(`level_paused`));
		}
		async joinPlanet(e, t = !1, n = !1) {
			let r = this.connectionEpoch;
			aB.navigate(`/connecting/Warping to planet`);
			try {
				let i = await We.publicRequest(
					`/planets/join`,
					n ? { worldId: e, full: !0 } : { worldId: e },
					void 0,
					We.optionalAuthToken(),
				);
				if (n && i.full === !0) {
					nn.showError(`Server is full. Please try joining later.`),
						aB.navigate(`/`);
					return;
				}
				if (this.connectionEpoch !== r) return;
				let a = () => {
					this.connectionEpoch === r &&
						this.connect(i.serverId, !1, !1, {
							planet: { worldId: e, relaunch: t, fullRetry: n },
						});
				};
				i.alreadyLive ? a() : setTimeout(a, 2e3);
			} catch (e) {
				if ((S.error(e), Q8(), this.maybeShowBanStatus(e))) return;
				nn.showError(
					typeof e == `string`
						? e
						: `Couldn't open this planet. Please try again later.`,
				),
					aB.navigate(`/`);
			}
		}
		async loadPlanet(e, t, n = () => {}) {
			let r = this.connectionEpoch;
			try {
				let i = await We.userRequest(
					`/planets/load_world`,
					{ worldId: e, accessControl: t },
					n,
				);
				if (this.connectionEpoch !== r) return;
				n(!0);
				let a = () => {
					if (this.connectionEpoch !== r) {
						n(!1);
						return;
					}
					let t = { worldId: e, serverId: i.serverId };
					($.pendingAutoCover = t),
						($.loadedPlanet = t),
						$.connect(i.serverId, !1, !1, { planet: { worldId: e } }),
						n(!1);
				};
				i.alreadyLive ? a() : setTimeout(a, 2e3);
			} catch (e) {
				if ((S.error(e), Q8(), this.maybeShowBanStatus(e))) return;
				nn.showError(
					`There are currently no servers available for your planet. Please try again later.`,
				),
					aB.navigate(`/`);
			}
		}
	},
	$ = new Q();
(Jj._currentValue = $), (Jj._currentValue2 = $);
function aot(e) {
	try {
		return typeof e != `object` || !e
			? String(e)
			: JSON.stringify(e).slice(0, 500);
	} catch {
		return Object.prototype.toString.call(e);
	}
}
var oot = [
	/https:\/\/cdn\.doubleverify\.com\/.*/,
	/https:\/\/js\.ad-score\.com\/.*/,
	/https:\/\/acdn\.adnxs-simple\.com\/.*/,
	/https:\/\/imasdk\.googleapis\.com\/.*/,
	/https:\/\/s0\.2mdn\.net\/.*/,
	/https:\/\/pagead2\.googlesyndication\.com\/.*/,
	/https:\/\/api\.adinplay\.com\/.*/,
	/https:\/\/.*\.venatusmedia\.com\/.*/,
	/https:\/\/.*\.amazon-adsystem\.com\/.*/,
	/https:\/\/sdk\.crazygames\.com\/.*/,
	`https://cdn.spotxcdn.com/integration/instreamadbroker/v1/instreamadbroker.js`,
	`https://securepubads.g.doubleclick.net/tag/js/gpt.js`,
];
function Q9(e) {
	return e
		? oot.some((t) => (typeof t == `string` ? e.includes(t) : t.test(e)))
		: !1;
}
var sot = [
	`Load failed`,
	`Failed to fetch`,
	`NetworkError when attempting to fetch resource.`,
	`cancelled`,
];
function cot(e) {
	try {
		let t = e.exception?.values ?? [];
		return t.length === 0
			? !1
			: t.every((e) => {
					if (
						e.type !== `TypeError` ||
						e.mechanism?.type !== `onunhandledrejection`
					)
						return !1;
					let t = (e.value ?? ``).trim();
					return sot.some((e) => e.toLowerCase() === t.toLowerCase())
						? (e.stacktrace?.frames?.length ?? 0) === 0
						: !1;
				});
	} catch {
		return !1;
	}
}
function lot(e) {
	try {
		let t = e.exception?.values ?? [];
		return t.length === 0
			? !1
			: t.every(
					(e) =>
						e.mechanism?.type === `onunhandledrejection` &&
						w6({ name: e.type, message: e.value }),
				);
	} catch {
		return !1;
	}
}
function uot(e) {
	try {
		for (let t of e.exception?.values ?? [])
			for (let e of t.stacktrace?.frames ?? []) if (Q9(e.filename)) return !0;
	} catch {}
	return !1;
}
function dot(e) {
	try {
		for (let t of e.breadcrumbs ?? []) {
			let e = t.data?.url;
			if (typeof e == `string` && Q9(e)) return !0;
		}
	} catch {}
	return !1;
}
function fot(e) {
	return !e || Q9(e)
		? !1
		: e.startsWith(`data:`) || !/^[a-z]+:\/\//i.test(e)
			? !0
			: /(^|\/\/|\.)miniblox\.io\b|\.pages\.dev\b|\.servers\.miniblox\.io\b/i.test(
					e,
				);
}
function pot(e, t) {
	try {
		let n = e.exception?.values ?? [];
		return n.length === 0
			? !1
			: t?.originalException === null
				? n.every((e) => e.mechanism?.type === `onunhandledrejection`)
				: n.every(
						(e) =>
							e.mechanism?.type === `onunhandledrejection` &&
							(e.value ?? ``).trim() ===
								`Non-Error promise rejection captured with value: null`,
					);
	} catch {
		return !1;
	}
}
function mot(e) {
	try {
		return uot(e) || dot(e)
			? !1
			: (e.breadcrumbs ?? []).some((e) =>
					e.category !== `xhr` && e.category !== `fetch`
						? !1
						: fot(e.data?.url),
				);
	} catch {
		return !1;
	}
}
function hot(e) {
	try {
		return (e.breadcrumbs ?? [])
			.slice(-8)
			.map((e) => {
				let t = e.data?.url,
					n = typeof t == `string` ? t : (e.message ?? ``);
				return `${e.category ?? `?`}:${n.slice(0, 120)}`;
			})
			.join(` | `)
			.slice(0, 800);
	} catch {
		return ``;
	}
}
if (
	(XEe({
		dsn: `https://996957fea66245cf878fcee82d1b0eee@o1162526.ingest.sentry.io/6249969`,
		tunnel: `${Zt}/sentry-tunnel`,
		integrations: [WEe()],
		tracesSampleRate: 0.1,
		sampleRate: 0.1,
		release: it,
		denyUrls: oot,
		ignoreErrors: [
			`Extension context invalidated.`,
			`Cannot read properties of undefined (reading 'slice')`,
			`ResizeObserver loop limit exceeded`,
			`ResizeObserver loop completed with undelivered notifications.`,
			`Non-Error promise rejection captured with value: Timeout`,
			`Failed to start the audio device`,
			/reCAPTCHA Timeout/,
			`Nothing to reset found for provided container`,
			`Non-Error promise rejection captured with value: false`,
			`Non-Error promise rejection captured with value: 1002`,
			`Non-Error promise rejection captured with keys: code, message`,
			`Object captured as promise rejection with keys: code, message`,
			`Non-Error promise rejection captured with keys: currentTarget, isTrusted, target, type`,
			`Object captured as promise rejection with keys: currentTarget, isTrusted, target, type`,
		],
		beforeSend(e, t) {
			if (uot(e) || cot(e) || lot(e) || (pot(e, t) && !mot(e))) return null;
			let n = t?.originalException;
			return (
				e.exception &&
					!(n instanceof Error) &&
					((e.tags = { ...e.tags, non_error_rejection: !0 }),
					(e.extra = {
						...e.extra,
						rejectionType: n === null ? `null` : typeof n,
						rejectionValue: aot(n),
						route:
							typeof window < `u`
								? window.location.pathname + window.location.hash
								: void 0,
						recentBreadcrumbs: hot(e),
					})),
				e
			);
		},
		beforeSendTransaction(e) {
			try {
				Array.isArray(e.spans) &&
					(e.spans = e.spans.filter((e) => !e.op?.startsWith(`resource.`)));
			} catch {}
			return e;
		},
	}),
	typeof Node == `function` && Node.prototype)
) {
	let e = Node.prototype.removeChild;
	Node.prototype.removeChild = function (t) {
		return t.parentNode === this ? e.call(this, t) : t;
	};
	let t = Node.prototype.insertBefore;
	Node.prototype.insertBefore = function (e, n) {
		return n && n.parentNode !== this
			? t.call(this, e, null)
			: t.call(this, e, n);
	};
}
try {
	performance.measure(`mb:bundle-import-eval`, `mb:bundle-eval-start`);
} catch {}
if (
	((window.Buffer = One.Buffer),
	(globalThis.process = kne.default),
	Js({ enforceActions: `never` }),
	(globalThis.toJS = lie),
	!new (class {
		x;
	})().hasOwnProperty(`x`))
)
	throw Error(`Transpiler is not configured correctly`);
S.registerLogger(new m(), yee.INFO);
function $9() {
	try {
		if (
			window.__DISCORD_OAUTH_POPUP__ === !0 ||
			!document.head ||
			document.querySelector(`link[data-title-preload]`)
		)
			return;
		let e = document.createElement(`link`);
		(e.rel = `preload`),
			(e.as = `image`),
			(e.href = U2),
			e.setAttribute(`fetchpriority`, `high`),
			e.setAttribute(`data-title-preload`, ``),
			document.head.appendChild(e),
			X5e(U2),
			document.body &&
				((document.body.style.backgroundImage = `url("${U2}")`),
				(document.body.style.backgroundSize = `cover`),
				(document.body.style.backgroundPosition = `center`),
				(document.body.style.backgroundRepeat = `no-repeat`));
	} catch {}
}
document.head
	? $9()
	: document.addEventListener(`DOMContentLoaded`, $9, { once: !0 });
function got() {
	try {
		return window.self !== window.top;
	} catch {
		return !0;
	}
}
got() &&
	!Q.isCrazyGames &&
	!Q.isPoki &&
	!Q.isDiscordActivity &&
	!Tte() &&
	(FDe(), (window.location.href = `https://www.crazygames.com/embed/miniblox`));
async function _ot() {
	if (window.__DISCORD_OAUTH_POPUP__ === !0 || s0e()) return;
	Q.isCrazyGames &&
		((document.body.style.overflow = `hidden`),
		(document.documentElement.style.overflow = `hidden`),
		(document.body.style.height = `100vh`),
		(document.documentElement.style.height = `100vh`)),
		nte();
	let e = localStorage.getItem(`metrics_id`) === null;
	e && localStorage.setItem(`metrics_id`, vPe());
	try {
		Ate(e);
		let t = Zi(),
			n = rne(),
			r = Pte(),
			i = Qi(),
			a = $i(),
			o = Gte();
		Ete(Kte());
		let s = vne();
		jte([
			...(s ? [{ test: lne, arm: s }] : []),
			...(o ? [{ test: Hte, arm: o }] : []),
			...(i ? [{ test: Lte, arm: i }] : []),
			...(a ? [{ test: Bte, arm: a }] : []),
			...(t ? [{ test: Fte, arm: t }] : []),
			...(n ? [{ test: Zte, arm: n }] : []),
			...(r ? [{ test: Mte, arm: r }] : []),
		]);
	} catch {}
	try {
		PDe(localStorage.getItem(`metrics_id`) ?? ``, e);
	} catch {}
	Q.isDiscordActivity && (await xQ.setupDiscordSdk());
	let t = NX.init();
	ZJe(t);
	let n = Promise.all([t.then(() => ZGe($))]);
	await $.init(),
		$.unleash
			.whenReady()
			.then(() => {
				if (!$.unleash.isEnabled(`adblock-detector`)) return;
				let e = localStorage.getItem(`metrics_id`) ?? ``;
				rl()
					.then((t) => KDe(e, t))
					.catch(() => {});
			})
			.catch(() => {}),
		n.then(() => s$.gameReady()).catch(() => {});
}
if (
	(document.addEventListener(`DOMContentLoaded`, _ot, !1),
	!window.__DISCORD_OAUTH_POPUP__)
) {
	let e = () => setTimeout(() => Y9.reportPageLoad(), 0);
	document.readyState === `complete`
		? e()
		: window.addEventListener(`load`, e, { once: !0 });
}
export {
	Vet as $,
	O0 as $a,
	QDe as $c,
	I1e as $i,
	nS as $l,
	_6 as $n,
	LY as $o,
	F4 as $r,
	oz as $s,
	G8 as $t,
	Qse as $u,
	bnt as A,
	Z$e as Aa,
	QP as Ac,
	zi as Ad,
	e3 as Ai,
	WC as Al,
	Z6 as An,
	jX as Ao,
	y4 as Ar,
	VH as As,
	d8e as At,
	pg as Au,
	Htt as B,
	B2 as Ba,
	tN as Bc,
	A1e as Bi,
	Ahe as Bl,
	L6 as Bn,
	uGe as Bo,
	E4 as Br,
	cB as Bs,
	I6e as Bt,
	Oh as Bu,
	Ant as C,
	X1e as Ca,
	$I as Cc,
	Ma as Cd,
	X4 as Ci,
	rw as Cl,
	o3e as Cn,
	iZ as Co,
	D3 as Cr,
	$H as Cs,
	y5 as Ct,
	Kg as Cu,
	Snt as D,
	e1e as Da,
	YF as Dc,
	ma as Dd,
	Q4 as Di,
	QC as Dl,
	r8 as Dn,
	GX as Do,
	a1e as Dr,
	GH as Ds,
	M8e as Dt,
	uue as Du,
	e9 as E,
	Q$e as Ea,
	mje as Ec,
	ha as Ed,
	w1e as Ei,
	tw as El,
	i8 as En,
	aKe as Eo,
	r1e as Er,
	qH as Es,
	_5 as Et,
	lue as Eu,
	mnt as F,
	d4 as Fa,
	EP as Fc,
	r3 as Fi,
	rge as Fl,
	k4e as Fn,
	$Y as Fo,
	x4 as Fr,
	DB as Fs,
	s8e as Ft,
	Rh as Fu,
	j7 as G,
	u2 as Ga,
	AM as Gc,
	d3 as Gi,
	jhe as Gl,
	M6 as Gn,
	JY as Go,
	l1e as Gr,
	Gz as Gs,
	z6e as Gt,
	Im as Gu,
	z7 as H,
	C$e as Ha,
	$M as Hc,
	c3 as Hi,
	Lhe as Hl,
	X2e as Hn,
	eX as Ho,
	O4 as Hr,
	_B as Hs,
	s5 as Ht,
	nh as Hu,
	fnt as I,
	l4 as Ia,
	xP as Ic,
	i3 as Ii,
	Khe as Il,
	A4e as In,
	hX as Io,
	S4 as Ir,
	EB as Is,
	e8e as It,
	Bh as Iu,
	Qet as J,
	y2 as Ja,
	rOe as Jc,
	p3 as Ji,
	Ohe as Jl,
	T6 as Jn,
	HY as Jo,
	u1e as Jr,
	hz as Js,
	n5 as Jt,
	Nm as Ju,
	N7 as K,
	_2 as Ka,
	kM as Kc,
	M1e as Ki,
	zhe as Kl,
	Y2e as Kn,
	uX as Ko,
	j4 as Kr,
	Kz as Ks,
	B6e as Kt,
	Mm as Ku,
	rnt as L,
	s4 as La,
	wP as Lc,
	a3 as Li,
	Whe as Ll,
	r4e as Ln,
	_X as Lo,
	C4 as Lr,
	pLe as Ls,
	G6e as Lt,
	Ole as Lu,
	ynt as M,
	u4 as Ma,
	OP as Mc,
	E1e as Mi,
	eC as Ml,
	U4e as Mn,
	EX as Mo,
	b4 as Mr,
	jH as Ms,
	p8e as Mt,
	Uh as Mu,
	gnt as N,
	f4 as Na,
	Fke as Nc,
	D1e as Ni,
	US as Nl,
	H4e as Nn,
	xX as No,
	s1e as Nr,
	AH as Ns,
	h8e as Nt,
	Lle as Nu,
	xnt as O,
	X$e as Oa,
	$F as Oc,
	sa as Od,
	$4 as Oi,
	YC as Ol,
	e3e as On,
	FGe as Oo,
	i1e as Or,
	WH as Os,
	j8e as Ot,
	Cg as Ou,
	hnt as P,
	c4 as Pa,
	DP as Pc,
	O1e as Pi,
	lS as Pl,
	U6 as Pn,
	XY as Po,
	c1e as Pr,
	kH as Ps,
	m8e as Pt,
	Fle as Pu,
	Het as Q,
	SQe as Qa,
	yM as Qc,
	F1e as Qi,
	rS as Ql,
	g6 as Qn,
	RY as Qo,
	d1e as Qr,
	sz as Qs,
	K8 as Qt,
	Bp as Qu,
	ent as R,
	r4 as Ra,
	pP as Rc,
	o3 as Ri,
	cS as Rl,
	n4e as Rn,
	qY as Ro,
	w4 as Rr,
	TB as Rs,
	L6e as Rt,
	Ph as Ru,
	Int as S,
	E3 as Sa,
	oNe as Sc,
	Pa as Sd,
	Y4 as Si,
	ow as Sl,
	s8 as Sn,
	vZ as So,
	O3 as Sr,
	eU as Ss,
	w5 as St,
	Qg as Su,
	$7 as T,
	J$e as Ta,
	PI as Tc,
	ga as Td,
	C1e as Ti,
	q as Tl,
	i3e as Tn,
	rZ as To,
	n1e as Tr,
	YH as Ts,
	v5 as Tt,
	U as Tu,
	Btt as U,
	L2 as Ua,
	qM as Uc,
	j1e as Ui,
	Mhe as Ul,
	P6 as Un,
	vGe as Uo,
	k4 as Ur,
	aB as Us,
	r5 as Ut,
	zce as Uu,
	Utt as V,
	V2 as Va,
	eN as Vc,
	s3 as Vi,
	oS as Vl,
	e4e as Vn,
	fGe as Vo,
	D4 as Vr,
	uB as Vs,
	F6e as Vt,
	Xce as Vu,
	Rtt as W,
	O2 as Wa,
	WM as Wc,
	u3 as Wi,
	Rhe as Wl,
	N6 as Wn,
	yGe as Wo,
	A4 as Wr,
	eB as Ws,
	H6e as Wt,
	eh as Wu,
	Jet as X,
	Q0 as Xa,
	nOe as Xc,
	m3 as Xi,
	Phe as Xl,
	n2e as Xn,
	VY as Xo,
	N4 as Xr,
	JFe as Xs,
	N6e as Xt,
	_m as Xu,
	x7 as Y,
	JQe as Ya,
	xM as Yc,
	P1e as Yi,
	Fhe as Yl,
	r2e as Yn,
	BY as Yo,
	p1e as Yr,
	gz as Ys,
	a5 as Yt,
	Em as Yu,
	v7 as Z,
	xQe as Za,
	vM as Zc,
	h3 as Zi,
	sS as Zl,
	b6 as Zn,
	zY as Zo,
	P4 as Zr,
	uz as Zs,
	C6e as Zt,
	im as Zu,
	Knt as _,
	w3 as _a,
	sL as _c,
	ml as _d,
	b1e as _i,
	mw as _l,
	x8 as _n,
	aJe as _o,
	U3 as _r,
	vJ as _s,
	A7e as _t,
	O_ as _u,
	Xit as a,
	x3 as aa,
	aR as ac,
	Nf as ad,
	m1e as ai,
	cM as al,
	B8 as an,
	S1 as ao,
	L0e as ar,
	rGe as as,
	X9e as at,
	Ry as au,
	Lnt as b,
	J1e as ba,
	XI as bc,
	yne as bd,
	J4 as bi,
	lw as bl,
	b8 as bn,
	qKe as bo,
	A3 as br,
	$q as bs,
	T7e as bt,
	u_ as bu,
	tit as c,
	B1e as ca,
	mPe as cc,
	Cf as cd,
	h1e as ci,
	Rw as cl,
	L8 as cn,
	x1 as co,
	s6 as cr,
	TY as cs,
	Y9e as ct,
	hy as cu,
	Znt as d,
	H1e as da,
	KNe as dc,
	rf as dd,
	v1e as di,
	Cw as dl,
	x3e as dn,
	JYe as do,
	w0e as dr,
	cY as ds,
	m9e as dt,
	vv as du,
	g3 as ea,
	az as ec,
	kp as ed,
	I4 as ei,
	_M as el,
	W8 as en,
	FXe as eo,
	y6 as er,
	FY as es,
	Wet as et,
	G as eu,
	Xnt as f,
	U1e as fa,
	GNe as fc,
	Yd as fd,
	U4 as fi,
	xw as fl,
	w3e as fn,
	p$ as fo,
	i6 as fr,
	CJ as fs,
	U5 as ft,
	Ade as fu,
	qnt as g,
	K1e as ga,
	wNe as gc,
	Tu as gd,
	y1e as gi,
	_w as gl,
	b3e as gn,
	hQ as go,
	V3 as gr,
	wJ as gs,
	z5 as gt,
	j_ as gu,
	Gnt as h,
	C3 as ha,
	ENe as hc,
	Xae as hd,
	K4 as hi,
	vw as hl,
	S3e as hn,
	iJe as ho,
	Q3 as hr,
	TJ as hs,
	$7e as ht,
	nv as hu,
	U9 as i,
	L1e as ia,
	zPe as ic,
	If as id,
	z4 as ii,
	qDe as il,
	V8 as in,
	T1 as io,
	m6 as ir,
	jY as is,
	e7 as it,
	Hy as iu,
	Z7 as j,
	Y$e as ja,
	jP as jc,
	t3 as ji,
	HC as jl,
	X6 as jn,
	AX as jo,
	o1e as jr,
	IH as js,
	u8e as jt,
	Wh as ju,
	Q7 as k,
	$$e as ka,
	lF as kc,
	ua as kd,
	T1e as ki,
	GC as kl,
	q4e as kn,
	PGe as ko,
	v4 as kr,
	UH as ks,
	f8e as kt,
	yg as ku,
	trt as l,
	S3 as la,
	hPe as lc,
	ff as ld,
	g1e as li,
	Lw as ll,
	i6e as ln,
	g1 as lo,
	C0e as lr,
	dY as ls,
	q9e as lt,
	_y as lu,
	Jnt as m,
	G1e as ma,
	iL as mc,
	qd as md,
	G4 as mi,
	yw as ml,
	C3e as mn,
	lJe as mo,
	$3 as mr,
	NHe as ms,
	H5 as mt,
	av as mu,
	$ as n,
	v3 as na,
	Y as nc,
	vp as nd,
	L4 as ni,
	NDe as nl,
	U8 as nn,
	zXe as no,
	q0e as nr,
	PY as ns,
	t7 as nt,
	Bb as nu,
	R9 as o,
	R1e as oa,
	eR as oc,
	jf as od,
	B4 as oi,
	Jj as ol,
	F8 as on,
	rXe as oo,
	z0e as or,
	iGe as os,
	G9e as ot,
	jy as ou,
	i9 as p,
	W1e as pa,
	TNe as pc,
	Jd as pd,
	W4 as pi,
	bw as pl,
	T3e as pn,
	yQ as po,
	Z3 as pr,
	bJ as ps,
	e9e as pt,
	pde as pu,
	C7 as q,
	S2 as qa,
	SM as qc,
	N1e as qi,
	Bhe as ql,
	E6 as qn,
	xGe as qo,
	M4 as qr,
	pz as qs,
	i5 as qt,
	Pm as qu,
	Hat as r,
	y3 as ra,
	mR as rc,
	gp as rd,
	R4 as ri,
	kDe as rl,
	H8 as rn,
	TXe as ro,
	W0e as rr,
	MY as rs,
	J9e as rt,
	W as ru,
	lit as s,
	z1e as sa,
	qL as sc,
	R as sd,
	V4 as si,
	zw as sl,
	I8 as sn,
	oXe as so,
	R0e as sr,
	aGe as ss,
	K9e as st,
	Ay as su,
	Q as t,
	_3 as ta,
	jR as tc,
	Tp as td,
	f1e as ti,
	MDe as tl,
	u6e as tn,
	BXe as to,
	Y0e as tr,
	IY as ts,
	eet as tt,
	qb as tu,
	ert as u,
	V1e as ua,
	HL as uc,
	I as ud,
	H4 as ui,
	Sw as ul,
	P8 as un,
	d1 as uo,
	h0e as ur,
	uY as us,
	g9e as ut,
	ffe as uu,
	Wnt as v,
	T3 as va,
	sNe as vc,
	La as vd,
	x1e as vi,
	fw as vl,
	S8 as vn,
	nJe as vo,
	M3 as vr,
	mJ as vs,
	L5 as vt,
	__ as vu,
	t9 as w,
	p4 as wa,
	FI as wc,
	Fa as wd,
	Z4 as wi,
	nw as wl,
	o8 as wn,
	oZ as wo,
	_4 as wr,
	ZH as ws,
	b5 as wt,
	Mg as wu,
	n9 as x,
	Y1e as xa,
	cNe as xc,
	Na as xd,
	S1e as xi,
	cw as xl,
	y8 as xn,
	Z as xo,
	k3 as xr,
	oW as xs,
	N5 as xt,
	t_ as xu,
	r9 as y,
	q1e as ya,
	YI as yc,
	Ca as yd,
	q4 as yi,
	pw as yl,
	y3e as yn,
	tQ as yo,
	j3 as yr,
	X as ys,
	O7e as yt,
	g_ as yu,
	B7 as z,
	U2 as za,
	nN as zc,
	k1e as zi,
	Vhe as zl,
	t4e as zn,
	lX as zo,
	T4 as zr,
	CB as zs,
	R6e as zt,
	Nle as zu,
};
//# sourceMappingURL=index-Coi6h81h.js.map

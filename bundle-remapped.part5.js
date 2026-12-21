var a6 = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = n);
		function n(e) {
			if (e == null) throw TypeError(`Expected a string but received a ${e}`);
			if (e.constructor.name !== `String`)
				throw TypeError(
					`Expected a string but received a ${e.constructor.name}`,
				);
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	E0e = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = r);
		function n(e) {
			return Object.prototype.toString.call(e) === `[object RegExp]`;
		}
		function r(e, t) {
			for (var r = 0; r < t.length; r++) {
				var i = t[r];
				if (e === i || (n(i) && i.test(e))) return !0;
			}
			return !1;
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	D0e = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = a);
		var n = r(a6());
		function r(e) {
			return e && e.__esModule ? e : { default: e };
		}
		function i(e) {
			"@babel/helpers - typeof";
			return (
				(i =
					typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
						? function (e) {
								return typeof e;
							}
						: function (e) {
								return e &&
									typeof Symbol == `function` &&
									e.constructor === Symbol &&
									e !== Symbol.prototype
									? `symbol`
									: typeof e;
							}),
				i(e)
			);
		}
		function a(e, t) {
			(0, n.default)(e);
			var r, a;
			i(t) === `object`
				? ((r = t.min || 0), (a = t.max))
				: ((r = arguments[1]), (a = arguments[2]));
			var o = encodeURI(e).split(/%..|./).length - 1;
			return o >= r && (a === void 0 || o <= a);
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	o6 = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = r);
		function n(e) {
			"@babel/helpers - typeof";
			return (
				(n =
					typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
						? function (e) {
								return typeof e;
							}
						: function (e) {
								return e &&
									typeof Symbol == `function` &&
									e.constructor === Symbol &&
									e !== Symbol.prototype
									? `symbol`
									: typeof e;
							}),
				n(e)
			);
		}
		function r() {
			var e =
					arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
				t = arguments.length > 1 ? arguments[1] : void 0;
			for (var r in ((n(e) !== `object` || e === null) && (e = {}), t))
				e[r] === void 0 && (e[r] = t[r]);
			return e;
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	O0e = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = o);
		var n = i(a6()),
			r = i(o6());
		function i(e) {
			return e && e.__esModule ? e : { default: e };
		}
		var a = {
			require_tld: !0,
			allow_underscores: !1,
			allow_trailing_dot: !1,
			allow_numeric_tld: !1,
			allow_wildcard: !1,
			ignore_max_length: !1,
		};
		function o(e, t) {
			(0, n.default)(e),
				(t = (0, r.default)(t, a)),
				t.allow_trailing_dot &&
					e[e.length - 1] === `.` &&
					(e = e.substring(0, e.length - 1)),
				t.allow_wildcard === !0 &&
					e.indexOf(`*.`) === 0 &&
					(e = e.substring(2));
			var i = e.split(`.`),
				o = i[i.length - 1];
			return (t.require_tld &&
				(i.length < 2 ||
					(!t.allow_numeric_tld &&
						!/^([a-z\u00A1-\u00A8\u00AA-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]{2,}|xn[a-z0-9-]{2,})$/i.test(
							o,
						)) ||
					/\s/.test(o))) ||
				(!t.allow_numeric_tld && /^\d+$/.test(o))
				? !1
				: i.every(function (e) {
						return !(
							(e.length > 63 && !t.ignore_max_length) ||
							!/^[a-z_\u00a1-\uffff0-9-]+$/i.test(e) ||
							/[\uff01-\uff5e]/.test(e) ||
							/^-|-$/.test(e) ||
							(!t.allow_underscores && /_/.test(e))
						);
					});
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	k0e = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = u);
		var n = r(a6());
		function r(e) {
			return e && e.__esModule ? e : { default: e };
		}
		function i(e) {
			"@babel/helpers - typeof";
			return (
				(i =
					typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
						? function (e) {
								return typeof e;
							}
						: function (e) {
								return e &&
									typeof Symbol == `function` &&
									e.constructor === Symbol &&
									e !== Symbol.prototype
									? `symbol`
									: typeof e;
							}),
				i(e)
			);
		}
		var a = `(?:[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])`,
			o = `(${a}[.]){3}${a}`,
			s = RegExp(`^${o}\$`),
			c = `(?:[0-9a-fA-F]{1,4})`,
			l = RegExp(
				`^((?:${c}:){7}(?:${c}|:)|(?:${c}:){6}(?:${o}|:${c}|:)|(?:${c}:){5}(?::${o}|(:${c}){1,2}|:)|(?:${c}:){4}(?:(:${c}){0,1}:${o}|(:${c}){1,3}|:)|(?:${c}:){3}(?:(:${c}){0,2}:${o}|(:${c}){1,4}|:)|(?:${c}:){2}(?:(:${c}){0,3}:${o}|(:${c}){1,5}|:)|(?:${c}:){1}(?:(:${c}){0,4}:${o}|(:${c}){1,6}|:)|(?::((?::${c}){0,5}:${o}|(?::${c}){1,7}|:)))(%[0-9a-zA-Z.]{1,})?\$`,
			);
		function u(e) {
			var t =
				arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
			(0, n.default)(e);
			var r = (i(t) === `object` ? t.version : arguments[1]) || ``;
			return r
				? r.toString() === `4`
					? s.test(e)
					: r.toString() === `6`
						? l.test(e)
						: !1
				: u(e, { version: 4 }) || u(e, { version: 6 });
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	s6 = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = v);
		var n = c(a6()),
			r = c(E0e()),
			i = c(D0e()),
			a = c(O0e()),
			o = c(k0e()),
			s = c(o6());
		function c(e) {
			return e && e.__esModule ? e : { default: e };
		}
		var l = {
				allow_display_name: !1,
				allow_underscores: !1,
				require_display_name: !1,
				allow_utf8_local_part: !0,
				require_tld: !0,
				blacklisted_chars: ``,
				ignore_max_length: !1,
				host_blacklist: [],
				host_whitelist: [],
			},
			u = /^([^\x00-\x1F\x7F-\x9F\cX]+)</i,
			d = /^[a-z\d!#\$%&'\*\+\-\/=\?\^_`{\|}~]+$/i,
			f = /^[a-z\d]+$/,
			p =
				/^([\s\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e]|(\\[\x01-\x09\x0b\x0c\x0d-\x7f]))*$/i,
			m =
				/^[a-z\d!#\$%&'\*\+\-\/=\?\^_`{\|}~\u00A1-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+$/i,
			h =
				/^([\s\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|(\\[\x01-\x09\x0b\x0c\x0d-\x7f\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))*$/i,
			g = 254;
		function _(e) {
			var t = e.replace(/^"(.+)"$/, `$1`);
			return !(
				!t.trim() ||
				(/[\.";<>]/.test(t) &&
					(t === e || t.split(`"`).length !== t.split(`\\"`).length))
			);
		}
		function v(e, t) {
			if (
				((0, n.default)(e),
				(t = (0, s.default)(t, l)),
				t.require_display_name || t.allow_display_name)
			) {
				var c = e.match(u);
				if (c) {
					var v = c[1];
					if (
						((e = e.replace(v, ``).replace(/(^<|>$)/g, ``)),
						v.endsWith(` `) && (v = v.slice(0, -1)),
						!_(v))
					)
						return !1;
				} else if (t.require_display_name) return !1;
			}
			if (!t.ignore_max_length && e.length > g) return !1;
			var y = e.split(`@`),
				b = y.pop(),
				ee = b.toLowerCase();
			if (
				(t.host_blacklist.length > 0 && (0, r.default)(ee, t.host_blacklist)) ||
				(t.host_whitelist.length > 0 && !(0, r.default)(ee, t.host_whitelist))
			)
				return !1;
			var te = y.join(`@`);
			if (
				t.domain_specific_validation &&
				(ee === `gmail.com` || ee === `googlemail.com`)
			) {
				te = te.toLowerCase();
				var ne = te.split(`+`)[0];
				if (!(0, i.default)(ne.replace(/\./g, ``), { min: 6, max: 30 }))
					return !1;
				for (var re = ne.split(`.`), x = 0; x < re.length; x++)
					if (!f.test(re[x])) return !1;
			}
			if (
				t.ignore_max_length === !1 &&
				(!(0, i.default)(te, { max: 64 }) || !(0, i.default)(b, { max: 254 }))
			)
				return !1;
			if (
				!(0, a.default)(b, {
					require_tld: t.require_tld,
					ignore_max_length: t.ignore_max_length,
					allow_underscores: t.allow_underscores,
				})
			) {
				if (!t.allow_ip_domain) return !1;
				if (!(0, o.default)(b)) {
					if (!b.startsWith(`[`) || !b.endsWith(`]`)) return !1;
					var ie = b.slice(1, -1);
					if (ie.length === 0 || !(0, o.default)(ie)) return !1;
				}
			}
			if (
				t.blacklisted_chars &&
				te.search(RegExp(`[${t.blacklisted_chars}]+`, `g`)) !== -1
			)
				return !1;
			if (te[0] === `"` && te[te.length - 1] === `"`)
				return (
					(te = te.slice(1, te.length - 1)),
					t.allow_utf8_local_part ? h.test(te) : p.test(te)
				);
			for (
				var ae = t.allow_utf8_local_part ? m : d, oe = te.split(`.`), se = 0;
				se < oe.length;
				se++
			)
				if (!ae.test(oe[se])) return !1;
			return !0;
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	A0e = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = a);
		var n = r(a6());
		function r(e) {
			return e && e.__esModule ? e : { default: e };
		}
		var i = /^(0x|0h)?[0-9A-F]+$/i;
		function a(e) {
			return (0, n.default)(e), i.test(e);
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	j0e = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = r);
		function n(e) {
			"@babel/helpers - typeof";
			return (
				(n =
					typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
						? function (e) {
								return typeof e;
							}
						: function (e) {
								return e &&
									typeof Symbol == `function` &&
									e.constructor === Symbol &&
									e !== Symbol.prototype
									? `symbol`
									: typeof e;
							}),
				n(e)
			);
		}
		function r(e) {
			return (
				n(e) === `object` && e !== null
					? (e =
							typeof e.toString == `function`
								? e.toString()
								: `[object Object]`)
					: (e == null || (isNaN(e) && !e.length)) && (e = ``),
				String(e)
			);
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	M0e = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = o);
		var n = i(a6()),
			r = i(j0e());
		function i(e) {
			return e && e.__esModule ? e : { default: e };
		}
		function a(e) {
			"@babel/helpers - typeof";
			return (
				(a =
					typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
						? function (e) {
								return typeof e;
							}
						: function (e) {
								return e &&
									typeof Symbol == `function` &&
									e.constructor === Symbol &&
									e !== Symbol.prototype
									? `symbol`
									: typeof e;
							}),
				a(e)
			);
		}
		function o(e, t) {
			(0, n.default)(e);
			var i;
			if (Object.prototype.toString.call(t) === `[object Array]`) {
				var o = [];
				for (i in t)
					({}).hasOwnProperty.call(t, i) && (o[i] = (0, r.default)(t[i]));
				return o.indexOf(e) >= 0;
			} else if (a(t) === `object`) return t.hasOwnProperty(e);
			else if (t && typeof t.indexOf == `function`) return t.indexOf(e) >= 0;
			return !1;
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	N0e = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = a);
		var n = r(a6());
		function r(e) {
			return e && e.__esModule ? e : { default: e };
		}
		function i(e) {
			"@babel/helpers - typeof";
			return (
				(i =
					typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
						? function (e) {
								return typeof e;
							}
						: function (e) {
								return e &&
									typeof Symbol == `function` &&
									e.constructor === Symbol &&
									e !== Symbol.prototype
									? `symbol`
									: typeof e;
							}),
				i(e)
			);
		}
		function a(e, t) {
			(0, n.default)(e);
			var r, a;
			i(t) === `object`
				? ((r = t.min || 0), (a = t.max))
				: ((r = arguments[1] || 0), (a = arguments[2]));
			var o = e.match(/[^\uFE0F\uFE0E][\uFE0F\uFE0E]/g) || [],
				s = e.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g) || [],
				c = e.length - o.length - s.length,
				l = c >= r && (a === void 0 || c <= a);
			return l && Array.isArray(t?.discreteLengths)
				? t.discreteLengths.some(function (e) {
						return e === c;
					})
				: l;
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	P0e = i((e) => {
		Object.defineProperty(e, "__esModule", { value: !0 }),
			(e.farsiLocales =
				e.englishLocales =
				e.dotDecimal =
				e.decimal =
				e.commaDecimal =
				e.bengaliLocales =
				e.arabicLocales =
				e.alphanumeric =
				e.alpha =
					void 0);
		for (
			var t = (e.alpha = {
					"en-US": /^[A-Z]+$/i,
					"az-AZ": /^[A-VXYZÇƏĞİıÖŞÜ]+$/i,
					"bg-BG": /^[А-Я]+$/i,
					"cs-CZ": /^[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]+$/i,
					"da-DK": /^[A-ZÆØÅ]+$/i,
					"de-DE": /^[A-ZÄÖÜß]+$/i,
					"el-GR": /^[Α-ώ]+$/i,
					"es-ES": /^[A-ZÁÉÍÑÓÚÜ]+$/i,
					"fa-IR": /^[ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی]+$/i,
					"fi-FI": /^[A-ZÅÄÖ]+$/i,
					"fr-FR": /^[A-ZÀÂÆÇÉÈÊËÏÎÔŒÙÛÜŸ]+$/i,
					"it-IT": /^[A-ZÀÉÈÌÎÓÒÙ]+$/i,
					"ja-JP": /^[ぁ-んァ-ヶｦ-ﾟ一-龠ー・。、]+$/i,
					"nb-NO": /^[A-ZÆØÅ]+$/i,
					"nl-NL": /^[A-ZÁÉËÏÓÖÜÚ]+$/i,
					"nn-NO": /^[A-ZÆØÅ]+$/i,
					"hu-HU": /^[A-ZÁÉÍÓÖŐÚÜŰ]+$/i,
					"pl-PL": /^[A-ZĄĆĘŚŁŃÓŻŹ]+$/i,
					"pt-PT": /^[A-ZÃÁÀÂÄÇÉÊËÍÏÕÓÔÖÚÜ]+$/i,
					"ru-RU": /^[А-ЯЁ]+$/i,
					"kk-KZ":
						/^[А-ЯЁ\u04D8\u04B0\u0406\u04A2\u0492\u04AE\u049A\u04E8\u04BA]+$/i,
					"sl-SI": /^[A-ZČĆĐŠŽ]+$/i,
					"sk-SK": /^[A-ZÁČĎÉÍŇÓŠŤÚÝŽĹŔĽÄÔ]+$/i,
					"sr-RS@latin": /^[A-ZČĆŽŠĐ]+$/i,
					"sr-RS": /^[А-ЯЂЈЉЊЋЏ]+$/i,
					"sv-SE": /^[A-ZÅÄÖ]+$/i,
					"th-TH": /^[ก-๐\s]+$/i,
					"tr-TR": /^[A-ZÇĞİıÖŞÜ]+$/i,
					"uk-UA": /^[А-ЩЬЮЯЄIЇҐі]+$/i,
					"vi-VN":
						/^[A-ZÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴĐÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸ]+$/i,
					"ko-KR": /^[ㄱ-ㅎㅏ-ㅣ가-힣]*$/,
					"ku-IQ": /^[ئابپتجچحخدرڕزژسشعغفڤقکگلڵمنوۆھەیێيطؤثآإأكضصةظذ]+$/i,
					ar: /^[ءآأؤإئابةتثجحخدذرزسشصضطظعغفقكلمنهوىيًٌٍَُِّْٰ]+$/,
					he: /^[א-ת]+$/,
					fa: /^['آاءأؤئبپتثجچحخدذرزژسشصضطظعغفقکگلمنوهةی']+$/i,
					bn: /^['ঀঁংঃঅআইঈউঊঋঌএঐওঔকখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশষসহ়ঽািীুূৃৄেৈোৌ্ৎৗড়ঢ়য়ৠৡৢৣৰৱ৲৳৴৵৶৷৸৹৺৻']+$/,
					eo: /^[ABCĈD-GĜHĤIJĴK-PRSŜTUŬVZ]+$/i,
					"hi-IN": /^[\u0900-\u0961]+[\u0972-\u097F]*$/i,
					"si-LK": /^[\u0D80-\u0DFF]+$/,
					"ta-IN": /^[\u0B80-\u0BFF]+$/i,
					"te-IN": /^[\u0C00-\u0C7F]+$/i,
					"kn-IN": /^[\u0C80-\u0CFF]+$/i,
					"ml-IN": /^[\u0D00-\u0D7F]+$/i,
					"gu-IN": /^[\u0A80-\u0AFF]+$/i,
					"pa-IN": /^[\u0A00-\u0A7F]+$/i,
					"or-IN": /^[\u0B00-\u0B7F]+$/i,
				}),
				n = (e.alphanumeric = {
					"en-US": /^[0-9A-Z]+$/i,
					"az-AZ": /^[0-9A-VXYZÇƏĞİıÖŞÜ]+$/i,
					"bg-BG": /^[0-9А-Я]+$/i,
					"cs-CZ": /^[0-9A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]+$/i,
					"da-DK": /^[0-9A-ZÆØÅ]+$/i,
					"de-DE": /^[0-9A-ZÄÖÜß]+$/i,
					"el-GR": /^[0-9Α-ω]+$/i,
					"es-ES": /^[0-9A-ZÁÉÍÑÓÚÜ]+$/i,
					"fi-FI": /^[0-9A-ZÅÄÖ]+$/i,
					"fr-FR": /^[0-9A-ZÀÂÆÇÉÈÊËÏÎÔŒÙÛÜŸ]+$/i,
					"it-IT": /^[0-9A-ZÀÉÈÌÎÓÒÙ]+$/i,
					"ja-JP": /^[0-9０-９ぁ-んァ-ヶｦ-ﾟ一-龠ー・。、]+$/i,
					"hu-HU": /^[0-9A-ZÁÉÍÓÖŐÚÜŰ]+$/i,
					"nb-NO": /^[0-9A-ZÆØÅ]+$/i,
					"nl-NL": /^[0-9A-ZÁÉËÏÓÖÜÚ]+$/i,
					"nn-NO": /^[0-9A-ZÆØÅ]+$/i,
					"pl-PL": /^[0-9A-ZĄĆĘŚŁŃÓŻŹ]+$/i,
					"pt-PT": /^[0-9A-ZÃÁÀÂÄÇÉÊËÍÏÕÓÔÖÚÜ]+$/i,
					"ru-RU": /^[0-9А-ЯЁ]+$/i,
					"kk-KZ":
						/^[0-9А-ЯЁ\u04D8\u04B0\u0406\u04A2\u0492\u04AE\u049A\u04E8\u04BA]+$/i,
					"sl-SI": /^[0-9A-ZČĆĐŠŽ]+$/i,
					"sk-SK": /^[0-9A-ZÁČĎÉÍŇÓŠŤÚÝŽĹŔĽÄÔ]+$/i,
					"sr-RS@latin": /^[0-9A-ZČĆŽŠĐ]+$/i,
					"sr-RS": /^[0-9А-ЯЂЈЉЊЋЏ]+$/i,
					"sv-SE": /^[0-9A-ZÅÄÖ]+$/i,
					"th-TH": /^[ก-๙\s]+$/i,
					"tr-TR": /^[0-9A-ZÇĞİıÖŞÜ]+$/i,
					"uk-UA": /^[0-9А-ЩЬЮЯЄIЇҐі]+$/i,
					"ko-KR": /^[0-9ㄱ-ㅎㅏ-ㅣ가-힣]*$/,
					"ku-IQ":
						/^[٠١٢٣٤٥٦٧٨٩0-9ئابپتجچحخدرڕزژسشعغفڤقکگلڵمنوۆھەیێيطؤثآإأكضصةظذ]+$/i,
					"vi-VN":
						/^[0-9A-ZÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴĐÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸ]+$/i,
					ar: /^[٠١٢٣٤٥٦٧٨٩0-9ءآأؤإئابةتثجحخدذرزسشصضطظعغفقكلمنهوىيًٌٍَُِّْٰ]+$/,
					he: /^[0-9א-ת]+$/,
					fa: /^['0-9آاءأؤئبپتثجچحخدذرزژسشصضطظعغفقکگلمنوهةی۱۲۳۴۵۶۷۸۹۰']+$/i,
					bn: /^['ঀঁংঃঅআইঈউঊঋঌএঐওঔকখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশষসহ়ঽািীুূৃৄেৈোৌ্ৎৗড়ঢ়য়ৠৡৢৣ০১২৩৪৫৬৭৮৯ৰৱ৲৳৴৵৶৷৸৹৺৻']+$/,
					eo: /^[0-9ABCĈD-GĜHĤIJĴK-PRSŜTUŬVZ]+$/i,
					"hi-IN": /^[\u0900-\u0963]+[\u0966-\u097F]*$/i,
					"si-LK": /^[0-9\u0D80-\u0DFF]+$/,
					"ta-IN": /^[0-9\u0B80-\u0BFF.]+$/i,
					"te-IN": /^[0-9\u0C00-\u0C7F.]+$/i,
					"kn-IN": /^[0-9\u0C80-\u0CFF.]+$/i,
					"ml-IN": /^[0-9\u0D00-\u0D7F.]+$/i,
					"gu-IN": /^[0-9\u0A80-\u0AFF.]+$/i,
					"pa-IN": /^[0-9\u0A00-\u0A7F.]+$/i,
					"or-IN": /^[0-9\u0B00-\u0B7F.]+$/i,
				}),
				r = (e.decimal = { "en-US": `.`, ar: `٫` }),
				i = (e.englishLocales = [`AU`, `GB`, `HK`, `IN`, `NZ`, `ZA`, `ZM`]),
				a,
				o = 0;
			o < i.length;
			o++
		)
			(a = `en-${i[o]}`),
				(t[a] = t[`en-US`]),
				(n[a] = n[`en-US`]),
				(r[a] = r[`en-US`]);
		for (
			var s = (e.arabicLocales = [
					`AE`,
					`BH`,
					`DZ`,
					`EG`,
					`IQ`,
					`JO`,
					`KW`,
					`LB`,
					`LY`,
					`MA`,
					`QM`,
					`QA`,
					`SA`,
					`SD`,
					`SY`,
					`TN`,
					`YE`,
				]),
				c,
				l = 0;
			l < s.length;
			l++
		)
			(c = `ar-${s[l]}`), (t[c] = t.ar), (n[c] = n.ar), (r[c] = r.ar);
		for (var u = (e.farsiLocales = [`IR`, `AF`]), d, f = 0; f < u.length; f++)
			(d = `fa-${u[f]}`), (n[d] = n.fa), (r[d] = r.ar);
		for (var p = (e.bengaliLocales = [`BD`, `IN`]), m, h = 0; h < p.length; h++)
			(m = `bn-${p[h]}`), (t[m] = t.bn), (n[m] = n.bn), (r[m] = r[`en-US`]);
		for (
			var g = (e.dotDecimal = [`ar-EG`, `ar-LB`, `ar-LY`]),
				_ = (e.commaDecimal =
					`bg-BG.cs-CZ.da-DK.de-DE.el-GR.en-ZM.eo.es-ES.fr-CA.fr-FR.gu-IN.hi-IN.hu-HU.id-ID.it-IT.kk-KZ.kn-IN.ku-IQ.ml-IN.nb-NO.nl-NL.nn-NO.or-IN.pa-IN.pl-PL.pt-PT.ru-RU.si-LK.sl-SI.sr-RS.sr-RS@latin.sv-SE.ta-IN.te-IN.tr-TR.uk-UA.vi-VN`.split(
						`.`,
					)),
				v = 0;
			v < g.length;
			v++
		)
			r[g[v]] = r[`en-US`];
		for (var y = 0; y < _.length; y++) r[_[y]] = `,`;
		(t[`fr-CA`] = t[`fr-FR`]),
			(n[`fr-CA`] = n[`fr-FR`]),
			(t[`pt-BR`] = t[`pt-PT`]),
			(n[`pt-BR`] = n[`pt-PT`]),
			(r[`pt-BR`] = r[`pt-PT`]),
			(t[`pl-Pl`] = t[`pl-PL`]),
			(n[`pl-Pl`] = n[`pl-PL`]),
			(r[`pl-Pl`] = r[`pl-PL`]),
			(t[`fa-AF`] = t.fa);
	}),
	F0e = i((e, t) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = o);
		var n = i(a6()),
			r = P0e();
		function i(e) {
			return e && e.__esModule ? e : { default: e };
		}
		var a = /^[0-9]+$/;
		function o(e, t) {
			return (
				(0, n.default)(e),
				t && t.no_symbols
					? a.test(e)
					: RegExp(
							`^[+-]?([0-9]*[${(t || {}).locale ? r.decimal[t.locale] : `.`}])?[0-9]+\$`,
						).test(e)
			);
		}
		(t.exports = e.default), (t.exports.default = e.default);
	}),
	c6 = e(s6()),
	I0e = e(A0e()),
	l6 = e(M0e()),
	u6 = e(N0e()),
	d6 = e(F0e()),
	L0e = 2500,
	R0e = 5e3,
	z0e = 3600 * 1e3,
	f6 = 1024 * 1024,
	p6 = [
		{
			rankName: ``,
			minRankLevel: 0,
			MAX_SCRIPT_SOURCE_BYTES: 64 * 1024,
			MAX_SCRIPTS: 8,
			MAX_TOTAL_SOURCE_BYTES: 256 * 1024,
			TICK_BUDGET_MS: 5,
			BURST_BUDGET_MS: 8,
			DISPATCH_HARD_CAP_MS: 10,
			LOAD_BUDGET_MS: 200,
			MEMORY_LIMIT_BYTES: 64 * f6,
			MAX_SCRIPT_BOTS: 3,
		},
		{
			rankName: `Legend`,
			minRankLevel: 2,
			MAX_SCRIPT_SOURCE_BYTES: 128 * 1024,
			MAX_SCRIPTS: 12,
			MAX_TOTAL_SOURCE_BYTES: 768 * 1024,
			TICK_BUDGET_MS: 12,
			BURST_BUDGET_MS: 10,
			DISPATCH_HARD_CAP_MS: 16,
			LOAD_BUDGET_MS: 400,
			MEMORY_LIMIT_BYTES: 96 * f6,
			MAX_SCRIPT_BOTS: 6,
		},
		{
			rankName: `Immortal`,
			minRankLevel: 3,
			MAX_SCRIPT_SOURCE_BYTES: 256 * 1024,
			MAX_SCRIPTS: 20,
			MAX_TOTAL_SOURCE_BYTES: 2 * f6,
			TICK_BUDGET_MS: 18,
			BURST_BUDGET_MS: 10,
			DISPATCH_HARD_CAP_MS: 22,
			LOAD_BUDGET_MS: 700,
			MEMORY_LIMIT_BYTES: 128 * f6,
			MAX_SCRIPT_BOTS: 10,
		},
		{
			rankName: `Eternus`,
			minRankLevel: 4,
			MAX_SCRIPT_SOURCE_BYTES: 512 * 1024,
			MAX_SCRIPTS: 32,
			MAX_TOTAL_SOURCE_BYTES: 4 * f6,
			TICK_BUDGET_MS: 22,
			BURST_BUDGET_MS: 10,
			DISPATCH_HARD_CAP_MS: 27,
			LOAD_BUDGET_MS: 1200,
			MEMORY_LIMIT_BYTES: 192 * f6,
			MAX_SCRIPT_BOTS: 16,
		},
		{
			rankName: `Staff`,
			minRankLevel: 100,
			MAX_SCRIPT_SOURCE_BYTES: 1024 * 1024,
			MAX_SCRIPTS: 64,
			MAX_TOTAL_SOURCE_BYTES: 16 * f6,
			TICK_BUDGET_MS: 30,
			BURST_BUDGET_MS: 10,
			DISPATCH_HARD_CAP_MS: 35,
			LOAD_BUDGET_MS: 2500,
			MEMORY_LIMIT_BYTES: 256 * f6,
			MAX_SCRIPT_BOTS: 32,
		},
	],
	B0e = p6[p6.length - 1];
function V0e(e, t = 0) {
	let n = Math.max(Xt(e ?? void 0), t || 0),
		r = p6[0];
	for (let e of p6) n >= e.minRankLevel && (r = e);
	return r;
}
function H0e(e) {
	return e >= f6
		? `${Math.round((e / f6) * 10) / 10} MB`
		: `${Math.round(e / 1024)} KB`;
}
var U0e = /^[a-z0-9_-]{1,32}$/i;
function m6(e) {
	if (typeof e != `string` || e.length === 0) return !1;
	let t = e.split(`/`);
	return t.length <= 3 && t.every((e) => U0e.test(e));
}
function W0e(e, t) {
	return e != null && (e === t || e.startsWith(t + `/`));
}
var h6 = (e) => !0,
	G0e = {
		"/accounts/email/start_verify": {
			email: (e) =>
				(0, u6.default)(e, { min: 6, max: 256 }) && (0, c6.default)(e),
			turnstile: (e) => !e || (0, N.isString)(e),
			recaptcha: (e) => !e || (0, N.isString)(e),
		},
		"/accounts/email/verify": {
			email: (e) =>
				(0, u6.default)(e, { min: 6, max: 256 }) && (0, c6.default)(e),
			code: (e) => (0, u6.default)(e, { min: 6, max: 6 }) && (0, d6.default)(e),
		},
		"/accounts/crazygames/no_game_account": { token: h6 },
		"/accounts/logout": {
			token: (e) =>
				!e || ((0, I0e.default)(e) && (0, u6.default)(e, { max: 32, min: 32 })),
		},
		"/accounts/password/reset/start": {
			email: (e) =>
				(0, u6.default)(e, { min: 6, max: 256 }) && (0, c6.default)(e),
			turnstile: (e) => !0,
			recaptcha: (e) => !0,
		},
		"/accounts/password/reset/submit": {
			token: (e) => !0,
			password: (e) => (0, u6.default)(e, { min: 6 }),
		},
		"/accounts/signin": {},
		"/accounts/signup": {
			username: h6,
			password: h6,
			type: h6,
			token: h6,
			inviteCode: h6,
			nonce: h6,
			ctree: h6,
		},
		"/accounts/guest": { username: h6, skin: h6, nonce: h6, ctree: h6 },
		"/api/metrics/event": {},
		"/launch/invite_code": { code: h6 },
		"/party/server": {
			code: (e) => typeof e == `string` && /^[A-Za-z0-9]{1,32}$/.test(e),
		},
		"/servers/status": {
			serverId: (e) => typeof e == `string` && e.length > 0 && e.length <= 128,
		},
		"/launch/queue_minigame": {
			minigameId: h6,
			minigameConfig: h6,
			clientVersion: h6,
			partyCode: (e) =>
				e === void 0 || (typeof e == `string` && e.length <= 16),
		},
		"/launch/server_list/no_account": {},
		"/planets/join": { worldId: h6 },
		"/leaderboards": {
			source: (e) => (0, l6.default)(e, Object.values(BY)),
			type: (e) => (0, l6.default)(e, Object.values(VY)),
		},
		"/accounts/connections/list": {},
		"/accounts/connections/update": {
			type: h6,
			token: h6,
			connect: h6,
			action: h6,
		},
		"/accounts/crazygames": { token: h6 },
		"/accounts/guest/upgrade": {
			type: h6,
			token: h6,
			username: (e) => (0, u6.default)(e, { min: 3, max: 20 }),
			password: h6,
		},
		"/accounts/inventory": {},
		"/accounts/me": {},
		"/accounts/password/update": {
			new_password: (e) => (0, u6.default)(e, { min: 6 }),
			current_password: (e) => !0,
		},
		"/accounts/sessions/list": {},
		"/accounts/sessions/revoke": {
			id: (e) =>
				(0, I0e.default)(e) && (0, u6.default)(e, { min: 64, max: 64 }),
		},
		"/accounts/logout/all": {},
		"/accounts/punishment/report": {
			suspect: h6,
			reason: h6,
			category: h6,
			serverId: h6,
			image: h6,
		},
		"/accounts/punishment/reports/list": { page: h6, sort: h6, view: h6 },
		"/accounts/punishment/reports/resolve": { id: h6 },
		"/accounts/punishment/my_reports": {},
		"/accounts/punishment/my_reports/unread": {},
		"/accounts/punishment/reports/thread": { id: h6 },
		"/accounts/punishment/reports/message": { id: h6, text: h6 },
		"/accounts/punishment/reports/replies": { page: h6 },
		"/accounts/punishment/reports/reopen": { id: h6 },
		"/accounts/vanish/get": {},
		"/accounts/vanish/set": { vanished: h6 },
		"/accounts/referrals": {},
		"/accounts/referrals/claim": { rank: h6 },
		"/accounts/set_cosmetic": { type: h6, id: h6 },
		"/accounts/set_emotes": {
			emotes: (e) =>
				Array.isArray(e) &&
				e.length <= 16 &&
				e.every(
					(e) => (0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 32 }),
				),
		},
		"/accounts/custom_skin/upload": {
			image: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: SNe }),
		},
		"/accounts/custom_cape/upload": {
			image: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: iNe }),
		},
		"/accounts/texture_pack/list": {},
		"/accounts/texture_pack/upload": {
			name: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 32 }),
			resolution: (e) => (0, d6.default)(String(e)),
			atlas: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: cL }),
			armor: (e) =>
				e === void 0 ||
				(Array.isArray(e) &&
					e.length <= dL &&
					e.every(
						(e) =>
							e &&
							typeof e.id == `string` &&
							ANe.test(e.id) &&
							typeof e.data == `string` &&
							(0, u6.default)(e.data, { min: 1, max: fL }),
					)),
			entities: (e) =>
				e === void 0 ||
				(Array.isArray(e) &&
					e.length <= _L &&
					e.every(
						(e) =>
							e &&
							typeof e.id == `string` &&
							/^[a-z0-9_]+\/[a-z0-9_]+$/.test(e.id) &&
							typeof e.data == `string` &&
							(0, u6.default)(e.data, { min: 1, max: vL }),
					)),
		},
		"/accounts/texture_pack/delete": {
			id: (e) => (0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 80 }),
		},
		"/accounts/stats/username": { username: h6 },
		"/accounts/username/update": { new_username: h6 },
		"/accounts/email/change/request": {
			new_email: (e) =>
				(0, u6.default)(e, { min: 6, max: 256 }) && (0, c6.default)(e),
			current_password: (e) => !0,
		},
		"/accounts/email/change/confirm": {
			code: (e) => (0, u6.default)(e, { min: 6, max: 6 }) && (0, d6.default)(e),
		},
		"/accounts/delete/request": {},
		"/accounts/delete/confirm": {
			username: (e) => (0, u6.default)(e, { min: 3, max: 20 }),
			code: (e) => (0, u6.default)(e, { min: 6, max: 6 }) && (0, d6.default)(e),
		},
		"/daily_bonus": {
			ticket: (e) =>
				e == null ||
				((0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 512 })),
		},
		"/game_summary/double": {
			ticket: (e) =>
				e == null ||
				((0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 512 })),
		},
		"/quests": {},
		"/quests/claim": {
			period: (e) => (0, l6.default)(String(e), [`daily`, `weekly`]),
			slot: (e) =>
				Number.isInteger(Number(e)) && Number(e) >= 0 && Number(e) < 16,
			ticket: (e) =>
				e == null ||
				((0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 512 })),
		},
		"/newcomer_track": {},
		"/newcomer_track/claim": {
			step: (e) =>
				Number.isInteger(Number(e)) && Number(e) >= 0 && Number(e) < 16,
			id: (e) => (0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 32 }),
		},
		"/timed_event": {},
		"/timed_event/claim": {
			id: (e) => (0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 32 }),
			equip: (e) => e === void 0 || typeof e == `boolean`,
		},
		"/winter_event": {},
		"/winter_event/claim": {
			door: (e) =>
				Number.isInteger(Number(e)) && Number(e) >= 1 && Number(e) <= 25,
		},
		"/winter_event/buy": {
			id: (e) => (0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 32 }),
		},
		"/badges": {},
		"/badges/notices": {},
		"/quests/reroll": {
			period: (e) => (0, l6.default)(String(e), [`daily`, `weekly`]),
			slot: (e) =>
				Number.isInteger(Number(e)) && Number(e) >= 0 && Number(e) < 16,
		},
		"/store/buy_lootchest": {
			quantity: (e) =>
				e == null ||
				(Number.isInteger(Number(e)) && Number(e) >= 1 && Number(e) <= 100),
		},
		"/store/buy_xp_booster": {},
		"/store/buy_streak_freeze": {},
		"/friends/accept": { friendId: h6 },
		"/friends/add": { target: h6 },
		"/friends/status": {
			rev: (e) =>
				e == null ||
				((0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 64 })),
		},
		"/friends/remove": { friendId: h6 },
		"/friends/favorite": { friendId: h6, favorite: h6 },
		"/friends/requests/clear": {},
		"/friends/search": { target: h6 },
		"/block/list": {},
		"/block/add": { target: h6 },
		"/block/remove": { uuid: h6 },
		"/block/search": { target: h6 },
		"/dm/history": {},
		"/dm/read": {
			peer: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 36 }),
		},
		"/dm/clear": {
			peer: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 36 }),
		},
		"/push/subscribe": {
			endpoint: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 500 }),
			keys: (e) => e != null,
		},
		"/push/unsubscribe": {
			endpoint: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 500 }),
		},
		"/launch/server_list": {},
		"/leaderboards/with_self_rank": { source: h6, type: h6 },
		"/planets/create_new_world": {
			name: h6,
			gameMode: h6,
			worldType: h6,
			accessControl: h6,
			difficulty: h6,
			cheats: h6,
			seed: h6,
			flatBlock: (e) =>
				e == null || ((0, N.isString)(e) && (0, u6.default)(e, { max: 64 })),
			pvp: h6,
			scriptPermission: h6,
		},
		"/planets/load_world": { worldId: h6, accessControl: h6 },
		"/planets/access/list": { planetId: h6 },
		"/planets/access/add": { planetId: h6, username: h6 },
		"/planets/access/remove": { planetId: h6, uuid: h6 },
		"/planets/backups/list": { planetId: h6 },
		"/planets/backups/create": {
			planetId: h6,
			name: (e) =>
				e == null || ((0, N.isString)(e) && (0, u6.default)(e, { max: 255 })),
			description: (e) =>
				e == null || ((0, N.isString)(e) && (0, u6.default)(e, { max: 1e3 })),
		},
		"/planets/backups/restore": { planetId: h6, backupId: h6 },
		"/planets/backups/delete": { planetId: h6, backupId: h6 },
		"/planets/scripts/list": { planetId: (e) => Number.isInteger(e) && e > 0 },
		"/planets/scripts/save": {
			planetId: (e) => Number.isInteger(e) && e > 0,
			name: (e) => typeof e == `string` && /^[a-z0-9_-]{1,32}$/i.test(e),
			source: (e) =>
				typeof e == `string` && e.length <= B0e.MAX_SCRIPT_SOURCE_BYTES,
			folder: (e) => e === void 0 || e === `` || m6(e),
		},
		"/planets/scripts/delete": {
			planetId: (e) => Number.isInteger(e) && e > 0,
			name: (e) => typeof e == `string` && /^[a-z0-9_-]{1,32}$/i.test(e),
		},
		"/planets/scripts/rename": {
			planetId: (e) => Number.isInteger(e) && e > 0,
			name: (e) => typeof e == `string` && /^[a-z0-9_-]{1,32}$/i.test(e),
			newName: (e) => typeof e == `string` && /^[a-z0-9_-]{1,32}$/i.test(e),
		},
		"/planets/scripts/set_enabled": {
			planetId: (e) => Number.isInteger(e) && e > 0,
			enabled: (e) => typeof e == `boolean`,
			name: (e) =>
				e === void 0 || (typeof e == `string` && /^[a-z0-9_-]{1,32}$/i.test(e)),
		},
		"/planets/scripts/folder": {
			planetId: (e) => Number.isInteger(e) && e > 0,
			op: (e) =>
				e === `move` || e === `create` || e === `rename` || e === `delete`,
			path: (e) => e === `` || m6(e),
			name: (e) =>
				e === void 0 || (typeof e == `string` && /^[a-z0-9_-]{1,32}$/i.test(e)),
			newPath: (e) => e === void 0 || m6(e),
		},
		"/planets/scripts/get_version": {
			planetId: (e) => Number.isInteger(e) && e > 0,
			name: (e) => typeof e == `string` && /^[a-z0-9_-]{1,32}$/i.test(e),
			versionId: (e) => Number.isSafeInteger(e) && e > 0,
		},
		"/replays/list": {
			mode: (e) =>
				e === void 0 || (typeof e == `string` && /^[a-z0-9_]{1,32}$/.test(e)),
		},
		"/replays/save": {
			replayId: (e) => typeof e == `string` && /^[0-9a-f-]{8,64}$/i.test(e),
			name: (e) =>
				e == null || ((0, N.isString)(e) && (0, u6.default)(e, { max: 255 })),
		},
		"/replays/rename": {
			id: (e) => Number.isInteger(e) && e > 0,
			name: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 255 }),
		},
		"/replays/delete": { id: (e) => Number.isInteger(e) && e > 0 },
		"/replays/watch": { id: (e) => Number.isInteger(e) && e > 0 },
		"/planets/follow": { planetId: (e) => Number.isInteger(e) && e > 0 },
		"/planets/unfollow": { planetId: (e) => Number.isInteger(e) && e > 0 },
		"/mods/publish": {
			pack: (e) => e === void 0 || (typeof e == `object` && !!e),
			script: (e) => e === void 0 || (typeof e == `object` && !!e),
			modId: (e) => e === void 0 || (Number.isInteger(e) && e > 0),
			tags: (e) =>
				e === void 0 ||
				(Array.isArray(e) &&
					e.length <= 8 &&
					e.every((e) => typeof e == `string` && e.length <= 32)),
			copiedFrom: (e) => e === void 0 || (Number.isInteger(e) && e > 0),
			thumbnail: (e) =>
				e === void 0 ||
				e === `` ||
				(typeof e == `string` &&
					e.length <= 24 * 1024 &&
					e.startsWith(`data:image/`)),
		},
		"/mods/list": {
			sort: (e) =>
				e === void 0 ||
				e === `trending` ||
				e === `popular` ||
				e === `stars` ||
				e === `recent`,
			kind: (e) => e === void 0 || e === `pack` || e === `script`,
			tag: (e) => e === void 0 || (typeof e == `string` && e.length <= 32),
			mine: (e) => e === void 0 || typeof e == `boolean`,
			includeBuiltin: (e) => e === void 0 || typeof e == `boolean`,
			builtinOnly: (e) => e === void 0 || typeof e == `boolean`,
			search: (e) => e === void 0 || (typeof e == `string` && e.length <= 128),
			author: (e) => e === void 0 || (typeof e == `string` && e.length <= 64),
			cursor: (e) => e === void 0 || (Number.isInteger(e) && e >= 0),
		},
		"/mods/get": { id: (e) => Number.isInteger(e) && e > 0 },
		"/mods/shared": { id: (e) => Number.isInteger(e) && e > 0 },
		"/players/profile": {
			username: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e.trim(), { min: 1, max: 32 }),
		},
		"/mods/builtin_state": {
			ids: (e) =>
				Array.isArray(e) &&
				e.length <= 64 &&
				e.every((e) => typeof e == `string` && e.length > 0 && e.length <= 64),
			meta: (e) =>
				e === void 0 ||
				(Array.isArray(e) &&
					e.length <= 64 &&
					e.every((e) => typeof e == `object` && !!e)),
		},
		"/mods/install": { id: (e) => Number.isInteger(e) && e > 0 },
		"/mods/star": {
			id: (e) => Number.isInteger(e) && e > 0,
			star: (e) => typeof e == `boolean`,
		},
		"/mods/report": {
			id: (e) => Number.isInteger(e) && e > 0,
			reason: (e) => e === void 0 || (typeof e == `string` && e.length <= 256),
		},
		"/mods/delete": { id: (e) => Number.isInteger(e) && e > 0 },
		"/shaderpacks/list": {
			sort: (e) =>
				e === void 0 || e === `popular` || e === `favorites` || e === `recent`,
			search: (e) => e === void 0 || (typeof e == `string` && e.length <= 128),
			author: (e) => e === void 0 || (typeof e == `string` && e.length <= 64),
			tag: (e) => e === void 0 || (typeof e == `string` && e.length <= 32),
			cursor: (e) => e === void 0 || (Number.isInteger(e) && e >= 0),
		},
		"/shaderpacks/get": { id: (e) => Number.isInteger(e) && e > 0 },
		"/shaderpacks/applied": { id: (e) => Number.isInteger(e) && e > 0 },
		"/shaderpacks/publish": {
			pack: (e) => typeof e == `object` && !!e,
			name: (e) => typeof e == `string` && e.length <= 256,
			description: (e) =>
				e === void 0 || (typeof e == `string` && e.length <= 2048),
			tags: (e) =>
				e === void 0 ||
				(Array.isArray(e) &&
					e.length <= 8 &&
					e.every((e) => typeof e == `string` && e.length <= 32)),
			packId: (e) => e === void 0 || (Number.isInteger(e) && e > 0),
			thumbnail: (e) =>
				e === void 0 ||
				e === `` ||
				(typeof e == `string` &&
					e.length <= 256 * 1024 &&
					e.startsWith(`data:image/`)),
		},
		"/shaderpacks/mine": {
			favoritesOnly: (e) => e === void 0 || typeof e == `boolean`,
			cursor: (e) => e === void 0 || (Number.isInteger(e) && e >= 0),
		},
		"/shaderpacks/favorited": {
			ids: (e) =>
				Array.isArray(e) &&
				e.length <= 100 &&
				e.every((e) => Number.isInteger(e) && e > 0),
		},
		"/shaderpacks/favorite": {
			id: (e) => Number.isInteger(e) && e > 0,
			favorite: (e) => typeof e == `boolean`,
		},
		"/shaderpacks/report": {
			id: (e) => Number.isInteger(e) && e > 0,
			reason: (e) => e === void 0 || (typeof e == `string` && e.length <= 256),
		},
		"/shaderpacks/delete": { id: (e) => Number.isInteger(e) && e > 0 },
		"/planets/your_planets": {},
		"/planets/record_source": {
			planetId: (e) => Number.isInteger(e) && e > 0,
			source: (e) => typeof e == `string` && e6.includes(e),
		},
		"/metrics/record_entry": {
			entryPath: (e) => typeof e == `string` && g0e.includes(e),
			source: (e) => e == null || (typeof e == `string` && _0e.includes(e)),
			mode: (e) => e == null || (typeof e == `string` && e.length <= 48),
		},
		"/metrics/ad_event": {
			kind: (e) => typeof e == `string` && p0e.includes(e),
			phase: (e) => typeof e == `string` && m0e.includes(e),
			arm: (e) => !e || ((0, N.isString)(e) && /^[a-z0-9_-]{1,16}$/i.test(e)),
		},
		"/planets/stats": { planetId: (e) => Number.isInteger(e) && e > 0 },
		"/planets/friends_playing": {},
		"/creator/notices": {
			persistDigest: (e) => e == null || typeof e == `boolean`,
		},
		"/creator/notices/ack": {
			weekStart: (e) => typeof e == `string` && /^\d{4}-\d{2}-\d{2}$/.test(e),
		},
		"/creator/stats": {},
		"/creator/rankings": {},
		"/creator/rankings/with_self": {},
		"/creator/boost/status": {},
		"/creator/boost/start": { planetId: (e) => Number.isInteger(e) && e > 0 },
		"/planets/by_creator": {
			username: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 32 }),
		},
		"/rewarded_ad/start": {},
		"/rewarded_ad": {
			ticket: (e) =>
				e == null ||
				((0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 512 })),
		},
		"/shop/gift_rank": { username: h6, rank: h6 },
		"/shop/purchase_rank": { rank: h6 },
		"/shop/upgrade_preview": { rank: h6 },
		"/shop/upgrade_subscription": { rank: h6 },
		"/shop/subscription/list": {},
		"/shop/subscription/update": { subscription: h6, active: h6 },
		"/unbox": {},
		"/worlds/delete": { id: h6 },
		"/worlds/list": {},
		"/worlds/rename": { id: h6, name: h6 },
		"/worlds/stop": { id: h6 },
		"/worlds/update_settings": { id: h6 },
		"/worlds/set_splash_art": {
			id: h6,
			image: (e) =>
				e == null ||
				((0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: eJe })),
			auto: h6,
		},
		"/accounts/update": { serverId: h6 },
		"/accounts/info": {},
		"/accounts/get": {},
		"/discord_login": { code: h6 },
		"/party/join": { code: h6 },
		"/party/create": {},
		"/party/leave": {},
		"/party/heartbeat": {},
		"/script/assist": {
			mode: (e) =>
				(0, N.isString)(e) &&
				(0, l6.default)(e, [`generate`, `fix`, `explain`, `chat`]),
			prompt: (e) =>
				(0, N.isString)(e) && (0, u6.default)(String(e), { max: 4e3 }),
			currentScript: (e) =>
				e === void 0 ||
				((0, N.isString)(e) && (0, u6.default)(String(e), { max: 128 * 1024 })),
			scriptName: (e) =>
				e === void 0 ||
				((0, N.isString)(e) && (0, u6.default)(String(e), { max: 64 })),
			errors: (e) =>
				e === void 0 ||
				((0, N.isString)(e) && (0, u6.default)(String(e), { max: 8e3 })),
			worldContent: (e) =>
				e === void 0 ||
				((0, N.isString)(e) && (0, u6.default)(String(e), { max: 8e3 })),
			model: (e) =>
				e === void 0 || (0, l6.default)(e, [`deepseek-v4`, `deepseek-v4-pro`]),
			history: (e) =>
				e === void 0 ||
				(Array.isArray(e) &&
					e.length <= 16 &&
					e.every(
						(e) =>
							e != null &&
							(0, N.isString)(e.role) &&
							(0, l6.default)(e.role, [`user`, `assistant`]) &&
							(0, N.isString)(e.content) &&
							(0, u6.default)(String(e.content), { max: 8e3 }),
					)),
			otherScripts: (e) =>
				e === void 0 ||
				(Array.isArray(e) &&
					e.length <= 32 &&
					e.every(
						(e) =>
							e != null &&
							(0, N.isString)(e.name) &&
							(0, u6.default)(String(e.name), { max: 64 }) &&
							(0, N.isString)(e.source) &&
							(0, u6.default)(String(e.source), { max: 128 * 1024 }),
					)),
		},
		"/script/assist/title": {
			prompt: (e) =>
				(0, N.isString)(e) && (0, u6.default)(String(e), { max: 4e3 }),
		},
		"/script/assist/ad_restore/start": {},
		"/script/assist/ad_restore": {
			ticket: (e) =>
				e == null ||
				((0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 512 })),
		},
		"/update_status": {},
		"/minigames/published": {},
		"/version/latest_client": {},
		"/news": {},
		"/funnel/beacon": {
			step: (e) => (0, u6.default)(e, { min: 1, max: 24 }),
			surface: (e) => (0, u6.default)(e, { min: 1, max: 16 }),
			device: (e) => (0, u6.default)(e, { min: 1, max: 8 }),
		},
		"/referrals/arrival": {
			metricsId: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 36 }),
			source: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 16 }),
			ref: (e) =>
				e == null || ((0, N.isString)(e) && (0, u6.default)(e, { max: 36 })),
			by: (e) =>
				e == null || ((0, N.isString)(e) && (0, u6.default)(e, { max: 20 })),
			code: (e) =>
				e == null || ((0, N.isString)(e) && (0, u6.default)(e, { max: 32 })),
			surface: (e) => (0, u6.default)(e, { min: 1, max: 16 }),
			device: (e) => (0, u6.default)(e, { min: 1, max: 8 }),
			firstSeenDays: (e) =>
				e == null || (Number.isInteger(Number(e)) && Number(e) >= 0),
		},
		"/ab/beacon": {
			test: (e) =>
				(0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 16 }),
			arm: (e) => (0, N.isString)(e) && (0, u6.default)(e, { min: 1, max: 16 }),
			age: (e) =>
				Number.isInteger(Number(e)) && Number(e) >= -1 && Number(e) <= 1e4,
			surface: (e) => (0, u6.default)(e, { min: 1, max: 16 }),
			device: (e) => (0, u6.default)(e, { min: 1, max: 8 }),
		},
		"/geo": {},
		"/regions": {},
	},
	K0e = () => {
		let { t: e } = Rw(),
			{ email: t, setEmail: n, goToStep: r } = r4(),
			[i, a] = (0, k.useState)(!0),
			[o, s] = (0, k.useState)(``),
			[c, l] = (0, k.useState)(!1);
		return (
			(0, k.useEffect)(() => {
				sessionStorage.removeItem(`create-username`),
					sessionStorage.removeItem(`create-password`),
					sessionStorage.removeItem(`create-confirm-password`);
			}, []),
			(0, K.jsxs)(O, {
				w: `full`,
				gap: 4,
				children: [
					!Q.isCrazyGames &&
						(0, K.jsxs)(K.Fragment, {
							children: [
								(0, K.jsx)(q3, { type: `signup` }),
								(0, K.jsx)(J3, {}),
							],
						}),
					(0, K.jsx)(`form`, {
						style: { width: `100%` },
						onSubmit: async (e) => {
							if (
								(e.preventDefault(),
								!G0e[`/accounts/email/start_verify`].email(t))
							) {
								a(!1);
								return;
							}
							try {
								await We.publicRequest(
									`/accounts/email/start_verify`,
									{ email: t, turnstile: await lQ() },
									l,
								),
									r(`signup-verify`);
							} catch (e) {
								s(Q3(e));
							}
						},
						children: (0, K.jsxs)(O, {
							gap: 3,
							w: `full`,
							children: [
								(0, K.jsx)(M3, {
									style: { width: `100%` },
									text: e(`auth.email`),
									children: (0, K.jsx)(j3, {
										onChange: (e) => {
											n(e.target.value), a(!0), s(``);
										},
										value: t,
										inputProps: { autoFocus: !0, type: `email` },
										error: !i,
										errorText: e(`auth.emailInvalid`),
									}),
								}),
								(0, K.jsx)(D3, { children: o }),
								(0, K.jsx)(Wr, {
									type: `submit`,
									colorScheme: `green`,
									w: `full`,
									disabled: !i,
									loading: c,
									rightIcon: (0, K.jsx)(v4, {}),
									children: e(`auth.signup.continue`),
								}),
							],
						}),
					}),
					(0, K.jsx)(Y3, {
						prompt: e(`auth.signup.haveAccountPrompt`),
						action: e(`auth.signup.signInInstead`),
						onClick: () => r(`signin`),
					}),
				],
			})
		);
	};
function q0e(e = 0) {
	let [t, n] = (0, k.useState)(e);
	return (
		(0, k.useEffect)(() => {
			if (t <= 0) return;
			let e = setTimeout(() => n(t - 1), 1e3);
			return () => clearTimeout(e);
		}, [t]),
		{ cooldown: t, start: () => n(30), reset: () => n(0) }
	);
}
var J0e = () => {
		let { t: e } = Rw(),
			{ email: t, goToStep: n } = r4(),
			[r, i] = (0, k.useState)(``),
			[a, o] = (0, k.useState)(!1),
			[s, c] = (0, k.useState)(``),
			l = q0e(30),
			[u, d] = (0, k.useState)(!1),
			[f, p] = (0, k.useState)(``),
			m = async () => {
				if (!(l.cooldown > 0 || u)) {
					c(``), p(``);
					try {
						await We.publicRequest(
							`/accounts/email/start_verify`,
							{ email: t, turnstile: await lQ() },
							d,
						),
							l.start(),
							p(e(`auth.verify.resent`));
					} catch (e) {
						c(Q3(e)), l.start();
					}
				}
			};
		return (0, K.jsxs)(O, {
			gap: 5,
			w: `full`,
			children: [
				(0, K.jsx)(`form`, {
					style: { width: `100%` },
					onSubmit: async (i) => {
						if ((i.preventDefault(), !G0e[`/accounts/email/verify`].code(r))) {
							c(e(`auth.verify.invalidCode`));
							return;
						}
						o(!0);
						try {
							let e = await We.publicRequest(`/accounts/email/verify`, {
								email: t,
								code: r,
							});
							sessionStorage.setItem(
								`oauth`,
								JSON.stringify({ type: `email`, token: e.token }),
							),
								n(`signup-finish`);
						} catch (e) {
							c(Q3(e));
						}
						o(!1);
					},
					children: (0, K.jsxs)(O, {
						w: `full`,
						gap: 4,
						children: [
							(0, K.jsx)(j3, {
								value: r,
								onChange: (e) => i(e.target.value.trim()),
								inputProps: {
									autoFocus: !0,
									placeholder: e(`auth.verify.codePlaceholder`),
									maxLength: 6,
									inputMode: `numeric`,
								},
								style: {
									textAlign: `center`,
									letterSpacing: `0.4em`,
									paddingLeft: `0.4em`,
									fontSize: `1.6em`,
									fontWeight: 700,
								},
							}),
							(0, K.jsx)(D3, { children: s }),
							(0, K.jsxs)(q, {
								w: `full`,
								gap: 4,
								children: [
									(0, K.jsx)(Wr, {
										onClick: () => n(`signup-email`),
										children: e(`common.back`),
									}),
									(0, K.jsx)(Wr, {
										type: `submit`,
										colorScheme: `green`,
										loading: a,
										rightIcon: (0, K.jsx)(v4, {}),
										children: e(`auth.next`),
									}),
								],
							}),
						],
					}),
				}),
				(0, K.jsxs)(O, {
					gap: 1,
					children: [
						l.cooldown > 0
							? (0, K.jsx)(w, {
									fontSize: `sm`,
									opacity: 0.6,
									children: e(`auth.verify.resendIn`, { seconds: l.cooldown }),
								})
							: (0, K.jsx)(w, {
									as: `span`,
									role: `button`,
									tabIndex: 0,
									fontSize: `sm`,
									color: `#7fb3ff`,
									textDecoration: `underline`,
									cursor: u ? `default` : `pointer`,
									onClick: m,
									onKeyDown: (e) => {
										(e.key === `Enter` || e.key === ` `) &&
											(e.preventDefault(), m());
									},
									children: e(
										u ? `auth.verify.resending` : `auth.verify.resend`,
									),
								}),
						f &&
							(0, K.jsx)(w, {
								fontSize: `sm`,
								color: `rgb(76, 175, 80)`,
								children: f,
							}),
					],
				}),
			],
		});
	},
	Y0e = ({
		checked: e,
		disabled: t,
		colorScheme: n,
		onChange: r,
		children: i,
		...a
	}) =>
		(0, K.jsxs)(yve, {
			checked: e,
			disabled: t,
			colorPalette: n,
			onCheckedChange: (e) => r?.({ target: { checked: e.checked === !0 } }),
			onMouseUp: () => {
				Kr();
			},
			...a,
			children: [
				(0, K.jsx)(Cve, {}),
				(0, K.jsx)(Sve, {
					borderRadius: 0,
					borderWidth: `2px`,
					borderStyle: `solid`,
					borderColor: `rgba(160, 160, 160, 1)`,
				}),
				i != null && i !== `` && (0, K.jsx)(bve, { children: i }),
			],
		}),
	X0e = (e) => {
		if (!e) return { score: 0, label: ``, color: `transparent` };
		let t = 0;
		e.length >= 6 && t++,
			e.length >= 10 && t++,
			/[a-z]/.test(e) && /[A-Z]/.test(e) && t++,
			/\d/.test(e) && t++,
			/[^a-zA-Z0-9]/.test(e) && t++,
			e.length < 6 && (t = Math.min(t, 1));
		let n = Math.min(t, 4);
		switch (n) {
			case 1:
				return { score: n, label: `Weak`, color: `#f44336` };
			case 2:
				return { score: n, label: `Fair`, color: `#ff9800` };
			case 3:
				return { score: n, label: `Good`, color: `#ffc107` };
			case 4:
				return { score: n, label: `Strong`, color: `#4caf50` };
			default:
				return { score: 1, label: `Weak`, color: `#f44336` };
		}
	},
	Z0e = 4,
	Q0e = ({ password: e }) => {
		let { score: t, label: n, color: r } = X0e(e);
		return (0, K.jsxs)(O, {
			w: `full`,
			align: `stretch`,
			gap: 1,
			mt: 1,
			children: [
				(0, K.jsx)(q, {
					w: `full`,
					gap: `0.4em`,
					children: Array.from({ length: Z0e }).map((e, n) =>
						(0, K.jsx)(
							`div`,
							{
								style: {
									flex: 1,
									height: `0.5em`,
									backgroundColor: n < t ? r : `black`,
									boxShadow: `inset 0 0 0 2px rgba(160, 160, 160, 1)`,
									transition: `background-color 0.15s`,
								},
							},
							n,
						),
					),
				}),
				(0, K.jsx)(w, {
					fontSize: Lr(`0.7em`, `0.8em`, `0.9em`),
					color: r,
					h: `1.2em`,
					alignSelf: `end`,
					textTransform: `uppercase`,
					children: n,
				}),
			],
		});
	};
function g6(e, t) {
	let [n, r] = (0, k.useState)(e);
	return (
		(0, k.useEffect)(() => {
			let n = setTimeout(() => {
				r(e);
			}, t);
			return () => {
				clearTimeout(n);
			};
		}, [e, t]),
		n
	);
}
function _6(e, t) {
	let [n, r] = (0, k.useState)(JSON.parse(window.localStorage.getItem(e)) || t);
	return (
		(0, k.useEffect)(() => {
			typeof window < `u` && window.localStorage.setItem(e, JSON.stringify(n));
		}, [e, n]),
		[n, r]
	);
}
function v6(e, t) {
	let [n, r] = (0, k.useState)(t);
	return (
		(0, k.useEffect)(() => {
			let n = window.sessionStorage.getItem(e);
			r(n ? JSON.parse(n) : t);
		}, [e]),
		(0, k.useEffect)(() => {
			typeof window < `u` &&
				window.sessionStorage.setItem(e, JSON.stringify(n));
		}, [e, n]),
		[n, r]
	);
}
function y6(e) {
	let [t, n] = (0, k.useState)(() =>
		typeof window < `u` ? window.matchMedia(e).matches : !1,
	);
	return (
		(0, k.useEffect)(() => {
			let t = window.matchMedia(e),
				r = () => n(t.matches);
			return (
				r(),
				t.addEventListener(`change`, r),
				() => t.removeEventListener(`change`, r)
			);
		}, [e]),
		t
	);
}
function b6(e, t, n) {
	let [r, i] = (0, k.useState)(``);
	return (
		(0, k.useEffect)(() => {
			if (!(0, u6.default)(e, { min: 3, max: 20 })) {
				i(n.length);
				return;
			}
			if (e.match(/[^a-zA-Z0-9_]/)) {
				i(n.chars);
				return;
			}
			i(``);
		}, [t]),
		r
	);
}
var $0e = () => {
		let { t: e } = Rw(),
			{ goToStep: t } = r4(),
			[n, r] = v6(`create-username`, ``),
			i = g6(n, 800),
			[a, o] = v6(`create-password`, ``),
			s = g6(a, 800),
			[c, l] = v6(`create-confirm-password`, ``),
			u = g6(c, 800),
			[d, f] = (0, k.useState)(!1),
			[p, m] = (0, k.useState)(``),
			[h, g] = (0, k.useState)(!1),
			{ updateProfile: _, profile: v } = (0, k.useContext)(yQ),
			y = v?.isGuest === !0,
			b = JSON.parse(sessionStorage.getItem(`oauth`)),
			ee = b && b.type === `email`,
			te = ee && (s.length < 6 || u.length < 6),
			ne = b6(n, i, {
				length: e(`auth.signup.usernameLength`),
				chars: e(`auth.signup.usernameChars`),
			});
		return (0, K.jsx)(`form`, {
			style: { width: `100%` },
			onSubmit: async (e) => {
				if ((e.preventDefault(), !d)) {
					f(!0);
					try {
						if (y || (await fQ.promoteForSignup()))
							await vQ.upgradeGuest({
								username: n,
								password: a,
								type: b.type,
								token: b.token,
								inviteCode: sessionStorage.getItem(`inviteCode`),
							});
						else {
							let e = await vQ.signUp({
								username: n,
								password: a,
								type: b.type,
								token: b.token,
								inviteCode: sessionStorage.getItem(`inviteCode`),
							});
							ot() || localStorage.setItem(pe, e.session);
						}
						sessionStorage.removeItem(`oauth`), _(), t(`signup-done`);
					} catch (e) {
						m(Q3(e));
					} finally {
						f(!1);
					}
				}
			},
			children: (0, K.jsxs)(O, {
				w: `full`,
				gap: 4,
				children: [
					(0, K.jsxs)(O, {
						w: `full`,
						gap: 3,
						children: [
							(0, K.jsx)(M3, {
								text: e(`auth.signup.username`),
								children: (0, K.jsx)(j3, {
									value: n,
									onChange: (e) => r(e.target.value.replace(` `, `_`)),
									width: `100%`,
									inputProps: { autoFocus: !0, maxLength: 20 },
									errorText: ne,
									error: i.length > 0 && ne.length > 0,
								}),
							}),
							ee &&
								(0, K.jsxs)(Nr, {
									direction: [`column`, `row`],
									w: `full`,
									children: [
										(0, K.jsxs)(M3, {
											text: e(`auth.signup.password`),
											children: [
												(0, K.jsx)(j3, {
													value: a,
													onChange: (e) => o(e.target.value),
													inputProps: { type: `password` },
													errorText: e(`auth.signup.passwordTooShort`),
													error: s.length > 0 && s.length < 6,
												}),
												(0, K.jsx)(Q0e, { password: a }),
											],
										}),
										(0, K.jsx)(M3, {
											text: e(`auth.signup.confirmPassword`),
											children: (0, K.jsx)(j3, {
												value: c,
												onChange: (e) => l(e.target.value),
												inputProps: { type: `password` },
												errorText: e(`auth.signup.passwordsNoMatch`),
												error: s !== u && u.length > 0,
											}),
										}),
									],
								}),
							(0, K.jsx)(w, {
								fontSize: D.caption,
								color: `whiteAlpha.600`,
								w: `full`,
								children: e(`auth.signup.usernameRules`),
							}),
						],
					}),
					(0, K.jsxs)(q, {
						gap: `1em`,
						alignSelf: `start`,
						children: [
							(0, K.jsx)(Y0e, {
								checked: h,
								onChange: (e) => g(e.target.checked),
							}),
							(0, K.jsx)(w, {
								fontSize: D.caption,
								children: (0, K.jsx)(Lw, {
									i18nKey: `auth.signup.agreeTerms`,
									components: {
										eula: (0, K.jsx)(iB, { to: `/eula` }),
										privacy: (0, K.jsx)(iB, { to: `/privacy` }),
									},
								}),
							}),
						],
					}),
					(0, K.jsx)(w, {
						fontSize: D.caption,
						color: `whiteAlpha.600`,
						w: `full`,
						children: (0, K.jsx)(Lw, {
							i18nKey: `auth.signup.googleNotice`,
							components: {
								privacy: (0, K.jsx)(`a`, {
									href: `https://policies.google.com/privacy`,
									target: `_blank`,
									rel: `noreferrer`,
								}),
								terms: (0, K.jsx)(`a`, {
									href: `https://policies.google.com/terms`,
									target: `_blank`,
									rel: `noreferrer`,
								}),
							},
						}),
					}),
					(0, K.jsx)(D3, { alignSelf: `start`, children: p }),
					(0, K.jsxs)(q, {
						w: `full`,
						gap: 4,
						children: [
							!Q.isCrazyGames &&
								(0, K.jsx)(Wr, {
									onClick: () => t(`signup-email`),
									children: e(`common.cancel`),
								}),
							(0, K.jsx)(Wr, {
								type: `submit`,
								colorScheme: `green`,
								disabled: te || n.length < 3 || ne.length > 0 || !h || d,
								loading: d,
								children: e(`auth.signup.createAccount`),
							}),
						],
					}),
				],
			}),
		});
	},
	e2e = () => {
		let { t: e } = Rw(),
			{ closeAuth: t } = r4();
		return (0, K.jsx)(O, {
			w: `full`,
			children: (0, K.jsx)(Wr, {
				colorScheme: `green`,
				w: `full`,
				onClick: t,
				rightIcon: (0, K.jsx)(v4, {}),
				children: e(`auth.signup.backToTitle`),
			}),
		});
	},
	t2e = () => {
		let { t: e } = Rw(),
			[t, n] = (0, k.useState)(!1),
			[r, i] = (0, k.useState)(``),
			a = g6(r, 500),
			[o, s] = (0, k.useState)(``),
			[c, l] = (0, k.useState)(``),
			[u, d] = (0, k.useState)(!1),
			[f, p] = (0, k.useState)(e(`auth.reset.submit`)),
			[m, h] = (0, k.useState)(0);
		return (
			(0, k.useEffect)(() => {
				a && n((0, c6.default)(a));
			}, [a]),
			(0, K.jsxs)(O, {
				w: `full`,
				gap: 5,
				children: [
					Q.isCrazyGames && !Q.isDiscordActivity && (0, K.jsx)(X3, {}),
					(0, K.jsx)(M3, {
						text: e(`auth.email`),
						children: (0, K.jsx)(j3, {
							width: `100%`,
							onChange: (e) => {
								i(e.target.value), s(``);
							},
							value: r,
							inputProps: { autoFocus: !0, type: `email` },
							error: !t && a !== ``,
							errorText: e(`auth.emailInvalid`),
						}),
					}),
					(0, K.jsx)(Wr, {
						onClick: async () => {
							if ((0, c6.default)(r)) {
								if ((d(!0), h(m + 1), m >= 1)) {
									p(e(`auth.reset.pleaseWait`)),
										setTimeout(function () {
											d(!1), p(e(`auth.reset.resubmit`));
										}, 30 * 1e3);
									return;
								}
								try {
									let t = ``;
									try {
										t = await lQ();
									} catch (e) {
										S.warn(
											`Turnstile unavailable for password reset, continuing without it`,
											e,
										);
									}
									await We.publicRequest(`/accounts/password/reset/start`, {
										email: r,
										turnstile: t,
									}),
										p(e(`auth.reset.resubmit`)),
										s(``),
										l(e(`auth.reset.emailSent`)),
										setTimeout(() => {
											l(``);
										}, 5e3);
								} catch (e) {
									s(Q3(e));
								}
								d(!1);
							}
						},
						disabled: !t,
						loading: u,
						colorScheme: `green`,
						w: `full`,
						children: f,
					}),
					(0, K.jsx)(D3, { m: `0.4em 0.2em`, children: o }),
					(0, K.jsx)(`p`, {
						style: { color: `lime`, margin: `0.4em 0.2em` },
						children: c,
					}),
				],
			})
		);
	},
	n2e = ({ control: e, labels: t }) => {
		let {
			password: n,
			setPassword: r,
			confirmPassword: i,
			setConfirmPassword: a,
			debouncedPassword: o,
			passwordDoNotMatch: s,
		} = e;
		return (0, K.jsxs)(K.Fragment, {
			children: [
				(0, K.jsxs)(M3, {
					text: t.password,
					children: [
						(0, K.jsx)(j3, {
							type: `password`,
							value: n,
							onChange: (e) => r(e.target.value),
							errorText: t.tooShort,
							error: o.length > 0 && o.length < 6,
						}),
						(0, K.jsx)(Q0e, { password: n }),
					],
				}),
				(0, K.jsx)(M3, {
					text: t.confirm,
					children: (0, K.jsx)(j3, {
						type: `password`,
						value: i,
						onChange: (e) => a(e.target.value),
						errorText: t.noMatch,
						error: s,
					}),
				}),
			],
		});
	};
function r2e() {
	let [e, t] = (0, k.useState)(``),
		[n, r] = (0, k.useState)(``),
		i = g6(e, 800),
		a = g6(n, 800),
		o = i.length < 6 || a.length < 6;
	return {
		password: e,
		setPassword: t,
		confirmPassword: n,
		setConfirmPassword: r,
		debouncedPassword: i,
		passwordMissing: o,
		passwordDoNotMatch: i !== a && !o,
		reset: () => {
			t(``), r(``);
		},
	};
}
var i2e = () => {
		let { t: e } = Rw(),
			{ resetToken: t, goToStep: n } = r4(),
			r = r2e(),
			[i, a] = (0, k.useState)(``),
			[o, s] = (0, k.useState)(!1);
		return (0, K.jsx)(`form`, {
			style: { width: `100%` },
			onSubmit: async (e) => {
				e.preventDefault(), s(!0);
				try {
					await We.publicRequest(`/accounts/password/reset/submit`, {
						password: r.password,
						token: t,
					}),
						s(!1),
						n(`reset-success`);
				} catch (e) {
					a(Q3(e));
				}
				s(!1);
			},
			children: (0, K.jsxs)(O, {
				gap: 4,
				w: `full`,
				pb: 2,
				children: [
					(0, K.jsx)(n2e, {
						control: r,
						labels: {
							password: e(`auth.reset.newPassword`),
							confirm: e(`auth.signup.confirmPassword`),
							tooShort: e(`auth.signup.passwordTooShort`),
							noMatch: e(`auth.signup.passwordsNoMatch`),
						},
					}),
					(0, K.jsx)(D3, { children: i }),
					(0, K.jsx)(Wr, {
						type: `submit`,
						colorScheme: `green`,
						w: `full`,
						disabled: r.passwordMissing || r.passwordDoNotMatch,
						loading: o,
						children: e(`auth.reset.reset`),
					}),
				],
			}),
		});
	},
	a2e = () => {
		let { t: e } = Rw(),
			{ goToStep: t } = r4();
		return (0, K.jsx)(O, {
			w: `full`,
			children: (0, K.jsx)(Wr, {
				colorScheme: `green`,
				w: `full`,
				onClick: () => t(`signin`),
				children: e(`account.signIn`),
			}),
		});
	},
	o2e = () => {
		let e = (0, k.useRef)(null);
		return (
			(0, k.useEffect)(() => (cQ(e.current), () => cQ(null)), []),
			(0, K.jsx)(`div`, {
				ref: e,
				"data-turnstile-slot": !0,
				style: {
					width: `100%`,
					display: `flex`,
					flexDirection: `column`,
					alignItems: `center`,
				},
			})
		);
	},
	s2e = {
		signin: f0e,
		"signup-email": K0e,
		"signup-verify": J0e,
		"signup-finish": $0e,
		"signup-done": e2e,
		"reset-start": t2e,
		"reset-submit": i2e,
		"reset-success": a2e,
	},
	x6 = `#5ad46a`,
	S6 = `#5aa8ff`,
	c2e = `#ffb454`,
	l2e = () => {
		let { t: e } = Rw(),
			{ isOpen: t, step: n, closeAuth: r } = r4(),
			i = {
				signin: {
					icon: (0, K.jsx)($4, {}),
					accent: x6,
					title: e(`auth.signin.title`),
					subtitle: e(`auth.signin.subtitle`),
				},
				"signup-email": {
					icon: (0, K.jsx)(b3, {}),
					accent: S6,
					title: e(`auth.signup.emailTitle`),
					subtitle: e(`auth.signup.emailSubtitle`),
				},
				"signup-verify": {
					icon: (0, K.jsx)(Y4, {}),
					accent: S6,
					title: e(`auth.signup.verifyTitle`),
					subtitle: e(`auth.verify.instructions`),
				},
				"signup-finish": {
					icon: (0, K.jsx)(c3, {}),
					accent: S6,
					title: e(`auth.signup.finishTitle`),
					subtitle: e(`auth.signup.finishSubtitle`),
					size: [`sm`, `lg`, `2xl`],
				},
				"signup-done": {
					icon: (0, K.jsx)(s3, {}),
					accent: x6,
					title: e(`auth.signup.done`),
					subtitle: e(`auth.signup.doneSubtitle`),
				},
				"reset-start": {
					icon: (0, K.jsx)(U4, {}),
					accent: c2e,
					title: e(`auth.reset.heading`),
					subtitle: e(`auth.reset.startSubtitle`),
				},
				"reset-submit": {
					icon: (0, K.jsx)(U4, {}),
					accent: c2e,
					title: e(`auth.reset.setNewPassword`),
					subtitle: e(`auth.reset.submitSubtitle`),
				},
				"reset-success": {
					icon: (0, K.jsx)(S4, {}),
					accent: x6,
					title: e(`auth.reset.successTitle`),
					subtitle: e(`auth.reset.successSubtitle`),
				},
			}[n],
			a = s2e[n];
		return (0, K.jsxs)(m4, {
			isOpen: t,
			onClose: r,
			icon: i.icon,
			accent: i.accent,
			title: i.title,
			subtitle: i.subtitle,
			size: i.size ?? `lg`,
			children: [a && (0, K.jsx)(a, {}), t && (0, K.jsx)(o2e, {})],
		});
	},
	C6 = ({ mode: e, step: t, withToken: n }) => {
		let { openAuth: r } = r4(),
			i = Gz();
		return (
			(0, k.useEffect)(() => {
				r(e, {
					step: t,
					resetToken: n
						? (new URLSearchParams(window.location.search).get(`token`) ?? ``)
						: void 0,
				}),
					i(`/`, { replace: !0 });
			}, []),
			null
		);
	},
	u2e = `miniblox:chunk-reload-at`,
	d2e = 1e4,
	f2e = !1;
function w6(e) {
	let t = e,
		n = t?.name ?? ``,
		r = t?.message ?? ``;
	return (
		n === `ChunkLoadError` ||
		/failed to fetch dynamically imported module/i.test(r) ||
		/error loading dynamically imported module/i.test(r) ||
		/importing a module script failed/i.test(r)
	);
}
function p2e() {
	if (f2e) return !0;
	let e = 0;
	try {
		e = Number(window.sessionStorage.getItem(u2e)) || 0;
	} catch {}
	if (Date.now() - e < d2e) return !1;
	try {
		window.sessionStorage.setItem(u2e, String(Date.now()));
	} catch {}
	return (f2e = !0), window.location.reload(), !0;
}
typeof window < `u` &&
	window.addEventListener(`vite:preloadError`, () => {
		p2e();
	});
var m2e = k.useSyncExternalStore;
async function h2e(e, t, n) {
	try {
		return await e();
	} catch (r) {
		if (t <= 1 || !w6(r)) throw r;
		return await new Promise((e) => setTimeout(e, n)), h2e(e, t - 1, n * 2);
	}
}
function T6(e, t = {}) {
	let n = { status: `pending` },
		r = new Set(),
		i = (e) => {
			n = e;
			for (let e of r) e();
		},
		a = (e) => (
			r.add(e),
			() => {
				r.delete(e);
			}
		),
		o = () => n,
		s = null,
		c = () =>
			s ||
			((s = h2e(e, 3, 300).then(
				(e) => (i({ status: `loaded`, component: e.default }), e),
				(e) => {
					if (w6(e) && p2e()) return new Promise(() => {});
					throw (i({ status: `error`, error: e }), e);
				},
			)),
			s),
		l = (e = !0) => {
			let t = m2e(a, o, o);
			return (
				e && t.status === `pending` && c().catch(() => {}),
				t.status === `loaded`
			);
		},
		u = (e) => {
			let n = m2e(a, o, o);
			if (n.status === `loaded`) return (0, k.createElement)(n.component, e);
			if (n.status === `error`) throw n.error;
			return c().catch(() => {}), t.fallback ?? null;
		};
	u.displayName = `LazyWithRetry`;
	let d = u;
	return (d.preload = c), (d.useLoaded = l), d;
}
var E6 = () =>
		(0, K.jsx)(GC, {
			position: `fixed`,
			inset: 0,
			zIndex: `modal`,
			bg: `blackAlpha.600`,
			opacity: 0,
			animation: `lazyModalFadeIn 0.15s ease-out 0.12s forwards`,
			children: (0, K.jsx)(Kt, { size: `xl` }),
		}),
	g2e = /^[A-Za-z0-9_.-]{1,32}$/,
	_2e = /^\/player\/([^/?#]+)\/?$/;
function v2e(e) {
	return `/player/${encodeURIComponent(e)}`;
}
function y2e(e, t = window.location.origin) {
	return `${t}${v2e(e)}`;
}
function D6(e) {
	let t = _2e.exec(e);
	if (!t) return null;
	let n;
	try {
		n = decodeURIComponent(t[1]);
	} catch {
		return null;
	}
	return O6(n) ? n : null;
}
function O6(e) {
	return typeof e == `string` && g2e.test(e);
}
function b2e(e) {
	let t = e ? /^(\d{4})-(\d{2})$/.exec(e) : null;
	if (!t) return null;
	let n = Number(t[2]);
	return n < 1 || n > 12
		? null
		: `${[`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`][n - 1]} ${t[1]}`;
}
var k6 = new (class {
	state = { open: !1, username: null };
	listeners = new Set();
	ownsUrl = !1;
	started = !1;
	open(e) {
		O6(e) &&
			(this.start(),
			(this.state = { open: !0, username: e }),
			this.syncUrl(e),
			this.emit());
	}
	close() {
		this.state.open &&
			((this.state = { open: !1, username: this.state.username }),
			this.ownsUrl &&
				typeof window < `u` &&
				D6(window.location.pathname) != null &&
				window.history.replaceState(null, ``, `/`),
			(this.ownsUrl = !1),
			this.emit());
	}
	canonicalize(e) {
		!this.state.open ||
			!O6(e) ||
			e === this.state.username ||
			((this.state = { open: !0, username: e }), this.syncUrl(e), this.emit());
	}
	getSnapshot = () => this.state;
	subscribe = (e) => (
		this.listeners.add(e),
		() => {
			this.listeners.delete(e);
		}
	);
	syncUrl(e) {
		if (typeof window > `u`) return;
		let t = window.location.pathname;
		if (t !== `/` && D6(t) == null) return;
		let n = v2e(e);
		t !== n && window.history.replaceState(null, ``, n), (this.ownsUrl = !0);
	}
	start() {
		this.started ||
			typeof window > `u` ||
			((this.started = !0),
			window.addEventListener(`popstate`, () => {
				this.state.open &&
					D6(window.location.pathname) == null &&
					((this.ownsUrl = !1), this.close());
			}));
	}
	emit() {
		for (let e of this.listeners) e();
	}
})();
function x2e(e) {
	k6.open(e);
}
function S2e() {
	let [e, t] = (0, k.useState)(k6.getSnapshot());
	return (0, k.useEffect)(() => k6.subscribe(() => t(k6.getSnapshot())), []), e;
}
var C2e = T6(() => Jr(() => Promise.resolve().then(() => Cnt), void 0), {
		fallback: (0, K.jsx)(E6, {}),
	}),
	w2e = () => {
		let { open: e, username: t } = S2e();
		return !e || !t
			? null
			: (0, K.jsx)(C2e, {
					isOpen: !0,
					username: t,
					onClose: () => k6.close(),
					onResolved: (e) => k6.canonicalize(e),
				});
	},
	T2e = T6(
		() =>
			Jr(
				() => import(`./MyReportsModal-Cf1BPHKj.js`),
				__vite__mapDeps([8, 1, 2, 3, 4, 5, 9, 10, 11]),
			),
		{ fallback: (0, K.jsx)(E6, {}) },
	),
	E2e = L2(() => {
		let { profile: e } = (0, k.useContext)(yQ),
			t = e?.persistData ? (e.uuid ?? null) : null;
		return (
			(0, k.useEffect)(() => {
				jX.checkOnSignIn(t);
			}, [t]),
			jX.isOpen ? (0, K.jsx)(T2e, {}) : null
		);
	}),
	D2e = (e) => {
		let t = Gz(),
			[, n] = k.useState(!1),
			r = new URLSearchParams(window.location.toString().split(`#`).pop()),
			i = r.get(`access_token`);
		return (
			(0, k.useEffect)(() => {
				(e.type === `discord` && W3(i, r.get(`error`))) ||
					(history.replaceState(null, ``, `/`),
					t(`/`),
					We.userRequest(
						`/accounts/connections/update`,
						{ type: e.type, token: i, connect: !0 },
						n,
					)
						.then((e) => {
							$t({
								title: `Successfully connected Discord account!`,
								status: `success`,
							});
						})
						.catch((e) => {
							(e ||= `Unable to connect Discord account, please try again later.`),
								$t({ title: e, status: `error` });
						}));
			}, []),
			null
		);
	},
	O2e = (e) => {
		let t = Gz(),
			{ signin: n, setSignInError: r } = (0, k.useContext)(yQ),
			{ openAuth: i } = r4(),
			a = new URLSearchParams(window.location.toString().split(`#`).pop()),
			o = { type: e.type, token: a.get(`access_token`) };
		return (
			(0, k.useEffect)(() => {
				(e.type === `discord` && W3(o.token, a.get(`error`))) ||
					(history.replaceState(null, ``, `/`),
					t(`/`),
					e.flow === `signup`
						? (sessionStorage.setItem(`oauth`, JSON.stringify(o)),
							i(`signup`, { step: `signup-finish` }))
						: e.flow === `signin` &&
							(o.token == null
								? (r(`OAuth failed, did you click cancel?`), i(`signin`))
								: n(
										{ type: o.type, token: o.token },
										{
											onNeedsSignup: () =>
												i(`signup`, { step: `signup-finish` }),
											onError: () => i(`signin`),
										},
									)));
			}, []),
			null
		);
	},
	k2e = i((e, t) => {
		var n = Wj();
		t.exports = (e, t, r) => new n(e, r).compare(new n(t, r));
	}),
	A2e = e(
		i((e, t) => {
			var n = k2e();
			t.exports = (e, t, r) => n(e, t, r) > 0;
		})(),
		1,
	),
	j2e = L2(function () {
		let e = (0, k.useContext)(Jj),
			t = e.info,
			[n, r] = (0, k.useState)(() => Y.worldAssetsLoaded);
		if (
			((0, k.useEffect)(() => {
				if (n) return;
				let e = !1;
				return (
					Y.worldAssetsSettled.then(() => {
						e || r(!0);
					}),
					() => {
						e = !0;
					}
				);
			}, [n]),
			!e.inGame())
		)
			return null;
		let i = t.modSpriteLoadActive && t.modSpriteTotal > 0,
			a = t.gameAudioLoadActive,
			o = i || !n;
		if (!a && !o) return null;
		let { modSpriteLoaded: s, modSpriteTotal: c } = t,
			l = i && c > 0 ? (s / c) * 100 : null,
			u = `Loading assets…`;
		return (
			a && !o ? (u = `Loading sounds…`) : !a && o && (u = `Loading textures…`),
			(0, K.jsx)(C, {
				border: `3px solid #4ab3ff`,
				layerStyle: `acrylic`,
				bg: `rgba(74, 179, 255, 0.35)`,
				px: [3, 4],
				py: [2, 3],
				pointerEvents: `none`,
				role: `status`,
				"aria-live": `polite`,
				"aria-label":
					i && c > 0
						? `Loading assets ${s} of ${c}`
						: a && !o
							? `Loading sounds`
							: `Loading assets`,
				children: (0, K.jsxs)(O, {
					align: `stretch`,
					gap: 1.5,
					children: [
						(0, K.jsxs)(q, {
							gap: 2,
							children: [
								l == null
									? (0, K.jsx)(Kt, {
											size: `xs`,
											color: `white`,
											flexShrink: 0,
											animationDuration: `0.8s`,
										})
									: (0, K.jsx)(QC, {
											as: k4,
											color: `white`,
											boxSize: `0.95em`,
											flexShrink: 0,
										}),
								(0, K.jsx)(w, {
									fontSize: D.label,
									color: `white`,
									fontWeight: `bold`,
									lineClamp: 1,
									children: u,
								}),
							],
						}),
						l != null &&
							(0, K.jsxs)(K.Fragment, {
								children: [
									(0, K.jsx)(fw, {
										value: l,
										h: `0.55em`,
										w: `full`,
										border: `2px solid rgba(0,0,0,0.5)`,
										borderRadius: 0,
										colorPalette: `blue`,
										children: (0, K.jsx)(pw, {
											h: `full`,
											w: `full`,
											bg: `gray.700`,
											children: (0, K.jsx)(mw, {}),
										}),
									}),
									(0, K.jsxs)(w, {
										fontSize: `2xs`,
										color: `whiteAlpha.800`,
										alignSelf: `flex-end`,
										children: [s, `/`, c],
									}),
								],
							}),
					],
				}),
			})
		);
	}),
	M2e = 300 * 1e3;
function N2e(e) {
	let t = (0, qj.default)(e),
		n = (0, qj.default)(it);
	return t === null || n === null ? !1 : (0, A2e.default)(t, n);
}
var P2e = ({ accent: e, onClose: t, children: n }) =>
		(0, K.jsxs)(C, {
			position: `relative`,
			border: `3px solid ${e}`,
			layerStyle: `acrylic`,
			bg: e,
			px: [3, 4],
			py: [2, 3],
			pointerEvents: `auto`,
			role: `alert`,
			children: [
				(0, K.jsx)(Tt, {
					position: `absolute`,
					top: 1,
					right: 1,
					size: `sm`,
					color: `white`,
					onClick: t,
				}),
				(0, K.jsx)(C, {
					as: `span`,
					display: `block`,
					pr: 6,
					fontSize: D.label,
					color: `white`,
					lineHeight: `1.3em`,
					children: n,
				}),
			],
		}),
	F2e = () => {
		let [e, t] = (0, k.useState)(!1),
			[n, r] = (0, k.useState)(!1),
			[i, a] = (0, k.useState)(!1),
			o = (0, k2.useFlag)(`maintenance`) && !i,
			s = e && !n;
		return (
			(0, k.useEffect)(() => {
				let e = !1;
				async function n() {
					try {
						let { version: n } = await We.publicRequest(
							`/version/latest_client`,
							{},
						);
						if (e) return;
						N2e(n) && t(!0);
					} catch (e) {
						S.error(`Failed to fetch latest client version`, e);
					}
				}
				n();
				let r = setInterval(n, M2e);
				return () => {
					(e = !0), clearInterval(r);
				};
			}, []),
			(0, K.jsxs)(O, {
				position: `fixed`,
				top: [2, 3, 4],
				right: [2, 3, 4],
				zIndex: 2147483647,
				maxW: [`80vw`, `sm`],
				gap: [2, 3],
				align: `stretch`,
				pointerEvents: `none`,
				children: [
					(0, K.jsx)(j2e, {}),
					o &&
						(0, K.jsx)(P2e, {
							accent: `rgba(200, 0, 0, 0.9)`,
							onClose: () => a(!0),
							children: `Miniblox is currently undergoing maintenance. Some servers may be unavailable.`,
						}),
					s &&
						(0, K.jsx)(P2e, {
							accent: `rgba(200, 90, 0, 0.9)`,
							onClose: () => r(!0),
							children: `Miniblox has a new update, refresh to update your game`,
						}),
				],
			})
		);
	},
	I2e = () => (0, K.jsx)(F2e, {}),
	A6 = (function (e) {
		return (
			(e.Skyscraper = `160x600`),
			(e.Tall = `300x600`),
			(e.Leaderboard = `728x90`),
			(e.SuperLeaderboard = `970x90`),
			(e.MobileBanner = `320x50`),
			e
		);
	})({}),
	L2e = `miniblox.io_`;
function R2e(e) {
	return L2e + e;
}
var z2e = 6e4;
function B2e(e) {
	let [t, n] = e.split(`x`).map((e) => parseInt(e, 10));
	return { width: t, height: n };
}
var V2e = ({ size: e, style: t, refreshMs: n = z2e }) => {
	let r = R2e(e),
		{ width: i, height: a } = B2e(e);
	return (
		(0, k.useEffect)(() => {
			let e = window,
				t = e.aiptag;
			if (!t?.cmd?.display) return;
			let i = () => {
				t.cmd.display.push(() => {
					try {
						e.aipDisplayTag?.destroySlot?.(r);
					} catch {}
					try {
						e.aipDisplayTag.display(r);
					} catch {}
				});
			};
			i();
			let a =
				n > 0
					? window.setInterval(() => {
							document.visibilityState === `visible` && i();
						}, n)
					: 0;
			return () => {
				a && window.clearInterval(a),
					t.cmd.display.push(() => {
						try {
							e.aipDisplayTag?.destroySlot?.(r);
						} catch {}
					});
			};
		}, [r, n]),
		(0, K.jsx)(`div`, {
			id: r,
			style: {
				position: `absolute`,
				width: i,
				height: a,
				zIndex: 100,
				pointerEvents: `none`,
				...(t || {}),
			},
		})
	);
};
function H2e(e, t) {
	return !(
		Q.isCrazyGames ||
		Q.isPoki ||
		Q.isDiscordActivity ||
		(t && t.rank != null && t.rank !== ``) ||
		e.unleash?.isEnabled(`disable-ads`) ||
		!p$.shouldPlay
	);
}
var U2e = (e) => ({ bottom: e, left: `50%`, transform: `translateX(-50%)` });
function W2e(e) {
	let {
		idleScreens: t,
		connecting: n,
		inGame: r,
		idleOverlayOpen: i,
		mobile: a,
		viewportWidth: o,
	} = e;
	if (!t || a) return [];
	let s = o > 1660,
		c = s ? A6.SuperLeaderboard : A6.Leaderboard,
		l = s ? A6.Tall : A6.Skyscraper,
		u = {
			key: `right-rail`,
			size: A6.Tall,
			style: { right: 0, top: `50%`, transform: `translateY(-50%)` },
		},
		d = {
			key: `left-rail`,
			size: A6.Skyscraper,
			style: { left: 0, top: `max(240px, calc(50% - 300px))` },
		};
	if (n) {
		let e = [{ key: `bottom-banner`, size: c, style: U2e(16) }, u];
		return o >= 1280 && e.push(d), e;
	}
	return r && i
		? [
				{
					key: `top-banner`,
					size: c,
					style: { top: 0, left: `50%`, transform: `translateX(-50%)` },
				},
				{ key: `right-rail`, size: l, style: u.style },
			]
		: [];
}
var G2e = L2(function () {
		let e = Uz(),
			t = (0, k.useContext)(Jj),
			{ loading: n, profile: r } = (0, k.useContext)(yQ);
		if (n || !H2e(t, r)) return null;
		let i = W2e({
			idleScreens: !1,
			connecting: e.pathname.startsWith(`/connecting`),
			inGame: t.inGame(),
			idleOverlayOpen:
				t.info.menus.isOpen(`escapeMenu`) || t.info.menus.isOpen(`gameSummary`),
			mobile: Q.isMobile,
			viewportWidth: window.innerWidth,
		});
		return i.length === 0
			? null
			: (0, _z.createPortal)(
					(0, K.jsx)(`div`, {
						style: {
							position: `fixed`,
							inset: 0,
							zIndex: 1450,
							pointerEvents: `none`,
						},
						children: i.map((e) =>
							(0, K.jsx)(V2e, { size: e.size, style: e.style }, e.key),
						),
					}),
					document.body,
				);
	}),
	j6 = `mb_promo_nudge_shown`,
	K2e = L2(function () {
		let e = (0, k.useContext)(Jj),
			{ loading: t, profile: n } = (0, k.useContext)(yQ),
			[r, i] = (0, k.useState)(!1),
			a = (0, k2.useFlag)(UJe);
		return (
			(0, k.useEffect)(() => {
				if (
					!a ||
					t ||
					Q.isCrazyGames ||
					Q.isPoki ||
					Q.isDiscordActivity ||
					(n && n.rank != null && n.rank !== ``) ||
					sessionStorage.getItem(j6)
				)
					return;
				let e = !1;
				return (
					rl().then((t) => {
						e || !t || (sessionStorage.setItem(j6, `1`), i(!0));
					}),
					() => {
						e = !0;
					}
				);
			}, [a, t, n]),
			e.inGame()
				? null
				: (0, K.jsxs)(p4, {
						isOpen: r,
						onClose: () => i(!1),
						isCentered: !0,
						size: `md`,
						children: [
							(0, K.jsx)(s4, {}),
							(0, K.jsxs)(c4, {
								children: [
									(0, K.jsx)(l4, {
										textAlign: `center`,
										fontSize: `2xl`,
										color: `red.300`,
										children: `Ad Blocker Detected`,
									}),
									(0, K.jsx)(f4, {}),
									(0, K.jsx)(u4, {
										children: (0, K.jsxs)(O, {
											gap: 4,
											textAlign: `center`,
											px: 2,
											children: [
												(0, K.jsxs)(w, {
													fontSize: `lg`,
													lineHeight: `1.4`,
													children: [
														`We noticed an ad blocker is running. You won't be able to earn `,
														(0, K.jsx)(`b`, { children: `coins` }),
														` or `,
														(0, K.jsx)(`b`, { children: `XP` }),
														` while it's enabled.`,
													],
												}),
												(0, K.jsx)(w, {
													color: `whiteAlpha.700`,
													fontSize: `sm`,
													lineHeight: `1.5`,
													children: `Miniblox is free to play — ads are what keep the servers online. Please disable your ad blocker for miniblox.io and refresh to keep earning rewards. Thanks for supporting us!`,
												}),
											],
										}),
									}),
									(0, K.jsx)(d4, {
										children: (0, K.jsxs)(O, {
											w: `full`,
											gap: 2,
											children: [
												(0, K.jsx)(Wr, {
													w: `full`,
													colorScheme: `green`,
													onClick: () => {
														try {
															sessionStorage.removeItem(j6);
														} catch {}
														window.location.reload();
													},
													children: `I've disabled it — Refresh`,
												}),
												(0, K.jsx)(Wr, {
													w: `full`,
													onClick: () => i(!1),
													children: `Continue anyway`,
												}),
											],
										}),
									}),
								],
							}),
						],
					})
		);
	}),
	q2e = [
		`#f94144`,
		`#f9c74f`,
		`#43aa8b`,
		`#577590`,
		`#f8961e`,
		`#90be6d`,
		`#ffffff`,
	],
	J2e = 90,
	Y2e = () =>
		(0, K.jsxs)(C, {
			position: `fixed`,
			inset: `0`,
			pointerEvents: `none`,
			overflow: `hidden`,
			zIndex: 2e3,
			children: [
				(0, k.useMemo)(
					() =>
						Array.from({ length: J2e }, () => ({
							left: Math.random() * 100,
							size: Math.random() * 6 + 6,
							delay: Math.random() * 1.2,
							duration: Math.random() * 1.8 + 2.6,
							color: q2e[Math.floor(Math.random() * q2e.length)],
							rounded: Math.random() < 0.35,
							drift: (Math.random() - 0.5) * 120,
							spin: (Math.random() - 0.5) * 720,
						})),
					[],
				).map((e, t) =>
					(0, K.jsx)(
						C,
						{
							position: `absolute`,
							top: `-8vh`,
							left: `${e.left}vw`,
							width: `${e.size}px`,
							height: `${e.size * (e.rounded ? 1 : 1.6)}px`,
							bg: e.color,
							borderRadius: e.rounded ? `full` : `1px`,
							opacity: 0.9,
							style: {
								animation: `confettiFall ${e.duration}s ${e.delay}s linear both, confettiSway ${e.duration / 2}s ${e.delay}s ease-in-out both`,
								"--drift": `${e.drift}px`,
								"--spin": `${e.spin}deg`,
							},
						},
						t,
					),
				),
				(0, K.jsx)(`style`, {
					children: `
        @keyframes confettiFall {
          from { top: -8vh; }
          to { top: 108vh; }
        }
        @keyframes confettiSway {
          from { transform: translateX(calc(var(--drift) * -1)) rotate(0deg); }
          to { transform: translateX(var(--drift)) rotate(var(--spin)); }
        }
      `,
				}),
			],
		}),
	M6 = ({
		isOpen: e,
		onClose: t,
		title: n,
		size: r,
		isCentered: i = !0,
		hideCloseButton: a,
		contentProps: o,
		headerProps: s,
		bodyProps: c,
		modalProps: l,
		children: u,
	}) =>
		(0, K.jsxs)(p4, {
			isOpen: e,
			onClose: t,
			isCentered: i,
			size: r,
			scrollBehavior: `inside`,
			...l,
			children: [
				(0, K.jsx)(s4, {}),
				(0, K.jsxs)(c4, {
					...o,
					children: [
						n != null && (0, K.jsx)(l4, { fontSize: `2xl`, ...s, children: n }),
						!a && (0, K.jsx)(f4, {}),
						(0, K.jsx)(u4, { ...c, children: u }),
					],
				}),
			],
		});
function N6() {
	let { updateProfile: e } = (0, k.useContext)(yQ),
		{ openAuth: t } = r4(),
		[n, r] = (0, k.useState)(!1);
	return {
		startAuth: async (n) => {
			r(!0);
			try {
				Q.isCrazyGames
					? (await NX.ready(), await NX.showAuthPrompt(), e())
					: Q.isDiscordActivity
						? t(`signin`)
						: t(n);
			} finally {
				r(!1);
			}
		},
		busy: n,
	};
}
var P6 = (function (e) {
		return (
			(e.SKIN = `skin`),
			(e.CAPE = `cape`),
			(e.AURA = `aura`),
			(e.TRAIL = `trail`),
			(e.SHOES = `shoes`),
			(e.HAT = `hat`),
			(e.GLASSES = `glasses`),
			(e.SCARF = `scarf`),
			(e.EMOTE = `emote`),
			e
		);
	})({}),
	X2e = 5e3,
	F6 = (e) => ({ type: `cape`, id: e }),
	I6 = [
		{
			id: `fireworks-2026`,
			name: `Fireworks Festival`,
			tagline: `Play to light up the sky and earn New Year capes!`,
			start: Date.UTC(2026, 11, 26),
			end: Date.UTC(2027, 0, 6),
			featuredMode: `skywars`,
			featuredModeName: `Skywars`,
			colors: { accent: `#ffcf4a`, glow: `#ff5fa2`, bg: `#1a1240` },
			steps: [
				{ points: 10, cosmetic: F6(`sparkler`) },
				{ points: 40, cosmetic: F6(`confetti`) },
				{ points: 90, cosmetic: F6(`firework-burst`) },
				{ points: 160, cosmetic: F6(`midnight-countdown`) },
				{ points: 260, cosmetic: F6(`golden-rocket`) },
				{ points: 400, cosmetic: F6(`new-dawn`) },
			],
		},
	];
function Z2e(e = Date.now()) {
	return I6.find((t) => e >= t.start && e < t.end) ?? null;
}
function Q2e(e = Date.now()) {
	return I6.find((t) => e >= t.start && e < t.end + 1728e5) ?? null;
}
function $2e(e) {
	return I6.find((t) => t.id === e) ?? null;
}
function e4e(e) {
	return e === `winter-2026` ? `Winter Event` : ($2e(e)?.name ?? `Event`);
}
var L6 = `/assets/coin-D__IidTw.png`,
	t4e = (e) => ({
		"--glow-color": e,
		animation: `cardGlow 1.8s ease-in-out infinite`,
	}),
	n4e = `transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.2s ease`,
	r4e = {
		transform: `translateY(-6px) scale(1.05)`,
		filter: `brightness(1.13)`,
		zIndex: 1,
	},
	i4e = new (class {
		renderer = null;
		scene = new gr();
		camera = new mr(40, 1, 0.01, 100);
		cache = {};
		size = 128;
		init() {
			if (this.renderer) return;
			let e = document.createElement(`canvas`);
			(e.width = this.size),
				(e.height = this.size),
				(this.renderer = new hr({
					canvas: e,
					alpha: !0,
					antialias: !0,
					preserveDrawingBuffer: !0,
				})),
				this.renderer.setClearColor(0, 0),
				(this.renderer.outputColorSpace = Bn),
				this.scene.add(new Yn(16777215, 2.2));
			let t = new yr(16777215, 1.1);
			t.position.set(1, 1.5, 2), this.scene.add(t);
		}
		async render(e) {
			if (!e || e === `none`) return null;
			if (this.cache[e]) return this.cache[e];
			try {
				let t = await Y.gltfManager.getModel(e);
				if (!t) return null;
				this.init();
				let n = this.renderer;
				if (!n) return null;
				let r = t.clone(!0),
					i = new rr().setFromObject(r),
					a = new E();
				i.getCenter(a), r.position.sub(a);
				let o = new or();
				i.getBoundingSphere(o);
				let s = o.radius || 0.5;
				this.scene.add(r);
				let c = (this.camera.fov * Math.PI) / 180,
					l = (s / Math.sin(c / 2)) * 1.3,
					u = new E(0.55, 0.45, 1).normalize();
				this.camera.position.copy(u.multiplyScalar(l)),
					(this.camera.near = Math.max(0.01, l - s * 2)),
					(this.camera.far = l + s * 2),
					this.camera.lookAt(0, 0, 0),
					this.camera.updateProjectionMatrix(),
					n.render(this.scene, this.camera);
				let d = n.domElement.toDataURL();
				return this.scene.remove(r), (this.cache[e] = d), d;
			} catch (t) {
				return console.error(`Failed to render hat thumbnail`, e, t), null;
			}
		}
	})(),
	a4e = -1.3;
function o4e() {
	let e = new Map(),
		t = (t, n, r, i, a) =>
			e.set(`${n},${r},${i}`, { name: t, props: a, i: n, j: r, k: i });
	for (let e = -10; e <= 4; e++)
		for (let n = -3; n <= 5; n++)
			t(
				e === -10 || e === 4 || n === -3 ? `dark_oak_planks` : `spruce_planks`,
				e,
				-1,
				n,
			);
	for (let e = -1; e <= 1; e++)
		for (let n = -1; n <= 1; n++) t(`red_carpet`, e, 0, n);
	let n = (e, t) =>
		e
			? `dark_oak_log`
			: t === 0
				? `dark_oak_planks`
				: t === 4
					? `stripped_dark_oak_log`
					: `oak_planks`;
	for (let e = -11; e <= 5; e++) {
		let r = e <= -10 || e >= 4 || e === -3 || e === -7;
		for (let i = 0; i < 8; i++) t(n(r, i), e, i, -3);
	}
	for (let e of [-11, 5])
		for (let r = -3; r <= 5; r++)
			for (let i = 0; i < 8; i++) t(n((r - -3) % 3 == 0, i), e, i, r);
	for (let e = -11; e <= 5; e++)
		for (let n = -3; n <= 5; n++)
			t(
				(e === -6 || e === -2 || e === 2) && n % 3 == 0
					? `glowstone`
					: `dark_oak_planks`,
				e,
				8,
				n,
			);
	for (let e = 1; e <= 3; e++)
		t(`light_blue_stained_glass`, -2, e, -3),
			t(`light_blue_stained_glass`, -1, e, -3);
	t(`barrel`, -2, 0, -1), t(`potted_azalea_bush`, -2, 1, -1);
	for (let e of [2, 3]) t(`bookshelf`, e, 0, -2), t(`bookshelf`, e, 1, -2);
	t(`lantern`, 2, 2, -2),
		t(`potted_flowering_azalea_bush`, 3, 2, -2),
		t(`red_wool`, 2, 0, 0),
		t(`blue_wool`, 2, 1, 0),
		t(`yellow_wool`, 3, 0, 0),
		t(`potted_poppy`, -2, 0, 1),
		t(`white_wool`, -4, 0, -2),
		t(`pink_wool`, -4, 1, -2),
		t(`cyan_wool`, -5, 0, -2),
		t(`orange_wool`, -5, 1, -2),
		t(`black_wool`, -5, 2, -2),
		t(`barrel`, -6, 0, -2),
		t(`potted_fern`, -6, 1, -2);
	for (let e of [-9, -8])
		t(`bookshelf`, e, 0, -2),
			t(`bookshelf`, e, 1, -2),
			t(`bookshelf`, e, 2, -2);
	return (
		t(`lantern`, -8, 3, -2),
		t(`barrel`, -10, 0, -1),
		t(`potted_azalea_bush`, -10, 1, -1),
		[...e.values()]
	);
}
var s4e = 1,
	c4e = 0.5,
	l4e = 0.82,
	u4e = 0.64,
	d4e = [1, 0.94, 0.84],
	f4e = 0.4;
function p4e(e, t) {
	let n = G.tryFromName(e);
	return n ? (t ? n.defaultState.withStates(t) : n.defaultState) : null;
}
function m4e() {
	let e = [];
	for (let t of o4e()) {
		let n = p4e(t.name, t.props);
		n && e.push({ state: n, i: t.i, j: t.j, k: t.k });
	}
	return e;
}
function h4e(e, t, n) {
	return t > 0.5
		? s4e
		: t < -0.5
			? c4e
			: Math.abs(n) >= Math.abs(e)
				? l4e
				: u4e;
}
function g4e() {
	let e = [],
		t = [],
		n = [],
		r = [],
		i = [];
	for (let { state: a, i: o, j: s, k: c } of m4e()) {
		let l = a.block,
			u;
		try {
			u = J.getGeometryData(l.getModelCached(a), l);
		} catch {
			continue;
		}
		let d = e.length / 3,
			f = o - 0.5,
			p = s - 1,
			m = c - 0.5 + a4e;
		for (let r = 0; r < u.positions.length / 3; r++) {
			let a = u.positions[r * 3] + f,
				o = u.positions[r * 3 + 1] + p,
				s = u.positions[r * 3 + 2] + m;
			e.push(a, o, s);
			let c = u.normals[r * 3],
				l = u.normals[r * 3 + 1],
				d = u.normals[r * 3 + 2];
			t.push(c, l, d), n.push(u.uvs[r * 2], u.uvs[r * 2 + 1]);
			let h = Math.min(1, Math.hypot(a, Math.max(0, o), s - a4e) / 8),
				g = h4e(c, l, d) * (1 - f4e * h);
			for (let e = 0; e < 3; e++)
				i.push(Math.round(Math.min(255, u.colors[r * 4 + e] * g * d4e[e])));
			i.push(255);
		}
		for (let e of u.indices) r.push(d + e);
	}
	return e.length === 0
		? null
		: J.setGeometry({
				positions: e,
				normals: t,
				uvs: n,
				indices: r,
				colors: i,
			});
}
function _4e() {
	let e = document.createElement(`canvas`);
	(e.width = 64), (e.height = 64);
	let t = e.getContext(`2d`),
		n = t.createRadialGradient(64 / 2, 64 / 2, 0, 64 / 2, 64 / 2, 64 * 0.45);
	n.addColorStop(0, `rgba(0,0,0,0.55)`),
		n.addColorStop(0.6, `rgba(0,0,0,0.3)`),
		n.addColorStop(1, `rgba(0,0,0,0)`),
		(t.fillStyle = n),
		t.fillRect(0, 0, 64, 64);
	let r = new Un(e);
	return (r.generateMipmaps = !1), (r.minFilter = bn), r;
}
var v4e = class extends An {
		room = null;
		shadow;
		constructor() {
			super();
			let e = new kn({ map: _4e(), transparent: !0, depthWrite: !1 });
			(this.shadow = new Dn(new sr(1.1, 1.1), e)),
				(this.shadow.rotation.x = -Math.PI / 2),
				(this.shadow.renderOrder = 1),
				this.add(this.shadow);
		}
		tryBuild() {
			if (this.room) return !0;
			let e = Y.material;
			if (!e || !e.map?.image) return !1;
			let t = g4e();
			return t ? ((this.room = new Dn(t, e)), this.add(this.room), !0) : !1;
		}
		placeShadow(e, t, n, r) {
			(this.shadow.visible = r),
				this.shadow.position.set(e, t + 1 / 16 + 0.005, n);
		}
		dispose() {
			this.room?.geometry.dispose(), this.shadow.geometry.dispose();
			let e = this.shadow.material;
			e.map?.dispose(), e.dispose();
		}
	},
	y4e = 0.35,
	R6 = class e extends PL {
		pos = new E(0, -1, -1.3);
		static TRAIL_RUN_POS = new E(0, -1, -2.4);
		display = P6.SKIN;
		running = !1;
		previewElytra = !1;
		positionOnScreen = new br();
		headFrame = null;
		fakePlayer;
		constructor(e, t) {
			let n = new nI(`account3d`, ``, new Q0($, e, 0));
			super(n),
				(this.fakePlayer = n),
				(this.fakePlayer.mesh = this),
				t != null && (n.profile = t.copy()),
				Y.ensureWorldAssets();
		}
		updateModel() {
			(this.handMesh = null), (this.handTesr = void 0);
			for (let e of this.handfulMeshes) e.removeFromParent();
			(this.handfulMeshes = []),
				(this.item = null),
				(this.lastActiveItem = null),
				(this.armorMesh = {}),
				this.clear(),
				this.leftElbowJoint.clear(),
				this.rightElbowJoint.clear(),
				this.leftShoulderJoint.clear(),
				this.rightShoulderJoint.clear(),
				this.leftKneeJoint.clear(),
				this.rightKneeJoint.clear(),
				this.leftHipJoint.clear(),
				this.rightHipJoint.clear(),
				this.getModel(!0),
				this.position.set(this.pos.x, this.pos.y, this.pos.z),
				this.fakePlayer.pos.copy(this.pos),
				(this.entity.effects = new HN(this.entity.world, this.entity)),
				(this.prevHurtTint = null);
		}
		render() {
			this.entity &&
				(this.renderHand(Z.getActiveItemStack()),
				this.updateArmor(),
				this.renderBackpack(Z.inventory.getExtraSlot(`curios:backpack`)),
				super.render(),
				(this.debug = !1),
				(this.nameTag.visible = !1),
				this.running && this.body.quaternion.identity(),
				this.elytraMesh &&
					((this.elytraMesh.visible = this.previewElytra),
					this.previewElytra) &&
					(this.elytraMesh.leftWing.rotation.set(0, 0, -0.5),
					this.elytraMesh.rightWing.rotation.set(0, 0, 0.5)),
				this.capeMesh && (this.capeMesh.visible = !this.previewElytra),
				this.updateMatrixWorld());
		}
		renderPositionAndRotation() {
			if (this.running) {
				this.position.copy(e.TRAIL_RUN_POS),
					(this.neck.rotation.y = 0),
					(this.headPivot.rotation.x = 0);
				return;
			}
			let t = new br(0, 0);
			Q.isMobile ||
				(t.set(pz.x, pz.y).sub(this.positionOnScreen),
				(t.x /= pP.width),
				(t.y /= pP.height),
				t.clampScalar(-0.35, y4e));
			let n = this.display !== P6.CAPE,
				r = n ? Math.PI : -Math.PI / 4;
			(this.neck.rotation.y = (n ? 1 : -1) * t.x * Math.PI * 0.7 + r),
				(this.headPivot.rotation.x = -t.y * Math.PI * 0.5),
				this.headFrame
					? this.position.copy(this.headFrame)
					: this.position.set(this.pos.x, this.pos.y, this.pos.z);
		}
	},
	b4e = 500,
	z6 = 0.36,
	B6 = new E(),
	V6 = new E(),
	x4e = 0.22,
	H6 = 90,
	S4e = 58,
	C4e = new E(0, 1.3, 2.5),
	w4e = new E(0, -0.25, -1.3),
	T4e = new E(0, 1.6, 3.4),
	E4e = new E(0, -0.05, -1.3),
	U6 = class {
		scene = new gr();
		entityMeshes = new An();
		effectRenderer = new e0(this.entityMeshes, !0);
		accountRenderer;
		camera = new mr(H6, 1);
		defaultProfile;
		guiPlayer;
		offscreen = null;
		webglUnavailable = !1;
		hasBuiltModel = !1;
		dirty = !0;
		lastMouseX = NaN;
		lastMouseY = NaN;
		lastDrawTime = 0;
		simulateEffects = !1;
		framingHeightEm = 0;
		canvasRect = null;
		effectTickAccumulator = 0;
		lastEffectTickTime = 0;
		trailScroll = 0;
		backdrop = null;
		figureAnchorElement = null;
		figureAnchorX = 0.5;
		figureAnchorWidth = 1;
		framingZoom = 1;
		constructor(e) {
			this.scene.add(new Yn(`white`, 2.5)),
				this.scene.add(this.entityMeshes),
				(e ??= new eI()),
				(this.defaultProfile = e.copy()),
				(this.guiPlayer = new R6(this, e)),
				this.scene.add(this.guiPlayer);
		}
		enableBackdrop() {
			this.backdrop ||
				((this.backdrop = new v4e()),
				this.scene.add(this.backdrop),
				(this.scene.background = new Sr(2760214)),
				this.markDirty());
		}
		updateProfile(e) {
			(this.defaultProfile = e.copy()), this.resetPreviewCosmetic();
		}
		updateProfileIfChanged(e) {
			(this.hasBuiltModel && D4e(this.defaultProfile, e)) ||
				((this.hasBuiltModel = !0), this.updateProfile(e));
		}
		setEquippedProfile(e) {
			this.defaultProfile = e.copy();
		}
		previewCosmetic(e, t) {
			let n = this.defaultProfile.copy();
			e === P6.AURA || e === P6.TRAIL
				? (n.effects[e] = t)
				: (n.cosmetics[e] = t),
				this.scopeEffectsToDisplay(n),
				(this.guiPlayer.fakePlayer.profile = n),
				this.guiPlayer.updateModel(),
				this.resetTrailTreadmill(),
				this.markDirty();
		}
		scopeEffectsToDisplay(e) {
			let t = this.guiPlayer.display;
			e.effects = {
				aura: t === P6.AURA ? e.effects.aura : void 0,
				trail: t === P6.TRAIL ? e.effects.trail : void 0,
			};
		}
		createRenderer(e) {
			if (this.webglUnavailable) return null;
			try {
				return new hr(e);
			} catch (e) {
				return (
					(this.webglUnavailable = !0),
					S.warn(
						`GuiPlayerRenderer: could not create a WebGL context; skipping player preview.`,
						e,
					),
					null
				);
			}
		}
		setCanvas(e) {
			let { x: t, y: n, width: r, height: i } = e.getBoundingClientRect();
			if (r === 0 || i === 0) return;
			(e.width = e.clientWidth), (e.height = e.clientHeight);
			let a = this.createRenderer({ alpha: !0, canvas: e });
			a != null &&
				((this.accountRenderer = a),
				this.accountRenderer.setPixelRatio(window.devicePixelRatio),
				(this.accountRenderer.outputColorSpace = Bn),
				(this.camera.aspect = r / i),
				this.applyFramingZoom(e, i),
				this.camera.updateProjectionMatrix(),
				(this.canvasRect = { x: t, y: n, width: r, height: i }),
				this.markDirty());
		}
		syncCanvasSize(e) {
			if (this.accountRenderer == null) return;
			let { x: t, y: n, width: r, height: i } = e.getBoundingClientRect();
			if (r === 0 || i === 0) return;
			this.updateFigureAnchor(t, r);
			let a = this.canvasRect;
			if (a && a.width === r && a.height === i) {
				(a.x = t), (a.y = n);
				return;
			}
			this.accountRenderer.setSize(r, i, !1),
				(this.camera.aspect = r / i),
				this.applyFramingZoom(e, i),
				this.camera.updateProjectionMatrix(),
				(this.canvasRect = { x: t, y: n, width: r, height: i }),
				this.markDirty();
		}
		updateFigureAnchor(e, t) {
			let n = this.figureAnchorElement;
			if (!n) return;
			let r = n.getBoundingClientRect();
			if (r.width === 0) return;
			let i = Math.min(1, Math.max(0, (r.x + r.width / 2 - e) / t)),
				a = Math.min(1, r.width / t);
			(i !== this.figureAnchorX || a !== this.figureAnchorWidth) &&
				((this.figureAnchorX = i),
				(this.figureAnchorWidth = a),
				this.markDirty());
		}
		updateHeadFraming() {
			let e = this.guiPlayer;
			if (e.running || (e.display !== P6.HAT && e.display !== P6.GLASSES)) {
				e.headFrame = null;
				return;
			}
			e.updateMatrixWorld(!0);
			let t = e.headPivot.getWorldPosition(B6).sub(e.getWorldPosition(V6)),
				n = e.headPivot.getWorldScale(V6).y,
				r = t.y + 0.25 * n,
				i = 0.5 * n,
				a = Math.tan(zn.KpZQFKDT(this.camera.fov / 2)) / this.camera.zoom,
				o = a * this.camera.aspect,
				s = Math.max(i / (2 * z6 * o), i / (2 * z6 * a));
			e.headFrame = (e.headFrame ?? new E()).set(e.pos.x, -r, -s);
		}
		updateHeadScreenPosition() {
			let e = this.canvasRect;
			if (!e) return;
			let t = this.guiPlayer.headPivot
				.getWorldPosition(B6)
				.project(this.camera);
			this.guiPlayer.positionOnScreen.set(
				e.x + ((t.x + 1) / 2) * e.width,
				e.y + ((1 - t.y) / 2) * e.height,
			);
		}
		applyFramingZoom(e, t) {
			if (this.framingHeightEm <= 0) {
				this.camera.zoom = this.framingZoom = 1;
				return;
			}
			let n = parseFloat(getComputedStyle(e).fontSize) || 16,
				r = this.framingHeightEm * n;
			this.camera.zoom = this.framingZoom = Math.max(0.25, Math.min(1, r / t));
		}
		resetPreviewCosmetic() {
			let e = this.defaultProfile.copy();
			this.scopeEffectsToDisplay(e),
				(this.guiPlayer.fakePlayer.profile = e),
				this.guiPlayer.updateModel(),
				this.resetTrailTreadmill(),
				this.markDirty();
		}
		setElytraPreview(e) {
			(this.guiPlayer.previewElytra = e), this.markDirty();
		}
		resetTrailTreadmill() {
			(this.trailScroll = 0), this.entityMeshes.position.set(0, 0, 0);
			let e = this.guiPlayer.fakePlayer;
			(e.limbSwing = 0),
				(e.limbSwingAmount = 0),
				(e.prevLimbSwingAmount = 0),
				e.setFlag(3, !1),
				(this.guiPlayer.running = this.isPreviewingTrail()),
				this.guiPlayer.running && e.pos.copy(R6.TRAIL_RUN_POS);
		}
		markDirty() {
			this.dirty = !0;
		}
		shouldDraw(e) {
			let t = pz.x,
				n = pz.y,
				r = t !== this.lastMouseX || n !== this.lastMouseY;
			return (
				(this.lastMouseX = t),
				(this.lastMouseY = n),
				this.dirty ||
				r ||
				this.guiPlayer.capeMesh?.visible ||
				this.effectRenderer.particleCount > 0
					? !0
					: e - this.lastDrawTime >= b4e
			);
		}
		useRenderToCanvas(e, t = !1) {
			let n = (0, k.useRef)(null),
				r = (0, k.useRef)(t);
			r.current = t;
			let i = () => {
				this.accountRenderer == null &&
					e.current != null &&
					this.setCanvas(e.current),
					r.current ||
						(this.tickEffects(performance.now()),
						this.shouldDraw(performance.now()) &&
							(e.current != null && this.syncCanvasSize(e.current),
							this.render())),
					(n.current = requestAnimationFrame(i));
			};
			(0, k.useEffect)(
				() => (
					(n.current = requestAnimationFrame(i)),
					() => {
						n.current && cancelAnimationFrame(n.current),
							this.accountRenderer?.dispose(),
							this.accountRenderer?.forceContextLoss(),
							this.backdrop?.dispose();
					}
				),
				[],
			),
				(0, k.useEffect)(() => {
					e.current != null && this.setCanvas(e.current);
				}, [e]);
		}
		ensureOffscreenRenderer() {
			if (this.accountRenderer != null || this.webglUnavailable) return;
			this.offscreen = document.createElement(`canvas`);
			let e = this.createRenderer({
				alpha: !0,
				canvas: this.offscreen,
				preserveDrawingBuffer: !0,
			});
			if (e == null) {
				this.offscreen = null;
				return;
			}
			(this.accountRenderer = e),
				this.accountRenderer.setPixelRatio(1),
				(this.accountRenderer.outputColorSpace = Bn);
		}
		syncToVisible(e) {
			if (this.accountRenderer == null || this.offscreen == null) return !1;
			let { x: t, y: n, width: r, height: i } = e.getBoundingClientRect();
			if (r === 0 || i === 0) return !1;
			let a = window.devicePixelRatio;
			return (
				this.accountRenderer.setSize(Math.round(r * a), Math.round(i * a), !1),
				(e.width = this.offscreen.width),
				(e.height = this.offscreen.height),
				(this.camera.aspect = r / i),
				this.applyFramingZoom(e, i),
				this.camera.updateProjectionMatrix(),
				(this.canvasRect = { x: t, y: n, width: r, height: i }),
				this.markDirty(),
				!0
			);
		}
		useBlitToCanvas(e, t = !1) {
			let n = (0, k.useRef)(t);
			(n.current = t),
				(0, k.useEffect)(() => {
					let t = 0,
						r = null,
						i = !1,
						a = () => {
							let o = e.current;
							o != null &&
								(this.ensureOffscreenRenderer(),
								(i ||= this.syncToVisible(o)),
								n.current || this.tickEffects(performance.now()),
								i &&
									!n.current &&
									this.offscreen != null &&
									this.shouldDraw(performance.now()) &&
									(this.render(),
									(r ??= o.getContext(`2d`)),
									r != null &&
										(r.clearRect(0, 0, o.width, o.height),
										r.drawImage(this.offscreen, 0, 0, o.width, o.height)))),
								(t = requestAnimationFrame(a));
						};
					return (
						(t = requestAnimationFrame(a)),
						() => {
							cancelAnimationFrame(t);
						}
					);
				}, []);
		}
		render() {
			this.accountRenderer != null &&
				this.guiPlayer != null &&
				((this.dirty = !1),
				(this.lastDrawTime = performance.now()),
				this.resetCamera(),
				this.backdrop ? this.placeBackdropCamera() : this.updateHeadFraming(),
				this.guiPlayer.render(),
				this.updateBackdrop(),
				this.updateHeadScreenPosition(),
				this.accountRenderer.info.reset(),
				this.accountRenderer.clear(),
				this.accountRenderer.render(this.scene, this.camera),
				this.effectRenderer.renderParticles(this.guiPlayer.entity, 1));
		}
		resetCamera() {
			let e = this.camera;
			(e.fov === H6 &&
				e.zoom === this.framingZoom &&
				e.view == null &&
				e.position.lengthSq() === 0 &&
				e.quaternion.w === 1) ||
				(e.clearViewOffset(),
				(e.fov = H6),
				(e.zoom = this.framingZoom),
				e.position.set(0, 0, 0),
				e.rotation.set(0, 0, 0),
				e.updateMatrixWorld(),
				e.updateProjectionMatrix());
		}
		placeBackdropCamera() {
			let e = this.guiPlayer;
			e.headFrame = null;
			let t = this.camera;
			if (
				((t.fov = S4e),
				(t.zoom = 1),
				!e.running && (e.display === P6.HAT || e.display === P6.GLASSES))
			) {
				e.updateMatrixWorld(!0);
				let n = e.headPivot.getWorldPosition(B6),
					r = e.headPivot.getWorldScale(V6).y;
				n.y += 0.25 * r;
				let i = 0.5 * r,
					a = Math.tan(zn.KpZQFKDT(t.fov / 2)),
					o = a * t.aspect * this.figureAnchorWidth,
					s = this.figureAnchorElement == null ? z6 : z6 * 0.6,
					c = Math.max(i / (2 * s * o), i / (2 * s * a));
				t.position.set(n.x, n.y + c * 0.2, n.z + c), t.lookAt(n);
			} else {
				let e = this.figureAnchorElement != null;
				t.position.copy(e ? T4e : C4e), t.lookAt(e ? E4e : w4e);
			}
			let n = this.canvasRect;
			n && this.figureAnchorX !== 0.5
				? t.setViewOffset(
						n.width,
						n.height,
						-(this.figureAnchorX - 0.5) * n.width,
						0,
						n.width,
						n.height,
					)
				: t.clearViewOffset(),
				t.updateMatrixWorld(),
				t.updateProjectionMatrix();
		}
		updateBackdrop() {
			let e = this.backdrop;
			if (!e) return;
			e.tryBuild() || this.markDirty();
			let t = this.guiPlayer;
			e.placeShadow(
				t.position.x,
				t.position.y,
				t.position.z,
				t.headFrame == null,
			);
		}
		fixedUpdate() {
			this.isPreviewingTrail() && this.runTrailTreadmill(),
				this.guiPlayer.fakePlayer.world.totalTime++,
				this.guiPlayer.fakePlayer.effects?.update(),
				this.effectRenderer.updateEffects(),
				this.markDirty();
		}
		isPreviewingTrail() {
			if (!this.simulateEffects || this.guiPlayer.display !== P6.TRAIL)
				return !1;
			let e = this.guiPlayer.fakePlayer.profile.effects.trail;
			return e != null && LN[e]?.effect != null;
		}
		runTrailTreadmill() {
			(this.trailScroll += x4e),
				(this.entityMeshes.position.z = this.trailScroll);
			let e = this.guiPlayer.fakePlayer;
			e.pos.set(
				R6.TRAIL_RUN_POS.x,
				R6.TRAIL_RUN_POS.y,
				R6.TRAIL_RUN_POS.z - this.trailScroll,
			),
				e.setFlag(3, !0),
				(e.prevLimbSwingAmount = e.limbSwingAmount),
				(e.limbSwingAmount += (1 - e.limbSwingAmount) * 0.4),
				(e.limbSwing += e.limbSwingAmount),
				(e.lastUpdate = performance.now()),
				(this.guiPlayer.running = !0);
		}
		hasActiveEffect() {
			let { aura: e, trail: t } = this.guiPlayer.fakePlayer.profile.effects;
			return (
				(e != null && IN[e]?.effect != null) ||
				(t != null && LN[t]?.effect != null)
			);
		}
		tickEffects(e) {
			if (
				!this.simulateEffects ||
				(!this.hasActiveEffect() && this.effectRenderer.particleCount === 0)
			) {
				(this.lastEffectTickTime = 0), (this.effectTickAccumulator = 0);
				return;
			}
			for (
				this.lastEffectTickTime === 0 && (this.lastEffectTickTime = e),
					this.effectTickAccumulator += e - this.lastEffectTickTime,
					this.lastEffectTickTime = e,
					this.effectTickAccumulator > 250 &&
						(this.effectTickAccumulator = 250);
				this.effectTickAccumulator >= 50;
			)
				(this.effectTickAccumulator -= 50), this.fixedUpdate();
		}
	};
function D4e(e, t) {
	if (e.username !== t.username || e.uuid !== t.uuid) return !1;
	let n = e.cosmetics,
		r = t.cosmetics;
	for (let e of new Set([...Object.keys(n), ...Object.keys(r)]))
		if (n[e] !== r[e]) return !1;
	return !0;
}
var O4e = null;
function k4e(e) {
	return (O4e ??= new U6(e)), O4e;
}
var W6 = null;
function A4e(e) {
	return W6 ?? ((W6 = new U6(e)), (W6.guiPlayer.display = P6.SKIN)), W6;
}
var j4e = 160,
	M4e = 55,
	N4e = 0.62,
	P4e = 0.82;
function F4e() {
	return new Promise((e) => {
		typeof requestAnimationFrame == `function`
			? requestAnimationFrame(() => e())
			: setTimeout(e, 16);
	});
}
var I4e = new (class {
		gui = null;
		renderer = null;
		cache = {};
		queue = Promise.resolve();
		init() {
			if (this.gui && this.renderer) return !0;
			try {
				let e = document.createElement(`canvas`);
				(e.width = j4e), (e.height = j4e);
				let t = new hr({
					canvas: e,
					alpha: !0,
					antialias: !0,
					preserveDrawingBuffer: !0,
				});
				t.setClearColor(0, 0), (t.outputColorSpace = Bn);
				let n = new U6(null);
				return (
					(n.simulateEffects = !0),
					(n.camera.aspect = 1),
					(this.renderer = t),
					(this.gui = n),
					!0
				);
			} catch (e) {
				return (
					console.error(`Failed to init aura/trail thumbnail renderer`, e), !1
				);
			}
		}
		async render(e, t) {
			if (!t || t === `none`) return null;
			let n = `${e}:${t}`;
			if (this.cache[n]) return this.cache[n];
			let r = this.queue.then(async () => {
				let r = this.renderNow(e, t, n);
				return await F4e(), r;
			});
			return (this.queue = r.catch(() => null)), r;
		}
		renderNow(e, t, n) {
			if (this.cache[n]) return this.cache[n];
			if (!this.init() || !this.gui || !this.renderer) return null;
			try {
				let r = this.gui;
				r.effectRenderer.clear(),
					(r.guiPlayer.display = e),
					r.previewCosmetic(e, t),
					(r.camera.zoom = e === P6.AURA ? N4e : P4e),
					r.camera.updateProjectionMatrix();
				for (let e = 0; e < M4e; e++) r.fixedUpdate();
				r.guiPlayer.render(),
					r.effectRenderer.renderParticles(r.guiPlayer.entity, 1),
					this.renderer.clear(),
					this.renderer.render(r.scene, r.camera);
				let i = this.renderer.domElement.toDataURL();
				return (this.cache[n] = i), i;
			} catch (e) {
				return (
					console.error(`Failed to render aura/trail thumbnail`, t, e), null
				);
			}
		}
	})(),
	G6 = 8,
	K6 = new Map();
function L4e(e, t, n) {
	let r = document.createElement(`canvas`);
	(r.width = e * G6), (r.height = t * G6);
	let i = r.getContext(`2d`);
	return i ? (i.scale(G6, G6), n(i), r.toDataURL()) : null;
}
function R4e(e) {
	let t = fa[e]?.glasses;
	if (!t) return null;
	let n = [],
		r = Math.floor((10 - t.front.length) / 2);
	return (
		t.front.forEach((e, i) => {
			for (let a = 0; a < e.length; a++) {
				let o = t.palette[e[a]];
				o && n.push({ x: 1 + a, y: r + i, color: o });
			}
		}),
		{ size: 10, pixels: n }
	);
}
function z4e(e) {
	let t = pa[e]?.scarf;
	if (!t) return null;
	let n = [];
	for (let e = 0; e < 2; e++)
		for (let r = 0; r < 10; r++)
			n.push({ x: 1 + r, y: 3 + e, color: t.colors(r, e) });
	if (t.tail)
		for (let e = 0; e < 5; e++)
			for (let r of [0, 1])
				n.push({ x: 6 + r, y: 5 + e, color: t.colors(r + e, e % 2) });
	return { size: 12, pixels: n };
}
function B4e(e, t) {
	let n = `${e}:${t}`;
	if (K6.has(n)) return K6.get(n);
	let r = e === `glasses` ? R4e(t) : z4e(t),
		i = r
			? L4e(r.size, r.size, (e) => {
					e.fillStyle = `rgba(255, 255, 255, 0.28)`;
					for (let t of r.pixels) e.fillRect(t.x - 0.5, t.y - 0.5, 2, 2);
					for (let t of r.pixels)
						(e.fillStyle = t.color), e.fillRect(t.x, t.y, 1, 1);
				})
			: null;
	return K6.set(n, i), i;
}
var q6 = {};
async function V4e(e) {
	if (!e || e === `none`) return null;
	if (q6[e]) return q6[e];
	Y.skinManager.CHbpfHi(e) || (await Y.skinManager.BpzawQxAPbTU(e));
	let t = Y.skinManager.HQyvCmn(e),
		n = t?.atlas?.image;
	if (!n) return null;
	let r = t.ratio || 1,
		i = t.compact ? null : wL.gfFPIEnWcWZoii(t).cape,
		a = i ? i.x : 1 * r,
		o = i ? i.y : 1 * r,
		s = i ? i.w : 10 * r,
		c = i ? i.h : 16 * r,
		l = Math.max(1, Math.floor(96 / s)),
		u = eF(s * l, c * l);
	if (!u) return null;
	let { canvas: d, ctx: f } = u;
	(f.imageSmoothingEnabled = !1),
		f.drawImage(n, a, o, s, c, 0, 0, d.width, d.height);
	let p = await tF(d);
	return (q6[e] = p), p;
}
function H4e(e) {
	let t = q6[e];
	t && (URL.revokeObjectURL(t), delete q6[e]);
}
var J6 = new Map(),
	Y6 = new Map();
function U4e(e) {
	let t = J6.get(e);
	t && URL.revokeObjectURL(t), J6.delete(e), Y6.delete(e);
}
async function W4e(e) {
	Y.skinManager.hasSkin(e) || (await Y.skinManager.downloadSkin(e));
}
async function G4e(e) {
	await W4e(e);
	let t = Y.skinManager.getSkin(e),
		n = t?.atlas;
	if (!n) return null;
	let r = n.image,
		i = t.ratio ?? 1,
		a = !!t.skinny,
		o = r.naturalWidth || r.width,
		s = r.naturalHeight || r.height,
		c = s > 0 && s * 2 <= o,
		l = a ? 3 : 4,
		u = l,
		d = eF((l * 2 + 8) * 8, 256);
	if (!d) return null;
	let { canvas: f, ctx: p } = d;
	p.imageSmoothingEnabled = !1;
	let m = [
			{ sx: 8, sy: 8, w: 8, h: 8, dx: u, dy: 0 },
			{ sx: 20, sy: 20, w: 8, h: 12, dx: u, dy: 8 },
			{ sx: 44, sy: 20, w: l, h: 12, dx: 0, dy: 8 },
			{ sx: c ? 44 : 36, sy: c ? 20 : 52, w: l, h: 12, dx: u + 8, dy: 8 },
			{ sx: 4, sy: 20, w: 4, h: 12, dx: u, dy: 20 },
			{ sx: c ? 4 : 20, sy: c ? 20 : 52, w: 4, h: 12, dx: u + 4, dy: 20 },
		],
		h = c
			? []
			: [
					{ sx: 40, sy: 8, w: 8, h: 8, dx: u, dy: 0 },
					{ sx: 20, sy: 36, w: 8, h: 12, dx: u, dy: 8 },
					{ sx: 44, sy: 36, w: l, h: 12, dx: 0, dy: 8 },
					{ sx: 52, sy: 52, w: l, h: 12, dx: u + 8, dy: 8 },
					{ sx: 4, sy: 36, w: 4, h: 12, dx: u, dy: 20 },
					{ sx: 4, sy: 52, w: 4, h: 12, dx: u + 4, dy: 20 },
				],
		g = (e) =>
			p.drawImage(
				r,
				e.sx * i,
				e.sy * i,
				e.w * i,
				e.h * i,
				e.dx * 8,
				e.dy * 8,
				e.w * 8,
				e.h * 8,
			);
	return m.forEach(g), h.forEach(g), tF(f);
}
async function K4e(e = `bob`) {
	let t = J6.get(e);
	if (t) return t;
	let n = Y6.get(e);
	return (
		n ||
			((n = G4e(e)
				.then((t) => (t && J6.set(e, t), t))
				.catch(() => null)),
			Y6.set(e, n),
			n.finally(() => Y6.delete(e))),
		n
	);
}
var X6 = ({ type: e, cosmeticId: t, fullBodySkin: n }) => {
		let [r, i] = (0, k.useState)(null),
			a = x1();
		return (
			(0, k.useEffect)(() => {
				let r = !0;
				if ((i(null), t === `none`)) return;
				let a = (e) => {
					r && i(e);
				};
				return (
					e === P6.SKIN
						? n
							? K4e(t)
									.then(a)
									.catch(() => a(null))
							: S1(a, t)
						: e === P6.CAPE
							? V4e(t)
									.then(a)
									.catch(() => a(null))
							: e === P6.HAT
								? i4e
										.render(t)
										.then(a)
										.catch(() => a(null))
								: e === P6.GLASSES || e === P6.SCARF
									? a(B4e(e, t))
									: (e === P6.AURA || e === P6.TRAIL) &&
										I4e.render(e, t)
											.then(a)
											.catch(() => a(null)),
					() => {
						r = !1;
					}
				);
			}, [e, t, e === P6.SKIN ? a : 0, n]),
			t === `none`
				? (0, K.jsx)(GC, {
						boxSize: `full`,
						color: `whiteAlpha.500`,
						children: (0, K.jsx)(y4, { size: `45%` }),
					})
				: r
					? (0, K.jsx)(nw, {
							src: r,
							boxSize: `full`,
							objectFit: `contain`,
							draggable: !1,
							css: { imageRendering: `pixelated` },
						})
					: (0, K.jsx)(GC, {
							boxSize: `full`,
							color: `whiteAlpha.500`,
							children:
								e === P6.HAT
									? (0, K.jsx)(B4, { size: `45%` })
									: e === P6.AURA
										? (0, K.jsx)(W4, { size: `45%` })
										: e === P6.TRAIL
											? (0, K.jsx)(K4, { size: `45%` })
											: (0, K.jsx)(Kt, {
													size: `sm`,
													animationDuration: `0.8s`,
												}),
						})
		);
	},
	Z6 = ({ sx: e, ...t }) =>
		(0, K.jsx)(nw, { ...t, css: { imageRendering: `pixelated`, ...e } }),
	Q6 = x(`eternus`),
	q4e = (e) => {
		if (e.tier >= 100 && Xt(Z.profile.rank) < 100) return null;
		let t = e.custom ? Q6 : x(he(e.tier), `#777`),
			n = e.tier > 0 ? e.tier * X2e : 0,
			r = e.purchasable !== !1,
			i = he(e.tier);
		return (0, K.jsx)(C, {
			onClick: () => {
				Kr(), e.select();
			},
			textAlign: `center`,
			boxSizing: `border-box`,
			fontSize: Lr(`0.8rem`, `1rem`, `1.2rem`),
			width: `100%`,
			minHeight: `2em`,
			p: `0.4em`,
			border: `2px solid ${t}`,
			position: e.pop ? `relative` : void 0,
			transition: e.pop ? n4e : void 0,
			css: !e.pop && e.custom ? aee(Q6) : void 0,
			background: e.selected ? `rgba(255,255,255,0.28)` : `rgba(0,0,0,0.25)`,
			_hover: {
				background: e.selected
					? `rgba(255,255,255,0.34)`
					: `rgba(255,255,255,0.12)`,
				cursor: `pointer`,
				...(e.pop ? r4e : {}),
			},
			children: (0, K.jsxs)(O, {
				gap: `0.25em`,
				w: `full`,
				children: [
					(0, K.jsxs)(C, {
						position: `relative`,
						w: `full`,
						css: { aspectRatio: `1 / 1` },
						children: [
							(0, K.jsx)(GC, {
								position: `absolute`,
								inset: `0`,
								opacity: e.owned ? 1 : 0.4,
								css: e.owned ? void 0 : { filter: `grayscale(0.5)` },
								children: (0, K.jsx)(X6, {
									type: e.type,
									cosmeticId: e.id,
									fullBodySkin: e.fullBodySkin,
								}),
							}),
							!e.owned &&
								(0, K.jsx)(GC, {
									position: `absolute`,
									inset: `0`,
									children: (0, K.jsx)(U4, { color: `white` }),
								}),
						],
					}),
					(0, K.jsx)(w, {
						w: `full`,
						lineClamp: 1,
						textAlign: `center`,
						fontSize: e.nameFontSize ?? [`0.7rem`, `0.78rem`, `0.85rem`],
						color: e.custom ? `transparent` : void 0,
						css: e.custom ? en(Q6) : void 0,
						children: e.name,
					}),
					!e.owned &&
						(e.level
							? (0, K.jsxs)(w, {
									color: `#ff6b6b`,
									fontSize: `0.72rem`,
									lineHeight: `1`,
									children: [`Lvl `, e.level],
								})
							: e.eventOnly
								? (0, K.jsx)(w, {
										color: `#9fd8ff`,
										fontSize: `0.72rem`,
										lineHeight: `1`,
										children: e4e(e.eventOnly),
									})
								: r
									? n
										? (0, K.jsxs)(q, {
												gap: `0.25em`,
												fontSize: `0.72rem`,
												lineHeight: `1`,
												children: [
													(0, K.jsx)(Z6, {
														src: `/assets/coin-D__IidTw.png`,
														w: `0.9em`,
														h: `0.9em`,
													}),
													(0, K.jsx)(w, { children: n.toLocaleString() }),
												],
											})
										: null
									: (0, K.jsx)(w, {
											color: t,
											fontSize: `0.72rem`,
											lineHeight: `1`,
											children: i ? lee(i) : `Locked`,
										})),
				],
			}),
		});
	},
	J4e = [ga.alice, ga.bob],
	$6 = { flex: `1 1 auto`, w: `auto` },
	Y4e = (e) => {
		let { profile: t, updateProfile: n } = (0, k.useContext)(yQ),
			{ startAuth: r, busy: i } = N6(),
			[a, o] = (0, k.useState)(`username`),
			[s, c] = (0, k.useState)(``),
			l = g6(s, 800),
			[u, d] = (0, k.useState)(``),
			[f, p] = (0, k.useState)(!1),
			m = t?.cosmetics?.skin === `alice` ? `alice` : `bob`,
			[h, g] = (0, k.useState)(m),
			[_, v] = (0, k.useState)(!1),
			y = b6(s, l, {
				length: `Username must be between 3 and 20 characters`,
				chars: `Username must only contain letters, numbers, and underscores`,
			}),
			b = () => {
				c(``), d(``), g(m), o(`username`), e.onClose();
			},
			ee = () => {
				d(``), a === `username` ? o(`skin`) : a === `skin` ? o(`account`) : b();
			},
			te = async () => {
				if (!_)
					try {
						h !== t?.cosmetics?.skin &&
							(await We.userRequest(
								`/accounts/set_cosmetic`,
								{ type: P6.SKIN, id: h },
								v,
							),
							t && (t.cosmetics.skin = h),
							n()),
							ee();
					} catch (e) {
						d(Q3(e));
					}
			};
		return (0, K.jsx)(M6, {
			isOpen: e.isOpen,
			onClose: ee,
			title:
				a === `username`
					? `Pick your username`
					: a === `skin`
						? `Choose your look`
						: `Secure your account`,
			size: `lg`,
			children:
				a === `username`
					? (0, K.jsx)(`form`, {
							style: { width: `100%` },
							onSubmit: async (e) => {
								if ((e.preventDefault(), !f))
									try {
										await We.userRequest(
											`/accounts/username/update`,
											{ new_username: s },
											p,
										),
											n(),
											ee();
									} catch (e) {
										d(Q3(e));
									}
							},
							children: (0, K.jsxs)(O, {
								gap: 2,
								mb: 4,
								alignItems: `start`,
								children: [
									(0, K.jsxs)(w, {
										fontSize: `md`,
										children: [
											`Your progress is saved to an account under the name `,
											(0, K.jsx)(`b`, { children: t?.username }),
											`. Want to pick your own username instead? You can also keep this one — it's yours either way.`,
										],
									}),
									(0, K.jsx)(M3, {
										text: `New Username`,
										children: (0, K.jsx)(j3, {
											value: s,
											onChange: (e) => c(e.target.value.replace(` `, `_`)),
											doubleColumn: !0,
											width: `100%`,
											inputProps: { maxLength: 20 },
											autoFocus: !0,
											errorText: y,
											error: l.length > 0 && y.length > 0,
										}),
									}),
									(0, K.jsx)(w, {
										fontSize: `sm`,
										color: `whiteAlpha.700`,
										children: `Usernames must be between 3 and 20 characters and can only contain letters, numbers, and underscores.`,
									}),
									(0, K.jsx)(D3, { children: u }),
									(0, K.jsxs)(q, {
										w: `full`,
										gap: 3,
										mt: 3,
										children: [
											(0, K.jsx)(Wr, {
												...$6,
												type: `submit`,
												colorScheme: `green`,
												disabled: f || s.length === 0 || y.length > 0,
												loading: f,
												children: `Change Username`,
											}),
											(0, K.jsx)(Wr, {
												...$6,
												onClick: ee,
												disabled: f,
												children: `Keep Current Name`,
											}),
										],
									}),
								],
							}),
						})
					: a === `skin`
						? (0, K.jsxs)(O, {
								gap: 2,
								mb: 4,
								alignItems: `start`,
								children: [
									(0, K.jsx)(w, {
										fontSize: `md`,
										children: `Pick the character you want to play as. You can switch skins any time — and unlock plenty more — from your account's dressing room.`,
									}),
									(0, K.jsx)(yw, {
										columns: 2,
										gap: 3,
										w: `full`,
										my: 1,
										children: J4e.map((e) =>
											(0, K.jsx)(
												q4e,
												{
													type: P6.SKIN,
													id: e.id,
													name: e.name,
													tier: e.tier,
													owned: !0,
													fullBodySkin: !0,
													selected: h === e.id,
													select: () => g(e.id),
												},
												e.id,
											),
										),
									}),
									(0, K.jsx)(D3, { children: u }),
									(0, K.jsxs)(q, {
										w: `full`,
										gap: 3,
										mt: 3,
										children: [
											(0, K.jsx)(Wr, {
												...$6,
												colorScheme: `green`,
												onClick: te,
												loading: _,
												disabled: _,
												children: `Looks Good`,
											}),
											(0, K.jsx)(Wr, {
												...$6,
												onClick: ee,
												disabled: _,
												children: `Skip`,
											}),
										],
									}),
								],
							})
						: (0, K.jsxs)(O, {
								gap: 2,
								mb: 4,
								alignItems: `start`,
								children: [
									(0, K.jsxs)(w, {
										fontSize: `md`,
										children: [
											`Your account doesn't have an email or password yet, so it only works in this browser. If you clear your browser data or play on another device, there's `,
											(0, K.jsx)(`b`, { children: `no way to log back in` }),
											` — your progress would be gone for good.`,
										],
									}),
									(0, K.jsx)(w, {
										fontSize: `md`,
										children: `Create a free account to lock it in: you keep your name, XP, cosmetics, and friends, and you can log in from anywhere.`,
									}),
									(0, K.jsxs)(q, {
										w: `full`,
										gap: 3,
										mt: 3,
										children: [
											(0, K.jsx)(Wr, {
												...$6,
												colorScheme: `green`,
												leftIcon: (0, K.jsx)(c3, {}),
												loading: i,
												disabled: i,
												onClick: async () => {
													b(), await r(`signup`);
												},
												children: `Create Free Account`,
											}),
											(0, K.jsx)(Wr, {
												...$6,
												onClick: b,
												disabled: i,
												children: `Maybe Later`,
											}),
										],
									}),
								],
							}),
		});
	},
	X4e = L2(function () {
		let e = (0, k.useContext)(Jj),
			{ open: t, onOpen: n, onClose: r } = Ar(),
			[i, a] = (0, k.useState)(``),
			o = g6(i, 800),
			[s, c] = (0, k.useState)(``),
			[l, u] = (0, k.useState)(!1),
			{ updateProfile: d } = (0, k.useContext)(yQ),
			f = b6(i, o, {
				length: `Username must be between 3 and 20 characters`,
				chars: `Username must only contain letters, numbers, and underscores`,
			}),
			p = () => {
				(e.info.showDiscordSignup = null), r();
			};
		return (
			(0, k.useEffect)(() => {
				e.info.showDiscordSignup ? (a(e.info.showDiscordSignup), n()) : p();
			}, [e.info.showDiscordSignup]),
			(0, K.jsxs)(p4, {
				isOpen: t,
				onClose: p,
				isCentered: !0,
				size: `lg`,
				scrollBehavior: `inside`,
				children: [
					(0, K.jsx)(s4, {}),
					(0, K.jsxs)(c4, {
						children: [
							(0, K.jsx)(l4, { children: `Create Account` }),
							(0, K.jsx)(f4, {}),
							(0, K.jsx)(u4, {
								children: (0, K.jsx)(`form`, {
									onSubmit: async (e) => {
										e.preventDefault();
										try {
											u(!0), await xQ.attemptSignup(i), d(), p();
										} catch (e) {
											c(Q3(e));
										} finally {
											u(!1);
										}
									},
									children: (0, K.jsxs)(O, {
										children: [
											(0, K.jsx)(M3, {
												text: `Username`,
												children: (0, K.jsx)(j3, {
													value: i,
													onChange: (e) => a(e.target.value),
													inputProps: { maxLength: 20 },
												}),
											}),
											(0, K.jsx)(w, {
												fontSize: `md`,
												children: `Usernames which are offensive or otherwise inappropriate will be removed.`,
											}),
											(0, K.jsx)(D3, { children: s }),
											(0, K.jsx)(Wr, {
												type: `submit`,
												disabled: l || f.length > 0,
												loading: l,
												mt: 3,
												children: `Submit`,
											}),
										],
									}),
								}),
							}),
						],
					}),
				],
			})
		);
	}),
	Z4e = [
		BY.EGGWARS_SOLO,
		BY.EGGWARS_DOUBLES,
		BY.EGGWARS_TRIOS,
		BY.EGGWARS_QUADS,
	],
	Q4e = [BY.PVP, BY.KITPVP];
[...Z4e],
	[...Q4e],
	VY.KILLS,
	VY.KILLS,
	BY.PVP,
	BY.PVP,
	VY.FINAL_KILLS,
	VY.WINS,
	VY.WINS,
	VY.WINS,
	BY.SKYWARS,
	BY.SKYWARS,
	VY.WINS,
	BY.SPLEEF,
	BY.SPLEEF,
	VY.EGGS_BROKEN,
	VY.KILLS,
	VY.KILLS,
	VY.FINAL_KILLS,
	VY.WINS,
	VY.WINS,
	VY.WINS,
	BY.SKYWARS,
	BY.SKYWARS,
	VY.WINS,
	BY.BLITZBUILD,
	BY.BLITZBUILD,
	VY.EGGS_BROKEN;
function $4e(e, t = new Date()) {
	let n = new Date(
		Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()),
	);
	if (e === `daily`) return n;
	let r = (n.getUTCDay() + 6) % 7;
	return n.setUTCDate(n.getUTCDate() - r), n;
}
function e3e(e, t = new Date()) {
	let n = $4e(e, t);
	return n.setUTCDate(n.getUTCDate() + (e === `daily` ? 1 : 7)), n;
}
var e8 = !1,
	t8 = new Set(),
	t3e = () => t8.forEach((e) => e()),
	n8 = {
		open() {
			(e8 = !0), t3e();
		},
		close() {
			e8 && ((e8 = !1), t3e());
		},
		subscribe(e) {
			return (
				t8.add(e),
				() => {
					t8.delete(e);
				}
			);
		},
		getSnapshot: () => e8,
	};
function n3e() {
	let [e, t] = (0, k.useState)(e8);
	return (0, k.useEffect)(() => n8.subscribe(() => t(n8.getSnapshot())), []), e;
}
function r3e(e) {
	if (!e) return;
	let t = $.world;
	if (t?.playersIterator) {
		for (let n of t.playersIterator())
			if (n.profile?.uuid === e) return n.profile?.cosmetics?.skin;
	}
}
function r8(e, t) {
	return r3e(e) ?? t ?? `bob`;
}
var i8 = ({ skin: e, uuid: t, size: n = `32px`, level: r }) => {
		let i = (0, k.useRef)(null),
			[a, s] = (0, k.useState)(!1),
			[c, l] = (0, k.useState)(null),
			u = x1(),
			d = r8(t, e);
		(0, k.useEffect)(() => {
			if (a) return;
			let e = i.current;
			if (!e) return;
			if (typeof IntersectionObserver > `u`) {
				s(!0);
				return;
			}
			let t = new IntersectionObserver(
				(e) => {
					e.some((e) => e.isIntersecting) && (s(!0), t.disconnect());
				},
				{ rootMargin: `200px` },
			);
			return t.observe(e), () => t.disconnect();
		}, [a]),
			(0, k.useEffect)(() => {
				if (!a) return;
				let e = !1;
				return (
					S1((t) => {
						e || l(t);
					}, d),
					() => {
						e = !0;
					}
				);
			}, [a, d, u]);
		let f = r != null;
		return (0, K.jsx)(C, {
			ref: i,
			w: n,
			h: n,
			flexShrink: 0,
			border: f ? `2px solid` : void 0,
			borderColor: f ? o(r) : void 0,
			css: f ? { boxSizing: `border-box` } : void 0,
			children:
				c &&
				(0, K.jsx)(nw, {
					src: c,
					width: `100%`,
					height: `100%`,
					alt: ``,
					css: { imageRendering: `pixelated` },
				}),
		});
	},
	a8 = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAABvFBMVEVHcEz029jMNkXRcHrNP03ObXvIOEf7+fr06ezhn6nGQFLVdoPHLz+9foTXmKHKUF7hrqzIP03v2dvWgY7CNEPdnaHQYGzOdIDDaHbCUF3Rg4/snF27WmfEUmHBUl7DQVHPe4fJXmvrx8jGZnLGf4r87KXahI/Oe4jHNUXKW2rSgYzATFvLX2zMLz/JTVvv1GjBbHrQnKXXlJ7HQFHurWfwtYPtp3HYn6jwlU/RV1f35pHgVTjSUVPjrH/hjW/wq2ryjz7/HiPzwwD/54PWHi7/gyP/gSL1wgDXHi70wwHVHSv0xAD+gST+giH/gyH/gh/XHC7yxAD3vAfQIzTUHi/THiz8gx3/gSj+6ID6hRvYHSv2wQT8gyP/6Ib5kBXlSyfWHSn+6IP4tAv5rgv2binuXyr/gyX9firQIC/TIibywwT1wwP6iBjMJjfdOiX4uAjUHif4mhLVICrzyiD5jBfJKzvzZiz10Tb4oRP4pAzWJybwxQz74mneQCb95XPNIzLrWCj5qQ3ZLyXVJCfPLDz6gij53lv4lBX95nnxxxf11kT5dSvUKiDtYybzziz8fiXoUiXyxgH9ey33hTCIQN57AAAAQXRSTlMAFfSP7rL8AwYu65r5EyPXPfUMN9ROuG9ChlyvYruauWeOI6EsrnlK77CI48T9ytl/GkPdwZiOOvjjuP7wqo7m/ZZ1er0AAAsFSURBVHja7NrvU9rIGwDwq1ahaPG031bPqdaq09qzOv3xonPzvVdx+ZE0wQBJICTyGyQBRBAtCEpBT6uoaP/i2w2gwFi9kQhvfF6VGWo+7D67z7MLv/32EA/xEA/xEA9xt9BotZquAsYnJt496Sbgj3ik/3lXAQVXlwFx1/6Lmd4vXQQAULAPjnYPYAcA0PtdBqTifW9QjGu7BABMfBPF/MdurAKCIVgGEJDBfn7aecCHubkehgFKMLq3z593ehY+Ppud6mGrADY+2D8/2/lBeNbjBXAMGDgQzPpcVwAEYFOpdRisd+6TRtsFQMrzHYVHoveHXk3Mdh6wt2VxhMPhLclMAGZzrBsAirJYDKcSIAhi4W3HAWBvy4Ai6PHsSK74+8nJt10BUCRpCJ4QtD2y2dsdgJGkgicAmNn4QMcBMAMMBksYjgAw00Th/eho5yrTsx6mlgMWgwUBAOGyx+NDjzoKsFwBAGNOES66Q4CnT/TjPXsnwVgMEiwWS/lkb1ui4a7M/vW7Xt+Bjv2DTvc4tBXM+AOHFEUtG1aDW1slWJtZekGnG9J3oh8AJ0Eq5r8QknAVkqQoUj9LBAHrI8zFYbVPDCOPHo00voDxurB+EvyHD1iFJM/zFCmSVLkkSV6CZVPexyoDtDNDQ3/WX0z3DaH4OxQ6rVCxAIb5i4EMZxRFcvU09L3EosWgNmBkMVJ4UV/d0/MRlo2wOw4LHHU4Alg0Gg3wJEUajWHH6g7qUVQeAa320WKEqQG02ul5hnZ513cclMhxMAcwWcYCMZGjjBRnvA/AbN+L9z1sDfBxBr4AqTWP5/Qfks9kszYcw3FTIpvNxCg4CvcBGBuMRBgQqQK+DBcKLJDOHY6wgUwnolETAkCC4E8bRfKeAIT5EvD7MGsGXuI8DHcfCMBqgWOmRLoCJ+GeAKABQIC1nZ3TsKEKwKsAE4bZsskkDwHEPQBSTAOAlkKrqyJphDX4CoBjVkyIJtykAmDUBrgYwss2AMJKB0AaY5dToITV5iYraywNe3T1AE9n9VODNL05ODijaQQYKT4WcyesLQCusnOyvZdSEfBSNzdnZ+x9Y2PV8qIA0PxTSb/fL7QClsVyMHguqQmIu1gXa79stKqA5TDJJYULzNo6BXAroCwhScUceDm4D2OhBQB3QD6JNz8ew2sAQ0jNYvTkTyW+NAFELhnwJ2S8E4DWqCYhV5QxXMauAxjuAaDV1guhVvNlbl0KkVy25dNfAoxNAHVuU2ffTUyM1y9HF/9//j0IAdH/AtB8mJj4oFFhI6ofN3rjke1g2CFS/xEw8r4QedX+IeHtoKsOsDPbQQPs/24D1DoizbuI9KrNEdBPTQ0sXALiBBwBLn14GGjZApoBLAKMjE9NDTHs59Gp8ZE2AKP9m5sRcAkwbwcdfNFmE2TsNsAX3f6CnWbtm5vz7fToo5su4KIbAQYOfXz81imAhZtGLTIgdHddkxr9p08DcZoBwN4AIPnANU9vAkjE8NSnN/1eeEQwA4b5310vETUD/f0LDGgEAAUQvQ3gtff399tB7RLx7oA+u5cgzPBvxJsBt46Ai4ANBKBVAJhdLvQ37APTT0bQMrwVQJKU5fRE2tuT9iRJSrULKKD/D1IppuezrldTA8Ak/CXACIuRWN6qx077I0Cge1CYBwzqCXvtxG0AoxGeElGgrtXhYdsGpNYlCV2EspEXIyMDtwEOeR4e15TDMgoIYNBVul6juSuALikXofDIGRl+tfh3hLghB2BfHCgW3dSyMg9wDCiHh0CAhcVXk/o7AsDaT0fY4VCa7UgE5jXciH4NwPGokFy2kMZldFI1WBweL7rPp5lI/6e7jsDaTxKOaWWHZWiGhcmwd8MqwDAZtx0uW1C5qsDTOpwCQrnMT3nv9gVfDYB64PO1WuyUGwE4PJDUqxJuQk2ikKRgx0zxh8lD3lidAsCYQRuAVdjkGQyVn6tKVCoVkQ9cPVKWrdaGuoTjEADbBdKdiCbStRyAArZtgHIVh4KCn64OMAnwZAwJjfNgSxpR/rttFwm3UU2AxVIFWBoAmHy0cdRUl62ykHXDSCdtXxNpUj0A3GBJCqa2wWJAALyW9UcHu/kN5V+XAKsNRcImYA0A0DYA7i3K/mJYdlDGajWUcdx0lF/5sWFCj23uj3Dcar2AJ9UawOUi2gZwfIwjUaERY3w6YFI+bC63kff9OMsd5VryAC5I2WbzXyahfWFf96w9AJfx+5PL6NiTLvr9NvQM+ewgn3f6nPl8/gwTWvcE/6HbzdUAzPCb8bu1hQ2AwEU0o0xB2m/9qqSA/M25tLSy5FvyOb/Bz980CbjVHyMpYx3QTjGqA4pRIcOJIiemE1gDQAnnNxnOQeMsIABaOaoC8EAmk8lmsjZT9VTcADg4Pj6TTU05oA7gtxlYjFZFUoQADIsKURhCFK+uOusVwOd0HuTQdZ3qgD/sBAJwDrFoailAX7FLAIwVCJAxU31DUBEASt9DpxUSTcFNgKX8t7ONHI6rnAMQYGYlqVQ28LcBnD9+HBxdzYFVvRwgWKAAvqL9Df8lYGllJX8Ey1P92gYuQ5ESHZ51lqZZ3V2PZpoPOl0Pw5bKFh5uRDa4994AWNo929iIVgG4KZE8dFMOCGAWdLrFO58NP+r1vZuuUpkT+XQsi1ubMrF1BJy7qDIpb8FNJrQVoxGIDD3Rf2znhP6yCuAoKiM0AvAWABT4fLs1gNIfKtXQG2n3fuBl3FXaKpcrIgcB9SSw4rmjo2Nns2BpyfdjA6u+BZ2e6wBt24DUSenkNMxlG0ZA/pbP77YCVhAAJofqADNLr4coKivUx/crJh/74PbnawE47wWwyRQI83qIE69GwCrLx84bARgejSoAtrA40h7g2czk+31GClmuAPLZ8XG+5eGtAFs2c3ju8fzVN/lSjVsyOqUAajtd7mDFt3IjwPrVH6PK8Dg3qcpXyGODRCoURgClFasClq4BKEmIChIOAY5yiS5MqvAN/cDrdwvKj3X4YtGv7DLywdK14YMA9AbBViwmT7+fbwNm6PXrqbaT0G53uRjArntEPol6Pzx34PuFAI2ASYgGeDG4zbKEF/2aYfFRu8uQZVnY2APi3CEqAEy+AWDFhehFgDMG99AP7VwE0fYyHJvXPbbTZkB7z8Piod/vN2G544OD3esMKwiQCAQyHBnco2EwPTrdTJt5+HR6enwQ3dKwcAT4GO/2C1gulzt2rlyTA7AWCMlY7N9FuvmVNQe4hIYGayopUWE5hzpPFBAkTAD20Nx8SoAJERjOXcDKJxbd/oi64kBQ7zgmzD+lyssrgCq5ABQLbOBVm9aTJqWDHBAUlOWZ1VXX0YGWFyM6gNVxUFB7jE//pEllVV4ZuaWl1HGAoYI4CPDn5U3o942Jay8EBkJncR84FmLhZUBiHbBZWBHXHukT05uX11TkpcstLm7EQEWgmRFa2wrsnPgAu+fA2iCrvCMxAhEIEcAmmWdQHGhkxje1wMvFpYiHyqvK2DXr62snT54cE5OTnB0NBOUdwOoIlhmAbqnpzM6Pi4kBKumtBwE2ajtASlGR2czMxMHHt70QBJLKy7tguTGxpry8r6KwMDKm1d7UzE4RBJhps5JHwALUS/f1BRWLnp01wLgHg7bqQGB3PCymdbIpA00Bu4BFKxQURmcBHQAFbdVZSSUgUQcaO4BByVYaCkz09fWtVKHACsgxkTYBCtN8xT8HOxQIMSoxInEYGYXYhdjZ6bvrY2D3mIyCUTAKRsEoGAWjgGoAANxBy+Y1K4DTAAAAAElFTkSuQmCC`,
	i3e = `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%20shape-rendering='crispEdges'%3e%3c!--%20top%20point%20--%3e%3crect%20x='7'%20y='1'%20width='2'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='6'%20y='2'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='9'%20y='2'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='7'%20y='2'%20width='2'%20height='1'%20fill='%23bfeeff'/%3e%3crect%20x='5'%20y='3'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='10'%20y='3'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='6'%20y='3'%20width='4'%20height='1'%20fill='%23bfeeff'/%3e%3c!--%20upper%20body%20--%3e%3crect%20x='4'%20y='4'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='11'%20y='4'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='5'%20y='4'%20width='6'%20height='2'%20fill='%237fe0ff'/%3e%3crect%20x='5'%20y='4'%20width='1'%20height='2'%20fill='%23bfeeff'/%3e%3crect%20x='9'%20y='4'%20width='2'%20height='2'%20fill='%234fc3ee'/%3e%3c!--%20widest%20--%3e%3crect%20x='3'%20y='6'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='12'%20y='6'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='4'%20y='6'%20width='8'%20height='2'%20fill='%237fe0ff'/%3e%3crect%20x='4'%20y='6'%20width='1'%20height='2'%20fill='%23bfeeff'/%3e%3crect%20x='10'%20y='6'%20width='2'%20height='2'%20fill='%234fc3ee'/%3e%3c!--%20narrowing%20--%3e%3crect%20x='4'%20y='8'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='11'%20y='8'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='5'%20y='8'%20width='6'%20height='1'%20fill='%237fe0ff'/%3e%3crect%20x='9'%20y='8'%20width='2'%20height='1'%20fill='%234fc3ee'/%3e%3crect%20x='5'%20y='9'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='10'%20y='9'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='6'%20y='9'%20width='4'%20height='1'%20fill='%237fe0ff'/%3e%3crect%20x='9'%20y='9'%20width='1'%20height='1'%20fill='%234fc3ee'/%3e%3crect%20x='6'%20y='10'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='9'%20y='10'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='7'%20y='10'%20width='2'%20height='1'%20fill='%237fe0ff'/%3e%3crect%20x='8'%20y='10'%20width='1'%20height='1'%20fill='%234fc3ee'/%3e%3c!--%20bottom%20point%20--%3e%3crect%20x='7'%20y='11'%20width='2'%20height='1'%20fill='%230a3a5a'/%3e%3c!--%20sparkle%20--%3e%3crect%20x='12'%20y='2'%20width='1'%20height='1'%20fill='%23ffffff'/%3e%3crect%20x='11'%20y='3'%20width='3'%20height='1'%20fill='%23ffffff'/%3e%3crect%20x='12'%20y='4'%20width='1'%20height='1'%20fill='%23ffffff'/%3e%3c/svg%3e`,
	o8 = `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%20shape-rendering='crispEdges'%3e%3c!--%20cork%20--%3e%3crect%20x='6'%20y='0'%20width='4'%20height='1'%20fill='%236f4521'/%3e%3crect%20x='6'%20y='1'%20width='4'%20height='1'%20fill='%23a87440'/%3e%3c!--%20neck%20--%3e%3crect%20x='6'%20y='2'%20width='1'%20height='3'%20fill='%2311182a'/%3e%3crect%20x='9'%20y='2'%20width='1'%20height='3'%20fill='%2311182a'/%3e%3crect%20x='7'%20y='2'%20width='2'%20height='3'%20fill='%23cfe8ff'/%3e%3c!--%20shoulders%20/%20glass%20--%3e%3crect%20x='5'%20y='5'%20width='1'%20height='1'%20fill='%2311182a'/%3e%3crect%20x='10'%20y='5'%20width='1'%20height='1'%20fill='%2311182a'/%3e%3crect%20x='6'%20y='5'%20width='4'%20height='1'%20fill='%23cfe8ff'/%3e%3crect%20x='4'%20y='6'%20width='1'%20height='1'%20fill='%2311182a'/%3e%3crect%20x='11'%20y='6'%20width='1'%20height='1'%20fill='%2311182a'/%3e%3crect%20x='5'%20y='6'%20width='6'%20height='1'%20fill='%23cfe8ff'/%3e%3crect%20x='3'%20y='7'%20width='1'%20height='2'%20fill='%2311182a'/%3e%3crect%20x='12'%20y='7'%20width='1'%20height='2'%20fill='%2311182a'/%3e%3crect%20x='4'%20y='7'%20width='8'%20height='2'%20fill='%23cfe8ff'/%3e%3c!--%20liquid%20--%3e%3crect%20x='3'%20y='9'%20width='1'%20height='4'%20fill='%2311182a'/%3e%3crect%20x='12'%20y='9'%20width='1'%20height='4'%20fill='%2311182a'/%3e%3crect%20x='4'%20y='9'%20width='8'%20height='1'%20fill='%2374b6f2'/%3e%3crect%20x='4'%20y='10'%20width='8'%20height='3'%20fill='%232f86e0'/%3e%3crect%20x='10'%20y='10'%20width='2'%20height='3'%20fill='%231c5cab'/%3e%3crect%20x='4'%20y='13'%20width='1'%20height='1'%20fill='%2311182a'/%3e%3crect%20x='11'%20y='13'%20width='1'%20height='1'%20fill='%2311182a'/%3e%3crect%20x='5'%20y='13'%20width='6'%20height='1'%20fill='%232f86e0'/%3e%3crect%20x='5'%20y='14'%20width='1'%20height='1'%20fill='%2311182a'/%3e%3crect%20x='10'%20y='14'%20width='1'%20height='1'%20fill='%2311182a'/%3e%3crect%20x='6'%20y='14'%20width='4'%20height='1'%20fill='%231c5cab'/%3e%3crect%20x='6'%20y='15'%20width='4'%20height='1'%20fill='%2311182a'/%3e%3c!--%20shine%20+%20bubbles%20--%3e%3crect%20x='4'%20y='7'%20width='1'%20height='2'%20fill='%23ffffff'/%3e%3crect%20x='5'%20y='6'%20width='1'%20height='1'%20fill='%23ffffff'/%3e%3crect%20x='6'%20y='11'%20width='1'%20height='1'%20fill='%23bfe3ff'/%3e%3crect%20x='8'%20y='12'%20width='1'%20height='1'%20fill='%23bfe3ff'/%3e%3c/svg%3e`;
async function a3e(e, t) {
	try {
		let { ticket: n } = await We.userRequest(`/rewarded_ad/start`, {});
		(await e.cubicBezier.playRewardedAd()) && n && (Fr(), t(n));
	} catch {}
}
function s8(e) {
	let { updateProfile: t, canClaimLoginBonus: n } = (0, k.useContext)(yQ),
		r = (0, k.useContext)(Jj),
		[i, a] = (0, k.useState)(!1),
		o = (r) => {
			i ||
				!n ||
				We.userRequest(`/daily_bonus`, { ticket: r }, a)
					.then((n) => {
						$t({ title: n.message, status: n.success ? `success` : `error` }),
							n.success && (t(), e?.());
					})
					.catch((e) => {
						$t({
							title:
								typeof e == `string`
									? e
									: `Failed to claim daily bonus, please try again later.`,
							status: `error`,
						});
					});
		};
	return {
		claim: o,
		claimWithAd: () => {
			if (!(i || !n)) return a3e(r, (e) => o(e));
		},
		loading: i,
	};
}
function o3e(e) {
	let { profile: t, updateProfile: n } = (0, k.useContext)(yQ),
		r = (0, k.useContext)(Jj),
		i = an(t?.rank),
		[a, o] = (0, k.useState)(!1),
		s = (t, r) => {
			We.userRequest(
				`/quests/claim`,
				{ period: t.period, slot: t.slot, ticket: r },
				o,
			)
				.then((a) => {
					if (a.success) {
						let a = r != null || i;
						e.onSuccess?.(t, a), n(), e.onClaimed();
					} else $t({ title: a.message, status: `error` });
				})
				.catch((e) =>
					$t({
						title: typeof e == `string` ? e : `Failed to claim quest.`,
						status: `error`,
					}),
				);
		};
	return {
		claim: (e, t) => {
			a || (t ? a3e(r, (t) => s(e, t)) : s(e));
		},
		busy: a,
		setBusy: o,
		rankPerk: i,
	};
}
var c8 = null;
function s3e() {
	if (c8 == null) {
		let e = null;
		try {
			e = localStorage.getItem(`metrics_id`);
		} catch {}
		c8 = Ti(e);
	}
	return c8;
}
function l8(e = Date.now()) {
	try {
		if (new URLSearchParams(window.location.search).get(`winter`) === `1`)
			return !0;
	} catch {}
	return hte(e) && s3e() === `event`;
}
var c3e = {
		active: !1,
		door: null,
		claimedMask: 0,
		snowflakes: 0,
		owned: [],
		canClaim: !1,
	},
	u8 = null,
	d8 = null,
	f8 = new Set();
function p8(e = !1) {
	return (
		(!e && d8) ||
			(d8 = We.userRequest(`/winter_event`, {})
				.then((e) => ((u8 = e), f8.forEach((t) => t(e)), e))
				.catch(() => u8 ?? c3e)
				.finally(() => {
					d8 = null;
				})),
		d8
	);
}
function m8(e) {
	if (!e?.canClaim) return !1;
	let t = e.door ?? hi();
	return t != null && !Si(e.claimedMask, t);
}
function h8(e) {
	let [t, n] = (0, k.useState)(u8);
	return (
		(0, k.useEffect)(() => {
			if (e)
				return (
					f8.add(n),
					p8(),
					() => {
						f8.delete(n);
					}
				);
		}, [e]),
		{
			view: t,
			refresh: (0, k.useCallback)(() => p8(!0), []),
			claimed: t ? yte(t.claimedMask) : 0,
		}
	);
}
var g8 = (e) => We.userRequest(`/winter_event/claim`, { door: e }),
	l3e = (e) => We.userRequest(`/winter_event/buy`, { id: e }),
	u3e = `login`,
	d3e = `advent`,
	_8 = (e) => `quest:${e.period}:${e.slot}`,
	v8 = (e) => e.filter((e) => e.completed && !e.claimed);
function y8(e) {
	switch (e.type) {
		case `coins`:
			return `${e.amount.toLocaleString()} coins`;
		case `lootchests`:
			return e.amount > 1 ? `${e.amount} Lootboxes` : `Lootbox`;
		case `xp_booster`:
			return `${Math.round(e.durationMs / (1e3 * 60 * 60))}h XP Booster`;
		case `skin`:
			return `Exclusive skin`;
		default:
			return `Reward`;
	}
}
function b8(e) {
	if (e <= 0) return `now`;
	let t = Math.floor(e / 6e4),
		n = Math.floor(t / 1440),
		r = Math.floor((t % 1440) / 60),
		i = t % 60;
	return n > 0 ? `${n}d ${r}h` : `${r > 0 ? `${r}h ` : ``}${i}m`;
}
function f3e(e, t) {
	let n = [];
	e.loginReady && n.push({ key: u3e, label: e.loginLabel, claim: t.login });
	let r = e.adventDoor;
	if (r != null && t.advent) {
		let e = t.advent;
		n.push({ key: d3e, label: `Advent door ${r}`, claim: () => e(r) });
	}
	for (let r of v8(e.quests))
		n.push({ key: _8(r), label: r.title, claim: () => t.quest(r) });
	return n;
}
async function p3e(e, t) {
	let n = [];
	for (let r of e) {
		let e;
		try {
			let t = await r.claim();
			e = {
				key: r.key,
				label: r.label,
				success: t.success === !0,
				message: t.message ?? ``,
			};
		} catch (t) {
			e = {
				key: r.key,
				label: r.label,
				success: !1,
				message: typeof t == `string` ? t : ``,
			};
		}
		n.push(e), t?.(e);
	}
	return n;
}
var m3e = () => We.userRequest(`/daily_bonus`, {}),
	h3e = (e) =>
		We.userRequest(`/quests/claim`, { period: e.period, slot: e.slot }),
	g3e = () => JY()?.quests ?? null;
function _3e() {
	let {
			profile: e,
			canClaimLoginBonus: t,
			updateProfile: n,
		} = (0, k.useContext)(yQ),
		[r, i] = (0, k.useState)(g3e),
		[a, o] = (0, k.useState)(!1),
		[s, c] = (0, k.useState)([]),
		l = (0, k.useRef)(!1),
		u = (0, k.useCallback)(async (e = !1) => {
			try {
				i((await qY(e)).quests);
			} catch {}
		}, []);
	(0, k.useEffect)(() => {
		u();
	}, [u]);
	let d = r ?? [],
		f = $F(e?.loginBonusClaimStreak ?? 0),
		p = l8(),
		m = h8(p),
		h = p && m8(m.view) ? (m.view?.door ?? null) : null,
		g = f3e(
			{ loginReady: t, loginLabel: y8(f), quests: d, adventDoor: h },
			{ login: m3e, quest: h3e, advent: g8 },
		),
		_ = async () => {
			l.current ||
				g.length === 0 ||
				((l.current = !0),
				o(!0),
				c([]),
				await p3e(g, (e) => c((t) => [...t, e])),
				await Promise.allSettled([n(), u(!0), p ? p8(!0) : null]),
				(l.current = !1),
				o(!1));
		},
		v = e?.loginBonusLastClaim;
	return {
		quests: d,
		loginReward: f,
		msUntilNextLogin: v ? YF - (Date.now() - v.valueOf()) : 0,
		readyCount: g.length,
		claimAll: _,
		running: a,
		outcomes: s,
		refreshQuests: u,
		winterVisible: p,
		winter: m.view,
		adventDoor: h,
	};
}
function v3e() {
	let { profile: e, canClaimLoginBonus: t } = (0, k.useContext)(yQ),
		[n, r] = (0, k.useState)(g3e),
		i = l8(),
		a = h8(i && !!e && !e.isGuest);
	if (
		((0, k.useEffect)(() => {
			if (!e || e.isGuest) return;
			let t = !0;
			return (
				qY()
					.then((e) => t && r(e.quests))
					.catch(() => {}),
				() => {
					t = !1;
				}
			);
		}, [e]),
		!e || e.isGuest)
	)
		return 0;
	let o = i && m8(a.view) ? 1 : 0;
	return +!!t + v8(n ?? []).length + o;
}
var x8 = `Create a free account to unlock this — your progress carries over.`;
function S8() {
	let { profile: e } = (0, k.useContext)(yQ);
	return e?.isGuest === !0;
}
function y3e() {
	let e = S8(),
		t = (0, k2.useFlag)(WJe);
	return e && t;
}
var b3e = `Watch an ad to earn 1000 free coins! They're saved to your guest account and carry over when you sign up.`,
	x3e = `#ffce54`,
	S3e = `#4FC3F7`,
	C3e = `linear-gradient(135deg, rgba(255, 206, 84, 0.20), rgba(255, 206, 84, 0.04))`,
	w3e = `linear-gradient(to right, #2b6cb0, #4fc3f7)`,
	T3e = `linear-gradient(to right, #d99a2b, #ffce54)`,
	E3e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABeklEQVR42qWTvUsCcRzGP6ddFBlH0ctxuCRNcbT0Ag0uEggR7S5B0OLY1p/QWhQ1BA0NheBQQ1i6NRSlWzgUGGIcmKUcJNpFXIPddde7+J1+/Hie5/t834TZ6BKthIcWo+0/oLEBybTemXtd+LeAnIybAIGdTWZGJgFYX9swnSLCdz0IJfZNAFVSCHRAuqLzvL3qFLGdeD4TQ4l9U5UUVEmhXNMBGO+ReJxftHGB6Qm7LI/TriopzA02sgL0dkocFjUsN7vjoxxlL75OQU7GzeW+fpuYq38AVElh5aEEgNLexelClFzqkvODLfcY0xXdRS7XdLuEaW87sacSqVcDwCa7BDSjSq6Oyz7gIgIUfAbDQ363QMHXAFzpGulKI3PsqYRmVBl5fbGJBZ+BOBX5ugfDQ36Ob+8I6wKaUSXrFQHIesV3cTcxLwcFUXYIWB/HZ3tm+H1HLFefM/66yuJUROjtvjYLJ5k/iT8e0+VN0dWkpo8pLweFZq7xDRFHlZyIotp1AAAAAElFTkSuQmCC`,
	D3e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAOUlEQVR42mOcFOL8nwEKhHzjGd5tXsiAC2CTZ2KgEFBsAOOShYv+U2IAC6l+RpcfbmEwmg5GbDoAAFKqKCSt6Y/sAAAAAElFTkSuQmCC`,
	O3e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABMklEQVR42qWSv0rDUBjFz5V4J++ioGZKBwOCi0MVurjZKe9QMmZrUJ9CCr5ByWukWxdBOrgUetsOdgoZXNouzdDPpfea/0E8W879zu/7Q5jj+fiPjLwx6N9SXeDp7ZOVAlSwZXZqOw76oAzI8XxIGdBuPae09ueXVKXdek5SBuR4PpiUAbXMDriwQRcmWBwh2SwKnY+vHsDiSH8nmwW+ovfsDVSYC1t7CorDWx5klHVKluNfYzkGDhNxYWtQAaBMHkfgKaCeIFenp36+O6XXj+/SvevEhY2X+zMcAUDoWpm9m4Jc2AhdK7tC6FroDld6zDxQeSpYekT12B2uCoVlHgAwx/NxPQno8ebkTzcYTbeYtXvMAIBZu8cwCQgAmkCj6RY6k15BGQpUJV1X9SPlC5r0A78cq0BOFVBmAAAAAElFTkSuQmCC`,
	k3e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABIElEQVR42mP0ySxkwAaenZ71H5kvZZrGiE0dCy6Na1a1ooiHhFX/x2YQC7pmmMbsbg8UA9asQhiEbAgLumZkjdumGjEwMDAweGWfg4vv3BnN4O6uADeEiQEHgGlGZ3/+uBRFHRMu23GB7G4Php07H8DDCqcLvLLPYWUTjAVk8Ob9Qwwn4zVgUYswg46GFsK/pdUMDAwMDOfW2MLFrty4hmIoigGfPy5luHLjGkaAYRPDMGDKlA6GnJwKrE5GF5sypQM1FhgYGBj8/HhRJHCBKVM6GPz8eOF8RlheeHZ61v++HimGTZs+MzAwMDDk5FRgtdXPj5ehqOQZPEkzImcmmCEMDAxwg5BdyMDAgKIZwwDkzAQzCAaKSp5hzZWMlGZnANVtjcVlyZ46AAAAAElFTkSuQmCC`,
	A3e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAC+UlEQVR42uWbQYvTQBTHX1Jp8eLaqFAUv0HxkkXwVvDqIrgn0ZsiCF78AvolxIN4VDy5IOtBD8LiTU0vS0Wlh1U3G7rUZi0eli5s42GdOEmTaWYySd5M3yk0vfx+85+ZzGtjXLl7Hxa5jukMN7VaAeu+6Q8Mc1HhQwmLDK/lFCDwN+7dTrz/+OGD8LpZq+uVgHnwWieABe/0Xb3XAFF4LQSIwjdrdUN5AbzwH589icArLUAGvLICZMErKUAmvHICZMMrJaAIeGUEFAWvhIAi4dELKBoetYAy4NEKKAsepYAy4dEJKBselYAq4NEIqAoehYAq4SsXUDU8AEdPcNxzUlvNS+1lQ0X4yhKABZ4rAaRWrq6E1+uv1pWGFxIAAOC5nvIjL3UKsNYHzPBCCUiL/bjnBGmLIVZ46YtgUhIww3MlgB5dGtSyToXf8f1RJAnY4YUTkBZ1ImPccwLWT9RY4HNNASLB90eJEv68fx1+9vzRU5TwudcAXgnY4KUsgjwSvr19gwpe2i4gIgEDvNRtkEcCFnipAuitkSVhPPyJBl76o7Bt22DbNlOC+WUTDbwUATR8HDZNQpazgxICkuC3tr4rJUFYgNldC5qTo/nc7XYj8PHCLMEUhQcAuNZpw61LJyIS4tBpuwPPURqVABqe1IXT+xHoODxmCQbP3+WT4D/1d8PrzV/HmQemrKAiTdbCEzAPHgBgf7fPBCgTTGo/IAv8h89uJsil9rJBJyFvk7XwBAzevZiJbRp86/J1QyTinusJN1oLETC1WsHUagUE3vs9AQCAtY1ebnj0U4Du5DQ6qzDZeAlEwtmTDdjeGcL5c2ekwVcR+9QE0D080sdrdFb/R/VfErZ3hsqP/Mw2mNTAdPpueHQlSaBLdXjmIkjaVxdv3plJgi7wEQGmPzAAjt6piffu4hK+/hhp86rNzJPg3uFBQEPThamTU9gUIHAEVvdKjHKSBB1Hn/ko3KzVjb3Dg4CWoBv83EdhGlhH+EyHIV3Bc3WEdKq/Fa9DVHkBAzcAAAAASUVORK5CYII=`,
	j3e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAk0lEQVR42mP0ySxkoAQwMVAIKDaABZfEv/s3/qPYpKjBSLQB/+7f+D+jJxzOv3bmLsOkFWf+YzOECZdmRl5JuJiWiTJDXoQJhqtwhgGyZpICEdnp/z8/x1CMzRVYXYBN88Cmg2tn7hJvALpifJox0gGTogbjpBVn/ufhUDxpxRmMBIWRkGCGYHUuloTEQqxCmsUCAKv1PAFuf9OrAAAAAElFTkSuQmCC`,
	M3e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAwUlEQVR42qWSwQ2DMAxFfxCrVFzIAEicOLfdAiH31t46ASNEFVt0AE5IDBAuEcOkJ6MEJVQRvsbPfrYjrvTEmchwMpIL9NTZ0wZukSwVnKcRpSzSDXrqrAuyRZLBoBRaIiza4K0+AgDylM7zNHrwoQErlrLAog0GpVDVDUpZeEsUoY/kdl20wTyNG7w3CI4Qg2+Pl9jn5rH7MtwSee9u9+AIfGsAUe2gwV1eLG+aQTaJwV6Br163pKpu7D/w8Aop8QNZe2tfBmNdIAAAAABJRU5ErkJggg==`,
	N3e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAC80lEQVR42uWbT2sTQRiH312kIorVqiAt4hcIXrYXT2nVY0vBXmoPHvQkePHTCHoTUS+thFzrn95iTS4SpVBo1SaLpU1opFLiwfUQZp3ZzIy7s7O770zmFLI55Hn2NzOZXxJn7sEjGOVxwma4+TPrgex69ajsuKMKT4Y7yvBWTgECf3epzL3++MkKc/vdUYK3OgEyeH+7ZvcaoApvhQBV+LfuomO8gKTwlbU2A2+0AB3wxgrQBW+kAJ3wxgnQDW+UgCzgjRGQFbwRArKERy8ga3jUAvKARysgL3iUAvKERycgb3hUAoqARyOgKHgUAoqEL1xA0fAACTrBXrMurJrHS9OOifCFJQALfKIEhG9+YT58XK1UjYZXEgAA4Ld84++81ikgWx8wwyslQBT7XrMeiBZDrPDaF0FeEjDDJ0oAfXdp0ImJC+Frut0OkwTs8MoJEEWdyOg164HsK2os8KmmAJHQ7Xa4Ep7XTofPPXu1jhI+9RqQVAI2eC2LYBIJaxt9VPDadgEVCRjgtW6DSSRggdcqgN4aZRJ+/TxAA6/9o7DneeB5nlTC6y9X0cBrEUDDR2FFEuKcHYwQwIPf2flqlARlAW5jNTjf/w4AAI1Gg4GPDswSXFV4AIDbMyW4f/0sIyEKLdodkhylUQmg4cm4dvGYgY7CY5bgJPm5PA/+49Ze+PjTwSnpgSkuqErJmnkC/gcPAHC8tyUFyBNMax8QB/7D51YsyPHStEMnIW3JmnkCfrx5ORRbEfzlm3cclYj7LV+5aM0kAaTMeFoZvCn/sA+T507C6vsmXJm6lAoe/RSgm5zl2TF48e43I2G3vR9K0AFfROyFU4Du8EiPtzw79i+qh4Oj7G573/g7P7QN8gpMf7sWHl1JEuhhOrx0EST11cKtqaEk2ALPCKgelR2AwX9qot1dVMLmt441f7VhQIgEEnuRhJl7DwMrBdBNDU+CjYMbZZ4ETD1eboehG39WAp4Y6xPAA7YRPtZhyFbwVI2QTeMvTd9f3+JMvAQAAAAASUVORK5CYII=`,
	P3e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADCElEQVR42uWbv2sTYRjHvxeE4GK0RhCLW6BLEPRucROkm0VoXZy7KLj4FwiOzg4uzi4akA4iIjhaTFoqsShtaW3Sw5omNFPJdA71vb65X7l77727533zTPm1fD73fd733ieJce/xU0xzndMZrlZ2nKj3t0eGUZpWeFalaYbXsgUY/JNHy4HvP3v+4uxJpapXAibBa52AKPivq+t6rwGi8FoIEIUfVqqG8gKSwn/4+GkMXmkBMuCVFSALXkkBMuGVEyAbXikBWcArIyAreCUEZAlPXkDW8KQF5AFPVkBe8CQF5AlPTkDe8KQEFAFPRkBR8CQEFAlfuICi4YEEM8Fhuxk6aq7ULUNF+MISQAU+UQJYLdxfcB+vvF9RGl5IAADYXVv5Ky+1BaLWB8rwQgkIi/2w3XTCFkOq8NIXwaAkUIZPlAD+6vKgMzOX3c8MBv2xJFCHF05AWNSZjGG76UR9RU0FPlULMAmDQT9QQqvVcl97+eo1SXgAMNL+Roi1A98KvBjTNN3XrJu3SMFLWQSTJKG5vkYKXtouICKBArzUbTCJBCrwUgXwW2OUhN7fPhl46bfCpmm6i16YhP3OHhl4KQJ4eC9smIQ4ZwclBATB7+7uKSVBWECp1XAujfbHFjgG7y3KEkqi8ACweKeO5dsXfKs8Dx22OyQ5SpMSwMOzulE9GYP2wlOWkOhWOAj+29ah+/j70fnIA1NcUJEha+YJmAQPACeHW5EAeYJJnQfEgV/90Y0FWalbBp+EtEPWzBPw5/MbX2zD4K/efWiIRNzu2sKD1kwE1MqOUys7DoO3j0cAgMaXdmp48i3AT3LmrHn8ap4eXOzjEa5dLKNz0MP12SvS4IuIfWgC+Bkem+PNWfNnUf2fhM5BT/kr79sGgwaYG5s7aLx9BwBuEvhSHT5yEdzY3AEALD5Y8iVBF/gxAdsjwwBO/1PD4Fl5Jfz83dfmrza+O8HK8Mjhofli7UDpPC+9BRgcg9W9AqMcJEHHqz/xMMTawStG+wQEAesIH+swpCt4qomQTvUPbGlqLXNDRDwAAAAASUVORK5CYII=`,
	F3e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAs0lEQVR42mP0ySxkoAQwMVAIiDLATlnyv52y5H+yDLBTlvxfkpPK4Onmx4DNEBZ8GhkYGBg83fwYGBgYGLTVxBkYGPwYGHZt+n/o7nNGvAbYKUv+93Tzg2pCAGyGsOCyFV0zLkNYCNlKyBAmUjXDwPZdmxjgLjh09zkjw65N/xkYCBty9dZLuGaUMCDGkJ4psxFqscUCLkPQbcWbDpANgfkV3VaCCQlhCG6NBFMiIY1Uy40A+atnGf1m8f0AAAAASUVORK5CYII=`,
	I3e = [
		[/play_together/, O3e],
		[/playtime/, k3e],
		[/eggwars/, j3e],
		[/skywars/, M3e],
		[
			/spleef/,
			`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACtElEQVR42u2av0scQRTHv3sRm2AhiT9AbQSrGKJoOEglWCjEgKTzTwjY5H/xf0gXBBW8wkoQjouoiNWBlfgjJpwQgijIWZi3zI0zu3vZmd339m6au2G3uM/nvZn3ZveCpS9f0cmjhA4fXQFdAV0BXQEdPXqkA/SXp5tR1xvVg6BwAuKgbfeaZPQUAX5x4aPx3u3KVvj9dK8KAM3+F72BWAEqvA3aJGZ3ryZ/CcTB/6iftcxnJ0ZD+L9/fsoWYIPXoXUht9cXz+AbD/cty6BURHgAuL2+aJmPfyjL6wNcwL/sG5TZCLmKvMhOMCt4lgKyhGcnIGt4VgJ8wUf1AGwEZBH5f60wPwFZp71+FmBZBVzBx6U/u1Z4u7KF1+PvnMNT+uvRZ5EBcQ8sfMKzWQKqhF+nR5nBs9oDoiT4gme3CZok+IQHgIDTu8HS/vewJP6eWgIAvF345A2eVQYQ/Oe5SQDAq8NNAMBxZcMbPBsBOnxSCWnhWQjQ4QGgVr/C2MhApAQX8LkLsMHTGBsZwPnNXTgnCa7gcxUQBw8A1ZOzZ3BqJqSFz60Vbgd+eH4lIMjGw31TP9mlgc8lA/4H3gabFj7zDEgD7xI6lwxwAe/ld3UyfCYCOMN7F8Ad3qsACfDeBEiB9yJAErxzAdLgnQqQCO9MgFR4JwIkw7d1FlCf19Ggs/rq8oxI+MQCTFEGgLX1/fBzdXlGHHyiJaDD1+pXIagaeZIhCT5WgAleT3VVAkFLgQci3gvo8HqEy2+e/oj4fmLIeF0CfGwG6PDD8ysBgVGUTZkgBT7RHkCAKlQSCYURQONy51vTlOKqBL0KiBZwfnMXpj6td5sEycMqQI+wTUJhBSSRoMug+wq1B8RJoLmk2p+oD7BtggQssetLVQX0TCgCfFsZYCuH0qtB26/GilD61PEIZtc5qvhEZsgAAAAASUVORK5CYII=`,
		],
		[/blitzbuild/, D3e],
		[/final_kills/, E3e],
		[/pvp_kills/, A3e],
		[/kills/, P3e],
		[
			/eggs/,
			`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAsUlEQVR4nKWTQQ6CMBBFf8UlN6gJHshrGKM7lxCWRG9AQricJnKDbptxNQTGTtvI37b//Z/p1Jyud2zRbpM7BbDekfWOYnf2mhEAuucDANDWDQHAVJQmCbDeERtZ58sNADAOPUlI1gyq40E9WwFC6bKJnEn2K2gtZkAqXWuR3eD9+sQb/KsZMBWlaesmmLxMH4d+tQ8/e6BV1WTkZ+IB8fIsk7lpFCBBrNAaA8pfiBmkvmedSVkDH99yAAAAAElFTkSuQmCC`,
		],
		[/win/, N3e],
	];
function L3e(e) {
	if (e) {
		for (let [t, n] of I3e) if (t.test(e)) return n;
	}
	return F3e;
}
var R3e = `/textures/lootchest/0001.webp`,
	z3e = `#0b0d1b`,
	B3e = `#141829`,
	V3e = `#06070f`,
	H3e = `#2b3150`,
	C8 = `rgba(255, 255, 255, 0.10)`,
	w8 = `rgba(255, 255, 255, 0.18)`,
	T8 = `#ffd23f`,
	U3e = `#2a1d00`,
	W3e = `#ff9a3c`,
	E8 = `#7ed957`,
	G3e = `#ff8888`,
	K3e = `#8fd3ff`,
	D8 = `whiteAlpha.600`,
	q3e = `inset 2px 2px 0 rgba(0, 0, 0, 0.6), inset -2px -2px 0 rgba(255, 255, 255, 0.06)`,
	O8 = `inset 0 -3px 0 rgba(0, 0, 0, 0.35)`,
	k8 = { textTransform: `uppercase`, letterSpacing: `0.08em` },
	A8 = D.caption,
	j8 = `2.4em`,
	M8 = ({ size: e, accent: t, glow: n, children: r, ...i }) =>
		(0, K.jsx)(GC, {
			position: `relative`,
			flexShrink: 0,
			w: e,
			h: e,
			bg: V3e,
			border: `2px solid`,
			borderColor: t ?? H3e,
			boxShadow: n
				? `0 0 0 2px rgba(0, 0, 0, 0.6), 0 0 18px rgba(255, 210, 63, 0.45), ${q3e}`
				: q3e,
			...i,
			children: r,
		}),
	J3e = ({ reward: e, skin: t, size: n }) => {
		switch (e.type) {
			case `coins`:
				return (0, K.jsx)(Z6, {
					src: L6,
					alt: ``,
					boxSize: n,
					objectFit: `contain`,
				});
			case `lootchests`:
				return (0, K.jsx)(Z6, {
					src: R3e,
					alt: ``,
					boxSize: n,
					objectFit: `contain`,
				});
			case `xp_booster`:
				return (0, K.jsx)(nw, {
					src: o8,
					alt: ``,
					boxSize: n,
					objectFit: `contain`,
				});
			case `skin`:
				return t === null
					? (0, K.jsx)(Z6, {
							src: L6,
							alt: ``,
							boxSize: n,
							objectFit: `contain`,
						})
					: t
						? (0, K.jsx)(i8, { skin: t, size: n })
						: (0, K.jsx)(GC, {
								boxSize: n,
								color: T8,
								children: (0, K.jsx)(o3, { size: 22 }),
							});
			default:
				return null;
		}
	};
function Y3e(e) {
	switch (e.type) {
		case `coins`:
			return e.amount >= 1e3
				? `${+(e.amount / 1e3).toFixed(1)}K`
				: `${e.amount}`;
		case `lootchests`:
			return e.amount > 1 ? `${e.amount} Box` : `Box`;
		case `xp_booster`:
			return `${Math.round(e.durationMs / (1e3 * 60 * 60))}h XP`;
		case `skin`:
			return `Skin`;
		default:
			return ``;
	}
}
var X3e = ({ coins: e, xp: t, dim: n }) =>
		(0, K.jsxs)(O, {
			gap: 1,
			align: `flex-end`,
			flexShrink: 0,
			fontSize: D.caption,
			lineHeight: 1,
			opacity: n ? 0.55 : 1,
			children: [
				(0, K.jsxs)(q, {
					gap: 1.5,
					children: [
						(0, K.jsx)(Z6, { src: L6, alt: ``, boxSize: `12px` }),
						(0, K.jsx)(w, { color: T8, children: e.toLocaleString() }),
					],
				}),
				(0, K.jsxs)(q, {
					gap: 1.5,
					color: S3e,
					children: [
						(0, K.jsx)(t3, { size: 10 }),
						(0, K.jsxs)(w, { children: [t.toLocaleString(), ` XP`] }),
					],
				}),
			],
		}),
	Z3e = ({ pct: e, ready: t }) =>
		(0, K.jsx)(C, {
			position: `relative`,
			h: `8px`,
			bg: `#05060c`,
			border: `1px solid`,
			borderColor: `#262b45`,
			children: (0, K.jsx)(C, {
				position: `absolute`,
				left: 0,
				top: 0,
				bottom: 0,
				w: `${Math.max(0, Math.min(100, e))}%`,
				bgImage: t
					? `linear-gradient(#ffe27a, #e0a915)`
					: `linear-gradient(#5fd0ff, #2a8fd0)`,
				transition: `width 0.45s ease`,
			}),
		}),
	N8 = ({ outcome: e }) => {
		let { t } = Rw();
		if (!e) return null;
		let n =
			e.message ||
			(e.success ? t(`dailyHub.claimed`) : t(`dailyHub.claimFailed`));
		return (0, K.jsx)(w, {
			fontSize: D.caption,
			lineHeight: 1.2,
			color: e.success ? E8 : G3e,
			children: n,
		});
	},
	Q3e = ({ busy: e, rankPerk: t, onClaim: n, onClaimWithAd: r }) => {
		let { t: i } = Rw(),
			a = S8();
		return (0, K.jsxs)(q, {
			gap: 1.5,
			flexShrink: 0,
			children: [
				(0, K.jsx)(Wr, {
					w: `auto`,
					px: 3.5,
					py: 1,
					minH: j8,
					fontSize: A8,
					colorScheme: a ? void 0 : `green`,
					boxShadow: O8,
					disabled: e || a,
					tooltip: a ? x8 : void 0,
					pressSound: Gr,
					onClick: n,
					children: i(t ? `dailyHub.claimDouble` : `dailyHub.claim`),
				}),
				!t &&
					!a &&
					(0, K.jsx)(Wr, {
						w: `auto`,
						px: 2.5,
						py: 1,
						minH: j8,
						fontSize: A8,
						boxShadow: O8,
						disabled: e,
						tooltip: i(`dailyHub.adTooltip`),
						onClick: r,
						children: (0, K.jsxs)(q, {
							gap: 1,
							children: [
								(0, K.jsx)(w, { fontSize: `2xs`, children: `2×` }),
								(0, K.jsx)(d3, { size: 12 }),
							],
						}),
					}),
			],
		});
	},
	$3e = ({
		quest: e,
		first: t,
		busy: n,
		rankPerk: r,
		outcome: i,
		onClaim: a,
	}) => {
		let { t: o } = Rw(),
			s = Math.min(e.progress, e.target),
			c = e.target > 0 ? (s / e.target) * 100 : 0,
			l = `${s.toLocaleString()}/${e.target.toLocaleString()}${e.unit === `minutes` ? ` min` : ``}`,
			u = e.completed && !e.claimed;
		return (0, K.jsxs)(q, {
			"data-testid": `daily-hub-quest`,
			gap: 3,
			px: 3,
			py: 2.5,
			align: `center`,
			borderTop: t ? void 0 : `2px solid ${C8}`,
			bgImage: u
				? `linear-gradient(90deg, rgba(255, 210, 63, 0.16), rgba(255, 210, 63, 0.02))`
				: void 0,
			boxShadow: u ? `inset 3px 0 0 ${T8}` : void 0,
			children: [
				(0, K.jsx)(M8, {
					size: `40px`,
					accent: u ? T8 : void 0,
					opacity: e.claimed ? 0.5 : 1,
					children: (0, K.jsx)(Z6, {
						src: L3e(e.id),
						alt: ``,
						boxSize: `26px`,
					}),
				}),
				(0, K.jsxs)(O, {
					align: `stretch`,
					gap: 1.5,
					flex: 1,
					minW: 0,
					children: [
						(0, K.jsxs)(q, {
							gap: 2,
							justify: `space-between`,
							align: `baseline`,
							children: [
								(0, K.jsx)(w, {
									fontSize: D.small,
									lineHeight: 1.2,
									lineClamp: 1,
									color: e.claimed ? `whiteAlpha.500` : `white`,
									textDecoration: e.claimed ? `line-through` : void 0,
									textDecorationColor: `whiteAlpha.400`,
									children: e.title,
								}),
								e.claimed
									? (0, K.jsxs)(q, {
											gap: 1,
											color: E8,
											flexShrink: 0,
											fontSize: D.caption,
											lineHeight: 1,
											children: [
												(0, K.jsx)(S4, { size: 10 }),
												(0, K.jsx)(w, { children: o(`dailyHub.claimed`) }),
											],
										})
									: (0, K.jsx)(w, {
											fontSize: D.caption,
											lineHeight: 1,
											flexShrink: 0,
											color: u ? T8 : D8,
											children: l,
										}),
							],
						}),
						(0, K.jsx)(C, {
							opacity: e.claimed ? 0.45 : 1,
							children: (0, K.jsx)(Z3e, {
								pct: e.claimed ? 100 : c,
								ready: e.completed,
							}),
						}),
						(0, K.jsx)(N8, { outcome: i }),
					],
				}),
				u
					? (0, K.jsx)(Q3e, {
							busy: n,
							rankPerk: r,
							onClaim: () => a(!1),
							onClaimWithAd: () => a(!0),
						})
					: (0, K.jsx)(C, {
							minW: { base: `auto`, md: `6.5em` },
							display: `flex`,
							justifyContent: `flex-end`,
							children: (0, K.jsx)(X3e, {
								coins: e.reward.coins,
								xp: e.reward.xp,
								dim: e.claimed,
							}),
						}),
			],
		});
	},
	e6e = ({ reward: e, skin: t, state: n }) => {
		let { t: r } = Rw(),
			i = n === `today`,
			a = n === `claimed`;
		return (0, K.jsxs)(O, {
			gap: 1.5,
			minW: 0,
			children: [
				(0, K.jsxs)(M8, {
					w: `full`,
					aspectRatio: 1,
					accent: i ? T8 : n === `next` ? `whiteAlpha.500` : void 0,
					glow: i,
					bgImage: i
						? `radial-gradient(circle, rgba(255, 210, 63, 0.32), rgba(255, 210, 63, 0.04) 70%)`
						: void 0,
					transform: i ? `scale(1.1)` : void 0,
					zIndex: i ? 1 : void 0,
					children: [
						i &&
							(0, K.jsx)(w, {
								position: `absolute`,
								top: `-11px`,
								left: `50%`,
								transform: `translateX(-50%)`,
								bg: T8,
								color: U3e,
								fontSize: `9px`,
								lineHeight: 1,
								px: 1,
								py: `2px`,
								whiteSpace: `nowrap`,
								...k8,
								children: r(`dailyHub.today`),
							}),
						(0, K.jsx)(C, {
							opacity: a ? 0.5 : 1,
							display: `flex`,
							children: (0, K.jsx)(J3e, {
								reward: e,
								skin: t,
								size: `clamp(18px, 5vw, 34px)`,
							}),
						}),
						a &&
							(0, K.jsx)(C, {
								position: `absolute`,
								right: `2px`,
								bottom: `2px`,
								color: E8,
								filter: `drop-shadow(1px 1px 0 #000)`,
								children: (0, K.jsx)(S4, { size: 12 }),
							}),
					],
				}),
				(0, K.jsx)(w, {
					fontSize: `10px`,
					lineHeight: 1,
					whiteSpace: `nowrap`,
					color: i ? T8 : a ? `whiteAlpha.400` : D8,
					children: Y3e(e),
				}),
			],
		});
	},
	t6e = ({ art: e, label: t, value: n, accent: r, onClick: i }) =>
		(0, K.jsxs)(q, {
			as: `button`,
			onClick: i,
			gap: 2.5,
			pl: 1.5,
			pr: 3,
			py: 1.5,
			flex: `1 1 0`,
			minW: 0,
			textAlign: `left`,
			cursor: `pointer`,
			bg: B3e,
			border: `2px solid`,
			borderColor: r ?? w8,
			transition: `border-color 0.15s ease`,
			_hover: { borderColor: `white` },
			children: [
				(0, K.jsx)(M8, { size: `38px`, accent: r, children: e }),
				(0, K.jsxs)(O, {
					align: `stretch`,
					gap: 1,
					minW: 0,
					children: [
						(0, K.jsx)(w, {
							fontSize: `10px`,
							lineHeight: 1,
							color: D8,
							...k8,
							children: t,
						}),
						(0, K.jsx)(w, {
							fontSize: D.caption,
							lineHeight: 1.1,
							lineClamp: 1,
							color: `white`,
							children: n,
						}),
					],
				}),
			],
		}),
	n6e = ({ label: e, done: t, total: n, reset: r }) =>
		(0, K.jsxs)(q, {
			justify: `space-between`,
			align: `baseline`,
			gap: 2,
			mb: 2,
			px: 0.5,
			children: [
				(0, K.jsxs)(q, {
					gap: 2,
					align: `baseline`,
					children: [
						(0, K.jsx)(w, {
							fontSize: D.caption,
							color: `whiteAlpha.700`,
							...k8,
							children: e,
						}),
						(0, K.jsxs)(w, {
							fontSize: D.caption,
							color: T8,
							children: [t, `/`, n],
						}),
					],
				}),
				(0, K.jsx)(w, {
					fontSize: D.caption,
					color: `whiteAlpha.500`,
					children: r,
				}),
			],
		}),
	r6e = ({ isOpen: e, onClose: t, onOpenCalendar: n, onOpenLootboxes: r }) => {
		let { t: i } = Rw(),
			{
				profile: a,
				canClaimLoginBonus: o,
				inventory: s,
				updateInventory: c,
			} = (0, k.useContext)(yQ),
			l = S8(),
			u = _3e(),
			{ claim: d, claimWithAd: f, loading: p } = s8(),
			{
				claim: m,
				busy: h,
				rankPerk: g,
			} = o3e({
				onClaimed: () => u.refreshQuests(!0),
				onSuccess: (e, t) => {
					let n = t ? 2 : 1;
					nn.banner({
						title: t ? `Reward Doubled!` : `Reward Claimed!`,
						description: `${e.title} — +${(e.reward.coins * n).toLocaleString()} coins & +${(e.reward.xp * n).toLocaleString()} XP`,
						silent: !0,
					});
				},
			});
		if (
			((0, k.useEffect)(() => {
				a && !a.isGuest && c();
			}, [a?.uuid]),
			!a)
		)
			return null;
		let _ = u.running || p || h,
			v = a.loginBonusClaimStreak ?? 0,
			y = a.streakFreezes ?? 0,
			b = a.lootchests ?? 0,
			ee = u.quests.filter((e) => e.period === `daily`),
			te = u.quests.filter((e) => e.period === `weekly`),
			ne = (e) => u.outcomes.find((t) => t.key === e),
			re = an(a.rank),
			x = Math.floor(v / 7) * 7,
			ie = QF(x + 6, (e) => s.includes(`skin.${e}`) || !ga[e]),
			ae = Array.from({ length: 7 }, (e, t) => {
				let n = x + t,
					r = n < v ? `claimed` : n > v ? `upcoming` : o ? `today` : `next`;
				return { index: n, reward: $F(n), state: r };
			}),
			oe = u.loginReward,
			se =
				oe.type === `skin` && ie
					? i(`dailyHub.skinReward`, { name: ga[ie]?.name ?? ie })
					: y8(oe),
			ce = v8(u.quests),
			le = g ? 2 : 1,
			ue = ce.reduce((e, t) => e + t.reward.coins, 0) * le,
			de = ce.reduce((e, t) => e + t.reward.xp, 0) * le,
			fe = [
				o ? se : null,
				u.adventDoor == null
					? null
					: i(`dailyHub.adventDoor`, { n: u.adventDoor }),
				ue > 0 ? `${ue.toLocaleString()} coins` : null,
				de > 0 ? `${de.toLocaleString()} XP` : null,
			].filter(Boolean),
			pe = u.outcomes.filter((e) => e.success).length,
			me = u.outcomes.length,
			he =
				u.running || me === 0
					? null
					: pe === me
						? me === 1
							? i(`dailyHub.claimed`)
							: i(`dailyHub.summaryAll`, { n: me })
						: pe === 0
							? i(`dailyHub.summaryNone`)
							: i(`dailyHub.summaryPartial`, { ok: pe, n: me }),
			ge =
				he && pe < me && u.readyCount > 0 ? i(`dailyHub.summaryRetry`) : null,
			_e = (e) => b8(e3e(e).getTime() - Date.now()),
			ve = u.readyCount > 0 && !l,
			ye = (e) =>
				(0, K.jsx)(O, {
					align: `stretch`,
					gap: 0,
					bg: B3e,
					border: `2px solid`,
					borderColor: w8,
					children: e.map((e, t) =>
						(0, K.jsx)(
							$3e,
							{
								quest: e,
								first: t === 0,
								busy: _,
								rankPerk: g,
								outcome: ne(_8(e)),
								onClaim: (t) => m(e, t),
							},
							_8(e),
						),
					),
				}),
			be =
				u.adventDoor == null
					? u.winter && !u.winter.canClaim
						? i(`dailyHub.adventSignUp`)
						: i(`dailyHub.adventDone`)
					: i(`dailyHub.adventDoor`, { n: u.adventDoor });
		return (0, K.jsxs)(p4, {
			isOpen: e,
			onClose: t,
			isCentered: !0,
			size: `lg`,
			scrollBehavior: `inside`,
			children: [
				(0, K.jsx)(s4, {}),
				(0, K.jsxs)(c4, {
					"data-testid": `daily-hub`,
					maxW: `640px`,
					bg: z3e,
					backdropFilter: `none`,
					borderColor: `rgba(255, 255, 255, 0.88)`,
					boxShadow: `0 0 0 4px rgba(0, 0, 0, 0.6), 0 18px 60px rgba(0, 0, 0, 0.6)`,
					children: [
						(0, K.jsxs)(l4, {
							pb: 3,
							borderBottom: `2px solid ${C8}`,
							display: `block`,
							children: [
								(0, K.jsx)(w, {
									fontSize: `2xl`,
									lineHeight: 1.1,
									children: i(`dailyHub.title`),
								}),
								(0, K.jsx)(w, {
									fontSize: D.caption,
									color: `whiteAlpha.500`,
									mt: 1.5,
									...k8,
									children: i(`dailyHub.newRewardsIn`, { time: _e(`daily`) }),
								}),
							],
						}),
						(0, K.jsx)(f4, {}),
						(0, K.jsx)(u4, {
							pt: 4,
							pb: 4,
							children: (0, K.jsxs)(O, {
								align: `stretch`,
								gap: 4,
								w: `full`,
								children: [
									(0, K.jsxs)(C, {
										bgImage: `linear-gradient(180deg, #1c1630 0%, #121427 100%)`,
										border: `2px solid`,
										borderColor: w8,
										px: 4,
										pt: 3.5,
										pb: 4,
										children: [
											(0, K.jsxs)(q, {
												gap: 3,
												mb: 5,
												children: [
													(0, K.jsx)(Z6, {
														src: a8,
														alt: ``,
														boxSize: `38px`,
														opacity: v > 0 ? 1 : 0.45,
													}),
													(0, K.jsxs)(O, {
														align: `stretch`,
														gap: 1,
														flex: 1,
														minW: 0,
														children: [
															(0, K.jsx)(w, {
																fontSize: `xl`,
																lineHeight: 1,
																color: v > 0 ? W3e : `white`,
																lineClamp: 1,
																children:
																	v > 0
																		? i(`dailyHub.streakDays`, { count: v })
																		: i(`dailyHub.startStreak`),
															}),
															(0, K.jsx)(w, {
																fontSize: `10px`,
																lineHeight: 1,
																color: D8,
																...k8,
																children: i(`dailyHub.loginStreak`),
															}),
														],
													}),
													y > 0 &&
														(0, K.jsxs)(q, {
															gap: 1.5,
															px: 2,
															py: 1.5,
															flexShrink: 0,
															border: `2px solid`,
															borderColor: `rgba(143, 211, 255, 0.35)`,
															bg: `rgba(80, 160, 255, 0.08)`,
															color: `#bfe6ff`,
															title: i(`dailyHub.freezeTooltip`),
															children: [
																(0, K.jsx)(nw, {
																	src: `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%20shape-rendering='crispEdges'%3e%3c!--%20top%20point%20--%3e%3crect%20x='7'%20y='1'%20width='2'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='6'%20y='2'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='9'%20y='2'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='7'%20y='2'%20width='2'%20height='1'%20fill='%23bfeeff'/%3e%3crect%20x='5'%20y='3'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='10'%20y='3'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='6'%20y='3'%20width='4'%20height='1'%20fill='%23bfeeff'/%3e%3c!--%20upper%20body%20--%3e%3crect%20x='4'%20y='4'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='11'%20y='4'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='5'%20y='4'%20width='6'%20height='2'%20fill='%237fe0ff'/%3e%3crect%20x='5'%20y='4'%20width='1'%20height='2'%20fill='%23bfeeff'/%3e%3crect%20x='9'%20y='4'%20width='2'%20height='2'%20fill='%234fc3ee'/%3e%3c!--%20widest%20--%3e%3crect%20x='3'%20y='6'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='12'%20y='6'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='4'%20y='6'%20width='8'%20height='2'%20fill='%237fe0ff'/%3e%3crect%20x='4'%20y='6'%20width='1'%20height='2'%20fill='%23bfeeff'/%3e%3crect%20x='10'%20y='6'%20width='2'%20height='2'%20fill='%234fc3ee'/%3e%3c!--%20narrowing%20--%3e%3crect%20x='4'%20y='8'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='11'%20y='8'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='5'%20y='8'%20width='6'%20height='1'%20fill='%237fe0ff'/%3e%3crect%20x='9'%20y='8'%20width='2'%20height='1'%20fill='%234fc3ee'/%3e%3crect%20x='5'%20y='9'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='10'%20y='9'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='6'%20y='9'%20width='4'%20height='1'%20fill='%237fe0ff'/%3e%3crect%20x='9'%20y='9'%20width='1'%20height='1'%20fill='%234fc3ee'/%3e%3crect%20x='6'%20y='10'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='9'%20y='10'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='7'%20y='10'%20width='2'%20height='1'%20fill='%237fe0ff'/%3e%3crect%20x='8'%20y='10'%20width='1'%20height='1'%20fill='%234fc3ee'/%3e%3c!--%20bottom%20point%20--%3e%3crect%20x='7'%20y='11'%20width='2'%20height='1'%20fill='%230a3a5a'/%3e%3c!--%20sparkle%20--%3e%3crect%20x='12'%20y='2'%20width='1'%20height='1'%20fill='%23ffffff'/%3e%3crect%20x='11'%20y='3'%20width='3'%20height='1'%20fill='%23ffffff'/%3e%3crect%20x='12'%20y='4'%20width='1'%20height='1'%20fill='%23ffffff'/%3e%3c/svg%3e`,
																	alt: ``,
																	boxSize: `14px`,
																}),
																(0, K.jsxs)(w, {
																	fontSize: D.caption,
																	lineHeight: 1,
																	children: [`×`, y],
																}),
															],
														}),
													(0, K.jsx)(Wr, {
														w: `auto`,
														px: 2.5,
														py: 1,
														minH: j8,
														fontSize: A8,
														variant: `ghost`,
														flexShrink: 0,
														onClick: () => {
															t(), n();
														},
														children: i(`dailyHub.calendar`),
													}),
												],
											}),
											(0, K.jsx)(nS, {
												templateColumns: `repeat(7, minmax(0, 1fr))`,
												gap: { base: 1.5, md: 2 },
												alignItems: `end`,
												children: ae.map((e) =>
													(0, K.jsx)(
														e6e,
														{
															reward: e.reward,
															skin: e.index === x + 6 ? ie : void 0,
															state: e.state,
														},
														e.index,
													),
												),
											}),
											(0, K.jsxs)(q, {
												gap: 3,
												mt: 4,
												pt: 3.5,
												borderTop: `2px solid ${C8}`,
												minH: j8,
												children: [
													(0, K.jsx)(M8, {
														size: `46px`,
														accent: o ? T8 : void 0,
														opacity: o ? 1 : 0.6,
														children: (0, K.jsx)(J3e, {
															reward: oe,
															skin: oe.type === `skin` ? ie : void 0,
															size: `32px`,
														}),
													}),
													(0, K.jsxs)(O, {
														align: `stretch`,
														gap: 1,
														flex: 1,
														minW: 0,
														children: [
															(0, K.jsx)(w, {
																fontSize: `10px`,
																lineHeight: 1,
																color: D8,
																...k8,
																children: i(`dailyHub.dayReward`, { n: v + 1 }),
															}),
															(0, K.jsx)(w, {
																fontSize: D.body,
																lineHeight: 1.15,
																lineClamp: 1,
																color: o ? T8 : `whiteAlpha.800`,
																children: se,
															}),
														],
													}),
													o
														? (0, K.jsx)(Q3e, {
																busy: _,
																rankPerk: re,
																onClaim: () => d(),
																onClaimWithAd: () => f(),
															})
														: (0, K.jsx)(w, {
																fontSize: D.caption,
																color: D8,
																flexShrink: 0,
																children: i(`dailyHub.nextIn`, {
																	time: b8(u.msUntilNextLogin),
																}),
															}),
												],
											}),
											(0, K.jsx)(N8, { outcome: ne(u3e) }),
										],
									}),
									ee.length > 0 &&
										(0, K.jsxs)(C, {
											children: [
												(0, K.jsx)(n6e, {
													label: i(`dailyHub.dailyQuests`),
													done: ee.filter((e) => e.completed).length,
													total: ee.length,
													reset: i(`dailyHub.resetsIn`, { time: _e(`daily`) }),
												}),
												ye(ee),
											],
										}),
									te.length > 0 &&
										(0, K.jsxs)(C, {
											children: [
												(0, K.jsx)(n6e, {
													label: i(`dailyHub.weeklyQuests`),
													done: te.filter((e) => e.completed).length,
													total: te.length,
													reset: i(`dailyHub.resetsIn`, { time: _e(`weekly`) }),
												}),
												ye(te),
											],
										}),
								],
							}),
						}),
						(0, K.jsxs)(d4, {
							display: `block`,
							pt: 3.5,
							pb: 4,
							borderTop: `2px solid ${C8}`,
							bg: `#090b16`,
							children: [
								(0, K.jsxs)(on, {
									gap: 2.5,
									align: `stretch`,
									wrap: { base: `wrap`, md: `nowrap` },
									children: [
										b > 0 &&
											r &&
											(0, K.jsx)(t6e, {
												art: (0, K.jsx)(Z6, {
													src: R3e,
													alt: ``,
													boxSize: `26px`,
												}),
												label: i(`dailyHub.lootboxes`),
												value: i(`dailyHub.lootboxesCount`, {
													n: b.toLocaleString(),
												}),
												onClick: () => {
													t(), r();
												},
											}),
										u.winterVisible &&
											(0, K.jsx)(t6e, {
												art: (0, K.jsx)(Z6, {
													src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAv0lEQVR42q2TPQqEMBBGX8QmZXrPkCMIgmCz1d4i5Z4mZxEEwSN4BntLy2yVJbrjz+JOlZDvezPMTNTDvbgTGTcj33so6iak96lr1SVANLqqxBoNwDgveAgSKN+at0ZrNNZoXFUC4CGkkK8eRPPRWWxiUTfBPxvGeRGFsRpXlav+ZJJICmu0CL80xr2qRIAk3su+Akxdq3w/fCDRkJ4BfD9wOIWrpYt7MHWtigsT555mPl2kVBBBP6/ymeHvv/ENbpZclNZW9YUAAAAASUVORK5CYII=`,
													alt: ``,
													boxSize: `24px`,
												}),
												label: i(`dailyHub.advent`),
												value: be,
												accent: u.adventDoor == null ? void 0 : K3e,
												onClick: () => {
													t(), n8.open();
												},
											}),
										(0, K.jsx)(Wr, {
											"data-testid": `daily-hub-claim-all`,
											order: { base: -1, md: 0 },
											w: { base: `full`, md: `auto` },
											flex: { base: `1 1 100%`, md: `0 0 46%` },
											minW: 0,
											ml: { base: 0, md: `auto` },
											minH: `52px`,
											px: 5,
											py: 1.5,
											fontSize: D.body,
											disabled: _ || u.readyCount === 0 || l,
											loading: u.running,
											tooltip: l ? x8 : void 0,
											pressSound: Gr,
											onClick: u.claimAll,
											...(ve
												? {
														bg: T8,
														color: U3e,
														borderColor: `#fff3b0`,
														boxShadow: `inset 0 -4px 0 rgba(120, 70, 0, 0.45)`,
														_hover: _
															? {}
															: { bg: `#ffe066`, background: `#ffe066` },
													}
												: { boxShadow: O8 }),
											children: (0, K.jsxs)(O, {
												gap: 1,
												lineHeight: 1,
												children: [
													(0, K.jsx)(w, {
														children: u.running
															? i(`dailyHub.claiming`)
															: u.readyCount > 0
																? i(`dailyHub.claimAll`, { n: u.readyCount })
																: i(`dailyHub.allCaughtUp`),
													}),
													ve &&
														!u.running &&
														fe.length > 0 &&
														(0, K.jsxs)(w, {
															fontSize: `10px`,
															opacity: 0.8,
															lineClamp: 1,
															children: [`+ `, fe.join(` · `)],
														}),
												],
											}),
										}),
									],
								}),
								he &&
									(0, K.jsx)(w, {
										mt: 2,
										fontSize: D.caption,
										textAlign: `center`,
										color: pe === me ? E8 : G3e,
										children: ge ? `${he} ${ge}` : he,
									}),
								u.adventDoor != null &&
									(0, K.jsx)(N8, { outcome: ne(`advent`) }),
							],
						}),
					],
				}),
			],
		});
	},
	P8 = (function (e) {
		return (
			(e.FLAT = `FLAT`),
			(e.NORMAL = `NORMAL`),
			(e.VOID = `VOID`),
			(e.DEBUG = `DEBUG`),
			(e.SKYBLOCK = `SKYBLOCK`),
			(e.ONEBLOCK = `ONEBLOCK`),
			(e.SKYLANDS = `SKYLANDS`),
			(e.HELL = `HELL`),
			(e.PLOTS = `PLOTS`),
			(e.AETHER = `AETHER`),
			e
		);
	})({}),
	F8 = `surface.nested`,
	I8 = `surface.nestedHover`,
	L8 = `surface.selected`,
	i6e = `surface.selectedHover`,
	a6e = 1600,
	R8 = (e, t) => (t ? `${e}:${t}` : e),
	o6e = 0.5,
	s6e = 0.35;
function c6e(e, t, n, r, i = 0, a = 0) {
	let o = n > 0 ? (e ?? 0) / n : 0,
		s = r > 0 ? t / r : 0,
		c = a > 0 ? Math.log10((i ?? 0) + 1) / Math.log10(a + 1) : 0;
	return o + o6e * s + s6e * c;
}
function l6e(e) {
	let t = (e) => e.risingRank ?? 1 / 0;
	return [...e].sort((e, n) => t(e) - t(n));
}
function z8(e) {
	let t = (e) => e.popularityRank ?? 1 / 0;
	return [...e].sort((e, n) => t(e) - t(n));
}
var B8 = `/assets/creative-k64iwAXF.webp`,
	V8 = `/assets/oneblock-Cpv4Oxgk.webp`,
	H8 = `/assets/skyblock2-B8oLcNK6.webp`,
	U8 = `/assets/survival-Ddo9a1x-.webp`,
	u6e = ({
		selected: e,
		onClick: t,
		children: n,
		fill: r,
		fillWidth: i,
		fontSize: a,
	}) =>
		(0, K.jsx)(C, {
			flex: r ? `1 0 auto` : void 0,
			width: i ? `100%` : void 0,
			textAlign: `center`,
			whiteSpace: `nowrap`,
			boxSizing: `border-box`,
			userSelect: `none`,
			color: `#fff`,
			fontWeight: e ? `bold` : `normal`,
			border: e ? `2px solid #fff` : `2px solid #222`,
			background: e ? `rgba(255, 255, 255, 0.22)` : `rgba(0, 0, 0, 0.6)`,
			fontSize: a ?? Lr(`0.8rem`, `1rem`, `1.2rem`),
			padding: `0.3em 0.9em`,
			minHeight: `2em`,
			_hover: {
				background: e ? `rgba(255, 255, 255, 0.28)` : `rgba(0, 0, 0, 0.45)`,
				cursor: `pointer`,
			},
			onClick: () => {
				Kr(), t();
			},
			children: n,
		}),
	W8 = ({ options: e, selectedOptions: t, onSelect: n, fontSize: r }) =>
		(0, K.jsx)(q, {
			gap: 2,
			mt: 2,
			mb: 2,
			flexWrap: `wrap`,
			children: e.map((e) =>
				(0, K.jsx)(
					u6e,
					{
						selected: t.includes(e),
						onClick: () => n(e),
						fontSize: r,
						children: e,
					},
					e,
				),
			),
		}),
	G8 = ({
		username: e,
		rank: t,
		boosting: n,
		color: r,
		fontSize: i = D.body,
	}) => {
		let a = x(t),
			o = Pe(t);
		return (0, K.jsxs)(w, {
			fontSize: i,
			as: `span`,
			children: [
				t &&
					(t === `youtube`
						? (0, K.jsxs)(w, {
								as: `span`,
								color: a,
								textShadow: `0px 0px 8px ${a}`,
								children: [
									`[`,
									(0, K.jsx)(w, {
										as: `span`,
										color: `white`,
										textShadow: `0px 0px 8px white`,
										children: t.toUpperCase(),
									}),
									`]`,
								],
							})
						: (0, K.jsxs)(w, {
								as: `span`,
								color: o ? `transparent` : a,
								textShadow: o ? `none` : `0px 0px 8px ${a}`,
								css: o ? en(a) : void 0,
								children: [`[`, t.toUpperCase(), `]`],
							})),
				` `,
				r
					? (0, K.jsx)(w, { as: `span`, color: r, children: e })
					: n
						? (0, K.jsx)(w, {
								as: `span`,
								color: `transparent`,
								css: dt(),
								children: e,
							})
						: e,
			],
		});
	};
async function d6e(e) {
	try {
		if (navigator.clipboard?.writeText)
			return await navigator.clipboard.writeText(e), !0;
	} catch {}
	return f6e(e);
}
function f6e(e) {
	try {
		let t = document.createElement(`textarea`);
		(t.value = e),
			t.setAttribute(`readonly`, ``),
			(t.style.position = `fixed`),
			(t.style.top = `-9999px`),
			(t.style.opacity = `0`),
			document.body.appendChild(t),
			t.select();
		let n = document.execCommand(`copy`);
		return document.body.removeChild(t), n;
	} catch {
		return !1;
	}
}
var p6e = `Invite link copied to clipboard!`,
	m6e = `Couldn't copy — please copy the link manually.`;
async function K8(e, t = {}) {
	let n = await d6e(e);
	return (
		$t({
			title: n ? (t.success ?? p6e) : (t.error ?? m6e),
			status: n ? `success` : `error`,
			position: t.position,
		}),
		n
	);
}
var q8 = {
		survival: {
			minigameId: `survival`,
			lobby: !0,
			servers: {
				peaceful: {
					name: `Peaceful`,
					description: `No mobs, no hunger and no PvP`,
					config: { difficulty: `peaceful` },
					maps: [
						`survival10`,
						`titan`,
						`zephyr`,
						`valor`,
						`serenity`,
						`cosmostrum`,
						`orion`,
						`astraea`,
						`aetheria`,
						`elysium`,
					],
					color: `#4CAF50`,
				},
				easy: {
					name: `Easy`,
					description: `Inventory is kept on death`,
					config: { difficulty: `easy` },
					maps: [
						`survival9`,
						`odyssey`,
						`infinity`,
						`nexus`,
						`eden`,
						`astraeus`,
						`equinox`,
						`celestial`,
						`artemis`,
						`zenithia`,
					],
					color: `#FBC02D`,
				},
				normal: {
					name: `Normal`,
					description: `Classic survival experience`,
					config: { difficulty: `normal` },
					maps: [
						`survival7`,
						`starhaven`,
						`eclipse`,
						`solstice`,
						`mirage`,
						`aurora2`,
						`galactica`,
						`stardust`,
						`terra`,
						`lumina`,
					],
					color: `#FB8C00`,
				},
				hard: {
					name: `Hardmode`,
					description: `Relentless mobs and tougher survival`,
					config: { difficulty: `hard` },
					maps: [
						`bloodmoon`,
						`inferno`,
						`abyss`,
						`ragnarok`,
						`obsidian`,
						`dreadfall`,
						`voidreach`,
						`nightfall`,
						`scorchwood`,
						`grimhold`,
					],
					color: `#E53935`,
				},
			},
		},
		creative: {
			minigameId: `creative`,
			lobby: !0,
			servers: {
				normal: {
					name: `Normal`,
					description: `Classic creative experience`,
					config: { worldType: P8.NORMAL },
					maps: [
						`creative7`,
						`cosmos`,
						`zenith`,
						`titanica`,
						`frontier`,
						`terraforma`,
						`astralis`,
						`solara`,
						`nebulous`,
						`stellaria`,
					],
					color: `#4CAF50`,
				},
				flat: {
					name: `Superflat`,
					description: `Flat world with no structures`,
					config: { worldType: P8.FLAT },
					maps: [
						`superflat7`,
						`nebula`,
						`genesis`,
						`spectra`,
						`solaris`,
						`eldorado`,
						`astranova`,
						`solaria`,
						`sideralux`,
						`arcanium`,
					],
					color: `#FBC02D`,
				},
				plots: {
					name: `Plots`,
					description: `Claim a plot and build in your own private creative sandbox`,
					config: { worldType: P8.PLOTS },
					maps: [`plotworld`, `plotmeadow`, `plotharbor`, `plothaven`],
					color: `#FB8C00`,
					requiresAccount: !0,
				},
			},
		},
		parkour: {
			minigameId: `parkour`,
			lobby: !1,
			servers: {
				school: {
					name: `Parkour School`,
					description: `Learn the fundamentals of parkour here`,
					config: { map: `school` },
					color: `#4CAF50`,
				},
				biomes: {
					name: `Biomes`,
					description: `Try out our first community made parkour map!`,
					config: { map: `biomes` },
					color: `#79B04C`,
				},
				frog: {
					name: `Frog`,
					description: `A parkour map taken from the journey of a frog`,
					config: { map: `frog` },
					color: `#A7B949`,
				},
				end: {
					name: `The End`,
					description: `A parkour map set in the end dimension`,
					config: { map: `end` },
					color: `#FFC107`,
				},
				jump: {
					name: `Freefall`,
					description: `Classic parkour experience with increasing difficulty`,
					config: { map: `jump` },
					color: `#F6A63B`,
				},
				spiral: {
					name: `Spiral`,
					description: `Put your parkour skills to the test by climbing the spiral tower!`,
					config: { map: `spiral` },
					color: `#EF6C4A`,
				},
				hundred: {
					name: `100 Stage`,
					description: `The ultimate parkour challenge with 100 stages`,
					config: { map: `hundred` },
					color: `#E53935`,
				},
			},
		},
	},
	J8 = {
		survival7: `🪐 Nova Prime`,
		starhaven: `🌟 Starhaven`,
		eclipse: `🌒 Eclipse`,
		solstice: `🌞 Solstice`,
		mirage: `🏜 Mirage`,
		survival9: `🌌 Horizon`,
		odyssey: `🚀 Odyssey`,
		infinity: `♾ Infinity`,
		nexus: `🔗 Nexus`,
		eden: `🌿 Eden`,
		survival10: `🌅 Aurora`,
		titan: `🌌 Titan`,
		zephyr: `💨 Zephyr`,
		valor: `⚔️ Valor`,
		serenity: `☮️ Serenity`,
		cosmos: `🌌 Cosmos`,
		zenith: `🔝 Zenith`,
		titanica: `🪐 Titanica`,
		creative7: `✨ Astral`,
		frontier: `🚀 Frontier`,
		superflat7: `🌈 Radiance`,
		plotworld: `🏘 Plotopia`,
		plotmeadow: `🌳 Meadowfield`,
		plotharbor: `⚓ Harborview`,
		plothaven: `🏡 Plot Haven`,
		nebula: `🌌 Nebula`,
		genesis: `🌱 Genesis`,
		spectra: `🌈 Spectra`,
		solaris: `☀️ Solaris`,
		aurora2: `🌄 Aurora II`,
		galactica: `🌌 Galactica`,
		stardust: `✨ Stardust`,
		terra: `🌍 Terra`,
		lumina: `💡 Lumina`,
		astraeus: `🌌 Astraeus`,
		equinox: `🌗 Equinox`,
		celestial: `🌟 Celestial`,
		artemis: `🌙 Artemis`,
		zenithia: `🌅 Zenithia`,
		cosmostrum: `🌌 Cosmostrum`,
		orion: `🌌 Orion`,
		astraea: `🌠 Astraea`,
		aetheria: `☁️ Aetheria`,
		elysium: `🌺 Elysium`,
		terraforma: `🌎 Terraforma`,
		astralis: `🌌 Astralis`,
		solara: `☀️ Solara`,
		nebulous: `🌌 Nebulous`,
		stellaria: `✨ Stellaria`,
		eldorado: `🌟 Eldorado`,
		astranova: `🌠 Astranova`,
		solaria: `🌞 Solaria`,
		sideralux: `💡 Sideralux`,
		arcanium: `🔮 Arcanium`,
		jupiterion: `💰 Jupiterion`,
		xenosprime: `👽 Xenos Prime`,
		vuruta: `⚡️ Vuruta`,
		eridania: `🌾 Eridania`,
		galaxos: `💪 Galaxos`,
		coralwavix: `🎨 Coralwavix`,
		taxore: `🔍 Taxore`,
		stellarvibe: `🎶 Stellarvibe`,
		seafaringa: `⛵️ Seafaringa`,
		funnypolis: `🤪 Funnypolis`,
		silvermist: `🌬 Silvermist`,
		pyriphoria: `🔥 Pyriphoria`,
		ecliptica: `🌑 Ecliptica`,
		kookoosphere: `🌀 Kookoosphere`,
		chillyx: `❄️ Chillyx`,
		luminique: `💡 Luminique`,
		snowglade: `☃️ Snowglade`,
		uchuna: `🌀 Uchuna`,
		drehiri: `🌊 Drehiri`,
		deephydrama: `🌊 Deephydrama`,
		bloodmoon: `🩸 Bloodmoon`,
		inferno: `🔥 Inferno`,
		abyss: `🕳️ Abyss`,
		ragnarok: `⚡ Ragnarok`,
		obsidian: `⬛ Obsidian`,
		dreadfall: `💀 Dreadfall`,
		voidreach: `🌑 Voidreach`,
		nightfall: `🌃 Nightfall`,
		scorchwood: `🌋 Scorchwood`,
		grimhold: `🏰 Grimhold`,
	},
	h6e = `recentlyPlayedV2`,
	g6e = `recentlyPlayedModesV1`,
	_6e = 12;
function v6e(e) {
	return e.kind === `mode`
		? `mode:${e.id}`
		: e.kind === `map`
			? `map:${e.minigameId}:${e.map}`
			: e.worldId == null
				? e.ownerUsername && e.worldName
					? `planet:${e.ownerUsername}/${e.worldName}`
					: `planet:id:${e.id}`
				: `planet:world:${e.worldId}`;
}
function y6e(e) {
	if (!e || typeof e != `object`) return !1;
	let t = e;
	return t.kind === `mode`
		? typeof t.id == `string`
		: t.kind === `map`
			? typeof t.minigameId == `string` &&
				typeof t.catalogKey == `string` &&
				typeof t.map == `string`
			: t.kind === `planet`
				? typeof t.id == `string`
				: !1;
}
function Y8() {
	try {
		let e = localStorage.getItem(h6e);
		if (e) {
			let t = JSON.parse(e);
			return Array.isArray(t) ? t.filter(y6e) : [];
		}
		let t = localStorage.getItem(g6e);
		if (t) {
			let e = JSON.parse(t);
			if (Array.isArray(e))
				return e
					.filter((e) => typeof e == `string`)
					.map((e) => ({ kind: `mode`, id: e }));
		}
		return [];
	} catch {
		return [];
	}
}
function b6e(e) {
	try {
		let t = v6e(e),
			n = [e, ...Y8().filter((e) => v6e(e) !== t)].slice(0, _6e);
		localStorage.setItem(h6e, JSON.stringify(n));
	} catch {}
}
var X8 = null;
function Z8(e) {
	X8 = { kind: `mode`, id: e };
}
function x6e(e) {
	X8 = {
		kind: `map`,
		minigameId: e.minigameId,
		catalogKey: e.catalogKey,
		map: e.map,
		config: e.config,
		variantName: e.variantName,
	};
}
function S6e(e) {
	X8 = {
		kind: `planet`,
		id: e.id,
		worldName: e.worldName,
		ownerUsername: e.ownerUsername,
		ownerRank: e.ownerRank,
		splashArtUrl: e.splashArtUrl,
		worldType: e.worldType,
		gameMode: e.gameMode,
	};
}
function C6e(e) {
	X8 = {
		kind: `planet`,
		id: e.liveServer ?? `world:${e.id}`,
		worldId: e.id,
		worldName: e.name,
		ownerUsername: e.ownerUsername ?? null,
		ownerRank: null,
		splashArtUrl: e.splashArtUrl ?? null,
		worldType: e.type,
		gameMode: e.gameMode,
	};
}
function w6e(e) {
	X8 = { kind: `quickplay`, ...e };
}
function T6e(e, t) {
	if (!t) return null;
	let n = q8[e.minigameId]?.servers?.[e.variantKey]?.maps;
	if (!n?.length) return null;
	let r = null;
	for (let e of n) {
		let n = J8[e];
		!n || !t.includes(n) || ((!r || n.length > J8[r].length) && (r = e));
	}
	return r;
}
function E6e() {
	let e = X8;
	return (X8 = null), e;
}
function D6e(e, t) {
	if (e) {
		if (e.kind === `quickplay`) {
			let n = T6e(e, t ?? null);
			if (!n) return;
			b6e({
				kind: `map`,
				minigameId: e.minigameId,
				catalogKey: e.catalogKey,
				map: n,
				config: { ...e.config, map: n },
				variantName: e.variantName,
			});
			return;
		}
		b6e(e);
	}
}
function Q8() {
	X8 = null;
}
var $8 = 8,
	e5 = `Trending`,
	t5 = [`0.78rem`, `0.85rem`],
	O6e = [e5, `Most Players`, `Most Played`, `Newest`, `A → Z`],
	k6e = {
		"Most Players": (e, t) => t.playerCount - e.playerCount,
		"Most Played": (e, t) => (t.plays ?? 0) - (e.plays ?? 0),
		Newest: (e, t) => (t.timeAllocated ?? 0) - (e.timeAllocated ?? 0),
		"A → Z": (e, t) => (e.worldName ?? ``).localeCompare(t.worldName ?? ``),
	};
function A6e(e, t) {
	return e === `Trending` ? z8(t) : [...t].sort(k6e[e]);
}
function j6e(e, t) {
	let n = Math.floor(Math.max(0, t - e) / 6e4);
	if (n < 1) return `Just opened`;
	if (n < 60) return `Up ${n}m`;
	let r = Math.floor(n / 60),
		i = n % 60;
	if (r < 24) return i > 0 ? `Up ${r}h ${i}m` : `Up ${r}h`;
	let a = Math.floor(r / 24),
		o = r % 24;
	return o > 0 ? `Up ${a}d ${o}h` : `Up ${a}d`;
}
function n5(e) {
	if (e < 1e3) return `${e}`;
	if (e < 1e6) {
		let t = e / 1e3;
		return `${t < 10 ? t.toFixed(1).replace(/\.0$/, ``) : Math.round(t)}k`;
	}
	return `${(e / 1e6).toFixed(1).replace(/\.0$/, ``)}M`;
}
var r5 = {
		survival: {
			label: `Survival`,
			icon: `⚔️`,
			color: `#f87171`,
			glow: `rgba(248, 113, 113, 0.35)`,
		},
		adventure: {
			label: `Adventure`,
			icon: `🗺️`,
			color: `#fbbf24`,
			glow: `rgba(251, 191, 36, 0.32)`,
		},
		creative: {
			label: `Creative`,
			icon: `🧱`,
			color: `#60a5fa`,
			glow: `rgba(96, 165, 250, 0.32)`,
		},
		spectator: {
			label: `Spectator`,
			icon: `👁️`,
			color: `#cbd5e1`,
			glow: `rgba(203, 213, 225, 0.28)`,
		},
		unknown: {
			label: `Planet`,
			icon: `🪐`,
			color: `#2dd4bf`,
			glow: `rgba(45, 212, 191, 0.32)`,
		},
	},
	M6e = [U8, B8, H8, V8];
function i5(e) {
	if (e.worldType === P8.SKYBLOCK || e.worldType === P8.SKYLANDS) return H8;
	if (e.worldType === P8.ONEBLOCK) return V8;
	if (e.gameMode === Uh.CREATIVE) return B8;
	if (e.gameMode === Uh.SURVIVAL) return U8;
	let t = e.worldName ?? ``,
		n = 0;
	for (let e = 0; e < t.length; e++) n = (n * 31 + t.charCodeAt(e)) | 0;
	return M6e[Math.abs(n) % M6e.length];
}
function a5(e, t) {
	let n = t > 0 ? e / t : 0,
		r = t > 0 && e >= t,
		i = e > 0 && n >= 0.6 && !r;
	return {
		isFull: r,
		isBusy: i,
		color: r ? `#fca5a5` : i ? `#fbbf24` : `white`,
	};
}
function N6e(e) {
	zi(`invite_copied`),
		K8(`${window.location.origin}/?connect=${e}`, {
			success: `Planet link copied to clipboard!`,
		});
}
function o5(e, t, n) {
	Q.maybeAutoFullscreen(),
		S6e(t),
		n && EX(n),
		t.dormant && t.planetId != null
			? e.joinPlanet(t.planetId)
			: e.connect(
					t.id,
					!1,
					!1,
					t.planetId == null ? {} : { planet: { worldId: t.planetId } },
				);
}
function P6e(e) {
	if ((zi(`invite_copied`), e.inviteCode)) {
		K8(GX(e.inviteCode), { success: `Planet link copied to clipboard!` });
		return;
	}
	if (e.dormant && e.planetId != null) {
		K8(`${window.location.origin}/?planet=${e.planetId}`, {
			success: `Planet link copied to clipboard!`,
		});
		return;
	}
	N6e(e.id);
}
var F6e = `transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, background-color 0.2s ease`,
	I6e = {
		transform: `translateY(-6px) scale(1.05)`,
		filter: `brightness(1.12)`,
		zIndex: 1,
	},
	L6e = `#14b8a6`,
	R6e = `rgba(20, 184, 166, 0.45)`,
	z6e = `linear-gradient(to bottom, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.72) 45%, rgba(0, 0, 0, 0) 100%)`,
	B6e = `0 1px 3px rgba(0, 0, 0, 0.95), 0 0 4px rgba(0, 0, 0, 0.85)`,
	s5 = {
		rising: { emoji: `🌱`, label: `Rising Creator`, color: `#7ed957` },
		popular: { emoji: `⭐`, label: `Popular Creator`, color: `#5aa8ff` },
		star: { emoji: `🌟`, label: `Star Creator`, color: `#ffd24a` },
		legendary: { emoji: `💎`, label: `Legendary Creator`, color: `#c98cff` },
	},
	V6e = ({ tier: e }) => {
		let t = e ? s5[e] : null;
		return t
			? (0, K.jsx)(Pr, {
					label: t.label,
					children: (0, K.jsx)(C, {
						as: `span`,
						display: `inline-flex`,
						alignItems: `center`,
						border: `1px solid ${t.color}`,
						bg: `rgba(0, 0, 0, 0.45)`,
						px: `0.25em`,
						ml: `0.35em`,
						fontSize: `0.75em`,
						lineHeight: `1.4`,
						verticalAlign: `middle`,
						children: t.emoji,
					}),
				})
			: null;
	},
	H6e = ({ gameMode: e }) => {
		let t = r5[e ?? `unknown`] ?? r5.unknown;
		return (0, K.jsx)(C, {
			border: `2px solid ${t.color}`,
			color: t.color,
			bg: `rgba(0, 0, 0, 0.55)`,
			px: `0.4em`,
			fontSize: `2xs`,
			fontWeight: `bold`,
			lineHeight: `1.4`,
			textTransform: `uppercase`,
			whiteSpace: `nowrap`,
			children: t.label,
		});
	},
	U6e = k.memo((e) => {
		let t = (0, k.useContext)(Jj),
			{ followedPlanetIds: n, toggleFollowPlanet: r } = (0, k.useContext)(yQ),
			{ server: i } = e,
			a = i.planetId != null && n.has(i.planetId),
			[o, s] = (0, k.useState)(!1),
			[c, l] = (0, k.useState)(!1),
			u = (0, k.useRef)(null),
			d = (0, k.useRef)(null),
			[f, p] = (0, k.useState)(!1),
			m = i.splashArtUrl && !o ? i.splashArtUrl : i5(i),
			h = r5[i.gameMode ?? `unknown`] ?? r5.unknown,
			g = i.timeAllocated == null ? null : j6e(i.timeAllocated, e.now),
			_ = i.ownerUsername ? Gt(i.ownerUsername) : `Guest`,
			v = i.plays ?? 0,
			{ isFull: y, isBusy: b, color: ee } = a5(i.playerCount, i.maxPlayers);
		return (
			(0, k.useEffect)(() => {
				u.current?.complete && l(!0);
			}, [m]),
			(0, k.useEffect)(() => {
				let e = d.current;
				p(!!e && e.scrollHeight > e.clientHeight + 1);
			}, [i.worldName]),
			(0, K.jsxs)(C, {
				role: `button`,
				w: `full`,
				h: `full`,
				display: `flex`,
				flexDirection: `column`,
				position: `relative`,
				border: `thick`,
				borderRadius: 8,
				bg: F8,
				overflow: `hidden`,
				boxShadow: `0 3px 10px rgba(0, 0, 0, 0.45)`,
				transition: F6e,
				_hover: {
					...I6e,
					borderColor: L6e,
					boxShadow: `0 12px 26px ${R6e}`,
					bg: I8,
					cursor: `pointer`,
				},
				onClick: () => o5(t, i, `browse`),
				children: [
					(0, K.jsx)(HC, {
						ratio: 16 / 9,
						w: `full`,
						flexShrink: 0,
						children: (0, K.jsxs)(C, {
							bg: `rgba(0, 0, 0, 0.28)`,
							overflow: `hidden`,
							children: [
								(0, K.jsx)(nw, {
									ref: u,
									src: m,
									alt: ``,
									w: `full`,
									h: `full`,
									objectFit: `cover`,
									loading: `lazy`,
									onLoad: () => l(!0),
									onError: () => s(!0),
								}),
								!c &&
									(0, K.jsx)(Kt, {
										position: `absolute`,
										top: `50%`,
										left: `50%`,
										transform: `translate(-50%, -50%)`,
										color: h.color,
										borderWidth: `3px`,
										size: `lg`,
									}),
								(0, K.jsxs)(q, {
									position: `absolute`,
									bottom: `0.4em`,
									left: `0.4em`,
									gap: `0.3em`,
									align: `center`,
									children: [
										(0, K.jsx)(H6e, { gameMode: i.gameMode }),
										i.hasMods
											? (0, K.jsx)(C, {
													border: `2px solid #c4b5fd`,
													color: `#c4b5fd`,
													bg: `rgba(0, 0, 0, 0.55)`,
													px: `0.4em`,
													fontSize: `2xs`,
													fontWeight: `bold`,
													lineHeight: `1.4`,
													title: `This planet has mods loaded (custom items and blocks)`,
													children: `MODS`,
												})
											: i.scriptingEnabled &&
												(0, K.jsx)(C, {
													border: `2px solid #6ee7b7`,
													color: `#6ee7b7`,
													bg: `rgba(0, 0, 0, 0.55)`,
													px: `0.4em`,
													fontSize: `2xs`,
													fontWeight: `bold`,
													lineHeight: `1.4`,
													title: `This planet has player scripts loaded`,
													children: `SCRIPTS`,
												}),
									],
								}),
								(0, K.jsxs)(q, {
									position: `absolute`,
									bottom: `0.4em`,
									right: `0.4em`,
									gap: `0.3em`,
									bg: `rgba(0, 0, 0, 0.6)`,
									color: ee,
									border: `1px solid ${y || b ? ee : `rgba(255, 255, 255, 0.25)`}`,
									px: `0.45em`,
									py: `0.05em`,
									fontSize: `xs`,
									fontWeight: `bold`,
									children: [
										(0, K.jsx)(g3, { size: 11 }),
										(0, K.jsx)(w, { children: y ? `FULL` : i.playerCount }),
									],
								}),
								(0, K.jsxs)(q, {
									position: `absolute`,
									top: `0.4em`,
									right: `0.4em`,
									gap: `0.35em`,
									children: [
										i.planetId != null &&
											(0, K.jsx)(Wr, {
												p: 0,
												w: `2.2em`,
												h: `2.2em`,
												minW: `2.2em`,
												minH: `2.2em`,
												maxW: `2.2em`,
												maxH: `2.2em`,
												fontSize: `0.8em`,
												flexShrink: 0,
												bg: a ? `#b8860b` : `gray.600`,
												color: a ? `#ffe066` : `white`,
												_hover: {
													bg: a ? `#a0750a` : `gray.500`,
													background: a ? `#a0750a` : `gray.500`,
												},
												tooltip: a
													? `Unfollow this planet`
													: `Follow this planet to find it again on the title screen`,
												"aria-label": a
													? `Unfollow this planet`
													: `Follow this planet`,
												onClick: (e) => {
													e.stopPropagation(), r(i.planetId);
												},
												children: (0, K.jsx)(t3, {}),
											}),
										(0, K.jsx)(Wr, {
											p: 0,
											w: `2.2em`,
											h: `2.2em`,
											minW: `2.2em`,
											minH: `2.2em`,
											maxW: `2.2em`,
											maxH: `2.2em`,
											fontSize: `0.8em`,
											flexShrink: 0,
											bg: `blue.500`,
											_hover: { bg: `blue.600`, background: `blue.600` },
											tooltip: `Copy a link to share this planet`,
											"aria-label": `Share this planet`,
											onClick: (e) => {
												e.stopPropagation(), P6e(i);
											},
											children: (0, K.jsx)(D4, {}),
										}),
									],
								}),
							],
						}),
					}),
					(0, K.jsxs)(C, {
						px: `0.6em`,
						py: `0.5em`,
						flex: 1,
						display: `flex`,
						flexDirection: `column`,
						children: [
							(0, K.jsx)(Pr, {
								label: f
									? (0, K.jsx)(Pt, {
											data: i.worldName ?? ``,
											fontWeight: `bold`,
										})
									: ``,
								placement: `top`,
								maxW: `260px`,
								children: (0, K.jsx)(w, {
									ref: d,
									fontWeight: `bold`,
									fontSize: `sm`,
									lineHeight: `1.2`,
									lineClamp: 2,
									minH: `2.4em`,
									wordBreak: `break-word`,
									mb: `0.35em`,
									children: (0, K.jsx)(Pt, {
										data: i.worldName ?? ``,
										fontWeight: `bold`,
									}),
								}),
							}),
							(0, K.jsxs)(q, {
								justifyContent: `space-between`,
								alignItems: `center`,
								gap: 2,
								mt: `auto`,
								children: [
									(0, K.jsxs)(w, {
										color: `gray.400`,
										fontSize: `2xs`,
										lineClamp: 1,
										minW: 0,
										flex: 1,
										cursor:
											e.onCreatorClick && i.ownerUsername ? `pointer` : void 0,
										_hover:
											e.onCreatorClick && i.ownerUsername
												? { color: `white`, textDecoration: `underline` }
												: void 0,
										onClick:
											e.onCreatorClick && i.ownerUsername
												? (t) => {
														t.stopPropagation(),
															e.onCreatorClick(Gt(i.ownerUsername));
													}
												: void 0,
										children: [
											(0, K.jsx)(G8, {
												username: _,
												rank: i.ownerRank ?? void 0,
												fontSize: `2xs`,
											}),
											(0, K.jsx)(V6e, { tier: i.creatorTier }),
										],
									}),
									(0, K.jsxs)(q, {
										gap: `0.6em`,
										color: `gray.400`,
										flexShrink: 0,
										children: [
											(i.followers ?? 0) >= 3 &&
												(0, K.jsx)(Pr, {
													label: `${i.followers.toLocaleString()} followers`,
													children: (0, K.jsxs)(q, {
														gap: `0.25em`,
														children: [
															(0, K.jsx)(t3, { size: 13, color: `#ffe066` }),
															(0, K.jsx)(w, {
																fontSize: `2xs`,
																children: n5(i.followers),
															}),
														],
													}),
												}),
											(0, K.jsx)(Pr, {
												label: `${v.toLocaleString()} ${v === 1 ? `play` : `plays`}`,
												children: (0, K.jsxs)(q, {
													gap: `0.25em`,
													children: [
														(0, K.jsx)(N4, { size: 15 }),
														(0, K.jsx)(w, { fontSize: `2xs`, children: n5(v) }),
													],
												}),
											}),
											e.showUptime &&
												g &&
												(0, K.jsxs)(q, {
													gap: `0.25em`,
													children: [
														(0, K.jsx)(p3, { size: 11 }),
														(0, K.jsx)(w, { fontSize: `2xs`, children: g }),
													],
												}),
										],
									}),
								],
							}),
						],
					}),
				],
			})
		);
	}),
	W6e = (e) => {
		let [t, n] = (0, k.useState)(!1),
			r = (0, k.useRef)(null),
			i = e.activeCount > 0;
		return (
			(0, k.useEffect)(() => {
				if (!t) return;
				let e = (e) => {
						r.current && !r.current.contains(e.target) && n(!1);
					},
					i = (e) => {
						e.key === `Escape` && n(!1);
					};
				return (
					document.addEventListener(`pointerdown`, e),
					document.addEventListener(`keydown`, i),
					() => {
						document.removeEventListener(`pointerdown`, e),
							document.removeEventListener(`keydown`, i);
					}
				);
			}, [t]),
			(0, K.jsxs)(C, {
				ref: r,
				position: `relative`,
				flexShrink: 0,
				children: [
					(0, K.jsx)(Hr, {
						"aria-label": `Sort and filter planets`,
						title: `Sort & filter`,
						icon: (0, K.jsx)(h3, { size: 26 }),
						ml: 0,
						color: i ? `#6ee7b7` : `white`,
						border: i ? `3px solid #6ee7b7` : `thick`,
						onClick: () => n((e) => !e),
					}),
					i &&
						(0, K.jsx)(C, {
							position: `absolute`,
							top: `-8px`,
							right: `-8px`,
							minW: `1.5em`,
							h: `1.5em`,
							px: `0.3em`,
							bg: `#6ee7b7`,
							color: `black`,
							border: `medium`,
							fontSize: `xs`,
							fontWeight: `bold`,
							display: `flex`,
							alignItems: `center`,
							justifyContent: `center`,
							pointerEvents: `none`,
							zIndex: 2,
							children: e.activeCount,
						}),
					t &&
						(0, K.jsxs)(C, {
							position: `absolute`,
							top: `100%`,
							right: 0,
							mt: 2,
							zIndex: 30,
							w: [`300px`, `360px`],
							maxW: `90vw`,
							maxH: `70vh`,
							overflowY: `auto`,
							bg: `rgba(18, 18, 18, 0.98)`,
							border: `thick`,
							boxShadow: `0 8px 24px rgba(0, 0, 0, 0.6)`,
							px: `1.1em`,
							py: `0.9em`,
							children: [
								(0, K.jsxs)(q, {
									justifyContent: `space-between`,
									mb: 1,
									children: [
										(0, K.jsx)(w, {
											fontSize: `sm`,
											fontWeight: `bold`,
											children: `Sort & Filter`,
										}),
										(0, K.jsx)(C, {
											as: `button`,
											"aria-label": `Close filter menu`,
											color: `gray.300`,
											_hover: { color: `white` },
											onClick: () => n(!1),
											type: `button`,
											children: (0, K.jsx)(_3, { size: 18 }),
										}),
									],
								}),
								(0, K.jsx)(w, {
									fontSize: `xs`,
									color: `gray.400`,
									mt: 2,
									children: `Sort by`,
								}),
								(0, K.jsx)(W8, {
									options: [...O6e],
									selectedOptions: [e.sortBy],
									onSelect: e.onSortBy,
									fontSize: t5,
								}),
								(0, K.jsx)(w, {
									fontSize: `xs`,
									color: `gray.400`,
									mt: 2,
									children: `Game type`,
								}),
								(0, K.jsx)(W8, {
									options: [`All`, `Survival`, `Adventure`, `Creative`],
									selectedOptions: e.gamemodes,
									onSelect: e.onGamemode,
									fontSize: t5,
								}),
								(0, K.jsx)(w, {
									fontSize: `xs`,
									color: `gray.400`,
									mt: 2,
									children: `Scripts`,
								}),
								(0, K.jsx)(W8, {
									options: [`All`, `On`, `Off`],
									selectedOptions: [e.scriptFilter],
									onSelect: e.onScriptFilter,
									fontSize: t5,
								}),
								(0, K.jsx)(w, {
									fontSize: `xs`,
									color: `gray.400`,
									mt: 2,
									children: `Always on`,
								}),
								(0, K.jsx)(W8, {
									options: [`All`, `On`, `Off`],
									selectedOptions: [e.alwaysOnFilter],
									onSelect: e.onAlwaysOnFilter,
									fontSize: t5,
								}),
								(0, K.jsx)(vw, { mt: 3, mb: 3 }),
								(0, K.jsxs)(q, {
									gap: 3,
									children: [
										(0, K.jsx)(Wr, {
											onClick: e.onReset,
											flex: 1,
											minH: `2.2em`,
											p: 2,
											fontSize: `sm`,
											children: `Reset`,
										}),
										(0, K.jsx)(Wr, {
											onClick: e.onRefresh,
											flex: 1,
											minH: `2.2em`,
											p: 2,
											fontSize: `sm`,
											children: (0, K.jsxs)(q, {
												gap: 2,
												justify: `center`,
												children: [
													(0, K.jsx)(m3, { size: 14 }),
													(0, K.jsx)(w, { children: `Refresh` }),
												],
											}),
										}),
									],
								}),
							],
						}),
				],
			})
		);
	},
	G6e = ({ isActive: e }) => {
		let {
				servers: t,
				profile: n,
				refreshServers: r,
				followedPlanetIds: i,
			} = (0, k.useContext)(yQ),
			[a, o] = (0, k.useState)(``),
			[s, c] = (0, k.useState)([`All`]),
			[l, u] = (0, k.useState)(`All`),
			[d, f] = (0, k.useState)(`All`),
			[p, m] = (0, k.useState)(e5),
			[h, g] = (0, k.useState)(!1),
			_ = g6(a, 500),
			[v, y] = (0, k.useState)($8),
			[b, ee] = (0, k.useState)(() => Date.now()),
			[te, ne] = (0, k.useState)(!1),
			re = O6e.includes(p) ? p : e5,
			x = t
				? A6e(
						re,
						t.filter((e) => e.category === `planets`),
					)
				: [],
			ie = x.length === 0;
		(!n || !n.rank) && (x = x.filter((e) => e.playerCount < e.maxPlayers));
		let ae = (e) => {
				c((t) =>
					e === `All`
						? t.includes(`All`)
							? []
							: [`All`]
						: t.includes(e)
							? t.filter((t) => t !== e)
							: [...t.filter((e) => e !== `All`), e],
				);
			},
			oe = () => {
				c([`All`]), u(`All`), f(`All`), m(e5);
			},
			se =
				+!s.includes(`All`) +
				(l === `All` ? 0 : 1) +
				(d === `All` ? 0 : 1) +
				(p === e5 ? 0 : 1),
			ce = x.filter((e) => {
				let t =
						e.worldName?.toLowerCase().includes(_.toLowerCase()) ||
						e.ownerUsername?.toLowerCase().includes(_.toLowerCase()),
					n = e.gameMode ?? `unknown`;
				n = n.slice(0, 1).toUpperCase() + n.slice(1);
				let r = s.includes(`All`) || s.includes(n),
					a =
						l === `All` ||
						(l === `On` && e.scriptingEnabled) ||
						(l === `Off` && !e.scriptingEnabled),
					o =
						d === `All` ||
						(d === `On` && e.alwaysStayOn) ||
						(d === `Off` && !e.alwaysStayOn),
					c = !h || (e.planetId != null && i.has(e.planetId));
				return t && r && a && o && c;
			}),
			le = (0, k.useCallback)((0, N.throttle)(r, 3e3), []);
		(0, k.useEffect)(() => {
			e && r();
		}, [e]),
			(0, k.useEffect)(() => {
				y($8);
			}, [_, s, l, d, p, h]),
			(0, k.useEffect)(() => {
				if (!e) return;
				ee(Date.now());
				let t = setInterval(() => ee(Date.now()), 3e4);
				return () => clearInterval(t);
			}, [e]),
			(0, k.useEffect)(() => {
				if (!e) return;
				let t = (e) => ne(e.shiftKey),
					n = () => ne(!1);
				return (
					window.addEventListener(`keydown`, t),
					window.addEventListener(`keyup`, t),
					window.addEventListener(`blur`, n),
					() => {
						window.removeEventListener(`keydown`, t),
							window.removeEventListener(`keyup`, t),
							window.removeEventListener(`blur`, n),
							ne(!1);
					}
				);
			}, [e]);
		let ue = nt(n?.rank) && te,
			de = ce.slice(0, v),
			fe = (0, k.useRef)(null),
			pe = (0, k.useCallback)(() => {
				let e = fe.current;
				e &&
					e.scrollHeight - e.scrollTop - e.clientHeight < 200 &&
					y((e) => (e < ce.length ? e + $8 : e));
			}, [ce.length]);
		return (
			(0, k.useEffect)(() => {
				pe();
				let e = fe.current;
				if (!e || typeof ResizeObserver > `u`) return;
				let t = new ResizeObserver(pe);
				return t.observe(e), () => t.disconnect();
			}, [pe, v, e]),
			(0, K.jsxs)(C, {
				h: `full`,
				display: `flex`,
				flexDirection: `column`,
				children: [
					(0, K.jsxs)(q, {
						flexShrink: 0,
						children: [
							(0, K.jsx)(j3, {
								placeholder: `Search...`,
								value: a,
								onChange: (e) => o(e.target.value),
							}),
							(0, K.jsx)(Hr, {
								"aria-label": h
									? `Show all planets`
									: `Show only planets you follow`,
								title: h
									? `Showing planets you follow`
									: `Show only planets you follow`,
								icon: (0, K.jsx)(t3, { size: 24 }),
								ml: 0,
								flexShrink: 0,
								color: h ? `#ffe066` : `white`,
								border: h ? `3px solid #ffe066` : `thick`,
								onClick: () => g((e) => !e),
							}),
							(0, K.jsx)(Hr, {
								"aria-label": `Refresh planet list`,
								title: `Refresh`,
								icon: (0, K.jsx)(m3, { size: 24 }),
								ml: 0,
								flexShrink: 0,
								onClick: le,
							}),
							(0, K.jsx)(W6e, {
								sortBy: p,
								onSortBy: m,
								gamemodes: s,
								onGamemode: ae,
								scriptFilter: l,
								onScriptFilter: u,
								alwaysOnFilter: d,
								onAlwaysOnFilter: f,
								activeCount: se,
								onReset: oe,
								onRefresh: le,
							}),
						],
					}),
					(0, K.jsx)(vw, { mt: 2, mb: 2, flexShrink: 0 }),
					(0, K.jsx)(C, {
						ref: fe,
						flex: 1,
						minH: 0,
						overflowY: `auto`,
						px: 3,
						mx: -3,
						pt: 3,
						pb: `1em`,
						onScroll: pe,
						children: ie
							? (0, K.jsx)(w, {
									fontSize: `lg`,
									textAlign: `center`,
									py: 6,
									children: `There are currently no planets available to join :(`,
								})
							: ce.length === 0
								? (0, K.jsx)(w, {
										fontSize: `lg`,
										textAlign: `center`,
										py: 6,
										children:
											h && i.size === 0
												? `You're not following any planets yet — tap the ⭐ on a planet to follow it`
												: h
													? `None of the planets you follow are open right now`
													: `No planets found`,
									})
								: (0, K.jsx)(C, {
										display: `grid`,
										gridTemplateColumns: `repeat(auto-fill, minmax(max(200px, calc((100% - 1.5rem) / 3)), 1fr))`,
										gap: 3,
										children: de.map((e) =>
											(0, K.jsx)(
												U6e,
												{
													server: e,
													now: b,
													showUptime: ue,
													onCreatorClick: o,
												},
												e.id,
											),
										),
									}),
					}),
				],
			})
		);
	},
	c5 = `#ffd24a`;
function K6e(e) {
	let t = new Date(`${e}T00:00:00Z`);
	if (Number.isNaN(t.getTime())) return ``;
	let n = new Date(t.getTime() + 6 * 864e5),
		r = (e) =>
			e.toLocaleDateString(void 0, {
				month: `short`,
				day: `numeric`,
				timeZone: `UTC`,
			});
	return `${r(t)} – ${r(n)}`;
}
var l5 = ({ icon: e, color: t, value: n, label: r }) =>
	(0, K.jsxs)(O, {
		gap: 1,
		bg: `rgba(255, 255, 255, 0.06)`,
		border: `thick`,
		borderColor: `rgba(0, 0, 0, 0.6)`,
		px: 2,
		py: 3,
		minW: 0,
		children: [
			(0, K.jsx)(C, {
				color: t,
				fontSize: `1.2em`,
				lineHeight: 1,
				children: e,
			}),
			(0, K.jsx)(w, {
				fontSize: D.title,
				fontWeight: `bold`,
				lineHeight: 1,
				children: n,
			}),
			(0, K.jsx)(w, {
				fontSize: D.small,
				color: `whiteAlpha.700`,
				textAlign: `center`,
				lineHeight: 1.2,
				children: r,
			}),
		],
	});
function q6e(e) {
	return e.returnRate >= 0.4
		? `Lots of your players came back. That is what grows a planet.`
		: e.newFollowers > 0
			? `New followers get a ping whenever your planet is online.`
			: e.newPlayers > 0 && e.players > 0 && e.newPlayers / e.players >= 0.6
				? `Most of your players were new. Goals and rewards give them a reason to come back.`
				: `Keep updating your planets. Players notice when something new is waiting.`;
}
var J6e = ({ digest: e, onAcknowledge: t, onViewStats: n }) => {
		let r = e.players > 0 ? Math.round(e.returnRate * 100) : null,
			i = e.topPlanets ?? [],
			a = Math.max(1, ...i.map((e) => e.players)),
			o = e.tier ? s5[e.tier] : null,
			s = e.nextTier ?? null,
			c =
				s && e.totalPlays != null ? Math.min(1, e.totalPlays / s.minPlays) : 1;
		return (0, K.jsx)(m4, {
			isOpen: !0,
			onClose: t,
			icon: (0, K.jsx)(x4, {}),
			accent: c5,
			size: `lg`,
			title: `Your planets last week`,
			subtitle: K6e(e.weekStart),
			children: (0, K.jsxs)(O, {
				gap: 4,
				w: `full`,
				align: `stretch`,
				children: [
					(0, K.jsxs)(yw, {
						columns: [2, 4],
						gap: 2,
						children: [
							(0, K.jsx)(l5, {
								icon: (0, K.jsx)(u3, {}),
								color: `#5aa8ff`,
								value: e.players.toLocaleString(),
								label: `players`,
							}),
							(0, K.jsx)(l5, {
								icon: (0, K.jsx)(c3, {}),
								color: `#7ed957`,
								value: e.newPlayers.toLocaleString(),
								label: `new players`,
							}),
							(0, K.jsx)(l5, {
								icon: (0, K.jsx)(u3, {}),
								color: `#ff9f43`,
								value: r == null ? `–` : `${r}%`,
								label: `came back`,
							}),
							(0, K.jsx)(l5, {
								icon: (0, K.jsx)(t3, {}),
								color: c5,
								value: e.newFollowers.toLocaleString(),
								label: `new followers`,
							}),
						],
					}),
					i.length > 0 &&
						(0, K.jsxs)(O, {
							gap: 2,
							align: `stretch`,
							children: [
								(0, K.jsx)(w, {
									fontSize: D.small,
									color: `whiteAlpha.700`,
									textTransform: `uppercase`,
									letterSpacing: `0.05em`,
									children: `Busiest planets`,
								}),
								i.map((e, t) =>
									(0, K.jsxs)(
										C,
										{
											children: [
												(0, K.jsxs)(q, {
													justify: `space-between`,
													gap: 2,
													mb: 1,
													children: [
														(0, K.jsxs)(q, {
															gap: 2,
															minW: 0,
															flex: 1,
															children: [
																(0, K.jsxs)(w, {
																	fontSize: D.small,
																	color: t === 0 ? c5 : `whiteAlpha.700`,
																	flexShrink: 0,
																	children: [`#`, t + 1],
																}),
																(0, K.jsx)(C, {
																	minW: 0,
																	overflow: `hidden`,
																	whiteSpace: `nowrap`,
																	textOverflow: `ellipsis`,
																	fontSize: D.small,
																	children: (0, K.jsx)(Pt, { data: e.name }),
																}),
															],
														}),
														(0, K.jsxs)(w, {
															fontSize: D.small,
															color: `whiteAlpha.800`,
															flexShrink: 0,
															children: [
																e.players.toLocaleString(),
																` player`,
																e.players === 1 ? `` : `s`,
																e.newPlayers > 0 &&
																	(0, K.jsx)(w, {
																		as: `span`,
																		color: `#7ed957`,
																		children: ` · ${e.newPlayers.toLocaleString()} new`,
																	}),
															],
														}),
													],
												}),
												(0, K.jsx)(C, {
													h: `6px`,
													bg: `rgba(255, 255, 255, 0.08)`,
													children: (0, K.jsx)(C, {
														h: `full`,
														w: `${Math.max(4, (e.players / a) * 100)}%`,
														bg: t === 0 ? c5 : `#5aa8ff`,
													}),
												}),
											],
										},
										e.planetId,
									),
								),
							],
						}),
					e.totalPlays != null &&
						(0, K.jsxs)(C, {
							bg: `rgba(255, 255, 255, 0.04)`,
							border: `thick`,
							borderColor: `rgba(0, 0, 0, 0.6)`,
							px: 3,
							py: 3,
							children: [
								(0, K.jsxs)(q, {
									justify: `space-between`,
									gap: 2,
									flexWrap: `wrap`,
									children: [
										(0, K.jsx)(w, {
											fontSize: D.small,
											children: o ? `${o.emoji} ${o.label}` : `All time`,
										}),
										(0, K.jsxs)(w, {
											fontSize: D.small,
											color: `whiteAlpha.800`,
											children: [
												e.totalPlays.toLocaleString(),
												` plays`,
												e.totalFollowers != null &&
													` · ${e.totalFollowers.toLocaleString()} followers`,
											],
										}),
									],
								}),
								s &&
									(0, K.jsxs)(K.Fragment, {
										children: [
											(0, K.jsx)(C, {
												h: `8px`,
												bg: `rgba(255, 255, 255, 0.08)`,
												mt: 2,
												children: (0, K.jsx)(C, {
													h: `full`,
													w: `${Math.max(2, c * 100)}%`,
													bg: s5[s.tier]?.color ?? c5,
												}),
											}),
											(0, K.jsxs)(w, {
												fontSize: D.small,
												color: `whiteAlpha.700`,
												mt: 1,
												children: [
													(s.minPlays - e.totalPlays).toLocaleString(),
													` more plays to `,
													s5[s.tier]?.emoji ?? ``,
													` `,
													s.label,
												],
											}),
										],
									}),
							],
						}),
					(0, K.jsx)(w, {
						fontSize: D.small,
						color: `whiteAlpha.700`,
						textAlign: `center`,
						children: q6e(e),
					}),
					(0, K.jsxs)(q, {
						gap: 2,
						children: [
							(0, K.jsx)(Wr, {
								flex: 1,
								bg: `#b8860b`,
								_hover: { bg: `#a0750a`, background: `#a0750a` },
								onClick: n,
								children: `View stats`,
							}),
							(0, K.jsx)(Wr, {
								flex: 1,
								bg: `#2f9e44`,
								_hover: { bg: `#2b8a3e`, background: `#2b8a3e` },
								onClick: t,
								children: `Nice ✓`,
							}),
						],
					}),
				],
			}),
		});
	},
	Y6e = `creatorRecapAckedWeek`,
	u5 = null,
	d5 = new Set(),
	X6e = () => d5.forEach((e) => e());
function Z6e(e) {
	try {
		return localStorage.getItem(Y6e) === e;
	} catch {
		return !1;
	}
}
var f5 = {
	offer(e) {
		e != null && Z6e(e.weekStart) && (e = null), e !== u5 && ((u5 = e), X6e());
	},
	acknowledge() {
		let e = u5;
		if (e != null) {
			try {
				localStorage.setItem(Y6e, e.weekStart);
			} catch {}
			We.userRequest(`/creator/notices/ack`, { weekStart: e.weekStart }).catch(
				() => {},
			),
				(u5 = null),
				X6e();
		}
	},
	subscribe(e) {
		return (
			d5.add(e),
			() => {
				d5.delete(e);
			}
		);
	},
	getSnapshot: () => u5,
};
function Q6e() {
	let [e, t] = (0, k.useState)(u5);
	return (
		(0, k.useEffect)(
			() => (t(u5), f5.subscribe(() => t(f5.getSnapshot()))),
			[],
		),
		e
	);
}
var p5 = new (class {
	state = { open: !1, tab: `browse` };
	listeners = new Set();
	open(e = `browse`) {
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
function $6e() {
	let [e, t] = (0, k.useState)(p5.getSnapshot());
	return (0, k.useEffect)(() => p5.subscribe(() => t(p5.getSnapshot())), []), e;
}
var e8e = i((e, t) => {
		(function (n, r) {
			typeof e == `object` && t !== void 0
				? (t.exports = r())
				: typeof define == `function` && define.amd
					? define(r)
					: ((n = typeof globalThis < `u` ? globalThis : n || self).dayjs =
							r());
		})(e, function () {
			var e = 1e3,
				t = 6e4,
				n = 36e5,
				r = `millisecond`,
				i = `second`,
				a = `minute`,
				o = `hour`,
				s = `day`,
				c = `week`,
				l = `month`,
				u = `quarter`,
				d = `year`,
				f = `date`,
				p = `Invalid Date`,
				m =
					/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
				h =
					/\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
				g = {
					name: `en`,
					weekdays:
						`Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday`.split(
							`_`,
						),
					months:
						`January_February_March_April_May_June_July_August_September_October_November_December`.split(
							`_`,
						),
					ordinal: function (e) {
						var t = [`th`, `st`, `nd`, `rd`],
							n = e % 100;
						return `[` + e + (t[(n - 20) % 10] || t[n] || t[0]) + `]`;
					},
				},
				_ = function (e, t, n) {
					var r = String(e);
					return !r || r.length >= t
						? e
						: `` + Array(t + 1 - r.length).join(n) + e;
				},
				v = {
					s: _,
					z: function (e) {
						var t = -e.utcOffset(),
							n = Math.abs(t),
							r = Math.floor(n / 60),
							i = n % 60;
						return (t <= 0 ? `+` : `-`) + _(r, 2, `0`) + `:` + _(i, 2, `0`);
					},
					m: function e(t, n) {
						if (t.date() < n.date()) return -e(n, t);
						var r = 12 * (n.year() - t.year()) + (n.month() - t.month()),
							i = t.clone().add(r, l),
							a = n - i < 0,
							o = t.clone().add(r + (a ? -1 : 1), l);
						return +(-(r + (n - i) / (a ? i - o : o - i)) || 0);
					},
					a: function (e) {
						return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
					},
					p: function (e) {
						return (
							{ M: l, y: d, w: c, d: s, D: f, h: o, m: a, s: i, ms: r, Q: u }[
								e
							] ||
							String(e || ``)
								.toLowerCase()
								.replace(/s$/, ``)
						);
					},
					u: function (e) {
						return e === void 0;
					},
				},
				y = `en`,
				b = {};
			b[y] = g;
			var ee = `$isDayjsObject`,
				te = function (e) {
					return e instanceof ie || !(!e || !e[ee]);
				},
				ne = function e(t, n, r) {
					var i;
					if (!t) return y;
					if (typeof t == `string`) {
						var a = t.toLowerCase();
						b[a] && (i = a), n && ((b[a] = n), (i = a));
						var o = t.split(`-`);
						if (!i && o.length > 1) return e(o[0]);
					} else {
						var s = t.name;
						(b[s] = t), (i = s);
					}
					return !r && i && (y = i), i || (!r && y);
				},
				re = function (e, t) {
					if (te(e)) return e.clone();
					var n = typeof t == `object` ? t : {};
					return (n.date = e), (n.args = arguments), new ie(n);
				},
				x = v;
			(x.l = ne),
				(x.i = te),
				(x.w = function (e, t) {
					return re(e, {
						locale: t.$L,
						utc: t.$u,
						x: t.$x,
						$offset: t.$offset,
					});
				});
			var ie = (function () {
					function g(e) {
						(this.$L = ne(e.locale, null, !0)),
							this.parse(e),
							(this.$x = this.$x || e.x || {}),
							(this[ee] = !0);
					}
					var _ = g.prototype;
					return (
						(_.parse = function (e) {
							(this.$d = (function (e) {
								var t = e.date,
									n = e.utc;
								if (t === null) return new Date(NaN);
								if (x.u(t)) return new Date();
								if (t instanceof Date) return new Date(t);
								if (typeof t == `string` && !/Z$/i.test(t)) {
									var r = t.match(m);
									if (r) {
										var i = r[2] - 1 || 0,
											a = (r[7] || `0`).substring(0, 3);
										return n
											? new Date(
													Date.UTC(
														r[1],
														i,
														r[3] || 1,
														r[4] || 0,
														r[5] || 0,
														r[6] || 0,
														a,
													),
												)
											: new Date(
													r[1],
													i,
													r[3] || 1,
													r[4] || 0,
													r[5] || 0,
													r[6] || 0,
													a,
												);
									}
								}
								return new Date(t);
							})(e)),
								this.init();
						}),
						(_.init = function () {
							var e = this.$d;
							(this.$y = e.getFullYear()),
								(this.$M = e.getMonth()),
								(this.$D = e.getDate()),
								(this.$W = e.getDay()),
								(this.$H = e.getHours()),
								(this.$m = e.getMinutes()),
								(this.$s = e.getSeconds()),
								(this.$ms = e.getMilliseconds());
						}),
						(_.$utils = function () {
							return x;
						}),
						(_.isValid = function () {
							return this.$d.toString() !== p;
						}),
						(_.isSame = function (e, t) {
							var n = re(e);
							return this.startOf(t) <= n && n <= this.endOf(t);
						}),
						(_.isAfter = function (e, t) {
							return re(e) < this.startOf(t);
						}),
						(_.isBefore = function (e, t) {
							return this.endOf(t) < re(e);
						}),
						(_.$g = function (e, t, n) {
							return x.u(e) ? this[t] : this.set(n, e);
						}),
						(_.unix = function () {
							return Math.floor(this.valueOf() / 1e3);
						}),
						(_.valueOf = function () {
							return this.$d.getTime();
						}),
						(_.startOf = function (e, t) {
							var n = this,
								r = !!x.u(t) || t,
								u = x.p(e),
								p = function (e, t) {
									var i = x.w(
										n.$u ? Date.UTC(n.$y, t, e) : new Date(n.$y, t, e),
										n,
									);
									return r ? i : i.endOf(s);
								},
								m = function (e, t) {
									return x.w(
										n
											.toDate()
											[e].apply(
												n.toDate(`s`),
												(r ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(t),
											),
										n,
									);
								},
								h = this.$W,
								g = this.$M,
								_ = this.$D,
								v = `set` + (this.$u ? `UTC` : ``);
							switch (u) {
								case d:
									return r ? p(1, 0) : p(31, 11);
								case l:
									return r ? p(1, g) : p(0, g + 1);
								case c:
									var y = this.$locale().weekStart || 0,
										b = (h < y ? h + 7 : h) - y;
									return p(r ? _ - b : _ + (6 - b), g);
								case s:
								case f:
									return m(v + `Hours`, 0);
								case o:
									return m(v + `Minutes`, 1);
								case a:
									return m(v + `Seconds`, 2);
								case i:
									return m(v + `Milliseconds`, 3);
								default:
									return this.clone();
							}
						}),
						(_.endOf = function (e) {
							return this.startOf(e, !1);
						}),
						(_.$set = function (e, t) {
							var n,
								c = x.p(e),
								u = `set` + (this.$u ? `UTC` : ``),
								p = ((n = {}),
								(n[s] = u + `Date`),
								(n[f] = u + `Date`),
								(n[l] = u + `Month`),
								(n[d] = u + `FullYear`),
								(n[o] = u + `Hours`),
								(n[a] = u + `Minutes`),
								(n[i] = u + `Seconds`),
								(n[r] = u + `Milliseconds`),
								n)[c],
								m = c === s ? this.$D + (t - this.$W) : t;
							if (c === l || c === d) {
								var h = this.clone().set(f, 1);
								h.$d[p](m),
									h.init(),
									(this.$d = h.set(f, Math.min(this.$D, h.daysInMonth())).$d);
							} else p && this.$d[p](m);
							return this.init(), this;
						}),
						(_.set = function (e, t) {
							return this.clone().$set(e, t);
						}),
						(_.get = function (e) {
							return this[x.p(e)]();
						}),
						(_.add = function (r, u) {
							var f,
								p = this;
							r = Number(r);
							var m = x.p(u),
								h = function (e) {
									var t = re(p);
									return x.w(t.date(t.date() + Math.round(e * r)), p);
								};
							if (m === l) return this.set(l, this.$M + r);
							if (m === d) return this.set(d, this.$y + r);
							if (m === s) return h(1);
							if (m === c) return h(7);
							var g = ((f = {}), (f[a] = t), (f[o] = n), (f[i] = e), f)[m] || 1,
								_ = this.$d.getTime() + r * g;
							return x.w(_, this);
						}),
						(_.subtract = function (e, t) {
							return this.add(-1 * e, t);
						}),
						(_.format = function (e) {
							var t = this,
								n = this.$locale();
							if (!this.isValid()) return n.invalidDate || p;
							var r = e || `YYYY-MM-DDTHH:mm:ssZ`,
								i = x.z(this),
								a = this.$H,
								o = this.$m,
								s = this.$M,
								c = n.weekdays,
								l = n.months,
								u = n.meridiem,
								d = function (e, n, i, a) {
									return (e && (e[n] || e(t, r))) || i[n].slice(0, a);
								},
								f = function (e) {
									return x.s(a % 12 || 12, e, `0`);
								},
								m =
									u ||
									function (e, t, n) {
										var r = e < 12 ? `AM` : `PM`;
										return n ? r.toLowerCase() : r;
									};
							return r.replace(h, function (e, r) {
								return (
									r ||
									(function (e) {
										switch (e) {
											case `YY`:
												return String(t.$y).slice(-2);
											case `YYYY`:
												return x.s(t.$y, 4, `0`);
											case `M`:
												return s + 1;
											case `MM`:
												return x.s(s + 1, 2, `0`);
											case `MMM`:
												return d(n.monthsShort, s, l, 3);
											case `MMMM`:
												return d(l, s);
											case `D`:
												return t.$D;
											case `DD`:
												return x.s(t.$D, 2, `0`);
											case `d`:
												return String(t.$W);
											case `dd`:
												return d(n.weekdaysMin, t.$W, c, 2);
											case `ddd`:
												return d(n.weekdaysShort, t.$W, c, 3);
											case `dddd`:
												return c[t.$W];
											case `H`:
												return String(a);
											case `HH`:
												return x.s(a, 2, `0`);
											case `h`:
												return f(1);
											case `hh`:
												return f(2);
											case `a`:
												return m(a, o, !0);
											case `A`:
												return m(a, o, !1);
											case `m`:
												return String(o);
											case `mm`:
												return x.s(o, 2, `0`);
											case `s`:
												return String(t.$s);
											case `ss`:
												return x.s(t.$s, 2, `0`);
											case `SSS`:
												return x.s(t.$ms, 3, `0`);
											case `Z`:
												return i;
										}
										return null;
									})(e) ||
									i.replace(`:`, ``)
								);
							});
						}),
						(_.utcOffset = function () {
							return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
						}),
						(_.diff = function (r, f, p) {
							var m,
								h = this,
								g = x.p(f),
								_ = re(r),
								v = (_.utcOffset() - this.utcOffset()) * t,
								y = this - _,
								b = function () {
									return x.m(h, _);
								};
							switch (g) {
								case d:
									m = b() / 12;
									break;
								case l:
									m = b();
									break;
								case u:
									m = b() / 3;
									break;
								case c:
									m = (y - v) / 6048e5;
									break;
								case s:
									m = (y - v) / 864e5;
									break;
								case o:
									m = y / n;
									break;
								case a:
									m = y / t;
									break;
								case i:
									m = y / e;
									break;
								default:
									m = y;
							}
							return p ? m : x.a(m);
						}),
						(_.daysInMonth = function () {
							return this.endOf(l).$D;
						}),
						(_.$locale = function () {
							return b[this.$L];
						}),
						(_.locale = function (e, t) {
							if (!e) return this.$L;
							var n = this.clone(),
								r = ne(e, t, !0);
							return r && (n.$L = r), n;
						}),
						(_.clone = function () {
							return x.w(this.$d, this);
						}),
						(_.toDate = function () {
							return new Date(this.valueOf());
						}),
						(_.toJSON = function () {
							return this.isValid() ? this.toISOString() : null;
						}),
						(_.toISOString = function () {
							return this.$d.toISOString();
						}),
						(_.toString = function () {
							return this.$d.toUTCString();
						}),
						g
					);
				})(),
				ae = ie.prototype;
			return (
				(re.prototype = ae),
				[
					[`$ms`, r],
					[`$s`, i],
					[`$m`, a],
					[`$H`, o],
					[`$W`, s],
					[`$M`, l],
					[`$y`, d],
					[`$D`, f],
				].forEach(function (e) {
					ae[e[1]] = function (t) {
						return this.$g(t, e[0], e[1]);
					};
				}),
				(re.extend = function (e, t) {
					return (e.$i ||= (e(t, ie, re), !0)), re;
				}),
				(re.locale = ne),
				(re.isDayjs = te),
				(re.unix = function (e) {
					return re(1e3 * e);
				}),
				(re.en = b[y]),
				(re.Ls = b),
				(re.p = {}),
				re
			);
		});
	}),
	m5 = e(e8e(), 1),
	t8e = `/textures/lootchest/0001.webp`,
	n8e = ({ skin: e, size: t }) => {
		let [n, r] = (0, k.useState)(null);
		return (
			(0, k.useEffect)(() => {
				let t = !0;
				return (
					K4e(e)
						.then((e) => t && r(e))
						.catch(() => {}),
					() => {
						t = !1;
					}
				);
			}, [e]),
			n
				? (0, K.jsx)(nw, {
						src: n,
						alt: `skin reward`,
						boxSize: `${t}px`,
						objectFit: `contain`,
						draggable: !1,
						css: { imageRendering: `pixelated` },
					})
				: (0, K.jsx)(GC, {
						boxSize: `${t}px`,
						color: `whiteAlpha.500`,
						children: (0, K.jsx)(Kt, { size: `sm`, animationDuration: `0.8s` }),
					})
		);
	},
	r8e = ({ reward: e, size: t }) => {
		let n = `${t}px`;
		switch (e.type) {
			case `coins`:
				return (0, K.jsx)(Z6, {
					src: L6,
					alt: `coins`,
					boxSize: n,
					objectFit: `contain`,
				});
			case `lootchests`:
				return (0, K.jsx)(nw, {
					src: t8e,
					alt: `lootbox`,
					boxSize: n,
					objectFit: `contain`,
					css: { imageRendering: `pixelated` },
				});
			case `xp_booster`:
				return (0, K.jsx)(nw, {
					src: o8,
					alt: `xp booster`,
					boxSize: n,
					objectFit: `contain`,
				});
			case `skin`:
				return null;
			default:
				return null;
		}
	};
function i8e(e) {
	switch (e.type) {
		case `coins`:
			return e.amount.toLocaleString();
		case `lootchests`:
			return e.amount > 1 ? `Lootbox x${e.amount}` : `Lootbox`;
		case `xp_booster`:
			return `${Math.round(e.durationMs / (1e3 * 60 * 60))}h XP`;
		case `skin`:
			return `Skin`;
		default:
			return ``;
	}
}
var a8e = ({ dayLabel: e, reward: t, state: n, onClaim: r }) => {
		let i = n === `claimable`,
			a = n === `claimed`;
		return (0, K.jsxs)(O, {
			position: `relative`,
			gap: 1,
			py: 2,
			px: 1,
			borderRadius: 0,
			border: `2px solid`,
			borderColor: i
				? `lime`
				: a
					? `whiteAlpha.300`
					: n === `next`
						? `gold`
						: `whiteAlpha.500`,
			bg: i ? `rgba(50, 205, 50, 0.12)` : `#14151d`,
			boxShadow: i ? `0 0 12px rgba(50, 205, 50, 0.7)` : void 0,
			opacity: a ? 0.55 : 1,
			cursor: i ? `pointer` : `default`,
			transition: `all 0.15s ease`,
			_hover: i ? { bg: `rgba(50, 205, 50, 0.22)` } : void 0,
			role: i ? `button` : void 0,
			...(i ? { "data-no-click-sound": !0 } : {}),
			onClick: i
				? () => {
						qr(Gr), r();
					}
				: void 0,
			children: [
				(0, K.jsxs)(w, {
					fontSize: `xs`,
					fontWeight: `bold`,
					color: `whiteAlpha.800`,
					children: [`Day `, e],
				}),
				(0, K.jsx)(r8e, { reward: t, size: 30 }),
				(0, K.jsx)(w, {
					fontSize: `xs`,
					lineClamp: 1,
					maxW: `full`,
					children: i8e(t),
				}),
				a &&
					(0, K.jsx)(C, {
						position: `absolute`,
						top: `2px`,
						right: `2px`,
						color: `lime`,
						children: (0, K.jsx)(S4, { size: 12 }),
					}),
			],
		});
	},
	o8e = ({ skin: e, dayLabel: t, state: n, onClaim: r }) => {
		let i = n === `claimable`,
			a = n === `claimed`,
			o = n === `next`,
			s = e ? (ga[e]?.name ?? `Exclusive`) : null;
		return (0, K.jsxs)(q, {
			gap: 4,
			p: 3,
			borderRadius: 0,
			border: `2px solid`,
			borderColor: i ? `lime` : a ? `whiteAlpha.300` : `gold`,
			backgroundImage: `linear-gradient(90deg, rgba(255, 215, 0, 0.18), rgba(255, 215, 0, 0.04))`,
			boxShadow: i
				? `0 0 16px rgba(50, 205, 50, 0.7)`
				: o
					? `0 0 12px rgba(255, 215, 0, 0.4)`
					: void 0,
			opacity: a ? 0.6 : 1,
			cursor: i ? `pointer` : `default`,
			transition: `all 0.15s ease`,
			_hover: i
				? {
						backgroundImage: `linear-gradient(90deg, rgba(50, 205, 50, 0.22), rgba(255, 215, 0, 0.06))`,
					}
				: void 0,
			role: i ? `button` : void 0,
			...(i ? { "data-no-click-sound": !0 } : {}),
			onClick: i
				? () => {
						qr(Gr), r();
					}
				: void 0,
			children: [
				(0, K.jsx)(C, {
					boxSize: `68px`,
					flexShrink: 0,
					children: e
						? (0, K.jsx)(n8e, { skin: e, size: 68 })
						: (0, K.jsx)(Z6, {
								src: L6,
								alt: `coins`,
								boxSize: `68px`,
								objectFit: `contain`,
							}),
				}),
				(0, K.jsxs)(O, {
					align: `start`,
					gap: 0,
					flex: 1,
					children: [
						(0, K.jsxs)(q, {
							children: [
								(0, K.jsxs)(WC, {
									colorPalette: `yellow`,
									variant: `solid`,
									children: [`Day `, t, ` • Weekly Reward`],
								}),
								a &&
									(0, K.jsx)(C, {
										color: `lime`,
										children: (0, K.jsx)(S4, { size: 14 }),
									}),
							],
						}),
						(0, K.jsx)(w, {
							fontSize: `lg`,
							fontWeight: `bold`,
							color: `gold`,
							children: e ? `${s} Skin` : `${fje.toLocaleString()} Coins`,
						}),
						(0, K.jsx)(w, {
							fontSize: `xs`,
							color: `whiteAlpha.800`,
							children: e
								? a
									? `Unlocked! Equip it in the dressing room.`
									: `Keep your streak alive all week to unlock this exclusive skin.`
								: `You own every weekly skin — complete the week for a coin bonus instead!`,
						}),
					],
				}),
			],
		});
	},
	s8e = ({ onClaimed: e }) => {
		let {
				profile: t,
				updateProfile: n,
				canClaimLoginBonus: r,
				inventory: i,
				updateInventory: a,
			} = (0, k.useContext)(yQ),
			o = S8(),
			s = an(t?.rank),
			{ claim: c, claimWithAd: l, loading: u } = s8(e),
			[d, f] = (0, k.useState)(0);
		(0, k.useEffect)(() => {
			a();
		}, []),
			(0, k.useEffect)(() => {
				if (r) return;
				let e = t?.loginBonusLastClaim;
				if (!e) return;
				let i = YF - (Date.now() - e.valueOf());
				f(i / 1e3);
				let a = setInterval(() => {
						f((e) => Math.max(0, e - 1));
					}, 1e3),
					o = setTimeout(() => {
						clearInterval(a), n();
					}, i);
				return () => {
					clearInterval(a), clearTimeout(o);
				};
			}, [t, r]);
		let p = m5.default.duration(d, `seconds`),
			m = String(p.hours()).padStart(2, `0`),
			h = String(p.minutes()).padStart(2, `0`),
			g = String(p.seconds()).padStart(2, `0`),
			_ = t?.loginBonusClaimStreak ?? 0,
			v = t?.streakFreezes ?? 0,
			y = Math.floor(_ / 7) * 7,
			b = Array.from({ length: 7 }, (e, t) => {
				let n = y + t,
					i = $F(n),
					a;
				return (
					(a =
						n < _
							? `claimed`
							: n === _
								? r
									? `claimable`
									: `next`
								: `locked`),
					{ dayLabel: n + 1, globalIndex: n, reward: i, state: a }
				);
			}),
			ee = QF(b[6].globalIndex, (e) => i.includes(`skin.${e}`) || !ga[e]);
		return (0, K.jsxs)(O, {
			align: `stretch`,
			gap: 4,
			w: `full`,
			children: [
				(0, K.jsxs)(q, {
					justify: `space-between`,
					w: `full`,
					gap: 3,
					px: 3.5,
					py: 2.5,
					bg: `#14151d`,
					border: `2px solid`,
					borderColor: `rgba(255,255,255,0.13)`,
					borderLeft: `3px solid #e2a44b`,
					children: [
						(0, K.jsxs)(q, {
							gap: 2.5,
							minW: 0,
							children: [
								(0, K.jsx)(GC, {
									boxSize: `2.4em`,
									flexShrink: 0,
									borderRadius: 0,
									bg: _ > 0 ? `rgba(221,107,32,0.22)` : `whiteAlpha.100`,
									children: (0, K.jsx)(Z6, {
										src: a8,
										alt: `streak`,
										boxSize: `20px`,
										opacity: _ > 0 ? 1 : 0.5,
									}),
								}),
								(0, K.jsxs)(O, {
									align: `start`,
									gap: 0,
									minW: 0,
									children: [
										(0, K.jsx)(w, {
											fontWeight: `bold`,
											lineHeight: 1.1,
											color: _ > 0 ? `orange.300` : `whiteAlpha.900`,
											children:
												_ > 0 ? `${_} Day Streak` : `Start your streak!`,
										}),
										(0, K.jsx)(w, {
											fontSize: D.caption,
											color: `whiteAlpha.600`,
											lineHeight: 1.15,
											children:
												_ > 0
													? `Claim daily to keep it going`
													: `Claim today to begin`,
										}),
									],
								}),
							],
						}),
						v > 0 &&
							(0, K.jsxs)(q, {
								gap: 1.5,
								color: `whiteAlpha.800`,
								flexShrink: 0,
								px: 2,
								py: 1,
								borderRadius: 0,
								bg: `whiteAlpha.100`,
								children: [
									(0, K.jsx)(nw, {
										src: `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%20shape-rendering='crispEdges'%3e%3c!--%20top%20point%20--%3e%3crect%20x='7'%20y='1'%20width='2'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='6'%20y='2'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='9'%20y='2'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='7'%20y='2'%20width='2'%20height='1'%20fill='%23bfeeff'/%3e%3crect%20x='5'%20y='3'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='10'%20y='3'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='6'%20y='3'%20width='4'%20height='1'%20fill='%23bfeeff'/%3e%3c!--%20upper%20body%20--%3e%3crect%20x='4'%20y='4'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='11'%20y='4'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='5'%20y='4'%20width='6'%20height='2'%20fill='%237fe0ff'/%3e%3crect%20x='5'%20y='4'%20width='1'%20height='2'%20fill='%23bfeeff'/%3e%3crect%20x='9'%20y='4'%20width='2'%20height='2'%20fill='%234fc3ee'/%3e%3c!--%20widest%20--%3e%3crect%20x='3'%20y='6'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='12'%20y='6'%20width='1'%20height='2'%20fill='%230a3a5a'/%3e%3crect%20x='4'%20y='6'%20width='8'%20height='2'%20fill='%237fe0ff'/%3e%3crect%20x='4'%20y='6'%20width='1'%20height='2'%20fill='%23bfeeff'/%3e%3crect%20x='10'%20y='6'%20width='2'%20height='2'%20fill='%234fc3ee'/%3e%3c!--%20narrowing%20--%3e%3crect%20x='4'%20y='8'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='11'%20y='8'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='5'%20y='8'%20width='6'%20height='1'%20fill='%237fe0ff'/%3e%3crect%20x='9'%20y='8'%20width='2'%20height='1'%20fill='%234fc3ee'/%3e%3crect%20x='5'%20y='9'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='10'%20y='9'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='6'%20y='9'%20width='4'%20height='1'%20fill='%237fe0ff'/%3e%3crect%20x='9'%20y='9'%20width='1'%20height='1'%20fill='%234fc3ee'/%3e%3crect%20x='6'%20y='10'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='9'%20y='10'%20width='1'%20height='1'%20fill='%230a3a5a'/%3e%3crect%20x='7'%20y='10'%20width='2'%20height='1'%20fill='%237fe0ff'/%3e%3crect%20x='8'%20y='10'%20width='1'%20height='1'%20fill='%234fc3ee'/%3e%3c!--%20bottom%20point%20--%3e%3crect%20x='7'%20y='11'%20width='2'%20height='1'%20fill='%230a3a5a'/%3e%3c!--%20sparkle%20--%3e%3crect%20x='12'%20y='2'%20width='1'%20height='1'%20fill='%23ffffff'/%3e%3crect%20x='11'%20y='3'%20width='3'%20height='1'%20fill='%23ffffff'/%3e%3crect%20x='12'%20y='4'%20width='1'%20height='1'%20fill='%23ffffff'/%3e%3c/svg%3e`,
										alt: `streak freeze`,
										boxSize: `18px`,
									}),
									(0, K.jsxs)(w, { fontSize: `sm`, children: [`x`, v] }),
								],
							}),
					],
				}),
				(0, K.jsxs)(nS, {
					templateColumns: `repeat(3, 1fr)`,
					gap: 2,
					children: [
						b
							.slice(0, 6)
							.map((e) =>
								(0, K.jsx)(
									a8e,
									{
										dayLabel: e.dayLabel,
										reward: e.reward,
										state: e.state,
										onClaim: () => c(),
									},
									e.globalIndex,
								),
							),
						(0, K.jsx)(tw, {
							colSpan: 3,
							children: (0, K.jsx)(o8e, {
								skin: ee,
								dayLabel: b[6].dayLabel,
								state: b[6].state,
								onClaim: () => c(),
							}),
						}),
					],
				}),
				r
					? (0, K.jsxs)(q, {
							gap: 3,
							children: [
								(0, K.jsx)(Wr, {
									flex: 1,
									onClick: () => c(),
									disabled: u || o,
									loading: u,
									tooltip: o
										? x8
										: s
											? `Rank perk — bonus doubled, no ad`
											: void 0,
									pressSound: Gr,
									animation: o ? `` : `changeColorLime 2s infinite`,
									children: s ? `Claim 2x Reward` : `Claim Reward`,
								}),
								!s &&
									(0, K.jsx)(Wr, {
										flex: 1,
										onClick: l,
										disabled: u || o,
										tooltip: o
											? `Create a free account to unlock this — your progress carries over.`
											: void 0,
										children: (0, K.jsxs)(q, {
											gap: 2,
											children: [
												(0, K.jsx)(w, { children: `Claim 2x` }),
												(0, K.jsx)(d3, { size: 18 }),
											],
										}),
									}),
							],
						})
					: (0, K.jsx)(Wr, {
							disabled: !0,
							children: `Next bonus in ${m}:${h}:${g}`,
						}),
			],
		});
	},
	c8e = (e) =>
		(0, K.jsx)(M6, {
			isOpen: e.isOpen,
			onClose: e.onClose,
			size: `xl`,
			title: `Daily Login Bonus`,
			headerProps: { pb: 1 },
			bodyProps: { mb: 4 },
			children: (0, K.jsx)(s8e, { onClaimed: e.onClose }),
		}),
	l8e = 2e3;
function u8e(e) {
	return { id: e, name: `Custom Skin`, tier: 0, owned: !0, custom: !0 };
}
function d8e(e) {
	return { id: e, name: `Custom Cape`, tier: 0, owned: !0, custom: !0 };
}
function f8e() {
	return { id: S0e, name: `Top Creator`, tier: 0, owned: !0 };
}
function p8e() {
	return { id: iee, name: `Friends`, tier: 0, owned: !0 };
}
function m8e(e, t) {
	if (e === P6.SKIN) {
		let e = t?.cosmetics.skin;
		return oL(e) ? u8e(e) : ga[e ?? `bob`];
	}
	if (e === P6.CAPE) {
		let e = t?.cosmetics.cape;
		return QI(e)
			? d8e(e)
			: e === `creator`
				? f8e()
				: e === `friends`
					? p8e()
					: ma[e ?? `none`];
	}
	if (e === P6.HAT) return ha[t?.cosmetics.hat ?? `none`];
	if (e === P6.GLASSES) return fa[t?.cosmetics.glasses ?? `none`] ?? fa.none;
	if (e === P6.SCARF) return pa[t?.cosmetics.scarf ?? `none`] ?? pa.none;
	if (e === P6.AURA) return IN[t?.effects?.aura ?? `none`];
	if (e === P6.TRAIL) return LN[t?.effects?.trail ?? `none`];
}
function h8e(e, t, n) {
	let r = (r, i) =>
		Object.entries(r)
			.map(([r, a]) => {
				let o = n.includes(`${i}.${r}`);
				return a.eventOnly
					? { ...a, owned: o }
					: ((o ||= t >= a.tier && !a.level),
						a.level && (o ||= e.level >= a.level),
						{ ...a, owned: o });
			})
			.sort((e, t) =>
				e.owned && !t.owned
					? -1
					: !e.owned && t.owned
						? 1
						: e.level && t.level
							? e.level - t.level
							: e.tier === t.tier
								? e.name.localeCompare(t.name)
								: e.tier - t.tier,
			);
	return {
		[P6.SKIN]: r(ga, P6.SKIN),
		[P6.CAPE]: r(ma, P6.CAPE),
		[P6.HAT]: r(ha, P6.HAT),
		[P6.GLASSES]: r(fa, P6.GLASSES),
		[P6.SCARF]: r(pa, P6.SCARF),
		[P6.AURA]: r(IN, P6.AURA),
		[P6.TRAIL]: r(LN, P6.TRAIL),
	};
}
var g8e = `/textures/lootchest/0001.webp`,
	_8e = 1250,
	v8e = 1300,
	h5 = 10,
	y8e = (e) => new Promise((t) => setTimeout(t, e)),
	b8e = {
		[P6.SKIN]: ga,
		[P6.CAPE]: ma,
		[P6.AURA]: IN,
		[P6.TRAIL]: LN,
		[P6.GLASSES]: fa,
		[P6.SCARF]: pa,
	};
function x8e(e) {
	return e >= 2
		? {
				labelKey: `lootbox.rarity.epic`,
				color: `#b15dff`,
				glow: `rgba(177,93,255,0.65)`,
			}
		: {
				labelKey: `lootbox.rarity.rare`,
				color: `#4f9fff`,
				glow: `rgba(79,159,255,0.6)`,
			};
}
var S8e = {
	labelKey: `lootbox.rarity.duplicate`,
	color: `#f2c84b`,
	glow: `rgba(242,200,75,0.6)`,
};
function C8e(e) {
	let t = e.item.type,
		n = b8e[t]?.[e.item.name],
		r = n?.tier ?? 1;
	return {
		res: e,
		type: t,
		id: e.item.name,
		displayName: n?.name ?? e.item.name,
		rarity: e.isDuplicate ? S8e : x8e(r),
	};
}
var w8e = 42,
	T8e = 60,
	E8e = () => {
		let e = (0, k.useMemo)(
				() =>
					Array.from(
						{ length: w8e },
						(e, t) =>
							`/textures/lootchest/${(t + 1).toString().padStart(4, `0`)}.webp`,
					),
				[],
			),
			[t, n] = (0, k.useState)(0),
			r = (0, k.useRef)(null),
			i = () => {
				r.current &&= (clearInterval(r.current), null);
			};
		return (
			(0, k.useEffect)(() => i, []),
			{
				images: e,
				frame: t,
				start: () => {
					i(),
						n(0),
						(r.current = setInterval(() => {
							n((e) => (e >= w8e - 1 ? (i(), e) : e + 1));
						}, 1e3 / T8e));
				},
			}
		);
	},
	g5 = ({ color: e, opacity: t = 0.4, spin: n = 14, size: r = `100%` }) =>
		(0, K.jsx)(C, {
			position: `absolute`,
			top: `50%`,
			left: `50%`,
			w: r,
			h: r,
			pointerEvents: `none`,
			transform: `translate(-50%, -50%)`,
			style: { animation: `lc-rayspin ${n}s linear infinite` },
			css: {
				opacity: t,
				background: `repeating-conic-gradient(from 0deg, ${e} 0deg 6deg, transparent 6deg 22deg)`,
				maskImage: `radial-gradient(closest-side, transparent 28%, black 46%, transparent 82%)`,
				WebkitMaskImage: `radial-gradient(closest-side, transparent 28%, black 46%, transparent 82%)`,
			},
		}),
	D8e = ({ reveal: e, fullBody: t }) => {
		let { t: n } = Rw();
		return e.res.isDuplicate
			? (0, K.jsx)(GC, {
					boxSize: `full`,
					children: (0, K.jsx)(nw, {
						src: L6,
						boxSize: `62%`,
						css: { imageRendering: `pixelated` },
						alt: n(`lootbox.coins`),
						draggable: !1,
					}),
				})
			: (0, K.jsx)(X6, {
					type: e.type,
					cosmeticId: e.id,
					fullBodySkin: t && e.type === P6.SKIN,
				});
	},
	O8e = ({ reveal: e, big: t, index: n = 0 }) => {
		let { t: r } = Rw(),
			{ color: i, glow: a, labelKey: o } = e.rarity,
			s = r(o),
			c = t ? `11em` : `5.4em`,
			l = e.res.isDuplicate,
			u = r(l ? `lootbox.badge.duplicate` : `lootbox.badge.new`),
			d = l ? `#f2c84b` : `#46d160`,
			f = l8e.toLocaleString(),
			p = l
				? r(t ? `lootbox.dupSubtitleBig` : `lootbox.dupCoins`, { coins: f })
				: t
					? r(`lootbox.rewardSubtitle`, { rarity: s, type: e.type })
					: s,
			{
				profile: m,
				updateProfile: h,
				updateInventory: g,
			} = (0, k.useContext)(yQ),
			_ = S8(),
			[v, y] = (0, k.useState)(!1),
			b = !l,
			ee = b && m8e(e.type, m)?.id === e.id;
		return (0, K.jsxs)(O, {
			gap: t ? 2 : `0.35em`,
			style: {
				animation: `lc-pop 0.5s cubic-bezier(0.2,0.8,0.25,1.3) both`,
				animationDelay: `${n * 0.07}s`,
			},
			children: [
				(0, K.jsxs)(C, {
					position: `relative`,
					w: c,
					h: c,
					display: `flex`,
					alignItems: `center`,
					justifyContent: `center`,
					children: [
						(0, K.jsx)(g5, {
							color: i,
							opacity: t ? 0.45 : 0.3,
							spin: t ? 16 : 22,
						}),
						(0, K.jsxs)(GC, {
							position: `relative`,
							w: `full`,
							h: `full`,
							overflow: `hidden`,
							border: `2px solid ${i}`,
							bg: `rgba(0,0,0,0.4)`,
							boxShadow: `0 0 ${t ? `2.4em` : `1em`} ${a}, inset 0 0 1.4em ${a}`,
							style: t
								? { animation: `lc-floaty 3.2s ease-in-out infinite` }
								: void 0,
							children: [
								(0, K.jsx)(C, {
									position: `absolute`,
									inset: t ? `0.5em` : `0.25em`,
									children: (0, K.jsx)(D8e, { reveal: e, fullBody: t }),
								}),
								(0, K.jsx)(C, {
									position: `absolute`,
									inset: 0,
									pointerEvents: `none`,
									css: {
										background: `linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.28) 50%, transparent 65%)`,
										backgroundSize: `250% 100%`,
										animation: `lc-sheen 2.8s ease-in-out infinite`,
									},
								}),
								t
									? (0, K.jsx)(C, {
											position: `absolute`,
											top: `0.4em`,
											right: `0.4em`,
											px: `0.5em`,
											py: `0.1em`,
											bg: d,
											color: `black`,
											fontSize: `xs`,
											fontWeight: `bold`,
											style: {
												animation: `lc-badge 0.45s 0.25s ease-out both`,
											},
											children: u,
										})
									: l &&
										(0, K.jsx)(C, {
											position: `absolute`,
											top: `0.15em`,
											right: `0.15em`,
											px: `0.3em`,
											bg: `#f2c84b`,
											color: `black`,
											fontSize: `2xs`,
											fontWeight: `bold`,
											lineHeight: 1.5,
											children: r(`lootbox.badge.dup`),
										}),
							],
						}),
					],
				}),
				(0, K.jsxs)(O, {
					gap: 0,
					children: [
						(0, K.jsx)(w, {
							fontSize: t ? `xl` : `xs`,
							fontWeight: `bold`,
							color: i,
							textShadow: `0 0 8px ${a}`,
							lineClamp: 1,
							textAlign: `center`,
							children: e.displayName,
						}),
						(0, K.jsx)(w, {
							fontSize: t ? `sm` : `2xs`,
							color: l ? i : `whiteAlpha.700`,
							lineClamp: 1,
							textAlign: `center`,
							children: p,
						}),
					],
				}),
				b &&
					(0, K.jsx)(Wr, {
						onClick: () => {
							v ||
								ee ||
								_ ||
								We.userRequest(
									`/accounts/set_cosmetic`,
									{ type: e.type, id: e.id },
									y,
								)
									.then(() => {
										Vt.toggle(),
											h(),
											g(),
											$t({
												title: r(`lootbox.equippedToast`, {
													name: e.displayName,
												}),
												status: `success`,
												position: `top-right`,
											});
									})
									.catch((e) =>
										$t({
											title: typeof e == `string` ? e : r(`lootbox.equipError`),
											status: `error`,
											position: `bottom-right`,
										}),
									);
						},
						loading: v,
						disabled: ee || _,
						colorScheme: ee ? `green` : void 0,
						tooltip: _
							? `Create a free account to unlock this — your progress carries over.`
							: void 0,
						leftIcon: ee ? (0, K.jsx)(S4, { size: t ? 13 : 9 }) : void 0,
						w: `auto`,
						h: `auto`,
						minH: 0,
						mt: t ? 1 : `0.1em`,
						px: t ? `1.1em` : `0.6em`,
						py: t ? `0.45em` : `0.25em`,
						fontSize: t ? `sm` : `2xs`,
						children: r(ee ? `lootbox.equipped` : `lootbox.equip`),
					}),
			],
		});
	},
	k8e = ({ images: e, frame: t, caption: n }) =>
		(0, K.jsxs)(O, {
			gap: 3,
			children: [
				(0, K.jsxs)(C, {
					position: `relative`,
					w: `12em`,
					h: `12em`,
					overflow: `hidden`,
					display: `flex`,
					alignItems: `center`,
					justifyContent: `center`,
					children: [
						(0, K.jsx)(C, {
							position: `absolute`,
							inset: 0,
							pointerEvents: `none`,
							style: { animation: `lc-glow 1.1s ease-in-out infinite` },
							css: {
								background: `radial-gradient(closest-side, rgba(255,221,128,0.55), transparent 70%)`,
							},
						}),
						(0, K.jsx)(g5, {
							color: `#ffd66e`,
							opacity: 0.5,
							spin: 10,
							size: `155%`,
						}),
						(0, K.jsx)(C, {
							position: `relative`,
							w: `9em`,
							h: `9em`,
							style: { animation: `lc-shake 0.5s ease-in-out infinite` },
							children: e.map((e, n) =>
								(0, K.jsx)(
									nw,
									{
										src: e,
										position: `absolute`,
										inset: 0,
										w: `full`,
										h: `full`,
										display: t === n ? `block` : `none`,
										css: { imageRendering: `pixelated` },
										draggable: !1,
									},
									e,
								),
							),
						}),
					],
				}),
				n &&
					(0, K.jsx)(w, {
						fontSize: `md`,
						color: `whiteAlpha.800`,
						children: n,
					}),
			],
		}),
	A8e = `
  @keyframes lc-rayspin { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }
  @keyframes lc-floaty { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
  @keyframes lc-glow { 0%, 100% { opacity: 0.55; transform: scale(0.92); } 50% { opacity: 1; transform: scale(1.12); } }
  @keyframes lc-shake {
    0%, 100% { transform: translateX(0) rotate(0deg); }
    25% { transform: translateX(-3px) rotate(-2deg); }
    50% { transform: translateX(3px) rotate(2deg); }
    75% { transform: translateX(-2px) rotate(-1deg); }
  }
  @keyframes lc-pop { 0% { transform: scale(0.2); opacity: 0; } 65% { transform: scale(1.12); opacity: 1; } 100% { transform: scale(1); } }
  @keyframes lc-sheen { 0% { background-position: 200% 0; } 100% { background-position: -120% 0; } }
  @keyframes lc-badge { 0% { transform: scale(0) rotate(-12deg); } 70% { transform: scale(1.25) rotate(-12deg); } 100% { transform: scale(1) rotate(-12deg); } }
`,
	j8e = (e) => {
		let { t } = Rw(),
			{ images: n, frame: r, start: i } = E8e(),
			{ profile: a, updateProfile: o } = (0, k.useContext)(yQ),
			s = S8(),
			[c, l] = (0, k.useState)(`idle`),
			[u, d] = (0, k.useState)(null),
			[f, p] = (0, k.useState)([]),
			[m, h] = (0, k.useState)(0),
			g = (0, k.useRef)(!0);
		(0, k.useEffect)(
			() => (
				(g.current = !0),
				() => {
					g.current = !1;
				}
			),
			[],
		);
		let _ = a?.lootchests ?? 0,
			v = c === `opening` || c === `openingAll`,
			y = s,
			b =
				_ <= 1
					? t(`lootbox.open`)
					: _ > h5
						? t(`lootbox.openCapped`, { n: h5 })
						: t(`lootbox.openAll`, { n: _ }),
			ee = () => We.userRequest(`/unbox`, {}).then(C8e),
			te = async () => {
				if (!(v || _ <= 0 || y)) {
					l(`opening`), i(), Vt.medium();
					try {
						let [e] = await Promise.all([ee(), y8e(_8e)]);
						if (!g.current) return;
						d(e), l(`reveal`), Vt.strong(), o();
					} catch {
						if (!g.current) return;
						$t({
							title: t(`lootbox.failOpen`),
							status: `error`,
							position: `bottom-right`,
						}),
							l(`idle`);
					}
				}
			},
			ne = async () => {
				let e = Math.min(_, h5);
				if (v || e <= 0 || y) return;
				l(`openingAll`), h(e), i(), Vt.medium();
				let n = [],
					r = !1,
					a = (async () => {
						for (let t = 0; t < e; t++) n.push(await ee());
					})().catch(() => {
						r = !0;
					});
				if ((await Promise.all([a, y8e(v8e)]), g.current)) {
					if (
						(r &&
							$t({
								title: n.length
									? t(`lootbox.someFailed`)
									: t(`lootbox.failOpenMany`),
								status: n.length ? `warning` : `error`,
								position: `bottom-right`,
							}),
						!n.length)
					) {
						l(`idle`);
						return;
					}
					p(n), l(`revealAll`), Vt.strong(), o();
				}
			},
			re = () => {
				d(null), p([]), l(`idle`);
			},
			x = t(
				c === `reveal` || c === `revealAll`
					? `lootbox.titleOpened`
					: `lootbox.titleOpen`,
			);
		return (0, K.jsxs)(M6, {
			isOpen: e.isOpen,
			onClose: e.onClose,
			size: c === `revealAll` ? `2xl` : `lg`,
			title: x,
			bodyProps: { mb: 4 },
			children: [
				(0, K.jsx)(`style`, { children: A8e }),
				c === `idle` &&
					(0, K.jsxs)(O, {
						gap: 5,
						py: 2,
						children: [
							(0, K.jsxs)(C, {
								position: `relative`,
								w: `11em`,
								h: `11em`,
								display: `flex`,
								alignItems: `center`,
								justifyContent: `center`,
								children: [
									(0, K.jsx)(g5, { color: `#ffd66e`, opacity: 0.22, spin: 26 }),
									(0, K.jsx)(nw, {
										src: g8e,
										w: `8.5em`,
										h: `8.5em`,
										css: { imageRendering: `pixelated` },
										style: { animation: `lc-floaty 3.2s ease-in-out infinite` },
										draggable: !1,
									}),
								],
							}),
							(0, K.jsx)(w, {
								fontSize: `md`,
								color: `whiteAlpha.800`,
								children:
									_ > 0
										? t(_ === 1 ? `lootbox.toOpenOne` : `lootbox.toOpenMany`, {
												n: _.toLocaleString(),
											})
										: t(`lootbox.noneLeft`),
							}),
							(0, K.jsxs)(q, {
								gap: 3,
								children: [
									(0, K.jsx)(Wr, {
										colorScheme: `green`,
										w: `auto`,
										px: 6,
										onClick: te,
										disabled: _ <= 0 || y,
										tooltip: y
											? `Create a free account to unlock this — your progress carries over.`
											: void 0,
										children: t(`lootbox.open`),
									}),
									_ > 1 &&
										(0, K.jsx)(Wr, {
											w: `auto`,
											px: 6,
											onClick: ne,
											disabled: y,
											tooltip: y
												? `Create a free account to unlock this — your progress carries over.`
												: void 0,
											children: b,
										}),
								],
							}),
						],
					}),
				c === `opening` &&
					(0, K.jsx)(GC, {
						py: 4,
						children: (0, K.jsx)(k8e, { images: n, frame: r }),
					}),
				c === `openingAll` &&
					(0, K.jsx)(GC, {
						py: 4,
						children: (0, K.jsx)(k8e, {
							images: n,
							frame: r,
							caption: t(`lootbox.opening`, { n: m.toLocaleString() }),
						}),
					}),
				c === `reveal` &&
					u &&
					(0, K.jsxs)(O, {
						gap: 5,
						py: 2,
						children: [
							(0, K.jsx)(O8e, { reveal: u, big: !0 }),
							(0, K.jsxs)(q, {
								gap: 3,
								children: [
									_ > 0 &&
										(0, K.jsx)(Wr, {
											colorScheme: `green`,
											w: `auto`,
											px: 6,
											onClick: te,
											disabled: y,
											tooltip: y
												? `Create a free account to unlock this — your progress carries over.`
												: void 0,
											children: t(`lootbox.openAnother`),
										}),
									(0, K.jsx)(Wr, {
										w: `auto`,
										px: 6,
										onClick: re,
										children: t(`lootbox.done`),
									}),
								],
							}),
						],
					}),
				c === `revealAll` &&
					(0, K.jsxs)(O, {
						gap: 4,
						py: 2,
						w: `full`,
						children: [
							(() => {
								let e = f.filter((e) => e.res.isDuplicate).length,
									n = f.length - e;
								return (0, K.jsxs)(w, {
									fontSize: `md`,
									color: `whiteAlpha.800`,
									textAlign: `center`,
									children: [
										t(`lootbox.summary`, { n: f.length }),
										n > 0 && ` · ${t(`lootbox.summaryNew`, { n })}`,
										e > 0 &&
											` · ${t(`lootbox.summaryDupes`, { n: e, coins: (e * 2e3).toLocaleString() })}`,
									],
								});
							})(),
							(0, K.jsx)(C, {
								w: `full`,
								maxH: `22em`,
								overflowY: `auto`,
								px: 1,
								children: (0, K.jsx)(yw, {
									minChildWidth: `6.4em`,
									gap: `0.9em`,
									justifyItems: `center`,
									children: f.map((e, t) =>
										(0, K.jsx)(O8e, { reveal: e, big: !1, index: t }, t),
									),
								}),
							}),
							(0, K.jsxs)(q, {
								gap: 3,
								children: [
									_ > 0 &&
										(0, K.jsx)(Wr, {
											colorScheme: `green`,
											w: `auto`,
											px: 6,
											onClick: ne,
											disabled: y,
											tooltip: y
												? `Create a free account to unlock this — your progress carries over.`
												: void 0,
											children: b,
										}),
									(0, K.jsx)(Wr, {
										w: `auto`,
										px: 6,
										onClick: re,
										children: t(`lootbox.done`),
									}),
								],
							}),
						],
					}),
			],
		});
	};
function M8e(e) {
	let [t, n] = (0, k.useState)(e);
	return (
		(0, k.useEffect)(() => {
			e && n(e);
		}, [e]),
		t
	);
}
function N8e(e) {
	let t = Math.max(0, Math.ceil(e / 1e3));
	return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
}
function P8e(e) {
	let [t, n] = (0, k.useState)(() => Date.now());
	return (
		(0, k.useEffect)(() => {
			if (!e) return;
			n(Date.now());
			let t = setInterval(() => n(Date.now()), 1e3);
			return () => clearInterval(t);
		}, [e]),
		t
	);
}
function F8e() {
	let { profile: e } = (0, k.useContext)(yQ),
		t = !!e?.verified && e.isGuest !== !0,
		n = P8e(t && hZ.offer != null);
	return { offer: t ? hZ.current(n) : null, now: n };
}
function I8e() {
	let e = (0, k.useContext)(Jj);
	return (t) => {
		(e.info.statusModal = null),
			e.constructor.maybeAutoFullscreen?.(),
			e.connect(t);
	};
}
var L8e = L2(function () {
		let { offer: e, now: t } = F8e(),
			n = I8e();
		return e
			? (0, K.jsxs)(Wr, {
					colorScheme: `green`,
					w: `full`,
					mt: `1em`,
					onClick: () => n(e.serverId),
					children: [
						`Rejoin `,
						gZ(e.category),
						` (`,
						N8e(e.expiresAt - t),
						`)`,
					],
				})
			: null;
	}),
	R8e = L2(function () {
		let { offer: e, now: t } = F8e(),
			n = I8e();
		if (!e) return null;
		let r = gZ(e.category);
		return (0, K.jsx)(C, {
			"data-testid": `rejoin-match-banner`,
			w: `full`,
			mb: `1em`,
			p: `0.7em`,
			borderRadius: 8,
			bg: `rgba(20, 120, 60, 0.55)`,
			border: `2px solid`,
			borderStyle: `solid`,
			borderColor: `rgba(126, 217, 87, 0.8)`,
			children: (0, K.jsxs)(q, {
				gap: `0.8em`,
				align: `center`,
				children: [
					(0, K.jsxs)(O, {
						align: `stretch`,
						gap: `0.1em`,
						flex: 1,
						minW: 0,
						children: [
							(0, K.jsxs)(w, {
								fontSize: D.small,
								lineHeight: 1.2,
								children: [`Your `, r, ` match is still going`],
							}),
							(0, K.jsxs)(w, {
								fontSize: D.tiny,
								color: `whiteAlpha.800`,
								lineHeight: 1.2,
								children: [
									`Your team is holding your spot for `,
									N8e(e.expiresAt - t),
								],
							}),
						],
					}),
					(0, K.jsx)(Wr, {
						colorScheme: `green`,
						flexShrink: 0,
						onClick: () => n(e.serverId),
						children: `Rejoin`,
					}),
					(0, K.jsx)(Wr, {
						variant: `ghost`,
						flexShrink: 0,
						"aria-label": `Dismiss`,
						onClick: () => hZ.clear(),
						children: (0, K.jsx)(r3, {}),
					}),
				],
			}),
		});
	}),
	z8e = L2(function () {
		let e = (0, k.useContext)(Jj),
			t = e.info.statusModal,
			n = M8e(t),
			r = () => {
				e.info.statusModal = null;
			},
			i = t?.retryJoinCode;
		return (0, K.jsxs)(M6, {
			isOpen: t != null,
			onClose: r,
			title: n?.title,
			children: [
				(0, K.jsx)(w, {
					whiteSpace: `pre-line`,
					textAlign: `center`,
					children: n?.message,
				}),
				i &&
					(0, K.jsx)(Wr, {
						colorScheme: `green`,
						w: `full`,
						mt: `1em`,
						onClick: () => {
							i &&
								((e.info.statusModal = null),
								aB.navigate(`/connecting/Joining server`),
								e.connectWithCode(i));
						},
						children: `Try again`,
					}),
				(0, K.jsx)(L8e, {}),
			],
		});
	});
function B8e() {
	let { unleash: e } = (0, k.useContext)(Jj),
		[t, n] = (0, k.useState)(() => e.hasFetchedFlags());
	return (
		(0, k.useEffect)(() => {
			if (e.hasFetchedFlags()) {
				n(!0);
				return;
			}
			let t = !0;
			return (
				e.whenFlagsFetched().then(() => {
					t && n(!0);
				}),
				() => {
					t = !1;
				}
			);
		}, [e]),
		t
	);
}
var V8e = 6,
	H8e = (e) => {
		let t = (0, k.useContext)(Jj),
			{ t: n } = Rw(),
			[r, i] = (0, k.useState)(``),
			[a, o] = (0, k.useState)(!1),
			s = r.length === V8e,
			c = () => {
				i(``), o(!1), e.onClose();
			};
		return (0, K.jsx)(m4, {
			isOpen: e.isOpen,
			onClose: c,
			icon: (0, K.jsx)(b3, {}),
			accent: `#ff9fd0`,
			title: n(`quicklaunch.invite.title`),
			subtitle: n(`quicklaunch.invite.subtitle`),
			children: (0, K.jsx)(`form`, {
				onSubmit: async (e) => {
					if ((e.preventDefault(), !(!s || a))) {
						o(!0);
						try {
							let { serverId: e, fallback: i } = await t.resolveInvite(r);
							if (e == null && i != null) {
								zi(`code_entered`),
									Ri({ source: `code`, code: r }),
									t.followInviteFallback(i),
									c();
								return;
							}
							if (e == null) {
								$t({
									title: n(`quicklaunch.invite.notFound`),
									status: `error`,
									position: `top-right`,
								}),
									o(!1);
								return;
							}
							zi(`code_entered`),
								Ri({ source: `code`, code: r }),
								t.connect(e),
								c();
						} catch (e) {
							$t({
								title: typeof e == `string` ? e : n(`quicklaunch.invite.error`),
								status: `error`,
								position: `top-right`,
							}),
								o(!1);
						}
					}
				},
				style: { width: `100%` },
				children: (0, K.jsxs)(O, {
					gap: 4,
					w: `full`,
					children: [
						(0, K.jsx)(j3, {
							value: r,
							onChange: (e) => i(e.target.value.toUpperCase()),
							placeholder: n(`quicklaunch.invite.placeholder`),
							inputProps: { autoCapitalize: `characters`, maxLength: V8e },
							style: {
								textAlign: `center`,
								letterSpacing: `0.5em`,
								paddingLeft: `0.5em`,
								fontSize: `1.8em`,
								fontWeight: 700,
							},
						}),
						(0, K.jsx)(Wr, {
							type: `submit`,
							colorScheme: `green`,
							w: `full`,
							disabled: !s,
							loading: a,
							rightIcon: (0, K.jsx)(v4, {}),
							children: n(`quicklaunch.invite.join`),
						}),
					],
				}),
			}),
		});
	},
	U8e = `/assets/survival-bloodmoon-CxR5vMKa.webp`,
	_5 = `/assets/survival-night-Cww-WaA9.webp`,
	v5 = `/assets/survival-sunset-BaAJSZWd.webp`,
	W8e = `1000px`,
	G8e = Lr(`5em`, `7em`, `7.2em`),
	K8e = Lr(`0`, `19em`, `24em`),
	q8e = `26em`,
	y5 = `#14b8a6`,
	b5 = `20,184,166`,
	x5 = ({ children: e, ...t }) =>
		(0, K.jsx)(C, {
			layerStyle: `acrylic`,
			border: `thick`,
			borderRadius: 10,
			...t,
			children: e,
		}),
	J8e = ({ children: e, ...t }) =>
		(0, K.jsx)(C, { w: `full`, maxW: W8e, mx: `auto`, ...t, children: e }),
	Y8e = { survival: { peaceful: U8, easy: v5, normal: _5, hard: U8e } },
	X8e = ({ image: e, accent: t, onPlay: n }) =>
		(0, K.jsxs)(C, {
			role: `button`,
			onClick: n,
			position: `relative`,
			overflow: `hidden`,
			w: `full`,
			h: [`5em`, `5.5em`, `6em`],
			border: `thick`,
			borderRadius: 8,
			cursor: `pointer`,
			backgroundImage: e ? `url("${e}")` : void 0,
			backgroundRepeat: `no-repeat`,
			backgroundPosition: `center`,
			backgroundSize: `cover`,
			bg: e ? void 0 : `surface.nested`,
			transition: `transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease`,
			css: {
				"&:hover": {
					transform: `translateY(-3px)`,
					borderColor: t,
					boxShadow: `0 0.6em 1.4em rgba(0,0,0,0.55)`,
				},
				"&:hover .qpArrow": { transform: `translateX(3px)`, background: t },
			},
			children: [
				(0, K.jsx)(C, {
					position: `absolute`,
					inset: 0,
					background: `linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0.3) 100%)`,
					pointerEvents: `none`,
				}),
				(0, K.jsxs)(q, {
					position: `absolute`,
					inset: 0,
					px: `0.9em`,
					justify: `space-between`,
					pointerEvents: `none`,
					children: [
						(0, K.jsxs)(q, {
							gap: `0.7em`,
							minW: 0,
							children: [
								(0, K.jsx)(C, {
									flexShrink: 0,
									w: `2.4em`,
									h: `2.4em`,
									display: `flex`,
									alignItems: `center`,
									justifyContent: `center`,
									bg: t,
									borderRadius: 6,
									css: { "& svg": { width: `1.3em`, height: `1.3em` } },
									children: (0, K.jsx)(b4, { color: `white` }),
								}),
								(0, K.jsxs)(O, {
									align: `start`,
									gap: `0.05em`,
									minW: 0,
									children: [
										(0, K.jsx)(w, {
											fontSize: D.body,
											fontWeight: 700,
											textTransform: `uppercase`,
											css: { textShadow: `0 2px 6px rgba(0,0,0,0.8)` },
											children: `Quick Play`,
										}),
										(0, K.jsx)(w, {
											fontSize: D.caption,
											color: `whiteAlpha.800`,
											lineClamp: 1,
											children: `Jump into the best available world`,
										}),
									],
								}),
							],
						}),
						(0, K.jsx)(C, {
							className: `qpArrow`,
							flexShrink: 0,
							w: `2em`,
							h: `2em`,
							display: `flex`,
							alignItems: `center`,
							justifyContent: `center`,
							bg: `whiteAlpha.300`,
							borderRadius: `full`,
							transition: `transform 0.18s ease, background 0.18s ease`,
							css: { "& svg": { width: `1.1em`, height: `1.1em` } },
							children: (0, K.jsx)(v4, { color: `white` }),
						}),
					],
				}),
			],
		}),
	Z8e = ({ minigameId: e, name: t, accent: n, onPlay: r }) => {
		let { servers: i } = k.useContext(yQ),
			a = i?.find((n) => n.category === e && n.worldName?.includes(t)),
			o = a?.playerCount ?? 0,
			s = a?.maxPlayers ?? 0,
			c = s > 0 ? o / s : 0,
			l = s > 0 && o >= s,
			u = l ? `#fca5a5` : o > 0 && c >= 0.6 && !l ? `#fbbf24` : `white`;
		return (0, K.jsxs)(q, {
			role: `button`,
			onClick: r,
			w: `full`,
			gap: `0.7em`,
			p: [`0.5em`, `0.6em`],
			bg: `surface.nested`,
			border: `medium`,
			borderRadius: 6,
			cursor: `pointer`,
			transition: `background 0.15s ease, border-color 0.15s ease, transform 0.15s ease`,
			css: {
				"&:hover": {
					background: `rgba(255,255,255,0.12)`,
					borderColor: n,
					transform: `translateY(-1px)`,
				},
				"&:hover .planetRowArrow": { opacity: 1 },
			},
			children: [
				(0, K.jsx)(C, {
					flexShrink: 0,
					w: `2em`,
					h: `2em`,
					display: `flex`,
					alignItems: `center`,
					justifyContent: `center`,
					bg: `rgba(0,0,0,0.35)`,
					border: `1px solid rgba(255,255,255,0.18)`,
					borderRadius: 4,
					css: { "& svg": { width: `1.05em`, height: `1.05em` } },
					children: (0, K.jsx)(E3, { color: n }),
				}),
				(0, K.jsx)(w, {
					flex: 1,
					minW: 0,
					fontSize: D.small,
					lineClamp: 1,
					children: t,
				}),
				s > 0 &&
					(0, K.jsxs)(q, {
						flexShrink: 0,
						gap: `0.3em`,
						color: u,
						fontSize: D.tiny,
						fontWeight: `bold`,
						css: { "& svg": { width: `0.9em`, height: `0.9em` } },
						children: [
							(0, K.jsx)(g3, {}),
							(0, K.jsxs)(w, { children: [o, `/`, s] }),
						],
					}),
				(0, K.jsx)(C, {
					className: `planetRowArrow`,
					flexShrink: 0,
					opacity: 0.45,
					transition: `opacity 0.15s ease`,
					css: { "& svg": { width: `0.85em`, height: `0.85em` } },
					children: (0, K.jsx)(v4, { color: `white` }),
				}),
			],
		});
	},
	Q8e = ({
		server: e,
		level: t,
		maxLevel: n,
		onPlay: r,
		disabledReason: i,
	}) => {
		let a = !!e.disabled || !!i,
			o = e.color ?? `#14b8a6`,
			s = (0, K.jsxs)(q, {
				role: a ? void 0 : `button`,
				w: `full`,
				gap: `0.8em`,
				p: `0.6em`,
				bg: `surface.nested`,
				border: `medium`,
				borderRadius: 8,
				cursor: a ? `not-allowed` : `pointer`,
				opacity: a ? 0.7 : 1,
				transition: `background 0.15s ease, border-color 0.15s ease, transform 0.15s ease`,
				css: a
					? { filter: `grayscale(0.5)` }
					: {
							"&:hover": {
								background: `rgba(255,255,255,0.12)`,
								borderColor: o,
								transform: `translateY(-1px)`,
							},
							"&:hover .parkourArrow": {
								opacity: 1,
								transform: `translateX(2px)`,
							},
						},
				onClick: () => {
					a || (Kr(), r());
				},
				children: [
					(0, K.jsx)(C, {
						flexShrink: 0,
						w: [`2.6em`, `3em`, `3.2em`],
						h: [`2.6em`, `3em`, `3.2em`],
						display: `flex`,
						alignItems: `center`,
						justifyContent: `center`,
						borderRadius: 6,
						bg: `${o}22`,
						border: `1px solid ${o}66`,
						css: { "& svg": { width: `1.25em`, height: `1.25em` } },
						children: (0, K.jsx)(I4, { color: o }),
					}),
					(0, K.jsxs)(O, {
						flex: 1,
						minW: 0,
						align: `start`,
						gap: `0.05em`,
						children: [
							(0, K.jsx)(w, {
								fontSize: D.body,
								fontWeight: 700,
								textTransform: `uppercase`,
								lineHeight: 1.05,
								lineClamp: 1,
								children: e.name,
							}),
							i
								? (0, K.jsx)(w, {
										fontSize: D.caption,
										color: `orange.300`,
										lineHeight: 1.15,
										lineClamp: 1,
										children: `🔒 Account required`,
									})
								: e.description &&
									(0, K.jsx)(w, {
										fontSize: D.caption,
										color: `whiteAlpha.700`,
										lineHeight: 1.2,
										children: e.description,
									}),
						],
					}),
					i
						? (0, K.jsx)(C, {
								flexShrink: 0,
								css: { "& svg": { width: `1.1em`, height: `1.1em` } },
								children: (0, K.jsx)(U4, { color: `#fbbf24` }),
							})
						: (0, K.jsxs)(q, {
								flexShrink: 0,
								gap: `0.6em`,
								children: [
									(0, K.jsx)(q, {
										gap: `0.18em`,
										children: Array.from({ length: n }).map((e, n) =>
											(0, K.jsx)(
												C,
												{
													w: `0.32em`,
													h: `1em`,
													borderRadius: `1px`,
													bg: n < t ? o : `rgba(255,255,255,0.28)`,
													css: n < t ? { boxShadow: `0 0 5px ${o}` } : void 0,
												},
												n,
											),
										),
									}),
									(0, K.jsx)(C, {
										className: `parkourArrow`,
										opacity: 0.5,
										transition: `opacity 0.15s ease, transform 0.15s ease`,
										css: { "& svg": { width: `0.85em`, height: `0.85em` } },
										children: (0, K.jsx)(v4, { color: `white` }),
									}),
								],
							}),
				],
			});
		return i
			? (0, K.jsx)(Pr, {
					label: i,
					hasArrow: !0,
					placement: `top`,
					children: s,
				})
			: s;
	},
	$8e = ({
		id: e,
		server: t,
		image: n,
		level: r,
		maxLevel: i,
		onSelect: a,
	}) => {
		let o = !!t.disabled,
			s = t.color ?? `#14b8a6`;
		return (0, K.jsxs)(q, {
			role: o ? void 0 : `button`,
			w: `full`,
			gap: `0.8em`,
			p: `0.6em`,
			bg: `surface.nested`,
			border: `medium`,
			borderRadius: 8,
			cursor: o ? `not-allowed` : `pointer`,
			opacity: o ? 0.7 : 1,
			transition: `background 0.15s ease, border-color 0.15s ease, transform 0.15s ease`,
			css: o
				? { filter: `grayscale(0.5)` }
				: {
						"&:hover": {
							background: `rgba(255,255,255,0.12)`,
							borderColor: s,
							transform: `translateY(-1px)`,
						},
					},
			onClick: () => {
				o || (Kr(), a(e));
			},
			children: [
				(0, K.jsx)(C, {
					flexShrink: 0,
					overflow: `hidden`,
					w: [`2.8em`, `3.2em`, `3.6em`],
					h: [`2.8em`, `3.2em`, `3.6em`],
					borderRadius: 6,
					border: `1px solid rgba(255,255,255,0.18)`,
					backgroundImage: n ? `url("${n}")` : void 0,
					backgroundRepeat: `no-repeat`,
					backgroundPosition: `center`,
					backgroundSize: `cover`,
					bg: n ? void 0 : `rgba(0,0,0,0.35)`,
				}),
				(0, K.jsxs)(O, {
					flex: 1,
					minW: 0,
					align: `start`,
					gap: `0.05em`,
					children: [
						(0, K.jsx)(w, {
							fontSize: D.body,
							fontWeight: 700,
							textTransform: `uppercase`,
							lineHeight: 1.05,
							lineClamp: 1,
							children: t.name,
						}),
						t.description &&
							(0, K.jsx)(w, {
								fontSize: D.caption,
								color: `whiteAlpha.700`,
								lineHeight: 1.15,
								lineClamp: 1,
								children: t.description,
							}),
					],
				}),
				o
					? (0, K.jsx)(C, {
							flexShrink: 0,
							bg: `rgba(0,0,0,0.6)`,
							border: `1px solid ${s}`,
							color: s,
							px: `0.5em`,
							py: `0.1em`,
							borderRadius: 4,
							fontSize: D.micro,
							fontWeight: 700,
							letterSpacing: `0.08em`,
							children: `SOON`,
						})
					: (0, K.jsxs)(q, {
							flexShrink: 0,
							gap: `0.6em`,
							children: [
								r != null &&
									i != null &&
									(0, K.jsx)(q, {
										gap: `0.18em`,
										children: Array.from({ length: i }).map((e, t) =>
											(0, K.jsx)(
												C,
												{
													w: `0.32em`,
													h: `1em`,
													borderRadius: `1px`,
													bg: t < r ? s : `rgba(255,255,255,0.28)`,
													css: t < r ? { boxShadow: `0 0 5px ${s}` } : void 0,
												},
												t,
											),
										),
									}),
								(0, K.jsx)(C, {
									opacity: 0.5,
									css: { "& svg": { width: `0.85em`, height: `0.85em` } },
									children: (0, K.jsx)(v4, { color: `white` }),
								}),
							],
						}),
			],
		});
	},
	S5 = (e) => {
		let t = () => {
				e.onClose();
			},
			n = k.useContext(Jj),
			{ servers: r, hasAccount: i, refreshServers: a } = k.useContext(yQ),
			[o, s] = k.useState(null),
			[c, l] = k.useState(``),
			u = g6(c, 500);
		k.useEffect(() => {
			e.isOpen && a();
		}, [e.isOpen]);
		let d = q8[e.minigame.id];
		k.useEffect(() => {
			e.isOpen || (s(null), l(``));
		}, [e.isOpen]);
		let f = e.minigame.variant ?? o,
			{ onSelectionChange: p } = e;
		if (
			(k.useEffect(() => {
				p?.(!!f);
			}, [p, f]),
			!d)
		)
			return null;
		let m = d.servers,
			h = f ? m[f] : null,
			g = !!h?.requiresAccount && !i,
			_ = h?.color ?? e.accent ?? `#14b8a6`,
			v =
				f && !g && !e.minigame.variant
					? `${e.minigame.displayName} (${h?.name})`
					: e.minigame.displayName,
			y = [];
		f &&
			(u == ``
				? ((y =
						m[f].maps?.filter((t) => {
							let n = r?.find(
								(n) =>
									n.category === e.minigame.id && n.worldName?.includes(J8[t]),
							);
							return n ? n.playerCount < n.maxPlayers - 4 : !1;
						}) || []),
					(y = y.sort((t, n) => {
						let i = r?.find(
								(n) =>
									n.category === e.minigame.id && n.worldName?.includes(J8[t]),
							),
							a = r?.find(
								(t) =>
									t.category === e.minigame.id && t.worldName?.includes(J8[n]),
							);
						return !i || !a ? 0 : a.playerCount - i.playerCount;
					})),
					(y = y.slice(0, 3)))
				: (y =
						m[f].maps?.filter((e) =>
							J8[e].toLowerCase().includes(u.toLowerCase()),
						) || []));
		let b = f
			? g
				? (0, K.jsxs)(O, {
						gap: `0.8em`,
						py: `1.5em`,
						px: `1em`,
						textAlign: `center`,
						children: [
							(0, K.jsx)(C, {
								flexShrink: 0,
								w: `3em`,
								h: `3em`,
								display: `flex`,
								alignItems: `center`,
								justifyContent: `center`,
								bg: `surface.nested`,
								border: `thick`,
								borderRadius: `full`,
								css: { "& svg": { width: `1.4em`, height: `1.4em` } },
								children: (0, K.jsx)(U4, { color: `#fbbf24` }),
							}),
							(0, K.jsx)(w, {
								fontSize: D.body,
								fontWeight: 700,
								children: `Account required`,
							}),
							(0, K.jsxs)(w, {
								fontSize: D.small,
								color: `whiteAlpha.800`,
								maxW: `22em`,
								children: [
									`You need an account to play `,
									h?.name,
									`. Create a free account to claim and build on your own plots!`,
								],
							}),
						],
					})
				: (0, K.jsxs)(O, {
						align: `stretch`,
						gap: `0.8em`,
						children: [
							(0, K.jsx)(X8e, {
								image: e.minigame.image,
								accent: _,
								onPlay: () => {
									Kr(),
										w6e({
											minigameId: e.minigame.id,
											catalogKey: e.minigame.catalogKey ?? e.minigame.id,
											variantKey: f,
											variantName: m[f].name ?? null,
											config: { ...m[f].config },
										}),
										t(),
										n.queue(e.minigame.id, { ...m[f].config });
								},
							}),
							(0, K.jsxs)(q, {
								gap: `0.6em`,
								align: `center`,
								color: `whiteAlpha.600`,
								pt: `0.1em`,
								children: [
									(0, K.jsx)(C, { flex: 1, h: `1px`, bg: `whiteAlpha.300` }),
									(0, K.jsx)(w, {
										fontSize: D.tiny,
										letterSpacing: `0.08em`,
										textTransform: `uppercase`,
										children: `or choose a world`,
									}),
									(0, K.jsx)(C, { flex: 1, h: `1px`, bg: `whiteAlpha.300` }),
								],
							}),
							(0, K.jsxs)(q, {
								gap: `0.6em`,
								w: `full`,
								children: [
									(0, K.jsx)(C, {
										flexShrink: 0,
										w: `2.2em`,
										h: `2.2em`,
										display: `flex`,
										alignItems: `center`,
										justifyContent: `center`,
										bg: `surface.nested`,
										border: `medium`,
										borderRadius: 6,
										css: { "& svg": { width: `1.05em`, height: `1.05em` } },
										children: (0, K.jsx)(T3, { color: `white` }),
									}),
									(0, K.jsx)(C, {
										flex: 1,
										children: (0, K.jsx)(j3, {
											placeholder: `Search worlds…`,
											onChange: (e) => l(e.target.value),
										}),
									}),
								],
							}),
							y.length > 0
								? (0, K.jsx)(O, {
										align: `stretch`,
										gap: `0.5em`,
										children: y.map((r) =>
											(0, K.jsx)(
												Z8e,
												{
													minigameId: e.minigame.id,
													name: J8[r],
													accent: _,
													onPlay: () => {
														Kr();
														let i = { ...m[f].config, map: r };
														x6e({
															minigameId: e.minigame.id,
															catalogKey:
																e.minigame.catalogKey ?? e.minigame.id,
															map: r,
															config: i,
															variantName: m[f].name ?? null,
														}),
															t(),
															n.queue(e.minigame.id, i);
													},
												},
												r,
											),
										),
									})
								: (0, K.jsxs)(O, {
										gap: `0.4em`,
										py: `1.4em`,
										color: `whiteAlpha.600`,
										textAlign: `center`,
										children: [
											(0, K.jsx)(C, {
												css: {
													"& svg": {
														width: `1.8em`,
														height: `1.8em`,
														opacity: 0.7,
													},
												},
												children: (0, K.jsx)(E3, { color: `white` }),
											}),
											(0, K.jsx)(w, {
												fontSize: D.small,
												children: c
													? `No worlds match your search.`
													: `No open worlds right now — hit Quick Play to start a fresh one.`,
											}),
										],
									}),
						],
					})
			: d.lobby
				? (0, K.jsx)(O, {
						align: `stretch`,
						gap: `0.5em`,
						children: Object.keys(m).map((t, n) =>
							(0, K.jsx)(
								$8e,
								{
									id: t,
									server: m[t],
									image: Y8e[e.minigame.id]?.[t],
									level: n + 1,
									maxLevel: Object.keys(m).length,
									onSelect: s,
								},
								t,
							),
						),
					})
				: (0, K.jsxs)(O, {
						align: `stretch`,
						gap: `0.6em`,
						children: [
							(0, K.jsxs)(q, {
								gap: `0.6em`,
								align: `center`,
								color: `whiteAlpha.600`,
								children: [
									(0, K.jsx)(w, {
										fontSize: D.tiny,
										letterSpacing: `0.08em`,
										textTransform: `uppercase`,
										whiteSpace: `nowrap`,
										children: `Choose a course`,
									}),
									(0, K.jsx)(C, { flex: 1, h: `1px`, bg: `whiteAlpha.300` }),
									(0, K.jsxs)(q, {
										flexShrink: 0,
										gap: `0.4em`,
										fontSize: D.micro,
										textTransform: `uppercase`,
										letterSpacing: `0.06em`,
										children: [
											(0, K.jsx)(w, { children: `Easy` }),
											(0, K.jsx)(C, {
												w: `3em`,
												h: `0.45em`,
												borderRadius: `full`,
												background: `linear-gradient(to right, #4CAF50, #FFC107, #E53935)`,
											}),
											(0, K.jsx)(w, { children: `Hard` }),
										],
									}),
								],
							}),
							Object.keys(m).map((r, a) => {
								let o = m[r],
									s =
										o.requiresAccount && !i
											? `You need an account to play ${o.name}. Create a free account to claim and build on your own plots!`
											: void 0;
								return (0, K.jsx)(
									Q8e,
									{
										server: o,
										level: a + 1,
										maxLevel: Object.keys(m).length,
										disabledReason: s,
										onPlay: () => {
											t(), n.queue(e.minigame.id, o.config);
										},
									},
									r,
								);
							}),
						],
					});
		return e.embedded
			? b
			: (0, K.jsxs)(p4, {
					isOpen: e.isOpen,
					onClose: t,
					isCentered: !0,
					size: `xl`,
					children: [
						(0, K.jsx)(s4, {}),
						(0, K.jsxs)(c4, {
							children: [
								(0, K.jsx)(l4, { fontSize: D.heading, children: v }),
								(0, K.jsx)(f4, {}),
								(0, K.jsx)(u4, {
									maxH: `70vh`,
									overflowY: `scroll`,
									children: b,
								}),
							],
						}),
					],
				});
	},
	e5e = `/assets/blitzbuild-Bm88Gz5x.webp`,
	t5e = `/assets/blitzbuild-CaYpLSqT.webp`,
	n5e = `/assets/blockhunt-BhRq9_rW.webp`,
	r5e = `/assets/blockhunt-BcpPsisg.webp`,
	i5e = `/assets/creative-CUckObd8.webp`,
	a5e = `/assets/duels-bridge-dzVf_SQs.webp`,
	o5e = `/assets/duels-bridge-DO9kF09z.webp`,
	s5e = `/assets/duels-DDkb_Vjf.webp`,
	c5e = `/assets/duels-B3Ovr_R6.webp`,
	l5e = `/assets/eggheist-REi23Fyx.webp`,
	u5e = `/assets/eggheist-B1wBqQXP.webp`,
	d5e = `/assets/eggwars-quads-BLp1TgK_.webp`,
	f5e = `/assets/eggwars-quads-B6hN-iD8.webp`,
	p5e = `/assets/eggwars-trios-DXKrQsSr.webp`,
	m5e = `/assets/eggwars-trios-DAt4zdm_.webp`,
	C5 = `/assets/eggwars-C8lYGw2Q.webp`,
	h5e = `/assets/eggwars-D4BmN1A1.webp`,
	g5e = `/assets/kitpvp-Dd2Hw4Vc.webp`,
	_5e = `/assets/kitpvp-Jnhj3Jk-.webp`,
	v5e = `/assets/murder-BzcgmOf5.webp`,
	y5e = `/assets/murder-B6zjNeFE.webp`,
	b5e = `/assets/oitq-CfTgH5gZ.webp`,
	x5e = `/assets/oitq-CF1pbK8p.webp`,
	S5e = `/assets/oneblock-OCTUS_3z.webp`,
	C5e = `/assets/parkour-hundred-fflXUQw7.webp`,
	w5e = `/assets/parkour-hundred-Bb2yV1Zt.webp`,
	T5e = `/assets/parkour-jump-Dpqqy4L8.webp`,
	E5e = `/assets/parkour-jump-DUhudDmH.webp`,
	D5e = `/assets/parkour-spiral-JeSizYBQ.webp`,
	O5e = `/assets/parkour-spiral-DOQUdCmE.webp`,
	k5e = `/assets/plots-CIWjpaoU.webp`,
	A5e = `/assets/plots-BMxIcbjx.webp`,
	j5e = `/assets/pvp-BXVB4Fcb.webp`,
	M5e = `/assets/pvp-CEMalY8U.webp`,
	N5e = `/assets/safari-XrLfDBM9.webp`,
	P5e = `/assets/safari-DSrIUISj.webp`,
	F5e = `/assets/skyblock-CxE5I5KG.webp`,
	I5e = `data:image/webp;base64,UklGRqwHAABXRUJQVlA4IKAHAABQTgCdASqAAlYBPpVKo00lpCMiINMYULASiWlu8mAeLeu8yn9F27YYPK82p2t8X9Fb2v+ZehXzaPO3h4f0Baaxmdy8uLjP79fCULnTHSgJiktsxgF0x0oCYpLbMYBdMdKAmKS2zGAXTHSgJiktsxgF0x0oCYpLbMYBdMdKAmKS2zGAXTHSgJiktsxgF0x0oCYpLbMYBdMdKAmKS2zGAXTHSgJiktsxgF0x0oCLicjr0qzY97tKAmKS2zGAXTHSgJiktsuUg1lB+uQHERWdWga0gGqIzRfq4wC6Y6UBMUltmMAumOdZYkaKD+FCiBeCyKgvMNmuu+7SdPs4oIfH5JbZjALpjpQExSW2YwCikEbTMfURHFgBznGEwr4LmqVokXGAXTHSgJiktsxgF0v4qiri9hab+3rXwNVAbuKYLiHy0ASWPJ4dKAmKS2zGAXTHSgJdudRDj9z2I4V3zY+g73xSW2YwC6Y6UBMUlkb+RO+rMJ9radM3DAk0KA3dXWw/0gdQc+wUC0+17vhY/rqjQRcYBdMdKAmKS2zGAUaRTuUPkNKV+FgN9OMvdOAupsEst3dOVLX+vgvVBcTvfFJbZjALpjpFpsZFDtw6NjlvN3u+Uj+WvxSW2YwC6Y6UBMUlthvdPkNlSXg5cdkuyNod4f/zi50x0oCYpLbMYBdMdKAmKTG43wj2Yhgc17SW2YwC6Y6UBMUltmMAumOlATFJbZjALpjpQExSW2YwC6Y6UBMUltmMAumOlATFJbZjALpjpQExSW2YwC6Y6UBMUltmMAumOlATFJbZjALpjpQExSW2YwC6Y6UBMUltmMAumOlATFJbZjALpjpQExSWQAD+/v/fsOlu8PtV6D5kwAAAAAAAAAAqoSGXo8ku9lET8VNxtQDGmA+N9WJmvRVm1nLuSTZTScyjD1KOle94K6aTunWy9yMr11YrmhT9AGFwAjwCS4iMEb6N8KtXVVosw8j6hQnbYMqVt+hlyF4vShAr2EHuTkW4pYxluFt2CbBX+ZNOAtSQzNGJ+JeQY9Cm809dplR2YgfWAI0MWef7EnLkwWXXtaOm3Lpcp/g3kw/uGCMB7HBNy/QOH+4T8uzEv76xZm9Vt+CIJwmWysPJLtBDNHRxotsf7/rBdWik+x3Fo7JBssLz/qEtzWtzytuPdRIQZbqCCgqxOyALQ9Mb3tOApn9ZQuyZB0ZjKFJf6H3LPNSh+VGYDID6RkSX3t6T19/7KvxidXbndN7LAg5hOMy2Bfy9nFwafYGCO6tbYBbogKbsfVC90qAsBcuDfWHfp13R2oRweR+rWjLi0qPlnTgekBF1Uu1/FAEkrPwJ3r7nykmWOe6soz2mGMZ54ltct/olUPtsDU+B+2+B3fAW8lr3Oi5p2gh789/tUk1Ocw3QKSqJ+rhRyx3XjvyJ3Xdg7PgheGRQg1fYCW32wd92ubOPVNtE2Ssv5aiWr8lfp7ra4cI4Brnf3F4TX+FrooRDeakYWjg5FZNmYGRYnZo4kZOkVhRWzR9gOq/jVWJo7Zvj24H4d2mUvs1616dOCmtGIgDyrKKZh0Nub23P9bIIWiUdEx5CiF+Wad5W3rp9LFpRURB74+ieOOs2O2jbNroG1hFWssph+5Eak+qwagHwn2wJqt4YnOAy8ZhTL5CCEAUpwjLEVANs0SZiNUeIzsLZouCB0kQDT/bznqIuL/yMJQYHwKPqkkz/Lbu23rAmf04MdvVT3ELFMDiKSiRqneUvaP4yzj1Lej7IiaXsAI7R8kmDAmNWJBHegC3Mv+2VD4zCS7q7+yqrzE8Cg0O+dnkE1Yc5bp0VXjUQYRlyGDclRkZmxqbkwv3/c8PgWq9yuxaIQQgKO4WTmpEjxn7oI/u6+Jh6exdztfAdPXNOtkMT8UnM10WfBEjpI3Eulj3DdjwPsbKPjAOG7I74hlNZl0b4r1lNOzgTc3oBLHBmoYeIACS8CzIAhLl1NHpOae03I2+GWyse7FK1R8/nY8Tae/YMgV4loklab+V9qNuPGoZwq8KAPNLWDZ/GLoZ0e0KTzHpJO9phtNU99kVPirSQDRlGD1+ubV8Lty5LjKOWnJgWrG9kE2a0HA01i1pGwzKu3Aoi6qZy+w3nznMm0MRasVUlWgnj5evaYwArgSek5qJUqZvSx1Uf9WHrhrwiEwY79ViI5n8ivhBKPDAh04+zQEIvq+2YftffxdYDIH5sKqOBJg7bnZoBc+RMyUHej2wewP1IoE72y78/MFBNqZZxWbmD3IPbJZmebFzSbVAo9TVlwGTeZ4Ew6TyKqtGRuilcdBQLpd7NiA42Q1fAkRALc2MNap2trXkqd9JJOje6QzFCpI5nCAAEnvfeMC5CohDZuxZkTGC/Ud2YoCxQVmSJghk2xC2e+JS0oxdks/YEAoE3P9iG3qaGq/uebPbRO0214F7hldnDdn4gBGwjFfiqQmJPrENEuLBhxBL6cM/Ye1uSjeA9dA7tmsa0lns/pIsCLOrIp1+wwl5YldopmpMqqPTgrRr5zy8PnJyB86NqPOLkCOjONaow4a2fHL9jgr3pLMdq0r6BP/7ONLLaMAAB/gkXedXYULz8Qi5HaLoAAAAAAAAAAAAAAA==`,
	L5e = `/assets/skyblock2-CvpNI8mV.webp`,
	R5e = `/assets/skywars-BPDhqFhK.webp`,
	z5e = `/assets/skywars-paUYiE4c.webp`,
	B5e = `/assets/spleef-CgnHYX5F.webp`,
	V5e = `/assets/spleef-BSY25-iK.webp`,
	w5 = `/assets/superflat-VDr0gVde.webp`,
	H5e = `/assets/superflat-BujBMfMr.webp`,
	U5e = `/assets/survival-bloodmoon-C-0N8k0T.webp`,
	W5e = `/assets/survival-night-C87kJo1I.webp`,
	G5e = `/assets/survival-sunset-BlUQRqIk.webp`,
	K5e = `/assets/survival-DyfgAAwQ.webp`,
	q5e = {
		[e5e]: t5e,
		[n5e]: r5e,
		[B8]: i5e,
		[a5e]: o5e,
		[s5e]: c5e,
		[l5e]: u5e,
		[d5e]: f5e,
		[p5e]: m5e,
		[C5]: h5e,
		[g5e]: _5e,
		[v5e]: y5e,
		[b5e]: x5e,
		[V8]: S5e,
		[C5e]: w5e,
		[T5e]: E5e,
		[D5e]: O5e,
		[k5e]: A5e,
		[j5e]: M5e,
		[N5e]: P5e,
		[F5e]: I5e,
		[H8]: L5e,
		[R5e]: z5e,
		[B5e]: V5e,
		[w5]: H5e,
		[U8e]: U5e,
		[_5]: W5e,
		[v5]: G5e,
		[U8]: K5e,
	};
function J5e(e) {
	return q5e[e] ?? e;
}
var Y5e = new Map();
function X5e(e) {
	if (!e || Y5e.has(e) || typeof Image > `u`) return;
	let t = new Image();
	(t.decoding = `async`), (t.src = e), Y5e.set(e, t);
}
var Z5e = `titlePinsV1`,
	T5 = (e) => (e.kind === `mode` ? `mode:${e.key}` : `planet:${e.planetId}`);
function Q5e(e) {
	if (!e || typeof e != `object`) return !1;
	let t = e;
	return t.kind === `mode`
		? typeof t.key == `string` && t.key.length > 0
		: t.kind === `planet`
			? typeof t.planetId == `number` &&
				Number.isFinite(t.planetId) &&
				!!t.planet &&
				typeof t.planet == `object`
			: !1;
}
function $5e() {
	try {
		let e = localStorage.getItem(Z5e);
		if (!e) return [];
		let t = JSON.parse(e);
		if (!Array.isArray(t)) return [];
		let n = new Set(),
			r = [];
		for (let e of t) !Q5e(e) || n.has(T5(e)) || (n.add(T5(e)), r.push(e));
		return r.slice(0, 16);
	} catch {
		return [];
	}
}
var E5 = null,
	D5 = new Set();
function O5() {
	return (E5 ??= $5e()), E5;
}
function e7e(e) {
	E5 = e;
	try {
		localStorage.setItem(Z5e, JSON.stringify(e));
	} catch {}
	for (let e of D5) e();
}
function t7e(e) {
	return O5().some((t) => T5(t) === e);
}
function n7e(e) {
	let t = T5(e),
		n = O5();
	return n.some((e) => T5(e) === t)
		? (e7e(n.filter((e) => T5(e) !== t)),
			sM(e.kind === `mode` ? `unpin_mode` : `unpin_planet`),
			!1)
		: (e7e([...n, e].slice(-16)),
			sM(e.kind === `mode` ? `pin_mode` : `pin_planet`),
			!0);
}
function r7e(e, t) {
	let n = n7e(e);
	return (
		$t({
			status: `info`,
			position: `top-right`,
			duration: 2e3,
			title: Be.t(n ? `title.pin.pinned` : `title.pin.unpinned`, { name: t }),
		}),
		n
	);
}
function i7e(e) {
	return {
		worldName: e.worldName,
		ownerUsername: e.ownerUsername,
		ownerRank: e.ownerRank,
		splashArtUrl: e.splashArtUrl,
		worldType: e.worldType,
		gameMode: e.gameMode,
		alwaysStayOn: e.alwaysStayOn ?? null,
	};
}
function a7e(e) {
	return D5.add(e), () => D5.delete(e);
}
var o7e = k.useSyncExternalStore;
function s7e() {
	return o7e(a7e, O5);
}
var c7e = 500,
	l7e = 10,
	k5 = 800;
function u7e(e) {
	let t = k.useRef(null),
		n = k.useRef(null),
		r = k.useRef(0),
		i = k.useRef(e);
	(i.current = e), k.useEffect(() => () => a(), []);
	function a() {
		t.current && clearTimeout(t.current), (t.current = null);
	}
	function o() {
		let e = Date.now();
		if (!(e - r.current < k5)) {
			(r.current = e), n.current && d7e();
			try {
				navigator.vibrate?.(15);
			} catch {}
			i.current?.();
		}
	}
	if (e)
		return {
			onContextMenu: (e) => {
				e.preventDefault(), a(), o();
			},
			onTouchStart: (e) => {
				let r = e.touches[0];
				if (!r || e.touches.length > 1) return a();
				(n.current = { x: r.clientX, y: r.clientY }),
					a(),
					(t.current = setTimeout(() => {
						(t.current = null), o();
					}, c7e));
			},
			onTouchMove: (e) => {
				let t = e.touches[0];
				!t ||
					!n.current ||
					(Math.hypot(t.clientX - n.current.x, t.clientY - n.current.y) > l7e &&
						a());
			},
			onTouchEnd: () => {
				a(), (n.current = null);
			},
			onTouchCancel: () => {
				a(), (n.current = null);
			},
			onClickCapture: (e) => {
				Date.now() - r.current < k5 &&
					(e.preventDefault(), e.stopPropagation());
			},
		};
}
function d7e() {
	let e = (e) => {
			e.preventDefault(), e.stopPropagation(), t();
		},
		t = () => {
			window.removeEventListener(`click`, e, !0), clearTimeout(n);
		},
		n = setTimeout(t, k5);
	window.addEventListener(`click`, e, !0);
}
var f7e = {
		WebkitTouchCallout: `none`,
		WebkitUserSelect: `none`,
		userSelect: `none`,
	},
	p7e = ({ icon: e, value: t }) =>
		(0, K.jsxs)(q, {
			gap: `0.3em`,
			bg: `rgba(0,0,0,0.6)`,
			color: `white`,
			border: `1px solid rgba(255,255,255,0.25)`,
			px: `0.45em`,
			py: `0.05em`,
			fontSize: D.tiny,
			fontWeight: `bold`,
			css: { "& svg": { width: `0.9em`, height: `0.9em` } },
			children: [e, (0, K.jsx)(w, { children: t })],
		}),
	m7e = () =>
		(0, K.jsx)(q, {
			bg: `rgba(0,0,0,0.6)`,
			color: `#f2c84b`,
			border: `1px solid rgba(242, 200, 75, 0.7)`,
			px: `0.3em`,
			py: `0.15em`,
			fontSize: D.tiny,
			css: { "& svg": { width: `0.9em`, height: `0.9em` } },
			children: (0, K.jsx)(n3, {}),
		}),
	A5 = ({
		name: e,
		image: t,
		description: n,
		badges: r,
		playerCount: i,
		plays: a,
		variant: o = `grid`,
		short: s = !1,
		href: c,
		onClick: l,
		pinned: u,
		onTogglePin: d,
	}) => {
		let { t: f } = Rw(),
			p = J5e(t),
			m = o === `featured`,
			h = u7e(d);
		X5e(p);
		let g = (e) => {
				(c && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) ||
					(c && e.preventDefault(), l());
			},
			_ = (0, K.jsxs)(C, {
				...(c ? { as: `a`, href: c } : { role: `button` }),
				className: `titleTile`,
				onClick: g,
				...h,
				display: `block`,
				textDecoration: `none`,
				color: `inherit`,
				position: `relative`,
				overflow: `hidden`,
				w: `full`,
				h: m
					? [`9em`, `10em`, `11em`]
					: s
						? [`3.75em`, `4.25em`, `4.75em`]
						: [`7.5em`, `8.5em`, `9.5em`],
				border: m ? void 0 : `thick`,
				borderRadius: 8,
				cursor: `pointer`,
				backgroundColor: `#1b1e24`,
				transition: `transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease`,
				css: {
					...(h ? f7e : {}),
					"&:hover": {
						transform: `translateY(-3px)`,
						borderColor: y5,
						boxShadow: `0 0.6em 1.4em rgba(0,0,0,0.55)`,
						zIndex: 1,
					},
					"&:hover .modeCardScrim": {
						background: `linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.05) 100%)`,
					},
				},
				children: [
					(0, K.jsx)(`img`, {
						src: p,
						alt: ``,
						loading: m ? `eager` : `lazy`,
						decoding: `async`,
						style: {
							position: `absolute`,
							inset: 0,
							width: `100%`,
							height: `100%`,
							objectFit: `cover`,
							objectPosition: `center`,
						},
					}),
					(0, K.jsx)(C, {
						className: `modeCardScrim`,
						position: `absolute`,
						inset: 0,
						background: `linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.15) 100%)`,
						transition: `background 0.18s ease`,
						pointerEvents: `none`,
					}),
					m &&
						(0, K.jsx)(C, {
							position: `absolute`,
							inset: 0,
							borderRadius: 8,
							pointerEvents: `none`,
							zIndex: 1,
							css: {
								padding: `var(--featured-ring-w, 3px)`,
								background: `conic-gradient(from var(--featured-ring-angle), #c9a24a 0deg, #fff1c4 40deg, #c9a24a 120deg, #c9a24a 360deg)`,
								WebkitMask: `linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)`,
								WebkitMaskComposite: `xor`,
								mask: `linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)`,
								maskComposite: `exclude`,
								animation: `featured-ring-spin 6s linear infinite`,
							},
						}),
					r &&
						r.length > 0 &&
						(0, K.jsx)(O, {
							position: `absolute`,
							top: `0.6em`,
							left: `0.6em`,
							align: `flex-start`,
							gap: `0.35em`,
							pointerEvents: `none`,
							children: r.map((e) =>
								(0, K.jsx)(
									C,
									{
										bg: e.bg,
										color: `white`,
										px: `0.6em`,
										py: `0.2em`,
										borderRadius: 4,
										fontSize: D.micro,
										fontWeight: `bold`,
										letterSpacing: `0.05em`,
										textTransform: `uppercase`,
										boxShadow: `0 2px 6px rgba(0,0,0,0.45)`,
										children: f(e.label, { defaultValue: e.label }),
									},
									e.label,
								),
							),
						}),
					(i != null || a != null || u) &&
						(0, K.jsxs)(q, {
							position: `absolute`,
							top: `0.4em`,
							right: `0.4em`,
							align: `center`,
							gap: `0.25em`,
							pointerEvents: `none`,
							children: [
								u && (0, K.jsx)(m7e, {}),
								i != null &&
									(0, K.jsx)(p7e, { icon: (0, K.jsx)(g3, {}), value: i }),
								a != null &&
									(0, K.jsx)(p7e, { icon: (0, K.jsx)(N4, {}), value: n5(a) }),
							],
						}),
					(0, K.jsxs)(O, {
						className: `titleTileLabel`,
						position: `absolute`,
						left: 0,
						right: 0,
						bottom: 0,
						align: `stretch`,
						gap: `0.15em`,
						p: m ? `0.9em` : `0.6em`,
						pointerEvents: `none`,
						children: [
							(0, K.jsx)(w, {
								fontSize: m ? D.subheading : D.small,
								lineHeight: 1.05,
								textTransform: `uppercase`,
								css: { textShadow: `0 2px 6px rgba(0,0,0,0.8)` },
								children: e,
							}),
							m &&
								n &&
								(0, K.jsx)(w, {
									fontSize: D.caption,
									color: `whiteAlpha.800`,
									lineClamp: 2,
									lineHeight: 1.1,
									children: n,
								}),
						],
					}),
				],
			});
		return !m && n
			? (0, K.jsx)(Pr, {
					label: n,
					placement: `top`,
					openDelay: 300,
					children: _,
				})
			: _;
	},
	j5 = {
		short: [`3.75em`, `4.25em`, `4.75em`],
		full: [`7.5em`, `8.5em`, `9.5em`],
	},
	M5 = k.memo(
		({
			server: e,
			short: t = !1,
			onClick: n,
			presence: r,
			friendBadge: i,
			friendNames: a,
			recent: o,
			tag: s,
			joinSource: c,
		}) => {
			let l = (0, k.useContext)(Jj);
			s7e();
			let u = e.planetId,
				d = u != null && t7e(`planet:${u}`),
				f = u7e(
					u == null
						? void 0
						: () =>
								r7e(
									{ kind: `planet`, planetId: u, planet: i7e(e) },
									Yt(e.worldName ?? ``),
								),
				),
				[p, m] = (0, k.useState)(!1),
				h = e.splashArtUrl && !p ? e.splashArtUrl : i5(e),
				{ isFull: g, isBusy: _, color: v } = a5(e.playerCount, e.maxPlayers),
				y =
					i && a && a.length > 0
						? (0, K.jsxs)(O, {
								align: `flex-start`,
								gap: `0.1em`,
								children: [
									(0, K.jsx)(w, {
										fontSize: D.tiny,
										fontWeight: `bold`,
										color: i.online ? `#7ed957` : `#5aa8ff`,
										children: i.online
											? `Friends playing now`
											: `Friends who play here`,
									}),
									a.map((e) =>
										(0, K.jsx)(w, { fontSize: D.tiny, children: e }, e),
									),
								],
							})
						: null,
				b = (0, K.jsxs)(C, {
					role: `button`,
					className: `group titleTile`,
					onClick: n ?? (() => o5(l, e, c)),
					...f,
					position: `relative`,
					overflow: `hidden`,
					w: `full`,
					h: t ? j5.short : j5.full,
					border: `thick`,
					borderRadius: 8,
					cursor: `pointer`,
					backgroundImage: `url("${h}")`,
					backgroundRepeat: `no-repeat`,
					backgroundPosition: `center`,
					backgroundSize: `cover`,
					backgroundClip: `padding-box`,
					transition: `transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease`,
					css: {
						...(f ? f7e : {}),
						"&:hover": {
							transform: `translateY(-3px)`,
							borderColor: `#14b8a6`,
							boxShadow: `0 0.6em 1.4em rgba(0,0,0,0.55)`,
							zIndex: 1,
						},
						"&:hover .planetTileScrim": {
							background: `linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.4) 65%, rgba(0,0,0,0.1) 100%)`,
						},
					},
					children: [
						e.splashArtUrl &&
							!p &&
							(0, K.jsx)(`img`, {
								src: e.splashArtUrl,
								alt: ``,
								style: { display: `none` },
								onError: () => m(!0),
							}),
						(0, K.jsx)(C, {
							className: `planetTileScrim`,
							position: `absolute`,
							inset: 0,
							background: `linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.15) 100%)`,
							transition: `background 0.18s ease`,
							pointerEvents: `none`,
						}),
						(0, K.jsx)(C, {
							className: `titleTileLabel`,
							position: `absolute`,
							left: 0,
							right: 0,
							bottom: 0,
							px: `0.6em`,
							py: `0.5em`,
							pointerEvents: `none`,
							children: (0, K.jsx)(w, {
								fontWeight: `bold`,
								fontSize: D.small,
								lineHeight: `1.2`,
								lineClamp: t ? 1 : 2,
								wordBreak: `break-word`,
								_groupHover: { WebkitLineClamp: `unset` },
								css: { textShadow: `0 2px 6px rgba(0,0,0,0.8)` },
								children: (0, K.jsx)(Pt, {
									data: e.worldName ?? ``,
									fontWeight: `bold`,
								}),
							}),
						}),
						r &&
							(0, K.jsxs)(q, {
								position: `absolute`,
								top: `0.4em`,
								left: `0.4em`,
								gap: `0.3em`,
								bg: `rgba(0,0,0,0.6)`,
								color: r === `online` ? `#7ed957` : `#9ca3af`,
								border: `1px solid ${r === `online` ? `rgba(126, 217, 87, 0.6)` : `rgba(255,255,255,0.2)`}`,
								px: `0.45em`,
								py: `0.05em`,
								fontSize: D.tiny,
								fontWeight: `bold`,
								pointerEvents: `none`,
								children: [
									(0, K.jsx)(C, {
										w: `0.5em`,
										h: `0.5em`,
										borderRadius: `full`,
										bg: r === `online` ? `#7ed957` : `#9ca3af`,
									}),
									(0, K.jsx)(w, {
										children: r === `online` ? `ONLINE` : `OFFLINE`,
									}),
								],
							}),
						i &&
							i.count > 0 &&
							(0, K.jsxs)(q, {
								position: `absolute`,
								top: `0.4em`,
								left: `0.4em`,
								gap: `0.3em`,
								bg: `rgba(0,0,0,0.6)`,
								color: i.online ? `#7ed957` : `#5aa8ff`,
								border: `1px solid ${i.online ? `rgba(126, 217, 87, 0.6)` : `rgba(90, 168, 255, 0.5)`}`,
								px: `0.45em`,
								py: `0.05em`,
								fontSize: D.tiny,
								fontWeight: `bold`,
								pointerEvents: `none`,
								css: { "& svg": { width: `0.9em`, height: `0.9em` } },
								children: [
									i.online &&
										(0, K.jsx)(C, {
											w: `0.5em`,
											h: `0.5em`,
											borderRadius: `full`,
											bg: `#7ed957`,
										}),
									(0, K.jsx)(g3, {}),
									(0, K.jsx)(w, { children: i.count }),
								],
							}),
						o &&
							!r &&
							!i &&
							(0, K.jsx)(q, {
								position: `absolute`,
								top: `0.4em`,
								left: `0.4em`,
								gap: `0.3em`,
								bg: `rgba(0,0,0,0.6)`,
								color: `#9ca3af`,
								border: `1px solid rgba(255,255,255,0.2)`,
								px: `0.35em`,
								py: `0.15em`,
								fontSize: D.tiny,
								fontWeight: `bold`,
								pointerEvents: `none`,
								css: { "& svg": { width: `0.85em`, height: `0.85em` } },
								children: (0, K.jsx)(p3, {}),
							}),
						s &&
							!r &&
							!i &&
							!o &&
							(0, K.jsx)(q, {
								position: `absolute`,
								top: `0.4em`,
								left: `0.4em`,
								bg: `rgba(0,0,0,0.6)`,
								color: `#5eead4`,
								border: `1px solid rgba(94, 234, 212, 0.6)`,
								px: `0.45em`,
								py: `0.05em`,
								fontSize: D.tiny,
								fontWeight: `bold`,
								pointerEvents: `none`,
								children: (0, K.jsx)(w, { children: s }),
							}),
						e.boosted &&
							!r &&
							!i &&
							!o &&
							!s &&
							(0, K.jsx)(q, {
								position: `absolute`,
								top: `0.4em`,
								left: `0.4em`,
								bg: `rgba(0,0,0,0.6)`,
								color: `#f2c84b`,
								border: `1px solid rgba(242, 200, 75, 0.7)`,
								px: `0.35em`,
								py: `0.15em`,
								fontSize: D.tiny,
								fontWeight: `bold`,
								pointerEvents: `none`,
								"aria-label": `Boosted`,
								css: { "& svg": { width: `0.85em`, height: `0.85em` } },
								children: (0, K.jsx)(b4, {}),
							}),
						(0, K.jsxs)(q, {
							position: `absolute`,
							top: `0.4em`,
							right: `0.4em`,
							gap: `0.25em`,
							pointerEvents: `none`,
							children: [
								d && (0, K.jsx)(m7e, {}),
								e.maxPlayers > 0 &&
									(0, K.jsxs)(q, {
										gap: `0.3em`,
										bg: `rgba(0,0,0,0.6)`,
										color: v,
										border: `1px solid ${g || _ ? v : `rgba(255,255,255,0.25)`}`,
										px: `0.45em`,
										py: `0.05em`,
										fontSize: D.tiny,
										fontWeight: `bold`,
										pointerEvents: `none`,
										css: { "& svg": { width: `0.9em`, height: `0.9em` } },
										children: [
											(0, K.jsx)(g3, {}),
											(0, K.jsx)(w, { children: g ? `FULL` : e.playerCount }),
										],
									}),
							],
						}),
					],
				});
			return y
				? (0, K.jsx)(Pr, {
						label: y,
						placement: `top`,
						openDelay: 200,
						maxW: `16em`,
						children: b,
					})
				: b;
		},
	);
M5.displayName = `PlanetTile`;
var h7e = () => {
		let { t: e } = Rw(),
			{ profile: t, loading: n } = (0, k.useContext)(yQ),
			{ startAuth: r, busy: i } = N6(),
			[a, o] = (0, k.useState)(null),
			[s, c] = (0, k.useState)(!1),
			l = Ni() === `web`;
		if (
			((0, k.useEffect)(() => {
				if (!l || n || s) return;
				if (!t || t.isGuest === !0) {
					let e = t?.level ?? null,
						n = ute({
							level: e,
							playedPlanet: Y8().some((e) => e.kind === `planet`),
							daysSinceFirstSeen: Ui(),
						});
					if (n) {
						o({ kind: `save`, moment: n, level: e }),
							c(!0),
							cM(`save_${n}_shown`);
						return;
					}
				}
				let e = () =>
					ote() ? (o({ kind: `install` }), c(!0), cM(`install_shown`), !0) : !1;
				if (!e()) {
					if (pte()) {
						let e = HGe();
						o({
							kind: `share`,
							link: mte(window.location.origin, e),
							paid: e != null,
						}),
							c(!0),
							cM(`share_shown`);
						return;
					}
					return rte(() => {
						e();
					});
				}
			}, [l, n, s, t]),
			!a)
		)
			return null;
		let u = () => o(null),
			d =
				a.kind === `share`
					? e(`returnLoop.share.title`)
					: a.kind === `install`
						? e(`returnLoop.install.title`)
						: a.moment === `level`
							? e(`returnLoop.save.levelTitle`, { level: a.level ?? 1 })
							: a.moment === `planet`
								? e(`returnLoop.save.planetTitle`)
								: e(`returnLoop.save.day2Title`),
			f =
				a.kind === `share`
					? a.paid
						? e(`returnLoop.share.bodyReward`, { coins: 500 })
						: e(`returnLoop.share.body`)
					: a.kind === `install`
						? e(`returnLoop.install.body`)
						: a.moment === `planet`
							? e(`returnLoop.save.planetBody`)
							: a.moment === `level`
								? e(`returnLoop.save.levelBody`)
								: e(`returnLoop.save.day2Body`);
		return (0, K.jsxs)(C, {
			"data-return-loop": a.kind === `save` ? `save-${a.moment}` : a.kind,
			position: `fixed`,
			bottom: `1rem`,
			right: `1rem`,
			zIndex: 40,
			maxW: `320px`,
			bg: `rgba(18, 18, 18, 0.97)`,
			border: `thick`,
			borderColor: `#14b8a6`,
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
						(0, K.jsx)(t3, { color: `#5eead4`, size: `1.1em` }),
						(0, K.jsx)(w, { fontWeight: `bold`, fontSize: `md`, children: d }),
					],
				}),
				(0, K.jsx)(w, {
					fontSize: `sm`,
					color: `gray.300`,
					mb: 3,
					children: f,
				}),
				(0, K.jsxs)(q, {
					gap: 2,
					children: [
						(0, K.jsx)(Wr, {
							flex: 1,
							minH: `2.4em`,
							p: 2,
							fontSize: `sm`,
							bg: `#0d9488`,
							_hover: { bg: `#0f766e`, background: `#0f766e` },
							leftIcon: (0, K.jsx)(v4, {}),
							loading: i,
							onClick: async () => {
								if (a.kind === `share`) {
									cM(`share_click`),
										u(),
										await K8(a.link, { success: e(`returnLoop.share.copied`) });
									return;
								}
								if (a.kind === `install`) {
									cM(`install_click`),
										u(),
										(await ste()) && cM(`install_accepted`);
									return;
								}
								cM(`save_${a.moment}_click`), u(), r(`signup`);
							},
							children:
								a.kind === `share`
									? e(`returnLoop.share.cta`)
									: a.kind === `install`
										? e(`returnLoop.install.cta`)
										: e(`returnLoop.save.cta`),
						}),
						(0, K.jsx)(Wr, {
							flex: 1,
							minH: `2.4em`,
							p: 2,
							fontSize: `sm`,
							onClick: () => {
								a.kind === `install` && ui(), u();
							},
							children: e(`returnLoop.notNow`),
						}),
					],
				}),
			],
		});
	},
	g7e = `9,146,213`,
	_7e = `drop-shadow(1px 0 0 #fff) drop-shadow(-1px 0 0 #fff) drop-shadow(0 1px 0 #fff) drop-shadow(0 -1px 0 #fff)`,
	v7e = [
		`title.tagline1`,
		`title.tagline2`,
		`title.tagline3`,
		`title.tagline4`,
		`title.tagline5`,
		`title.tagline6`,
		`title.tagline7`,
		`title.tagline8`,
	],
	y7e = L2(function ({ compact: e = !1 }) {
		let { t } = Rw(),
			{ profile: n } = (0, k.useContext)(yQ),
			r = n?.username,
			i = x(n?.rank),
			[a] = (0, k.useState)(() => v7e[Math.floor(Math.random() * v7e.length)]);
		return (0, K.jsxs)(q, {
			align: `center`,
			gap: e ? `0.6em` : `0.7em`,
			justify: e ? `start` : `center`,
			children: [
				(0, K.jsx)(C, {
					h: e ? [`3em`, `3.4em`, `3.8em`] : [`3.6em`, `4.2em`, `4.8em`],
					flexShrink: 0,
					css: {
						aspectRatio: `1 / 1`,
						filter: `${_7e} drop-shadow(0 3px 10px rgba(0,0,0,0.8))`,
						transition: `filter 0.25s ease, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)`,
						willChange: `transform, filter`,
						"&:hover": {
							animation: `logoPop 0.55s cubic-bezier(0.34,1.56,0.64,1) forwards`,
							filter: `${_7e} drop-shadow(0 4px 12px rgba(0,0,0,0.8)) drop-shadow(0 0 16px rgba(${g7e},0.95))`,
						},
					},
					mr: `0.5em`,
					children: (0, K.jsx)(e4, { fallbackSrc: W2, alt: `Miniblox` }),
				}),
				(0, K.jsxs)(O, {
					align: `start`,
					gap: `0.25em`,
					textAlign: `left`,
					children: [
						(0, K.jsx)(w, {
							as: `h1`,
							fontSize: e ? D.heading : D.display,
							textTransform: `uppercase`,
							lineHeight: 1,
							css: { textShadow: `0 3px 10px rgba(0,0,0,0.8)` },
							children: r
								? (0, K.jsx)(Lw, {
										i18nKey: `title.welcomeBack`,
										values: { username: r },
										components: {
											name: (0, K.jsx)(w, {
												as: `span`,
												color: i === `white` ? y5 : i,
											}),
										},
									})
								: (0, K.jsx)(K.Fragment, { children: t(`title.welcome`) }),
						}),
						(0, K.jsxs)(q, {
							gap: `0.5em`,
							align: `center`,
							css: { "& svg": { width: `1em`, height: `1em` } },
							children: [
								(0, K.jsx)(b4, { color: `#ffd24a`, size: `1em` }),
								(0, K.jsx)(w, {
									fontSize: e ? D.small : D.body,
									color: `whiteAlpha.900`,
									css: { textShadow: `0 2px 6px rgba(0,0,0,0.8)` },
									children: t(a),
								}),
							],
						}),
					],
				}),
			],
		});
	}),
	b7e = `/assets/eggwars-solo-BPeog205.webp`,
	x7e = (e) => {
		if (!e.updatedAt) return !1;
		let t = new Date(e.updatedAt).getTime();
		if (Number.isNaN(t)) return !1;
		let n = Date.now() - t;
		return n >= 0 && n < 5760 * 60 * 1e3;
	},
	S7e = {
		survival: {
			name: `Survival`,
			description: `Collect resources, build, and survive!`,
			image: U8,
			select: q8.survival,
			updatedAt: `2026-11-29`,
			mobileFriendly: !0,
		},
		creative: {
			name: `Creative`,
			description: `Build anything you want with unlimited blocks!`,
			image: B8,
			select: q8.creative,
			variant: `normal`,
			updatedAt: `2026-07-07`,
			mobileFriendly: !0,
		},
		superflat: {
			name: `Superflat`,
			description: `Build on a flat, structure-free canvas with unlimited blocks!`,
			image: w5,
			select: q8.creative,
			variant: `flat`,
			updatedAt: `2026-07-07`,
			mobileFriendly: !0,
		},
		plots: {
			name: `Plots`,
			description: `Claim your own plot and build in a private creative sandbox!`,
			image: k5e,
			select: q8.creative,
			variant: `plots`,
			updatedAt: `2026-07-07`,
			mobileFriendly: !0,
		},
		skyblock: {
			name: `SkyBlock v2`,
			description: `Survive on a small island with limited resources!`,
			image: H8,
			create: !0,
			updatedAt: `2026-09-12`,
			mobileFriendly: !0,
		},
		oneblock: {
			name: `OneBlock`,
			description: `Survive on a single block and build your own island!`,
			image: V8,
			create: !0,
			updatedAt: `2026-09-12`,
			mobileFriendly: !0,
		},
	},
	N5 = {
		kitpvp: {
			name: `KitPvP`,
			description: `Fight to the death in a small arena with custom kits!`,
			image: g5e,
			queue: { minigameId: `kitpvp` },
			updatedAt: `2026-11-07`,
		},
		skywars: {
			name: `Skywars`,
			description: `Choose a kit, spawn on an island, and defeat other players in order to achieve victory!`,
			image: R5e,
			queue: { minigameId: `skywars` },
			updatedAt: `2026-11-07`,
		},
		eggwars: {
			name: `EggWars`,
			description: `Protect your egg and destroy others' eggs to win!`,
			image: C5,
			subModeMinigameId: `eggwars`,
			subModes: [
				{
					key: `eggwars`,
					name: `Solo`,
					description: `Every player for themselves`,
					teamSize: 1,
					config: { type: `solo` },
					image: b7e,
				},
				{
					key: `eggwars2`,
					name: `Doubles`,
					description: `Teams of two`,
					teamSize: 2,
					config: { type: `doubles` },
					image: C5,
				},
				{
					key: `eggwars3`,
					name: `Trios`,
					description: `Teams of three`,
					teamSize: 3,
					config: { type: `trios` },
					image: p5e,
				},
				{
					key: `eggwars4`,
					name: `Quads`,
					description: `Teams of four`,
					teamSize: 4,
					config: { type: `quads` },
					image: d5e,
				},
			],
			updatedAt: `2026-12-01`,
		},
		murder: {
			name: `Murder Mystery`,
			description: `Survive for as long as possible and defeat the murderer!`,
			image: v5e,
			queue: { minigameId: `murder` },
			updatedAt: `2026-12-01`,
			mobileFriendly: !0,
		},
		blitzbuild: {
			name: `Blitz Build`,
			description: `Try to copy the build as fast as you can!`,
			image: e5e,
			queue: { minigameId: `blitzbuild` },
			updatedAt: `2026-07-09`,
			mobileFriendly: !0,
		},
		spleef: {
			name: `Spleef`,
			description: `Survive as long as you can in an arena by breaking blocks under other players!`,
			image: B5e,
			queue: { minigameId: `spleef` },
			updatedAt: `2026-12-01`,
			mobileFriendly: !0,
		},
		blockhunt: {
			name: `Block Hunt`,
			description: `Hide as a block or hunt down the hiders!`,
			image: n5e,
			queue: { minigameId: `blockhunt` },
			updatedAt: `2026-07-09`,
			mobileFriendly: !0,
		},
		duels_bridge: {
			name: `Bridge Duels`,
			description: `Win by scoring the most points while fighting on a bridge!`,
			image: a5e,
			queue: { minigameId: `duels_bridge` },
			updatedAt: `2026-07-25`,
		},
		parkour: {
			name: `Parkour`,
			description: `Try out different obstacle courses testing your agility and speed!`,
			image: T5e,
			select: q8.parkour,
			mobileFriendly: !0,
			updatedAt: `2026-07-18`,
		},
		eggheist: {
			name: `Steal an Egg`,
			description: `Sneak eggs past the guardians, hatch them into pets that earn money, and train your speed to reach richer zones!`,
			image: l5e,
			queue: { minigameId: `eggheist` },
			mobileFriendly: !0,
			updatedAt: `2026-12-03`,
		},
		safari: {
			name: `Snipe Safari`,
			description: `Dart wild animals from the boardwalk, fill your ranch with them, and train your Range to reach rarer fields!`,
			image: N5e,
			queue: { minigameId: `safari` },
			mobileFriendly: !0,
			updatedAt: `2026-12-06`,
		},
		oitq: {
			name: `One in the Quiver`,
			description: `One arrow kills in one hit, get the most kills to win!`,
			image: b5e,
			queue: { minigameId: `oitq` },
			updatedAt: `2026-07-11`,
		},
		pvp: {
			name: `Classic PvP`,
			description: `Fight to the death in an arena!`,
			image: j5e,
			queue: { minigameId: `pvp` },
			updatedAt: `2026-11-07`,
		},
	},
	P5 = { ...S7e, ...N5 },
	C7e = (e, t) => {
		if (t.queue) return R8(t.queue.minigameId, t.queue.config?.type);
		if (t.select) {
			let e = t.variant
				? t.select.servers?.[t.variant]?.config?.worldType
				: void 0;
			return R8(t.select.minigameId, e);
		}
		return t.create ? R8(`planets`, e.toUpperCase()) : R8(e);
	},
	F5 = (e, t) =>
		t.subModes && t.subModeMinigameId
			? t.subModes.map((e) => R8(t.subModeMinigameId, e.config?.type))
			: [C7e(e, t)],
	I5 = (e, t) => t.reduce((t, n) => t + (e?.[n] ?? 0), 0),
	L5 = [
		`minigames`,
		`pvp`,
		`survival`,
		`parkour`,
		`simulator`,
		`roleplay`,
		`building`,
		`horror`,
		`adventure`,
	];
function w7e(e) {
	return typeof e == `string` && L5.includes(e);
}
function T7e(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e)
		if ((w7e(n) && !t.includes(n) && t.push(n), t.length >= 2)) break;
	return t;
}
var E7e = [
	[
		`parkour`,
		/(parkour|parkur|parkor|pakur|\bobby\b|\bobbies\b|dropper|jump\s?map|speedrun)/,
	],
	[
		`pvp`,
		/(pvp|\bmace\b|\bduels?\b|\bffa\b|\bcrystal\b|\bguns?\b|warfare|\barenas?\b|\bpractice\b|\bsumo\b|1v1|\buhc\b)/,
	],
	[
		`simulator`,
		/(simulator|\bsim\b|tycoon|clicker|\bidle\b|incremental|\bmining\b|\brng\b|\bgens?\b|generators?)/,
	],
	[`horror`, /(horror|scary|haunted|backrooms|nightmare|creepy|\bghosts?\b)/],
	[
		`roleplay`,
		/(roleplay|\brp\b|\bcity\b|citybuild|\btown\b|school|\bjail\b|prison|hospital|kingdom|theme park|amusement park)/,
	],
	[
		`minigames`,
		/(mini\s?games?|bedwars|eggwars|skywars|spleef|murder|hide\s?and\s?seek|tnt\s?run|capture the flag|\bctf\b|lucky\s?(blocks?|towers?)|pillars|block party|among us|racing|football|soccer)/,
	],
	[
		`survival`,
		/(smp|survival|factions?|anarchy|lifesteal|hardcore|sky\s?block|one\s?block|\bvanilla\b)/,
	],
	[
		`building`,
		/(\bbuild(ing|s|er)?\b|creative|\bplots?\b|free\s?build|sandbox|redstone)/,
	],
	[
		`adventure`,
		/(adventure|\bquests?\b|\brpg\b|dungeons?|\bstory\b|\bmaze\b|escape|puzzle|\bboss(es)?\b|\bmission\b)/,
	],
];
function D7e(e) {
	return e
		.replace(/\\[^\\\s]{1,40}\\/g, ` `)
		.normalize(`NFKC`)
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, ` `)
		.trim();
}
function O7e({ name: e, worldType: t, gameMode: n }) {
	let r = [],
		i = (e) => {
			r.length < 2 && !r.includes(e) && r.push(e);
		},
		a = D7e(e ?? ``);
	if (a.length > 0) for (let [e, t] of E7e) t.test(a) && i(e);
	if (r.length === 0) {
		let e = (t ?? ``).toUpperCase(),
			r = (n ?? ``).toLowerCase();
		e === `SKYBLOCK` || e === `ONEBLOCK` || e === `SKYLANDS`
			? i(`survival`)
			: r === `creative`
				? i(`building`)
				: r === `survival` && i(`survival`);
	}
	return r;
}
function k7e(e) {
	let t = new Map();
	for (let n of e)
		for (let e of n.genres ?? []) {
			let r = t.get(e);
			r ? r.push(n) : t.set(e, [n]);
		}
	let n = (e) => e.reduce((e, t) => e + t.playerCount, 0),
		r = L5.filter((e) => (t.get(e)?.length ?? 0) >= 4)
			.map((e) => ({ key: e, all: t.get(e) }))
			.sort((e, t) => n(t.all) - n(e.all))
			.slice(0, 4)
			.map(({ key: e, all: t }) => ({ key: e, servers: t.slice(0, 12) })),
		i = e.filter((e) => e.isNew);
	return i.length >= 4 && r.push({ key: `new`, servers: i.slice(0, 12) }), r;
}
var A7e = ({
		in: e,
		animateOpacity: t,
		unmountOnExit: n,
		children: r,
		style: i,
		className: a,
	}) => {
		let o = !!e;
		return n && !o
			? null
			: (0, K.jsx)(`div`, {
					className: a,
					style: {
						display: `grid`,
						gridTemplateRows: o ? `1fr` : `0fr`,
						transition: `grid-template-rows 0.2s ease`,
						...i,
					},
					children: (0, K.jsx)(`div`, {
						style: {
							overflow: `hidden`,
							minHeight: 0,
							...(t
								? { opacity: +!!o, transition: `opacity 0.2s ease` }
								: null),
						},
						children: r,
					}),
				});
	},
	j7e = [
		`kitpvp`,
		`eggwars`,
		`skywars`,
		`blockhunt`,
		`blitzbuild`,
		`murder`,
		`duels`,
		`parkour`,
		`spleef`,
		`oitq`,
		`eggheist`,
		`safari`,
		`pvp`,
	],
	M7e = [
		`sandbox`,
		`creative`,
		`survival`,
		`skyblock`,
		`oneblock`,
		`superflat`,
		`verified`,
		`ranksonly`,
		`plots`,
		`adventure`,
	];
function N7e(e) {
	let t = e.toLowerCase();
	if (t === `lobby` || t.includes(`lobby`) || t.includes(`title`))
		return `lobby`;
	for (let e of j7e) if (t.includes(e)) return e;
	return M7e.some((e) => t.includes(e)) ||
		/^(tiny|small|medium|large|huge)\b/.test(t)
		? `sandbox`
		: `other`;
}
var P7e = `#aba9a5`,
	F7e = (e) => f[e] ?? P7e,
	I7e = {
		good: {
			chip: `rgba(47, 133, 90, 0.22)`,
			icon: `green.300`,
			value: `gray.50`,
		},
		bad: { chip: `rgba(197, 48, 48, 0.20)`, icon: `red.300`, value: `gray.50` },
		rate: {
			chip: `rgba(49, 130, 206, 0.26)`,
			icon: `blue.200`,
			value: `blue.100`,
		},
		time: {
			chip: `rgba(255, 255, 255, 0.08)`,
			icon: `blue.200`,
			value: `gray.50`,
		},
		warm: {
			chip: `rgba(221, 107, 32, 0.24)`,
			icon: `orange.300`,
			value: `gray.50`,
		},
		neutral: {
			chip: `rgba(255, 255, 255, 0.08)`,
			icon: `gray.300`,
			value: `gray.50`,
		},
	},
	L7e = {
		Wins: { icon: a3, tone: `good` },
		"Most Wins": { icon: a3, tone: `good` },
		Losses: { icon: x4, tone: `bad` },
		"Games Played": { icon: L4, tone: `neutral` },
		"Win Rate": { icon: x4, tone: `rate` },
		"W/L": { icon: x4, tone: `rate` },
		Kills: { icon: x3, tone: `good` },
		Deaths: { icon: y3, tone: `bad` },
		"K/D": { icon: x4, tone: `rate` },
		"Best Kill Streak": { icon: F4, tone: `warm` },
		"Final Kills": { icon: x3, tone: `good` },
		"Final Deaths": { icon: y3, tone: `bad` },
		"Final K/D": { icon: x4, tone: `rate` },
		"Eggs Broken": { icon: k4, tone: `neutral` },
		"Fastest Game": { icon: b4, tone: `time` },
		"Most Played": { icon: L4, tone: `rate` },
		"Best Win Rate": { icon: x4, tone: `rate` },
		"Best K/D": { icon: x4, tone: `rate` },
	};
function R7e(e) {
	return (
		L7e[e] ||
		(e.includes(`Time`)
			? { icon: p3, tone: `time` }
			: e.includes(`Rate`) || e.includes(`K/D`) || e.includes(`W/L`)
				? { icon: x4, tone: `rate` }
				: e.includes(`Kill`)
					? { icon: x3, tone: `good` }
					: e.includes(`Death`) || e.includes(`Loss`)
						? { icon: y3, tone: `bad` }
						: e.includes(`Win`)
							? { icon: a3, tone: `good` }
							: { icon: t3, tone: `neutral` })
	);
}
var z7e = ({ row: e }) => {
		let t = typeof e.value == `number` && isNaN(e.value) ? 0 : e.value,
			n = R7e(e.title),
			r = I7e[n.tone],
			i = typeof t == `string` && t.length > 6;
		return (0, K.jsxs)(q, {
			gap: 2.5,
			px: 3,
			py: 2.5,
			align: `center`,
			bg: `#14151d`,
			border: `2px solid`,
			borderColor: `rgba(255,255,255,0.10)`,
			transition: `background 0.12s, border-color 0.12s`,
			_hover: { bg: `#1b1c26`, borderColor: `whiteAlpha.300` },
			children: [
				(0, K.jsx)(GC, {
					boxSize: `2.4em`,
					flexShrink: 0,
					bg: r.chip,
					borderRadius: 0,
					children: (0, K.jsx)(QC, { as: n.icon, boxSize: 4, color: r.icon }),
				}),
				(0, K.jsxs)(O, {
					align: `stretch`,
					gap: 0,
					minW: 0,
					flex: 1,
					children: [
						(0, K.jsx)(w, {
							fontSize: D.micro,
							color: `gray.400`,
							textTransform: `uppercase`,
							letterSpacing: `0.05em`,
							lineClamp: 1,
							children: e.title,
						}),
						(0, K.jsx)(w, {
							fontSize: i ? D.small : D.subheading,
							fontWeight: `bold`,
							color: r.value,
							lineHeight: 1.15,
							lineClamp: 2,
							children: t,
						}),
						e.sub &&
							(0, K.jsx)(w, {
								fontSize: D.micro,
								color: `gray.500`,
								lineClamp: 1,
								lineHeight: 1.2,
								children: e.sub,
							}),
					],
				}),
			],
		});
	},
	R5 = ({ rows: e, columns: t = [2, 2, 3] }) =>
		(0, K.jsx)(yw, {
			columns: t,
			gap: 2,
			children: e.map((e) => (0, K.jsx)(z7e, { row: e }, e.title)),
		}),
	B7e = {
		lobby: `Lobby`,
		sandbox: `Sandbox`,
		other: `Other`,
		eggwars: `Eggwars`,
		duels: `Duels`,
		kitpvp: `KitPvP`,
		skywars: `Skywars`,
		blockhunt: `Block Hunt`,
		blitzbuild: `Blitz Build`,
		murder: `Murder Mystery`,
		parkour: `Parkour`,
		spleef: `Spleef`,
		oitq: `One in the Quiver`,
		eggheist: `Steal an Egg`,
		safari: `Snipe Safari`,
		pvp: `Classic PvP`,
	},
	V7e = (e) =>
		B7e[e] ?? e.replace(/[_-]+/g, ` `).replace(/\b\w/g, (e) => e.toUpperCase()),
	H7e = {
		eggwars: `#e2a44b`,
		skywars: `#4f9be6`,
		kitpvp: `#e0584f`,
		duels: `#a07cf0`,
		blockhunt: `#57c177`,
		murder: `#d563b0`,
		lobby: `#46c4c0`,
		pvp: `#e8804f`,
		oitq: `#e6c44a`,
		eggheist: `#f0a868`,
		safari: `#9ccf5a`,
		spleef: `#6fcbe0`,
		blitzbuild: `#bcc24f`,
		parkour: `#8ace5a`,
		sandbox: `#c79a6a`,
		other: `#8a93a6`,
	},
	U7e = (e) => H7e[e] ?? `#8a93a6`;
function z5(e) {
	if (!e || isNaN(e) || e <= 0) return `0m`;
	let t = Math.floor(e / 6e4);
	if (t < 1) return `<1m`;
	let n = Math.floor(t / 1440),
		r = Math.floor((t % 1440) / 60),
		i = t % 60,
		a = ``;
	return (
		n && (a += `${n}d `),
		r && (a += `${r}h `),
		(i || (!n && !r)) && (a += `${i}m`),
		a.trim()
	);
}
function B5(e) {
	let t = {};
	for (let [n, r] of Object.entries(e ?? {})) {
		if (n === `total` || !r) continue;
		let e = N7e(n);
		t[e] = (t[e] ?? 0) + r;
	}
	return Object.entries(t)
		.map(([e, t]) => ({ key: e, label: V7e(e), ms: t }))
		.sort((e, t) => t.ms - e.ms);
}
var W7e = 5,
	G7e = ({ playtime: e }) => {
		let t = B5(e);
		if (t.length === 0) return null;
		let n = t.slice(0, W7e),
			r = t.length - n.length,
			i = n[0].ms || 1;
		return (0, K.jsxs)(O, {
			align: `stretch`,
			gap: 2,
			children: [
				(0, K.jsx)(w, {
					fontSize: D.micro,
					color: `gray.400`,
					textTransform: `uppercase`,
					letterSpacing: `0.05em`,
					children: `Time Played`,
				}),
				(0, K.jsx)(O, {
					align: `stretch`,
					gap: 2,
					children: n.map((e) => {
						let t = U7e(e.key);
						return (0, K.jsxs)(
							C,
							{
								position: `relative`,
								w: `full`,
								h: `2.5em`,
								bg: `#0f1017`,
								border: `2px solid`,
								borderColor: `rgba(255,255,255,0.10)`,
								overflow: `hidden`,
								children: [
									(0, K.jsx)(C, {
										position: `absolute`,
										top: 0,
										insetStart: 0,
										h: `full`,
										w: `${Math.max(6, (e.ms / i) * 100)}%`,
										bg: t,
										backgroundImage: `linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(255,255,255,0.12) 100%)`,
										boxShadow: `0 1px 6px rgba(0,0,0,0.30)`,
										transition: `width 0.4s ease`,
									}),
									(0, K.jsxs)(on, {
										position: `absolute`,
										inset: 0,
										align: `center`,
										justify: `space-between`,
										gap: 2,
										px: `0.95em`,
										children: [
											(0, K.jsx)(w, {
												fontSize: D.small,
												fontWeight: `semibold`,
												lineClamp: 1,
												children: e.label,
											}),
											(0, K.jsx)(w, {
												fontSize: D.small,
												fontWeight: `bold`,
												color: `whiteAlpha.900`,
												flexShrink: 0,
												children: z5(e.ms),
											}),
										],
									}),
								],
							},
							e.key,
						);
					}),
				}),
				r > 0 &&
					(0, K.jsxs)(w, {
						fontSize: D.micro,
						color: `gray.500`,
						textAlign: `right`,
						children: [`+`, r, ` more`],
					}),
			],
		});
	},
	K7e = ({ title: e, rows: t, playtime: n }) =>
		e === `Overview` && B5(n).length > 0
			? (0, K.jsxs)(on, {
					flexWrap: `wrap`,
					gap: 3,
					align: `flex-start`,
					children: [
						(0, K.jsx)(C, {
							flex: `1 1 300px`,
							minW: 0,
							children: (0, K.jsx)(R5, { rows: t, columns: [2, 2, 2] }),
						}),
						(0, K.jsx)(C, {
							flex: `1 1 300px`,
							minW: 0,
							children: (0, K.jsx)(G7e, { playtime: n }),
						}),
					],
				})
			: (0, K.jsx)(O, {
					align: `stretch`,
					gap: 3,
					children:
						t.length > 0 && (0, K.jsx)(R5, { rows: t, columns: [2, 3, 4] }),
				}),
	q7e = ({ profile: e, skin: t, uuid: n }) => {
		let r = e.total_xp_to_next_level,
			i = Math.max(0, r - e.needed_xp_to_next_level),
			a = r > 0 ? (i / r) * 100 : 100,
			o = F7e(e.level);
		return (0, K.jsxs)(C, {
			position: `relative`,
			overflow: `hidden`,
			bg: `#14151d`,
			border: `2px solid`,
			borderColor: `rgba(255,255,255,0.13)`,
			borderLeft: `3px solid ${o}`,
			p: [3, 4],
			children: [
				(0, K.jsx)(C, {
					position: `absolute`,
					top: `-60%`,
					insetEnd: `-10%`,
					w: `55%`,
					h: `220%`,
					bg: o,
					opacity: 0.1,
					filter: `blur(45px)`,
					pointerEvents: `none`,
				}),
				(0, K.jsxs)(q, {
					gap: [3, 4],
					align: `center`,
					position: `relative`,
					children: [
						(0, K.jsxs)(C, {
							position: `relative`,
							flexShrink: 0,
							children: [
								(0, K.jsx)(C, {
									borderRadius: 0,
									overflow: `hidden`,
									bg: `blackAlpha.500`,
									boxShadow: `0 2px 8px rgba(0,0,0,0.35)`,
									children: (0, K.jsx)(i8, {
										skin: e.skin ?? t,
										uuid: e.uuid ?? n,
										size: `68px`,
									}),
								}),
								(0, K.jsx)(C, {
									position: `absolute`,
									top: `-0.45em`,
									insetStart: `-0.45em`,
									bg: `#13131c`,
									border: `3px ${o} solid`,
									borderRadius: 6,
									minW: `1.9em`,
									textAlign: `center`,
									px: `0.3em`,
									lineHeight: 1.3,
									children: (0, K.jsx)(w, {
										fontSize: D.caption,
										fontWeight: `bold`,
										children: e.level,
									}),
								}),
							],
						}),
						(0, K.jsxs)(O, {
							align: `stretch`,
							gap: 2,
							flex: 1,
							minW: 0,
							children: [
								(0, K.jsxs)(O, {
									align: `stretch`,
									gap: 0.5,
									minW: 0,
									children: [
										(0, K.jsx)(C, {
											lineClamp: 1,
											children: (0, K.jsx)(G8, {
												username: e.username,
												rank: e.rank ?? void 0,
												fontSize: D.heading,
											}),
										}),
										(0, K.jsxs)(w, {
											fontSize: D.caption,
											color: `gray.400`,
											lineHeight: 1,
											children: [`Level `, e.level],
										}),
									],
								}),
								(0, K.jsxs)(C, {
									position: `relative`,
									w: `full`,
									children: [
										(0, K.jsx)(fw, {
											colorPalette: `blue`,
											value: a,
											w: `full`,
											h: `1.4em`,
											borderRadius: `full`,
											children: (0, K.jsx)(pw, {
												h: `full`,
												w: `full`,
												bg: `whiteAlpha.200`,
												borderRadius: `full`,
												children: (0, K.jsx)(mw, { borderRadius: `full` }),
											}),
										}),
										(0, K.jsx)(GC, {
											position: `absolute`,
											inset: 0,
											pointerEvents: `none`,
											children: (0, K.jsx)(w, {
												fontSize: D.tiny,
												lineHeight: 1,
												children:
													r > 0
														? `${i.toLocaleString()} / ${r.toLocaleString()} XP`
														: `Max level`,
											}),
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
	V5 = [
		BY.EGGWARS_SOLO,
		BY.EGGWARS_DOUBLES,
		BY.EGGWARS_TRIOS,
		BY.EGGWARS_QUADS,
	],
	J7e = { bronze: 1, silver: 2, gold: 3, diamond: 4 },
	Y7e = [
		{
			id: `playtime_2h`,
			title: `Getting Started`,
			description: `Play for 2 hours`,
			category: `playtime`,
			ladder: `playtime`,
			tier: `bronze`,
			metric: { kind: `playtime` },
			target: 120,
		},
		{
			id: `playtime_24h`,
			title: `Day One`,
			description: `Play for 24 hours`,
			category: `playtime`,
			ladder: `playtime`,
			tier: `silver`,
			metric: { kind: `playtime` },
			target: 1440,
		},
		{
			id: `playtime_7d`,
			title: `Week Warrior`,
			description: `Play for 7 days`,
			category: `playtime`,
			ladder: `playtime`,
			tier: `gold`,
			metric: { kind: `playtime` },
			target: 10080,
		},
		{
			id: `playtime_30d`,
			title: `Dedicated`,
			description: `Play for 30 days`,
			category: `playtime`,
			ladder: `playtime`,
			tier: `diamond`,
			metric: { kind: `playtime` },
			target: 720 * 60,
		},
		{
			id: `overall_kills_10`,
			title: `First Blood`,
			description: `Get 10 kills in any mode`,
			category: `overall`,
			ladder: `overall_kills`,
			tier: `bronze`,
			metric: { kind: `stat`, statType: VY.KILLS },
			target: 10,
		},
		{
			id: `overall_kills_100`,
			title: `Fighter`,
			description: `Get 100 kills in any mode`,
			category: `overall`,
			ladder: `overall_kills`,
			tier: `silver`,
			metric: { kind: `stat`, statType: VY.KILLS },
			target: 100,
		},
		{
			id: `overall_kills_1000`,
			title: `Slayer`,
			description: `Get 1,000 kills in any mode`,
			category: `overall`,
			ladder: `overall_kills`,
			tier: `gold`,
			metric: { kind: `stat`, statType: VY.KILLS },
			target: 1e3,
		},
		{
			id: `overall_kills_10000`,
			title: `Legend`,
			description: `Get 10,000 kills in any mode`,
			category: `overall`,
			ladder: `overall_kills`,
			tier: `diamond`,
			metric: { kind: `stat`, statType: VY.KILLS },
			target: 1e4,
		},
		{
			id: `overall_wins_1`,
			title: `Winner`,
			description: `Win 1 game in any mode`,
			category: `overall`,
			ladder: `overall_wins`,
			tier: `bronze`,
			metric: { kind: `stat`, statType: VY.WINS },
			target: 1,
		},
		{
			id: `overall_wins_10`,
			title: `Champion`,
			description: `Win 10 games in any mode`,
			category: `overall`,
			ladder: `overall_wins`,
			tier: `silver`,
			metric: { kind: `stat`, statType: VY.WINS },
			target: 10,
		},
		{
			id: `overall_wins_100`,
			title: `Dominator`,
			description: `Win 100 games in any mode`,
			category: `overall`,
			ladder: `overall_wins`,
			tier: `gold`,
			metric: { kind: `stat`, statType: VY.WINS },
			target: 100,
		},
		{
			id: `overall_wins_1000`,
			title: `Unstoppable`,
			description: `Win 1,000 games in any mode`,
			category: `overall`,
			ladder: `overall_wins`,
			tier: `diamond`,
			metric: { kind: `stat`, statType: VY.WINS },
			target: 1e3,
		},
		{
			id: `skywars_kills_100`,
			title: `Sky Hunter`,
			description: `Get 100 kills in SkyWars`,
			category: `skywars`,
			ladder: `skywars_kills`,
			tier: `silver`,
			metric: { kind: `stat`, statType: VY.KILLS, sources: [BY.SKYWARS] },
			target: 100,
		},
		{
			id: `skywars_kills_1000`,
			title: `Sky Assassin`,
			description: `Get 1,000 kills in SkyWars`,
			category: `skywars`,
			ladder: `skywars_kills`,
			tier: `gold`,
			metric: { kind: `stat`, statType: VY.KILLS, sources: [BY.SKYWARS] },
			target: 1e3,
		},
		{
			id: `skywars_wins_10`,
			title: `Sky Contender`,
			description: `Win 10 games of SkyWars`,
			category: `skywars`,
			ladder: `skywars_wins`,
			tier: `silver`,
			metric: { kind: `stat`, statType: VY.WINS, sources: [BY.SKYWARS] },
			target: 10,
		},
		{
			id: `skywars_wins_100`,
			title: `Sky Conqueror`,
			description: `Win 100 games of SkyWars`,
			category: `skywars`,
			ladder: `skywars_wins`,
			tier: `gold`,
			metric: { kind: `stat`, statType: VY.WINS, sources: [BY.SKYWARS] },
			target: 100,
		},
		{
			id: `eggwars_kills_100`,
			title: `Egg Cracker`,
			description: `Get 100 kills in EggWars`,
			category: `eggwars`,
			ladder: `eggwars_kills`,
			tier: `silver`,
			metric: { kind: `stat`, statType: VY.KILLS, sources: V5 },
			target: 100,
		},
		{
			id: `eggwars_kills_1000`,
			title: `Egg Destroyer`,
			description: `Get 1,000 kills in EggWars`,
			category: `eggwars`,
			ladder: `eggwars_kills`,
			tier: `gold`,
			metric: { kind: `stat`, statType: VY.KILLS, sources: V5 },
			target: 1e3,
		},
		{
			id: `eggwars_wins_10`,
			title: `Egg Contender`,
			description: `Win 10 games of EggWars`,
			category: `eggwars`,
			ladder: `eggwars_wins`,
			tier: `silver`,
			metric: { kind: `stat`, statType: VY.WINS, sources: V5 },
			target: 10,
		},
		{
			id: `eggwars_wins_100`,
			title: `Egg Champion`,
			description: `Win 100 games of EggWars`,
			category: `eggwars`,
			ladder: `eggwars_wins`,
			tier: `gold`,
			metric: { kind: `stat`, statType: VY.WINS, sources: V5 },
			target: 100,
		},
		{
			id: `pvp_kills_100`,
			title: `Arena Fighter`,
			description: `Get 100 kills in PvP`,
			category: `pvp`,
			ladder: `pvp_kills`,
			tier: `silver`,
			metric: { kind: `stat`, statType: VY.KILLS, sources: [BY.PVP] },
			target: 100,
		},
		{
			id: `pvp_kills_1000`,
			title: `Arena Veteran`,
			description: `Get 1,000 kills in PvP`,
			category: `pvp`,
			ladder: `pvp_kills`,
			tier: `gold`,
			metric: { kind: `stat`, statType: VY.KILLS, sources: [BY.PVP] },
			target: 1e3,
		},
		{
			id: `kitpvp_kills_100`,
			title: `Kit Apprentice`,
			description: `Get 100 kills in KitPvP`,
			category: `kitpvp`,
			ladder: `kitpvp_kills`,
			tier: `silver`,
			metric: { kind: `stat`, statType: VY.KILLS, sources: [BY.KITPVP] },
			target: 100,
		},
		{
			id: `kitpvp_kills_1000`,
			title: `Kit Master`,
			description: `Get 1,000 kills in KitPvP`,
			category: `kitpvp`,
			ladder: `kitpvp_kills`,
			tier: `gold`,
			metric: { kind: `stat`, statType: VY.KILLS, sources: [BY.KITPVP] },
			target: 1e3,
		},
	],
	X7e = new Map(Y7e.map((e) => [e.id, e]));
function Z7e(e) {
	return X7e.get(e);
}
function Q7e() {
	let e = new Map();
	for (let t of Y7e) {
		let n = e.get(t.ladder) ?? [];
		n.push(t), e.set(t.ladder, n);
	}
	for (let t of e.values()) t.sort((e, t) => e.target - t.target);
	return e;
}
function $7e(e, t = 6) {
	let n = new Set(e),
		r = [];
	for (let [, e] of Q7e()) {
		let t;
		for (let r of e) n.has(r.id) && (t = r);
		t && r.push(t);
	}
	return (
		r.sort((e, t) => J7e[t.tier] - J7e[e.tier] || t.target - e.target),
		r
			.slice(0, t)
			.map((e) => ({
				id: e.id,
				title: e.title,
				description: e.description,
				tier: e.tier,
				category: e.category,
			}))
	);
}
var H5 = {
		bronze: `#cd7f32`,
		silver: `#c0c0c0`,
		gold: `#ffce54`,
		diamond: `#4fc3f7`,
	},
	e9e = {
		overall: `Overall`,
		skywars: `SkyWars`,
		eggwars: `EggWars`,
		pvp: `PvP`,
		kitpvp: `KitPvP`,
		playtime: `Playtime`,
	};
function t9e(e) {
	let t = e.description || Z7e(e.id)?.description || ``,
		n = e9e[e.category] ?? e.category;
	return (0, K.jsxs)(O, {
		align: `start`,
		gap: 0.5,
		maxW: `16em`,
		children: [
			(0, K.jsx)(w, {
				fontWeight: `bold`,
				fontSize: `sm`,
				lineHeight: 1.2,
				children: e.title,
			}),
			t
				? (0, K.jsx)(w, {
						fontSize: `xs`,
						color: `whiteAlpha.800`,
						lineHeight: 1.35,
						children: t,
					})
				: null,
			(0, K.jsxs)(w, {
				fontSize: `2xs`,
				color: `whiteAlpha.500`,
				textTransform: `capitalize`,
				letterSpacing: `0.03em`,
				children: [e.tier, ` · `, n],
			}),
		],
	});
}
var U5 = ({ badges: e, hideHeader: t }) =>
		!e || e.unlockedCount <= 0
			? null
			: (0, K.jsxs)(O, {
					align: `stretch`,
					gap: 2,
					w: `full`,
					children: [
						!t &&
							(0, K.jsxs)(q, {
								gap: 2,
								align: `center`,
								children: [
									(0, K.jsx)(C, {
										color: `#ffce54`,
										fontSize: `0.95em`,
										lineHeight: 1,
										children: (0, K.jsx)(a3, {}),
									}),
									(0, K.jsx)(w, {
										fontSize: D.caption,
										color: `gray.200`,
										fontWeight: `bold`,
										children: `Badges`,
									}),
									(0, K.jsxs)(w, {
										fontSize: D.micro,
										color: `whiteAlpha.500`,
										children: [e.unlockedCount, `/`, e.total],
									}),
								],
							}),
						(0, K.jsxs)(Sw, {
							gap: 1.5,
							children: [
								e.showcase.map((e) => {
									let t = H5[e.tier];
									return (0, K.jsx)(
										Cw,
										{
											children: (0, K.jsx)(Pr, {
												label: t9e(e),
												placement: `top`,
												hasArrow: !0,
												openDelay: 150,
												shouldWrapChildren: !0,
												children: (0, K.jsxs)(q, {
													gap: 1.5,
													px: 2,
													py: 1,
													border: `2px solid`,
													borderColor: t,
													bg: `${t}22`,
													cursor: `help`,
													children: [
														(0, K.jsx)(C, {
															boxSize: `0.55em`,
															borderRadius: `full`,
															bg: t,
															flexShrink: 0,
														}),
														(0, K.jsx)(w, {
															fontSize: `2xs`,
															color: `gray.50`,
															lineHeight: 1.1,
															children: e.title,
														}),
													],
												}),
											}),
										},
										e.id,
									);
								}),
								e.unlockedCount > e.showcase.length &&
									(0, K.jsx)(Cw, {
										children: (0, K.jsxs)(w, {
											fontSize: `2xs`,
											color: `whiteAlpha.500`,
											alignSelf: `center`,
											px: 1,
											children: [
												`+`,
												e.unlockedCount - e.showcase.length,
												` more`,
											],
										}),
									}),
							],
						}),
					],
				}),
	n9e = new Set([`playtime`, `profile`, `badges`, `creator`]),
	r9e = ([e, t]) =>
		!n9e.has(e) && typeof t == `object` && !!t && !Array.isArray(t),
	i9e = {
		kitpvp: `KitPvP`,
		pvp: `Classic PvP`,
		oitq: `One in the Quiver`,
		skywars: `Skywars`,
		eggwars: `Eggwars Solo`,
		eggwars2: `Eggwars Doubles`,
		eggwars3: `Eggwars Trios`,
		eggwars4: `Eggwars Quads`,
		duels_bridge: `Bridge Duels`,
		duels_normal: `Sword Duels`,
		duels_bow: `Bow Duels`,
		duels: `Duels`,
		blitzbuild: `Blitz Build`,
		blockhunt: `Block Hunt`,
		spleef: `Spleef`,
		murder: `Murder Mystery`,
		parkour: `Parkour`,
		sandbox: `Sandbox`,
	},
	a9e = (e) =>
		i9e[e] ?? e.replace(/[_-]+/g, ` `).replace(/\b\w/g, (e) => e.toUpperCase()),
	o9e = [
		`kitpvp`,
		`pvp`,
		`oitq`,
		`skywars`,
		`eggwars`,
		`eggwars2`,
		`eggwars3`,
		`eggwars4`,
		`duels_bridge`,
		`duels_normal`,
		`duels_bow`,
		`blitzbuild`,
		`blockhunt`,
		`spleef`,
	],
	W5 = (e = 0, t = 0) => (t > 0 ? (0, N.round)(e / t, 2) : (0, N.round)(e, 2)),
	s9e = (e = 0, t = 0) => (t > 0 ? `${(0, N.round)((e / t) * 100)}%` : `0%`);
function c9e(e) {
	let t = [],
		n = (t) => e[t] !== void 0,
		r = (t) => e[t] ?? 0;
	if (
		(n(`wins`) || n(`losses`)) &&
		(n(`wins`) && t.push({ title: `Wins`, value: r(`wins`) }),
		n(`losses`) && t.push({ title: `Losses`, value: r(`losses`) }),
		n(`wins`) && n(`losses`))
	) {
		let e = r(`wins`) + r(`losses`);
		t.push({ title: `Games Played`, value: e }),
			t.push({ title: `Win Rate`, value: s9e(r(`wins`), e) }),
			t.push({ title: `W/L`, value: W5(r(`wins`), r(`losses`)) });
	}
	return (
		(n(`kills`) || n(`deaths`)) &&
			(n(`kills`) && t.push({ title: `Kills`, value: r(`kills`) }),
			n(`deaths`) && t.push({ title: `Deaths`, value: r(`deaths`) }),
			n(`kills`) &&
				n(`deaths`) &&
				t.push({ title: `K/D`, value: W5(r(`kills`), r(`deaths`)) })),
		n(`killstreak`) &&
			t.push({ title: `Best Kill Streak`, value: r(`killstreak`) }),
		(n(`final_kills`) || n(`final_deaths`)) &&
			(n(`final_kills`) &&
				t.push({ title: `Final Kills`, value: r(`final_kills`) }),
			n(`final_deaths`) &&
				t.push({ title: `Final Deaths`, value: r(`final_deaths`) }),
			n(`final_kills`) &&
				n(`final_deaths`) &&
				t.push({
					title: `Final K/D`,
					value: W5(r(`final_kills`), r(`final_deaths`)),
				})),
		n(`eggs_broken`) &&
			t.push({ title: `Eggs Broken`, value: r(`eggs_broken`) }),
		n(`time`) &&
			t.push({
				title: `Fastest Game`,
				value: `${(0, N.round)(r(`time`) / 20, 1)}s`,
			}),
		t
	);
}
var l9e = 5,
	u9e = 10;
function d9e(e) {
	let t = e.playtime ?? {},
		n = Object.entries(e).filter(r9e),
		r = [{ title: `Total Time Played`, value: z5(t.total ?? 0) }],
		i = B5(t).filter((e) => e.key !== `lobby` && e.key !== `other`);
	i.length &&
		r.push({ title: `Most Played`, value: i[0].label, sub: z5(i[0].ms) });
	let a = { mode: ``, value: 0 },
		o = { mode: ``, value: 0 },
		s = { mode: ``, rate: -1 },
		c = { mode: ``, kd: -1 };
	for (let [e, t] of n) {
		let n = a9e(e);
		(t.wins ?? 0) > a.value && (a = { mode: n, value: t.wins }),
			(t.killstreak ?? 0) > o.value && (o = { mode: n, value: t.killstreak });
		let r = t.wins ?? 0,
			i = r + (t.losses ?? 0);
		i >= l9e && r / i > s.rate && (s = { mode: n, rate: r / i });
		let l = t.kills ?? 0;
		if (l >= u9e) {
			let e = W5(l, t.deaths ?? 0);
			e > c.kd && (c = { mode: n, kd: e });
		}
	}
	return (
		a.value > 0 && r.push({ title: `Most Wins`, value: a.value, sub: a.mode }),
		o.value > 0 &&
			r.push({ title: `Best Kill Streak`, value: o.value, sub: o.mode }),
		s.rate >= 0 &&
			r.push({
				title: `Best Win Rate`,
				value: `${(0, N.round)(s.rate * 100)}%`,
				sub: s.mode,
			}),
		c.kd >= 0 && r.push({ title: `Best K/D`, value: c.kd, sub: c.mode }),
		r
	);
}
function f9e(e) {
	let t = [{ title: `Overview`, data: d9e(e) }],
		n = [
			...o9e,
			...Object.keys(e).filter((e) => !n9e.has(e) && !o9e.includes(e)),
		],
		r = new Set();
	for (let i of n) {
		if (r.has(i)) continue;
		r.add(i);
		let n = e[i];
		if (!r9e([i, n]) || Object.keys(n).length === 0) continue;
		let a = c9e(n);
		a.length !== 0 && t.push({ title: a9e(i), data: a });
	}
	return t;
}
var p9e = ({ title: e, data: t, expanded: n, onToggle: r, playtime: i }) =>
		(0, K.jsxs)(C, {
			bg: `#14151d`,
			border: `2px solid`,
			borderColor: `rgba(255,255,255,0.13)`,
			overflow: `hidden`,
			children: [
				(0, K.jsxs)(on, {
					as: `button`,
					w: `full`,
					align: `center`,
					textAlign: `left`,
					px: 3.5,
					py: 3,
					gap: 2,
					_hover: { bg: `#1b1c26` },
					onClick: r,
					children: [
						(0, K.jsx)(QC, {
							as: S3,
							boxSize: 5,
							color: `blue.200`,
							transition: `transform 0.15s`,
							transform: n ? `rotate(90deg)` : void 0,
						}),
						(0, K.jsx)(lS, { size: `sm`, color: `blue.200`, children: e }),
					],
				}),
				(0, K.jsx)(A7e, {
					in: n,
					animateOpacity: !0,
					unmountOnExit: !0,
					children: (0, K.jsx)(C, {
						px: 3,
						pb: 3,
						pt: 1,
						children: (0, K.jsx)(K7e, { title: e, rows: t, playtime: i }),
					}),
				}),
			],
		}),
	m9e = () => {
		let { profile: e } = (0, k.useContext)(yQ),
			t = e.username,
			n = uX(t),
			[r, i] = k.useState(n ?? null),
			[a, o] = k.useState(t),
			[s, c] = k.useState(t),
			[l, u] = k.useState(n === void 0),
			[d, f] = k.useState(() => new Set([`Overview`])),
			p = (e, t = !1) => {
				e.length < 3 ||
					(uX(e) === void 0 && u(!0),
					lX(e, t)
						.then((t) => {
							i(t), o(e);
						})
						.catch(() => {
							$t({
								title: `Player ${e} does not exist.`,
								status: `error`,
								duration: 5e3,
								position: `top-right`,
							});
						})
						.finally(() => u(!1)));
			};
		(0, k.useEffect)(() => {
			p(t);
		}, []);
		let m = r ? f9e(r) : [],
			h = r?.profile,
			g = (e) =>
				f((t) => {
					let n = new Set(t);
					return n.has(e) ? n.delete(e) : n.add(e), n;
				});
		return (0, K.jsxs)(O, {
			align: `stretch`,
			gap: 3,
			w: `full`,
			children: [
				(0, K.jsx)(`form`, {
					onSubmit: (e) => {
						e.preventDefault(), p(s);
					},
					children: (0, K.jsxs)(q, {
						children: [
							(0, K.jsx)(j3, {
								type: `text`,
								placeholder: `Player Name`,
								onChange: (e) => c(e.target.value),
								value: s,
							}),
							(0, K.jsx)(Wr, {
								w: `auto`,
								type: `submit`,
								disabled: s.length < 3,
								loading: l,
								children: `Search`,
							}),
						],
					}),
				}),
				l && m.length === 0
					? (0, K.jsx)(GC, {
							py: 6,
							children: (0, K.jsx)(w, {
								color: `gray.300`,
								fontSize: D.caption,
								children: `Loading…`,
							}),
						})
					: m.length > 0
						? (0, K.jsxs)(K.Fragment, {
								children: [
									h && (0, K.jsx)(q7e, { profile: h }),
									r?.badges && (0, K.jsx)(U5, { badges: r.badges }),
									(0, K.jsxs)(on, {
										align: `center`,
										justify: `space-between`,
										gap: 3,
										children: [
											(0, K.jsx)(w, {
												color: `gray.400`,
												fontSize: D.caption,
												lineClamp: 1,
												children: h ? `Stats breakdown` : `Showing ${a}`,
											}),
											(0, K.jsxs)(q, {
												gap: 3,
												flexShrink: 0,
												children: [
													(0, K.jsx)(w, {
														as: `button`,
														fontSize: D.caption,
														color: `blue.200`,
														onClick: () => f(new Set(m.map((e) => e.title))),
														_hover: { color: `blue.100` },
														children: `Expand all`,
													}),
													(0, K.jsx)(w, {
														as: `button`,
														fontSize: D.caption,
														color: `blue.200`,
														onClick: () => f(new Set()),
														_hover: { color: `blue.100` },
														children: `Collapse all`,
													}),
												],
											}),
										],
									}),
									(0, K.jsx)(O, {
										align: `stretch`,
										gap: 2,
										children: m.map((e) =>
											(0, K.jsx)(
												p9e,
												{
													title: e.title,
													data: e.data,
													expanded: d.has(e.title),
													onToggle: () => g(e.title),
													playtime: r?.playtime,
												},
												e.title,
											),
										),
									}),
								],
							})
						: (0, K.jsx)(GC, {
								py: 6,
								children: (0, K.jsx)(w, {
									color: `gray.400`,
									fontSize: D.caption,
									children: `No stats to show.`,
								}),
							}),
			],
		});
	},
	G5 = 60 * 1e3,
	K5 = 60 * G5,
	h9e = 24 * K5;
function g9e(e) {
	let t = Math.max(1, Math.ceil(e / G5)),
		n = Math.floor(t / (h9e / G5)),
		r = Math.floor((t % (h9e / G5)) / (K5 / G5)),
		i = t % (K5 / G5),
		a = [];
	return (
		n && a.push(`${n} day${n === 1 ? `` : `s`}`),
		r && a.push(`${r} hour${r === 1 ? `` : `s`}`),
		i && a.push(`${i} minute${i === 1 ? `` : `s`}`),
		a.join(` `)
	);
}
function _9e(e) {
	return e
		.split(/[_\s]+/)
		.filter(Boolean)
		.map((e) => e.charAt(0).toUpperCase() + e.slice(1))
		.join(` `);
}
function v9e(e) {
	let t = new Date(e);
	return isNaN(t.getTime())
		? ``
		: t.toLocaleDateString(void 0, { dateStyle: `medium` });
}
var y9e = ({
		replay: e,
		accent: t,
		accentRgb: n,
		watchLabel: r,
		starting: i,
		disabled: a,
		onWatch: o,
	}) => {
		let s = [
			_9e(e.map),
			e.durationMs ? g9e(e.durationMs) : ``,
			v9e(e.createdAt),
		]
			.filter(Boolean)
			.join(` · `);
		return (0, K.jsxs)(q, {
			role: `button`,
			"aria-disabled": a,
			onClick: a ? void 0 : o,
			w: `full`,
			gap: `0.8em`,
			p: `0.6em`,
			bg: `surface.nested`,
			border: `medium`,
			borderRadius: 8,
			cursor: a ? `default` : `pointer`,
			opacity: a && !i ? 0.55 : 1,
			transition: `background 0.15s ease, border-color 0.15s ease, transform 0.15s ease, opacity 0.15s ease`,
			css: a
				? void 0
				: {
						"&:hover": {
							background: `rgba(255,255,255,0.12)`,
							borderColor: t,
							transform: `translateY(-1px)`,
						},
						"&:hover .replayArrow": {
							opacity: 1,
							transform: `translateX(2px)`,
						},
					},
			children: [
				(0, K.jsx)(GC, {
					flexShrink: 0,
					w: [`2.2em`, `2.5em`],
					h: [`2.2em`, `2.5em`],
					borderRadius: 6,
					bg: `rgba(${n},0.16)`,
					color: t,
					css: { "& svg": { width: `1.1em`, height: `1.1em` } },
					children: i ? (0, K.jsx)(Kt, { size: `sm` }) : (0, K.jsx)(d3, {}),
				}),
				(0, K.jsxs)(O, {
					flex: 1,
					minW: 0,
					align: `start`,
					gap: `0.05em`,
					children: [
						(0, K.jsx)(w, {
							fontSize: D.body,
							fontWeight: 700,
							lineHeight: 1.1,
							lineClamp: 1,
							children: e.name,
						}),
						(0, K.jsx)(w, {
							fontSize: D.caption,
							color: `whiteAlpha.700`,
							lineHeight: 1.15,
							lineClamp: 1,
							children: s,
						}),
					],
				}),
				(0, K.jsx)(w, {
					flexShrink: 0,
					fontSize: D.tiny,
					fontWeight: `bold`,
					letterSpacing: `0.06em`,
					textTransform: `uppercase`,
					color: t,
					children: r,
				}),
				(0, K.jsx)(C, {
					className: `replayArrow`,
					flexShrink: 0,
					opacity: 0.5,
					transition: `opacity 0.15s ease, transform 0.15s ease`,
					css: { "& svg": { width: `0.85em`, height: `0.85em` } },
					children: (0, K.jsx)(v4, { color: `white` }),
				}),
			],
		});
	},
	b9e = ({
		open: e,
		mode: t,
		ui: n,
		modeName: r,
		accent: i,
		accentRgb: a,
		onClose: o,
	}) => {
		let s = k.useContext(Jj),
			[c, l] = k.useState(null),
			[u, d] = k.useState(!1),
			[f, p] = k.useState(null);
		k.useEffect(() => {
			if (!e) return;
			let n = !1;
			return (
				We.userRequest(`/replays/list`, { mode: t })
					.then((e) => {
						n || (l(e.replays.filter((e) => e.status === `ready`)), d(!1));
					})
					.catch(() => {
						n || d(!0);
					}),
				() => {
					n = !0;
				}
			);
		}, [e, t]);
		let m = async (e) => {
			if (f == null) {
				p(e.id);
				try {
					let t = await We.userRequest(`/replays/watch`, { id: e.id });
					nn.success(
						t.alreadyLive
							? `Joining the replay server...`
							: `Starting the replay server...`,
					),
						o(),
						s.connect(t.serverId);
				} catch (e) {
					nn.showError(e);
				} finally {
					p(null);
				}
			}
		};
		return e
			? c == null
				? u
					? (0, K.jsx)(w, {
							fontSize: D.small,
							color: `whiteAlpha.600`,
							textAlign: `center`,
							py: 1,
							children: n.replaysError,
						})
					: (0, K.jsx)(GC, { py: 2, children: (0, K.jsx)(Kt, { size: `sm` }) })
				: c.length === 0
					? (0, K.jsx)(w, {
							fontSize: D.small,
							color: `whiteAlpha.600`,
							textAlign: `center`,
							py: 1,
							children: n.replaysEmpty.replace(`{name}`, r),
						})
					: (0, K.jsx)(O, {
							align: `stretch`,
							gap: `0.6em`,
							children: c.map((e) =>
								(0, K.jsx)(
									y9e,
									{
										replay: e,
										accent: i,
										accentRgb: a,
										watchLabel: n.watchReplay,
										starting: f === e.id,
										disabled: f != null,
										onWatch: () => m(e),
									},
									e.id,
								),
							),
						})
			: null;
	},
	x9e = {
		es: {
			skywars: {
				seoTitle: `Skywars – Batallas en Islas Flotantes | Miniblox`,
				metaDescription: `¡Juega Skywars gratis en tu navegador! Elige un kit, aparece en una isla flotante, saquea el centro y sé el último en pie. Sin descargas.`,
				tagline: `Saquea, construye puentes y lucha en islas flotantes.`,
				intro: `Skywars te deja en tu propia isla en el cielo con un cofre de equipo inicial. Abre tu kit, construye puentes hacia las islas cercanas, consigue mejor botín en el centro y lanza a los demás jugadores al vacío. El último con vida gana la ronda.`,
				how: [
					`Elige un kit y abre los cofres de tu isla para conseguir bloques, armas y armadura.`,
					`Construye puentes hacia otras islas o el centro lleno de botín, pero cuidado con la caída.`,
					`Lanza a los demás jugadores al vacío. El último en pie gana.`,
				],
			},
			eggwars: {
				seoTitle: `EggWars – Protege tu Huevo, Rompe los Demás | Miniblox`,
				metaDescription: `¡Juega EggWars gratis en tu navegador! Protege tu huevo, consigue equipo en los generadores y destruye los demás huevos para ganar. Solo, dúos, tríos o cuartetos.`,
				tagline: `Defiende tu huevo. Destruye los suyos.`,
				intro: `Tu huevo es la vida de tu equipo: mientras esté a salvo, reapareces sin límite. Reúne recursos en tus generadores, compra equipo y bloques, luego cruza con puentes a las islas rivales, rompe sus huevos y elimina al equipo. Juega solo o en dúos, tríos y cuartetos.`,
				how: [
					`Defiende tu huevo con bloques: si se rompe, dejas de reaparecer.`,
					`Párate en los generadores para conseguir hierro, oro y diamantes, y compra equipo en la tienda.`,
					`Construye puentes a las islas enemigas, destruye sus huevos y elimina a los jugadores para ganar.`,
				],
			},
			"murder-mystery": {
				seoTitle: `Murder Mystery – ¿Puedes Descubrir al Asesino? | Miniblox`,
				metaDescription: `¡Juega Murder Mystery gratis en tu navegador! Un asesino secreto, un detective oculto y una sala llena de inocentes. Sobrevive, busca las pistas y no te dejes atrapar.`,
				tagline: `No confíes en nadie. Sobrevive la ronda.`,
				intro: `Todos parecen inocentes, pero un jugador es el asesino secreto que elimina a la gente uno a uno. Los inocentes deben sobrevivir y descubrir quién es, el detective caza al asesino con un arco, y el asesino intenta eliminar a todos sin que lo atrapen.`,
				how: [
					`Como inocente, corre, escóndete y observa quién actúa de forma sospechosa.`,
					`Como detective, encuentra al asesino y abátelo con tu arco.`,
					`Como asesino, disimula y elimina a todos antes de que se acabe el tiempo.`,
				],
			},
			kitpvp: {
				seoTitle: `KitPvP – Elige un Kit y Salta a la Batalla | Miniblox`,
				metaDescription: `¡Juega KitPvP gratis en tu navegador! Elige un kit y lucha a muerte en una arena rápida de todos contra todos. Acumula bajas y sube en la clasificación.`,
				tagline: `Elige un kit. Lucha contra todos.`,
				intro: `Elige un kit personalizado y salta directo a una arena de todos contra todos donde cualquiera es un objetivo. Persigue bajas, esquiva ataques y encadena rachas contra jugadores de todas partes.`,
				how: [
					`Elige un kit cargado de armas, armadura y habilidades.`,
					`Lucha contra todos los demás jugadores de la arena: aquí no hay equipos.`,
					`Encadena bajas y sube en la clasificación.`,
				],
			},
			pvp: {
				seoTitle: `Classic PvP – Sin Kits, Pura Habilidad | Miniblox`,
				metaDescription: `¡Juega Classic PvP gratis en tu navegador! Aparece en una arena abierta y lucha a muerte contra otros jugadores: sin kits, solo puro combate. Sin descargas.`,
				tagline: `Entra en la arena. Lucha a muerte.`,
				intro: `Classic PvP es combate directo: aparece en una arena abierta y enfréntate a otros jugadores cara a cara sin kits ni trucos, solo con tu habilidad. Domina tu puntería, tu ritmo y el bloqueo, persigue bajas y demuestra que eres el mejor luchador de la arena.`,
				how: [
					`Aparece en la arena y toma tu equipo para la pelea.`,
					`Enfréntate a otros jugadores cara a cara: afina tu puntería, tu ritmo y el bloqueo.`,
					`Encadena bajas y sobrevive a todos para demostrar que eres el mejor.`,
				],
			},
			"block-hunt": {
				seoTitle: `Block Hunt – El Escondite Hecho de Bloques | Miniblox`,
				metaDescription: `¡Juega Block Hunt gratis en tu navegador! Disfrázate de bloque y escóndete a plena vista, o únete a los cazadores y encuentra a los escondidos antes de que se acabe el tiempo.`,
				tagline: `Escóndete como bloque. O cázalos a todos.`,
				intro: `Es el escondite con un giro: los escondidos se disfrazan de bloques normales y se camuflan en el mapa, mientras los cazadores corren para encontrarlos a todos antes de que el reloj llegue a cero.`,
				how: [
					`Como escondido, conviértete en un bloque y busca el lugar perfecto para camuflarte.`,
					`Quédate quieto o muévete con sigilo, pero que los cazadores no te descubran.`,
					`Como cazador, registra el mapa y golpea los bloques que ocultan jugadores.`,
				],
			},
			"one-in-the-quiver": {
				seoTitle: `One in the Quiver – Una Flecha, Un Tiro | Miniblox`,
				metaDescription: `¡Juega One in the Quiver gratis en tu navegador! Tienes una sola flecha, y una flecha es todo lo que necesitas. Acierta tus tiros, recupera tu flecha y consigue más bajas.`,
				tagline: `Una flecha. Un tiro. Una baja.`,
				intro: `Empiezas con una sola flecha y una espada. Un impacto directo con el arco es una baja instantánea, y cada baja te da otra flecha. Si fallas, tendrás que abrirte paso con tu espada. Quien tenga más bajas al terminar el tiempo gana.`,
				how: [
					`Dispara tu única flecha: un buen impacto es una baja instantánea.`,
					`Recoge flechas tras cada baja, o recurre a tu espada en el cuerpo a cuerpo.`,
					`Consigue más bajas antes de que se acabe el tiempo.`,
				],
			},
			"bridge-duels": {
				seoTitle: `Bridge Duels – Cruza el Puente y Anota | Miniblox`,
				metaDescription: `¡Juega Bridge Duels gratis en tu navegador! Construye un puente sobre el vacío, marca en la portería rival y tíralo por el borde. El primero en llegar a los puntos gana.`,
				tagline: `Construye, marca y tíralos al vacío.`,
				intro: `Un duelo rápido uno contra uno en dos plataformas separadas por un vacío mortal. Construye un puente con tus bloques, marca al llegar a la portería enemiga y manda a tu rival volando por el borde cuando puedas. El primero en alcanzar la puntuación objetivo gana.`,
				how: [
					`Coloca bloques para cruzar el vacío hacia la portería enemiga.`,
					`Marca puntos al llegar al portal de tu oponente.`,
					`Tira a tu rival del puente para hacerlo retroceder y frenarlo.`,
				],
			},
			spleef: {
				seoTitle: `Spleef – Rompe el Suelo Bajo tus Amigos | Miniblox`,
				metaDescription: `¡Juega Spleef gratis en tu navegador! Rompe los bloques bajo los pies de tus amigos para hacerlos caer y sé el último jugador en pie en la arena.`,
				tagline: `Rompe el suelo. Haz caer a tus amigos.`,
				intro: `Spleef es un caos sencillo: todos están sobre un suelo de bloques, y ganas rompiendo los bloques bajo los demás. Cava rápido, haz caer a la gente y sé el último en pie.`,
				how: [
					`Rompe los bloques bajo los otros jugadores para sacarlos de la arena.`,
					`Sigue en movimiento para que nadie cave el suelo bajo tus pies.`,
					`Sé el último jugador en pie para ganar.`,
				],
			},
			"blitz-build": {
				seoTitle: `Blitz Build – Copia el Modelo a Contrarreloj | Miniblox`,
				metaDescription: `¡Juega Blitz Build gratis en tu navegador! Copia la construcción lo más rápido y fielmente que puedas antes de que se acabe el tiempo. Una veloz carrera de construcción para todos.`,
				tagline: `Copia la construcción. Vence al reloj.`,
				intro: `Una carrera de construcción amistosa: te muestran una construcción y debes recrearla lo más rápido y fielmente posible antes de que se acabe el tiempo. Sin combate: solo bloques, velocidad y buen ojo.`,
				how: [
					`Observa la construcción de ejemplo que te muestran.`,
					`Recréala bloque a bloque lo más rápido que puedas.`,
					`Cuanto más fiel y rápida sea tu copia, mejor será tu puesto.`,
				],
			},
			parkour: {
				seoTitle: `Parkour – Salta por Recorridos Épicos | Miniblox`,
				metaDescription: `¡Juega Parkour gratis en tu navegador! Salta, corre y trepa por difíciles circuitos de obstáculos llenos de trampas de tiempo. Supera el circuito y luego bate tu mejor tiempo.`,
				tagline: `Salta, corre y no mires abajo.`,
				intro: `Pon a prueba tu ritmo y tus nervios en una serie de circuitos de obstáculos llenos de saltos difíciles, cornisas estrechas y trampas ingeniosas. Llega del inicio al final sin caer, y luego inténtalo de nuevo para bajar tu tiempo.`,
				how: [
					`Calcula tus saltos para cruzar huecos, cornisas y obstáculos en movimiento.`,
					`Alcanza los puntos de control para que una caída no te devuelva al inicio.`,
					`Llega al final del circuito y luego intenta batir tu mejor tiempo.`,
				],
			},
			creative: {
				seoTitle: `Modo Creativo – Construye Todo lo que Imagines | Miniblox`,
				metaDescription: `¡Juega en modo Creativo gratis en tu navegador! Construye lo que imagines con bloques ilimitados, vuela por tu mundo y crea con tus amigos. Sin descargas.`,
				tagline: `Bloques ilimitados. Construye lo que sea.`,
				intro: `El modo Creativo te da todos los bloques, sin límites, y la capacidad de volar. Construye casas, castillos, pixel art o ciudades enteras, e invita a tus amigos a crear contigo en el mismo mundo.`,
				how: [
					`Abre tu inventario y elige entre todos los bloques del juego.`,
					`Vuela y coloca o rompe bloques al instante para construir lo que sea.`,
					`Invita a tus amigos a construir juntos en el mismo mundo.`,
				],
			},
			survival: {
				seoTitle: `Survival – Mina, Craftea y Construye tu Mundo | Miniblox`,
				metaDescription: `¡Juega Survival gratis en tu navegador! Reúne recursos, fabrica herramientas, construye una base y sobrevive en un mundo abierto de bloques. Solo o con amigos. Sin descargas.`,
				tagline: `Reúne, fabrica, construye, sobrevive.`,
				intro: `Entra en un mundo abierto de bloques sin nada más que tus puños. Tala árboles, mina recursos, fabrica herramientas y armas, construye una base y sobrevive a todo lo que el mundo te lance, solo o con amigos.`,
				how: [
					`Reúne madera, piedra y comida para empezar.`,
					`Fabrica herramientas, armas y armadura para afrontar retos más difíciles.`,
					`Construye una base, explora, mina y únete a tus amigos.`,
				],
			},
			skyblock: {
				seoTitle: `Skyblock – Convierte una Islita en un Mundo | Miniblox`,
				metaDescription: `¡Juega Skyblock gratis en tu navegador! Sobrevive en una pequeña isla flotante casi sin nada, amplíala bloque a bloque y construye tu propia isla en el cielo.`,
				tagline: `Una pequeña isla. Cielo infinito.`,
				intro: `Empiezas en una pequeña isla flotante con apenas recursos y un montón de cielo vacío a tu alrededor. Aprovecha cada bloque, monta generadores, aumenta tus provisiones y expande poco a poco tu isla hasta convertirla en algo enorme.`,
				how: [
					`Usa tus recursos iniciales con cuidado: no hay tierra a la que recurrir.`,
					`Monta un generador de roca y fuentes renovables de comida y madera.`,
					`Expande tu isla bloque a bloque y afronta nuevos retos.`,
				],
			},
			oneblock: {
				seoTitle: `OneBlock – Un Mundo Entero desde un Solo Bloque | Miniblox`,
				metaDescription: `¡Juega OneBlock gratis en tu navegador! Empieza sobre un único bloque infinito que te da recursos sin parar y construye una isla entera de la nada. Sube de nivel y expándete.`,
				tagline: `Todo empieza con un bloque.`,
				intro: `Todo empieza con un único bloque mágico que nunca se agota: rómpelo y te dará un bloque o un objeto nuevo cada vez. Mínalo una y otra vez para reunir recursos, súbelo de nivel y construye una isla entera de la nada.`,
				how: [
					`Rompe el único bloque una y otra vez: siempre vuelve con algo nuevo.`,
					`Recoge los recursos que suelta para expandirte y construir hacia afuera.`,
					`Sube de nivel tu bloque para desbloquear nuevos materiales y retos.`,
				],
			},
			superflat: {
				seoTitle: `Superflat – Un Lienzo Plano Infinito para Crear | Miniblox`,
				metaDescription: `¡Juega Superflat gratis en tu navegador! Construye sobre un lienzo plano e infinito, sin estructuras, con bloques ilimitados. Vuela y construye lo que sea con amigos.`,
				tagline: `Un lienzo plano. Bloques ilimitados.`,
				intro: `Superflat es el modo creativo en un mundo perfectamente plano y vacío: sin colinas, sin árboles, nada en tu camino. Tienes todos los bloques, la capacidad de volar y un lienzo limpio que se extiende sin fin, así que es el lugar ideal para planear grandes construcciones, mecanismos de redstone o pixel art con amigos.`,
				how: [
					`Abre tu inventario y elige entre todos los bloques del juego.`,
					`Vuela por el mundo plano y coloca o rompe bloques al instante.`,
					`Diseña construcciones enormes sobre el lienzo limpio y crea con amigos.`,
				],
			},
			plots: {
				seoTitle: `Plots – Reclama tu Parcela y Ponte a Construir | Miniblox`,
				metaDescription: `¡Juega Plots gratis en tu navegador! Reclama tu propia parcela en un mundo creativo compartido, construye lo que quieras con bloques ilimitados y presúmela. Sin descargas.`,
				tagline: `Reclama una parcela. Hazla tuya.`,
				intro: `Plots te da tu propio terreno en un mundo creativo compartido para construir a tu gusto. Reclama una parcela gratis, llénala con bloques ilimitados y quedará protegida como tu espacio personal; luego pasea y descubre lo que están construyendo los demás cerca de ti.`,
				how: [
					`Reclama una parcela gratuita y protegida para ti.`,
					`Construye en ella lo que quieras con bloques ilimitados y vuelo.`,
					`Explora el vecindario y mira lo que han creado otros jugadores.`,
				],
			},
		},
		"pt-BR": {
			skywars: {
				seoTitle: `Skywars – Batalhas em Ilhas Flutuantes | Miniblox`,
				metaDescription: `Jogue Skywars grátis no navegador! Escolha um kit, apareça numa ilha flutuante, saqueie o centro e seja o último de pé. Sem download.`,
				tagline: `Saqueie, construa pontes e lute em ilhas flutuantes.`,
				intro: `Skywars solta você na sua própria ilha no céu com um baú de equipamento inicial. Abra seu kit, construa pontes até as ilhas ao redor, pegue loot melhor no centro e empurre os outros jogadores para o vazio. O último vivo vence a rodada.`,
				how: [
					`Escolha um kit e abra os baús da sua ilha para pegar blocos, armas e armadura.`,
					`Construa pontes até outras ilhas ou o centro cheio de loot — mas cuidado com a queda.`,
					`Empurre os outros jogadores para o vazio. O último de pé vence.`,
				],
			},
			eggwars: {
				seoTitle: `EggWars – Proteja seu Ovo, Quebre os Outros | Miniblox`,
				metaDescription: `Jogue EggWars grátis no navegador! Proteja seu ovo, junte equipamento nos geradores e destrua todos os outros ovos para vencer. Solo, duplas, trios ou quartetos.`,
				tagline: `Defenda seu ovo. Destrua os deles.`,
				intro: `Seu ovo é a vida do seu time — enquanto ele estiver a salvo, você renasce infinitamente. Junte recursos nos seus geradores, compre equipamento e blocos, depois faça pontes até as ilhas rivais, quebre os ovos deles e elimine o time. Jogue solo ou em duplas, trios e quartetos.`,
				how: [
					`Defenda seu ovo com blocos — se ele quebrar, você para de renascer.`,
					`Fique sobre os geradores para juntar ferro, ouro e diamantes, e compre equipamento na loja.`,
					`Faça pontes até as ilhas inimigas, destrua os ovos deles e finalize os jogadores para vencer.`,
				],
			},
			"murder-mystery": {
				seoTitle: `Murder Mystery – Consegue Descobrir o Assassino? | Miniblox`,
				metaDescription: `Jogue Murder Mystery grátis no navegador! Um assassino secreto, um detetive escondido e uma sala cheia de inocentes. Sobreviva, ache as pistas e não seja pego.`,
				tagline: `Não confie em ninguém. Sobreviva à rodada.`,
				intro: `Todo mundo parece inocente — mas um jogador é o assassino secreto eliminando as pessoas uma a uma. Os inocentes precisam sobreviver e descobrir quem é, o detetive caça o assassino com um arco, e o assassino tenta eliminar todo mundo sem ser pego.`,
				how: [
					`Como inocente, corra, esconda-se e observe quem está agindo de forma suspeita.`,
					`Como detetive, encontre o assassino e o derrube com seu arco.`,
					`Como assassino, disfarce-se e elimine todos antes que o tempo acabe.`,
				],
			},
			kitpvp: {
				seoTitle: `KitPvP – Escolha um Kit e Caia na Batalha | Miniblox`,
				metaDescription: `Jogue KitPvP grátis no navegador! Escolha um kit e lute até a morte numa arena rápida de todos contra todos. Acumule abates e suba no ranking.`,
				tagline: `Escolha um kit. Lute contra todos.`,
				intro: `Escolha um kit personalizado e pule direto para uma arena de todos contra todos onde qualquer um é alvo. Persiga abates, desvie de ataques e emende sequências contra jogadores do mundo todo.`,
				how: [
					`Escolha um kit cheio de armas, armadura e habilidades.`,
					`Lute contra todos os outros jogadores da arena — aqui não há times.`,
					`Emende abates e suba no ranking.`,
				],
			},
			pvp: {
				seoTitle: `Classic PvP – Sem Kits, Só Habilidade | Miniblox`,
				metaDescription: `Jogue Classic PvP grátis no navegador! Apareça numa arena aberta e lute até a morte contra outros jogadores — sem kits, só combate puro. Sem download.`,
				tagline: `Entre na arena. Lute até a morte.`,
				intro: `Classic PvP é combate direto — apareça numa arena aberta e enfrente outros jogadores cara a cara sem kits e sem truques, só com sua habilidade. Domine sua mira, seu tempo e o bloqueio, persiga abates e prove que é o melhor lutador da arena.`,
				how: [
					`Apareça na arena e pegue seu equipamento para a luta.`,
					`Enfrente outros jogadores cara a cara — afie sua mira, seu tempo e o bloqueio.`,
					`Emende abates e sobreviva a todos para provar que é o melhor.`,
				],
			},
			"block-hunt": {
				seoTitle: `Block Hunt – Esconde-Esconde em Forma de Bloco | Miniblox`,
				metaDescription: `Jogue Block Hunt grátis no navegador! Disfarce-se de bloco e esconda-se à vista de todos, ou entre para os caçadores e ache os escondidos antes que o tempo acabe.`,
				tagline: `Esconda-se como bloco. Ou cace todos eles.`,
				intro: `É o esconde-esconde com uma reviravolta: os escondidos se disfarçam de blocos comuns e se camuflam no mapa, enquanto os caçadores correm para achar cada um deles antes que o relógio zere.`,
				how: [
					`Como escondido, vire um bloco e ache o lugar perfeito para se camuflar.`,
					`Fique parado ou mova-se furtivamente — mas não deixe os caçadores te notarem.`,
					`Como caçador, vasculhe o mapa e quebre os blocos que escondem jogadores.`,
				],
			},
			"one-in-the-quiver": {
				seoTitle: `One in the Quiver – Uma Flecha, Um Tiro | Miniblox`,
				metaDescription: `Jogue One in the Quiver grátis no navegador! Você tem uma flecha — e uma flecha é tudo que precisa. Acerte seus tiros, recupere sua flecha e faça mais abates.`,
				tagline: `Uma flecha. Um tiro. Um abate.`,
				intro: `Você começa com uma única flecha e uma espada. Um acerto direto com o arco é um abate instantâneo — e cada abate te dá outra flecha. Se errar, vai ter que se virar com a espada. Quem tiver mais abates no fim do tempo vence.`,
				how: [
					`Dispare sua única flecha — um acerto limpo é um abate instantâneo.`,
					`Pegue flechas após os abates, ou recorra à espada no corpo a corpo.`,
					`Faça mais abates antes que o tempo acabe.`,
				],
			},
			"bridge-duels": {
				seoTitle: `Bridge Duels – Atravesse a Ponte e Marque | Miniblox`,
				metaDescription: `Jogue Bridge Duels grátis no navegador! Faça uma ponte sobre o vão, pontue no gol do rival e o empurre para fora da borda. O primeiro a atingir os pontos vence.`,
				tagline: `Construa, pontue e empurre para fora.`,
				intro: `Um duelo rápido de um contra um em duas plataformas separadas por um vão mortal. Faça uma ponte com seus blocos, pontue ao alcançar o gol inimigo e mande seu rival voando para fora da borda sempre que puder. O primeiro a atingir a pontuação-alvo vence.`,
				how: [
					`Coloque blocos para atravessar o vão até o gol inimigo.`,
					`Marque pontos ao alcançar o portal do seu oponente.`,
					`Derrube seu rival da ponte para fazê-lo recuar e atrasá-lo.`,
				],
			},
			spleef: {
				seoTitle: `Spleef – Quebre o Chão Sob os seus Amigos | Miniblox`,
				metaDescription: `Jogue Spleef grátis no navegador! Quebre os blocos sob os pés dos seus amigos para derrubá-los e seja o último jogador de pé na arena.`,
				tagline: `Quebre o chão. Derrube seus amigos.`,
				intro: `Spleef é um caos simples: todo mundo fica sobre um chão de blocos, e você vence quebrando os blocos embaixo dos outros. Cave rápido, faça as pessoas caírem e seja o último de pé.`,
				how: [
					`Quebre os blocos embaixo dos outros jogadores para tirá-los da arena.`,
					`Continue se movendo para que ninguém cave o chão embaixo de você.`,
					`Seja o último jogador de pé para vencer.`,
				],
			},
			"blitz-build": {
				seoTitle: `Blitz Build – Copie a Construção Contra o Relógio | Miniblox`,
				metaDescription: `Jogue Blitz Build grátis no navegador! Copie a construção o mais rápido e fiel que conseguir antes que o tempo acabe. Uma corrida veloz de construção para todos.`,
				tagline: `Copie a construção. Vença o relógio.`,
				intro: `Uma corrida de construção amigável: mostram uma construção e você precisa recriá-la o mais rápido e fiel possível antes que o tempo acabe. Sem combate — só blocos, velocidade e um bom olho.`,
				how: [
					`Observe a construção de exemplo mostrada a você.`,
					`Recrie-a bloco por bloco o mais rápido que conseguir.`,
					`Quanto mais fiel e rápida for sua cópia, melhor sua colocação.`,
				],
			},
			parkour: {
				seoTitle: `Parkour – Salte por Percursos Épicos | Miniblox`,
				metaDescription: `Jogue Parkour grátis no navegador! Pule, corra e escale por circuitos de obstáculos cheios de armadilhas de tempo. Vença o circuito e depois supere seu melhor tempo.`,
				tagline: `Pule, corra e não olhe para baixo.`,
				intro: `Teste seu tempo e seus nervos em uma série de circuitos de obstáculos cheios de saltos difíceis, beiradas estreitas e armadilhas espertas. Vá do início ao fim sem cair — depois tente de novo e melhore seu tempo.`,
				how: [
					`Cronometre seus saltos para cruzar vãos, beiradas e obstáculos em movimento.`,
					`Alcance os checkpoints para que uma queda não te mande lá para o começo.`,
					`Chegue ao fim do circuito e depois tente superar seu melhor tempo.`,
				],
			},
			creative: {
				seoTitle: `Modo Criativo – Construa Tudo o que Imaginar | Miniblox`,
				metaDescription: `Jogue no modo Criativo grátis no navegador! Construa o que imaginar com blocos ilimitados, voe pelo seu mundo e crie com os amigos. Sem download.`,
				tagline: `Blocos ilimitados. Construa qualquer coisa.`,
				intro: `O modo Criativo te dá todos os blocos, sem limites, e o poder de voar. Construa casas, castelos, pixel art ou cidades inteiras, e convide amigos para criar com você no mesmo mundo.`,
				how: [
					`Abra seu inventário e escolha entre todos os blocos do jogo.`,
					`Voe e coloque ou quebre blocos na hora para construir qualquer coisa.`,
					`Convide amigos para construir juntos no mesmo mundo.`,
				],
			},
			survival: {
				seoTitle: `Survival – Minere, Crie e Construa seu Mundo | Miniblox`,
				metaDescription: `Jogue Survival grátis no navegador! Junte recursos, fabrique ferramentas, construa uma base e sobreviva num mundo aberto de blocos. Solo ou com amigos. Sem download.`,
				tagline: `Junte, fabrique, construa, sobreviva.`,
				intro: `Entre num mundo aberto de blocos sem nada além dos seus punhos. Corte árvores, minere recursos, fabrique ferramentas e armas, construa uma base e sobreviva a tudo que o mundo lançar em você — solo ou com amigos.`,
				how: [
					`Junte madeira, pedra e comida para começar.`,
					`Fabrique ferramentas, armas e armadura para encarar desafios mais difíceis.`,
					`Construa uma base, explore, minere e junte-se aos amigos.`,
				],
			},
			skyblock: {
				seoTitle: `Skyblock – Transforme uma Ilhota em um Mundo | Miniblox`,
				metaDescription: `Jogue Skyblock grátis no navegador! Sobreviva numa pequena ilha flutuante quase sem nada, expanda-a bloco por bloco e construa sua própria ilha no céu.`,
				tagline: `Uma ilhota. Céu infinito.`,
				intro: `Você começa numa pequena ilha flutuante com pouquíssimos recursos e um monte de céu vazio ao redor. Aproveite cada bloco, monte geradores, aumente seus suprimentos e vá expandindo sua ilha aos poucos até algo enorme.`,
				how: [
					`Use seus recursos iniciais com cuidado — não há terra para recorrer.`,
					`Monte um gerador de pedregulho e fontes renováveis de comida e madeira.`,
					`Expanda sua ilha bloco por bloco e encare novos desafios.`,
				],
			},
			oneblock: {
				seoTitle: `OneBlock – Um Mundo Inteiro de um Único Bloco | Miniblox`,
				metaDescription: `Jogue OneBlock grátis no navegador! Comece sobre um único bloco infinito que dá recursos sem parar e construa uma ilha inteira do nada. Suba de nível e expanda.`,
				tagline: `Tudo começa com um bloco.`,
				intro: `Tudo começa com um único bloco mágico que nunca acaba — quebre-o e ele te dá um bloco ou item novo toda vez. Minere-o de novo e de novo para juntar recursos, suba o nível dele e construa uma ilha inteira do nada.`,
				how: [
					`Quebre o único bloco de novo e de novo — ele sempre volta com algo novo.`,
					`Recolha os recursos que ele solta para expandir e construir para fora.`,
					`Suba o nível do seu bloco para desbloquear novos materiais e desafios.`,
				],
			},
			superflat: {
				seoTitle: `Superflat – Uma Tela Plana Infinita para Criar | Miniblox`,
				metaDescription: `Jogue Superflat grátis no navegador! Construa sobre uma tela plana e infinita, sem estruturas, com blocos ilimitados. Voe e construa qualquer coisa com os amigos.`,
				tagline: `Uma tela plana. Blocos ilimitados.`,
				intro: `Superflat é o modo criativo em um mundo perfeitamente plano e vazio — sem colinas, sem árvores, nada no seu caminho. Você tem todos os blocos, o poder de voar e uma tela limpa que se estende sem fim, então é o lugar ideal para planejar grandes construções, mecanismos de redstone ou pixel art com os amigos.`,
				how: [
					`Abra seu inventário e escolha entre todos os blocos do jogo.`,
					`Voe pelo mundo plano e coloque ou quebre blocos na hora.`,
					`Monte construções enormes na tela limpa e crie com os amigos.`,
				],
			},
			plots: {
				seoTitle: `Plots – Reivindique seu Lote e Construa | Miniblox`,
				metaDescription: `Jogue Plots grátis no navegador! Reivindique seu próprio lote num mundo criativo compartilhado, construa o que quiser com blocos ilimitados e mostre para todos. Sem download.`,
				tagline: `Reivindique um lote. Faça dele seu.`,
				intro: `Plots te dá seu próprio pedaço de terra num mundo criativo compartilhado para construir do seu jeito. Reivindique um lote grátis, encha-o com blocos ilimitados e ele fica protegido como seu espaço pessoal — depois passeie e veja o que todo mundo está construindo por perto.`,
				how: [
					`Reivindique um lote grátis e protegido só seu.`,
					`Construa nele o que quiser com blocos ilimitados e voo.`,
					`Explore a vizinhança e veja o que outros jogadores criaram.`,
				],
			},
		},
		fr: {
			skywars: {
				seoTitle: `Skywars – Batailles sur des Îles Volantes | Miniblox`,
				metaDescription: `Joue à Skywars gratuitement dans ton navigateur ! Choisis un kit, apparais sur une île volante, pille le centre et sois le dernier survivant. Sans téléchargement.`,
				tagline: `Pille, construis des ponts et combats sur des îles volantes.`,
				intro: `Skywars te dépose sur ta propre île dans le ciel avec un coffre d'équipement de départ. Ouvre ton kit, construis des ponts vers les îles voisines, récupère du meilleur butin au centre et projette les autres joueurs dans le vide. Le dernier en vie remporte la manche.`,
				how: [
					`Choisis un kit et ouvre les coffres de ton île pour des blocs, des armes et une armure.`,
					`Construis des ponts vers les autres îles ou le centre rempli de butin, mais attention à la chute.`,
					`Projette les autres joueurs dans le vide. Le dernier debout gagne.`,
				],
			},
			eggwars: {
				seoTitle: `EggWars – Protège ton Œuf, Casse les Leurs | Miniblox`,
				metaDescription: `Joue à EggWars gratuitement dans ton navigateur ! Protège ton œuf, récupère de l'équipement aux générateurs et détruis tous les autres œufs pour gagner. Solo, duo, trio ou quatuor.`,
				tagline: `Défends ton œuf. Détruis les leurs.`,
				intro: `Ton œuf est la vie de ton équipe : tant qu'il est intact, tu réapparais sans fin. Récupère des ressources à tes générateurs, achète de l'équipement et des blocs, puis rejoins les îles rivales par des ponts, brise leurs œufs et élimine l'équipe. Joue en solo ou à plusieurs en duo, trio et quatuor.`,
				how: [
					`Défends ton œuf avec des blocs : s'il se brise, tu ne réapparais plus.`,
					`Tiens-toi sur les générateurs pour récolter fer, or et diamants, puis achète de l'équipement à la boutique.`,
					`Rejoins les îles ennemies par des ponts, détruis leurs œufs, puis achève les joueurs pour gagner.`,
				],
			},
			"murder-mystery": {
				seoTitle: `Murder Mystery – Sauras-tu Démasquer le Tueur ? | Miniblox`,
				metaDescription: `Joue à Murder Mystery gratuitement dans ton navigateur ! Un meurtrier secret, un détective caché et une salle pleine d'innocents. Survis, repère les indices et ne te fais pas prendre.`,
				tagline: `Ne fais confiance à personne. Survis à la manche.`,
				intro: `Tout le monde a l'air innocent, mais un joueur est le meurtrier secret qui élimine les gens un par un. Les innocents doivent survivre et deviner qui c'est, le détective traque le tueur avec un arc, et le meurtrier tente d'éliminer tout le monde sans se faire prendre.`,
				how: [
					`En tant qu'innocent, cours, cache-toi et surveille ceux qui agissent bizarrement.`,
					`En tant que détective, trouve le meurtrier et abats-le avec ton arc.`,
					`En tant que meurtrier, fais-toi discret et élimine tout le monde avant la fin du temps.`,
				],
			},
			kitpvp: {
				seoTitle: `KitPvP – Choisis un Kit et Fonce au Combat | Miniblox`,
				metaDescription: `Joue à KitPvP gratuitement dans ton navigateur ! Choisis un kit et bats-toi jusqu'à la mort dans une arène rapide en chacun pour soi. Enchaîne les éliminations et grimpe au classement.`,
				tagline: `Choisis un kit. Combats tout le monde.`,
				intro: `Choisis un kit personnalisé et plonge directement dans une arène en chacun pour soi où tout le monde est une cible. Cours après les éliminations, esquive les attaques et enchaîne les séries face à des joueurs du monde entier.`,
				how: [
					`Choisis un kit rempli d'armes, d'armure et de capacités.`,
					`Combats tous les autres joueurs de l'arène : ici, il n'y a pas d'équipes.`,
					`Enchaîne les éliminations et grimpe au classement.`,
				],
			},
			pvp: {
				seoTitle: `Classic PvP – Sans Kits, que du Talent | Miniblox`,
				metaDescription: `Joue à Classic PvP gratuitement dans ton navigateur ! Apparais dans une arène ouverte et bats-toi jusqu'à la mort contre d'autres joueurs : sans kit, juste du combat pur. Sans téléchargement.`,
				tagline: `Entre dans l'arène. Bats-toi jusqu'à la mort.`,
				intro: `Classic PvP, c'est du combat pur : apparais dans une arène ouverte et affronte d'autres joueurs face à face, sans kit ni gadget, juste avec ton talent. Maîtrise ta visée, ton timing et ta parade, cours après les éliminations et prouve que tu es le meilleur combattant de l'arène.`,
				how: [
					`Apparais dans l'arène et récupère ton équipement pour le combat.`,
					`Affronte d'autres joueurs face à face : affûte ta visée, ton timing et ta parade.`,
					`Enchaîne les éliminations et survis à tous pour prouver que tu es le meilleur.`,
				],
			},
			"block-hunt": {
				seoTitle: `Block Hunt – Cache-Cache Version Blocs | Miniblox`,
				metaDescription: `Joue à Block Hunt gratuitement dans ton navigateur ! Déguise-toi en bloc et cache-toi à la vue de tous, ou rejoins les chasseurs et trouve les cachés avant la fin du temps.`,
				tagline: `Cache-toi en bloc. Ou chasse-les tous.`,
				intro: `C'est un cache-cache avec une touche en plus : les cachés se déguisent en blocs ordinaires et se fondent dans la carte, tandis que les chasseurs se dépêchent de les débusquer tous avant que le chrono n'atteigne zéro.`,
				how: [
					`En tant que caché, transforme-toi en bloc et trouve l'endroit parfait pour te fondre dans le décor.`,
					`Reste immobile ou déplace-toi discrètement, mais ne te fais pas repérer par les chasseurs.`,
					`En tant que chasseur, fouille la carte et brise les blocs qui cachent des joueurs.`,
				],
			},
			"one-in-the-quiver": {
				seoTitle: `One in the Quiver – Une Flèche, Un Tir | Miniblox`,
				metaDescription: `Joue à One in the Quiver gratuitement dans ton navigateur ! Tu n'as qu'une flèche, et une flèche suffit. Vise juste, récupère ta flèche et réalise le plus d'éliminations.`,
				tagline: `Une flèche. Un tir. Une élimination.`,
				intro: `Tu commences avec une seule flèche et une épée. Un tir direct à l'arc élimine instantanément, et chaque élimination te redonne une flèche. Rate ton tir, et tu devras te battre à l'épée pour t'en sortir. Le plus d'éliminations à la fin du temps l'emporte.`,
				how: [
					`Tire ton unique flèche : un tir propre élimine instantanément.`,
					`Récupère les flèches après tes éliminations, ou compte sur ton épée au corps à corps.`,
					`Réalise le plus d'éliminations avant la fin du temps.`,
				],
			},
			"bridge-duels": {
				seoTitle: `Bridge Duels – Traverse le Pont et Marque | Miniblox`,
				metaDescription: `Joue à Bridge Duels gratuitement dans ton navigateur ! Construis un pont au-dessus du vide, marque dans le but adverse et fais tomber ton rival du bord. Le premier aux points gagne.`,
				tagline: `Construis, marque et fais-les tomber.`,
				intro: `Un duel rapide en un contre un sur deux plateformes séparées par un vide mortel. Construis un pont avec tes blocs, marque en atteignant le but ennemi et envoie ton rival valser par-dessus le bord dès que tu peux. Le premier à atteindre le score cible gagne.`,
				how: [
					`Pose des blocs pour franchir le vide vers le but ennemi.`,
					`Marque des points en atteignant le portail de ton adversaire.`,
					`Fais tomber ton rival du pont pour le renvoyer en arrière et le ralentir.`,
				],
			},
			spleef: {
				seoTitle: `Spleef – Casse le Sol Sous tes Amis | Miniblox`,
				metaDescription: `Joue à Spleef gratuitement dans ton navigateur ! Casse les blocs sous les pieds de tes amis pour les faire tomber et sois le dernier joueur debout dans l'arène.`,
				tagline: `Casse le sol. Fais tomber tes amis.`,
				intro: `Spleef, c'est un chaos tout simple : tout le monde se tient sur un sol de blocs, et tu gagnes en cassant les blocs sous les autres. Creuse vite, fais tomber les gens et sois le dernier debout.`,
				how: [
					`Casse les blocs sous les autres joueurs pour les faire sortir de l'arène.`,
					`Continue à bouger pour que personne ne creuse le sol sous tes pieds.`,
					`Sois le dernier joueur debout pour gagner.`,
				],
			},
			"blitz-build": {
				seoTitle: `Blitz Build – Copie le Modèle Contre la Montre | Miniblox`,
				metaDescription: `Joue à Blitz Build gratuitement dans ton navigateur ! Copie la construction le plus vite et le plus fidèlement possible avant la fin du chrono. Une course de construction rapide pour tous.`,
				tagline: `Copie la construction. Bats le chrono.`,
				intro: `Une course de construction amicale : on te montre une construction et tu dois la recréer le plus vite et le plus fidèlement possible avant la fin du temps. Sans combat : juste des blocs, de la vitesse et un bon œil.`,
				how: [
					`Observe la construction d'exemple qu'on te montre.`,
					`Recrée-la bloc par bloc le plus vite possible.`,
					`Plus ta copie est fidèle et rapide, meilleur est ton classement.`,
				],
			},
			parkour: {
				seoTitle: `Parkour – Saute à Travers des Parcours Épiques | Miniblox`,
				metaDescription: `Joue au Parkour gratuitement dans ton navigateur ! Saute, cours et grimpe à travers des parcours d'obstacles pleins de pièges de timing. Termine le parcours, puis bats ton meilleur temps.`,
				tagline: `Saute, cours et ne regarde pas en bas.`,
				intro: `Mets à l'épreuve ton timing et tes nerfs sur une série de parcours d'obstacles pleins de sauts délicats, de rebords étroits et de pièges astucieux. Va du début à la fin sans tomber, puis recommence pour battre ton temps.`,
				how: [
					`Calcule tes sauts pour franchir trous, rebords et obstacles mobiles.`,
					`Atteins les checkpoints pour qu'une chute ne te renvoie pas tout au début.`,
					`Atteins la fin du parcours, puis essaie de battre ton meilleur temps.`,
				],
			},
			creative: {
				seoTitle: `Mode Créatif – Construis Tout ce que tu Imagines | Miniblox`,
				metaDescription: `Joue en mode Créatif gratuitement dans ton navigateur ! Construis tout ce que tu imagines avec des blocs illimités, vole dans ton monde et crée avec tes amis. Sans téléchargement.`,
				tagline: `Blocs illimités. Construis tout ce que tu veux.`,
				intro: `Le mode Créatif te donne tous les blocs, sans limite, et le pouvoir de voler. Construis des maisons, des châteaux, du pixel art ou des villes entières, et invite tes amis à créer à tes côtés dans le même monde.`,
				how: [
					`Ouvre ton inventaire et choisis parmi tous les blocs du jeu.`,
					`Vole et pose ou casse des blocs instantanément pour construire tout ce que tu veux.`,
					`Invite tes amis à construire ensemble dans le même monde.`,
				],
			},
			survival: {
				seoTitle: `Survival – Mine, Fabrique et Construis ton Monde | Miniblox`,
				metaDescription: `Joue à Survival gratuitement dans ton navigateur ! Récolte des ressources, fabrique des outils, construis une base et survis dans un monde ouvert en blocs. En solo ou entre amis. Sans téléchargement.`,
				tagline: `Récolte, fabrique, construis, survis.`,
				intro: `Plonge dans un monde ouvert en blocs avec pour seule arme tes poings. Coupe des arbres, mine des ressources, fabrique des outils et des armes, construis une base et survis à tout ce que le monde t'envoie, en solo ou entre amis.`,
				how: [
					`Récolte du bois, de la pierre et de la nourriture pour bien démarrer.`,
					`Fabrique des outils, des armes et une armure pour relever des défis plus difficiles.`,
					`Construis une base, explore, mine et fais équipe avec tes amis.`,
				],
			},
			skyblock: {
				seoTitle: `Skyblock – D'un Petit Îlot à un Monde Entier | Miniblox`,
				metaDescription: `Joue à Skyblock gratuitement dans ton navigateur ! Survis sur une petite île volante presque sans rien, agrandis-la bloc par bloc et construis ta propre île dans le ciel.`,
				tagline: `Une petite île. Un ciel infini.`,
				intro: `Tu commences sur une petite île volante avec à peine quelques ressources et un immense ciel vide autour de toi. Exploite chaque bloc, installe des générateurs, augmente tes réserves et agrandis peu à peu ton île jusqu'à en faire quelque chose d'énorme.`,
				how: [
					`Utilise tes ressources de départ avec soin : il n'y a pas de terre où te rabattre.`,
					`Installe un générateur de pierre et des sources renouvelables de nourriture et de bois.`,
					`Agrandis ton île bloc par bloc et relève de nouveaux défis.`,
				],
			},
			oneblock: {
				seoTitle: `OneBlock – Un Monde Entier à Partir d'un Bloc | Miniblox`,
				metaDescription: `Joue à OneBlock gratuitement dans ton navigateur ! Commence sur un unique bloc infini qui donne sans cesse de nouvelles ressources et construis une île entière à partir de rien. Monte de niveau et agrandis-toi.`,
				tagline: `Tout commence avec un seul bloc.`,
				intro: `Tout commence avec un unique bloc magique qui ne s'épuise jamais : casse-le et il te donne un nouveau bloc ou objet à chaque fois. Mine-le encore et encore pour récolter des ressources, monte-le en niveau et construis une île entière à partir de rien.`,
				how: [
					`Casse l'unique bloc encore et encore : il revient toujours avec quelque chose de nouveau.`,
					`Récupère les ressources qu'il lâche pour t'agrandir et construire vers l'extérieur.`,
					`Monte ton bloc en niveau pour débloquer de nouveaux matériaux et défis.`,
				],
			},
			superflat: {
				seoTitle: `Superflat – Un Monde Plat Infini pour Construire | Miniblox`,
				metaDescription: `Joue à Superflat gratuitement dans ton navigateur ! Construis sur une toile plate et infinie, sans structures, avec des blocs illimités. Vole et construis tout ce que tu veux avec tes amis.`,
				tagline: `Une toile plate. Des blocs illimités.`,
				intro: `Superflat, c'est le mode créatif sur un monde parfaitement plat et vide : pas de collines, pas d'arbres, rien sur ton chemin. Tu as tous les blocs, le pouvoir de voler et une toile vierge qui s'étend à l'infini, l'endroit idéal pour planifier de grandes constructions, des mécanismes de redstone ou du pixel art entre amis.`,
				how: [
					`Ouvre ton inventaire et choisis parmi tous les blocs du jeu.`,
					`Vole à travers le monde plat et pose ou casse des blocs instantanément.`,
					`Dispose d'énormes constructions sur la toile vierge et crée avec tes amis.`,
				],
			},
			plots: {
				seoTitle: `Plots – Réclame ta Parcelle et Construis | Miniblox`,
				metaDescription: `Joue à Plots gratuitement dans ton navigateur ! Réclame ta propre parcelle dans un monde créatif partagé, construis ce que tu veux avec des blocs illimités et montre-le. Sans téléchargement.`,
				tagline: `Réclame une parcelle. Fais-en la tienne.`,
				intro: `Plots te donne ton propre terrain dans un monde créatif partagé pour construire comme tu veux. Réclame une parcelle gratuite, remplis-la de blocs illimités et elle reste protégée comme ton espace personnel ; puis balade-toi et découvre ce que les autres construisent à côté.`,
				how: [
					`Réclame une parcelle gratuite et protégée rien qu'à toi.`,
					`Construis dessus tout ce que tu veux avec des blocs illimités et le vol.`,
					`Explore le voisinage et regarde ce que les autres joueurs ont créé.`,
				],
			},
		},
		de: {
			skywars: {
				seoTitle: `Skywars – Kämpfe auf schwebenden Inseln | Miniblox`,
				metaDescription: `Spiele Skywars kostenlos im Browser! Wähle ein Kit, erscheine auf einer schwebenden Insel, plündere die Mitte und sei der letzte Überlebende. Ohne Download.`,
				tagline: `Plündere, baue Brücken und kämpfe auf schwebenden Inseln.`,
				intro: `Skywars setzt dich auf deiner eigenen Himmelsinsel mit einer Truhe voll Startausrüstung ab. Öffne dein Kit, baue Brücken zu den umliegenden Inseln, schnapp dir bessere Beute aus der Mitte und stoße alle anderen Spieler in die Leere. Wer als Letzter lebt, gewinnt die Runde.`,
				how: [
					`Wähle ein Kit und öffne die Truhen auf deiner Insel für Blöcke, Waffen und Rüstung.`,
					`Baue Brücken zu anderen Inseln oder zur beutereichen Mitte – aber pass auf den Absturz auf.`,
					`Stoße die anderen Spieler in die Leere. Wer als Letzter steht, gewinnt.`,
				],
			},
			eggwars: {
				seoTitle: `EggWars – Schütze dein Ei, zerstöre ihre | Miniblox`,
				metaDescription: `Spiele EggWars kostenlos im Browser! Beschütze dein Ei, sammle Ausrüstung an Generatoren und zerstöre alle anderen Eier, um zu gewinnen. Solo, Doppel, Trio oder Quad.`,
				tagline: `Verteidige dein Ei. Zerstöre ihre.`,
				intro: `Dein Ei ist das Leben deines Teams – solange es sicher ist, respawnst du endlos. Sammle Ressourcen an deinen Generatoren, kaufe Ausrüstung und Blöcke, baue dann Brücken zu den gegnerischen Inseln, zerschlage ihre Eier und schalte das Team aus. Spiele solo oder im Team als Doppel, Trio und Quad.`,
				how: [
					`Verteidige dein Ei mit Blöcken – zerbricht es, respawnst du nicht mehr.`,
					`Stell dich auf Generatoren, um Eisen, Gold und Diamanten zu sammeln, und kaufe Ausrüstung im Shop.`,
					`Baue Brücken zu feindlichen Inseln, zerstöre ihre Eier und schalte dann die Spieler aus, um zu gewinnen.`,
				],
			},
			"murder-mystery": {
				seoTitle: `Murder Mystery – Findest du den Mörder? | Miniblox`,
				metaDescription: `Spiele Murder Mystery kostenlos im Browser! Ein geheimer Mörder, ein versteckter Detektiv und ein Raum voller Unschuldiger. Überlebe, finde die Hinweise und lass dich nicht erwischen.`,
				tagline: `Vertraue niemandem. Überlebe die Runde.`,
				intro: `Alle sehen unschuldig aus – aber ein Spieler ist der geheime Mörder, der einen nach dem anderen ausschaltet. Die Unschuldigen müssen überleben und herausfinden, wer es ist, der Detektiv jagt den Mörder mit einem Bogen, und der Mörder versucht, alle auszuschalten, ohne erwischt zu werden.`,
				how: [
					`Als Unschuldiger: renne, versteck dich und beobachte, wer sich verdächtig verhält.`,
					`Als Detektiv: finde den Mörder und strecke ihn mit deinem Bogen nieder.`,
					`Als Mörder: bleib unauffällig und schalte alle aus, bevor die Zeit abläuft.`,
				],
			},
			kitpvp: {
				seoTitle: `KitPvP – Wähl ein Kit und ab in den Kampf | Miniblox`,
				metaDescription: `Spiele KitPvP kostenlos im Browser! Wähle ein Kit und kämpfe bis zum Tod in einer schnellen Jeder-gegen-jeden-Arena. Sammle Kills und klettere in der Rangliste nach oben.`,
				tagline: `Wähle ein Kit. Kämpfe gegen alle.`,
				intro: `Wähle ein individuelles Kit und spring direkt in eine Jeder-gegen-jeden-Arena, in der jeder ein Ziel ist. Jage Kills, weiche Angriffen aus und sammle Serien gegen Spieler aus aller Welt.`,
				how: [
					`Wähle ein Kit voller Waffen, Rüstung und Fähigkeiten.`,
					`Kämpfe gegen alle anderen Spieler in der Arena – hier gibt es keine Teams.`,
					`Reihe Kills aneinander und klettere in der Rangliste nach oben.`,
				],
			},
			pvp: {
				seoTitle: `Classic PvP – Keine Kits, nur Können | Miniblox`,
				metaDescription: `Spiele Classic PvP kostenlos im Browser! Erscheine in einer offenen Arena und kämpfe bis zum Tod gegen andere Spieler – ohne Kits, nur pures Können. Ohne Download.`,
				tagline: `Betritt die Arena. Kämpfe bis zum Tod.`,
				intro: `Classic PvP ist purer Kampf – erscheine in einer offenen Arena und tritt anderen Spielern direkt gegenüber, ohne Kits und ohne Tricks, nur mit deinem Können. Meistere Zielen, Timing und Blocken, jage Kills und beweise, dass du der beste Kämpfer der Arena bist.`,
				how: [
					`Erscheine in der Arena und schnapp dir deine Ausrüstung für den Kampf.`,
					`Tritt anderen Spielern direkt gegenüber – schärfe Zielen, Timing und Blocken.`,
					`Reihe Kills aneinander und überlebe alle, um zu beweisen, dass du der Beste bist.`,
				],
			},
			"block-hunt": {
				seoTitle: `Block Hunt – Verstecken spielen als Block | Miniblox`,
				metaDescription: `Spiele Block Hunt kostenlos im Browser! Verkleide dich als Block und versteck dich in aller Öffentlichkeit, oder schließ dich den Jägern an und finde die Versteckten, bevor die Zeit abläuft.`,
				tagline: `Versteck dich als Block. Oder jag sie alle.`,
				intro: `Es ist Verstecken mit einem Twist: Die Versteckten verkleiden sich als ganz normale Blöcke und gehen in der Karte unter, während die Jäger sich beeilen, jeden Einzelnen aufzuspüren, bevor die Uhr auf null steht.`,
				how: [
					`Als Versteckter: verwandle dich in einen Block und finde den perfekten Platz zum Untertauchen.`,
					`Bleib still oder schleich herum – aber lass dich nicht von den Jägern bemerken.`,
					`Als Jäger: durchsuche die Karte und zerschlage die Blöcke, die Spieler verstecken.`,
				],
			},
			"one-in-the-quiver": {
				seoTitle: `One in the Quiver – Ein Pfeil, ein Schuss | Miniblox`,
				metaDescription: `Spiele One in the Quiver kostenlos im Browser! Du hast einen Pfeil – und ein Pfeil reicht. Triff deine Schüsse, hol dir deinen Pfeil zurück und mach die meisten Kills.`,
				tagline: `Ein Pfeil. Ein Schuss. Ein Kill.`,
				intro: `Du startest mit einem einzigen Pfeil und einem Schwert. Ein direkter Treffer mit dem Bogen ist ein sofortiger Kill – und jeder Kill gibt dir einen weiteren Pfeil. Verfehlst du, musst du dich mit der Klinge zurückkämpfen. Die meisten Kills bei Ablauf der Zeit gewinnen.`,
				how: [
					`Schieß deinen einzigen Pfeil – ein sauberer Treffer ist ein sofortiger Kill.`,
					`Sammle nach Kills Pfeile auf oder verlass dich im Nahkampf auf dein Schwert.`,
					`Mach die meisten Kills, bevor die Zeit abläuft.`,
				],
			},
			"bridge-duels": {
				seoTitle: `Bridge Duels – Überbrücke die Lücke und punkte | Miniblox`,
				metaDescription: `Spiele Bridge Duels kostenlos im Browser! Bau eine Brücke über die Lücke, punkte im Tor des Gegners und stoß ihn über die Kante. Wer zuerst die Punkte erreicht, gewinnt.`,
				tagline: `Bau, punkte und stoß sie runter.`,
				intro: `Ein schnelles Eins-gegen-eins-Duell auf zwei Plattformen, die eine tödliche Lücke trennt. Bau mit deinen Blöcken eine Brücke hinüber, punkte, indem du das gegnerische Tor erreichst, und schick deinen Rivalen über die Kante, wann immer du kannst. Wer zuerst die Zielpunktzahl erreicht, gewinnt.`,
				how: [
					`Setz Blöcke, um die Lücke zum feindlichen Tor zu überbrücken.`,
					`Erziele Punkte, indem du das Portal deines Gegners erreichst.`,
					`Stoß deinen Rivalen von der Brücke, um ihn zurückzuwerfen und auszubremsen.`,
				],
			},
			spleef: {
				seoTitle: `Spleef – Grab deinen Freunden den Boden weg | Miniblox`,
				metaDescription: `Spiele Spleef kostenlos im Browser! Zerschlage die Blöcke unter den Füßen deiner Freunde, um sie fallen zu lassen, und sei der letzte Spieler in der Arena.`,
				tagline: `Zerschlag den Boden. Lass deine Freunde fallen.`,
				intro: `Spleef ist einfaches Chaos: Alle stehen auf einem Boden aus Blöcken, und du gewinnst, indem du die Blöcke unter allen anderen wegschlägst. Grab schnell, lass die Leute fallen und sei der Letzte, der steht.`,
				how: [
					`Zerschlage die Blöcke unter den anderen Spielern, um sie aus der Arena fallen zu lassen.`,
					`Bleib in Bewegung, damit niemand den Boden unter dir weggräbt.`,
					`Sei der letzte stehende Spieler, um zu gewinnen.`,
				],
			},
			"blitz-build": {
				seoTitle: `Blitz Build – Bau die Vorlage gegen die Zeit nach | Miniblox`,
				metaDescription: `Spiele Blitz Build kostenlos im Browser! Baue die Vorlage so schnell und genau wie möglich nach, bevor die Zeit abläuft. Ein flottes Bau-Rennen für alle.`,
				tagline: `Bau die Vorlage nach. Schlag die Uhr.`,
				intro: `Ein freundliches Bau-Rennen: Dir wird ein Bauwerk gezeigt, und du musst es so schnell und genau wie möglich nachbauen, bevor die Zeit abläuft. Kein Kampf – nur Blöcke, Tempo und ein gutes Auge.`,
				how: [
					`Betrachte das gezeigte Beispiel-Bauwerk.`,
					`Bau es Block für Block so schnell wie möglich nach.`,
					`Je genauer und schneller deine Kopie, desto besser deine Platzierung.`,
				],
			},
			parkour: {
				seoTitle: `Parkour – Spring durch knifflige Parcours | Miniblox`,
				metaDescription: `Spiele Parkour kostenlos im Browser! Springe, renne und klettere durch knifflige Hindernisparcours voller Timing-Fallen. Schaff den Parcours, dann schlag deine Bestzeit.`,
				tagline: `Spring, renne und schau nicht nach unten.`,
				intro: `Stell dein Timing und deine Nerven auf die Probe – über eine Reihe von Hindernisparcours voller kniffliger Sprünge, schmaler Vorsprünge und cleverer Fallen. Komm von Anfang bis Ende, ohne zu fallen, und versuch dann noch mal, deine Zeit zu schlagen.`,
				how: [
					`Wähle das richtige Timing für deine Sprünge, um Lücken, Vorsprünge und bewegliche Hindernisse zu überwinden.`,
					`Erreiche Checkpoints, damit dich ein Sturz nicht ganz an den Anfang zurückwirft.`,
					`Erreiche das Ende des Parcours und versuch dann, deine Bestzeit zu schlagen.`,
				],
			},
			creative: {
				seoTitle: `Kreativmodus – Bau alles, was du dir vorstellst | Miniblox`,
				metaDescription: `Spiele den Kreativmodus kostenlos im Browser! Baue alles, was du dir vorstellst, mit unbegrenzten Blöcken, flieg durch deine Welt und erschaffe mit Freunden. Ohne Download.`,
				tagline: `Unbegrenzte Blöcke. Bau alles, was du willst.`,
				intro: `Der Kreativmodus gibt dir jeden Block, ohne Grenzen, und die Fähigkeit zu fliegen. Bau Häuser, Burgen, Pixel-Art oder ganze Städte und lade Freunde ein, in derselben Welt mit dir zu erschaffen.`,
				how: [
					`Öffne dein Inventar und wähle aus jedem Block im Spiel.`,
					`Flieg herum und setze oder zerschlage Blöcke sofort, um alles zu bauen.`,
					`Lade Freunde ein, gemeinsam in derselben Welt zu bauen.`,
				],
			},
			survival: {
				seoTitle: `Survival – Sammeln, Craften, Base bauen | Miniblox`,
				metaDescription: `Spiele Survival kostenlos im Browser! Sammle Ressourcen, stelle Werkzeuge her, bau eine Basis und überlebe in einer offenen Blockwelt. Solo oder mit Freunden. Ohne Download.`,
				tagline: `Sammle, stelle her, baue, überlebe.`,
				intro: `Steig in eine offene Blockwelt ein – mit nichts als deinen Fäusten. Fäll Bäume, bau Ressourcen ab, stelle Werkzeuge und Waffen her, errichte eine Basis und überlebe alles, was die Welt dir entgegenwirft – solo oder mit Freunden.`,
				how: [
					`Sammle Holz, Stein und Nahrung für den Start.`,
					`Stelle Werkzeuge, Waffen und Rüstung her, um härtere Herausforderungen zu meistern.`,
					`Bau eine Basis, erkunde, bau Ressourcen ab und schließ dich mit Freunden zusammen.`,
				],
			},
			skyblock: {
				seoTitle: `Skyblock – Aus einer Mini-Insel wird eine Welt | Miniblox`,
				metaDescription: `Spiele Skyblock kostenlos im Browser! Überlebe auf einer winzigen schwebenden Insel mit fast nichts, erweitere sie Block für Block und bau deine eigene Insel im Himmel.`,
				tagline: `Eine kleine Insel. Endloser Himmel.`,
				intro: `Du startest auf einer winzigen schwebenden Insel mit kaum Ressourcen und jeder Menge leerem Himmel um dich herum. Nutze jeden Block, richte Generatoren ein, vergrößere deine Vorräte und erweitere deine Insel Stück für Stück zu etwas Riesigem.`,
				how: [
					`Nutze deine Startressourcen mit Bedacht – es gibt kein Land, auf das du zurückfallen kannst.`,
					`Richte einen Bruchstein-Generator und erneuerbare Nahrung und Holz ein.`,
					`Erweitere deine Insel Block für Block und stell dich neuen Herausforderungen.`,
				],
			},
			oneblock: {
				seoTitle: `OneBlock – Eine ganze Welt aus einem Block | Miniblox`,
				metaDescription: `Spiele OneBlock kostenlos im Browser! Starte auf einem einzigen endlosen Block, der ständig neue Ressourcen gibt, und bau eine ganze Insel aus dem Nichts. Steig auf und erweitere.`,
				tagline: `Alles beginnt mit einem Block.`,
				intro: `Alles beginnt mit einem einzigen magischen Block, der nie ausgeht – zerschlag ihn, und er gibt dir jedes Mal einen neuen Block oder Gegenstand. Bau ihn wieder und wieder ab, um Ressourcen zu sammeln, steig ihn im Level auf und bau eine ganze Insel aus dem Nichts.`,
				how: [
					`Zerschlag den einen Block wieder und wieder – er kommt immer mit etwas Neuem zurück.`,
					`Sammle die Ressourcen ein, die er fallen lässt, um dich auszubreiten und nach außen zu bauen.`,
					`Steigere das Level deines Blocks, um neue Materialien und Herausforderungen freizuschalten.`,
				],
			},
			superflat: {
				seoTitle: `Superflat – Endlose flache Welt zum Bauen | Miniblox`,
				metaDescription: `Spiele Superflat kostenlos im Browser! Bau auf einer endlosen, flachen Leinwand ohne Strukturen mit unbegrenzten Blöcken. Flieg herum und bau alles mit Freunden.`,
				tagline: `Eine flache Leinwand. Unbegrenzte Blöcke.`,
				intro: `Superflat ist der Kreativmodus auf einer perfekt flachen, leeren Welt – keine Hügel, keine Bäume, nichts im Weg. Du hast jeden Block, die Fähigkeit zu fliegen und eine saubere Leinwand, die sich endlos erstreckt – der ideale Ort, um große Bauwerke, Redstone-Konstruktionen oder Pixel-Art mit Freunden zu planen.`,
				how: [
					`Öffne dein Inventar und wähle aus jedem Block im Spiel.`,
					`Flieg über die flache Welt und setze oder zerschlage Blöcke sofort.`,
					`Leg riesige Bauwerke auf der sauberen Leinwand an und erschaffe mit Freunden.`,
				],
			},
			plots: {
				seoTitle: `Plots – Sichere dir dein Grundstück und bau los | Miniblox`,
				metaDescription: `Spiele Plots kostenlos im Browser! Beanspruche deine eigene Parzelle in einer geteilten Kreativwelt, bau, was du willst, mit unbegrenzten Blöcken und zeig es her. Ohne Download.`,
				tagline: `Beanspruche eine Parzelle. Mach sie zu deiner.`,
				intro: `Plots gibt dir dein eigenes Stück Land in einer geteilten Kreativwelt, um darauf zu bauen, wie du willst. Beanspruche eine kostenlose Parzelle, füll sie mit unbegrenzten Blöcken, und sie bleibt als dein persönlicher Bereich geschützt – dann schlender herum und schau dir an, was alle anderen nebenan bauen.`,
				how: [
					`Beanspruche eine kostenlose, geschützte Parzelle ganz für dich.`,
					`Bau darauf alles, was du willst, mit unbegrenzten Blöcken und Flug.`,
					`Erkunde die Nachbarschaft und schau, was andere Spieler erschaffen haben.`,
				],
			},
		},
		ru: {
			skywars: {
				seoTitle: `Skywars – Битвы на летающих островах | Miniblox`,
				metaDescription: `Играй в Skywars бесплатно в браузере! Выбери набор, появись на парящем острове, обчисти центр и останься последним. Без скачивания.`,
				tagline: `Собирай добычу, строй мосты и сражайся на парящих островах.`,
				intro: `Skywars высаживает тебя на собственном небесном острове с сундуком стартового снаряжения. Открой набор, наводи мосты к соседним островам, забирай добычу получше из центра и сбрасывай остальных игроков в бездну. Последний выживший побеждает в раунде.`,
				how: [
					`Выбери набор и открой сундуки на своём острове, чтобы получить блоки, оружие и броню.`,
					`Наводи мосты к другим островам или к полному добычи центру, но берегись падения.`,
					`Сбрасывай остальных игроков в бездну. Последний выстоявший побеждает.`,
				],
			},
			eggwars: {
				seoTitle: `EggWars – Защити своё яйцо, разбей чужие | Miniblox`,
				metaDescription: `Играй в EggWars бесплатно в браузере! Защищай своё яйцо, собирай снаряжение у генераторов и уничтожь все чужие яйца, чтобы победить. Соло, дуо, трио или квадро.`,
				tagline: `Защищай своё яйцо. Уничтожай чужие.`,
				intro: `Твоё яйцо — это жизнь команды: пока оно цело, ты возрождаешься бесконечно. Собирай ресурсы у генераторов, покупай снаряжение и блоки, затем наводи мосты к островам соперников, разбивай их яйца и добивай команду. Играй соло или в команде — дуо, трио и квадро.`,
				how: [
					`Защищай своё яйцо блоками: если оно разобьётся, ты перестанешь возрождаться.`,
					`Стой на генераторах, чтобы собирать железо, золото и алмазы, и покупай снаряжение в магазине.`,
					`Наводи мосты к вражеским островам, уничтожай их яйца, затем добивай игроков, чтобы победить.`,
				],
			},
			"murder-mystery": {
				seoTitle: `Murder Mystery – Сможешь вычислить убийцу? | Miniblox`,
				metaDescription: `Играй в Murder Mystery бесплатно в браузере! Один тайный убийца, один скрытый детектив и комната, полная невиновных. Выживай, замечай улики и не попадись.`,
				tagline: `Не доверяй никому. Переживи раунд.`,
				intro: `Все выглядят невиновными — но один игрок тайный убийца, который устраняет людей одного за другим. Невиновные должны выжить и вычислить, кто это, детектив охотится на убийцу с луком, а убийца пытается устранить всех, не попавшись.`,
				how: [
					`Играя невиновным, беги, прячься и следи, кто ведёт себя подозрительно.`,
					`Играя детективом, найди убийцу и уложи его из лука.`,
					`Играя убийцей, смешивайся с толпой и устрани всех, пока не вышло время.`,
				],
			},
			kitpvp: {
				seoTitle: `KitPvP – Выбери набор и вперёд в бой | Miniblox`,
				metaDescription: `Играй в KitPvP бесплатно в браузере! Выбери набор и сражайся насмерть на быстрой арене «каждый сам за себя». Набивай убийства и поднимайся в таблице лидеров.`,
				tagline: `Выбери набор. Сражайся со всеми.`,
				intro: `Выбери свой набор и сразу прыгай на арену «каждый сам за себя», где каждый — мишень. Гоняйся за убийствами, уворачивайся от атак и набивай серии против игроков со всего мира.`,
				how: [
					`Выбери набор с оружием, бронёй и способностями.`,
					`Сражайся со всеми остальными игроками на арене — здесь нет команд.`,
					`Набивай убийства подряд и поднимайся в таблице лидеров.`,
				],
			},
			pvp: {
				seoTitle: `Classic PvP – Без наборов, только мастерство | Miniblox`,
				metaDescription: `Играй в Classic PvP бесплатно в браузере! Появись на открытой арене и сражайся насмерть с другими игроками — без наборов, только чистый бой. Без скачивания.`,
				tagline: `Выйди на арену. Сражайся насмерть.`,
				intro: `Classic PvP — это чистый бой: появись на открытой арене и сойдись с другими игроками один на один без наборов и уловок, только твоё умение. Оттачивай прицел, тайминг и блок, гоняйся за убийствами и докажи, что ты лучший боец арены.`,
				how: [
					`Появись на арене и возьми снаряжение для боя.`,
					`Сходись с другими игроками один на один — оттачивай прицел, тайминг и блок.`,
					`Набивай убийства и переживи всех, чтобы доказать, что ты лучший.`,
				],
			},
			"block-hunt": {
				seoTitle: `Block Hunt – Прятки, где ты — блок | Miniblox`,
				metaDescription: `Играй в Block Hunt бесплатно в браузере! Замаскируйся под блок и прячься на виду, или присоединись к охотникам и найди прячущихся, пока не вышло время.`,
				tagline: `Прячься как блок. Или перелови их всех.`,
				intro: `Это прятки с изюминкой: прячущиеся маскируются под обычные блоки и сливаются с картой, а охотники спешат отыскать каждого, пока таймер не дошёл до нуля.`,
				how: [
					`Играя прячущимся, превратись в блок и найди идеальное место, чтобы слиться с окружением.`,
					`Стой неподвижно или крадись, но не дай охотникам себя заметить.`,
					`Играя охотником, обыскивай карту и разбивай блоки, за которыми прячутся игроки.`,
				],
			},
			"one-in-the-quiver": {
				seoTitle: `One in the Quiver – Одна стрела, один выстрел | Miniblox`,
				metaDescription: `Играй в One in the Quiver бесплатно в браузере! У тебя одна стрела — и одной стрелы достаточно. Попадай в цель, забирай стрелу обратно и набей больше всех убийств.`,
				tagline: `Одна стрела. Один выстрел. Одно убийство.`,
				intro: `Ты начинаешь с одной стрелой и мечом. Прямое попадание из лука — мгновенное убийство, и каждое убийство даёт тебе ещё одну стрелу. Промахнёшься — придётся отбиваться клинком. Больше всех убийств к концу времени побеждает.`,
				how: [
					`Выпусти свою единственную стрелу — чистое попадание убивает мгновенно.`,
					`Подбирай стрелы после убийств или полагайся на меч в ближнем бою.`,
					`Набей больше всех убийств, пока не вышло время.`,
				],
			},
			"bridge-duels": {
				seoTitle: `Bridge Duels – Построй мост и забей гол | Miniblox`,
				metaDescription: `Играй в Bridge Duels бесплатно в браузере! Наведи мост над пропастью, забей в ворота соперника и сбрось его с края. Кто первым наберёт очки, тот и победил.`,
				tagline: `Строй, забивай и сбрасывай их вниз.`,
				intro: `Быстрая дуэль один на один на двух платформах, разделённых смертельной пропастью. Наведи мост из блоков, забивай, добираясь до вражеских ворот, и сбрасывай соперника с края при любой возможности. Кто первым наберёт нужное число очков, тот и побеждает.`,
				how: [
					`Ставь блоки, чтобы навести мост через пропасть к вражеским воротам.`,
					`Набирай очки, добираясь до портала соперника.`,
					`Сбрасывай соперника с моста, чтобы отбросить его назад и замедлить.`,
				],
			},
			spleef: {
				seoTitle: `Spleef – Выбей пол из-под друзей | Miniblox`,
				metaDescription: `Играй в Spleef бесплатно в браузере! Разбивай блоки под ногами друзей, чтобы уронить их, и останься последним игроком на арене.`,
				tagline: `Разбей пол. Урони друзей.`,
				intro: `Spleef — это простой хаос: все стоят на полу из блоков, и ты побеждаешь, выбивая блоки из-под остальных. Копай быстро, роняй людей и останься последним на ногах.`,
				how: [
					`Разбивай блоки под другими игроками, чтобы сбросить их с арены.`,
					`Не стой на месте, чтобы никто не выкопал пол у тебя под ногами.`,
					`Останься последним игроком на ногах, чтобы победить.`,
				],
			},
			"blitz-build": {
				seoTitle: `Blitz Build – Скопируй постройку на время | Miniblox`,
				metaDescription: `Играй в Blitz Build бесплатно в браузере! Скопируй постройку как можно быстрее и точнее, пока не вышло время. Быстрая гонка строителей для всех.`,
				tagline: `Скопируй постройку. Обгони таймер.`,
				intro: `Дружеская гонка строителей: тебе показывают постройку, и ты должен воссоздать её как можно быстрее и точнее, пока не вышло время. Без боя — только блоки, скорость и хороший глаз.`,
				how: [
					`Изучи показанную тебе постройку-образец.`,
					`Воссоздай её блок за блоком как можно быстрее.`,
					`Чем точнее и быстрее твоя копия, тем выше твоё место.`,
				],
			},
			parkour: {
				seoTitle: `Parkour – Прыгай по хитрым трассам | Miniblox`,
				metaDescription: `Играй в паркур бесплатно в браузере! Прыгай, беги и карабкайся по хитрым полосам препятствий с ловушками на тайминг. Пройди трассу, затем побей свой рекорд.`,
				tagline: `Прыгай, беги и не смотри вниз.`,
				intro: `Испытай свой тайминг и нервы на серии полос препятствий, полных хитрых прыжков, узких выступов и коварных ловушек. Дойди от старта до финиша, не упав, а затем попробуй снова и побей своё время.`,
				how: [
					`Рассчитывай прыжки, чтобы преодолевать проёмы, выступы и движущиеся препятствия.`,
					`Доберись до контрольных точек, чтобы падение не отбросило тебя в самое начало.`,
					`Дойди до конца трассы, затем попробуй побить свой рекорд.`,
				],
			},
			creative: {
				seoTitle: `Творческий режим – Строй всё, что придумаешь | Miniblox`,
				metaDescription: `Играй в творческом режиме бесплатно в браузере! Строй всё, что вообразишь, из бесконечных блоков, летай по своему миру и твори с друзьями. Без скачивания.`,
				tagline: `Бесконечные блоки. Строй что угодно.`,
				intro: `Творческий режим даёт тебе все блоки без ограничений и способность летать. Строй дома, замки, пиксель-арт или целые города и приглашай друзей творить рядом с тобой в одном мире.`,
				how: [
					`Открой инвентарь и выбирай из всех блоков игры.`,
					`Летай и мгновенно ставь или ломай блоки, чтобы строить что угодно.`,
					`Приглашай друзей строить вместе в одном мире.`,
				],
			},
			survival: {
				seoTitle: `Survival – Добывай, крафти и строй свой мир | Miniblox`,
				metaDescription: `Играй в Survival бесплатно в браузере! Собирай ресурсы, крафти инструменты, строй базу и выживай в открытом блочном мире. Соло или с друзьями. Без скачивания.`,
				tagline: `Собирай, крафти, строй, выживай.`,
				intro: `Окажись в открытом блочном мире с одними лишь кулаками. Руби деревья, добывай ресурсы, крафти инструменты и оружие, строй базу и выживай, что бы мир ни бросил в тебя, — соло или с друзьями.`,
				how: [
					`Собери дерево, камень и еду для начала.`,
					`Крафти инструменты, оружие и броню, чтобы браться за задачи посложнее.`,
					`Строй базу, исследуй, добывай ресурсы и объединяйся с друзьями.`,
				],
			},
			skyblock: {
				seoTitle: `Skyblock – Преврати островок в целый мир | Miniblox`,
				metaDescription: `Играй в Skyblock бесплатно в браузере! Выживай на крошечном парящем острове почти без всего, расширяй его блок за блоком и построй собственный остров в небе.`,
				tagline: `Один маленький остров. Бесконечное небо.`,
				intro: `Ты начинаешь на крошечном парящем острове с крохой ресурсов и целой кучей пустого неба вокруг. Используй каждый блок, ставь генераторы, наращивай запасы и постепенно расширяй остров во что-то огромное.`,
				how: [
					`Расходуй стартовые ресурсы с умом — упасть тут не на что.`,
					`Поставь генератор булыжника и возобновляемые источники еды и дерева.`,
					`Расширяй остров блок за блоком и берись за новые задачи.`,
				],
			},
			oneblock: {
				seoTitle: `OneBlock – Целый мир из одного блока | Miniblox`,
				metaDescription: `Играй в OneBlock бесплатно в браузере! Начни с одного бесконечного блока, который всё время даёт новые ресурсы, и построй целый остров из ничего. Прокачивайся и расширяйся.`,
				tagline: `Всё начинается с одного блока.`,
				intro: `Всё начинается с одного волшебного блока, который никогда не кончается: разбей его — и он каждый раз даёт новый блок или предмет. Разбивай его снова и снова, чтобы собирать ресурсы, прокачивай его уровень и строй целый остров из ничего.`,
				how: [
					`Разбивай единственный блок снова и снова — он всегда возвращается с чем-то новым.`,
					`Собирай ресурсы, что он выбрасывает, чтобы расширяться и строить вширь.`,
					`Прокачивай уровень блока, чтобы открывать новые материалы и задачи.`,
				],
			},
			superflat: {
				seoTitle: `Superflat – Бесконечный плоский мир для строек | Miniblox`,
				metaDescription: `Играй в Superflat бесплатно в браузере! Строй на бесконечном плоском холсте без построек из бесконечных блоков. Летай и строй что угодно с друзьями.`,
				tagline: `Плоский холст. Бесконечные блоки.`,
				intro: `Superflat — это творческий режим в идеально плоском пустом мире: ни холмов, ни деревьев, ничего на пути. У тебя все блоки, способность летать и чистый холст, что тянется без конца, — идеальное место, чтобы планировать большие постройки, механизмы из редстоуна или пиксель-арт с друзьями.`,
				how: [
					`Открой инвентарь и выбирай из всех блоков игры.`,
					`Летай по плоскому миру и мгновенно ставь или ломай блоки.`,
					`Раскладывай огромные постройки на чистом холсте и твори с друзьями.`,
				],
			},
			plots: {
				seoTitle: `Plots – Займи участок и строй | Miniblox`,
				metaDescription: `Играй в Plots бесплатно в браузере! Займи собственный участок в общем творческом мире, строй что хочешь из бесконечных блоков и покажи всем. Без скачивания.`,
				tagline: `Займи участок. Сделай его своим.`,
				intro: `Plots даёт тебе собственный кусок земли в общем творческом мире, чтобы строить как угодно. Займи бесплатный участок, наполни его бесконечными блоками, и он останется под защитой как твоё личное пространство; затем прогуляйся и посмотри, что строят другие по соседству.`,
				how: [
					`Займи бесплатный защищённый участок только для себя.`,
					`Строй на нём что угодно из бесконечных блоков и с полётом.`,
					`Исследуй окрестности и смотри, что создали другие игроки.`,
				],
			},
		},
	},
	S9e = {
		en: {
			howToPlay: `How to play`,
			yourStats: `Your stats`,
			statsEmpty: `No stats for this mode yet — play a round!`,
			statsError: `Couldn't load your stats — try again in a moment.`,
			yourReplays: `Your replays`,
			replaysEmpty: `No saved {name} replays yet — finish a match and press Save Replay on the game summary.`,
			replaysError: `Couldn't load your replays — try again in a moment.`,
			watchReplay: `Watch`,
			chooseMode: `Choose a mode`,
			quickPlay: `Quick Play`,
			play: `Play {name}`,
			freeTagline: `Free • No download • Plays in your browser`,
			noModes: `No {name} modes are available right now.`,
		},
		es: {
			howToPlay: `Cómo jugar`,
			yourStats: `Tus estadísticas`,
			statsEmpty: `Aún no tienes estadísticas en este modo. ¡Juega una partida!`,
			statsError: `No se pudieron cargar tus estadísticas. Inténtalo de nuevo en un momento.`,
			yourReplays: `Tus repeticiones`,
			replaysEmpty: `Aún no tienes repeticiones de {name} guardadas. Termina una partida y pulsa Guardar repetición en el resumen.`,
			replaysError: `No se pudieron cargar tus repeticiones. Inténtalo de nuevo en un momento.`,
			watchReplay: `Ver`,
			chooseMode: `Elige un modo`,
			quickPlay: `Jugar ya`,
			play: `Jugar a {name}`,
			freeTagline: `Gratis • Sin descargas • Se juega en tu navegador`,
			noModes: `Ahora mismo no hay modos de {name} disponibles.`,
		},
		"pt-BR": {
			howToPlay: `Como jogar`,
			yourStats: `Suas estatísticas`,
			statsEmpty: `Você ainda não tem estatísticas neste modo — jogue uma partida!`,
			statsError: `Não foi possível carregar suas estatísticas. Tente novamente em instantes.`,
			yourReplays: `Seus replays`,
			replaysEmpty: `Você ainda não tem replays de {name} salvos — termine uma partida e toque em Salvar replay no resumo.`,
			replaysError: `Não foi possível carregar seus replays. Tente novamente em instantes.`,
			watchReplay: `Assistir`,
			chooseMode: `Escolha um modo`,
			quickPlay: `Jogar agora`,
			play: `Jogar {name}`,
			freeTagline: `Grátis • Sem download • Joga no navegador`,
			noModes: `Nenhum modo de {name} disponível agora.`,
		},
		fr: {
			howToPlay: `Comment jouer`,
			yourStats: `Tes statistiques`,
			statsEmpty: `Pas encore de statistiques dans ce mode — joue une partie !`,
			statsError: `Impossible de charger tes statistiques. Réessaie dans un instant.`,
			yourReplays: `Tes replays`,
			replaysEmpty: `Pas encore de replays {name} enregistrés — termine une partie et appuie sur Enregistrer le replay dans le résumé.`,
			replaysError: `Impossible de charger tes replays. Réessaie dans un instant.`,
			watchReplay: `Regarder`,
			chooseMode: `Choisis un mode`,
			quickPlay: `Jouer`,
			play: `Jouer à {name}`,
			freeTagline: `Gratuit • Sans téléchargement • Se joue dans ton navigateur`,
			noModes: `Aucun mode {name} n'est disponible pour le moment.`,
		},
		de: {
			howToPlay: `So wird's gespielt`,
			yourStats: `Deine Statistiken`,
			statsEmpty: `Noch keine Statistiken in diesem Modus – spiel eine Runde!`,
			statsError: `Deine Statistiken konnten nicht geladen werden. Versuch es gleich noch einmal.`,
			yourReplays: `Deine Replays`,
			replaysEmpty: `Noch keine gespeicherten {name}-Replays – beende ein Match und tippe im Spielbericht auf Replay speichern.`,
			replaysError: `Deine Replays konnten nicht geladen werden. Versuch es gleich noch einmal.`,
			watchReplay: `Ansehen`,
			chooseMode: `Modus wählen`,
			quickPlay: `Schnellspiel`,
			play: `{name} spielen`,
			freeTagline: `Kostenlos • Kein Download • Spielt im Browser`,
			noModes: `Zurzeit sind keine {name}-Modi verfügbar.`,
		},
		ru: {
			howToPlay: `Как играть`,
			yourStats: `Твоя статистика`,
			statsEmpty: `В этом режиме пока нет статистики — сыграй раунд!`,
			statsError: `Не удалось загрузить статистику. Попробуй ещё раз чуть позже.`,
			yourReplays: `Твои повторы`,
			replaysEmpty: `Пока нет сохранённых повторов {name} — доиграй матч и нажми «Сохранить повтор» в итогах игры.`,
			replaysError: `Не удалось загрузить повторы. Попробуй ещё раз чуть позже.`,
			watchReplay: `Смотреть`,
			chooseMode: `Выбери режим`,
			quickPlay: `Быстрая игра`,
			play: `Играть в {name}`,
			freeTagline: `Бесплатно • Без скачивания • Играется в браузере`,
			noModes: `Сейчас нет доступных режимов {name}.`,
		},
	},
	C9e = `#14b8a6`,
	w9e = `20,184,166`;
function T9e(e) {
	let t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
	if (!t) return null;
	let n = parseInt(t[1], 16);
	return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}
var q5 = ({ label: e, open: t, accentRgb: n, onToggle: r }) =>
	(0, K.jsxs)(q, {
		as: `button`,
		onClick: r,
		justify: `space-between`,
		flex: `1 1 auto`,
		minW: 0,
		px: 3,
		py: 2,
		borderRadius: 7,
		bg: `whiteAlpha.100`,
		border: `1px solid`,
		borderColor: t ? `rgba(${n},0.55)` : `whiteAlpha.200`,
		cursor: `pointer`,
		_hover: { bg: `whiteAlpha.200` },
		transition: `background 0.15s ease, border-color 0.15s ease`,
		children: [
			(0, K.jsx)(w, {
				fontSize: D.body,
				color: `whiteAlpha.800`,
				textAlign: `start`,
				lineClamp: 1,
				children: e,
			}),
			(0, K.jsx)(C, {
				flexShrink: 0,
				color: `whiteAlpha.700`,
				transform: t ? `rotate(90deg)` : void 0,
				transition: `transform 0.15s ease`,
				css: { "& svg": { width: `1em`, height: `1em` } },
				children: (0, K.jsx)(S3, {}),
			}),
		],
	});
function E9e(e, t) {
	let n = {};
	for (let r of t) {
		let t = e[r];
		if (t)
			for (let [e, r] of Object.entries(t))
				typeof r == `number` &&
					(n[e] =
						e === `killstreak` ? Math.max(n[e] ?? 0, r) : (n[e] ?? 0) + r);
	}
	return n;
}
var D9e = ({ sub: e, accent: t, onPlay: n }) =>
		(0, K.jsxs)(q, {
			role: `button`,
			onClick: n,
			w: `full`,
			gap: `0.8em`,
			p: `0.6em`,
			bg: `surface.nested`,
			border: `medium`,
			borderRadius: 8,
			cursor: `pointer`,
			transition: `background 0.15s ease, border-color 0.15s ease, transform 0.15s ease`,
			css: {
				"&:hover": {
					background: `rgba(255,255,255,0.12)`,
					borderColor: t,
					transform: `translateY(-1px)`,
				},
				"&:hover .subArrow": { opacity: 1, transform: `translateX(2px)` },
			},
			children: [
				(0, K.jsx)(C, {
					flexShrink: 0,
					overflow: `hidden`,
					w: [`2.8em`, `3.2em`, `3.6em`],
					h: [`2.8em`, `3.2em`, `3.6em`],
					borderRadius: 6,
					border: `1px solid rgba(255,255,255,0.18)`,
					backgroundImage: `url("${e.image}")`,
					backgroundRepeat: `no-repeat`,
					backgroundPosition: `center`,
					backgroundSize: `cover`,
				}),
				(0, K.jsxs)(O, {
					flex: 1,
					minW: 0,
					align: `start`,
					gap: `0.05em`,
					children: [
						(0, K.jsx)(w, {
							fontSize: D.body,
							fontWeight: 700,
							textTransform: `uppercase`,
							lineHeight: 1.05,
							lineClamp: 1,
							children: e.name,
						}),
						(0, K.jsx)(w, {
							fontSize: D.caption,
							color: `whiteAlpha.700`,
							lineHeight: 1.15,
							lineClamp: 1,
							children: e.description,
						}),
					],
				}),
				(0, K.jsxs)(q, {
					flexShrink: 0,
					gap: `0.3em`,
					color: t,
					fontSize: D.tiny,
					fontWeight: `bold`,
					css: { "& svg": { width: `0.9em`, height: `0.9em` } },
					children: [
						(0, K.jsx)(g3, {}),
						(0, K.jsx)(w, { children: e.teamSize }),
					],
				}),
				(0, K.jsx)(C, {
					className: `subArrow`,
					flexShrink: 0,
					opacity: 0.5,
					transition: `opacity 0.15s ease, transform 0.15s ease`,
					css: { "& svg": { width: `0.85em`, height: `0.85em` } },
					children: (0, K.jsx)(v4, { color: `white` }),
				}),
			],
		}),
	O9e = ({
		content: e,
		onClose: t,
		onPlay: n,
		subModes: r,
		onPlaySubMode: i,
	}) => {
		let [a] = T.fastRender.useValue(),
			o = P5[e.catalogKey],
			s = o?.image,
			c = !!o?.subModes,
			l = e.color ?? C9e,
			u = T9e(l) ?? w9e,
			{ i18n: d } = Rw(),
			f = x9e[d.language]?.[e.slug],
			p = S9e[d.language] ?? S9e.en,
			m = f?.tagline ?? e.tagline,
			h = f?.intro ?? e.intro,
			g = f?.how ?? e.how,
			[_, v] = k.useState(!!o?.select && !!o?.variant),
			[y, b] = k.useState(null),
			ee = (e) => b((t) => (t === e ? null : e)),
			{ profile: te } = k.useContext(yQ),
			ne = te?.username,
			re = N5[e.catalogKey]
				? o?.subModes
					? o.subModes.map((e) => e.key)
					: [e.catalogKey]
				: null,
			x = !!ne && !!re,
			ie = y === `stats`,
			[ae, oe] = k.useState(() => (ne ? (uX(ne) ?? null) : null)),
			[se, ce] = k.useState(!1);
		k.useEffect(() => {
			if (!ie || !ne) return;
			let e = !1;
			return (
				lX(ne)
					.then((t) => {
						e || (oe(t), ce(!1));
					})
					.catch(() => {
						e || ce(!0);
					}),
				() => {
					e = !0;
				}
			);
		}, [ie, ne]);
		let le = ae && re ? c9e(E9e(ae, re)) : null,
			ue = EXe.includes(e.catalogKey) && !!te && !te.isGuest;
		return (0, K.jsxs)(p4, {
			isOpen: !0,
			onClose: t,
			isCentered: !0,
			size: `2xl`,
			scrollBehavior: `inside`,
			children: [
				(0, K.jsx)(s4, {}),
				(0, K.jsxs)(c4, {
					overflow: `hidden`,
					children: [
						(0, K.jsx)(f4, { zIndex: 2 }),
						(0, K.jsx)(C, { h: `3px`, bg: l, flexShrink: 0 }),
						(0, K.jsxs)(u4, {
							p: 0,
							children: [
								(0, K.jsxs)(C, {
									pos: `relative`,
									h: [`9em`, `11em`],
									flexShrink: 0,
									children: [
										s &&
											(0, K.jsx)(nw, {
												src: s,
												alt: `${e.name} gameplay in Miniblox`,
												pos: `absolute`,
												inset: 0,
												w: `full`,
												h: `full`,
												objectFit: `cover`,
											}),
										(0, K.jsx)(C, {
											pos: `absolute`,
											inset: 0,
											backgroundImage: `linear-gradient(180deg, rgba(12,10,20,0.15) 0%, rgba(12,10,20,0.55) 55%, rgba(12,10,20,0.95) 100%)`,
										}),
										(0, K.jsxs)(O, {
											pos: `absolute`,
											left: 0,
											right: 0,
											bottom: 0,
											px: [5, 6],
											pb: [3, 4],
											gap: 0.5,
											align: `start`,
											children: [
												(0, K.jsx)(w, {
													as: `h1`,
													fontSize: D.heading,
													lineHeight: 1.1,
													textShadow: `0 2px 10px rgba(0,0,0,0.8)`,
													children: e.name,
												}),
												(0, K.jsx)(w, {
													fontSize: D.small,
													color: l,
													lineHeight: 1.2,
													children: m,
												}),
											],
										}),
									],
								}),
								(0, K.jsxs)(O, {
									px: [5, 6],
									py: [4, 5],
									gap: [3, 4],
									align: `stretch`,
									children: [
										!_ &&
											(0, K.jsxs)(K.Fragment, {
												children: [
													e.objective
														? (0, K.jsxs)(q, {
																gap: 2,
																align: `start`,
																px: 3,
																py: 2,
																borderRadius: 7,
																bg: `rgba(${u},0.12)`,
																children: [
																	(0, K.jsx)(C, {
																		color: l,
																		mt: `0.15em`,
																		flexShrink: 0,
																		css: {
																			"& svg": { width: `1em`, height: `1em` },
																		},
																		children: (0, K.jsx)(a3, {}),
																	}),
																	(0, K.jsx)(w, {
																		fontSize: D.small,
																		color: `whiteAlpha.900`,
																		lineHeight: 1.35,
																		children: e.objective,
																	}),
																],
															})
														: (0, K.jsx)(w, {
																fontSize: D.small,
																color: `whiteAlpha.900`,
																lineHeight: 1.5,
																children: h,
															}),
													(0, K.jsxs)(q, {
														gap: 2,
														align: `stretch`,
														flexWrap: `wrap`,
														children: [
															(0, K.jsx)(q5, {
																label: p.howToPlay,
																open: y === `how`,
																accentRgb: u,
																onToggle: () => ee(`how`),
															}),
															x &&
																(0, K.jsx)(q5, {
																	label: p.yourStats,
																	open: ie,
																	accentRgb: u,
																	onToggle: () => ee(`stats`),
																}),
															ue &&
																(0, K.jsx)(q5, {
																	label: p.yourReplays,
																	open: y === `replays`,
																	accentRgb: u,
																	onToggle: () => ee(`replays`),
																}),
														],
													}),
													y === `how` &&
														(0, K.jsxs)(O, {
															gap: 2.5,
															align: `stretch`,
															children: [
																e.objective &&
																	(0, K.jsx)(w, {
																		fontSize: D.small,
																		color: `whiteAlpha.800`,
																		lineHeight: 1.5,
																		children: h,
																	}),
																g.map((e, t) =>
																	(0, K.jsxs)(
																		q,
																		{
																			gap: 3,
																			align: `start`,
																			children: [
																				(0, K.jsx)(GC, {
																					w: `1.7em`,
																					h: `1.7em`,
																					flexShrink: 0,
																					borderRadius: 7,
																					bg: `rgba(${u},0.18)`,
																					color: l,
																					fontSize: `0.85em`,
																					mt: `0.1em`,
																					children: t + 1,
																				}),
																				(0, K.jsx)(w, {
																					fontSize: D.small,
																					color: `whiteAlpha.900`,
																					lineHeight: 1.35,
																					children: e,
																				}),
																			],
																		},
																		t,
																	),
																),
															],
														}),
													ie &&
														(le
															? le.length > 0
																? (0, K.jsx)(R5, {
																		rows: le,
																		columns: [2, 2, 3],
																	})
																: (0, K.jsx)(w, {
																		fontSize: D.small,
																		color: `whiteAlpha.600`,
																		textAlign: `center`,
																		py: 1,
																		children: p.statsEmpty,
																	})
															: se
																? (0, K.jsx)(w, {
																		fontSize: D.small,
																		color: `whiteAlpha.600`,
																		textAlign: `center`,
																		py: 1,
																		children: p.statsError,
																	})
																: (0, K.jsx)(GC, {
																		py: 2,
																		children: (0, K.jsx)(Kt, { size: `sm` }),
																	})),
													ue &&
														(0, K.jsx)(b9e, {
															open: y === `replays`,
															mode: e.catalogKey,
															ui: p,
															modeName: e.name,
															accent: l,
															accentRgb: u,
															onClose: t,
														}),
												],
											}),
										c
											? (0, K.jsxs)(O, {
													align: `stretch`,
													gap: `0.6em`,
													children: [
														(0, K.jsxs)(q, {
															gap: `0.6em`,
															align: `center`,
															color: `whiteAlpha.600`,
															children: [
																(0, K.jsx)(w, {
																	fontSize: D.tiny,
																	letterSpacing: `0.08em`,
																	textTransform: `uppercase`,
																	whiteSpace: `nowrap`,
																	children: p.chooseMode,
																}),
																(0, K.jsx)(C, {
																	flex: 1,
																	h: `1px`,
																	bg: `whiteAlpha.300`,
																}),
															],
														}),
														r && r.length > 0
															? r.map((e) =>
																	(0, K.jsx)(
																		D9e,
																		{ sub: e, accent: l, onPlay: () => i?.(e) },
																		e.key,
																	),
																)
															: (0, K.jsx)(w, {
																	fontSize: D.small,
																	color: `whiteAlpha.600`,
																	textAlign: `center`,
																	py: `1em`,
																	children: p.noModes.replace(`{name}`, e.name),
																}),
													],
												})
											: o?.select
												? (0, K.jsx)(S5, {
														embedded: !0,
														isOpen: !0,
														accent: l,
														onSelectionChange: v,
														minigame: {
															id: o.select.minigameId,
															displayName: e.name,
															variant: o.variant,
															image: s,
															catalogKey: e.catalogKey,
														},
														onClose: t,
													})
												: (0, K.jsxs)(K.Fragment, {
														children: [
															(0, K.jsx)(Wr, {
																onClick: () => n(e),
																fontSize: D.body,
																bg: l,
																bgBlendMode: `normal`,
																borderColor: `#000`,
																_hover: { filter: `brightness(0.92)` },
																boxShadow: a
																	? void 0
																	: `0 0 16px rgba(${u},0.55)`,
																children: o?.create
																	? p.play.replace(`{name}`, e.name)
																	: p.quickPlay,
															}),
															(0, K.jsx)(w, {
																fontSize: D.caption,
																color: `whiteAlpha.600`,
																textAlign: `center`,
																children: p.freeTagline,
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
	J5 = [
		{
			slug: `skywars`,
			catalogKey: `skywars`,
			name: `Skywars`,
			image: `skywars.webp`,
			color: `#3b82f6`,
			seoTitle: `Skywars – Battle on Floating Sky Islands | Miniblox`,
			metaDescription: `Spawn on a sky island, loot chests, bridge to the middle and knock everyone else into the void. Play Skywars free in your browser — no download needed.`,
			tagline: `Loot, bridge, and battle on floating islands.`,
			intro: `Skywars drops you onto your own sky island with a chest of starter gear. Open your kit, bridge across to the islands around you, grab better loot from the middle, and knock every other player into the void. Last one alive wins the round.`,
			objective: `Be the last player standing — knock everyone else into the void or beat them in combat.`,
			how: [
				`Pick a kit before the round starts — everyone spawns caged on their own island for a short countdown.`,
				`Loot the chests on your island for blocks, weapons and armor, then bridge toward the middle island for the best loot.`,
				`Chests refill twice as the match goes on — watch the Refill timer on the scoreboard, and know the final refill puts an ender pearl in every chest.`,
				`Use your Player Tracker compass to hunt down the remaining players and be the last one standing.`,
			],
			tips: [
				`Knockback wins fights here: a light hit that sends someone off a bridge beats a heavy one that doesn't.`,
				`Vote Normal or Overpowered before the match — OP rounds are all about heavy armor and enchanted gear from the center chests.`,
				`The middle has the jackpot loot, but everyone fights over it — sometimes letting two players trade hits and cleaning up the winner is the better play.`,
				`Always keep blocks in your hotbar: a quick wall or an escape bridge can turn a lost fight around.`,
			],
			genre: [`Skywars`, `PvP`, `Survival`, `Multiplayer`],
		},
		{
			slug: `eggwars`,
			catalogKey: `eggwars`,
			name: `EggWars`,
			image: `eggwars.webp`,
			color: `#f59e0b`,
			seoTitle: `EggWars – Protect Your Egg, Smash Theirs | Miniblox`,
			metaDescription: `Your egg keeps you respawning, so guard it well! Collect from generators, buy gear and smash every other egg. Free in your browser — solo, duos, trios or quads.`,
			tagline: `Defend your egg. Destroy theirs.`,
			intro: `Your egg is your team's life — while it's safe, you respawn forever. Collect resources from your generators, buy gear and blocks, then bridge over to rival islands, smash their eggs and wipe out the team. Play solo or squad up in doubles, trios and quads.`,
			objective: `Break every enemy egg and eliminate their players — the last team standing wins.`,
			how: [
				`Collect iron and gold from your island's generators — diamonds and emeralds spawn at the shared generators in the middle.`,
				`Spend resources at your shopkeeper: blocks, swords, bows, armor, potions and utilities like ender pearls.`,
				`Cover your egg with blocks. While it survives, your team respawns forever — armor is kept, but your sword drops a tier each death.`,
				`Bridge to enemy islands and smash their egg, then finish the team so they can't come back.`,
				`Spend diamonds on team upgrades — Forge makes your generators faster; Heal Pool regenerates your team near your base.`,
			],
			tips: [
				`Emeralds buy the game-changers: diamond swords and armor, ender pearls, water buckets and the Bridge Egg — throw it and it lays a bridge along its flight.`,
				`Kills hand your pocketed resources to the killer, so bank or spend before you fight — and shake down enemies who don't.`,
				`A layered egg defense (different block types) costs attackers far more time than a thick shell of one block — and obsidian is the premium top layer.`,
				`In Doubles and up, split the jobs: one player defends and runs generators while the other bridges and pressures.`,
			],
			genre: [`EggWars`, `PvP`, `Strategy`, `Multiplayer`],
		},
		{
			slug: `murder-mystery`,
			catalogKey: `murder`,
			name: `Murder Mystery`,
			image: `murder.webp`,
			color: `#ef4444`,
			seoTitle: `Murder Mystery – Can You Spot the Killer? | Miniblox`,
			metaDescription: `Someone in the room is the murderer. Survive as an innocent, hunt the killer as sheriff, or blend in and don't get caught. Free in your browser, no download.`,
			tagline: `Trust no one. Survive the round.`,
			intro: `Everyone looks innocent — but one player is the secret murderer picking people off one by one. Innocents have to survive and work out who it is, the detective hunts the killer with a bow, and the murderer tries to wipe everyone out before the five-minute round ends.`,
			objective: `Innocents and the detective win by shooting the murderer or surviving the round; the murderer wins by eliminating everyone else.`,
			how: [
				`Everyone looks the same — one player is secretly the murderer with a sword, one is the detective with a bow.`,
				`As an innocent, stay alive: collect the gold scattered around the map, and 10 gold earns you a one-shot bow.`,
				`As the detective, hunt the murderer — your bow reloads a new arrow a few seconds after each shot.`,
				`As the murderer, pick players off quietly and don't get caught in the open.`,
				`Any arrow is an instant kill — but shoot an innocent and you're eliminated too, so be sure before you fire.`,
			],
			tips: [
				`If the detective dies, their bow drops where they fell — an innocent who picks it up becomes the new detective.`,
				`Time is on the innocents' side: if the clock runs out with anyone still alive, the murderer loses.`,
				`Watch who's nearby every time a body drops — patterns give the murderer away.`,
				`As the murderer, keep looting gold and moving like everyone else; lurking near bodies is what gets you shot.`,
			],
			genre: [`Murder Mystery`, `Party`, `Stealth`, `Multiplayer`],
		},
		{
			slug: `kitpvp`,
			catalogKey: `kitpvp`,
			name: `KitPvP`,
			image: `kitpvp.webp`,
			color: `#f97316`,
			seoTitle: `KitPvP – Grab a Kit and Jump Into Battle | Miniblox`,
			metaDescription: `Grab your favourite kit and dive into a non-stop free-for-all arena. Rack up kills, build streaks and climb the leaderboard — free in your browser.`,
			tagline: `Pick a kit. Fight everyone.`,
			intro: `Choose a custom kit and jump straight into a free-for-all arena where everyone is a target. Chase down kills, dodge attacks, and stack up streaks against players from all over.`,
			objective: `No rounds, no finish line — rack up kills, build streaks and climb the leaderboard.`,
			how: [
				`Open the kit selector and pick your fighter — Knight, Archer and Tank are free starters, each with its own gear.`,
				`Every kit plays differently: Scout is fast and fragile, Tank is armored but slow, Pyro sets you on fire, Medic fights with potions.`,
				`Fight every other player in the arena — there are no teams, and you respawn in about a second.`,
				`Chain kills into streaks and climb the leaderboard.`,
			],
			tips: [
				`Commit to your kit: you can't switch again for 20 seconds, or at all within 10 seconds of taking a hit.`,
				`Some kits reward kills — Archer refills arrows and Enderman earns an ender pearl on every takedown.`,
				`Counter-pick what's beating you: knockback ruins melee rushers, and Tank shrugs off arrow spam.`,
				`Third-party fights: two players trading hits are both easy pickings for a fresh fighter.`,
			],
			genre: [`KitPvP`, `PvP`, `Combat`, `Multiplayer`],
		},
		{
			slug: `pvp`,
			catalogKey: `pvp`,
			name: `Classic PvP`,
			image: `pvp.webp`,
			color: `#dc2626`,
			seoTitle: `Classic PvP – No Kits, Just Pure Skill | Miniblox`,
			metaDescription: `No kits, no gimmicks — just you against everyone else in the arena. Sharpen your aim and timing and prove you're the best. Play free in your browser.`,
			tagline: `Enter the arena. Fight to the death.`,
			intro: `Classic PvP is straight-up combat — spawn into an open arena and battle other players head-to-head with no kits and no gimmicks, just your skills. Master your aim, timing and blocking, chase down kills, and prove you're the best fighter in the arena.`,
			objective: `An endless free-for-all with identical gear for everyone — only your skill and the leaderboard matter.`,
			how: [
				`Spawn with the same loadout as everyone else: a diamond sword, a bow with plenty of arrows, ender pearls and full iron armor.`,
				`Fight anyone you see — with equal gear, wins come down to aim, timing and movement.`,
				`Every kill heals you, refills an arrow and hands you an ender pearl, so a good streak snowballs.`,
				`Earn coins for kills and climb the leaderboard.`,
			],
			tips: [
				`Ender pearls are both escape and gap-closer — you carry three per life and win one back on every kill.`,
				`Open melee fights with an arrow: in mirror-gear duels, starting a few hearts up usually decides it.`,
				`Pick your fights one at a time — a brawl between two others is a free cleanup for you, and vice versa.`,
			],
			genre: [`PvP`, `Combat`, `Fighting`, `Multiplayer`],
		},
		{
			slug: `block-hunt`,
			catalogKey: `blockhunt`,
			name: `Block Hunt`,
			image: `blockhunt.webp`,
			color: `#10b981`,
			seoTitle: `Block Hunt – Hide and Seek as a Block | Miniblox`,
			metaDescription: `Turn into a block and hide in plain sight, or join the hunters and find every hider before the clock runs out. Hide and seek with a twist — free to play online.`,
			tagline: `Hide as a block. Or hunt them all.`,
			intro: `It's hide-and-seek with a twist: hiders disguise themselves as everyday blocks and blend into the map, while the hunters race to track down every last one before the clock hits zero.`,
			objective: `Hiders win if any of them survives the round; hunters win by catching every last hider.`,
			how: [
				`Hiders get a 20-second head start while the hunters are caged — you're disguised as a block, so find a spot where it belongs.`,
				`Stand still to solidify into a real block; the moment you move, you're visible again.`,
				`Use your Switch Block item on a block in the map to change your disguise (it has a short cooldown).`,
				`Every 30 seconds each hider lets out an animal sound — watch the countdown and be ready to sit tight or relocate.`,
				`Hunters: listen for the sounds, look for blocks that don't belong, and smash them.`,
			],
			tips: [
				`Hide where your block makes sense — a lone furnace in a flower field fools no one.`,
				`Hiders carry a bow with endless shots: a well-placed arrow can knock a hunter away, but firing gives your corner away.`,
				`Hiders are slowed once the hunt begins, so you won't outrun anyone — out-think them instead.`,
				`Caught hiders join the hunters, so the last minutes get frantic — the final surviving hider earns bonus rewards.`,
			],
			genre: [`Block Hunt`, `Hide and Seek`, `Party`, `Multiplayer`],
		},
		{
			slug: `one-in-the-quiver`,
			catalogKey: `oitq`,
			name: `One in the Quiver`,
			image: `oitq.webp`,
			color: `#eab308`,
			seoTitle: `One in the Quiver – One Arrow, One Shot | Miniblox`,
			metaDescription: `One arrow is all it takes! Land your shot, grab another and keep the streak going — or fight back with your sword. Play One in the Quiver free in your browser.`,
			tagline: `One arrow. One shot. One kill.`,
			intro: `You start with a single arrow and a sword. A direct hit with the bow is an instant kill — and every kill hands you another arrow. Miss, and you'll have to fight your way back with your blade. Stack up kills and streaks to rule the leaderboard.`,
			objective: `An endless arena where every arrow is an instant kill — stack kills and streaks to top the leaderboard.`,
			how: [
				`You spawn with a bow, a sword and a single arrow.`,
				`Any arrow hit is an instant kill — and every kill grants you a fresh arrow.`,
				`Missed? Arrows can't be picked back up, so fall back on your sword until a kill re-arms you.`,
				`You respawn instantly — keep fighting and keep the streak alive.`,
			],
			tips: [
				`Sword kills earn arrows too, so hunting with the blade after a miss is a real strategy, not a punishment.`,
				`Never travel in straight lines — every other player one-shots you as easily as you one-shot them.`,
				`Hold your shot when someone charges you: a miss at close range leaves you sword-versus-bow.`,
				`Multi-kills earn escalating callouts — see how far past a Double Kill you can push a streak.`,
			],
			genre: [`One in the Quiver`, `Archery`, `PvP`, `Multiplayer`],
		},
		{
			slug: `bridge-duels`,
			catalogKey: `duels_bridge`,
			name: `Bridge Duels`,
			image: `duels-bridge.webp`,
			color: `#06b6d4`,
			seoTitle: `Bridge Duels – Bridge the Gap and Score | Miniblox`,
			metaDescription: `Race your rival across the gap, score in their goal and knock them off the edge. Fast one-on-one bridge duels, free in your browser — first to the points wins.`,
			tagline: `Bridge, score, and knock 'em off.`,
			intro: `A fast one-on-one duel on two platforms split by a deadly gap. Bridge across with your blocks, score by reaching the enemy goal, and send your rival flying off the edge whenever you can. First to 3 goals wins.`,
			objective: `Be first to score 3 goals in your opponent's end.`,
			how: [
				`You and your rival spawn on opposite sides of a gap — bridge across with your stacks of colored blocks.`,
				`Score by reaching the goal on your opponent's side; every goal resets both players for the next round.`,
				`Your bow starts with one arrow and reloads a few seconds after each shot — time it to knock your rival off mid-bridge.`,
				`There's no fall damage: falling just sends you back to your side. First to 3 goals takes the match.`,
			],
			tips: [
				`Only the placed bridge blocks can be broken — use your pickaxe to cut your opponent's bridge out from under them.`,
				`Bridge at an angle instead of straight across: a predictable line is an easy arrow shot.`,
				`Play goalkeeper when your rival is about to score — a sword hit as they land sends them into the gap.`,
				`Don't waste the arrow early; holding it forces your opponent to bridge scared.`,
			],
			genre: [`Bridge`, `Duels`, `PvP`, `Multiplayer`],
		},
		{
			slug: `spleef`,
			catalogKey: `spleef`,
			name: `Spleef`,
			image: `spleef.webp`,
			color: `#38bdf8`,
			seoTitle: `Spleef – Dig the Floor From Under Your Friends | Miniblox`,
			metaDescription: `Dig the floor out from under your friends and watch them drop! Keep moving, stay standing, and be the last player left. Play Spleef free in your browser.`,
			tagline: `Break the floor. Drop your friends.`,
			intro: `Spleef is simple chaos: everyone stands on a floor of blocks, and you win by breaking the blocks out from under everyone else. Dig fast, make people fall, and be the last one left standing.`,
			objective: `Outlast everyone — the last player left standing on the floor wins.`,
			how: [
				`Players vote a mode before each round: classic Spleef, Bow Spleef, TNT Run or Chaos. Any round can also surprise everyone by turning into Chaos.`,
				`Classic: dig blocks out from under other players with your golden shovel. Bow: shoot the floor away from range. TNT Run: the floor crumbles behind every step. Chaos: all three at once, with a shovel, a bow and a crumbling floor.`,
				`Arenas have several floor layers — falling one layer isn't the end, but the drop below the last one is.`,
				`Stay alive through sudden death: every minute another layer starts crumbling on its own.`,
			],
			tips: [
				`Keep moving — a standing target gets the floor dug out from under them in seconds.`,
				`Carve a ring around a player to strand them on an island with nowhere to run.`,
				`In TNT Run, never double back — the path behind you is already gone.`,
				`Watch the sudden-death warnings and drift toward the safest layer before the crumble starts.`,
			],
			genre: [`Spleef`, `Party`, `Survival`, `Multiplayer`],
		},
		{
			slug: `blitz-build`,
			catalogKey: `blitzbuild`,
			name: `Blitz Build`,
			image: `blitzbuild.webp`,
			color: `#ec4899`,
			seoTitle: `Blitz Build – Copy the Build, Beat the Clock | Miniblox`,
			metaDescription: `Study the build, then race the clock to copy it block by block. No fighting — just speed and a sharp eye. Play Blitz Build free in your browser, no download.`,
			tagline: `Copy the build. Beat the clock.`,
			intro: `A friendly building race: you're shown a build and have to recreate it as quickly and accurately as you can before time runs out. No combat — just blocks, speed and a good eye.`,
			objective: `Copy the target build faster and more accurately than everyone else — the worst copy each round is eliminated until one builder remains.`,
			how: [
				`Study the target build during the examine phase — you get 10 seconds, so check it from every side.`,
				`You're handed exactly the blocks the build needs and 50 seconds to recreate it on your platform.`,
				`Every correct block scores a point and every wrong one costs a point — and rotated copies count, so don't panic about facing.`,
				`The lowest score each round is eliminated. Survive round after round to be the last builder standing.`,
			],
			tips: [
				`Count during the examine phase — knowing "three tall, two wide" beats guessing mid-build.`,
				`Wrong blocks actively subtract points; if time is short, fix mistakes before adding more.`,
				`Build the base layer first and work up — floating pieces are where copies drift off-grid.`,
				`Finishing the build early announces your time to the lobby — the real flex.`,
			],
			genre: [`Blitz Build`, `Building`, `Creative`, `Party`],
		},
		{
			slug: `parkour`,
			catalogKey: `parkour`,
			name: `Parkour`,
			image: `parkour-jump.webp`,
			color: `#84cc16`,
			seoTitle: `Parkour – Jump Your Way Through Epic Courses | Miniblox`,
			metaDescription: `Sprint, leap and climb through courses packed with tricky jumps and sneaky traps. Reach the finish, then beat your best time — free in your browser.`,
			tagline: `Jump, sprint, and don't look down.`,
			intro: `Test your timing and nerve across a set of obstacle courses full of tricky jumps, narrow ledges and clever traps. Make it from start to finish without falling — then go again and beat your time.`,
			objective: `Reach the end of the course — then run it again and beat your own best time.`,
			how: [
				`Pick a course and run it: sprint-jump gaps, ledges and tricky lines from plate to plate.`,
				`Gold pressure plates are checkpoints — step on one and any fall sends you back there instead of the start.`,
				`Your timer starts at the first checkpoint; finish the course to set a personal best.`,
				`Use your hotbar items any time: teleport back to your checkpoint, restart the course, or hide other players.`,
			],
			tips: [
				`Hold sprint for the long jumps — a four-block gap is impossible from a standstill.`,
				`Crowded jump? Use the hide-players toggle in your hotbar so no one blocks your line.`,
				`Your checkpoint progress is saved, so you can leave a hard course and pick it up later.`,
				`Learn each jump's rhythm before chasing time — clean runs beat fast crashes.`,
			],
			genre: [`Parkour`, `Obstacle Course`, `Single Player`, `Multiplayer`],
		},
		{
			slug: `creative`,
			catalogKey: `creative`,
			name: `Creative`,
			image: `creative.webp`,
			color: `#d946ef`,
			seoTitle: `Creative Mode – Build Anything You Dream Up | Miniblox`,
			metaDescription: `Every block in the game, no limits, and the power to fly. Build houses, castles, cities or pixel art with your friends — free in your browser, no download.`,
			tagline: `Unlimited blocks. Build anything.`,
			intro: `Creative mode hands you every block, no limits, and the power to fly. Build houses, castles, pixel art or whole cities, and invite friends to create alongside you in the same world.`,
			objective: `No goals and no limits — build whatever you can imagine.`,
			how: [
				`Open your inventory and pick from every block in the game — the supply never runs out.`,
				`Double-tap jump to fly, and place or break blocks instantly to shape the world.`,
				`Invite friends to build together in the same world.`,
			],
			tips: [
				`Double-tap jump toggles flight; hold jump or sneak to rise and fall while flying.`,
				`Redstone works here — wire up doors, traps and contraptions with pistons and observers.`,
				`Make your world public (or share an invite) to show off what you've built.`,
			],
			genre: [`Creative`, `Building`, `Sandbox`, `Multiplayer`],
		},
		{
			slug: `survival`,
			catalogKey: `survival`,
			name: `Survival`,
			image: `survival.webp`,
			color: `#22c55e`,
			seoTitle: `Survival – Mine, Craft and Build Your World | Miniblox`,
			metaDescription: `Chop trees, mine deep, craft tools and build a base in a blocky open world. Survive solo or team up with friends — free in your browser, no download.`,
			tagline: `Gather, craft, build, survive.`,
			intro: `Drop into a blocky open world with nothing but your fists. Chop trees, mine for resources, craft tools and weapons, build a base, and survive whatever the world throws at you — solo or with friends.`,
			objective: `Survive and thrive — gather, craft, build and explore at your own pace. You set the goals.`,
			how: [
				`Punch trees for wood, then craft a crafting table, basic tools and a shelter before night falls.`,
				`Mine stone, coal and iron to upgrade your gear, and keep your hunger topped up with farms and food.`,
				`Fight off the monsters that come out at night, dig deep for rarer ores, and build your base into a home.`,
				`Open the in-game Guide for quest-style goals that walk you from your first tree to the endgame.`,
			],
			tips: [
				`Light your base with torches early — monsters spawn in the dark.`,
				`Never dig straight down: you can't see what you'll fall into.`,
				`Once you're geared up, build portals to reach whole new dimensions.`,
			],
			genre: [`Survival`, `Sandbox`, `Crafting`, `Multiplayer`],
		},
		{
			slug: `skyblock`,
			catalogKey: `skyblock`,
			name: `Skyblock`,
			image: `skyblock2.webp`,
			color: `#0ea5e9`,
			seoTitle: `Skyblock – Turn a Tiny Island Into a World | Miniblox`,
			metaDescription: `Start on a tiny island in the sky and make every block count. Set up generators, grow your supplies and build something huge. Play Skyblock free online.`,
			tagline: `One little island. Endless sky.`,
			intro: `You start on a tiny floating island with barely any resources and a whole lot of empty sky around you. Stretch every block, set up generators, grow your supplies, and slowly expand your island into something huge.`,
			objective: `Turn a tiny sky island into a thriving base — without falling into the void.`,
			how: [
				`Harvest your starter tree and supplies carefully — every block counts, and there's no land to fall back on.`,
				`Build a cobblestone generator for infinite stone, and replant saplings so wood never runs out.`,
				`Set up renewable food, then expand your island platform by platform.`,
				`Follow the in-game SkyBlock Guide for step-by-step quests, from your first tree to a self-sustaining island.`,
			],
			tips: [
				`Sneak while building over the void — leaning over the edge is the classic way to lose everything.`,
				`Guard your lava: it's the heart of your cobblestone generator.`,
				`Expand outward before upward — a wider island catches falling drops before the void does.`,
			],
			genre: [`Skyblock`, `Survival`, `Sandbox`, `Multiplayer`],
		},
		{
			slug: `oneblock`,
			catalogKey: `oneblock`,
			name: `OneBlock`,
			image: `oneblock.webp`,
			color: `#8b5cf6`,
			seoTitle: `OneBlock Online – A World From One Magic Block | Miniblox`,
			metaDescription: `Break one magic block over and over — it always comes back with something new. Build a whole island out of thin air! Play OneBlock free in your browser.`,
			tagline: `It all starts with one block.`,
			intro: `Everything begins with a single magic block that never runs out — break it and it gives you a new block or item every time. Mine it over and over to gather resources, level it up, and build an entire island out of thin air.`,
			objective: `Mine one infinite block into an entire island.`,
			how: [
				`Break the one block again and again — it always comes back with something new.`,
				`Collect the resources it drops to expand and build outward.`,
				`Mine through phases — from grassy plains to underground ores and beyond — each with new materials, chests and creatures.`,
				`Finish a phase to earn bonus reward items, then keep digging into the next one.`,
			],
			tips: [
				`Build a platform around the block before you mine — drops love to bounce into the void.`,
				`Stay alert: from the underground phase on, a break can spawn a zombie or creeper instead of a block.`,
				`Sometimes the block becomes a chest — open it before you mine on.`,
			],
			genre: [`OneBlock`, `Survival`, `Sandbox`, `Multiplayer`],
		},
		{
			slug: `superflat`,
			catalogKey: `superflat`,
			name: `Superflat`,
			image: `superflat.webp`,
			color: `#14b8a6`,
			seoTitle: `Superflat – An Endless Flat World to Build On | Miniblox`,
			metaDescription: `A perfectly flat, empty world with every block and the power to fly — the perfect canvas for mega builds and pixel art. Free in your browser with friends.`,
			tagline: `A flat canvas. Unlimited blocks.`,
			intro: `Superflat is creative mode on a perfectly flat, empty world — no hills, no trees, nothing in your way. You get every block, the power to fly, and a clean canvas that stretches out forever, so it's the ideal place to plan big builds, redstone contraptions or pixel art with friends.`,
			objective: `An endless flat canvas with unlimited blocks — perfect for big builds, redstone and pixel art.`,
			how: [
				`Open your inventory and pick from every block in the game.`,
				`Double-tap jump to fly across the flat world, placing and breaking blocks instantly.`,
				`Lay out huge builds on the clean canvas and create with friends.`,
			],
			tips: [
				`Flat ground makes scale easy — mark out your build's footprint with a border of blocks first.`,
				`It's the ideal redstone testbed: no terrain to fight, just wire and go.`,
				`Pixel art reads best from one direction — plan which way it faces before you start.`,
			],
			genre: [`Superflat`, `Creative`, `Building`, `Sandbox`],
		},
		{
			slug: `plots`,
			catalogKey: `plots`,
			name: `Plots`,
			image: `plots.webp`,
			color: `#fb923c`,
			seoTitle: `Plots – Claim Your Plot and Start Building | Miniblox`,
			metaDescription: `Claim your own protected plot in a shared world, build whatever you like with unlimited blocks, then tour what everyone else made. Free in your browser.`,
			tagline: `Claim a plot. Make it yours.`,
			intro: `Plots gives you your own patch of land in a shared creative world to build on however you like. Claim a free plot, fill it with unlimited blocks, and it stays protected as your personal sandbox — then wander over and check out what everyone else is building nearby.`,
			objective: `Claim a protected plot in a shared world and turn it into your showcase.`,
			how: [
				`Claim a free plot — it's protected, so only you can build on it.`,
				`Build anything you want with unlimited blocks and flight.`,
				`Explore the neighbourhood and see what other players have made.`,
			],
			tips: [
				`Your plot is safe from strangers, so ambitious long-term builds are perfect here.`,
				`Wander the neighbouring plots for ideas — great builders are everywhere.`,
				`Double-tap jump to fly while you build.`,
			],
			genre: [`Plots`, `Creative`, `Building`, `Sandbox`],
		},
	],
	Y5 = Object.fromEntries(J5.map((e) => [e.slug, e])),
	k9e = Object.fromEntries(J5.map((e) => [e.catalogKey, e])),
	A9e = { bedwars: `eggwars` },
	j9e = Object.fromEntries(J5.map((e) => [e.catalogKey, e.slug])),
	M9e = RegExp(
		`^(?:/(?:${O1.join(`|`)}))?/game/([a-z0-9-]+?)(?:\\.html)?/?$`,
		`i`,
	),
	N9e = `Miniblox – Unblocked Games Like Minecraft`;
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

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

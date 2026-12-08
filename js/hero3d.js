import { A as e, C as t, D as n, E as r, F as i, L as a, N as o, O as s, P as c, R as l, S as u, T as d, a as f, b as p, c as m, d as h, f as g, g as _, h as v, i as y, j as b, k as x, l as S, m as C, n as w, o as T, p as E, r as D, s as O, t as k, u as A, v as j, w as M, x as N, y as P, z as F } from "./three-B43Amd_D.js";
// ../../../../Oyun/node_modules/three/examples/jsm/loaders/SVGLoader.js
var I = x, L = class e extends _ {
	constructor(e) {
		super(e), this.defaultDPI = 90, this.defaultUnit = "px";
	}
	load(e, t, n, r) {
		let i = this, a = new E(i.manager);
		a.setPath(i.path), a.setRequestHeader(i.requestHeader), a.setWithCredentials(i.withCredentials), a.load(e, function(n) {
			try {
				t(i.parse(n));
			} catch (t) {
				r ? r(t) : console.error(t), i.manager.itemError(e);
			}
		}, n, r);
	}
	parse(e) {
		let t = this;
		function n(e, t) {
			if (e.nodeType !== 1) return;
			e.hasAttribute("filter") && console.warn("THREE.SVGLoader: Filters are not supported.");
			let a = C(e), o = !1, s = null;
			switch (e.nodeName) {
				case "svg":
					t = _(e, t);
					break;
				case "style":
					i(e);
					break;
				case "g":
					t = _(e, t);
					break;
				case "path":
					t = _(e, t), e.hasAttribute("d") && (s = r(e));
					break;
				case "rect":
					t = _(e, t), s = u(e);
					break;
				case "polygon":
					t = _(e, t), s = d(e);
					break;
				case "polyline":
					t = _(e, t), s = f(e);
					break;
				case "circle":
					t = _(e, t), s = p(e);
					break;
				case "ellipse":
					t = _(e, t), s = m(e);
					break;
				case "line":
					t = _(e, t), s = h(e);
					break;
				case "defs":
					o = !0;
					break;
				case "use":
					t = _(e, t);
					let a = (e.getAttributeNS("http://www.w3.org/1999/xlink", "href") || "").substring(1), c = e.viewportElement.getElementById(a);
					c ? n(c, t) : console.warn("SVGLoader: 'use node' references non-existent node id: " + a);
			}
			if (s) {
				t.fill !== void 0 && t.fill !== "none" && !t.fill.startsWith("url") && s.color.setStyle(t.fill, I), E(s, K), F.push(s);
				let n = Object.assign({}, t);
				n.strokeWidth = t.strokeWidth * N(K), s.userData = {
					node: e,
					style: n,
					transform: K.clone(),
					gradients: R
				};
			}
			let c = e.childNodes;
			for (let e = 0; e < c.length; e++) {
				let r = c[e];
				o && r.nodeName !== "style" && r.nodeName !== "defs" || n(r, t);
			}
			a && (z.pop(), z.length > 0 ? K.copy(z[z.length - 1]) : K.identity());
		}
		function r(e) {
			let t = new o(), n = new a(), r = new a(), i = new a(), c = !0, l = !1, u = e.getAttribute("d");
			if (u === "" || u === "none") return null;
			let d = u.match(/[a-df-z][^a-df-z]*/gi);
			for (let e = 0, a = d.length; e < a; e++) {
				let a = d[e], o = a.charAt(0), u = a.slice(1).trim();
				c === !0 && (l = !0, c = !1);
				let f;
				switch (o) {
					case "M":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 2) n.x = f[e + 0], n.y = f[e + 1], r.x = n.x, r.y = n.y, e === 0 ? t.moveTo(n.x, n.y) : t.lineTo(n.x, n.y), e === 0 && i.copy(n);
						break;
					case "H":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e++) n.x = f[e], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && l === !0 && i.copy(n);
						break;
					case "V":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e++) n.y = f[e], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && l === !0 && i.copy(n);
						break;
					case "L":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 2) n.x = f[e + 0], n.y = f[e + 1], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && l === !0 && i.copy(n);
						break;
					case "C":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 6) t.bezierCurveTo(f[e + 0], f[e + 1], f[e + 2], f[e + 3], f[e + 4], f[e + 5]), r.x = f[e + 2], r.y = f[e + 3], n.x = f[e + 4], n.y = f[e + 5], e === 0 && l === !0 && i.copy(n);
						break;
					case "S":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 4) t.bezierCurveTo(v(n.x, r.x), v(n.y, r.y), f[e + 0], f[e + 1], f[e + 2], f[e + 3]), r.x = f[e + 0], r.y = f[e + 1], n.x = f[e + 2], n.y = f[e + 3], e === 0 && l === !0 && i.copy(n);
						break;
					case "Q":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 4) t.quadraticCurveTo(f[e + 0], f[e + 1], f[e + 2], f[e + 3]), r.x = f[e + 0], r.y = f[e + 1], n.x = f[e + 2], n.y = f[e + 3], e === 0 && l === !0 && i.copy(n);
						break;
					case "T":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 2) {
							let a = v(n.x, r.x), o = v(n.y, r.y);
							t.quadraticCurveTo(a, o, f[e + 0], f[e + 1]), r.x = a, r.y = o, n.x = f[e + 0], n.y = f[e + 1], e === 0 && l === !0 && i.copy(n);
						}
						break;
					case "A":
						f = y(u, [3, 4], 7);
						for (let e = 0, a = f.length; e < a; e += 7) {
							if (f[e + 5] == n.x && f[e + 6] == n.y) continue;
							let a = n.clone();
							n.x = f[e + 5], n.y = f[e + 6], r.x = n.x, r.y = n.y, s(t, f[e], f[e + 1], f[e + 2], f[e + 3], f[e + 4], a, n), e === 0 && l === !0 && i.copy(n);
						}
						break;
					case "m":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 2) n.x += f[e + 0], n.y += f[e + 1], r.x = n.x, r.y = n.y, e === 0 ? t.moveTo(n.x, n.y) : t.lineTo(n.x, n.y), e === 0 && i.copy(n);
						break;
					case "h":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e++) n.x += f[e], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && l === !0 && i.copy(n);
						break;
					case "v":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e++) n.y += f[e], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && l === !0 && i.copy(n);
						break;
					case "l":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 2) n.x += f[e + 0], n.y += f[e + 1], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && l === !0 && i.copy(n);
						break;
					case "c":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 6) t.bezierCurveTo(n.x + f[e + 0], n.y + f[e + 1], n.x + f[e + 2], n.y + f[e + 3], n.x + f[e + 4], n.y + f[e + 5]), r.x = n.x + f[e + 2], r.y = n.y + f[e + 3], n.x += f[e + 4], n.y += f[e + 5], e === 0 && l === !0 && i.copy(n);
						break;
					case "s":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 4) t.bezierCurveTo(v(n.x, r.x), v(n.y, r.y), n.x + f[e + 0], n.y + f[e + 1], n.x + f[e + 2], n.y + f[e + 3]), r.x = n.x + f[e + 0], r.y = n.y + f[e + 1], n.x += f[e + 2], n.y += f[e + 3], e === 0 && l === !0 && i.copy(n);
						break;
					case "q":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 4) t.quadraticCurveTo(n.x + f[e + 0], n.y + f[e + 1], n.x + f[e + 2], n.y + f[e + 3]), r.x = n.x + f[e + 0], r.y = n.y + f[e + 1], n.x += f[e + 2], n.y += f[e + 3], e === 0 && l === !0 && i.copy(n);
						break;
					case "t":
						f = y(u);
						for (let e = 0, a = f.length; e < a; e += 2) {
							let a = v(n.x, r.x), o = v(n.y, r.y);
							t.quadraticCurveTo(a, o, n.x + f[e + 0], n.y + f[e + 1]), r.x = a, r.y = o, n.x += f[e + 0], n.y += f[e + 1], e === 0 && l === !0 && i.copy(n);
						}
						break;
					case "a":
						f = y(u, [3, 4], 7);
						for (let e = 0, a = f.length; e < a; e += 7) {
							if (f[e + 5] == 0 && f[e + 6] == 0) continue;
							let a = n.clone();
							n.x += f[e + 5], n.y += f[e + 6], r.x = n.x, r.y = n.y, s(t, f[e], f[e + 1], f[e + 2], f[e + 3], f[e + 4], a, n), e === 0 && l === !0 && i.copy(n);
						}
						break;
					case "Z":
					case "z":
						t.currentPath.autoClose = !0, t.currentPath.curves.length > 0 && (n.copy(i), t.currentPath.currentPoint.copy(n), c = !0);
						break;
					default: console.warn(a);
				}
				l = !1;
			}
			return t;
		}
		function i(e) {
			if (e.sheet && e.sheet.cssRules && e.sheet.cssRules.length) for (let t = 0; t < e.sheet.cssRules.length; t++) {
				let n = e.sheet.cssRules[t];
				if (n.type !== 1) continue;
				let r = n.selectorText.split(/,/gm).filter(Boolean).map((e) => e.trim());
				for (let e = 0; e < r.length; e++) {
					let t = Object.fromEntries(Object.entries(n.style).filter(([, e]) => e !== ""));
					L[r[e]] = Object.assign(L[r[e]] || {}, t);
				}
			}
		}
		function s(e, t, n, r, i, a, o, s) {
			if (t == 0 || n == 0) {
				e.lineTo(s.x, s.y);
				return;
			}
			r = r * Math.PI / 180, t = Math.abs(t), n = Math.abs(n);
			let l = (o.x - s.x) / 2, u = (o.y - s.y) / 2, d = Math.cos(r) * l + Math.sin(r) * u, f = -Math.sin(r) * l + Math.cos(r) * u, p = t * t, m = n * n, h = d * d, g = f * f, _ = h / p + g / m;
			if (_ > 1) {
				let e = Math.sqrt(_);
				t = e * t, n = e * n, p = t * t, m = n * n;
			}
			let v = p * g + m * h, y = (p * m - v) / v, b = Math.sqrt(Math.max(0, y));
			i === a && (b = -b);
			let x = b * t * f / n, S = -b * n * d / t, C = Math.cos(r) * x - Math.sin(r) * S + (o.x + s.x) / 2, w = Math.sin(r) * x + Math.cos(r) * S + (o.y + s.y) / 2, T = c(1, 0, (d - x) / t, (f - S) / n), E = c((d - x) / t, (f - S) / n, (-d - x) / t, (-f - S) / n) % (Math.PI * 2);
			e.currentPath.absellipse(C, w, t, n, T, T + E, a === 0, r);
		}
		function c(e, t, n, r) {
			let i = e * n + t * r, a = Math.sqrt(e * e + t * t) * Math.sqrt(n * n + r * r), o = Math.acos(Math.max(-1, Math.min(1, i / a)));
			return e * r - t * n < 0 && (o = -o), o;
		}
		function u(e) {
			let t = S(e.getAttribute("x") || 0), n = S(e.getAttribute("y") || 0), r = S(e.getAttribute("rx") || e.getAttribute("ry") || 0), i = S(e.getAttribute("ry") || e.getAttribute("rx") || 0), a = S(e.getAttribute("width")), s = S(e.getAttribute("height")), c = .448084975506, l = new o();
			return l.moveTo(t + r, n), l.lineTo(t + a - r, n), (r !== 0 || i !== 0) && l.bezierCurveTo(t + a - r * c, n, t + a, n + i * c, t + a, n + i), l.lineTo(t + a, n + s - i), (r !== 0 || i !== 0) && l.bezierCurveTo(t + a, n + s - i * c, t + a - r * c, n + s, t + a - r, n + s), l.lineTo(t + r, n + s), (r !== 0 || i !== 0) && l.bezierCurveTo(t + r * c, n + s, t, n + s - i * c, t, n + s - i), l.lineTo(t, n + i), (r !== 0 || i !== 0) && l.bezierCurveTo(t, n + i * c, t + r * c, n, t + r, n), l;
		}
		function d(e) {
			function t(e, t, n) {
				let a = S(t), o = S(n);
				i === 0 ? r.moveTo(a, o) : r.lineTo(a, o), i++;
			}
			let n = /([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g, r = new o(), i = 0;
			return e.getAttribute("points").replace(n, t), r.currentPath.autoClose = !0, r;
		}
		function f(e) {
			function t(e, t, n) {
				let a = S(t), o = S(n);
				i === 0 ? r.moveTo(a, o) : r.lineTo(a, o), i++;
			}
			let n = /([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g, r = new o(), i = 0;
			return e.getAttribute("points").replace(n, t), r.currentPath.autoClose = !1, r;
		}
		function p(e) {
			let t = S(e.getAttribute("cx") || 0), n = S(e.getAttribute("cy") || 0), r = S(e.getAttribute("r") || 0), i = new M();
			i.absarc(t, n, r, 0, Math.PI * 2);
			let a = new o();
			return a.subPaths.push(i), a;
		}
		function m(e) {
			let t = S(e.getAttribute("cx") || 0), n = S(e.getAttribute("cy") || 0), r = S(e.getAttribute("rx") || 0), i = S(e.getAttribute("ry") || 0), a = new M();
			a.absellipse(t, n, r, i, 0, Math.PI * 2);
			let s = new o();
			return s.subPaths.push(a), s;
		}
		function h(e) {
			let t = S(e.getAttribute("x1") || 0), n = S(e.getAttribute("y1") || 0), r = S(e.getAttribute("x2") || 0), i = S(e.getAttribute("y2") || 0), a = new o();
			return a.moveTo(t, n), a.lineTo(r, i), a.currentPath.autoClose = !1, a;
		}
		function g(e) {
			let t = e.querySelectorAll("linearGradient, radialGradient"), n = [
				"x1",
				"y1",
				"x2",
				"y2",
				"cx",
				"cy",
				"r",
				"fx",
				"fy",
				"gradientUnits",
				"gradientTransform",
				"spreadMethod"
			], r = {};
			for (let e of t) {
				let t = e.getAttribute("id");
				if (!t) continue;
				let i = {
					type: e.nodeName === "radialGradient" ? "radialGradient" : "linearGradient",
					attrs: {},
					stops: null,
					href: null
				}, a = e.getAttributeNS("http://www.w3.org/1999/xlink", "href") || e.getAttribute("href") || "";
				a.startsWith("#") && (i.href = a.substring(1));
				for (let t of n) e.hasAttribute(t) && (i.attrs[t] = e.getAttribute(t));
				let o = e.querySelectorAll("stop");
				if (o.length > 0) {
					i.stops = [];
					for (let e of o) {
						let t = e.getAttribute("stop-color");
						!t && e.style && (t = e.style["stop-color"]), t ||= "#000";
						let n = e.getAttribute("stop-opacity");
						(n === null || n === "") && e.style && (n = e.style["stop-opacity"]), n = n === null || n === "" || n === void 0 ? 1 : Math.max(0, Math.min(1, parseFloat(n)));
						let r = Math.max(0, Math.min(1, parseFloat(e.getAttribute("offset") || "0")));
						i.stops.push({
							offset: r,
							color: t,
							opacity: n
						});
					}
				}
				r[t] = i;
			}
			function i(e, t) {
				let n = r[e];
				if (!n || t.has(e)) return n;
				if (t.add(e), n.href && r[n.href]) {
					let e = i(n.href, t);
					if (e) {
						n.stops ||= e.stops;
						for (let t in e.attrs) t in n.attrs || (n.attrs[t] = e.attrs[t]);
					}
				}
				return n;
			}
			for (let e in r) i(e, /* @__PURE__ */ new Set());
			for (let e in r) {
				let t = r[e], n = t.attrs, i = n.gradientUnits === "userSpaceOnUse" ? "userSpaceOnUse" : "objectBoundingBox", a = {
					type: t.type,
					gradientUnits: i,
					spreadMethod: n.spreadMethod === "reflect" || n.spreadMethod === "repeat" ? n.spreadMethod : "pad",
					gradientTransform: null,
					stops: (t.stops || []).slice().sort((e, t) => e.offset - t.offset)
				};
				n.gradientTransform && (a.gradientTransform = new j(), T(n.gradientTransform, a.gradientTransform));
				function o(e) {
					return typeof e == "string" ? e.endsWith("%") ? parseFloat(e) / 100 : S(e) : 0;
				}
				if (t.type === "linearGradient") a.x1 = n.x1 === void 0 ? 0 : o(n.x1), a.y1 = n.y1 === void 0 ? 0 : o(n.y1), a.x2 = n.x2 === void 0 ? +(i === "objectBoundingBox") : o(n.x2), a.y2 = n.y2 === void 0 ? 0 : o(n.y2);
				else {
					let e = i === "objectBoundingBox" ? .5 : 0, t = i === "objectBoundingBox" ? .5 : 0;
					a.cx = n.cx === void 0 ? e : o(n.cx), a.cy = n.cy === void 0 ? e : o(n.cy), a.r = n.r === void 0 ? t : o(n.r), a.fx = n.fx === void 0 ? a.cx : o(n.fx), a.fy = n.fy === void 0 ? a.cy : o(n.fy);
				}
				R[e] = a;
			}
		}
		function _(e, t) {
			t = Object.assign({}, t);
			let n = {};
			if (e.hasAttribute("class")) {
				let t = e.getAttribute("class").split(/\s/).filter(Boolean).map((e) => e.trim());
				for (let e = 0; e < t.length; e++) n = Object.assign(n, L["." + t[e]]);
			}
			e.hasAttribute("id") && (n = Object.assign(n, L["#" + e.getAttribute("id")]));
			function r(r, i, a) {
				a === void 0 && (a = function(e) {
					return e;
				}), e.hasAttribute(r) && (t[i] = a(e.getAttribute(r))), n[i] && (t[i] = a(n[i])), e.style && e.style[r] !== "" && (t[i] = a(e.style[r]));
			}
			function i(e) {
				return Math.max(0, Math.min(1, S(e)));
			}
			function a(e) {
				return Math.max(0, S(e));
			}
			return r("fill", "fill"), r("fill-opacity", "fillOpacity", i), r("fill-rule", "fillRule"), r("opacity", "opacity", i), r("stroke", "stroke"), r("stroke-opacity", "strokeOpacity", i), r("stroke-width", "strokeWidth", a), r("stroke-linejoin", "strokeLineJoin"), r("stroke-linecap", "strokeLineCap"), r("stroke-miterlimit", "strokeMiterLimit", a), r("visibility", "visibility"), t;
		}
		function v(e, t) {
			return e - (t - e);
		}
		function y(e, t, n) {
			if (typeof e != "string") throw TypeError("Invalid input: " + typeof e);
			let r = {
				SEPARATOR: /[ \t\r\n\,.\-+]/,
				WHITESPACE: /[ \t\r\n]/,
				DIGIT: /[\d]/,
				SIGN: /[-+]/,
				POINT: /\./,
				COMMA: /,/,
				EXP: /e/i,
				FLAGS: /[01]/
			}, i = 0, a = !0, o = "", s = "", c = [];
			function l(e, t, n) {
				let r = /* @__PURE__ */ SyntaxError("Unexpected character \"" + e + "\" at index " + t + ".");
				throw r.partial = n, r;
			}
			function u() {
				o !== "" && (s === "" ? c.push(Number(o)) : c.push(Number(o) * 10 ** Number(s))), o = "", s = "";
			}
			let d, f = e.length;
			for (let p = 0; p < f; p++) if (d = e[p], Array.isArray(t) && t.includes(c.length % n) && r.FLAGS.test(d)) i = 1, o = d, u();
			else {
				if (i === 0) {
					if (r.WHITESPACE.test(d)) continue;
					if (r.DIGIT.test(d) || r.SIGN.test(d)) {
						i = 1, o = d;
						continue;
					}
					if (r.POINT.test(d)) {
						i = 2, o = d;
						continue;
					}
					r.COMMA.test(d) && (a && l(d, p, c), a = !0);
				}
				if (i === 1) {
					if (r.DIGIT.test(d)) {
						o += d;
						continue;
					}
					if (r.POINT.test(d)) {
						o += d, i = 2;
						continue;
					}
					if (r.EXP.test(d)) {
						i = 3;
						continue;
					}
					r.SIGN.test(d) && o.length === 1 && r.SIGN.test(o[0]) && l(d, p, c);
				}
				if (i === 2) {
					if (r.DIGIT.test(d)) {
						o += d;
						continue;
					}
					if (r.EXP.test(d)) {
						i = 3;
						continue;
					}
					r.POINT.test(d) && o[o.length - 1] === "." && l(d, p, c);
				}
				if (i === 3) {
					if (r.DIGIT.test(d)) {
						s += d;
						continue;
					}
					if (r.SIGN.test(d)) {
						if (s === "") {
							s += d;
							continue;
						}
						s.length === 1 && r.SIGN.test(s) && l(d, p, c);
					}
				}
				r.WHITESPACE.test(d) ? (u(), i = 0, a = !1) : r.COMMA.test(d) ? (u(), i = 0, a = !0) : r.SIGN.test(d) ? (u(), i = 1, o = d) : r.POINT.test(d) ? (u(), i = 2, o = d) : l(d, p, c);
			}
			return u(), c;
		}
		let b = [
			"mm",
			"cm",
			"in",
			"pt",
			"pc",
			"px"
		], x = {
			mm: {
				mm: 1,
				cm: .1,
				in: 1 / 25.4,
				pt: 72 / 25.4,
				pc: 6 / 25.4,
				px: -1
			},
			cm: {
				mm: 10,
				cm: 1,
				in: 1 / 2.54,
				pt: 72 / 2.54,
				pc: 6 / 2.54,
				px: -1
			},
			in: {
				mm: 25.4,
				cm: 2.54,
				in: 1,
				pt: 72,
				pc: 6,
				px: -1
			},
			pt: {
				mm: 25.4 / 72,
				cm: 2.54 / 72,
				in: 1 / 72,
				pt: 1,
				pc: 6 / 72,
				px: -1
			},
			pc: {
				mm: 25.4 / 6,
				cm: 2.54 / 6,
				in: 1 / 6,
				pt: 12,
				pc: 1,
				px: -1
			},
			px: { px: 1 }
		};
		function S(e) {
			let n = "px";
			if (typeof e == "string" || e instanceof String) for (let t = 0, r = b.length; t < r; t++) {
				let r = b[t];
				if (e.endsWith(r)) {
					n = r, e = e.substring(0, e.length - r.length);
					break;
				}
			}
			let r;
			return n === "px" && t.defaultUnit !== "px" ? r = x.in[t.defaultUnit] / t.defaultDPI : (r = x[n][t.defaultUnit], r < 0 && (r = x[n].in * t.defaultDPI)), r * parseFloat(e);
		}
		function C(e) {
			if (!(e.hasAttribute("transform") || e.nodeName === "use" && (e.hasAttribute("x") || e.hasAttribute("y")))) return null;
			let t = w(e);
			return z.length > 0 && t.premultiply(z[z.length - 1]), K.copy(t), z.push(t), t;
		}
		function w(e) {
			let t = new j();
			if (e.nodeName === "use" && (e.hasAttribute("x") || e.hasAttribute("y"))) {
				let n = S(e.getAttribute("x") || 0), r = S(e.getAttribute("y") || 0);
				t.makeTranslation(n, r);
			}
			return e.hasAttribute("transform") && T(e.getAttribute("transform"), t), t;
		}
		function T(e, t) {
			let n = B, r = e.split(")");
			for (let e = r.length - 1; e >= 0; e--) {
				let i = r[e].trim();
				if (i === "") continue;
				let a = i.indexOf("("), o = i.length;
				if (a > 0 && a < o) {
					let e = i.slice(0, a), r = y(i.slice(a + 1));
					switch (n.identity(), e) {
						case "translate":
							if (r.length >= 1) {
								let e = r[0], t = 0;
								r.length >= 2 && (t = r[1]), n.makeTranslation(e, t);
							}
							break;
						case "rotate":
							if (r.length >= 1) {
								let e = 0, t = 0, i = 0;
								e = r[0] * Math.PI / 180, r.length >= 3 && (t = r[1], i = r[2]), V.makeTranslation(-t, -i), H.makeRotation(e), U.multiplyMatrices(H, V), V.makeTranslation(t, i), n.multiplyMatrices(V, U);
							}
							break;
						case "scale":
							if (r.length >= 1) {
								let e = r[0], t = e;
								r.length >= 2 && (t = r[1]), n.makeScale(e, t);
							}
							break;
						case "skewX":
							r.length === 1 && n.set(1, Math.tan(r[0] * Math.PI / 180), 0, 0, 1, 0, 0, 0, 1);
							break;
						case "skewY":
							r.length === 1 && n.set(1, 0, 0, Math.tan(r[0] * Math.PI / 180), 1, 0, 0, 0, 1);
							break;
						case "matrix": r.length === 6 && n.set(r[0], r[2], r[4], r[1], r[3], r[5], 0, 0, 1);
					}
					t.premultiply(n);
				}
			}
			return t;
		}
		function E(e, t) {
			function n(e) {
				G.set(e.x, e.y, 1).applyMatrix3(t), e.set(G.x, G.y);
			}
			function r(e) {
				let n = e.xRadius, r = e.yRadius, i = Math.cos(e.aRotation), a = Math.sin(e.aRotation), o = new l(n * i, n * a, 0), s = new l(-r * a, r * i, 0), c = o.applyMatrix3(t), u = s.applyMatrix3(t), d = B.set(c.x, u.x, 0, c.y, u.y, 0, 0, 0, 1), f = V.copy(d).invert(), p = H.copy(f).transpose().multiply(f).elements, m = P(p[0], p[1], p[4]), h = Math.sqrt(m.rt1), g = Math.sqrt(m.rt2);
				if (e.xRadius = 1 / h, e.yRadius = 1 / g, e.aRotation = Math.atan2(m.sn, m.cs), !((e.aEndAngle - e.aStartAngle) % (2 * Math.PI) < 2 ** -52)) {
					let n = V.set(h, 0, 0, 0, g, 0, 0, 0, 1), r = H.set(m.cs, m.sn, 0, -m.sn, m.cs, 0, 0, 0, 1), i = n.multiply(r).multiply(d), a = (e) => {
						let { x: t, y: n } = new l(Math.cos(e), Math.sin(e), 0).applyMatrix3(i);
						return Math.atan2(n, t);
					};
					e.aStartAngle = a(e.aStartAngle), e.aEndAngle = a(e.aEndAngle), D(t) && (e.aClockwise = !e.aClockwise);
				}
			}
			function i(e) {
				let n = k(t), r = A(t);
				e.xRadius *= n, e.yRadius *= r;
				let i = n > 2 ** -52 ? Math.atan2(t.elements[1], t.elements[0]) : Math.atan2(-t.elements[3], t.elements[4]);
				e.aRotation += i, D(t) && (e.aStartAngle *= -1, e.aEndAngle *= -1, e.aClockwise = !e.aClockwise);
			}
			let a = e.subPaths;
			for (let e = 0, o = a.length; e < o; e++) {
				let o = a[e].curves;
				for (let e = 0; e < o.length; e++) {
					let a = o[e];
					a.isLineCurve ? (n(a.v1), n(a.v2)) : a.isCubicBezierCurve ? (n(a.v0), n(a.v1), n(a.v2), n(a.v3)) : a.isQuadraticBezierCurve ? (n(a.v0), n(a.v1), n(a.v2)) : a.isEllipseCurve && (W.set(a.aX, a.aY), n(W), a.aX = W.x, a.aY = W.y, O(t) ? r(a) : i(a));
				}
			}
		}
		function D(e) {
			let t = e.elements;
			return t[0] * t[4] - t[1] * t[3] < 0;
		}
		function O(e) {
			let t = e.elements, n = t[0] * t[3] + t[1] * t[4];
			if (n === 0) return !1;
			let r = k(e), i = A(e);
			return Math.abs(n / (r * i)) > 2 ** -52;
		}
		function k(e) {
			let t = e.elements;
			return Math.sqrt(t[0] * t[0] + t[1] * t[1]);
		}
		function A(e) {
			let t = e.elements;
			return Math.sqrt(t[3] * t[3] + t[4] * t[4]);
		}
		function N(e) {
			let t = e.elements, n = t[0] * t[4] - t[1] * t[3];
			return Math.sqrt(Math.abs(n));
		}
		function P(e, t, n) {
			let r, i, a, o, s, c = e + n, l = e - n, u = Math.sqrt(l * l + 4 * t * t);
			return c > 0 ? (r = .5 * (c + u), s = 1 / r, i = e * s * n - t * s * t) : c < 0 ? i = .5 * (c - u) : (r = .5 * u, i = -.5 * u), a = l > 0 ? l + u : l - u, Math.abs(a) > 2 * Math.abs(t) ? (s = -2 * t / a, o = 1 / Math.sqrt(1 + s * s), a = s * o) : Math.abs(t) === 0 ? (a = 1, o = 0) : (s = -.5 * a / t, a = 1 / Math.sqrt(1 + s * s), o = s * a), l > 0 && (s = a, a = -o, o = s), {
				rt1: r,
				rt2: i,
				cs: a,
				sn: o
			};
		}
		let F = [], L = {}, R = {}, z = [], B = new j(), V = new j(), H = new j(), U = new j(), W = new a(), G = new l(), K = new j(), q = new DOMParser().parseFromString(e, "image/svg+xml");
		return g(q), n(q.documentElement, {
			fill: "#000",
			fillOpacity: 1,
			strokeOpacity: 1,
			strokeWidth: 1,
			strokeLineJoin: "miter",
			strokeLineCap: "butt",
			strokeMiterLimit: 4
		}), {
			paths: F,
			gradients: R,
			xml: q.documentElement
		};
	}
	static createFillMaterial(e) {
		let t = e.userData.style;
		if (t.fill === void 0 || t.fill === "none") return null;
		let n = e.color, r = null, i = R.exec(t.fill);
		i && (r = z(e.userData.gradients && e.userData.gradients[i[1]], e));
		let a = new p({
			opacity: t.fillOpacity * (t.opacity || 1),
			transparent: !0,
			side: 2,
			depthWrite: !1
		});
		return r === null ? a.color = n : a.map = r, a;
	}
	static createStrokeMaterial(e) {
		let t = e.userData.style;
		return t.stroke === void 0 || t.stroke === "none" ? null : (R.test(t.stroke) && console.warn("THREE.SVGLoader: Gradient strokes are not supported."), new p({
			color: new S().setStyle(t.stroke, I),
			opacity: t.strokeOpacity * (t.opacity || 1),
			transparent: !0,
			side: 2,
			depthWrite: !1
		}));
	}
	static createShapes(e) {
		return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."), e.toShapes();
	}
	static getStrokeStyle(e, t, n, r, i) {
		return e = e === void 0 ? 1 : e, t = t === void 0 ? "#000" : t, n = n === void 0 ? "miter" : n, r = r === void 0 ? "butt" : r, i = i === void 0 ? 4 : i, {
			strokeColor: t,
			strokeWidth: e,
			strokeLineJoin: n,
			strokeLineCap: r,
			strokeMiterLimit: i
		};
	}
	static pointsToStroke(t, n, r, i) {
		let a = [], o = [], s = [];
		if (e.pointsToStrokeWithBuffers(t, n, r, i, a, o, s) === 0) return null;
		let c = new T();
		return c.setAttribute("position", new C(a, 3)), c.setAttribute("normal", new C(o, 3)), c.setAttribute("uv", new C(s, 2)), c;
	}
	static pointsToStrokeWithBuffers(e, t, n, r, i, o, s, l) {
		let u = new a(), d = new a(), f = new a(), p = new a(), m = new a(), h = new a(), g = new a(), _ = new a(), v = new a(), y = new a(), b = new a(), x = new a(), S = new a(), C = new a(), w = new a(), T = new a(), E = new a();
		n = n === void 0 ? 12 : n, r = r === void 0 ? .001 : r, l = l === void 0 ? 0 : l, e = X(e);
		let D = e.length;
		if (D < 2) return 0;
		let O = e[0].equals(e[D - 1]), k, A = e[0], j, M = t.strokeWidth / 2, N = 1 / (D - 1), P = 0, F, I, L, R, z = !1, B = 0, V = l * 3, H = l * 2;
		U(e[0], e[1], u).multiplyScalar(M), _.copy(e[0]).sub(u), v.copy(e[0]).add(u), y.copy(_), b.copy(v);
		for (let n = 1; n < D; n++) {
			k = e[n], j = n === D - 1 ? O ? e[1] : void 0 : e[n + 1];
			let r = u;
			if (U(A, k, r), f.copy(r).multiplyScalar(M), x.copy(k).sub(f), S.copy(k).add(f), F = P + N, I = !1, j !== void 0) {
				U(k, j, d), f.copy(d).multiplyScalar(M), C.copy(k).sub(f), w.copy(k).add(f), L = !0, f.subVectors(j, A), r.dot(f) < 0 && (L = !1), n === 1 && (z = L), f.subVectors(j, k), f.normalize();
				let e = Math.abs(r.dot(f));
				if (e > 2 ** -52) {
					let n = M / e;
					f.multiplyScalar(-n), p.subVectors(k, A), m.copy(p).setLength(n).add(f), T.copy(m).negate();
					let r = m.length(), i = p.length();
					p.divideScalar(i), h.subVectors(j, k);
					let a = h.length();
					if (h.divideScalar(a), p.dot(T) < i && h.dot(T) < a && (I = !0), E.copy(m).add(k), T.add(k), I) {
						let e = L ? v : _, t = (E.x - e.x) * (T.y - e.y) - (E.y - e.y) * (T.x - e.x);
						(L && t < 0 || !L && t > 0) && T.copy(e);
					}
					switch (R = !1, I ? L ? (w.copy(T), S.copy(T)) : (C.copy(T), x.copy(T)) : K(), t.strokeLineJoin) {
						case "bevel":
							q(L, I, F);
							break;
						case "round":
							J(L, I), L ? G(k, x, C, F, 0) : G(k, w, S, F, 1);
							break;
						default:
							let e = M * t.strokeMiterLimit / r;
							if (e < 1) {
								if (t.strokeLineJoin !== "miter-clip") {
									q(L, I, F);
									break;
								}
								J(L, I), L ? (h.subVectors(E, x).multiplyScalar(e).add(x), g.subVectors(E, C).multiplyScalar(e).add(C), W(x, F, 0), W(h, F, 0), W(k, F, .5), W(k, F, .5), W(h, F, 0), W(g, F, 0), W(k, F, .5), W(g, F, 0), W(C, F, 0)) : (h.subVectors(E, S).multiplyScalar(e).add(S), g.subVectors(E, w).multiplyScalar(e).add(w), W(S, F, 1), W(h, F, 1), W(k, F, .5), W(k, F, .5), W(h, F, 1), W(g, F, 1), W(k, F, .5), W(g, F, 1), W(w, F, 1));
							} else I ? (L ? (W(v, P, 1), W(_, P, 0), W(E, F, 0), W(v, P, 1), W(E, F, 0), W(T, F, 1)) : (W(v, P, 1), W(_, P, 0), W(E, F, 1), W(_, P, 0), W(T, F, 0), W(E, F, 1)), L ? C.copy(E) : w.copy(E)) : L ? (W(x, F, 0), W(E, F, 0), W(k, F, .5), W(k, F, .5), W(E, F, 0), W(C, F, 0)) : (W(S, F, 1), W(E, F, 1), W(k, F, .5), W(k, F, .5), W(E, F, 1), W(w, F, 1)), R = !0;
					}
				} else K();
			} else K();
			!O && n === D - 1 && Y(e[0], y, b, L, !0, P), P = F, A = k, _.copy(C), v.copy(w);
		}
		if (!O) Y(k, x, S, L, !1, F);
		else if (I && i) {
			let e = E, t = T;
			z !== L && (e = T, t = E), L ? (R || z) && (t.toArray(i, 0), t.toArray(i, 9), R && e.toArray(i, 3)) : (R || !z) && (t.toArray(i, 3), t.toArray(i, 9), R && e.toArray(i, 0));
		}
		if (i) {
			let e = [
				new a(),
				new a(),
				new a()
			], t = l * 3;
			for (let n = t; n < V; n += 9) e[0].set(i[n], i[n + 1]), e[1].set(i[n + 3], i[n + 4]), e[2].set(i[n + 6], i[n + 7]), c.area(e) < 0 && (i[n + 3] = e[0].x, i[n + 4] = e[0].y);
		}
		return B;
		function U(e, t, n) {
			return n.subVectors(t, e), n.set(-n.y, n.x).normalize();
		}
		function W(e, t, n) {
			i && (i[V] = e.x, i[V + 1] = e.y, i[V + 2] = 0, o && (o[V] = 0, o[V + 1] = 0, o[V + 2] = 1), V += 3, s && (s[H] = t, s[H + 1] = n, H += 2)), B += 3;
		}
		function G(e, t, r, i, a) {
			u.copy(t).sub(e).normalize(), d.copy(r).sub(e).normalize();
			let o = Math.PI, s = u.dot(d);
			Math.abs(s) < 1 && (o = Math.abs(Math.acos(s))), o /= n, f.copy(t);
			for (let t = 0, r = n - 1; t < r; t++) p.copy(f).rotateAround(e, o), W(f, i, a), W(p, i, a), W(e, i, .5), f.copy(p);
			W(f, i, a), W(r, i, a), W(e, i, .5);
		}
		function K() {
			W(v, P, 1), W(_, P, 0), W(x, F, 0), W(v, P, 1), W(x, F, 0), W(S, F, 1);
		}
		function q(e, t, n) {
			t ? e ? (W(v, P, 1), W(_, P, 0), W(x, F, 0), W(v, P, 1), W(x, F, 0), W(T, F, 1), W(x, n, 0), W(C, n, 0), W(T, n, .5)) : (W(v, P, 1), W(_, P, 0), W(S, F, 1), W(_, P, 0), W(T, F, 0), W(S, F, 1), W(S, n, 1), W(T, n, 0), W(w, n, 1)) : e ? (W(x, n, 0), W(C, n, 0), W(k, n, .5)) : (W(S, n, 1), W(w, n, 0), W(k, n, .5));
		}
		function J(e, t) {
			t && (e ? (W(v, P, 1), W(_, P, 0), W(x, F, 0), W(v, P, 1), W(x, F, 0), W(T, F, 1), W(x, P, 0), W(k, F, .5), W(T, F, 1), W(k, F, .5), W(C, P, 0), W(T, F, 1)) : (W(v, P, 1), W(_, P, 0), W(S, F, 1), W(_, P, 0), W(T, F, 0), W(S, F, 1), W(S, P, 1), W(T, F, 0), W(k, F, .5), W(k, F, .5), W(T, F, 0), W(w, P, 1)));
		}
		function Y(e, n, r, a, o, c) {
			switch (t.strokeLineCap) {
				case "round":
					o ? G(e, r, n, c, .5) : G(e, n, r, c, .5);
					break;
				case "square": if (o) u.subVectors(n, e), d.set(u.y, -u.x), f.addVectors(u, d).add(e), p.subVectors(d, u).add(e), a ? (f.toArray(i, 3), p.toArray(i, 0), p.toArray(i, 9)) : (f.toArray(i, 3), s[7] === 1 ? p.toArray(i, 9) : f.toArray(i, 9), p.toArray(i, 0));
				else {
					u.subVectors(r, e), d.set(u.y, -u.x), f.addVectors(u, d).add(e), p.subVectors(d, u).add(e);
					let t = i.length;
					a ? (f.toArray(i, t - 3), p.toArray(i, t - 6), p.toArray(i, t - 12)) : (p.toArray(i, t - 6), f.toArray(i, t - 3), p.toArray(i, t - 12));
				}
			}
		}
		function X(e) {
			let t = !1;
			for (let n = 1, i = e.length - 1; n < i; n++) if (e[n].distanceTo(e[n + 1]) < r) {
				t = !0;
				break;
			}
			if (!t) return e;
			let n = [];
			n.push(e[0]);
			for (let t = 1, i = e.length - 1; t < i; t++) e[t].distanceTo(e[t + 1]) >= r && n.push(e[t]);
			return n.push(e[e.length - 1]), n;
		}
	}
}, R = /^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;
function z(e, n, r = 256) {
	if (!e || !Array.isArray(e.stops) || e.stops.length === 0) return null;
	let i = n.userData.transform, a = e.gradientUnits === "objectBoundingBox", o = null;
	if (a && (o = B(n, i), o === null)) return null;
	function c(t, n, r) {
		r.set(t, n, 1), e.gradientTransform && r.applyMatrix3(e.gradientTransform), a && r.set(o.minX + r.x * o.width, o.minY + r.y * o.height, 1), i && r.applyMatrix3(i);
	}
	let u = document.createElement("canvas"), d;
	if (e.type === "linearGradient") {
		u.width = r, u.height = 1;
		let t = u.getContext("2d"), n = t.createLinearGradient(0, 0, r, 0);
		V(n, e.stops), t.fillStyle = n, t.fillRect(0, 0, r, 1);
		let i = new l(), a = new l();
		c(e.x1, e.y1, i), c(e.x2, e.y2, a);
		let o = a.x - i.x, s = a.y - i.y, f = o * o + s * s || 1e-20, p = o / f, m = s / f, h = -(p * i.x + m * i.y);
		d = new j().set(p, m, h, 0, 0, .5, 0, 0, 1);
	} else {
		let t = e.cx, n = e.cy, s = e.fx, c = e.fy, f = e.r;
		if (e.gradientTransform) {
			let r = new l();
			r.set(t, n, 1).applyMatrix3(e.gradientTransform), t = r.x, n = r.y, r.set(s, c, 1).applyMatrix3(e.gradientTransform), s = r.x, c = r.y;
		}
		if (a && (t = o.minX + t * o.width, n = o.minY + n * o.height, s = o.minX + s * o.width, c = o.minY + c * o.height, f *= Math.sqrt((o.width * o.width + o.height * o.height) / 2)), f <= 0) return null;
		u.width = r, u.height = r;
		let p = u.getContext("2d"), m = t - f, h = n - f, g = 2 * f, _ = r / g;
		p.setTransform(_, 0, 0, _, -m * _, -h * _);
		let v = p.createRadialGradient(s, c, 0, t, n, f);
		V(v, e.stops), p.fillStyle = v, p.fillRect(m, h, g, g);
		let y = i ? i.clone().invert() : new j();
		d = new j().set(1 / g, 0, -m / g, 0, 1 / g, -h / g, 0, 0, 1).multiply(y);
	}
	let f = new O(u);
	f.colorSpace = I, f.flipY = !1, f.matrixAutoUpdate = !1, f.matrix = d;
	let p = e.spreadMethod === "reflect" ? t : e.spreadMethod === "repeat" ? s : m;
	return f.wrapS = p, f.wrapT = p, f;
}
function B(e, t) {
	let n = t ? t.clone().invert() : null, r = new a(), i = new y();
	for (let t of e.subPaths) for (let e of t.getPoints()) r.copy(e), n && r.applyMatrix3(n), i.expandByPoint(r);
	return i.isEmpty() ? null : {
		minX: i.min.x,
		minY: i.min.y,
		width: i.max.x - i.min.x,
		height: i.max.y - i.min.y
	};
}
function V(e, t) {
	let n = new S();
	for (let r of t) {
		let t = r.color;
		if (r.opacity < 1) {
			n.setStyle(r.color, I);
			let e = /rgb\(([^)]+)\)/.exec(n.getStyle(I));
			e && (t = `rgba(${e[1]},${r.opacity})`);
		}
		e.addColorStop(Math.max(0, Math.min(1, r.offset)), t);
	}
}
// ../../../../Oyun/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js
var H = new l();
function U(e, t, n, r, i, a) {
	let o = 2 * Math.PI * i / 4, s = Math.max(a - 2 * i, 0), c = Math.PI / 4;
	H.copy(t), H[r] = 0, H.normalize();
	let l = .5 * o / (o + s), u = 1 - H.angleTo(e) / c;
	return Math.sign(H[n]) === 1 ? u * l : s / (o + s) + l + l * (1 - u);
}
var W = class e extends f {
	constructor(e = 1, t = 1, n = 1, r = 2, i = .1) {
		let a = r * 2 + 1;
		if (i = Math.min(e / 2, t / 2, n / 2, i), super(1, 1, 1, a, a, a), this.type = "RoundedBoxGeometry", this.parameters = {
			width: e,
			height: t,
			depth: n,
			segments: r,
			radius: i
		}, a === 1) return;
		let o = this.toNonIndexed();
		this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
		let s = new l(), c = new l(), u = new l(e, t, n).divideScalar(2).subScalar(i), d = this.attributes.position.array, f = this.attributes.normal.array, p = this.attributes.uv.array, m = d.length / 6, h = new l(), g = .5 / a;
		for (let r = 0, a = 0; r < d.length; r += 3, a += 2) switch (s.fromArray(d, r), c.copy(s), c.x -= Math.sign(c.x) * g, c.y -= Math.sign(c.y) * g, c.z -= Math.sign(c.z) * g, c.normalize(), d[r + 0] = u.x * Math.sign(s.x) + c.x * i, d[r + 1] = u.y * Math.sign(s.y) + c.y * i, d[r + 2] = u.z * Math.sign(s.z) + c.z * i, f[r + 0] = c.x, f[r + 1] = c.y, f[r + 2] = c.z, Math.floor(r / m)) {
			case 0:
				h.set(1, 0, 0), p[a + 0] = U(h, c, "z", "y", i, n), p[a + 1] = 1 - U(h, c, "y", "z", i, t);
				break;
			case 1:
				h.set(-1, 0, 0), p[a + 0] = 1 - U(h, c, "z", "y", i, n), p[a + 1] = 1 - U(h, c, "y", "z", i, t);
				break;
			case 2:
				h.set(0, 1, 0), p[a + 0] = 1 - U(h, c, "x", "z", i, e), p[a + 1] = U(h, c, "z", "x", i, n);
				break;
			case 3:
				h.set(0, -1, 0), p[a + 0] = 1 - U(h, c, "x", "z", i, e), p[a + 1] = 1 - U(h, c, "z", "x", i, n);
				break;
			case 4:
				h.set(0, 0, 1), p[a + 0] = 1 - U(h, c, "x", "y", i, e), p[a + 1] = 1 - U(h, c, "y", "x", i, t);
				break;
			case 5: h.set(0, 0, -1), p[a + 0] = U(h, c, "x", "y", i, e), p[a + 1] = 1 - U(h, c, "y", "x", i, t);
		}
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.depth, t.segments, t.radius);
	}
};
// hero.js
function G(t) {
	let o = window.gsap, s = t.dataset.base || "", c = (e, n = t) => n.querySelector(e), l = (e, n = t) => [...n.querySelectorAll(e)], f = matchMedia("(prefers-reduced-motion: reduce)").matches, m = c("canvas"), _;
	try {
		_ = new D({
			canvas: m,
			antialias: !0,
			alpha: !0,
			powerPreference: "high-performance"
		});
	} catch {
		t.classList.add("nogl");
		return;
	}
	_.setClearColor(0, 0), _.toneMapping = 7, _.toneMappingExposure = 1, _.outputColorSpace = x;
	let y = new e();
	y.environment = new w(_).fromScene(new k(), .04).texture, y.environmentIntensity = .75;
	let S = new d(24, 1, 2.5, 14);
	S.position.set(0, 0, 6.2);
	let C = new h("#ffffff", 2.4);
	C.position.set(-3, 4, 4), y.add(C);
	let T = new h("#9aa0ff", 3.2);
	T.position.set(4, 1.5, -3.5), y.add(T);
	let E = new i(), j = _.capabilities.getMaxAnisotropy(), M = (e) => new Promise((t) => E.load(s + e, (e) => {
		e.colorSpace = x, e.anisotropy = Math.min(8, j), t(e);
	}, void 0, () => t(null))), I = new v();
	y.add(I);
	let R = document.createElement("canvas");
	R.width = R.height = 128;
	{
		let e = R.getContext("2d"), t = e.createRadialGradient(64, 64, 0, 64, 64, 64);
		t.addColorStop(0, "rgba(0,0,0,.55)"), t.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = t, e.fillRect(0, 0, 128, 128);
	}
	let z = new P(new r(2.2, .5), new p({
		map: new O(R),
		transparent: !0,
		depthWrite: !1
	}));
	z.rotation.x = -Math.PI / 2, z.position.y = -1.05, I.add(z);
	function B() {
		let e = new v(), t = [], n = new N({
			color: "#2B22E6",
			roughness: .4,
			metalness: 0,
			clearcoat: .35,
			clearcoatRoughness: .2,
			envMapIntensity: .3
		}), r = .034;
		new L().parse("<svg xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M26.143,2.143 C26.829,1.457 27.620,0.928 28.516,0.557 C29.412,0.186 30.346,0.000 31.316,0.000 L42.988,0.000 L28.126,14.861 C27.498,15.490 27.013,16.215 26.673,17.037 C26.332,17.858 26.162,18.714 26.162,19.603 L26.162,19.609 L18.569,12.015 C18.416,11.863 18.299,11.687 18.217,11.488 C18.134,11.289 18.093,11.082 18.093,10.866 C18.093,10.651 18.134,10.444 18.217,10.244 C18.299,10.045 18.416,9.870 18.569,9.717 L26.143,2.143 Z\"/><path d=\"M0.000,26.874 L8.883,17.991 C9.455,17.419 10.114,16.979 10.860,16.669 C11.607,16.360 12.385,16.205 13.193,16.205 L15.840,16.205 C16.594,16.205 17.320,16.350 18.017,16.638 C18.714,16.927 19.330,17.338 19.863,17.872 L42.632,40.641 L29.627,40.641 C28.872,40.641 28.147,40.496 27.450,40.208 C26.752,39.919 26.137,39.508 25.604,38.974 L15.229,28.600 C14.677,28.047 14.039,27.621 13.317,27.322 C12.595,27.023 11.844,26.874 11.062,26.874 L0.000,26.874 Z\"/></svg>").paths.forEach((i) => i.toShapes(!0).forEach((i) => {
			let a = new g(i, {
				depth: 6,
				bevelEnabled: !0,
				bevelThickness: 1,
				bevelSize: .7,
				bevelOffset: -.7,
				bevelSegments: 8,
				curveSegments: 32
			});
			a.translate(-21.5, -20.3, -3), a.scale(r, -.034, r);
			let o = new P(a, n);
			e.add(o), t.push(o);
		}));
		let i = [0, 0], a = .8;
		return {
			g: e,
			glow: "rgba(60,50,236,.55)",
			rim: "#9aa0ff",
			ready: Promise.resolve(),
			enter(n) {
				t[0].position.set(a, a, i[0] + .5), t[1].position.set(-.8, -.8, i[1] - .5), t.forEach((e) => e.rotation.set(0, 0, -.25)), n.fromTo(e.scale, {
					x: .001,
					y: .001,
					z: .001
				}, {
					x: 1,
					y: 1,
					z: 1,
					duration: .9,
					ease: "expo.out"
				}, 0).to(t[0].position, {
					x: 0,
					y: 0,
					z: i[0],
					duration: 1.5,
					ease: "expo.inOut"
				}, .05).to(t[1].position, {
					x: 0,
					y: 0,
					z: i[1],
					duration: 1.5,
					ease: "expo.inOut"
				}, .05).to(t.map((e) => e.rotation), {
					z: 0,
					duration: 1.5,
					ease: "expo.inOut"
				}, .05);
			},
			leave(n) {
				n.to(t[0].position, {
					x: a,
					y: a,
					duration: .7,
					ease: "power3.in"
				}, 0).to(t[1].position, {
					x: -.8,
					y: -.8,
					duration: .7,
					ease: "power3.in"
				}, 0).to(e.scale, {
					x: .001,
					y: .001,
					z: .001,
					duration: .6,
					ease: "power3.in"
				}, .15);
			},
			idle: .9,
			spinMode: "sway"
		};
	}
	function V() {
		let e = new v(), t = [], n = .39, i = n * 1273 / 900, a = .29581666666666667, o = new r(n, i, 20, 28), s = o.attributes.position;
		for (let e = 0; e < s.count; e++) {
			let t = s.getX(e) / n, r = s.getY(e) / i;
			s.setZ(e, .012 * Math.sin((t + .5) * Math.PI) + .05 * Math.max(0, -r - .25) ** 2 * (1 + Math.abs(t) * 2));
		}
		o.computeVertexNormals();
		let c = new u({
			color: "#E9E5DC",
			roughness: .85,
			side: 1
		}), l = new N({
			color: "#151518",
			metalness: .3,
			roughness: .35,
			clearcoat: .8
		}), d = new u({
			color: "#c9c9cf",
			metalness: 1,
			roughness: .25
		}), p = new W(.07, .05, .022, 3, .008), m = new A(.0035, .0035, .07, 8), h = new P(new A(.004, .004, 2.0050000000000003, 8), d);
		h.rotation.z = Math.PI / 2, h.position.y = .34081666666666666, e.add(h);
		let g = Promise.all([
			1,
			2,
			3,
			4
		].map((e) => M(`img/career-week/poster-${e}.jpg`))).then((r) => r.forEach((r, i) => {
			let s = new v();
			s.position.set((i - 3 / 2) * .465, a, 0);
			let f = new v();
			f.position.y = -.29581666666666667, f.add(new P(o, new u({
				map: r,
				roughness: .55,
				side: 0
			}))), f.add(new P(o, c)), [-1, 1].forEach((e) => {
				let t = new v();
				t.position.set(e * n * .3, .3008166666666667, .012), t.add(new P(p, l));
				let r = new P(m, d);
				r.position.set(0, .04, .004), r.rotation.x = -.4, t.add(r), f.add(t);
			}), s.add(f), e.add(s), t.push(s);
		})), _ = 0;
		return {
			g: e,
			glow: "rgba(230,180,40,.32)",
			rim: "#ffd27a",
			ready: g,
			enter(n) {
				n.fromTo(e.scale, {
					x: .001,
					y: .001,
					z: .001
				}, {
					x: 1,
					y: 1,
					z: 1,
					duration: .5,
					ease: "expo.out"
				}, 0).fromTo(h.scale, { y: .001 }, {
					y: 1,
					duration: 1,
					ease: "expo.inOut"
				}, 0), t.forEach((e, t) => {
					n.fromTo(e.position, { y: 1.8958166666666667 }, {
						y: a,
						duration: .75,
						ease: "power3.out"
					}, .35 + t * .14).fromTo(e.rotation, {
						x: .35,
						z: t % 2 ? .12 : -.12
					}, {
						x: 0,
						z: 0,
						duration: 1.6,
						ease: "elastic.out(1,.35)"
					}, .55 + t * .14);
				});
			},
			leave(n) {
				t.forEach((e, t) => n.to(e.position, {
					y: -1.7041833333333334,
					duration: .55,
					ease: "power3.in"
				}, t * .05)), n.to(e.scale, {
					x: .001,
					y: .001,
					z: .001,
					duration: .4,
					ease: "power3.in"
				}, .35);
			},
			tick(e) {
				_ += e, f || t.forEach((e, t) => {
					e.children[0].rotation.x = Math.sin(_ * 1.3 + t * 1.7) * .025, e.children[0].rotation.z = Math.sin(_ * .9 + t) * .012;
				});
			},
			idle: .5,
			spinMode: "sway",
			baseYaw: -.42,
			ms: 1.3
		};
	}
	function H() {
		let e = new v(), t = .7, n = 1.44, i = .022, a = (e, t) => {
			e.material.polygonOffset = !0, e.material.polygonOffsetFactor = -t, e.material.polygonOffsetUnits = -4 * t, e.renderOrder = t;
		}, o = new N({
			color: "#8f8b84",
			metalness: 1,
			roughness: .3,
			clearcoat: .3
		}), c = new N({
			color: "#3a3936",
			metalness: 0,
			roughness: .55,
			clearcoat: .9,
			clearcoatRoughness: .4
		});
		new N({
			color: "#030303",
			roughness: .1,
			clearcoat: 1
		});
		let l = new P(new W(t, n, .066, 12, .11), o);
		e.add(l);
		let d = new P(new W(.688, 1.428, .004, 8, .104), c);
		d.position.z = -.066 / 2 - .001, a(d, 1), e.add(d);
		let f = (e, t, n) => {
			let r = document.createElement("canvas");
			r.width = 512, r.height = Math.round(512 * t / e);
			let i = r.getContext("2d");
			return i.fillStyle = "#000", i.fillRect(0, 0, r.width, r.height), i.fillStyle = "#fff", i.beginPath(), i.roundRect(2, 2, r.width - 4, r.height - 4, n * 512 / e), i.fill(), new O(r);
		}, m = new P(new r(.694, 1.434), new N({
			color: "#020202",
			roughness: .05,
			clearcoat: 1,
			alphaMap: f(.694, 1.434, .106),
			transparent: !0
		}));
		m.position.z = .0335, a(m, 1), e.add(m);
		let h = t - 2 * i, g = n - 2 * i, _ = document.createElement("video");
		Object.assign(_, {
			src: s + "video/prev-gta.mp4",
			muted: !0,
			loop: !0,
			playsInline: !0,
			crossOrigin: "anonymous",
			preload: "auto"
		}), _.setAttribute("muted", ""), _.setAttribute("playsinline", "");
		let y = new F(_);
		y.colorSpace = x;
		let b = 9 / 16, S = h / g;
		y.repeat.set(S / b, 1), y.offset.set((1 - S / b) / 2, 0);
		let C = new P(new r(h, g), new p({
			map: y,
			alphaMap: f(h, g, .088),
			transparent: !0,
			toneMapped: !1
		}));
		C.position.z = .034, a(C, 2), e.add(C);
		let w = document.createElement("canvas");
		w.width = 64, w.height = 256;
		{
			let e = w.getContext("2d"), t = e.createLinearGradient(0, 0, 64, 256);
			t.addColorStop(.25, "rgba(255,255,255,0)"), t.addColorStop(.4, "rgba(255,255,255,.10)"), t.addColorStop(.48, "rgba(255,255,255,0)"), e.fillStyle = t, e.fillRect(0, 0, 64, 256);
		}
		let T = new O(w), E = new P(new r(h, g), new p({
			map: T,
			alphaMap: f(h, g, .088),
			transparent: !0,
			depthWrite: !1,
			toneMapped: !1
		}));
		E.position.z = .0345, a(E, 3), e.add(E);
		let D = new P(new r(.2, .056), new p({
			color: "#000",
			alphaMap: f(.2, .056, .028),
			transparent: !0
		}));
		D.position.set(0, g / 2 - .05, .035), a(D, 4), e.add(D);
		let k = new P(new W(.3, .31, .018, 6, .07), new N({
			color: "#45433f",
			roughness: .2,
			clearcoat: 1
		}));
		k.position.set(-.7 / 2 + .19, n / 2 - .19, -.066 / 2 - .009), e.add(k);
		let j = new u({
			color: "#9b978f",
			metalness: 1,
			roughness: .25
		}), M = new N({
			color: "#06070b",
			roughness: .02,
			clearcoat: 1,
			iridescence: .6,
			iridescenceIOR: 1.6
		});
		[
			[-.065, .07],
			[-.065, -.07],
			[.075, 0]
		].forEach(([t, n]) => {
			let r = new v();
			r.position.set(k.position.x + t, k.position.y + n, -.066 / 2 - .02);
			let i = new P(new A(.056, .056, .02, 40), j);
			i.rotation.x = Math.PI / 2, r.add(i);
			let a = new P(new A(.044, .044, .022, 40), M);
			a.rotation.x = Math.PI / 2, r.add(a), e.add(r);
		});
		let I = new P(new A(.016, .016, .02, 24), new u({
			color: "#f4ead2",
			emissive: "#3a3320",
			roughness: .4
		}));
		return I.rotation.x = Math.PI / 2, I.position.set(k.position.x + .075, k.position.y + .105, -.066 / 2 - .02), e.add(I), [
			[
				-1,
				.36,
				.06
			],
			[
				-1,
				.22,
				.13
			],
			[
				-1,
				.06,
				.13
			],
			[
				1,
				.2,
				.2
			]
		].forEach(([t, n, r]) => {
			let i = new P(new W(.012, r, .026, 3, .005), o);
			i.position.set(t * .354, n, 0), e.add(i);
		}), {
			g: e,
			glow: "rgba(226,66,122,.34)",
			rim: "#ff9ac0",
			ready: Promise.resolve(),
			video: _,
			hit: [
				C,
				m,
				l
			],
			enter(t) {
				_.currentTime = 0, _.play().catch(() => {}), e.rotation.set(.35, -Math.PI * 2 + .6, -.15), e.position.y = -.9, t.fromTo(e.scale, {
					x: .001,
					y: .001,
					z: .001
				}, {
					x: 1,
					y: 1,
					z: 1,
					duration: .9,
					ease: "expo.out"
				}, 0).to(e.position, {
					y: 0,
					duration: 1.6,
					ease: "expo.out"
				}, 0).to(e.rotation, {
					x: 0,
					y: 0,
					z: 0,
					duration: 2,
					ease: "expo.inOut"
				}, 0);
			},
			leave(t) {
				t.to(e.position, {
					y: -.6,
					duration: .6,
					ease: "power3.in"
				}, 0).to(e.scale, {
					x: .001,
					y: .001,
					z: .001,
					duration: .55,
					ease: "power3.in"
				}, .1).add(() => {
					_.pause(), _.muted = !0;
				});
			},
			tick() {
				T.offset.y = -e.parent.rotation.y * .35;
			},
			tap() {
				return _.muted = !_.muted, _.muted || _.play().catch(() => {}), !_.muted;
			},
			idle: .7,
			spinMode: "sway",
			baseYaw: -.32,
			mss: .98
		};
	}
	function U() {
		let e = new v(), t = Math.PI / 4, n = 1.75, i = new b({
			transparent: !0,
			depthWrite: !1,
			uniforms: {
				A: { value: null },
				B: { value: null },
				p: { value: 1 }
			},
			vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
			fragmentShader: "uniform sampler2D A,B;uniform float p;varying vec2 vUv;\n        void main(){vec4 a=texture2D(A,vUv),b=texture2D(B,vUv);float e=p*1.2-.1;float k=smoothstep(e-.015,e+.015,1.-vUv.y);\n        vec4 c=mix(b,a,k);float line=(1.-smoothstep(0.,.006,abs(1.-vUv.y-e)))*step(.001,p)*step(p,.999);\n        c.rgb+=vec3(1.,.95,.85)*line*max(a.a,b.a)*1.5;gl_FragColor=c;\n        #include <tonemapping_fragment>\n        #include <colorspace_fragment>\n        }"
		}), a = new P(new r(n, n), i);
		a.position.y = .08, e.add(a);
		let o = Array(25).fill(null), s = -1, c = (e) => `img/home/turn/f${String(e).padStart(2, "0")}.webp`;
		return {
			g: e,
			glow: "rgba(110,120,255,.30)",
			rim: "#ffc890",
			ready: Promise.all([M("img/home/turn/clay.webp"), M(c(12))]).then(([e, t]) => {
				i.uniforms.A.value = e, o[12] = t, i.uniforms.B.value = t, s = 12;
				for (let e = 0; e < 25; e++) o[e] || M(c(e)).then((t) => {
					o[e] = t;
				});
			}),
			flat: !0,
			enter(t) {
				i.uniforms.p.value = 0, t.fromTo(e.scale, {
					x: .001,
					y: .001,
					z: .001
				}, {
					x: 1,
					y: 1,
					z: 1,
					duration: .9,
					ease: "expo.out"
				}, 0).fromTo(e.position, { y: -.25 }, {
					y: 0,
					duration: 1.2,
					ease: "expo.out"
				}, 0).to(i.uniforms.p, {
					value: 1,
					duration: 1.8,
					ease: "power2.inOut"
				}, .7);
			},
			leave(t) {
				t.to(e.scale, {
					x: .001,
					y: .001,
					z: .001,
					duration: .5,
					ease: "power3.in"
				}, 0);
			},
			yaw(e) {
				let n = Math.round((-e / t + 1) / 2 * 24);
				n = Math.max(0, Math.min(24, n)), n !== s && o[n] && (i.uniforms.B.value = o[n], s = n);
			},
			clamp: t,
			idle: .8,
			spinMode: "sway",
			ms: 1.3
		};
	}
	let G = [
		B(),
		V(),
		H(),
		U()
	];
	G.forEach((e) => {
		e.spin = new v(), e.spin.add(e.g), e.spin.visible = !1, I.add(e.spin);
	});
	let K = 0, q = 0, J = !1;
	c(".glow");
	let Y = () => {
		let e = m.getBoundingClientRect();
		K = e.width, q = e.height, J = innerWidth < 860, _.setPixelRatio(Math.min(devicePixelRatio, J ? 1.5 : 2)), _.setSize(K, q, !1), S.aspect = K / q, S.fov = 24, S.updateProjectionMatrix();
	};
	new ResizeObserver(Y).observe(m), Y();
	let X = {
		yaw: 0,
		vel: 0,
		drag: !1,
		lx: 0,
		px: 0,
		py: 0,
		tx: 0,
		ty: 0,
		used: !1
	};
	m.addEventListener("pointerdown", (e) => {
		X.drag = !0, X.lx = e.clientX, X.vel = 0, X.moved = 0, X.dx0 = e.clientX, X.dy0 = e.clientY, m.setPointerCapture(e.pointerId), t.classList.add("grab");
	}), m.addEventListener("pointermove", (e) => {
		if (!X.drag) return;
		let n = e.clientX - X.lx;
		X.lx = e.clientX, X.yaw += n * .008, X.vel = n * .008, !X.used && Math.abs(n) > 2 && (X.used = !0, t.classList.add("used"));
	});
	let ee = new n(), te = new a(), ne = (e) => {
		let n = X.drag;
		X.drag = !1, t.classList.remove("grab");
		let r = G[Q];
		if (n && e && e.type === "pointerup" && r && r.tap && Math.hypot(e.clientX - X.dx0, e.clientY - X.dy0) < 6) {
			let n = m.getBoundingClientRect();
			te.set((e.clientX - n.left) / n.width * 2 - 1, -(e.clientY - n.top) / n.height * 2 + 1), ee.setFromCamera(te, S), ee.intersectObjects(r.hit, !1).length && t.classList.toggle("sound", r.tap());
		}
	};
	m.addEventListener("pointerup", ne), m.addEventListener("pointercancel", ne), addEventListener("pointermove", (e) => {
		e.pointerType === "mouse" && (X.tx = e.clientX / innerWidth - .5, X.ty = e.clientY / innerHeight - .5);
	}, { passive: !0 });
	let re = l(".disc button"), Z = c(".cap"), ie = JSON.parse(t.dataset.items), Q = -1, ae = null, $ = null, oe = (e) => {
		re.forEach((t, n) => {
			t.classList.toggle("on", n === e), t.setAttribute("aria-pressed", n === e), t.style.setProperty("--p", 0);
		}), c(".ttl", Z).textContent = ie[e].t, c(".sub", Z).textContent = ie[e].s, c(".go", Z).href = ie[e].href, t.style.setProperty("--glow", G[e].glow), t.classList.remove("sound"), G.forEach((e) => {
			e.video && (e.video.muted = !0);
		}), T.color.set(G[e].rim);
	}, se = async (e) => {
		if (e === Q) return;
		let t = Q >= 0 ? G[Q] : null, n = G[e];
		if (Q = e, oe(e), o.fromTo(Z, {
			opacity: 0,
			y: 10
		}, {
			opacity: 1,
			y: 0,
			duration: .6,
			ease: "power3.out",
			delay: t ? .35 : 0
		}), ae && ae.progress(1), await n.ready, Q !== e) return;
		let r = o.timeline();
		ae = r, t && (t.leave(r), r.add(() => {
			t.spin.visible = !1;
		}));
		let i = t ? r.duration() - .2 : 0;
		r.add(() => {
			n.spin.visible = !0, X.yaw %= Math.PI * 2;
			let e = o.timeline();
			n.enter(e), f && e.progress(1);
		}, Math.max(0, i)), f && r.progress(1), ce();
	}, ce = () => {
		if ($ && $.kill(), f) return;
		let e = re[Q], t = { p: 0 };
		$ = o.to(t, {
			p: 1,
			duration: 6.5,
			ease: "none",
			onUpdate: () => e.style.setProperty("--p", t.p),
			onComplete: () => se((Q + 1) % G.length)
		});
	};
	re.forEach((e, t) => e.addEventListener("click", () => se(t))), t.addEventListener("pointerenter", () => $ && $.pause()), t.addEventListener("pointerleave", () => $ && $.resume()), t.addEventListener("focusin", () => $ && $.pause());
	let le = !0, ue = 0, de = performance.now(), fe = 0, pe = !1;
	new IntersectionObserver((e) => {
		le = e[0].isIntersecting, le && he();
	}).observe(t), document.addEventListener("visibilitychange", () => {
		document.hidden || he();
	});
	function me(e) {
		let n = Math.min(.05, (e - de) / 1e3);
		de = e, fe += n;
		let r = G[Q];
		if (r) {
			if (!X.drag) {
				X.yaw += X.vel, X.vel *= .94;
				let e = (r.baseYaw || 0) + (f ? 0 : (r.spinMode === "full" ? Math.sin(fe * .35) * .6 : Math.sin(fe * .45) * .38) * r.idle), t = e + Math.round((X.yaw - e) / (Math.PI * 2)) * Math.PI * 2;
				Math.abs(X.vel) < .002 && (X.yaw += (t - X.yaw) * .035);
			}
			r.clamp && (X.yaw = Math.max(-r.clamp, Math.min(r.clamp, X.yaw))), r.flat ? (r.spin.rotation.y = 0, r.yaw(X.yaw)) : r.spin.rotation.y = X.yaw, r.tick && r.tick(n);
		}
		X.px += (X.tx - X.px) * .05, X.py += (X.ty - X.py) * .05, I.rotation.x = X.py * .18, I.rotation.z = -X.px * .04;
		let i = f ? 0 : Math.sin(fe * 1.1) * .05;
		I.position.set(J ? 0 : .95 + X.px * .1, (J ? -.1 : .05) + i, 0), I.scale.setScalar(J ? r && r.mss || .84 * (r && r.ms || 1) : 1), z.material.opacity = .9 - i * 3, z.scale.setScalar(1 - i * .8), _.render(y, S), pe || (pe = !0, t.classList.add("live"));
	}
	function he() {
		if (ue) return;
		let e = (t) => {
			ue = 0, le && !document.hidden && (me(t), ue = requestAnimationFrame(e));
		};
		de = performance.now(), ue = requestAnimationFrame(e);
	}
	se(0), he();
}
export { G as hero };

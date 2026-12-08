import { A as e, C as t, D as n, E as r, F as i, H as a, I as o, L as s, M as c, N as l, O as u, P as d, R as f, S as p, U as m, V as h, _ as g, a as _, b as v, c as y, d as b, f as x, g as S, i as C, j as w, l as T, m as E, n as D, o as O, p as k, r as A, s as j, t as M, u as N, v as P, w as F, y as I, z as L } from "./three-BChMJh31.js";
import { t as R } from "./three-D2JKTmu_.js";
// ../../../../Oyun/node_modules/three/examples/jsm/loaders/SVGLoader.js
var z = c, ee = class e extends S {
	constructor(e) {
		super(e), this.defaultDPI = 90, this.defaultUnit = "px";
	}
	load(e, t, n, r) {
		let i = this, a = new x(i.manager);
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
			let r = w(e), a = !1, s = null;
			switch (e.nodeName) {
				case "svg":
					t = v(e, t);
					break;
				case "style":
					o(e);
					break;
				case "g":
					t = v(e, t);
					break;
				case "path":
					t = v(e, t), e.hasAttribute("d") && (s = i(e));
					break;
				case "rect":
					t = v(e, t), s = u(e);
					break;
				case "polygon":
					t = v(e, t), s = d(e);
					break;
				case "polyline":
					t = v(e, t), s = f(e);
					break;
				case "circle":
					t = v(e, t), s = p(e);
					break;
				case "ellipse":
					t = v(e, t), s = m(e);
					break;
				case "line":
					t = v(e, t), s = g(e);
					break;
				case "defs":
					a = !0;
					break;
				case "use":
					t = v(e, t);
					let r = (e.getAttributeNS("http://www.w3.org/1999/xlink", "href") || "").substring(1), c = e.viewportElement.getElementById(r);
					c ? n(c, t) : console.warn("SVGLoader: 'use node' references non-existent node id: " + r);
			}
			if (s) {
				t.fill !== void 0 && t.fill !== "none" && !t.fill.startsWith("url") && s.color.setStyle(t.fill, z), D(s, G), F.push(s);
				let n = Object.assign({}, t);
				n.strokeWidth = t.strokeWidth * M(G), s.userData = {
					node: e,
					style: n,
					transform: G.clone(),
					gradients: L
				};
			}
			let c = e.childNodes;
			for (let e = 0; e < c.length; e++) {
				let r = c[e];
				a && r.nodeName !== "style" && r.nodeName !== "defs" || n(r, t);
			}
			r && (R.pop(), R.length > 0 ? G.copy(R[R.length - 1]) : G.identity());
		}
		function i(e) {
			let t = new s(), n = new h(), r = new h(), i = new h(), a = !0, o = !1, l = e.getAttribute("d");
			if (l === "" || l === "none") return null;
			let u = l.match(/[a-df-z][^a-df-z]*/gi);
			for (let e = 0, s = u.length; e < s; e++) {
				let s = u[e], l = s.charAt(0), d = s.slice(1).trim();
				a === !0 && (o = !0, a = !1);
				let f;
				switch (l) {
					case "M":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 2) n.x = f[e + 0], n.y = f[e + 1], r.x = n.x, r.y = n.y, e === 0 ? t.moveTo(n.x, n.y) : t.lineTo(n.x, n.y), e === 0 && i.copy(n);
						break;
					case "H":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e++) n.x = f[e], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && o === !0 && i.copy(n);
						break;
					case "V":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e++) n.y = f[e], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && o === !0 && i.copy(n);
						break;
					case "L":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 2) n.x = f[e + 0], n.y = f[e + 1], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && o === !0 && i.copy(n);
						break;
					case "C":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 6) t.bezierCurveTo(f[e + 0], f[e + 1], f[e + 2], f[e + 3], f[e + 4], f[e + 5]), r.x = f[e + 2], r.y = f[e + 3], n.x = f[e + 4], n.y = f[e + 5], e === 0 && o === !0 && i.copy(n);
						break;
					case "S":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 4) t.bezierCurveTo(y(n.x, r.x), y(n.y, r.y), f[e + 0], f[e + 1], f[e + 2], f[e + 3]), r.x = f[e + 0], r.y = f[e + 1], n.x = f[e + 2], n.y = f[e + 3], e === 0 && o === !0 && i.copy(n);
						break;
					case "Q":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 4) t.quadraticCurveTo(f[e + 0], f[e + 1], f[e + 2], f[e + 3]), r.x = f[e + 0], r.y = f[e + 1], n.x = f[e + 2], n.y = f[e + 3], e === 0 && o === !0 && i.copy(n);
						break;
					case "T":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 2) {
							let a = y(n.x, r.x), s = y(n.y, r.y);
							t.quadraticCurveTo(a, s, f[e + 0], f[e + 1]), r.x = a, r.y = s, n.x = f[e + 0], n.y = f[e + 1], e === 0 && o === !0 && i.copy(n);
						}
						break;
					case "A":
						f = b(d, [3, 4], 7);
						for (let e = 0, a = f.length; e < a; e += 7) {
							if (f[e + 5] == n.x && f[e + 6] == n.y) continue;
							let a = n.clone();
							n.x = f[e + 5], n.y = f[e + 6], r.x = n.x, r.y = n.y, c(t, f[e], f[e + 1], f[e + 2], f[e + 3], f[e + 4], a, n), e === 0 && o === !0 && i.copy(n);
						}
						break;
					case "m":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 2) n.x += f[e + 0], n.y += f[e + 1], r.x = n.x, r.y = n.y, e === 0 ? t.moveTo(n.x, n.y) : t.lineTo(n.x, n.y), e === 0 && i.copy(n);
						break;
					case "h":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e++) n.x += f[e], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && o === !0 && i.copy(n);
						break;
					case "v":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e++) n.y += f[e], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && o === !0 && i.copy(n);
						break;
					case "l":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 2) n.x += f[e + 0], n.y += f[e + 1], r.x = n.x, r.y = n.y, t.lineTo(n.x, n.y), e === 0 && o === !0 && i.copy(n);
						break;
					case "c":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 6) t.bezierCurveTo(n.x + f[e + 0], n.y + f[e + 1], n.x + f[e + 2], n.y + f[e + 3], n.x + f[e + 4], n.y + f[e + 5]), r.x = n.x + f[e + 2], r.y = n.y + f[e + 3], n.x += f[e + 4], n.y += f[e + 5], e === 0 && o === !0 && i.copy(n);
						break;
					case "s":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 4) t.bezierCurveTo(y(n.x, r.x), y(n.y, r.y), n.x + f[e + 0], n.y + f[e + 1], n.x + f[e + 2], n.y + f[e + 3]), r.x = n.x + f[e + 0], r.y = n.y + f[e + 1], n.x += f[e + 2], n.y += f[e + 3], e === 0 && o === !0 && i.copy(n);
						break;
					case "q":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 4) t.quadraticCurveTo(n.x + f[e + 0], n.y + f[e + 1], n.x + f[e + 2], n.y + f[e + 3]), r.x = n.x + f[e + 0], r.y = n.y + f[e + 1], n.x += f[e + 2], n.y += f[e + 3], e === 0 && o === !0 && i.copy(n);
						break;
					case "t":
						f = b(d);
						for (let e = 0, a = f.length; e < a; e += 2) {
							let a = y(n.x, r.x), s = y(n.y, r.y);
							t.quadraticCurveTo(a, s, n.x + f[e + 0], n.y + f[e + 1]), r.x = a, r.y = s, n.x += f[e + 0], n.y += f[e + 1], e === 0 && o === !0 && i.copy(n);
						}
						break;
					case "a":
						f = b(d, [3, 4], 7);
						for (let e = 0, a = f.length; e < a; e += 7) {
							if (f[e + 5] == 0 && f[e + 6] == 0) continue;
							let a = n.clone();
							n.x += f[e + 5], n.y += f[e + 6], r.x = n.x, r.y = n.y, c(t, f[e], f[e + 1], f[e + 2], f[e + 3], f[e + 4], a, n), e === 0 && o === !0 && i.copy(n);
						}
						break;
					case "Z":
					case "z":
						t.currentPath.autoClose = !0, t.currentPath.curves.length > 0 && (n.copy(i), t.currentPath.currentPoint.copy(n), a = !0);
						break;
					default: console.warn(s);
				}
				o = !1;
			}
			return t;
		}
		function o(e) {
			if (e.sheet && e.sheet.cssRules && e.sheet.cssRules.length) for (let t = 0; t < e.sheet.cssRules.length; t++) {
				let n = e.sheet.cssRules[t];
				if (n.type !== 1) continue;
				let r = n.selectorText.split(/,/gm).filter(Boolean).map((e) => e.trim());
				for (let e = 0; e < r.length; e++) {
					let t = Object.fromEntries(Object.entries(n.style).filter(([, e]) => e !== ""));
					I[r[e]] = Object.assign(I[r[e]] || {}, t);
				}
			}
		}
		function c(e, t, n, r, i, a, o, s) {
			if (t == 0 || n == 0) {
				e.lineTo(s.x, s.y);
				return;
			}
			r = r * Math.PI / 180, t = Math.abs(t), n = Math.abs(n);
			let c = (o.x - s.x) / 2, u = (o.y - s.y) / 2, d = Math.cos(r) * c + Math.sin(r) * u, f = -Math.sin(r) * c + Math.cos(r) * u, p = t * t, m = n * n, h = d * d, g = f * f, _ = h / p + g / m;
			if (_ > 1) {
				let e = Math.sqrt(_);
				t = e * t, n = e * n, p = t * t, m = n * n;
			}
			let v = p * g + m * h, y = (p * m - v) / v, b = Math.sqrt(Math.max(0, y));
			i === a && (b = -b);
			let x = b * t * f / n, S = -b * n * d / t, C = Math.cos(r) * x - Math.sin(r) * S + (o.x + s.x) / 2, w = Math.sin(r) * x + Math.cos(r) * S + (o.y + s.y) / 2, T = l(1, 0, (d - x) / t, (f - S) / n), E = l((d - x) / t, (f - S) / n, (-d - x) / t, (-f - S) / n) % (Math.PI * 2);
			e.currentPath.absellipse(C, w, t, n, T, T + E, a === 0, r);
		}
		function l(e, t, n, r) {
			let i = e * n + t * r, a = Math.sqrt(e * e + t * t) * Math.sqrt(n * n + r * r), o = Math.acos(Math.max(-1, Math.min(1, i / a)));
			return e * r - t * n < 0 && (o = -o), o;
		}
		function u(e) {
			let t = C(e.getAttribute("x") || 0), n = C(e.getAttribute("y") || 0), r = C(e.getAttribute("rx") || e.getAttribute("ry") || 0), i = C(e.getAttribute("ry") || e.getAttribute("rx") || 0), a = C(e.getAttribute("width")), o = C(e.getAttribute("height")), c = .448084975506, l = new s();
			return l.moveTo(t + r, n), l.lineTo(t + a - r, n), (r !== 0 || i !== 0) && l.bezierCurveTo(t + a - r * c, n, t + a, n + i * c, t + a, n + i), l.lineTo(t + a, n + o - i), (r !== 0 || i !== 0) && l.bezierCurveTo(t + a, n + o - i * c, t + a - r * c, n + o, t + a - r, n + o), l.lineTo(t + r, n + o), (r !== 0 || i !== 0) && l.bezierCurveTo(t + r * c, n + o, t, n + o - i * c, t, n + o - i), l.lineTo(t, n + i), (r !== 0 || i !== 0) && l.bezierCurveTo(t, n + i * c, t + r * c, n, t + r, n), l;
		}
		function d(e) {
			function t(e, t, n) {
				let a = C(t), o = C(n);
				i === 0 ? r.moveTo(a, o) : r.lineTo(a, o), i++;
			}
			let n = /([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g, r = new s(), i = 0;
			return e.getAttribute("points").replace(n, t), r.currentPath.autoClose = !0, r;
		}
		function f(e) {
			function t(e, t, n) {
				let a = C(t), o = C(n);
				i === 0 ? r.moveTo(a, o) : r.lineTo(a, o), i++;
			}
			let n = /([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g, r = new s(), i = 0;
			return e.getAttribute("points").replace(n, t), r.currentPath.autoClose = !1, r;
		}
		function p(e) {
			let t = C(e.getAttribute("cx") || 0), n = C(e.getAttribute("cy") || 0), i = C(e.getAttribute("r") || 0), a = new r();
			a.absarc(t, n, i, 0, Math.PI * 2);
			let o = new s();
			return o.subPaths.push(a), o;
		}
		function m(e) {
			let t = C(e.getAttribute("cx") || 0), n = C(e.getAttribute("cy") || 0), i = C(e.getAttribute("rx") || 0), a = C(e.getAttribute("ry") || 0), o = new r();
			o.absellipse(t, n, i, a, 0, Math.PI * 2);
			let c = new s();
			return c.subPaths.push(o), c;
		}
		function g(e) {
			let t = C(e.getAttribute("x1") || 0), n = C(e.getAttribute("y1") || 0), r = C(e.getAttribute("x2") || 0), i = C(e.getAttribute("y2") || 0), a = new s();
			return a.moveTo(t, n), a.lineTo(r, i), a.currentPath.autoClose = !1, a;
		}
		function _(e) {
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
				n.gradientTransform && (a.gradientTransform = new P(), E(n.gradientTransform, a.gradientTransform));
				function o(e) {
					return typeof e == "string" ? e.endsWith("%") ? parseFloat(e) / 100 : C(e) : 0;
				}
				if (t.type === "linearGradient") a.x1 = n.x1 === void 0 ? 0 : o(n.x1), a.y1 = n.y1 === void 0 ? 0 : o(n.y1), a.x2 = n.x2 === void 0 ? +(i === "objectBoundingBox") : o(n.x2), a.y2 = n.y2 === void 0 ? 0 : o(n.y2);
				else {
					let e = i === "objectBoundingBox" ? .5 : 0, t = i === "objectBoundingBox" ? .5 : 0;
					a.cx = n.cx === void 0 ? e : o(n.cx), a.cy = n.cy === void 0 ? e : o(n.cy), a.r = n.r === void 0 ? t : o(n.r), a.fx = n.fx === void 0 ? a.cx : o(n.fx), a.fy = n.fy === void 0 ? a.cy : o(n.fy);
				}
				L[e] = a;
			}
		}
		function v(e, t) {
			t = Object.assign({}, t);
			let n = {};
			if (e.hasAttribute("class")) {
				let t = e.getAttribute("class").split(/\s/).filter(Boolean).map((e) => e.trim());
				for (let e = 0; e < t.length; e++) n = Object.assign(n, I["." + t[e]]);
			}
			e.hasAttribute("id") && (n = Object.assign(n, I["#" + e.getAttribute("id")]));
			function r(r, i, a) {
				a === void 0 && (a = function(e) {
					return e;
				}), e.hasAttribute(r) && (t[i] = a(e.getAttribute(r))), n[i] && (t[i] = a(n[i])), e.style && e.style[r] !== "" && (t[i] = a(e.style[r]));
			}
			function i(e) {
				return Math.max(0, Math.min(1, C(e)));
			}
			function a(e) {
				return Math.max(0, C(e));
			}
			return r("fill", "fill"), r("fill-opacity", "fillOpacity", i), r("fill-rule", "fillRule"), r("opacity", "opacity", i), r("stroke", "stroke"), r("stroke-opacity", "strokeOpacity", i), r("stroke-width", "strokeWidth", a), r("stroke-linejoin", "strokeLineJoin"), r("stroke-linecap", "strokeLineCap"), r("stroke-miterlimit", "strokeMiterLimit", a), r("visibility", "visibility"), t;
		}
		function y(e, t) {
			return e - (t - e);
		}
		function b(e, t, n) {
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
		let x = [
			"mm",
			"cm",
			"in",
			"pt",
			"pc",
			"px"
		], S = {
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
		function C(e) {
			let n = "px";
			if (typeof e == "string" || e instanceof String) for (let t = 0, r = x.length; t < r; t++) {
				let r = x[t];
				if (e.endsWith(r)) {
					n = r, e = e.substring(0, e.length - r.length);
					break;
				}
			}
			let r;
			return n === "px" && t.defaultUnit !== "px" ? r = S.in[t.defaultUnit] / t.defaultDPI : (r = S[n][t.defaultUnit], r < 0 && (r = S[n].in * t.defaultDPI)), r * parseFloat(e);
		}
		function w(e) {
			if (!(e.hasAttribute("transform") || e.nodeName === "use" && (e.hasAttribute("x") || e.hasAttribute("y")))) return null;
			let t = T(e);
			return R.length > 0 && t.premultiply(R[R.length - 1]), G.copy(t), R.push(t), t;
		}
		function T(e) {
			let t = new P();
			if (e.nodeName === "use" && (e.hasAttribute("x") || e.hasAttribute("y"))) {
				let n = C(e.getAttribute("x") || 0), r = C(e.getAttribute("y") || 0);
				t.makeTranslation(n, r);
			}
			return e.hasAttribute("transform") && E(e.getAttribute("transform"), t), t;
		}
		function E(e, t) {
			let n = ee, r = e.split(")");
			for (let e = r.length - 1; e >= 0; e--) {
				let i = r[e].trim();
				if (i === "") continue;
				let a = i.indexOf("("), o = i.length;
				if (a > 0 && a < o) {
					let e = i.slice(0, a), r = b(i.slice(a + 1));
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
								e = r[0] * Math.PI / 180, r.length >= 3 && (t = r[1], i = r[2]), B.makeTranslation(-t, -i), V.makeRotation(e), H.multiplyMatrices(V, B), B.makeTranslation(t, i), n.multiplyMatrices(B, H);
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
		function D(e, t) {
			function n(e) {
				W.set(e.x, e.y, 1).applyMatrix3(t), e.set(W.x, W.y);
			}
			function r(e) {
				let n = e.xRadius, r = e.yRadius, i = Math.cos(e.aRotation), o = Math.sin(e.aRotation), s = new a(n * i, n * o, 0), c = new a(-r * o, r * i, 0), l = s.applyMatrix3(t), u = c.applyMatrix3(t), d = ee.set(l.x, u.x, 0, l.y, u.y, 0, 0, 0, 1), f = B.copy(d).invert(), p = V.copy(f).transpose().multiply(f).elements, m = N(p[0], p[1], p[4]), h = Math.sqrt(m.rt1), g = Math.sqrt(m.rt2);
				if (e.xRadius = 1 / h, e.yRadius = 1 / g, e.aRotation = Math.atan2(m.sn, m.cs), !((e.aEndAngle - e.aStartAngle) % (2 * Math.PI) < 2 ** -52)) {
					let n = B.set(h, 0, 0, 0, g, 0, 0, 0, 1), r = V.set(m.cs, m.sn, 0, -m.sn, m.cs, 0, 0, 0, 1), i = n.multiply(r).multiply(d), o = (e) => {
						let { x: t, y: n } = new a(Math.cos(e), Math.sin(e), 0).applyMatrix3(i);
						return Math.atan2(n, t);
					};
					e.aStartAngle = o(e.aStartAngle), e.aEndAngle = o(e.aEndAngle), O(t) && (e.aClockwise = !e.aClockwise);
				}
			}
			function i(e) {
				let n = A(t), r = j(t);
				e.xRadius *= n, e.yRadius *= r;
				let i = n > 2 ** -52 ? Math.atan2(t.elements[1], t.elements[0]) : Math.atan2(-t.elements[3], t.elements[4]);
				e.aRotation += i, O(t) && (e.aStartAngle *= -1, e.aEndAngle *= -1, e.aClockwise = !e.aClockwise);
			}
			let o = e.subPaths;
			for (let e = 0, a = o.length; e < a; e++) {
				let a = o[e].curves;
				for (let e = 0; e < a.length; e++) {
					let o = a[e];
					o.isLineCurve ? (n(o.v1), n(o.v2)) : o.isCubicBezierCurve ? (n(o.v0), n(o.v1), n(o.v2), n(o.v3)) : o.isQuadraticBezierCurve ? (n(o.v0), n(o.v1), n(o.v2)) : o.isEllipseCurve && (U.set(o.aX, o.aY), n(U), o.aX = U.x, o.aY = U.y, k(t) ? r(o) : i(o));
				}
			}
		}
		function O(e) {
			let t = e.elements;
			return t[0] * t[4] - t[1] * t[3] < 0;
		}
		function k(e) {
			let t = e.elements, n = t[0] * t[3] + t[1] * t[4];
			if (n === 0) return !1;
			let r = A(e), i = j(e);
			return Math.abs(n / (r * i)) > 2 ** -52;
		}
		function A(e) {
			let t = e.elements;
			return Math.sqrt(t[0] * t[0] + t[1] * t[1]);
		}
		function j(e) {
			let t = e.elements;
			return Math.sqrt(t[3] * t[3] + t[4] * t[4]);
		}
		function M(e) {
			let t = e.elements, n = t[0] * t[4] - t[1] * t[3];
			return Math.sqrt(Math.abs(n));
		}
		function N(e, t, n) {
			let r, i, a, o, s, c = e + n, l = e - n, u = Math.sqrt(l * l + 4 * t * t);
			return c > 0 ? (r = .5 * (c + u), s = 1 / r, i = e * s * n - t * s * t) : c < 0 ? i = .5 * (c - u) : (r = .5 * u, i = -.5 * u), a = l > 0 ? l + u : l - u, Math.abs(a) > 2 * Math.abs(t) ? (s = -2 * t / a, o = 1 / Math.sqrt(1 + s * s), a = s * o) : Math.abs(t) === 0 ? (a = 1, o = 0) : (s = -.5 * a / t, a = 1 / Math.sqrt(1 + s * s), o = s * a), l > 0 && (s = a, a = -o, o = s), {
				rt1: r,
				rt2: i,
				cs: a,
				sn: o
			};
		}
		let F = [], I = {}, L = {}, R = [], ee = new P(), B = new P(), V = new P(), H = new P(), U = new h(), W = new a(), G = new P(), K = new DOMParser().parseFromString(e, "image/svg+xml");
		return _(K), n(K.documentElement, {
			fill: "#000",
			fillOpacity: 1,
			strokeOpacity: 1,
			strokeWidth: 1,
			strokeLineJoin: "miter",
			strokeLineCap: "butt",
			strokeMiterLimit: 4
		}), {
			paths: F,
			gradients: L,
			xml: K.documentElement
		};
	}
	static createFillMaterial(e) {
		let t = e.userData.style;
		if (t.fill === void 0 || t.fill === "none") return null;
		let n = e.color, r = null, i = B.exec(t.fill);
		i && (r = V(e.userData.gradients && e.userData.gradients[i[1]], e));
		let a = new v({
			opacity: t.fillOpacity * (t.opacity || 1),
			transparent: !0,
			side: 2,
			depthWrite: !1
		});
		return r === null ? a.color = n : a.map = r, a;
	}
	static createStrokeMaterial(e) {
		let t = e.userData.style;
		return t.stroke === void 0 || t.stroke === "none" ? null : (B.test(t.stroke) && console.warn("THREE.SVGLoader: Gradient strokes are not supported."), new v({
			color: new y().setStyle(t.stroke, z),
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
		let c = new _();
		return c.setAttribute("position", new k(a, 3)), c.setAttribute("normal", new k(o, 3)), c.setAttribute("uv", new k(s, 2)), c;
	}
	static pointsToStrokeWithBuffers(e, t, n, r, i, a, o, s) {
		let c = new h(), l = new h(), u = new h(), d = new h(), p = new h(), m = new h(), g = new h(), _ = new h(), v = new h(), y = new h(), b = new h(), x = new h(), S = new h(), C = new h(), w = new h(), T = new h(), E = new h();
		n = n === void 0 ? 12 : n, r = r === void 0 ? .001 : r, s = s === void 0 ? 0 : s, e = re(e);
		let D = e.length;
		if (D < 2) return 0;
		let O = e[0].equals(e[D - 1]), k, A = e[0], j, M = t.strokeWidth / 2, N = 1 / (D - 1), P = 0, F, I, L, R, z = !1, ee = 0, B = s * 3, V = s * 2;
		H(e[0], e[1], c).multiplyScalar(M), _.copy(e[0]).sub(c), v.copy(e[0]).add(c), y.copy(_), b.copy(v);
		for (let n = 1; n < D; n++) {
			k = e[n], j = n === D - 1 ? O ? e[1] : void 0 : e[n + 1];
			let r = c;
			if (H(A, k, r), u.copy(r).multiplyScalar(M), x.copy(k).sub(u), S.copy(k).add(u), F = P + N, I = !1, j !== void 0) {
				H(k, j, l), u.copy(l).multiplyScalar(M), C.copy(k).sub(u), w.copy(k).add(u), L = !0, u.subVectors(j, A), r.dot(u) < 0 && (L = !1), n === 1 && (z = L), u.subVectors(j, k), u.normalize();
				let e = Math.abs(r.dot(u));
				if (e > 2 ** -52) {
					let n = M / e;
					u.multiplyScalar(-n), d.subVectors(k, A), p.copy(d).setLength(n).add(u), T.copy(p).negate();
					let r = p.length(), i = d.length();
					d.divideScalar(i), m.subVectors(j, k);
					let a = m.length();
					if (m.divideScalar(a), d.dot(T) < i && m.dot(T) < a && (I = !0), E.copy(p).add(k), T.add(k), I) {
						let e = L ? v : _, t = (E.x - e.x) * (T.y - e.y) - (E.y - e.y) * (T.x - e.x);
						(L && t < 0 || !L && t > 0) && T.copy(e);
					}
					switch (R = !1, I ? L ? (w.copy(T), S.copy(T)) : (C.copy(T), x.copy(T)) : G(), t.strokeLineJoin) {
						case "bevel":
							K(L, I, F);
							break;
						case "round":
							te(L, I), L ? W(k, x, C, F, 0) : W(k, w, S, F, 1);
							break;
						default:
							let e = M * t.strokeMiterLimit / r;
							if (e < 1) {
								if (t.strokeLineJoin !== "miter-clip") {
									K(L, I, F);
									break;
								}
								te(L, I), L ? (m.subVectors(E, x).multiplyScalar(e).add(x), g.subVectors(E, C).multiplyScalar(e).add(C), U(x, F, 0), U(m, F, 0), U(k, F, .5), U(k, F, .5), U(m, F, 0), U(g, F, 0), U(k, F, .5), U(g, F, 0), U(C, F, 0)) : (m.subVectors(E, S).multiplyScalar(e).add(S), g.subVectors(E, w).multiplyScalar(e).add(w), U(S, F, 1), U(m, F, 1), U(k, F, .5), U(k, F, .5), U(m, F, 1), U(g, F, 1), U(k, F, .5), U(g, F, 1), U(w, F, 1));
							} else I ? (L ? (U(v, P, 1), U(_, P, 0), U(E, F, 0), U(v, P, 1), U(E, F, 0), U(T, F, 1)) : (U(v, P, 1), U(_, P, 0), U(E, F, 1), U(_, P, 0), U(T, F, 0), U(E, F, 1)), L ? C.copy(E) : w.copy(E)) : L ? (U(x, F, 0), U(E, F, 0), U(k, F, .5), U(k, F, .5), U(E, F, 0), U(C, F, 0)) : (U(S, F, 1), U(E, F, 1), U(k, F, .5), U(k, F, .5), U(E, F, 1), U(w, F, 1)), R = !0;
					}
				} else G();
			} else G();
			!O && n === D - 1 && ne(e[0], y, b, L, !0, P), P = F, A = k, _.copy(C), v.copy(w);
		}
		if (!O) ne(k, x, S, L, !1, F);
		else if (I && i) {
			let e = E, t = T;
			z !== L && (e = T, t = E), L ? (R || z) && (t.toArray(i, 0), t.toArray(i, 9), R && e.toArray(i, 3)) : (R || !z) && (t.toArray(i, 3), t.toArray(i, 9), R && e.toArray(i, 0));
		}
		if (i) {
			let e = [
				new h(),
				new h(),
				new h()
			], t = s * 3;
			for (let n = t; n < B; n += 9) e[0].set(i[n], i[n + 1]), e[1].set(i[n + 3], i[n + 4]), e[2].set(i[n + 6], i[n + 7]), f.area(e) < 0 && (i[n + 3] = e[0].x, i[n + 4] = e[0].y);
		}
		return ee;
		function H(e, t, n) {
			return n.subVectors(t, e), n.set(-n.y, n.x).normalize();
		}
		function U(e, t, n) {
			i && (i[B] = e.x, i[B + 1] = e.y, i[B + 2] = 0, a && (a[B] = 0, a[B + 1] = 0, a[B + 2] = 1), B += 3, o && (o[V] = t, o[V + 1] = n, V += 2)), ee += 3;
		}
		function W(e, t, r, i, a) {
			c.copy(t).sub(e).normalize(), l.copy(r).sub(e).normalize();
			let o = Math.PI, s = c.dot(l);
			Math.abs(s) < 1 && (o = Math.abs(Math.acos(s))), o /= n, u.copy(t);
			for (let t = 0, r = n - 1; t < r; t++) d.copy(u).rotateAround(e, o), U(u, i, a), U(d, i, a), U(e, i, .5), u.copy(d);
			U(u, i, a), U(r, i, a), U(e, i, .5);
		}
		function G() {
			U(v, P, 1), U(_, P, 0), U(x, F, 0), U(v, P, 1), U(x, F, 0), U(S, F, 1);
		}
		function K(e, t, n) {
			t ? e ? (U(v, P, 1), U(_, P, 0), U(x, F, 0), U(v, P, 1), U(x, F, 0), U(T, F, 1), U(x, n, 0), U(C, n, 0), U(T, n, .5)) : (U(v, P, 1), U(_, P, 0), U(S, F, 1), U(_, P, 0), U(T, F, 0), U(S, F, 1), U(S, n, 1), U(T, n, 0), U(w, n, 1)) : e ? (U(x, n, 0), U(C, n, 0), U(k, n, .5)) : (U(S, n, 1), U(w, n, 0), U(k, n, .5));
		}
		function te(e, t) {
			t && (e ? (U(v, P, 1), U(_, P, 0), U(x, F, 0), U(v, P, 1), U(x, F, 0), U(T, F, 1), U(x, P, 0), U(k, F, .5), U(T, F, 1), U(k, F, .5), U(C, P, 0), U(T, F, 1)) : (U(v, P, 1), U(_, P, 0), U(S, F, 1), U(_, P, 0), U(T, F, 0), U(S, F, 1), U(S, P, 1), U(T, F, 0), U(k, F, .5), U(k, F, .5), U(T, F, 0), U(w, P, 1)));
		}
		function ne(e, n, r, a, s, f) {
			switch (t.strokeLineCap) {
				case "round":
					s ? W(e, r, n, f, .5) : W(e, n, r, f, .5);
					break;
				case "square": if (s) c.subVectors(n, e), l.set(c.y, -c.x), u.addVectors(c, l).add(e), d.subVectors(l, c).add(e), a ? (u.toArray(i, 3), d.toArray(i, 0), d.toArray(i, 9)) : (u.toArray(i, 3), o[7] === 1 ? d.toArray(i, 9) : u.toArray(i, 9), d.toArray(i, 0));
				else {
					c.subVectors(r, e), l.set(c.y, -c.x), u.addVectors(c, l).add(e), d.subVectors(l, c).add(e);
					let t = i.length;
					a ? (u.toArray(i, t - 3), d.toArray(i, t - 6), d.toArray(i, t - 12)) : (d.toArray(i, t - 6), u.toArray(i, t - 3), d.toArray(i, t - 12));
				}
			}
		}
		function re(e) {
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
}, B = /^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;
function V(e, t, n = 256) {
	if (!e || !Array.isArray(e.stops) || e.stops.length === 0) return null;
	let r = t.userData.transform, i = e.gradientUnits === "objectBoundingBox", o = null;
	if (i && (o = H(t, r), o === null)) return null;
	function s(t, n, a) {
		a.set(t, n, 1), e.gradientTransform && a.applyMatrix3(e.gradientTransform), i && a.set(o.minX + a.x * o.width, o.minY + a.y * o.height, 1), r && a.applyMatrix3(r);
	}
	let c = document.createElement("canvas"), l;
	if (e.type === "linearGradient") {
		c.width = n, c.height = 1;
		let t = c.getContext("2d"), r = t.createLinearGradient(0, 0, n, 0);
		U(r, e.stops), t.fillStyle = r, t.fillRect(0, 0, n, 1);
		let i = new a(), o = new a();
		s(e.x1, e.y1, i), s(e.x2, e.y2, o);
		let u = o.x - i.x, d = o.y - i.y, f = u * u + d * d || 1e-20, p = u / f, m = d / f, h = -(p * i.x + m * i.y);
		l = new P().set(p, m, h, 0, 0, .5, 0, 0, 1);
	} else {
		let t = e.cx, s = e.cy, u = e.fx, d = e.fy, f = e.r;
		if (e.gradientTransform) {
			let n = new a();
			n.set(t, s, 1).applyMatrix3(e.gradientTransform), t = n.x, s = n.y, n.set(u, d, 1).applyMatrix3(e.gradientTransform), u = n.x, d = n.y;
		}
		if (i && (t = o.minX + t * o.width, s = o.minY + s * o.height, u = o.minX + u * o.width, d = o.minY + d * o.height, f *= Math.sqrt((o.width * o.width + o.height * o.height) / 2)), f <= 0) return null;
		c.width = n, c.height = n;
		let p = c.getContext("2d"), m = t - f, h = s - f, g = 2 * f, _ = n / g;
		p.setTransform(_, 0, 0, _, -m * _, -h * _);
		let v = p.createRadialGradient(u, d, 0, t, s, f);
		U(v, e.stops), p.fillStyle = v, p.fillRect(m, h, g, g);
		let y = r ? r.clone().invert() : new P();
		l = new P().set(1 / g, 0, -m / g, 0, 1 / g, -h / g, 0, 0, 1).multiply(y);
	}
	let u = new O(c);
	u.colorSpace = z, u.flipY = !1, u.matrixAutoUpdate = !1, u.matrix = l;
	let d = e.spreadMethod === "reflect" ? F : e.spreadMethod === "repeat" ? w : j;
	return u.wrapS = d, u.wrapT = d, u;
}
function H(e, t) {
	let n = t ? t.clone().invert() : null, r = new h(), i = new A();
	for (let t of e.subPaths) for (let e of t.getPoints()) r.copy(e), n && r.applyMatrix3(n), i.expandByPoint(r);
	return i.isEmpty() ? null : {
		minX: i.min.x,
		minY: i.min.y,
		width: i.max.x - i.min.x,
		height: i.max.y - i.min.y
	};
}
function U(e, t) {
	let n = new y();
	for (let r of t) {
		let t = r.color;
		if (r.opacity < 1) {
			n.setStyle(r.color, z);
			let e = /rgb\(([^)]+)\)/.exec(n.getStyle(z));
			e && (t = `rgba(${e[1]},${r.opacity})`);
		}
		e.addColorStop(Math.max(0, Math.min(1, r.offset)), t);
	}
}
// ../../../../Oyun/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js
var W = new a();
function G(e, t, n, r, i, a) {
	let o = 2 * Math.PI * i / 4, s = Math.max(a - 2 * i, 0), c = Math.PI / 4;
	W.copy(t), W[r] = 0, W.normalize();
	let l = .5 * o / (o + s), u = 1 - W.angleTo(e) / c;
	return Math.sign(W[n]) === 1 ? u * l : s / (o + s) + l + l * (1 - u);
}
var K = class e extends C {
	constructor(e = 1, t = 1, n = 1, r = 2, i = .1) {
		let o = r * 2 + 1;
		if (i = Math.min(e / 2, t / 2, n / 2, i), super(1, 1, 1, o, o, o), this.type = "RoundedBoxGeometry", this.parameters = {
			width: e,
			height: t,
			depth: n,
			segments: r,
			radius: i
		}, o === 1) return;
		let s = this.toNonIndexed();
		this.index = null, this.attributes.position = s.attributes.position, this.attributes.normal = s.attributes.normal, this.attributes.uv = s.attributes.uv;
		let c = new a(), l = new a(), u = new a(e, t, n).divideScalar(2).subScalar(i), d = this.attributes.position.array, f = this.attributes.normal.array, p = this.attributes.uv.array, m = d.length / 6, h = new a(), g = .5 / o;
		for (let r = 0, a = 0; r < d.length; r += 3, a += 2) switch (c.fromArray(d, r), l.copy(c), l.x -= Math.sign(l.x) * g, l.y -= Math.sign(l.y) * g, l.z -= Math.sign(l.z) * g, l.normalize(), d[r + 0] = u.x * Math.sign(c.x) + l.x * i, d[r + 1] = u.y * Math.sign(c.y) + l.y * i, d[r + 2] = u.z * Math.sign(c.z) + l.z * i, f[r + 0] = l.x, f[r + 1] = l.y, f[r + 2] = l.z, Math.floor(r / m)) {
			case 0:
				h.set(1, 0, 0), p[a + 0] = G(h, l, "z", "y", i, n), p[a + 1] = 1 - G(h, l, "y", "z", i, t);
				break;
			case 1:
				h.set(-1, 0, 0), p[a + 0] = 1 - G(h, l, "z", "y", i, n), p[a + 1] = 1 - G(h, l, "y", "z", i, t);
				break;
			case 2:
				h.set(0, 1, 0), p[a + 0] = 1 - G(h, l, "x", "z", i, e), p[a + 1] = G(h, l, "z", "x", i, n);
				break;
			case 3:
				h.set(0, -1, 0), p[a + 0] = 1 - G(h, l, "x", "z", i, e), p[a + 1] = 1 - G(h, l, "z", "x", i, n);
				break;
			case 4:
				h.set(0, 0, 1), p[a + 0] = 1 - G(h, l, "x", "y", i, e), p[a + 1] = 1 - G(h, l, "y", "x", i, t);
				break;
			case 5: h.set(0, 0, -1), p[a + 0] = G(h, l, "x", "y", i, e), p[a + 1] = 1 - G(h, l, "y", "x", i, t);
		}
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.depth, t.segments, t.radius);
	}
};
// hero.js
function te(r, a = {}) {
	let s = a.mode === "gal", f = window.gsap, _ = r.dataset.base || "", y = (e, t = r) => t.querySelector(e), x = (e, t = r) => [...t.querySelectorAll(e)], S = matchMedia("(prefers-reduced-motion: reduce)").matches, w = y("canvas"), k;
	try {
		k = new D({
			canvas: w,
			antialias: !0,
			alpha: !0,
			powerPreference: "high-performance"
		});
	} catch {
		r.classList.add("nogl");
		return;
	}
	k.setClearColor(0, 0), k.toneMapping = 7, k.toneMappingExposure = 1, k.outputColorSpace = c;
	let A = new l();
	A.environment = new M(k).fromScene(new R(), .04).texture, A.environmentIntensity = .75;
	let j = new n(24, 1, 2.5, 14);
	j.position.set(0, 0, 6.2);
	let P = new N("#ffffff", 2.4);
	P.position.set(-3, 4, 4), A.add(P);
	let F = new N("#9aa0ff", 3.2);
	F.position.set(4, 1.5, -3.5), A.add(F);
	let z = new L(), B = k.capabilities.getMaxAnisotropy(), V = (e) => new Promise((t) => z.load(_ + e, (e) => {
		e.colorSpace = c, e.anisotropy = Math.min(8, B), t(e);
	}, void 0, () => t(null))), H = new E();
	A.add(H);
	let U = document.createElement("canvas");
	U.width = U.height = 128;
	{
		let e = U.getContext("2d"), t = e.createRadialGradient(64, 64, 0, 64, 64, 64);
		t.addColorStop(0, "rgba(0,0,0,.55)"), t.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = t, e.fillRect(0, 0, 128, 128);
	}
	let W = new I(new u(2.2, .5), new v({
		map: new O(U),
		transparent: !0,
		depthWrite: !1
	}));
	W.rotation.x = -Math.PI / 2, W.position.y = -1.05, H.add(W);
	function G() {
		let e = new E(), t = [], n = new p({
			color: "#2B22E6",
			roughness: .4,
			metalness: 0,
			clearcoat: .35,
			clearcoatRoughness: .2,
			envMapIntensity: .3
		}), r = .034;
		new ee().parse("<svg xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M26.143,2.143 C26.829,1.457 27.620,0.928 28.516,0.557 C29.412,0.186 30.346,0.000 31.316,0.000 L42.988,0.000 L28.126,14.861 C27.498,15.490 27.013,16.215 26.673,17.037 C26.332,17.858 26.162,18.714 26.162,19.603 L26.162,19.609 L18.569,12.015 C18.416,11.863 18.299,11.687 18.217,11.488 C18.134,11.289 18.093,11.082 18.093,10.866 C18.093,10.651 18.134,10.444 18.217,10.244 C18.299,10.045 18.416,9.870 18.569,9.717 L26.143,2.143 Z\"/><path d=\"M0.000,26.874 L8.883,17.991 C9.455,17.419 10.114,16.979 10.860,16.669 C11.607,16.360 12.385,16.205 13.193,16.205 L15.840,16.205 C16.594,16.205 17.320,16.350 18.017,16.638 C18.714,16.927 19.330,17.338 19.863,17.872 L42.632,40.641 L29.627,40.641 C28.872,40.641 28.147,40.496 27.450,40.208 C26.752,39.919 26.137,39.508 25.604,38.974 L15.229,28.600 C14.677,28.047 14.039,27.621 13.317,27.322 C12.595,27.023 11.844,26.874 11.062,26.874 L0.000,26.874 Z\"/></svg>").paths.forEach((i) => i.toShapes(!0).forEach((i) => {
			let a = new b(i, {
				depth: 6,
				bevelEnabled: !0,
				bevelThickness: 1,
				bevelSize: .7,
				bevelOffset: -.7,
				bevelSegments: 8,
				curveSegments: 32
			});
			a.translate(-21.5, -20.3, -3), a.scale(r, -.034, r);
			let o = new I(a, n);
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
	function te() {
		let e = new E(), n = [], r = .39, i = r * 1273 / 900, a = .29581666666666667, o = new u(r, i, 20, 28), s = o.attributes.position;
		for (let e = 0; e < s.count; e++) {
			let t = s.getX(e) / r, n = s.getY(e) / i;
			s.setZ(e, .012 * Math.sin((t + .5) * Math.PI) + .05 * Math.max(0, -n - .25) ** 2 * (1 + Math.abs(t) * 2));
		}
		o.computeVertexNormals();
		let c = new t({
			color: "#E9E5DC",
			roughness: .85,
			side: 1
		}), l = new p({
			color: "#151518",
			metalness: .3,
			roughness: .35,
			clearcoat: .8
		}), d = new t({
			color: "#c9c9cf",
			metalness: 1,
			roughness: .25
		}), f = new K(.07, .05, .022, 3, .008), m = new T(.0035, .0035, .07, 8), h = new I(new T(.004, .004, 2.0050000000000003, 8), d);
		h.rotation.z = Math.PI / 2, h.position.y = .34081666666666666, e.add(h);
		let g = Promise.all([
			1,
			2,
			3,
			4
		].map((e) => V(`img/career-week/poster-${e}.jpg`))).then((i) => i.forEach((i, s) => {
			let u = new E();
			u.position.set((s - 3 / 2) * .465, a, 0);
			let p = new E();
			p.position.y = -.29581666666666667, p.add(new I(o, new t({
				map: i,
				roughness: .55,
				side: 0
			}))), p.add(new I(o, c)), [-1, 1].forEach((e) => {
				let t = new E();
				t.position.set(e * r * .3, .3008166666666667, .012), t.add(new I(f, l));
				let n = new I(m, d);
				n.position.set(0, .04, .004), n.rotation.x = -.4, t.add(n), p.add(t);
			}), u.add(p), e.add(u), n.push(u);
		})), _ = 0;
		return {
			g: e,
			glow: "rgba(230,180,40,.32)",
			rim: "#ffd27a",
			ready: g,
			enter(t) {
				t.fromTo(e.scale, {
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
				}, 0), n.forEach((e, n) => {
					t.fromTo(e.position, { y: 1.8958166666666667 }, {
						y: a,
						duration: .75,
						ease: "power3.out"
					}, .35 + n * .14).fromTo(e.rotation, {
						x: .35,
						z: n % 2 ? .12 : -.12
					}, {
						x: 0,
						z: 0,
						duration: 1.6,
						ease: "elastic.out(1,.35)"
					}, .55 + n * .14);
				});
			},
			leave(t) {
				n.forEach((e, n) => t.to(e.position, {
					y: -1.7041833333333334,
					duration: .55,
					ease: "power3.in"
				}, n * .05)), t.to(e.scale, {
					x: .001,
					y: .001,
					z: .001,
					duration: .4,
					ease: "power3.in"
				}, .35);
			},
			tick(e) {
				_ += e, S || n.forEach((e, t) => {
					e.children[0].rotation.x = Math.sin(_ * 1.3 + t * 1.7) * .025, e.children[0].rotation.z = Math.sin(_ * .9 + t) * .012;
				});
			},
			idle: .5,
			spinMode: "sway",
			baseYaw: -.42,
			ms: 1.3
		};
	}
	function ne() {
		let e = new E(), n = .7 / 71.5, r = 71.5 * n, a = 149.6 * n, s = 8.25 * n, l = .9 * n, u = (e, t) => {
			e.material.polygonOffset = !0, e.material.polygonOffsetFactor = -t, e.material.polygonOffsetUnits = -4 * t, e.renderOrder = t;
		}, d = (e, t, n) => {
			let r = new i(), a = -e / 2, o = -t / 2, s = .36 * n;
			return r.moveTo(a + n, o), r.lineTo(a + e - n, o), r.bezierCurveTo(a + e - s, o, a + e, o + s, a + e, o + n), r.lineTo(a + e, o + t - n), r.bezierCurveTo(a + e, o + t - s, a + e - s, o + t, a + e - n, o + t), r.lineTo(a + n, o + t), r.bezierCurveTo(a + s, o + t, a, o + t - s, a, o + t - n), r.lineTo(a, o + n), r.bezierCurveTo(a, o + s, a + s, o, a + n, o), r;
		}, f = (e, t, n) => {
			let r = new o(d(e, t, n), 24), i = r.attributes.position, a = r.attributes.uv;
			for (let n = 0; n < i.count; n++) a.setXY(n, i.getX(n) / e + .5, i.getY(n) / t + .5);
			return r;
		}, h = new p({
			color: "#a9a49b",
			metalness: 1,
			roughness: .32,
			clearcoat: .2,
			clearcoatRoughness: .3
		}), g = new b(d(r - 2 * l, a - 2 * l, .11258741258741259), {
			depth: s - 2 * l,
			bevelEnabled: !0,
			bevelThickness: l,
			bevelSize: l,
			bevelSegments: 5,
			curveSegments: 36
		});
		g.translate(0, 0, -.06314685314685314 / 2);
		let y = new I(g, h);
		e.add(y);
		let x = new t({
			color: "#5d5a55",
			roughness: .7
		});
		[
			[-1, .58],
			[1, .58],
			[-1, -.62],
			[1, -.62]
		].forEach(([t, i]) => {
			let o = new I(new C(.004, 1.1 * n, s * .78), x);
			o.position.set(t * (r / 2 - .0015), i * a / 2, 0), e.add(o);
		}), [-.22, .22].forEach((t) => {
			let i = new I(new C(1.1 * n, .004, s * .78), x);
			i.position.set(t * r, -.7308076923076923, 0), e.add(i);
		});
		let S = r - 2 * l, w = a - 2 * l, D = .11258741258741259, k = new I(f(S, w, D), new p({
			color: "#020203",
			roughness: .04,
			clearcoat: 1,
			clearcoatRoughness: .02
		}));
		k.position.z = .04078461538461538, u(k, 1), e.add(k);
		let A = 1.6 * n, j = S - 2 * A, M = w - 2 * A, N = document.createElement("video");
		Object.assign(N, {
			src: _ + "video/prev-gta.mp4",
			muted: !0,
			loop: !0,
			playsInline: !0,
			crossOrigin: "anonymous",
			preload: "auto"
		}), N.setAttribute("muted", ""), N.setAttribute("playsinline", "");
		let P = new m(N);
		P.colorSpace = c;
		let F = 9 / 16, L = j / M;
		P.repeat.set(L / F, 1), P.offset.set((1 - L / F) / 2, 0);
		let R = new I(f(j, M, D - A * .8), new v({
			map: P,
			toneMapped: !1
		}));
		R.position.z = .04118461538461538, u(R, 2), e.add(R);
		let z = document.createElement("canvas");
		z.width = 64, z.height = 256;
		{
			let e = z.getContext("2d"), t = e.createLinearGradient(0, 0, 64, 256);
			t.addColorStop(.25, "rgba(255,255,255,0)"), t.addColorStop(.4, "rgba(255,255,255,.10)"), t.addColorStop(.48, "rgba(255,255,255,0)"), e.fillStyle = t, e.fillRect(0, 0, 64, 256);
		}
		let ee = new O(z), B = new I(f(S, w, D), new v({
			map: ee,
			transparent: !0,
			depthWrite: !1,
			toneMapped: !1
		}));
		B.position.z = .04198461538461538, u(B, 4), e.add(B);
		let V = j * .32, H = V * .29, U = new I(f(V, H, H / 2), new p({
			color: "#000",
			roughness: .15,
			clearcoat: 1
		}));
		U.position.set(0, M / 2 - 3 * n - H / 2, .04158461538461538), u(U, 3), e.add(U);
		let W = new I(new T(1.1 * n, 1.1 * n, .001, 20), new p({
			color: "#0b0d18",
			roughness: .05,
			clearcoat: 1,
			iridescence: .5
		}));
		W.rotation.x = Math.PI / 2, W.position.set(V / 2 - H / 2, U.position.y, .04198461538461538), u(W, 4), e.add(W);
		let G = new I(f(S, w, D), new p({
			color: "#bdb8af",
			roughness: .62,
			clearcoat: .6,
			clearcoatRoughness: .45,
			side: 1
		}));
		G.position.z = -.08076923076923076 / 2 - 4e-4, u(G, 1), e.add(G);
		let te = 37 * n, ne = -.12874125874125872, re = a / 2 - l - .03132867132867133 - te / 2, q = new b(d(te - 1.2 * n, te - 1.2 * n, .0832167832167832 - .6 * n), {
			depth: .015664335664335664 - 1.2 * n,
			bevelEnabled: !0,
			bevelThickness: .6 * n,
			bevelSize: .6 * n,
			bevelSegments: 4,
			curveSegments: 24
		}), ie = new I(q, new p({
			color: "#b3aea5",
			roughness: .12,
			clearcoat: 1,
			clearcoatRoughness: .05
		}));
		ie.position.set(ne, re, -.050174825174825174), e.add(ie);
		let ae = -.056048951048951044, oe = new p({
			color: "#a29d94",
			metalness: 1,
			roughness: .22,
			clearcoat: .4
		}), se = new p({
			color: "#05060a",
			roughness: .03,
			clearcoat: 1,
			iridescence: .7,
			iridescenceIOR: 1.7,
			iridescenceThicknessRange: [200, 500]
		}), J = new p({
			color: "#141724",
			roughness: .1,
			metalness: .6,
			clearcoat: 1
		}), ce = new v({ color: "#000" }), Y = (t, n, r, i, a, o) => {
			let s = new I(new T(t, t, n, 48), r);
			return s.rotation.x = Math.PI / 2, s.position.set(i, a, o), e.add(s), s;
		}, le = 7.6 * n, ue = 2.4 * n, X = 9.2 * n;
		[
			[-.04953846153846153, X],
			[-.04953846153846153, -.09006993006993005],
			[X * 1.05, 0]
		].forEach(([e, t]) => {
			let r = ne + e, i = re + t;
			Y(le, ue, oe, r, i, ae - ue / 2), Y(le * .86, .2 * n, se, r, i, -.07954545454545453 - .1 * n), Y(le * .52, .2 * n, J, r, i, -.07954545454545453 - .35 * n), Y(le * .2, .2 * n, ce, r, i, -.07954545454545453 - .5 * n);
		}), Y(2.6 * n, .4 * n, new t({
			color: "#efe6cf",
			emissive: "#2a2416",
			roughness: .35
		}), -.03416783216783216, .6191328671328671, ae - .2 * n), Y(2.4 * n, .4 * n, new p({
			color: "#08080a",
			roughness: .1,
			clearcoat: 1
		}), -.03416783216783216, re - X * 1.2, ae - .2 * n), Y(.6 * n, .3 * n, ce, -.11973426573426571, .6326433566433566, ae - .15 * n);
		let Z = (t, r, i, o) => {
			let s = new I(new K(1.4 * n, i * n, 3.4 * n, 4, .6 * n), o);
			s.position.set(t * .3534265734265734, a / 2 - (r + i / 2) * n, 0), e.add(s);
		};
		Z(-1, 29, 7.5, h), Z(-1, 44, 11, h), Z(-1, 59, 11, h), Z(1, 47, 17, h), Z(1, 96, 11, new p({
			color: "#2b2a28",
			roughness: .08,
			clearcoat: 1
		}));
		let Q = new I(new K(9 * n, 1.4 * n, 3.2 * n, 3, .7 * n), ce);
		return Q.position.set(0, -.7293706293706292, 0), e.add(Q), [-1, 1].forEach((t) => {
			for (let r = 0; r < 6; r++) {
				let i = new I(new T(.5 * n, .5 * n, 1, 10), ce);
				i.scale.y = .002, i.position.set(t * (9 + r * 1.9) * n, -.7303496503496503, 0), e.add(i);
			}
		}), {
			g: e,
			glow: "rgba(226,66,122,.34)",
			rim: "#ff9ac0",
			ready: Promise.resolve(),
			video: N,
			hit: [
				R,
				k,
				y
			],
			enter(t) {
				N.currentTime = 0, N.play().catch(() => {}), e.rotation.set(.35, -Math.PI * 2 + .6, -.15), e.position.y = -.9, t.fromTo(e.scale, {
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
					N.pause(), N.muted = !0;
				});
			},
			tick() {
				ee.offset.y = -e.parent.rotation.y * .35;
			},
			tap() {
				return N.muted = !N.muted, N.muted || N.play().catch(() => {}), !N.muted;
			},
			idle: .7,
			spinMode: "sway",
			baseYaw: -.32,
			mss: .98
		};
	}
	function re() {
		let e = new E(), t = Math.PI / 4, n = 1.75, r = new d({
			transparent: !0,
			depthWrite: !1,
			uniforms: {
				A: { value: null },
				B: { value: null },
				p: { value: 1 }
			},
			vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
			fragmentShader: "uniform sampler2D A,B;uniform float p;varying vec2 vUv;\n        void main(){vec4 a=texture2D(A,vUv),b=texture2D(B,vUv);float e=p*1.2-.1;float k=smoothstep(e-.015,e+.015,1.-vUv.y);\n        vec4 c=mix(b,a,k);float line=(1.-smoothstep(0.,.006,abs(1.-vUv.y-e)))*step(.001,p)*step(p,.999);\n        c.rgb+=vec3(1.,.95,.85)*line*max(a.a,b.a)*1.5;gl_FragColor=c;\n        #include <tonemapping_fragment>\n        #include <colorspace_fragment>\n        }"
		}), i = new I(new u(n, n), r);
		i.position.y = .08, e.add(i);
		let a = Array(25).fill(null), o = -1, s = (e) => `img/home/turn/f${String(e).padStart(2, "0")}.webp`;
		return {
			g: e,
			glow: "rgba(110,120,255,.30)",
			rim: "#ffc890",
			ready: Promise.all([V("img/home/turn/clay.webp"), V(s(12))]).then(([e, t]) => {
				r.uniforms.A.value = e, a[12] = t, r.uniforms.B.value = t, o = 12;
				for (let e = 0; e < 25; e++) a[e] || V(s(e)).then((t) => {
					a[e] = t;
				});
			}),
			flat: !0,
			enter(t) {
				r.uniforms.p.value = 0, t.fromTo(e.scale, {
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
				}, 0).to(r.uniforms.p, {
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
				n = Math.max(0, Math.min(24, n)), n !== o && a[n] && (r.uniforms.B.value = a[n], o = n);
			},
			clamp: t,
			idle: .8,
			spinMode: "sway",
			ms: 1.3
		};
	}
	let q = [
		G(),
		te(),
		ne(),
		re()
	];
	[
		.95,
		.8,
		1.1,
		.9
	].forEach((e, t) => {
		q[t].gs = e;
	}), q.forEach((e) => {
		e.spin = new E(), e.spin.add(e.g), e.spin.visible = !1, H.add(e.spin);
	});
	let ie = 0, ae = 0, oe = !1;
	y(".glow");
	let se = () => {
		let e = w.getBoundingClientRect();
		ie = e.width, ae = e.height, oe = innerWidth < 860, k.setPixelRatio(Math.min(devicePixelRatio, oe ? 1.5 : 2)), k.setSize(ie, ae, !1), j.aspect = ie / ae, j.fov = 24, j.updateProjectionMatrix();
	};
	new ResizeObserver(se).observe(w), se();
	let J = {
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
	w.addEventListener("pointerdown", (e) => {
		J.drag = !0, J.lx = e.clientX, J.vel = 0, J.moved = 0, J.dx0 = e.clientX, J.dy0 = e.clientY, w.setPointerCapture(e.pointerId), r.classList.add("grab");
	}), w.addEventListener("pointermove", (e) => {
		if (!J.drag) return;
		let t = e.clientX - J.lx;
		J.lx = e.clientX, J.yaw += t * .008, J.vel = t * .008, !J.used && Math.abs(t) > 2 && (J.used = !0, r.classList.add("used"));
	});
	let ce = new e(), Y = new h(), le = (e) => {
		let t = J.drag;
		J.drag = !1, r.classList.remove("grab");
		let n = q[Q];
		if (t && e && e.type === "pointerup" && n && n.tap && Math.hypot(e.clientX - J.dx0, e.clientY - J.dy0) < 6) {
			let t = w.getBoundingClientRect();
			Y.set((e.clientX - t.left) / t.width * 2 - 1, -(e.clientY - t.top) / t.height * 2 + 1), ce.setFromCamera(Y, j), ce.intersectObjects(n.hit, !1).length && r.classList.toggle("sound", n.tap());
		}
	};
	w.addEventListener("pointerup", le), w.addEventListener("pointercancel", le), addEventListener("pointermove", (e) => {
		e.pointerType === "mouse" && (J.tx = e.clientX / innerWidth - .5, J.ty = e.clientY / innerHeight - .5);
	}, { passive: !0 });
	let ue = s ? [] : x(".disc button"), X = s ? null : y(".cap"), Z = s ? [] : JSON.parse(r.dataset.items), Q = -1, de = null, $ = null, fe = !1, pe = {
		p: 0,
		on: !1
	}, me = (e) => {
		ue.forEach((t, n) => {
			t.classList.toggle("on", n === e), t.setAttribute("aria-pressed", n === e), t.style.setProperty("--p", 0);
		}), X && (y(".ttl", X).textContent = Z[e].t, y(".sub", X).textContent = Z[e].s, y(".go", X).href = Z[e].href), r.style.setProperty("--glow", q[e].glow), r.classList.remove("sound"), q.forEach((e) => {
			e.video && (e.video.muted = !0);
		}), F.color.set(q[e].rim);
	}, he = async (e) => {
		if (e === Q) return;
		let t = Q >= 0 ? q[Q] : null, n = q[e];
		if (Q = e, me(e), X && f.fromTo(X, {
			opacity: 0,
			y: 10
		}, {
			opacity: 1,
			y: 0,
			duration: .6,
			ease: "power3.out",
			delay: t ? .35 : 0
		}), de && de.progress(1), await n.ready, Q !== e) return;
		let r = f.timeline();
		de = r, t && (t.leave(r), r.add(() => {
			t.spin.visible = !1;
		}));
		let i = t ? s ? .08 : r.duration() - .2 : 0;
		s && t && r.timeScale(3), r.add(() => {
			n.spin.visible = !0, J.yaw %= Math.PI * 2;
			let e = f.timeline();
			n.enter(e), s && e.timeScale(1.9), S && e.progress(1);
		}, Math.max(0, i)), S && r.progress(1), ge();
	}, ge = () => {
		if ($ && $.kill(), S || fe || s) return;
		let e = ue[Q], t = { p: 0 };
		$ = f.to(t, {
			p: 1,
			duration: 6.5,
			ease: "none",
			onUpdate: () => e.style.setProperty("--p", t.p),
			onComplete: () => he((Q + 1) % q.length)
		});
	};
	ue.forEach((e, t) => e.addEventListener("click", () => he(t))), r.addEventListener("pointerenter", () => $ && $.pause()), r.addEventListener("pointerleave", () => $ && $.resume()), r.addEventListener("focusin", () => $ && $.pause());
	let _e = 0, ve = 0, ye = 1, be = 0, xe = !0, Se = 0, Ce = performance.now(), we = 0, Te = !1;
	new IntersectionObserver((e) => {
		xe = e[0].isIntersecting, xe && De();
	}).observe(r), document.addEventListener("visibilitychange", () => {
		document.hidden || De();
	});
	function Ee(e) {
		let t = Math.min(.05, (e - Ce) / 1e3);
		Ce = e, we += t;
		let n = q[Q];
		if (n) {
			if (pe.on) J.vel = 0, J.yaw += ((n.baseYaw || 0) * (1 - pe.p) - J.yaw) * .12;
			else if (!J.drag) {
				J.yaw += J.vel, J.vel *= .94;
				let e = (n.baseYaw || 0) + (S ? 0 : (n.spinMode === "full" ? Math.sin(we * .35) * .6 : Math.sin(we * .45) * .38) * n.idle), t = e + Math.round((J.yaw - e) / (Math.PI * 2)) * Math.PI * 2;
				Math.abs(J.vel) < .002 && (J.yaw += (t - J.yaw) * .035);
			}
			n.clamp && (J.yaw = Math.max(-n.clamp, Math.min(n.clamp, J.yaw))), n.flat ? (n.spin.rotation.y = 0, n.yaw(J.yaw)) : n.spin.rotation.y = J.yaw, n.tick && n.tick(t);
		}
		J.px += (J.tx - J.px) * .05, J.py += (J.ty - J.py) * .05, H.rotation.x = J.py * .18, H.rotation.z = -J.px * .04;
		let i = S ? 0 : Math.sin(we * 1.1) * .05, o = pe.p;
		if (s) {
			let e = a.anchor && a.anchor();
			if (e) {
				let t = Math.tan(g.degToRad(j.fov / 2)) * j.position.z, n = t * j.aspect, r = w.getBoundingClientRect();
				ve = -((e.top + e.height / 2 - r.top) / r.height * 2 - 1) * t;
				let i = ((e.left + e.width / 2 - r.left) / r.width * 2 - 1) * n;
				Math.abs(i - _e) > n * .25 && (be += _e - i), _e = i, ye = e.width / r.width * 2 * n / 1.55;
			}
			be *= .84, H.position.set((_e + be) * (1 - o), (ve + i * .6) * (1 - o), o * 2.9), H.scale.setScalar(ye * (n && n.gs || 1) * (1 + o * .35));
		} else {
			let e = oe ? 0 : .95 + J.px * .1;
			H.position.set(e * (1 - o), ((oe ? -.1 : .05) + i) * (1 - o), o * 2.9), H.scale.setScalar((oe ? n && n.mss || .84 * (n && n.ms || 1) : 1) * (1 + o * .35));
		}
		W.visible = Q >= 0 && !s, W.material.opacity = (.9 - i * 3) * (1 - pe.p), W.scale.setScalar(1 - i * .8), k.render(A, j), Te || (Te = !0, r.classList.add("live"));
	}
	function De() {
		if (Se) return;
		let e = (t) => {
			Se = 0, xe && !document.hidden && (Ee(t), Se = requestAnimationFrame(e));
		};
		Ce = performance.now(), Se = requestAnimationFrame(e);
	}
	addEventListener("pageshow", (e) => {
		e.persisted && (pe.p = 0, pe.on = !1, w.style.opacity = "", document.querySelectorAll(".flyov").forEach((e) => e.remove()));
	}), r.hero = {
		go: (e) => {
			fe = !0, $ && $.kill(), he(e);
		},
		hide: () => {
			if (Q < 0) return;
			let e = q[Q];
			Q = -1, $ && $.kill(), de && de.progress(1);
			let t = f.timeline();
			de = t, e.leave(t), t.add(() => {
				e.spin.visible = !1;
			});
		},
		fly: async (e, t, n, r) => {
			if (S) {
				location.href = t;
				return;
			}
			fe = !0, $ && $.kill(), Q !== e && he(e), await q[e].ready, de && de.progress(1), pe.on = !0;
			let i = document.createElement("img");
			i.className = "flyov", i.src = n, i.alt = "", i.style.viewTransitionName = r, document.body.appendChild(i), f.timeline({ onComplete: () => {
				location.href = t;
			} }).to(pe, {
				p: 1,
				duration: 1.05,
				ease: "power3.in"
			}, 0).to(w, {
				opacity: 0,
				duration: .3,
				ease: "power1.in"
			}, .8).fromTo(i, {
				opacity: 0,
				scale: 1.08
			}, {
				opacity: 1,
				scale: 1,
				duration: .4,
				ease: "power2.out"
			}, .78);
		},
		auto: () => {
			fe && (fe = !1, Q < 0 ? he(0) : ge());
		},
		cur: () => Q
	}, s || he(0), De();
}
export { te as hero };

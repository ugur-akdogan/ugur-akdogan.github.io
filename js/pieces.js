import { A as e, B as t, C as n, D as r, F as i, M as a, N as o, O as s, S as c, V as l, _ as u, b as d, d as f, i as p, j as m, m as h, n as g, o as _, t as v, u as y, y as b, z as x } from "./three-BChMJh31.js";
import { t as S } from "./three-D2JKTmu_.js";
// pieces.js
var C = matchMedia("(prefers-reduced-motion: reduce)").matches;
function w(e, t = 24) {
	let n = e.querySelector("canvas"), i;
	try {
		i = new g({
			canvas: n,
			antialias: !0,
			alpha: !0
		});
	} catch {
		return e.classList.add("nogl"), null;
	}
	i.setClearColor(0, 0), i.toneMapping = 7, i.outputColorSpace = a;
	let s = new o();
	s.environment = new v(i).fromScene(new S(), .04).texture, s.environmentIntensity = .7;
	let c = new r(t, 1, .1, 60), l = new y("#ffffff", 2.2);
	l.position.set(-3, 4, 5), s.add(l);
	let d = new y("#9aa0ff", 2.4);
	d.position.set(4, 1.5, -3.5), s.add(d);
	let f = new x(), p = Math.min(8, i.capabilities.getMaxAnisotropy()), m = {
		ren: i,
		scene: s,
		cam: c,
		w: 1,
		h: 1,
		small: !1,
		fit: null,
		ticks: [],
		tex: (e) => new Promise((t) => f.load(e, (e) => {
			e.colorSpace = a, e.anisotropy = p, t(e);
		}, void 0, () => t(null))),
		frame(e, t) {
			let n = Math.tan(u.degToRad(c.fov / 2));
			c.position.z = Math.max(t / 2 / n, e / 2 / (n * c.aspect)), c.near = c.position.z * .4, c.far = c.position.z * 2.5, c.updateProjectionMatrix();
		}
	};
	function h() {
		let e = n.getBoundingClientRect();
		e.width && (m.w = e.width, m.h = e.height, m.small = innerWidth < 860, i.setPixelRatio(Math.min(devicePixelRatio, 2)), i.setSize(e.width, e.height, !1), c.aspect = e.width / e.height, c.updateProjectionMatrix(), m.fit && m.fit());
	}
	new ResizeObserver(h).observe(n);
	let _ = !1, b = 0, C = (e) => {
		if (!_) return;
		let t = Math.min(.05, (e - (b || e)) / 1e3);
		b = e, m.ticks.forEach((n) => n(t, e / 1e3)), i.render(s, c), requestAnimationFrame(C);
	};
	return new IntersectionObserver(([e]) => {
		let t = _;
		_ = e.isIntersecting, _ && !t && (b = 0, requestAnimationFrame(C));
	}, { rootMargin: "120px" }).observe(e), m.size = h, h(), m;
}
function T(e, t, n) {
	let r = document.createElement("canvas");
	r.width = e, r.height = t;
	let i = r.getContext("2d");
	return i.fillStyle = "#000", i.fillRect(0, 0, e, t), i.fillStyle = "#fff", i.beginPath(), i.roundRect(0, 0, e, t, n), i.fill(), new _(r);
}
function E(e, t, n) {
	let r = new i(), a = -e / 2, o = -t / 2;
	return r.moveTo(a + n, o), r.lineTo(a + e - n, o), r.quadraticCurveTo(a + e, o, a + e, o + n), r.lineTo(a + e, o + t - n), r.quadraticCurveTo(a + e, o + t, a + e - n, o + t), r.lineTo(a + n, o + t), r.quadraticCurveTo(a, o + t, a, o + t - n), r.lineTo(a, o + n), r.quadraticCurveTo(a, o, a + n, o), r;
}
function D(e) {
	let t = w(e, 22);
	if (!t) return;
	let r = window.gsap, i = e.dataset.src, a = e.dataset.pages.split(",").map(Number), o = a.length, l = e.dataset.total, f = 1086 / 768, m = .0021, g = Math.ceil(o / 2), v = Math.floor((o - 1) / 2), y = e.querySelector(".ctr"), x = e.querySelector(".bp"), S = e.querySelector(".bn"), T = new h();
	t.scene.add(T);
	let E = new h();
	T.add(E), E.rotation.x = -.6;
	let D = /* @__PURE__ */ new Map(), ee = (e) => e < 1 || e > o ? Promise.resolve(null) : (D.has(e) || D.set(e, t.tex(`${i}${String(a[e - 1]).padStart(2, "0")}.webp`)), D.get(e)), O = (e) => {
		for (let t = 2 * e - 5; t <= 2 * e + 8; t++) ee(t);
	}, k = (e = 0) => new n({
		color: "#f3f1ec",
		roughness: .88,
		side: e
	}), A = (e, t, n) => {
		e.map = null, e.color.set("#f3f1ec"), e.needsUpdate = !0, ee(t).then((r) => {
			e.userData.want === t && r && (n && (r = r.clone(), r.repeat.x = -1, r.offset.x = 1, r.needsUpdate = !0), e.map = r, e.color.set("#ffffff"), e.needsUpdate = !0);
		}), e.userData.want = t;
	}, te = new c({
		color: "#15154a",
		roughness: .55,
		clearcoat: .3,
		clearcoatRoughness: .4
	}), ne = new n({
		color: "#e6e2d8",
		roughness: 1
	}), j = new b(new p(1.04, 1.4640625, .02), te), M = j.clone();
	j.position.set(-1 / 2 - .01, 0, -.01), M.position.set(.51, 0, -.01);
	let N = new b(new p(.99, 1.4100625, 1), ne), P = N.clone();
	N.position.x = -.496, P.position.x = 1 / 2 - .004, E.add(j, M, N, P);
	let F = (e) => .035 * Math.sin(Math.min(1, e * 4) * Math.PI / 2);
	function I(e) {
		let t = new s(1, f, 24, 1), n = t.attributes.position;
		for (let t = 0; t < n.count; t++) {
			let r = n.getX(t) + 1 / 2;
			n.setX(t, e > 0 ? r : r - 1), n.setZ(t, F(e > 0 ? r / 1 : 1 - r / 1));
		}
		return t.computeVertexNormals(), t;
	}
	let L = k(), R = k(), z = new b(I(-1), L), B = new b(I(1), R);
	E.add(z, B);
	let V = document.createElement("canvas");
	V.width = 256, V.height = 4;
	{
		let e = V.getContext("2d"), t = e.createLinearGradient(0, 0, 256, 0);
		t.addColorStop(0, "rgba(0,0,0,0)"), t.addColorStop(.42, "rgba(0,0,0,.05)"), t.addColorStop(.5, "rgba(0,0,0,.32)"), t.addColorStop(.58, "rgba(0,0,0,.05)"), t.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = t, e.fillRect(0, 0, 256, 4);
	}
	let H = new b(new s(.5, f), new d({
		map: new _(V),
		transparent: !0,
		depthWrite: !1
	}));
	E.add(H);
	let U = new s(1, f, 32, 1), W = k(0), G = k(1), K = new h();
	K.add(new b(U, W), new b(U, G)), K.visible = !1, E.add(K);
	let q = { t: 0 };
	function re(e, t, n) {
		let r = U.attributes.position, i = 1.5 * Math.sin(Math.PI * e) * (1 - 2 * e), a = 0, o = 0, s = [0], c = [0], l = 1 / 32;
		for (let t = 1; t <= 32; t++) {
			let n = (t - .5) / 32, r = u.clamp(Math.PI * e + i * n ** 1.4, 0, Math.PI);
			a += Math.cos(r) * l, o += Math.sin(r) * l, s.push(a), c.push(o);
		}
		let d = u.lerp(t, n, e) + .003;
		for (let t = 0; t < r.count; t++) {
			let n = t % 33;
			r.setX(t, s[n]), r.setZ(t, c[n] + d + F(n / 32) * Math.abs(Math.cos(Math.PI * e)));
		}
		r.needsUpdate = !0, U.computeVertexNormals();
	}
	let J = 0, ie = !1, Y = (e) => e * m, X = (e) => (g - e) * m;
	function ae(e) {
		N.visible = j.visible = e > 0, N.scale.z = Math.max(1e-4, Y(e)), N.position.z = Y(e) / 2, P.scale.z = Math.max(1e-4, X(e)), P.position.z = X(e) / 2, z.position.z = Y(e) + 5e-4, B.position.z = X(e) + 5e-4, H.position.z = Math.max(Y(e), X(e)) + .002, z.visible = H.visible = e > 0, B.visible = 2 * e + 1 <= o;
	}
	function oe(e) {
		A(L, 2 * e), A(R, 2 * e + 1), ae(e), O(e), se(e);
	}
	function se(e) {
		let t = e ? String(a[2 * e - 1]).padStart(2, "0") : "", n = 2 * e + 1 <= o ? String(a[2 * e]).padStart(2, "0") : "";
		y.textContent = `${t && n ? t + (n - t === 1 ? "–" : " · ") + n : t || n} / ${l}`, x.disabled = e <= 0, S.disabled = e >= v;
	}
	let ce = (e) => r.to(T.position, {
		x: e === 0 ? -1 / 2 * (t.small ? .9 : 1) : 0,
		duration: .9,
		ease: "power3.inOut"
	});
	function le(e) {
		if (ie || e > 0 && J >= v || e < 0 && J <= 0) return !1;
		ie = !0, e > 0 ? (A(W, 2 * J + 1), A(G, 2 * J + 2, !0), A(R, 2 * J + 3), q.t = 0, B.visible = 2 * J + 3 <= o, j.visible = N.visible = !0) : (A(W, 2 * J - 1), A(G, 2 * J, !0), A(L, 2 * J - 2), q.t = 1, z.visible = J - 1 > 0);
		let t = X(e > 0 ? J : J - 1), n = Y(e > 0 ? J + 1 : J);
		return K.userData.z = [t, n], re(q.t, t, n), K.visible = !0, e > 0 && J === 0 && ce(1), !0;
	}
	function ue(e, t) {
		let n = e > 0 ? +!!t : +!t;
		r.to(q, {
			t: n,
			duration: C ? .01 : .5 + .5 * Math.abs(n - q.t),
			ease: "power2.inOut",
			onComplete() {
				K.visible = !1, ie = !1, t && (J += e), oe(J), J === 0 && ce(0);
			}
		});
	}
	let Z = (e) => {
		le(e) && ue(e, !0);
	};
	t.ticks.push(() => {
		K.visible && re(q.t, ...K.userData.z);
	}), x.onclick = () => Z(-1), S.onclick = () => Z(1), e.addEventListener("keydown", (e) => {
		e.key === "ArrowRight" && (Z(1), e.preventDefault()), e.key === "ArrowLeft" && (Z(-1), e.preventDefault());
	});
	let Q = e.querySelector("canvas"), $ = null;
	Q.addEventListener("pointerdown", (e) => {
		$ = {
			x: e.clientX,
			y: e.clientY,
			d: 0
		}, Q.setPointerCapture(e.pointerId);
	}), Q.addEventListener("pointermove", (e) => {
		if (!$) return;
		let n = e.clientX - $.x, r = t.w * .45;
		!$.d && Math.abs(n) > 10 && Math.abs(n) > Math.abs(e.clientY - $.y) && ($.d = n < 0 ? 1 : -1, le($.d) || ($.d = 2)), $.d === 1 && (q.t = u.clamp(-n / r, 0, 1)), $.d === -1 && (q.t = 1 - u.clamp(n / r, 0, 1));
	});
	let de = (e) => {
		if ($) {
			if ($.d === 1) ue(1, q.t > .3);
			else if ($.d === -1) ue(-1, q.t < .7);
			else if (!$.d) {
				let t = Q.getBoundingClientRect();
				Z(e.clientX > t.left + t.width / 2 ? 1 : -1);
			}
			$ = null;
		}
	};
	Q.addEventListener("pointerup", de), Q.addEventListener("pointercancel", de);
	let fe = 0, pe = 0;
	e.addEventListener("pointermove", (t) => {
		let n = e.getBoundingClientRect();
		fe = (t.clientX - n.left) / n.width - .5, pe = (t.clientY - n.top) / n.height - .5;
	}), e.addEventListener("pointerleave", () => {
		fe = pe = 0;
	}), t.ticks.push((e, t) => {
		let n = 1 - Math.exp(-e * 4);
		T.rotation.y += (fe * .22 - T.rotation.y) * n, E.rotation.x += (-.6 + pe * .12 - E.rotation.x) * n, T.position.y = C ? 0 : Math.sin(t * .8) * .015;
	}), t.fit = () => {
		t.frame(t.small ? 2.12 : 2.85, t.small ? 1.5 : 1.95), E.position.y = t.small ? 0 : .04;
	}, t.size(), oe(0), e.classList.add("live");
}
var ee = [
	["Audience", "#ffd200"],
	["Career desk", "#8a4cc4"],
	["Panel", "#ec121b"],
	["Workshop", "#f57d16"],
	["Social media", "#ec008c"],
	["Host", "#00aeef"]
];
function O(r) {
	let i = w(r, 26);
	if (!i) return;
	let o = window.gsap, d = r.dataset.src, g = r.dataset.names ? r.dataset.names.split("|") : null, v = r.querySelector(".cap"), y = .5, x = y * 836 / 512, S = new h();
	i.scene.add(S);
	let D = new h();
	S.add(D);
	let O = document.createElement("canvas");
	O.width = 64, O.height = 256;
	{
		let e = O.getContext("2d");
		e.fillStyle = "#1b2350", e.fillRect(0, 0, 64, 256), e.fillStyle = "rgba(255,255,255,.05)";
		for (let t = 0; t < 256; t += 3) e.fillRect(0, t, 64, 1);
		e.save(), e.translate(32, 128), e.rotate(-Math.PI / 2), e.fillStyle = "#e9e6ff", e.font = "700 30px system-ui,sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText("MEGİ", 0, 1), e.restore();
	}
	let k = new _(O);
	k.colorSpace = a, k.wrapT = m, k.anisotropy = 8;
	let A = new c({
		color: "#c9ccd2",
		metalness: 1,
		roughness: .25
	}), te = new n({
		color: "#f4f4f2",
		roughness: .6
	}), ne = T(256, 418, 18), j = new f(E(y, x, .035), {
		depth: .006,
		bevelEnabled: !1,
		curveSegments: 6
	});
	j.translate(0, 0, -.003);
	let M = ee.map(([e, r], a) => {
		let o = g ? g[a] : e, c = new h(), l = new h(), u = new h();
		c.add(l), l.add(u);
		let f = 2.05, m = new n({
			map: k.clone(),
			roughness: .8,
			side: 2
		});
		m.map.repeat.set(1, f / .36), m.map.needsUpdate = !0;
		for (let e of [-1, 1]) {
			let t = new b(new s(.075, f), m);
			t.position.set(e * .07, -2.05 / 2 + .9 - .02, e * .004), t.rotation.z = -e * Math.asin(.14 / f), l.add(t);
		}
		let _ = new b(new p(.06, .07, .022), A);
		_.position.y = -1.13, l.add(_);
		let v = new b(new t(.022, .005, 8, 20), A);
		v.position.y = -1.18, u.add(v);
		let S = new h();
		S.position.y = -1.2 - x / 2, u.add(S), S.add(new b(j, te));
		let C = new n({
			color: "#f4f4f2",
			roughness: .45,
			alphaMap: ne,
			transparent: !0
		}), w = new b(new s(y, x), C);
		w.position.z = .0035;
		let T = new b(new s(y, x), C);
		return T.position.z = -.0035, T.rotation.y = Math.PI, S.add(w, T), i.tex(`${d}card${a}.webp`).then((e) => {
			e && (C.map = e, C.color.set("#fff"), C.needsUpdate = !0);
		}), D.add(c), {
			pivot: c,
			swing: l,
			twist: u,
			card: S,
			hit: [w, T],
			name: o,
			col: r,
			th: 0,
			w: 0,
			ps: 0,
			pw: 0
		};
	}), N = .63;
	M.forEach((e, t) => e.pivot.position.set((t - 2.5) * N, .95 + (t % 2 ? .05 : 0), 0));
	let P = "", F = 0, I = 0;
	i.fit = () => {
		P = i.small ? "pan" : "row", i.frame(i.small ? 1.75 : 4.3, 2.3), S.position.y = .02;
	}, i.size();
	let L = new e(), R = new l(), z = M.flatMap((e) => e.hit.map((t) => (t.userData.c = e, t))), B = 0, V = null, H = null, U = null, W = (e) => {
		e && (v.innerHTML = `<i style="background:${e.col}"></i>${e.name}`);
	};
	r.addEventListener("pointermove", (e) => {
		let t = r.getBoundingClientRect();
		R.set((e.clientX - t.left) / t.width * 2 - 1, -(e.clientY - t.top) / t.height * 2 + 1), B = V == null ? 0 : (e.clientX - V) / Math.max(1, t.width), V = e.clientX, L.setFromCamera(R, i.cam);
		let n = L.intersectObjects(z)[0], a = n && n.object.userData.c;
		a && U == null && (a.w += B * 4, a.pw += B * 6), a !== H && (H = a, a && W(a)), U != null && (I -= (e.clientX - U) / t.width * 1.9, U = e.clientX);
	}), r.addEventListener("pointerleave", () => {
		V = null, H = null;
	}), r.addEventListener("pointerdown", (e) => {
		U = P === "pan" ? e.clientX : null;
		let t = r.getBoundingClientRect();
		R.set((e.clientX - t.left) / t.width * 2 - 1, -(e.clientY - t.top) / t.height * 2 + 1), L.setFromCamera(R, i.cam);
		let n = L.intersectObjects(z)[0];
		if (n && P === "row") {
			let e = n.object.userData.c;
			e.pw += 9, W(e);
		}
	}), addEventListener("pointerup", () => {
		U = null;
	}), i.ticks.push((e, t) => {
		let n = Math.max(1, Math.ceil(e / .008)), r = e / n;
		for (let e = 0; e < n; e++) for (let e of M) e.w += (-6.289295562797695 * Math.sin(e.th) - .9 * e.w) * r, e.th += e.w * r, e.pw += (-6 * e.ps - 1.1 * e.pw) * r, e.ps += e.pw * r;
		if (M.forEach((e, n) => {
			let r = C ? 0 : Math.sin(t * .9 + n * 1.7) * .012;
			e.swing.rotation.z = e.th + r, e.twist.rotation.y = e.ps + r * 4;
		}), P === "pan") {
			I = u.clamp(I, -1.575, 1.575);
			let t = (I - F) * Math.min(1, e * 6);
			F += t, D.position.x = -F, M.forEach((e) => {
				e.w -= t * .6;
			});
			let n = u.clamp(Math.round(F / N + 2.5), 0, 5);
			M[n] !== H && (H = M[n], W(H));
		} else D.position.x = 0;
	}), W(M[2]), I = F = -.5 * N, M.forEach((e, t) => {
		e.pivot.position.y += 2.4, e.th = t % 2 ? -.35 : .35, o.to(e.pivot.position, {
			y: "-=2.4",
			duration: C ? .01 : 1.1,
			delay: .15 + t * .09,
			ease: "power3.out"
		});
	}), r.classList.add("live");
}
export { D as book, O as lanyards };

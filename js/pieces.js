import { A as e, D as t, E as n, F as r, I as i, L as a, M as o, O as s, S as c, T as l, _ as u, a as d, b as f, d as p, f as m, h, k as g, n as _, r as v, s as y, t as b, x, y as S } from "./three-B43Amd_D.js";
// pieces.js
var C = matchMedia("(prefers-reduced-motion: reduce)").matches;
function w(t, n = 24) {
	let i = t.querySelector("canvas"), a;
	try {
		a = new v({
			canvas: i,
			antialias: !0,
			alpha: !0
		});
	} catch {
		return t.classList.add("nogl"), null;
	}
	a.setClearColor(0, 0), a.toneMapping = 7, a.outputColorSpace = g;
	let o = new e();
	o.environment = new _(a).fromScene(new b(), .04).texture, o.environmentIntensity = .7;
	let s = new l(n, 1, .1, 60), c = new p("#ffffff", 2.2);
	c.position.set(-3, 4, 5), o.add(c);
	let d = new p("#9aa0ff", 2.4);
	d.position.set(4, 1.5, -3.5), o.add(d);
	let f = new r(), m = Math.min(8, a.capabilities.getMaxAnisotropy()), h = {
		ren: a,
		scene: o,
		cam: s,
		w: 1,
		h: 1,
		small: !1,
		fit: null,
		ticks: [],
		tex: (e) => new Promise((t) => f.load(e, (e) => {
			e.colorSpace = g, e.anisotropy = m, t(e);
		}, void 0, () => t(null))),
		frame(e, t) {
			let n = Math.tan(u.degToRad(s.fov / 2));
			s.position.z = Math.max(t / 2 / n, e / 2 / (n * s.aspect)), s.near = s.position.z * .4, s.far = s.position.z * 2.5, s.updateProjectionMatrix();
		}
	};
	function y() {
		let e = i.getBoundingClientRect();
		e.width && (h.w = e.width, h.h = e.height, h.small = innerWidth < 860, a.setPixelRatio(Math.min(devicePixelRatio, 2)), a.setSize(e.width, e.height, !1), s.aspect = e.width / e.height, s.updateProjectionMatrix(), h.fit && h.fit());
	}
	new ResizeObserver(y).observe(i);
	let x = !1, S = 0, C = (e) => {
		if (!x) return;
		let t = Math.min(.05, (e - (S || e)) / 1e3);
		S = e, h.ticks.forEach((n) => n(t, e / 1e3)), a.render(o, s), requestAnimationFrame(C);
	};
	return new IntersectionObserver(([e]) => {
		let t = x;
		x = e.isIntersecting, x && !t && (S = 0, requestAnimationFrame(C));
	}, { rootMargin: "120px" }).observe(t), h.size = y, y(), h;
}
function T(e, t, n) {
	let r = document.createElement("canvas");
	r.width = e, r.height = t;
	let i = r.getContext("2d");
	return i.fillStyle = "#000", i.fillRect(0, 0, e, t), i.fillStyle = "#fff", i.beginPath(), i.roundRect(0, 0, e, t, n), i.fill(), new y(r);
}
function E(e, t, n) {
	let r = new o(), i = -e / 2, a = -t / 2;
	return r.moveTo(i + n, a), r.lineTo(i + e - n, a), r.quadraticCurveTo(i + e, a, i + e, a + n), r.lineTo(i + e, a + t - n), r.quadraticCurveTo(i + e, a + t, i + e - n, a + t), r.lineTo(i + n, a + t), r.quadraticCurveTo(i, a + t, i, a + t - n), r.lineTo(i, a + n), r.quadraticCurveTo(i, a, i + n, a), r;
}
function D(e) {
	let t = w(e, 22);
	if (!t) return;
	let r = window.gsap, i = e.dataset.src, a = e.dataset.pages.split(",").map(Number), o = a.length, s = e.dataset.total, l = 1086 / 768, p = .0021, m = Math.ceil(o / 2), g = Math.floor((o - 1) / 2), _ = e.querySelector(".ctr"), v = e.querySelector(".bp"), b = e.querySelector(".bn"), T = new h();
	t.scene.add(T);
	let E = new h();
	T.add(E), E.rotation.x = -.6;
	let D = /* @__PURE__ */ new Map(), ee = (e) => e < 1 || e > o ? Promise.resolve(null) : (D.has(e) || D.set(e, t.tex(`${i}${String(a[e - 1]).padStart(2, "0")}.webp`)), D.get(e)), O = (e) => {
		for (let t = 2 * e - 5; t <= 2 * e + 8; t++) ee(t);
	}, k = (e = 0) => new c({
		color: "#f3f1ec",
		roughness: .88,
		side: e
	}), A = (e, t, n) => {
		e.map = null, e.color.set("#f3f1ec"), e.needsUpdate = !0, ee(t).then((r) => {
			e.userData.want === t && r && (n && (r = r.clone(), r.repeat.x = -1, r.offset.x = 1, r.needsUpdate = !0), e.map = r, e.color.set("#ffffff"), e.needsUpdate = !0);
		}), e.userData.want = t;
	}, te = new x({
		color: "#15154a",
		roughness: .55,
		clearcoat: .3,
		clearcoatRoughness: .4
	}), ne = new c({
		color: "#e6e2d8",
		roughness: 1
	}), j = new S(new d(1.04, 1.4640625, .02), te), M = j.clone();
	j.position.set(-1 / 2 - .01, 0, -.01), M.position.set(.51, 0, -.01);
	let N = new S(new d(.99, 1.4100625, 1), ne), P = N.clone();
	N.position.x = -.496, P.position.x = 1 / 2 - .004, E.add(j, M, N, P);
	let F = (e) => .035 * Math.sin(Math.min(1, e * 4) * Math.PI / 2);
	function I(e) {
		let t = new n(1, l, 24, 1), r = t.attributes.position;
		for (let t = 0; t < r.count; t++) {
			let n = r.getX(t) + 1 / 2;
			r.setX(t, e > 0 ? n : n - 1), r.setZ(t, F(e > 0 ? n / 1 : 1 - n / 1));
		}
		return t.computeVertexNormals(), t;
	}
	let L = k(), R = k(), z = new S(I(-1), L), B = new S(I(1), R);
	E.add(z, B);
	let V = document.createElement("canvas");
	V.width = 256, V.height = 4;
	{
		let e = V.getContext("2d"), t = e.createLinearGradient(0, 0, 256, 0);
		t.addColorStop(0, "rgba(0,0,0,0)"), t.addColorStop(.42, "rgba(0,0,0,.05)"), t.addColorStop(.5, "rgba(0,0,0,.32)"), t.addColorStop(.58, "rgba(0,0,0,.05)"), t.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = t, e.fillRect(0, 0, 256, 4);
	}
	let H = new S(new n(.5, l), new f({
		map: new y(V),
		transparent: !0,
		depthWrite: !1
	}));
	E.add(H);
	let U = new n(1, l, 32, 1), W = k(0), re = k(1), G = new h();
	G.add(new S(U, W), new S(U, re)), G.visible = !1, E.add(G);
	let K = { t: 0 };
	function ie(e, t, n) {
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
	let q = 0, J = !1, Y = (e) => e * p, X = (e) => (m - e) * p;
	function ae(e) {
		N.visible = j.visible = e > 0, N.scale.z = Math.max(1e-4, Y(e)), N.position.z = Y(e) / 2, P.scale.z = Math.max(1e-4, X(e)), P.position.z = X(e) / 2, z.position.z = Y(e) + 5e-4, B.position.z = X(e) + 5e-4, H.position.z = Math.max(Y(e), X(e)) + .002, z.visible = H.visible = e > 0, B.visible = 2 * e + 1 <= o;
	}
	function oe(e) {
		A(L, 2 * e), A(R, 2 * e + 1), ae(e), O(e), se(e);
	}
	function se(e) {
		let t = e ? String(a[2 * e - 1]).padStart(2, "0") : "", n = 2 * e + 1 <= o ? String(a[2 * e]).padStart(2, "0") : "";
		_.textContent = `${t && n ? t + (n - t === 1 ? "–" : " · ") + n : t || n} / ${s}`, v.disabled = e <= 0, b.disabled = e >= g;
	}
	let ce = (e) => r.to(T.position, {
		x: e === 0 ? -1 / 2 * (t.small ? .9 : 1) : 0,
		duration: .9,
		ease: "power3.inOut"
	});
	function le(e) {
		if (J || e > 0 && q >= g || e < 0 && q <= 0) return !1;
		J = !0, e > 0 ? (A(W, 2 * q + 1), A(re, 2 * q + 2, !0), A(R, 2 * q + 3), K.t = 0, B.visible = 2 * q + 3 <= o, j.visible = N.visible = !0) : (A(W, 2 * q - 1), A(re, 2 * q, !0), A(L, 2 * q - 2), K.t = 1, z.visible = q - 1 > 0);
		let t = X(e > 0 ? q : q - 1), n = Y(e > 0 ? q + 1 : q);
		return G.userData.z = [t, n], ie(K.t, t, n), G.visible = !0, e > 0 && q === 0 && ce(1), !0;
	}
	function ue(e, t) {
		let n = e > 0 ? +!!t : +!t;
		r.to(K, {
			t: n,
			duration: C ? .01 : .5 + .5 * Math.abs(n - K.t),
			ease: "power2.inOut",
			onComplete() {
				G.visible = !1, J = !1, t && (q += e), oe(q), q === 0 && ce(0);
			}
		});
	}
	let Z = (e) => {
		le(e) && ue(e, !0);
	};
	t.ticks.push(() => {
		G.visible && ie(K.t, ...G.userData.z);
	}), v.onclick = () => Z(-1), b.onclick = () => Z(1), e.addEventListener("keydown", (e) => {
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
		!$.d && Math.abs(n) > 10 && Math.abs(n) > Math.abs(e.clientY - $.y) && ($.d = n < 0 ? 1 : -1, le($.d) || ($.d = 2)), $.d === 1 && (K.t = u.clamp(-n / r, 0, 1)), $.d === -1 && (K.t = 1 - u.clamp(n / r, 0, 1));
	});
	let de = (e) => {
		if ($) {
			if ($.d === 1) ue(1, K.t > .3);
			else if ($.d === -1) ue(-1, K.t < .7);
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
function O(e) {
	let r = w(e, 26);
	if (!r) return;
	let o = window.gsap, l = e.dataset.src, f = e.dataset.names ? e.dataset.names.split("|") : null, p = e.querySelector(".cap"), _ = .5, v = _ * 836 / 512, b = new h();
	r.scene.add(b);
	let D = new h();
	b.add(D);
	let O = document.createElement("canvas");
	O.width = 64, O.height = 256;
	{
		let e = O.getContext("2d");
		e.fillStyle = "#1b2350", e.fillRect(0, 0, 64, 256), e.fillStyle = "rgba(255,255,255,.05)";
		for (let t = 0; t < 256; t += 3) e.fillRect(0, t, 64, 1);
		e.save(), e.translate(32, 128), e.rotate(-Math.PI / 2), e.fillStyle = "#e9e6ff", e.font = "700 30px system-ui,sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText("MEGİ", 0, 1), e.restore();
	}
	let k = new y(O);
	k.colorSpace = g, k.wrapT = s, k.anisotropy = 8;
	let A = new x({
		color: "#c9ccd2",
		metalness: 1,
		roughness: .25
	}), te = new c({
		color: "#f4f4f2",
		roughness: .6
	}), ne = T(256, 418, 18), j = new m(E(_, v, .035), {
		depth: .006,
		bevelEnabled: !1,
		curveSegments: 6
	});
	j.translate(0, 0, -.003);
	let M = ee.map(([e, t], a) => {
		let o = f ? f[a] : e, s = new h(), u = new h(), p = new h();
		s.add(u), u.add(p);
		let m = 2.05, g = new c({
			map: k.clone(),
			roughness: .8,
			side: 2
		});
		g.map.repeat.set(1, m / .36), g.map.needsUpdate = !0;
		for (let e of [-1, 1]) {
			let t = new S(new n(.075, m), g);
			t.position.set(e * .07, -2.05 / 2 + .9 - .02, e * .004), t.rotation.z = -e * Math.asin(.14 / m), u.add(t);
		}
		let y = new S(new d(.06, .07, .022), A);
		y.position.y = -1.13, u.add(y);
		let b = new S(new i(.022, .005, 8, 20), A);
		b.position.y = -1.18, p.add(b);
		let x = new h();
		x.position.y = -1.2 - v / 2, p.add(x), x.add(new S(j, te));
		let C = new c({
			color: "#f4f4f2",
			roughness: .45,
			alphaMap: ne,
			transparent: !0
		}), w = new S(new n(_, v), C);
		w.position.z = .0035;
		let T = new S(new n(_, v), C);
		return T.position.z = -.0035, T.rotation.y = Math.PI, x.add(w, T), r.tex(`${l}card${a}.webp`).then((e) => {
			e && (C.map = e, C.color.set("#fff"), C.needsUpdate = !0);
		}), D.add(s), {
			pivot: s,
			swing: u,
			twist: p,
			card: x,
			hit: [w, T],
			name: o,
			col: t,
			th: 0,
			w: 0,
			ps: 0,
			pw: 0
		};
	}), N = .63;
	M.forEach((e, t) => e.pivot.position.set((t - 2.5) * N, .95 + (t % 2 ? .05 : 0), 0));
	let P = "", F = 0, I = 0;
	r.fit = () => {
		P = r.small ? "pan" : "row", r.frame(r.small ? 1.75 : 4.3, 2.3), b.position.y = .02;
	}, r.size();
	let L = new t(), R = new a(), z = M.flatMap((e) => e.hit.map((t) => (t.userData.c = e, t))), B = 0, V = null, H = null, U = null, W = (e) => {
		e && (p.innerHTML = `<i style="background:${e.col}"></i>${e.name}`);
	};
	e.addEventListener("pointermove", (t) => {
		let n = e.getBoundingClientRect();
		R.set((t.clientX - n.left) / n.width * 2 - 1, -(t.clientY - n.top) / n.height * 2 + 1), B = V == null ? 0 : (t.clientX - V) / Math.max(1, n.width), V = t.clientX, L.setFromCamera(R, r.cam);
		let i = L.intersectObjects(z)[0], a = i && i.object.userData.c;
		a && U == null && (a.w += B * 4, a.pw += B * 6), a !== H && (H = a, a && W(a)), U != null && (I -= (t.clientX - U) / n.width * 1.9, U = t.clientX);
	}), e.addEventListener("pointerleave", () => {
		V = null, H = null;
	}), e.addEventListener("pointerdown", (t) => {
		U = P === "pan" ? t.clientX : null;
		let n = e.getBoundingClientRect();
		R.set((t.clientX - n.left) / n.width * 2 - 1, -(t.clientY - n.top) / n.height * 2 + 1), L.setFromCamera(R, r.cam);
		let i = L.intersectObjects(z)[0];
		if (i && P === "row") {
			let e = i.object.userData.c;
			e.pw += 9, W(e);
		}
	}), addEventListener("pointerup", () => {
		U = null;
	}), r.ticks.push((e, t) => {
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
	}), e.classList.add("live");
}
export { D as book, O as lanyards };

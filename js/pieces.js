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
			s.position.z = Math.max(t / 2 / n, e / 2 / (n * s.aspect));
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
	let r = window.gsap, i = e.dataset.src, a = +e.dataset.n, o = 1086 / 768, s = .0021, l = Math.ceil(a / 2), p = Math.floor((a - 1) / 2), m = e.querySelector(".ctr"), g = e.querySelector(".bp"), _ = e.querySelector(".bn"), v = new h();
	t.scene.add(v);
	let b = new h();
	v.add(b), b.rotation.x = -.6;
	let T = /* @__PURE__ */ new Map(), E = (e) => e < 1 || e > a ? Promise.resolve(null) : (T.has(e) || T.set(e, t.tex(`${i}${String(e).padStart(2, "0")}.webp`)), T.get(e)), D = (e) => {
		for (let t = 2 * e - 5; t <= 2 * e + 8; t++) E(t);
	}, O = (e = 0) => new c({
		color: "#f3f1ec",
		roughness: .88,
		side: e
	}), k = (e, t, n) => {
		e.map = null, e.color.set("#f3f1ec"), e.needsUpdate = !0, E(t).then((r) => {
			e.userData.want === t && r && (n && (r = r.clone(), r.repeat.x = -1, r.offset.x = 1, r.needsUpdate = !0), e.map = r, e.color.set("#ffffff"), e.needsUpdate = !0);
		}), e.userData.want = t;
	}, A = new x({
		color: "#15154a",
		roughness: .55,
		clearcoat: .3,
		clearcoatRoughness: .4
	}), ee = new c({
		color: "#e6e2d8",
		roughness: 1
	}), j = new S(new d(1.04, 1.4640625, .02), A), M = j.clone();
	j.position.set(-1 / 2 - .01, 0, -.01), M.position.set(.51, 0, -.01);
	let N = new S(new d(.99, 1.4100625, 1), ee), P = N.clone();
	N.position.x = -.496, P.position.x = 1 / 2 - .004, b.add(j, M, N, P);
	let F = (e) => .035 * Math.sin(Math.min(1, e * 4) * Math.PI / 2);
	function I(e) {
		let t = new n(1, o, 24, 1), r = t.attributes.position;
		for (let t = 0; t < r.count; t++) {
			let n = r.getX(t) + 1 / 2;
			r.setX(t, e > 0 ? n : n - 1), r.setZ(t, F(e > 0 ? n / 1 : 1 - n / 1));
		}
		return t.computeVertexNormals(), t;
	}
	let L = O(), R = O(), z = new S(I(-1), L), B = new S(I(1), R);
	b.add(z, B);
	let V = document.createElement("canvas");
	V.width = 256, V.height = 4;
	{
		let e = V.getContext("2d"), t = e.createLinearGradient(0, 0, 256, 0);
		t.addColorStop(0, "rgba(0,0,0,0)"), t.addColorStop(.42, "rgba(0,0,0,.05)"), t.addColorStop(.5, "rgba(0,0,0,.32)"), t.addColorStop(.58, "rgba(0,0,0,.05)"), t.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = t, e.fillRect(0, 0, 256, 4);
	}
	let H = new S(new n(.5, o), new f({
		map: new y(V),
		transparent: !0,
		depthWrite: !1
	}));
	b.add(H);
	let U = new n(1, o, 32, 1), W = O(0), G = O(1), K = new h();
	K.add(new S(U, W), new S(U, G)), K.visible = !1, b.add(K);
	let q = { t: 0 };
	function te(e, t, n) {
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
	let J = 0, ne = !1, Y = (e) => e * s, X = (e) => (l - e) * s;
	function re(e) {
		N.visible = j.visible = e > 0, N.scale.z = Math.max(1e-4, Y(e)), N.position.z = Y(e) / 2, P.scale.z = Math.max(1e-4, X(e)), P.position.z = X(e) / 2, z.position.z = Y(e) + 5e-4, B.position.z = X(e) + 5e-4, H.position.z = Math.max(Y(e), X(e)) + .002, z.visible = H.visible = e > 0, B.visible = 2 * e + 1 <= a;
	}
	function ie(e) {
		k(L, 2 * e), k(R, 2 * e + 1), re(e), D(e), ae(e);
	}
	function ae(e) {
		let t = e ? String(2 * e).padStart(2, "0") : "", n = 2 * e + 1 <= a ? String(2 * e + 1).padStart(2, "0") : "";
		m.textContent = `${[t, n].filter(Boolean).join("–")} / ${a}`, g.disabled = e <= 0, _.disabled = e >= p;
	}
	let oe = (e) => r.to(v.position, {
		x: e === 0 ? -1 / 2 * (t.small ? .9 : 1) : 0,
		duration: .9,
		ease: "power3.inOut"
	});
	function se(e) {
		if (ne || e > 0 && J >= p || e < 0 && J <= 0) return !1;
		ne = !0, e > 0 ? (k(W, 2 * J + 1), k(G, 2 * J + 2, !0), k(R, 2 * J + 3), q.t = 0, B.visible = 2 * J + 3 <= a, j.visible = N.visible = !0) : (k(W, 2 * J - 1), k(G, 2 * J, !0), k(L, 2 * J - 2), q.t = 1, z.visible = J - 1 > 0);
		let t = X(e > 0 ? J : J - 1), n = Y(e > 0 ? J + 1 : J);
		return K.userData.z = [t, n], te(q.t, t, n), K.visible = !0, e > 0 && J === 0 && oe(1), !0;
	}
	function ce(e, t) {
		let n = e > 0 ? +!!t : +!t;
		r.to(q, {
			t: n,
			duration: C ? .01 : .5 + .5 * Math.abs(n - q.t),
			ease: "power2.inOut",
			onComplete() {
				K.visible = !1, ne = !1, t && (J += e), ie(J), J === 0 && oe(0);
			}
		});
	}
	let Z = (e) => {
		se(e) && ce(e, !0);
	};
	t.ticks.push(() => {
		K.visible && te(q.t, ...K.userData.z);
	}), g.onclick = () => Z(-1), _.onclick = () => Z(1), e.addEventListener("keydown", (e) => {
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
		!$.d && Math.abs(n) > 10 && Math.abs(n) > Math.abs(e.clientY - $.y) && ($.d = n < 0 ? 1 : -1, se($.d) || ($.d = 2)), $.d === 1 && (q.t = u.clamp(-n / r, 0, 1)), $.d === -1 && (q.t = 1 - u.clamp(n / r, 0, 1));
	});
	let le = (e) => {
		if ($) {
			if ($.d === 1) ce(1, q.t > .3);
			else if ($.d === -1) ce(-1, q.t < .7);
			else if (!$.d) {
				let t = Q.getBoundingClientRect();
				Z(e.clientX > t.left + t.width / 2 ? 1 : -1);
			}
			$ = null;
		}
	};
	Q.addEventListener("pointerup", le), Q.addEventListener("pointercancel", le);
	let ue = 0, de = 0;
	e.addEventListener("pointermove", (t) => {
		let n = e.getBoundingClientRect();
		ue = (t.clientX - n.left) / n.width - .5, de = (t.clientY - n.top) / n.height - .5;
	}), e.addEventListener("pointerleave", () => {
		ue = de = 0;
	}), t.ticks.push((e, t) => {
		let n = 1 - Math.exp(-e * 4);
		v.rotation.y += (ue * .22 - v.rotation.y) * n, b.rotation.x += (-.6 + de * .12 - b.rotation.x) * n, v.position.y = C ? 0 : Math.sin(t * .8) * .015;
	}), t.fit = () => {
		t.frame(t.small ? 2.12 : 2.85, t.small ? 1.5 : 1.95), b.position.y = t.small ? 0 : .04;
	}, t.size(), ie(0), e.classList.add("live");
}
var O = [
	["Audience", "#ffd200"],
	["Career desk", "#8a4cc4"],
	["Panel", "#ec121b"],
	["Workshop", "#f57d16"],
	["Social media", "#ec008c"],
	["Host", "#00aeef"]
];
function k(e) {
	let r = w(e, 26);
	if (!r) return;
	let o = window.gsap, l = e.dataset.src, f = e.querySelector(".cap"), p = .5, _ = p * 836 / 512, v = new h();
	r.scene.add(v);
	let b = new h();
	v.add(b);
	let D = document.createElement("canvas");
	D.width = 64, D.height = 256;
	{
		let e = D.getContext("2d");
		e.fillStyle = "#1b2350", e.fillRect(0, 0, 64, 256), e.fillStyle = "rgba(255,255,255,.05)";
		for (let t = 0; t < 256; t += 3) e.fillRect(0, t, 64, 1);
		e.save(), e.translate(32, 128), e.rotate(-Math.PI / 2), e.fillStyle = "#e9e6ff", e.font = "700 30px system-ui,sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText("MEGİ", 0, 1), e.restore();
	}
	let k = new y(D);
	k.colorSpace = g, k.wrapT = s, k.anisotropy = 8;
	let A = new x({
		color: "#c9ccd2",
		metalness: 1,
		roughness: .25
	}), ee = new c({
		color: "#f4f4f2",
		roughness: .6
	}), j = T(256, 418, 18), M = new m(E(p, _, .035), {
		depth: .006,
		bevelEnabled: !1,
		curveSegments: 6
	});
	M.translate(0, 0, -.003);
	let N = O.map(([e, t], a) => {
		let o = new h(), s = new h(), u = new h();
		o.add(s), s.add(u);
		let f = 2.05, m = new c({
			map: k.clone(),
			roughness: .8,
			side: 2
		});
		m.map.repeat.set(1, f / .36), m.map.needsUpdate = !0;
		for (let e of [-1, 1]) {
			let t = new S(new n(.075, f), m);
			t.position.set(e * .07, -2.05 / 2 + .9 - .02, e * .004), t.rotation.z = -e * Math.asin(.14 / f), s.add(t);
		}
		let g = new S(new d(.06, .07, .022), A);
		g.position.y = -1.13, s.add(g);
		let v = new S(new i(.022, .005, 8, 20), A);
		v.position.y = -1.18, u.add(v);
		let y = new h();
		y.position.y = -1.2 - _ / 2, u.add(y), y.add(new S(M, ee));
		let x = new c({
			color: "#f4f4f2",
			roughness: .45,
			alphaMap: j,
			transparent: !0
		}), C = new S(new n(p, _), x);
		C.position.z = .0035;
		let w = new S(new n(p, _), x);
		return w.position.z = -.0035, w.rotation.y = Math.PI, y.add(C, w), r.tex(`${l}card${a}.webp`).then((e) => {
			e && (x.map = e, x.color.set("#fff"), x.needsUpdate = !0);
		}), b.add(o), {
			pivot: o,
			swing: s,
			twist: u,
			card: y,
			hit: [C, w],
			name: e,
			col: t,
			th: 0,
			w: 0,
			ps: 0,
			pw: 0
		};
	}), P = .63;
	N.forEach((e, t) => e.pivot.position.set((t - 2.5) * P, .95 + (t % 2 ? .05 : 0), 0));
	let F = "", I = 0, L = 0;
	r.fit = () => {
		F = r.small ? "pan" : "row", r.frame(r.small ? 1.75 : 4.3, 2.3), v.position.y = .02;
	}, r.size();
	let R = new t(), z = new a(), B = N.flatMap((e) => e.hit.map((t) => (t.userData.c = e, t))), V = 0, H = null, U = null, W = null, G = (e) => {
		e && (f.innerHTML = `<i style="background:${e.col}"></i>${e.name}`);
	};
	e.addEventListener("pointermove", (t) => {
		let n = e.getBoundingClientRect();
		z.set((t.clientX - n.left) / n.width * 2 - 1, -(t.clientY - n.top) / n.height * 2 + 1), V = H == null ? 0 : (t.clientX - H) / Math.max(1, n.width), H = t.clientX, R.setFromCamera(z, r.cam);
		let i = R.intersectObjects(B)[0], a = i && i.object.userData.c;
		a && W == null && (a.w += V * 4, a.pw += V * 6), a !== U && (U = a, a && G(a)), W != null && (L -= (t.clientX - W) / n.width * 1.9, W = t.clientX);
	}), e.addEventListener("pointerleave", () => {
		H = null, U = null;
	}), e.addEventListener("pointerdown", (t) => {
		W = F === "pan" ? t.clientX : null;
		let n = e.getBoundingClientRect();
		z.set((t.clientX - n.left) / n.width * 2 - 1, -(t.clientY - n.top) / n.height * 2 + 1), R.setFromCamera(z, r.cam);
		let i = R.intersectObjects(B)[0];
		if (i && F === "row") {
			let e = i.object.userData.c;
			e.pw += 9, G(e);
		}
	}), addEventListener("pointerup", () => {
		W = null;
	}), r.ticks.push((e, t) => {
		let n = Math.max(1, Math.ceil(e / .008)), r = e / n;
		for (let e = 0; e < n; e++) for (let e of N) e.w += (-6.289295562797695 * Math.sin(e.th) - .9 * e.w) * r, e.th += e.w * r, e.pw += (-6 * e.ps - 1.1 * e.pw) * r, e.ps += e.pw * r;
		if (N.forEach((e, n) => {
			let r = C ? 0 : Math.sin(t * .9 + n * 1.7) * .012;
			e.swing.rotation.z = e.th + r, e.twist.rotation.y = e.ps + r * 4;
		}), F === "pan") {
			L = u.clamp(L, -1.575, 1.575);
			let t = (L - I) * Math.min(1, e * 6);
			I += t, b.position.x = -I, N.forEach((e) => {
				e.w -= t * .6;
			});
			let n = u.clamp(Math.round(I / P + 2.5), 0, 5);
			N[n] !== U && (U = N[n], G(U));
		} else b.position.x = 0;
	}), G(N[2]), L = I = -.5 * P, N.forEach((e, t) => {
		e.pivot.position.y += 2.4, e.th = t % 2 ? -.35 : .35, o.to(e.pivot.position, {
			y: "-=2.4",
			duration: C ? .01 : 1.1,
			delay: .15 + t * .09,
			ease: "power3.out"
		});
	}), e.classList.add("live");
}
export { D as book, k as lanyards };

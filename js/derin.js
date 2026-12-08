import { D as e, M as t, N as n, O as r, P as i, V as a, _ as o, n as s, y as c, z as l } from "./three-BChMJh31.js";
// derin.js
function u(u) {
	let d = document, f = window.gsap, p = window.ScrollTrigger;
	if (matchMedia("(prefers-reduced-motion: reduce)").matches || !f || !p) return !1;
	let m = [...u.querySelectorAll(".card")].map((e) => ({
		href: e.href,
		img: e.querySelector("img"),
		t: e.querySelector("h3").textContent,
		k: e.querySelector(".k").textContent,
		y: (e.querySelector(".y") || {}).textContent || "",
		tag: (e.querySelector(".tag") || {}).textContent || "",
		vt: e.querySelector("img").style.viewTransitionName
	})), h = m.length;
	if (!h) return !1;
	let g = () => innerWidth < 860, _ = d.createElement("canvas");
	_.className = "dpcv";
	let v;
	try {
		v = new s({
			canvas: _,
			antialias: !0,
			alpha: !0,
			powerPreference: "high-performance"
		});
	} catch {
		return !1;
	}
	v.setClearColor(0, 0), v.outputColorSpace = t;
	let y = d.createElement("div");
	y.className = "dpui", y.innerHTML = `<div class="dphd"><span class="dpl">${u.querySelector("h2").textContent}</span><span class="dpn"><b>01</b> / ${String(h).padStart(2, "0")}</span></div>
    <div class="dpft"><div class="dpt"><h3 aria-live="polite"><span></span></h3><p><span class="dpk"></span><span class="dpy"></span></p></div>
    <a class="dpgo" href="#"><span></span><i aria-hidden="true">↗</i></a></div><div class="dpbar"><b></b></div>`;
	let b = d.createElement("div");
	b.className = "dpstick", b.append(_, y), u.prepend(b), u.classList.add("deep-on");
	let ee = d.documentElement.lang === "tr" ? "Projeye git" : "Open project";
	y.querySelector(".dpgo span").textContent = ee;
	let x = new n(), S = new e(35, 1, .1, 80), C = 6.2, w = 2.4, T = () => g() ? 8.6 : 6.1, te = new l(), E = m.map((e, n) => {
		let o = new i({
			vertexShader: "uniform float uBend; uniform vec2 uTilt; varying vec2 vUv;\n    void main(){ vUv=uv; vec3 p=position; float s=sin(uv.x*3.14159);\n      p.z += s*uBend + (uv.x-.5)*uTilt.x + (uv.y-.5)*uTilt.y;\n      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",
			fragmentShader: "uniform sampler2D uTex; uniform float uShift, uAlpha, uDim, uLoaded; uniform vec2 uCover; varying vec2 vUv;\n    void main(){ vec2 uv=(vUv-.5)*uCover+.5;\n      vec3 c; c.r=texture2D(uTex,uv+vec2(uShift,0.)).r; c.g=texture2D(uTex,uv).g; c.b=texture2D(uTex,uv-vec2(uShift,0.)).b;\n      c=mix(vec3(.047,.047,.059),c,uLoaded)*uDim;\n      gl_FragColor=vec4(c,uAlpha);\n      #include <colorspace_fragment>\n    }",
			transparent: !0,
			depthWrite: !0,
			uniforms: {
				uTex: { value: null },
				uBend: { value: 0 },
				uTilt: { value: new a() },
				uShift: { value: 0 },
				uAlpha: { value: 0 },
				uDim: { value: 1 },
				uLoaded: { value: 0 },
				uCover: { value: new a(1, 1) }
			}
		}), s = .8, l = new c(new r(w * s, w, 32, 8), o);
		return l.position.set(0, 0, -n * C), l.renderOrder = h - n, x.add(l), te.load(e.img.currentSrc || e.img.src, (e) => {
			e.colorSpace = t, e.anisotropy = 8, o.uniforms.uTex.value = e;
			let n = e.image.width / e.image.height;
			o.uniforms.uCover.value.set(n > s ? s / n : 1, n > s ? 1 : n / s), f.to(o.uniforms.uLoaded, {
				value: 1,
				duration: .6
			});
		}), {
			m: l,
			mat: o,
			c: e
		};
	}), D = () => E.forEach((e, t) => {
		let n = g();
		e.m.position.x = n ? 0 : (t % 2 ? -.95 : .95) + .55, e.m.position.y = n ? .62 : .06, e.m.rotation.y = n ? 0 : t % 2 ? .1 : -.1;
	}), O = 0, k = 0, A = 0, j = -1, M = null, N = p.create({
		trigger: u,
		start: "top top",
		end: () => "+=" + (h - 1) * innerHeight * .85,
		pin: b,
		pinSpacing: !0,
		anticipatePin: 1,
		invalidateOnRefresh: !0,
		onUpdate: (e) => {
			O = e.progress * (h - 1);
		}
	});
	u._deep = N;
	let P = window.lenisP, ne = (e) => N.start + (N.end - N.start) * e / (h - 1), F = 0, I = !1, L = (e) => {
		let t = ne(Math.max(0, Math.min(h - 1, e)));
		I = !0, setTimeout(() => {
			I = !1;
		}, 900), P ? P.scrollTo(t, {
			duration: .7,
			easing: (e) => 1 - (1 - e) ** 3
		}) : scrollTo({
			top: t,
			behavior: "smooth"
		});
	}, R = () => {
		I || M || (clearTimeout(F), F = setTimeout(() => {
			if (!N.isActive) return;
			let e = Math.round(O);
			Math.abs(O - e) > .02 && L(e);
		}, 160));
	};
	P ? P.on("scroll", R) : addEventListener("scroll", R, { passive: !0 }), addEventListener("keydown", (e) => {
		!N.isActive || e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp" || e.target.closest && e.target.closest("input,textarea") || (e.preventDefault(), L(Math.round(O) + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1)));
	});
	let z = y.querySelector("h3 span"), B = y.querySelector(".dpk"), V = y.querySelector(".dpy"), H = y.querySelector(".dpn b"), U = y.querySelector(".dpgo"), W = y.querySelector(".dpbar b"), re = (e) => {
		if (e === j) return;
		let t = e > j ? 1 : -1;
		j = e;
		let n = m[e];
		U.href = n.href, H.textContent = String(e + 1).padStart(2, "0"), f.killTweensOf([
			z,
			B,
			V
		]), f.to([
			z,
			B,
			V
		], {
			yPercent: -110 * t,
			opacity: 0,
			duration: .22,
			ease: "power2.in",
			onComplete: () => {
				z.textContent = n.t, B.textContent = n.k, V.textContent = n.y, f.fromTo([
					z,
					B,
					V
				], {
					yPercent: 110 * t,
					opacity: 0
				}, {
					yPercent: 0,
					opacity: 1,
					duration: .6,
					ease: "expo.out",
					stagger: .04
				});
			}
		});
	}, G = {
		x: 0,
		y: 0,
		tx: 0,
		ty: 0,
		over: !1
	}, K = (e) => {
		let t = e.m.position.clone(), n = t.clone().add({
			x: -.96,
			y: -1.2,
			z: 0
		}).project(S), r = t.clone().add({
			x: .96,
			y: 1.2,
			z: 0
		}).project(S), i = _.getBoundingClientRect();
		return {
			l: i.left + (n.x + 1) / 2 * i.width,
			r: i.left + (r.x + 1) / 2 * i.width,
			t: i.top + (1 - r.y) / 2 * i.height,
			b: i.top + (1 - n.y) / 2 * i.height
		};
	}, q = (e, t) => {
		if (j < 0) return !1;
		let n = K(E[j]);
		return e > n.l && e < n.r && t > n.t && t < n.b;
	};
	b.addEventListener("pointermove", (e) => {
		let t = _.getBoundingClientRect();
		G.tx = (e.clientX - t.left) / t.width - .5, G.ty = (e.clientY - t.top) / t.height - .5, G.over = e.pointerType === "mouse" && q(e.clientX, e.clientY), b.classList.toggle("hov", G.over);
	}), b.addEventListener("pointerleave", () => {
		G.tx = G.ty = 0, G.over = !1, b.classList.remove("hov");
	});
	let J = (e) => {
		if (M) return;
		let t = E[e], n = m[e];
		if (!t) return;
		M = { p: 0 }, b.classList.add("flying");
		let r = d.createElement("img");
		r.className = "flyov", r.src = n.img.currentSrc || n.img.src, r.alt = "", r.style.viewTransitionName = n.vt, n.img.style.viewTransitionName = "none", d.body.appendChild(r), f.timeline({ onComplete: () => {
			location.href = n.href;
		} }).to(M, {
			p: 1,
			duration: .95,
			ease: "power3.inOut"
		}, 0).to(y, {
			opacity: 0,
			duration: .35
		}, 0).fromTo(r, { opacity: 0 }, {
			opacity: 1,
			duration: .3,
			ease: "power1.out"
		}, .72);
	};
	b.addEventListener("click", (e) => {
		e.target.closest("a") || q(e.clientX, e.clientY) && J(j);
	}), U.addEventListener("click", (e) => {
		e.metaKey || e.ctrlKey || e.shiftKey || (e.preventDefault(), J(j));
	}), addEventListener("pageshow", (e) => {
		e.persisted && (M = null, b.classList.remove("flying"), y.style.opacity = "", d.querySelectorAll(".flyov").forEach((e) => e.remove()), m.forEach((e) => {
			e.img.style.viewTransitionName = e.vt;
		}));
	});
	let Y = () => {
		let e = b.clientWidth, t = b.clientHeight;
		v.setPixelRatio(Math.min(devicePixelRatio, g() ? 1.5 : 2)), v.setSize(e, t, !1), S.aspect = e / t, S.updateProjectionMatrix(), D();
	};
	Y(), addEventListener("resize", Y);
	let X = !1, Z = 0, Q = performance.now();
	new IntersectionObserver((e) => {
		X = e[0].isIntersecting, X && !Z && (Z = requestAnimationFrame($));
	}, { rootMargin: "100px" }).observe(u);
	function $(e) {
		if (Z = 0, !X) return;
		let t = Math.min(.05, (e - Q) / 1e3);
		Q = e;
		let n = k;
		k += (O - k) * (1 - 9e-4 ** t), A = (k - n) / Math.max(t, .001), G.x += (G.tx - G.x) * .08, G.y += (G.ty - G.y) * .08, re(Math.max(0, Math.min(h - 1, Math.round(k))));
		let r = Math.floor(k), i = k - r, a = E[Math.max(0, Math.min(h - 1, r))].m.position, s = E[Math.max(0, Math.min(h - 1, r + 1))].m.position, c = o.lerp(a.x, s.x, i), l = o.lerp(a.y, s.y, i), u = T(), d = -k * C + u, f = c * (g() ? 1 : .42) + G.x * .25, p = l * .5 - G.y * .15;
		if (M) {
			let e = M.p, t = E[j].m.position;
			d = o.lerp(d, t.z + 2.2, e), f = o.lerp(f, t.x, e), p = o.lerp(p, t.y, e);
		}
		S.position.set(f, p, d), S.lookAt(f * .9, p * .9, d - 10);
		let m = o.clamp(-A * .12, -.38, .38), _ = o.clamp(Math.abs(A) * .0016, 0, .0045);
		E.forEach((e, t) => {
			let n = d - e.m.position.z, r = e.mat.uniforms;
			r.uAlpha.value = o.clamp((u + C * 2.2 - n) / (C * 1.6), 0, 1) * o.clamp((n - (u - C * .42)) / (C * .26), 0, 1), r.uDim.value = o.clamp(1.1 - (n - u) / (C * 1.6), .28, 1), r.uBend.value = m, r.uShift.value = _, M && t !== j && (r.uAlpha.value *= 1 - M.p);
			let i = +(t === j && !M);
			r.uTilt.value.set(i * G.x * -.35, i * G.y * .25), e.m.visible = r.uAlpha.value > .001;
		}), W.style.transform = `scaleX(${(k / (h - 1)).toFixed(4)})`, v.render(x, S), Z = requestAnimationFrame($);
	}
	return !0;
}
export { u as derin };

// Three.js is loaded after first paint: it is the heaviest dependency and nothing
// above the fold depends on it to be readable.
const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
let threeScene = null;

// Palette by theme: dark metal voxels at night, light anodized ceramic by day.
const THREE_PALETTES = {
	dark: {
		ambient: 0x1b2230,
		ambientIntensity: 1.5,
		voxel: 0x0e131d,
		metalness: 0.72,
		roughness: 0.24,
		accentEmissive: 0x5c7a12,
		accentEmissiveIntensity: 0.55,
		accentVoxelColor: 0xc8ff3d,
		voxelOpacity: 1,
		wireColor: 0xc8ff3d,
		wireOpacity: 0.16,
		particleColor: 0xc8ff3d,
		particleOpacity: 0.45,
		particleSize: 0.085,
		limeIntensity: 30,
		cyanIntensity: 24,
		rimIntensity: 1,
	},
	light: {
		ambient: 0xf4f7fb,
		ambientIntensity: 2.2,
		voxel: 0xe3e9f0,
		metalness: 0.05,
		roughness: 0.58,
		accentEmissive: 0x5a8214,
		accentEmissiveIntensity: 0.14,
		// Olive engraving instead of lime. Particles are sized and weighted to
		// read as small olive squares; the wire stays a soft, fine line.
		// The canvas itself is fully opaque (see the light theme CSS).
		accentVoxelColor: 0xa6d82a,
		voxelOpacity: 0.55,
		wireColor: 0x345800,
		wireOpacity: 0.36,
		particleColor: 0x5a8214,
		particleOpacity: 0.62,
		particleSize: 0.105,
		limeIntensity: 8,
		cyanIntensity: 6,
		rimIntensity: 0.55,
	},
};

const siteHeader = document.querySelector("#site-header");
const scrollProgress = document.querySelector("#scroll-progress");
const menuToggle = document.querySelector("#menu-toggle");
const navPanel = document.querySelector("#nav-panel");
const navClose = document.querySelector("#nav-close");
const desktopNav = document.querySelector("#desktop-nav");
const desktopNavHover = document.querySelector("#desktop-nav-hover");
const desktopNavOverlay = document.querySelector("#desktop-nav-overlay");
const desktopNavLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
const lightbox = document.querySelector("#lightbox");
const lightboxClose = document.querySelector("#lightbox-close");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxCaption = document.querySelector("#lightbox-caption");
const mediaTriggers = document.querySelectorAll(".media-trigger");
const ambientVideos = document.querySelectorAll(".ambient-video");

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let prefersReducedMotion = reducedMotionQuery.matches;

// =========================================================
// 0a. Theme (light / dark) - dark stays the default
// =========================================================
const THEME_KEY = "portfolio-theme";
const systemLightQuery = window.matchMedia("(prefers-color-scheme: light)");
const themeToggle = document.querySelector("#theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const THEME_META_COLOR = { dark: "#050608", light: "#EFF2F5" };
const THEME_LABELS = {
	pt: { toLight: "Ativar tema claro", toDark: "Ativar tema escuro" },
	en: { toLight: "Switch to light theme", toDark: "Switch to dark theme" },
};

const currentTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

const paintThemeToggle = () => {
	const theme = currentTheme();
	const lang = document.documentElement.dataset.uiLang === "en" ? "en" : "pt";
	const label = theme === "light" ? THEME_LABELS[lang].toDark : THEME_LABELS[lang].toLight;
	if (!themeToggle) return;
	themeToggle.setAttribute("aria-label", label);
	themeToggle.setAttribute("title", label);
	themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
};

const applyTheme = (theme, { persist = true } = {}) => {
	const next = theme === "light" ? "light" : "dark";
	document.documentElement.dataset.theme = next;
	if (themeMeta) themeMeta.setAttribute("content", THEME_META_COLOR[next]);
	if (persist) {
		try {
			localStorage.setItem(THEME_KEY, next);
		} catch {
			/* private mode can block storage; the page still switches */
		}
	}
	paintThemeToggle();
	document.dispatchEvent(new CustomEvent("uitheme", { detail: { theme: next } }));
};

themeToggle?.addEventListener("click", () => {
	applyTheme(currentTheme() === "light" ? "dark" : "light");
});

systemLightQuery.addEventListener?.("change", (event) => {
	let saved = null;
	try {
		saved = localStorage.getItem(THEME_KEY);
	} catch {
		/* ignore */
	}
	if (saved === "light" || saved === "dark") return;
	applyTheme(event.matches ? "light" : "dark", { persist: false });
});

document.addEventListener("uilang", paintThemeToggle);
paintThemeToggle();


// =========================================================
// 0. Lenis Smooth Scroll + GSAP ScrollTrigger Sync
// =========================================================
let lenis = null;
let lenisTicker = null;
let lenisRafId = null;
const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

if (hasGsap) {
	window.gsap.registerPlugin(window.ScrollTrigger);
}

const stopLenis = () => {
	if (lenisTicker && hasGsap) {
		window.gsap.ticker.remove(lenisTicker);
		lenisTicker = null;
	}
	if (lenisRafId !== null) {
		cancelAnimationFrame(lenisRafId);
		lenisRafId = null;
	}
	if (lenis) {
		lenis.destroy();
		lenis = null;
	}
};

const startLenis = () => {
	if (lenis || prefersReducedMotion || typeof window.Lenis === "undefined") return;
	lenis = new window.Lenis({
		duration: 1.05,
		easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
		smoothWheel: true,
		touchMultiplier: 1.4,
	});

	if (hasGsap) {
		lenis.on("scroll", window.ScrollTrigger.update);
		lenisTicker = (time) => {
			lenis?.raf(time * 1000);
		};
		window.gsap.ticker.add(lenisTicker);
		window.gsap.ticker.lagSmoothing(0);
	} else {
		const rafLenis = (time) => {
			if (!lenis) return;
			lenis.raf(time);
			lenisRafId = requestAnimationFrame(rafLenis);
		};
		lenisRafId = requestAnimationFrame(rafLenis);
	}
};

startLenis();

// Smooth anchor navigation via Lenis (or native fallback)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
	anchor.addEventListener("click", (event) => {
		const id = anchor.getAttribute("href");
		if (!id || id === "#") return;
		const target = document.querySelector(id);
		if (!target) return;

		if (navPanel?.open && navPanel.contains(anchor)) {
			closeNav(false);
		}

		if (lenis) {
			event.preventDefault();
			lenis.start();
			lenis.scrollTo(target, { offset: -88, force: true });
		}
	});
});

// =========================================================
// 1. Three.js 3D Voxel / Pixel-Art Scene (cohesive with pixel-art videos)
// =========================================================
const initThreeScene = async () => {
	const canvas = document.querySelector("#shader-canvas");
	if (!canvas) return null;

	let THREE;
	try {
		THREE = await import(THREE_URL);
	} catch {
		return null;
	}

	let renderer;
	try {
		renderer = new THREE.WebGLRenderer({
			canvas,
			antialias: true,
			alpha: true,
			powerPreference: "high-performance",
		});
	} catch {
		return;
	}

	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
	renderer.setSize(window.innerWidth, window.innerHeight);

	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 100);
	camera.position.set(0, 0, 8.8);

	// Crisp arcade-studio lighting: chartreuse-lime + cyber-cyan + rim
	const ambientLight = new THREE.AmbientLight(0x1b2230, 1.5);
	scene.add(ambientLight);

	const limeLight = new THREE.PointLight(0xc8ff3d, 30, 26);
	limeLight.position.set(4.5, 3.0, 5.2);
	scene.add(limeLight);

	const cyanLight = new THREE.PointLight(0x4ce0ff, 24, 26);
	cyanLight.position.set(-4.8, -2.5, 4.5);
	scene.add(cyanLight);

	const rimLight = new THREE.DirectionalLight(0xffffff, 1.0);
	rimLight.position.set(0, 5, -4);
	scene.add(rimLight);

	// Floating 3D Voxel Cluster (pixel-art blocks in 3D space)
	const voxelGroup = new THREE.Group();
	voxelGroup.position.set(2.2, 0.1, -1.2);
	scene.add(voxelGroup);

	const voxelSpecs = [];
	const gridRange = 2;
	const spacing = 0.62;

	for (let x = -gridRange; x <= gridRange; x++) {
		for (let y = -gridRange; y <= gridRange; y++) {
			for (let z = -gridRange; z <= gridRange; z++) {
				const dist = Math.abs(x) + Math.abs(y) + Math.abs(z);
				// Sculpt a stepped 3D pixel diamond/cluster with airy gaps
				if (dist <= 3 && (dist === 0 || ((x * 7 + y * 13 + z * 17) & 3) !== 0)) {
					voxelSpecs.push({
						bx: x * spacing,
						by: y * spacing,
						bz: z * spacing,
						phase: x * 0.9 + y * 1.1 + z * 0.7,
						scale: dist === 0 ? 1.05 : dist === 3 ? 0.62 : 0.84,
						isAccent: dist === 3 && ((x + y + z) & 1) === 0,
					});
				}
			}
		}
	}

	const boxGeo = new THREE.BoxGeometry(0.46, 0.46, 0.46);
	const darkVoxelMat = new THREE.MeshStandardMaterial({
		color: 0x0e131d,
		metalness: 0.72,
		roughness: 0.24,
	});
	const accentVoxelMat = new THREE.MeshStandardMaterial({
		color: 0xc8ff3d,
		emissive: 0x5c7a12,
		emissiveIntensity: 0.55,
		metalness: 0.35,
		roughness: 0.28,
	});

	const voxels = voxelSpecs.map((spec) => {
		const mesh = new THREE.Mesh(boxGeo, spec.isAccent ? accentVoxelMat : darkVoxelMat);
		mesh.position.set(spec.bx, spec.by, spec.bz);
		mesh.scale.setScalar(spec.scale);
		voxelGroup.add(mesh);
		return { mesh, spec };
	});

	// Outer stepped wireframe bounding cube for retro-3D framing
	const outerCube = new THREE.LineSegments(
		new THREE.EdgesGeometry(new THREE.BoxGeometry(3.8, 3.8, 3.8)),
		new THREE.LineBasicMaterial({ color: 0xc8ff3d, transparent: true, opacity: 0.16 }),
	);
	voxelGroup.add(outerCube);

	// Dust in a volume around the cluster pivot, so sizeAttenuation can
	// change the square with depth. A point does not have to miss the copy at
	// every angle: syncParticles parks it off-screen only on the frames it
	// would cross the copy, the portrait or the header, then puts it back.
	// The boxes are read on load, resize and a throttled scroll. The frame
	// only compares that cache. On a phone the copy spans the width, so the
	// cloud stays a short still row in the gap, with depth along the same ray.
	await document.fonts.ready;
	const guardStyle = document.createElement("style");
	guardStyle.textContent = ".hero, .hero * { animation: none !important; }";
	document.head.appendChild(guardStyle);
	void document.body.offsetWidth;

	let particleSeed = 0x2f6e2b1;
	const particleRand = () => {
		particleSeed = (particleSeed + 0x6d2b79f5) | 0;
		let t = Math.imul(particleSeed ^ (particleSeed >>> 15), 1 | particleSeed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	camera.updateProjectionMatrix();
	camera.updateMatrixWorld(true);
	const isNarrow = window.innerWidth < 960;
	const particleCount = isNarrow ? 8 : 70;
	const pivot = isNarrow
		? new THREE.Vector3(0, 1.45, -1.8)
		: new THREE.Vector3(2.4, 0, -1.8);
	const COPY = ".eyebrow, h1, .hero-lead, .hero-description, .hero-buttons";
	const EXTRAS = ".status-pill, .avatar-ring, .logo, #desktop-nav, #theme-toggle, #lang-toggle, #menu-toggle, #site-header";
	const measureGuards = () => {
		let left = Infinity;
		let top = Infinity;
		let right = -Infinity;
		let bottom = -Infinity;
		let any = false;
		document.querySelectorAll(COPY).forEach((el) => {
			const r = el.getBoundingClientRect();
			if (r.width <= 0 || r.height <= 0) return;
			any = true;
			left = Math.min(left, r.left);
			top = Math.min(top, r.top);
			right = Math.max(right, r.right);
			bottom = Math.max(bottom, r.bottom);
		});
		const extras = [];
		document.querySelectorAll(EXTRAS).forEach((el) => {
			const r = el.getBoundingClientRect();
			if (r.width > 0 && r.height > 0) extras.push(r);
		});
		return { column: any ? { left, top, right, bottom } : null, extras };
	};
	const hitsProtected = (px, py, guards) => {
		const m = 12;
		const column = guards.column;
		if (
			column &&
			px > column.left - m &&
			px < column.right + m &&
			py > column.top - m &&
			py < column.bottom + m
		) {
			return true;
		}
		return guards.extras.some(
			(r) => px > r.left - m && px < r.right + m && py > r.top - m && py < r.bottom + m,
		);
	};
	const frozenGuards = measureGuards();
	guardStyle.remove();

	const probe = new THREE.Object3D();
	probe.position.copy(pivot);
	probe.rotation.order = "YXZ";
	const localPoint = new THREE.Vector3();
	const worldPoint = new THREE.Vector3();
	const ndcPoint = new THREE.Vector3();
	const projectPoint = (lx, ly, lz) => {
		probe.updateMatrixWorld(true);
		worldPoint.copy(localPoint.set(lx, ly, lz)).applyMatrix4(probe.matrixWorld);
		ndcPoint.copy(worldPoint).project(camera);
		return ndcPoint;
	};
	const onScreen = (point) => {
		if (point.z <= -1 || point.z >= 1) return false;
		const px = (point.x * 0.5 + 0.5) * window.innerWidth;
		const py = (-point.y * 0.5 + 0.5) * window.innerHeight;
		return px >= 8 && px <= window.innerWidth - 8 && py >= 8 && py <= window.innerHeight - 8;
	};
	const screenOf = (point) => ({
		px: (point.x * 0.5 + 0.5) * window.innerWidth,
		py: (-point.y * 0.5 + 0.5) * window.innerHeight,
	});
	const poseOk = (lx, ly, lz) => {
		const point = projectPoint(lx, ly, lz);
		if (!onScreen(point)) return false;
		const { px, py } = screenOf(point);
		return !hitsProtected(px, py, frozenGuards);
	};
	const approved = [];
	if (isNarrow) {
		// The copy sits under the portrait and spans the width, so the dust
		// cannot turn. Each point stays on a ray through the gap under the
		// badge, with its own depth, and the cluster keeps turning.
		probe.rotation.set(0, 0, 0);
		const columnTop = frozenGuards.column ? frozenGuards.column.top : window.innerHeight * 0.55;
		let ceiling = 72;
		for (const rect of frozenGuards.extras) {
			if (rect.bottom + 12 < columnTop) ceiling = Math.max(ceiling, rect.bottom + 12);
		}
		const floor = columnTop - 12;
		const py = (ceiling + floor) / 2;
		const origin = camera.position;
		for (let i = 0; i < particleCount; i += 1) {
			const px = 22 + ((i + 0.5) / particleCount) * (window.innerWidth - 44);
			const ndc = new THREE.Vector3((px / window.innerWidth) * 2 - 1, -(py / window.innerHeight) * 2 + 1, 0.5);
			const aimed = ndc.unproject(camera);
			const dirZ = aimed.z - origin.z;
			if (dirZ === 0) continue;
			// Same screen pixel, a little nearer and farther than the cluster.
			// Biased back so the nearest square stays about the size that
			// already cleared the copy.
			const lz = -1.6 + particleRand() * 2.2;
			const travel = (pivot.z + lz - origin.z) / dirZ;
			const lx = origin.x + (aimed.x - origin.x) * travel - pivot.x;
			const ly = origin.y + (aimed.y - origin.y) * travel - pivot.y;
			if (!poseOk(lx, ly, lz)) continue;
			approved.push(lx, ly, lz);
		}
	} else {
		// A volume around the cluster, not two flat rings. Each point keeps
		// its own depth so the square changes size. It only has to be clear
		// of the copy at rest: once the cloud turns, syncParticles hides a
		// point for the frames it would cross the copy, then brings it back.
		probe.rotation.set(0, 0, 0);
		const origin = camera.position;
		const center = projectPoint(0, 0, 0);
		const cx = (center.x * 0.5 + 0.5) * window.innerWidth;
		const cy = (-center.y * 0.5 + 0.5) * window.innerHeight;
		const placed = [];
		const pushRay = (px, py, lz) => {
			const ndc = new THREE.Vector3(
				(px / window.innerWidth) * 2 - 1,
				-(py / window.innerHeight) * 2 + 1,
				0.5,
			);
			const aimed = ndc.unproject(camera);
			const dirZ = aimed.z - origin.z;
			if (dirZ === 0) return false;
			const travel = (pivot.z + lz - origin.z) / dirZ;
			const lx = origin.x + (aimed.x - origin.x) * travel - pivot.x;
			const ly = origin.y + (aimed.y - origin.y) * travel - pivot.y;
			if (!poseOk(lx, ly, lz)) return false;
			for (const spot of placed) {
				const dx = spot.px - px;
				const dy = spot.py - py;
				if (dx * dx + dy * dy < 16 * 16) return false;
			}
			approved.push(lx, ly, lz);
			placed.push({ px, py });
			return true;
		};
		let attempts = 0;
		while (approved.length / 3 < particleCount && attempts < 8000) {
			attempts += 1;
			const wide = particleRand() < 0.28;
			const spreadX = wide ? window.innerWidth * 0.48 : Math.min(460, window.innerWidth * 0.36);
			const spreadY = wide ? window.innerHeight * 0.48 : Math.min(420, window.innerHeight * 0.44);
			const px = Math.min(window.innerWidth - 16, Math.max(16, cx + (particleRand() - 0.5) * 2 * spreadX));
			const py = Math.min(window.innerHeight - 16, Math.max(16, cy + (particleRand() - 0.5) * 2 * spreadY));
			if (hitsProtected(px, py, frozenGuards)) continue;
			// About ±4.5 around a point just behind the cluster: far squares
			// stay small, near ones grow, none reach the camera.
			const lz = (particleRand() - 0.5) * 9 - 1.2;
			pushRay(px, py, lz);
		}
		while (approved.length / 3 < particleCount) {
			approved.push(
				(particleRand() - 0.5) * 8,
				(particleRand() - 0.5) * 8,
				(particleRand() - 0.5) * 10 - 1,
			);
		}
	}
	const positions = new Float32Array(Math.max(approved.length, 3));
	if (approved.length > 0) positions.set(approved);
	const particleGeo = new THREE.BufferGeometry();
	particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
	if (approved.length === 0) particleGeo.setDrawRange(0, 0);
	const particleMat = new THREE.PointsMaterial({
		color: 0xc8ff3d,
		size: 0.085,
		sizeAttenuation: true,
		transparent: true,
		opacity: 0.45,
		depthWrite: false,
		// The cube edge shares this canvas. Depth-testing the dust lets that
		// edge erase a square whenever they cross, so the count flickers.
		// The page copy is HTML above the canvas and is unaffected.
		depthTest: false,
	});
	const particles = new THREE.Points(particleGeo, particleMat);
	particles.position.copy(pivot);
	particles.rotation.order = "YXZ";
	particles.renderOrder = 2;
	particles.frustumCulled = false;
	scene.add(particles);
	canvas.dataset.particleCount = String(approved.length / 3);
	let depthMin = Infinity;
	let depthMax = -Infinity;
	for (let i = 2; i < approved.length; i += 3) {
		depthMin = Math.min(depthMin, approved[i]);
		depthMax = Math.max(depthMax, approved[i]);
	}
	if (!Number.isFinite(depthMin)) {
		depthMin = 0;
		depthMax = 0;
	}
	canvas.dataset.particleDepth = `${depthMin.toFixed(2)}..${depthMax.toFixed(2)}`;

	const basePositions = Float32Array.from(approved);
	const positionAttr = particleGeo.getAttribute("position");
	let cachedGuards = measureGuards();
	const syncParticles = () => {
		const guards = cachedGuards;
		const count = basePositions.length / 3;
		particles.updateMatrixWorld(true);
		let changed = false;
		for (let i = 0; i < count; i += 1) {
			const lx = basePositions[i * 3];
			const ly = basePositions[i * 3 + 1];
			const lz = basePositions[i * 3 + 2];
			worldPoint.set(lx, ly, lz).applyMatrix4(particles.matrixWorld);
			ndcPoint.copy(worldPoint).project(camera);
			const { px, py } = screenOf(ndcPoint);
			const blocked = !onScreen(ndcPoint) || hitsProtected(px, py, guards);
			const nx = blocked ? 0 : lx;
			const ny = blocked ? 80 : ly;
			const nz = blocked ? 0 : lz;
			if (positionAttr.getX(i) !== nx || positionAttr.getY(i) !== ny || positionAttr.getZ(i) !== nz) {
				positionAttr.setXYZ(i, nx, ny, nz);
				changed = true;
			}
		}
		if (changed) positionAttr.needsUpdate = true;
	};
	const refreshGuards = () => {
		cachedGuards = measureGuards();
		if (prefersReducedMotion || document.hidden) {
			syncParticles();
			renderer.render(scene, camera);
		}
	};
	let lastGuardMeasure = 0;
	let guardTimer = 0;
	const scheduleGuardRefresh = () => {
		const now = performance.now();
		const wait = 100 - (now - lastGuardMeasure);
		if (wait <= 0) {
			lastGuardMeasure = now;
			refreshGuards();
			return;
		}
		if (guardTimer) return;
		guardTimer = window.setTimeout(() => {
			guardTimer = 0;
			lastGuardMeasure = performance.now();
			refreshGuards();
		}, wait);
	};
	window.addEventListener("scroll", scheduleGuardRefresh, { passive: true });
	const renderScene = () => {
		if (window.innerWidth < 960) {
			particles.rotation.y = 0;
			particles.rotation.x = 0;
		}
		syncParticles();
		renderer.render(scene, camera);
	};

	const applySceneTheme = (theme) => {
		const palette = THREE_PALETTES[theme] || THREE_PALETTES.dark;
		canvas.dataset.sceneTheme = palette === THREE_PALETTES.light ? "light" : "dark";
		ambientLight.color.setHex(palette.ambient);
		ambientLight.intensity = palette.ambientIntensity;
		darkVoxelMat.color.setHex(palette.voxel);
		darkVoxelMat.metalness = palette.metalness;
		darkVoxelMat.roughness = palette.roughness;
		darkVoxelMat.opacity = palette.voxelOpacity;
		darkVoxelMat.transparent = palette.voxelOpacity < 1;
		// Transparent voxels must still write depth, otherwise the cluster's
		// back faces show through the front ones.
		darkVoxelMat.depthWrite = true;
		darkVoxelMat.needsUpdate = true;
		accentVoxelMat.color.setHex(palette.accentVoxelColor);
		accentVoxelMat.emissive.setHex(palette.accentEmissive);
		accentVoxelMat.emissiveIntensity = palette.accentEmissiveIntensity;
		accentVoxelMat.opacity = palette.voxelOpacity;
		accentVoxelMat.transparent = palette.voxelOpacity < 1;
		accentVoxelMat.depthWrite = true;
		accentVoxelMat.needsUpdate = true;
		limeLight.intensity = palette.limeIntensity;
		cyanLight.intensity = palette.cyanIntensity;
		rimLight.intensity = palette.rimIntensity;
		outerCube.material.color.setHex(palette.wireColor);
		outerCube.material.opacity = palette.wireOpacity;
		outerCube.material.needsUpdate = true;
		particleMat.color.setHex(palette.particleColor);
		particleMat.opacity = palette.particleOpacity;
		particleMat.size = palette.particleSize;
		particleMat.needsUpdate = true;
		// Materials changed: repaint the current frame so the detail colors
		// switch together with the theme, even with reduced motion.
		renderScene();
	};

	let targetMouseX = 0;
	let targetMouseY = 0;
	let mouseX = 0;
	let mouseY = 0;
	let rafId = null;
	let loopArmed = false;
	const clock = new THREE.Clock();

	window.addEventListener(
		"pointermove",
		(event) => {
			if (event.pointerType === "touch") return;
			targetMouseX = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
			targetMouseY = -((event.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
		},
		{ passive: true },
	);

	window.addEventListener(
		"resize",
		() => {
			camera.aspect = window.innerWidth / window.innerHeight;
			camera.updateProjectionMatrix();
			renderer.setSize(window.innerWidth, window.innerHeight);
			voxelGroup.position.x = window.innerWidth < 960 ? 0 : 2.2;
			refreshGuards();
		},
		{ passive: true },
	);
	voxelGroup.position.x = window.innerWidth < 960 ? 0 : 2.2;

	const paintFrame = () => {
		const t = clock.getElapsedTime();
		const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
		const scrollNorm = window.scrollY / docH;

		mouseX += (targetMouseX - mouseX) * 0.055;
		mouseY += (targetMouseY - mouseY) * 0.055;

		voxelGroup.rotation.x = 0.35 + t * 0.14 + scrollNorm * Math.PI * 1.1 + mouseY * 0.32;
		voxelGroup.rotation.y = 0.55 + t * 0.19 + scrollNorm * Math.PI * 1.5 + mouseX * 0.42;

		// Subtle breathing expansion on scroll + individual voxel bobbing
		const spread = 1 + Math.sin(scrollNorm * Math.PI) * 0.18;
		for (const { mesh, spec } of voxels) {
			const bob = Math.sin(t * 1.4 + spec.phase) * 0.055;
			mesh.position.set(spec.bx * spread, spec.by * spread + bob, spec.bz * spread);
		}

		const baseX = window.innerWidth < 960 ? 0 : 2.2 - Math.sin(scrollNorm * Math.PI) * 3.4;
		voxelGroup.position.x += (baseX - voxelGroup.position.x) * 0.06;
		voxelGroup.position.y = Math.sin(t * 0.65) * 0.18 - scrollNorm * 0.7;

		particles.rotation.y = t * 0.02 + mouseX * 0.08;
		particles.rotation.x = window.innerWidth < 960 ? 0 : mouseY * 0.05;

		limeLight.position.x = 3.5 + mouseX * 2.8;
		limeLight.position.y = 2.5 + mouseY * 2.2;

		renderScene();
	};

	const stopLoop = () => {
		loopArmed = false;
		if (rafId !== null) {
			cancelAnimationFrame(rafId);
			rafId = null;
		}
	};

	// loopArmed is cleared at the start of each tick, so a theme change
	// or a thrown frame cannot leave a spent id blocking the next one.
	const scheduleLoop = () => {
		if (loopArmed || prefersReducedMotion || document.hidden) return;
		loopArmed = true;
		rafId = requestAnimationFrame(tick);
	};

	const tick = () => {
		rafId = null;
		loopArmed = false;
		try {
			paintFrame();
		} finally {
			if (!prefersReducedMotion && !document.hidden) scheduleLoop();
		}
	};

	const showTheme = (theme) => {
		applySceneTheme(theme);
		if (prefersReducedMotion || document.hidden) {
			stopLoop();
			// One still frame, now and on the next animation frame. A render
			// outside the frame can stay off-screen, and this callback does
			// not ask for another, so reduced motion keeps the cluster still.
			const paintStill = () => {
				if (!prefersReducedMotion && !document.hidden) return;
				renderScene();
			};
			paintStill();
			requestAnimationFrame(paintStill);
			return;
		}
		scheduleLoop();
	};

	document.addEventListener("uitheme", (event) => {
		showTheme(event.detail?.theme === "light" ? "light" : "dark");
	});

	document.addEventListener("visibilitychange", () => {
		if (document.hidden) stopLoop();
		else showTheme(currentTheme());
	});

	window.addEventListener("pageshow", () => {
		if (!document.hidden) showTheme(currentTheme());
	});

	showTheme(currentTheme());
	return {
		syncReducedMotion: () => {
			showTheme(currentTheme());
		},
	};
};

const scheduleThreeScene = () => {
	if ("requestIdleCallback" in window) {
		window.requestIdleCallback(
			() => {
				initThreeScene().then((scene) => {
					threeScene = scene;
				});
			},
			{ timeout: 2500 },
		);
	} else {
		setTimeout(() => {
			initThreeScene().then((scene) => {
				threeScene = scene;
			});
		}, 250);
	}
};

scheduleThreeScene();

// =========================================================
// 2. Ambient Video Performance Guard (play only when visible)
// =========================================================
let videoObserver = null;

const syncAmbientVideos = () => {
	if (ambientVideos.length === 0) return;
	if (videoObserver) {
		videoObserver.disconnect();
		videoObserver = null;
	}
	if (prefersReducedMotion) {
		ambientVideos.forEach((video) => video.pause());
		return;
	}

	const startVideo = (video) => {
		if (video.dataset.src) {
			video.src = video.dataset.src;
			video.removeAttribute("data-src");
			video.load();
		}
		video.play().catch(() => {});
	};

	if ("IntersectionObserver" in window) {
		videoObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const video = entry.target;
					if (entry.isIntersecting) startVideo(video);
					else video.pause();
				});
			},
			{ rootMargin: "200px 0px", threshold: 0.05 },
		);
		ambientVideos.forEach((video) => videoObserver.observe(video));
	} else {
		ambientVideos.forEach(startVideo);
	}
};

syncAmbientVideos();

// =========================================================
// 3. Mobile Navigation Drawer (<dialog> + Swipe-to-Dismiss)
// =========================================================
const isOutsideRect = (event, el) => {
	const r = el.getBoundingClientRect();
	return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
};

let returnFocusToMenuToggle = true;

const openNav = () => {
	if (!navPanel || !menuToggle || navPanel.open) return;
	navPanel.classList.remove("is-dragging");
	navPanel.style.transform = "";
	returnFocusToMenuToggle = true;
	navPanel.showModal();
	menuToggle.classList.add("active");
	menuToggle.setAttribute("aria-expanded", "true");
	lenis?.stop();
	navClose?.focus();
};

const closeNav = (restoreFocus = true) => {
	if (!navPanel || !navPanel.open) return;
	returnFocusToMenuToggle = restoreFocus;
	navPanel.close();
	if (lenis) lenis.start();
	else if (!lightbox?.open) startLenis();
};

navPanel?.addEventListener("close", () => {
	navPanel.classList.remove("is-dragging");
	navPanel.style.transform = "";
	menuToggle?.classList.remove("active");
	menuToggle?.setAttribute("aria-expanded", "false");
	if (lenis) lenis.start();
	else if (!lightbox?.open) startLenis();
	if (returnFocusToMenuToggle) {
		menuToggle?.focus();
	}
	returnFocusToMenuToggle = true;
});

menuToggle?.addEventListener("click", () => {
	if (navPanel?.open) closeNav(true);
	else openNav();
});

navClose?.addEventListener("click", () => closeNav(true));

navPanel?.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", () => closeNav(false));
});

if (navPanel) {
	let navPressedOutside = null;
	let activePointerId = null;
	let isDragging = false;
	let startX = 0;
	let startY = 0;
	let lastDeltaX = 0;
	let dragStartTime = 0;

	navPanel.addEventListener("pointerdown", (event) => {
		if (!navPanel.open) return;
		navPressedOutside = isOutsideRect(event, navPanel);
		if (navPressedOutside || activePointerId !== null || event.button > 0) return;
		activePointerId = event.pointerId;
		isDragging = false;
		startX = event.clientX;
		startY = event.clientY;
		lastDeltaX = 0;
		dragStartTime = performance.now();
	});

	navPanel.addEventListener("click", (event) => {
		const outside =
			navPressedOutside !== null
				? navPressedOutside && isOutsideRect(event, navPanel)
				: isOutsideRect(event, navPanel);
		navPressedOutside = null;
		if (event.target === navPanel && outside) {
			closeNav(true);
		}
	});

	navPanel.addEventListener("pointermove", (event) => {
		if (event.pointerId !== activePointerId) return;
		const dx = event.clientX - startX;
		const dy = event.clientY - startY;

		if (!isDragging) {
			if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
				activePointerId = null;
				return;
			}
			if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.15) {
				isDragging = true;
				navPanel.setPointerCapture(event.pointerId);
				navPanel.classList.add("is-dragging");
			} else {
				return;
			}
		}

		lastDeltaX = dx;
		const dampedX = dx < 0 ? -Math.pow(Math.abs(dx), 0.65) : dx;
		navPanel.style.transform = `translateX(${dampedX.toFixed(1)}px)`;
	});

	const finishDrawerGesture = (event) => {
		if (event.pointerId !== activePointerId) return;
		const wasDragging = isDragging;
		activePointerId = null;
		isDragging = false;
		if (!wasDragging) return;

		const elapsed = Math.max(1, performance.now() - dragStartTime);
		const velocity = lastDeltaX / elapsed;
		if (lastDeltaX >= 90 || velocity > 0.11) {
			closeNav(true);
		} else {
			navPanel.classList.remove("is-dragging");
			navPanel.style.transform = "";
		}
	};

	navPanel.addEventListener("pointerup", finishDrawerGesture);
	navPanel.addEventListener("pointercancel", finishDrawerGesture);
}

// =========================================================
// 4. Dual-Layer clip-path Navbar + Instant-Origin Hover Pill
// =========================================================
let activeNavLink = null;
let navScrollLockTimer = null;
let isNavScrollLocked = false;

const computeInsetClip = (referenceEl, targetEl) => {
	const refRect = referenceEl.getBoundingClientRect();
	const targetRect = targetEl.getBoundingClientRect();
	if (refRect.width === 0 || refRect.height === 0) return null;

	const top = Math.max(0, targetRect.top - refRect.top);
	const left = Math.max(0, targetRect.left - refRect.left);
	const right = Math.max(0, refRect.right - targetRect.right);
	const bottom = Math.max(0, refRect.bottom - targetRect.bottom);

	return `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round 999px)`;
};

const syncNavClip = (link) => {
	if (!desktopNav || !desktopNavOverlay) return;
	if (!link) {
		desktopNav.classList.remove("has-indicator");
		return;
	}

	const wasHidden = !desktopNav.classList.contains("has-indicator");
	const clip = computeInsetClip(desktopNavOverlay, link);
	if (!clip) return;

	if (wasHidden) desktopNavOverlay.dataset.instant = "true";
	desktopNavOverlay.style.clipPath = clip;
	desktopNav.classList.add("has-indicator");

	if (wasHidden) {
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				delete desktopNavOverlay.dataset.instant;
			});
		});
	}
};

const setActiveNav = (targetLink) => {
	if (activeNavLink === targetLink) return;
	activeNavLink = targetLink;
	desktopNavLinks.forEach((l) => l.classList.toggle("is-active", l === targetLink));
	syncNavClip(targetLink);
};

if (desktopNav && desktopNavHover && desktopNavLinks.length > 0) {
	desktopNavLinks.forEach((link) => {
		link.addEventListener("pointerenter", (event) => {
			if (event.pointerType === "touch") return;
			const wasHidden = desktopNavHover.dataset.visible !== "true";
			const clip = computeInsetClip(desktopNavHover, link);
			if (!clip) return;

			if (wasHidden) desktopNavHover.dataset.instant = "true";
			desktopNavHover.style.clipPath = clip;
			desktopNavHover.dataset.visible = "true";

			if (wasHidden) {
				requestAnimationFrame(() => {
					requestAnimationFrame(() => {
						delete desktopNavHover.dataset.instant;
					});
				});
			}
		});
	});

	desktopNav.addEventListener("pointerleave", () => {
		desktopNavHover.dataset.visible = "false";
	});
}

const lockNavObserverBriefly = () => {
	isNavScrollLocked = true;
	clearTimeout(navScrollLockTimer);
	navScrollLockTimer = setTimeout(() => {
		isNavScrollLocked = false;
	}, 950);
};

if ("IntersectionObserver" in window && desktopNavLinks.length > 0) {
	const sectionMap = new Map();
	desktopNavLinks.forEach((link) => {
		const id = link.getAttribute("href");
		const section = id ? document.querySelector(id) : null;
		if (section) sectionMap.set(section, link);

		link.addEventListener("click", () => {
			lockNavObserverBriefly();
			setActiveNav(link);
		});
	});

	const navObserver = new IntersectionObserver(
		(entries) => {
			if (isNavScrollLocked) return;
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					const matched = sectionMap.get(entry.target);
					if (matched) setActiveNav(matched);
				}
			});
		},
		{ rootMargin: "-30% 0px -56% 0px", threshold: 0 },
	);

	sectionMap.forEach((_, section) => navObserver.observe(section));

	const heroSection = document.querySelector("#hero");
	if (heroSection) {
		const heroObserver = new IntersectionObserver(
			(entries) => {
				if (!isNavScrollLocked && entries[0]?.isIntersecting) {
					setActiveNav(null);
				}
			},
			{ threshold: 0.55 },
		);
		heroObserver.observe(heroSection);
	}

	window.addEventListener(
		"resize",
		() => {
			if (activeNavLink) syncNavClip(activeNavLink);
		},
		{ passive: true },
	);
}

// =========================================================
// 5. Sticky Header Chrome + Linear Scroll Progress Bar
// =========================================================
const updateScrollChrome = () => {
	const scrollTop = window.scrollY;
	const docHeight = document.documentElement.scrollHeight - window.innerHeight;
	const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

	if (siteHeader) siteHeader.classList.toggle("is-scrolled", scrollTop > 16);
	if (scrollProgress) scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;

	if (!isNavScrollLocked && docHeight > 0 && scrollTop >= docHeight - 24 && desktopNavLinks.length > 0) {
		setActiveNav(desktopNavLinks[desktopNavLinks.length - 1]);
	}
};

let scrollChromeFrame = 0;
window.addEventListener(
	"scroll",
	() => {
		if (scrollChromeFrame) return;
		scrollChromeFrame = requestAnimationFrame(() => {
			scrollChromeFrame = 0;
			updateScrollChrome();
		});
	},
	{ passive: true },
);
updateScrollChrome();

// =========================================================
// 6. Spring-Interpolated 3D Tilt + Pointer Spotlight
// =========================================================
let resetTilts = () => {};

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
	const avatarRing = document.querySelector(".avatar-ring");
	const heroPortrait = document.querySelector(".hero-portrait");
	const tiltItems = [
		{ el: avatarRing, driver: heroPortrait || avatarRing, maxTilt: 6, maxScale: 0.028 },
		...Array.from(document.querySelectorAll(".project-card")).map((el) => ({ el, maxTilt: 2.6 })),
		...Array.from(document.querySelectorAll(".services .card")).map((el) => ({ el, maxTilt: 3.2 })),
	]
		.filter((item) => item.el)
		.map((item) => ({
			...item,
			rx: 0,
			ry: 0,
			vx: 0,
			vy: 0,
			tx: 0,
			ty: 0,
			sc: 0,
			sv: 0,
			tsc: 0,
			active: false,
		}));

	let tiltRaf = null;
	const STIFFNESS = 0.14;
	const DAMPING = 0.76;

	resetTilts = () => {
		if (tiltRaf !== null) {
			cancelAnimationFrame(tiltRaf);
			tiltRaf = null;
		}
		for (const item of tiltItems) {
			item.rx = 0;
			item.ry = 0;
			item.vx = 0;
			item.vy = 0;
			item.tx = 0;
			item.ty = 0;
			item.sc = 0;
			item.sv = 0;
			item.tsc = 0;
			item.active = false;
			item.el.style.transform = "";
		}
	};

	const tickTilt = () => {
		if (prefersReducedMotion) {
			resetTilts();
			return;
		}
		let stillMoving = false;

		for (const item of tiltItems) {
			const ax = (item.tx - item.rx) * STIFFNESS;
			const ay = (item.ty - item.ry) * STIFFNESS;
			item.vx = (item.vx + ax) * DAMPING;
			item.vy = (item.vy + ay) * DAMPING;
			item.rx += item.vx;
			item.ry += item.vy;
			const scalePull = (item.tsc - item.sc) * STIFFNESS;
			item.sv = (item.sv + scalePull) * DAMPING;
			item.sc += item.sv;

			const moving =
				Math.abs(item.tx - item.rx) > 0.015 ||
				Math.abs(item.ty - item.ry) > 0.015 ||
				Math.abs(item.tsc - item.sc) > 0.001 ||
				Math.abs(item.vx) > 0.015 ||
				Math.abs(item.vy) > 0.015 ||
				Math.abs(item.sv) > 0.001;

			if (moving) {
				stillMoving = true;
				const scale = item.maxScale ? ` scale(${(1 + item.sc).toFixed(4)})` : "";
				item.el.style.transform = `perspective(1000px) rotateX(${item.rx.toFixed(2)}deg) rotateY(${item.ry.toFixed(2)}deg)${scale}`;
			} else if (!item.active && (item.rx !== 0 || item.ry !== 0 || item.sc !== 0)) {
				item.rx = 0;
				item.ry = 0;
				item.vx = 0;
				item.vy = 0;
				item.sc = 0;
				item.sv = 0;
				item.el.style.transform = "";
			}
		}

		tiltRaf = stillMoving ? requestAnimationFrame(tickTilt) : null;
	};

	const wakeTilt = () => {
		if (!prefersReducedMotion && tiltRaf === null) tiltRaf = requestAnimationFrame(tickTilt);
	};

	tiltItems.forEach((item) => {
		const driver = item.driver || item.el;
		driver.addEventListener("pointermove", (event) => {
			if (event.pointerType === "touch" || prefersReducedMotion) return;
			const rect = item.el.getBoundingClientRect();
			const px = (event.clientX - rect.left) / rect.width;
			const py = (event.clientY - rect.top) / rect.height;

			item.el.style.setProperty("--spot-x", `${(event.clientX - rect.left).toFixed(1)}px`);
			item.el.style.setProperty("--spot-y", `${(event.clientY - rect.top).toFixed(1)}px`);

			item.active = true;
			item.tsc = item.maxScale || 0;
			item.tx = (0.5 - py) * item.maxTilt * 2;
			item.ty = (px - 0.5) * item.maxTilt * 2;
			wakeTilt();
		});

		driver.addEventListener("pointerleave", () => {
			if (prefersReducedMotion) return;
			item.active = false;
			item.tsc = 0;
			item.tx = 0;
			item.ty = 0;
			wakeTilt();
		});
	});
}

reducedMotionQuery.addEventListener("change", (event) => {
	prefersReducedMotion = event.matches;
	if (prefersReducedMotion) {
		stopLenis();
		resetTilts();
	} else if (!navPanel?.open && !lightbox?.open) {
		startLenis();
	}
	syncAmbientVideos();
	threeScene?.syncReducedMotion();
});

// =========================================================
// 7. Native <dialog> Screenshot Lightbox Modal
// =========================================================
let lastLightboxTrigger = null;

const openLightbox = (trigger) => {
	if (!lightbox || !lightboxImg || !lightboxCaption || lightbox.open) return;
	const src = trigger.dataset.lightboxSrc;
	const alt = trigger.dataset.lightboxAlt || "";
	const caption = trigger.dataset.lightboxCaption || "";
	if (!src) return;

	lastLightboxTrigger = trigger;
	lightboxImg.src = src;
	lightboxImg.alt = alt;
	lightboxCaption.textContent = caption;

	lightbox.showModal();
	lenis?.stop();
	lightboxClose?.focus();
};

const closeLightbox = () => {
	if (!lightbox?.open) return;
	lightbox.close();
};

lightbox?.addEventListener("close", () => {
	if (lenis) lenis.start();
	else if (!navPanel?.open) startLenis();
	lastLightboxTrigger = null;
});

if (lightbox && !("closedBy" in HTMLDialogElement.prototype)) {
	let pressedOutside = false;
	lightbox.addEventListener("pointerdown", (event) => {
		pressedOutside = isOutsideRect(event, lightbox);
	});
	lightbox.addEventListener("pointerup", (event) => {
		if (pressedOutside && isOutsideRect(event, lightbox)) {
			closeLightbox();
		}
		pressedOutside = false;
	});
}

document.addEventListener("uilang", () => {
	if (activeNavLink) syncNavClip(activeNavLink);
	if (lightbox?.open && lastLightboxTrigger && lightboxImg && lightboxCaption) {
		lightboxImg.alt = lastLightboxTrigger.dataset.lightboxAlt || "";
		lightboxCaption.textContent = lastLightboxTrigger.dataset.lightboxCaption || "";
	}
});

mediaTriggers.forEach((trigger) => {
	trigger.addEventListener("click", () => openLightbox(trigger));
});

lightboxClose?.addEventListener("click", closeLightbox);

// =========================================================
// 8. GSAP ScrollTrigger Parallax + Non-Uniform Wave Reveals
// =========================================================
const revealTargets = document.querySelectorAll(
	".section-heading, .section-header-inline, .about-body p, .timeline-card, .services .card, .stack-group, .project-card, .contact-box",
);

if (prefersReducedMotion) {
	revealTargets.forEach((target) => target.classList.add("is-visible", "reveal-done"));
} else if (hasGsap) {
	// Subtle scroll-linked parallax on Hero portrait
	const heroPortrait = document.querySelector(".hero-portrait");
	if (heroPortrait) {
		window.gsap.to(heroPortrait, {
			y: -36,
			ease: "none",
			scrollTrigger: {
				trigger: "#hero",
				start: "top top",
				end: "bottom top",
				scrub: true,
			},
		});
	}

	// Choreographed GSAP reveals (clearProps on complete so hover & 3D tilt remain instant)
	document.documentElement.classList.add("scroll-reveal-enabled");
	revealTargets.forEach((target) => target.classList.add("is-visible", "reveal-done"));

	const staggerGroups = [
		".about-body p",
		".timeline-card",
		".services .card",
		".stack-group",
		".project-card",
	];

	staggerGroups.forEach((selector) => {
		const items = document.querySelectorAll(selector);
		if (!items.length) return;
		window.gsap.from(items, {
			y: 26,
			opacity: 0,
			duration: 0.62,
			ease: "power3.out",
			stagger: 0.065,
			clearProps: "transform,opacity",
			scrollTrigger: {
				trigger: items[0],
				start: "top 86%",
				once: true,
			},
		});
	});

	// Curtain clip-path reveal on project screenshots
	document.querySelectorAll(".project-media img").forEach((img) => {
		window.gsap.fromTo(
			img,
			{ clipPath: "inset(0 0 100% 0)", scale: 1.04 },
			{
				clipPath: "inset(0 0 0% 0)",
				scale: 1,
				duration: 0.78,
				ease: "power3.out",
				clearProps: "transform,clipPath",
				scrollTrigger: {
					trigger: img,
					start: "top 88%",
					once: true,
				},
			},
		);
	});
} else {
	revealTargets.forEach((target) => target.classList.add("is-visible", "reveal-done"));
}

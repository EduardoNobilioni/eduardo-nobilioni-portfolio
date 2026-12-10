/* Visible copy for the English UI. Portuguese stays in index.html and is restored from it. */
(function () {
	const EN = Object.freeze({
		"meta.title": "Eduardo Nobilioni | Software Engineering & Web Development",
		"meta.description":
			"Portfolio of Eduardo Nobilioni: Software Engineering student (UNICSUL) and front-end developer in training, working toward full-stack, with projects in JavaScript, HTML and CSS and automated tests.",
		"logo.home": "Eduardo Nobilioni, home",
		"nav.main": "Primary navigation",
		"nav.mobile": "Mobile menu",
		"nav.caption": "PORTFOLIO · SOFTWARE ENGINEERING",
		"nav.footer": "EDUARDO NOBILIONI<br />SOFTWARE ENGINEERING · WEB",
		"nav.home": "Home",
		"nav.profile": "Profile",
		"nav.journey": "Path",
		"nav.work": "Work",
		"nav.workLong": "Work and studies",
		"nav.stack": "Stack",
		"nav.stackLong": "Technical stack",
		"nav.projects": "Projects",
		"nav.contact": "Contact",
		"menu.open": "Open navigation",
		"menu.close": "Close navigation",
		"hero.eyebrow": "SOFTWARE ENGINEERING · WEB DEVELOPMENT",
		"hero.lead":
			"Front-end developer in training, working toward full-stack — Software Engineering student (UNICSUL) — building well-structured web applications with JavaScript, HTML and CSS.",
		"hero.desc":
			"I put my studies into practice through personal projects such as <strong>CotaLens</strong>, <strong>Rumos</strong> and the <strong>TextSwitch</strong> extension, while deepening my foundations in TypeScript, REST APIs and databases.",
		"hero.projects": "View projects",
		"hero.contact": "Get in touch →",
		"status.pill": "Looking for a Junior or Intern role",
		"avatar.alt": "Portrait of Eduardo Nobilioni",
		"about.index": "01 // PROFILE",
		"about.title": "Education and technical foundation",
		"about.degree": "Degree",
		"about.degreeValue": "Software Engineering · UNICSUL (2026–2029)",
		"about.role": "Current role",
		"about.roleValue": "Front-end developer in training, working toward full-stack",
		"about.place": "Location",
		"about.placeValue": "Osasco, SP",
		"about.langs": "Languages",
		"about.langsValue": "Native Portuguese · Intermediate English · Basic Spanish",
		"about.p1":
			"Software Engineering undergraduate at UNICSUL, steadily learning web development in practice. I build original projects such as <strong>CotaLens</strong>, <strong>Rumos</strong> and the <strong>TextSwitch</strong> extension, using Artificial Intelligence tools as support for co-creation to turn ideas into working software, understand good practices, and improve the code with each project.",
		"about.p2":
			"Previous background in technical support and customer service — <strong>Megabit Fibra</strong> (since Jul 2024), <strong>Speak Up</strong>, <strong>Kavak</strong> and <strong>iPlace</strong> — with hands-on experience with users and processes that now supports my work with product and code.",
		"about.p3":
			"I complement the degree with studies in TypeScript, Node.js, REST APIs, SQL, and cloud and AI fundamentals (AWS, IBM, and Anthropic). I am looking for my first opportunity as a <strong>Junior Developer or Intern</strong> to contribute to Front-end or Full Stack projects.",
		"journey.index": "02 // PATH",
		"journey.title": "Experience and transition",
		"journey.lead":
			"Professional history in systems support, service operations, and growth in Software Engineering.",
		"tl1.period": "Feb 2026 — present",
		"tl1.title": "Software Engineering & Projects",
		"tl1.place": "UNICSUL · DIO Campus Expert",
		"tl1.body":
			"Bachelor's degree in Software Engineering in progress (expected Dec 2029) and publication of original applications in JavaScript, HTML5, and CSS3 with automated tests.",
		"tl2.period": "Jul 2024 — present",
		"tl2.title": "Help Desk Analyst",
		"tl2.place": "Megabit Fibra · Osasco, SP",
		"tl2.body":
			"Incident resolution and technical support for users.",
		"tl3.period": "2020 — 2024",
		"tl3.title": "Customer Experience & Technical Sales",
		"tl3.place": "iPlace · Kavak · LLUMM",
		"tl3.body":
			"Technical consulting in the Apple ecosystem at iPlace (2024), operational data analysis (NPS/CSAT) and process improvement at Kavak (2021–2022), and ticket handling at LLUMM (2020–2021).",
		"tl4.period": "2017 — 2019",
		"tl4.title": "Systems / Support Analyst",
		"tl4.place": "Speak Up · Osasco, SP",
		"tl4.body":
			"Specialized support for internal systems and users, ticket deadline control, fault diagnosis, and joint work with the technical team to identify and fix bugs.",
		"services.index": "03 // WORK AND STUDIES",
		"services.title": "How I build software",
		"services.lead":
			"Practices used in current repositories and subjects I am going deeper into at university.",
		"card1.title": "Modern, accessible front-end",
		"card1.body":
			"Responsive interfaces with semantic HTML5, CSS3 (Grid, Flexbox, and design tokens), state handling in JavaScript (ES6+ / ES Modules), and a focus on accessibility and performance.",
		"card2.title": "Version control and organization",
		"card2.body":
			"Using Git and GitHub to organize projects, follow the code's evolution, document ideas, and publish web applications in a practical way on GitHub Pages.",
		"card3.title": "AI-assisted development and product direction",
		"card3.body":
			"I use Artificial Intelligence tools as engineering support, while I keep technical and functional direction: shaping features, defining and documenting business rules, architecture decisions, critical review of generated code, and validation with automated tests — a practice applied in building <strong>CotaLens</strong>, <strong>Rumos</strong> and <strong>TextSwitch</strong>.",
		"card4.title": "Full Stack growth",
		"card4.body":
			"Practical study of TypeScript, Node.js, building REST APIs, relational modeling with SQL, and cloud architecture fundamentals (AWS).",
		"stack.index": "04 // TECHNICAL STACK",
		"stack.title": "Technologies and tools",
		"stack.lead":
			"A clear split between what I use in production on projects today and what I am studying.",
		"stack.using": "In use on published projects",
		"stack.learning": "Studying and infrastructure base",
		"stack.html": "Semantic HTML5",
		"stack.nodeRest": "Node.js & REST APIs",
		"projects.index": "05 // PROJECTS",
		"projects.title": "Featured projects",
		"projects.lead":
			"Complete applications with open code, a working demo, real screenshots, and test coverage.",
		"cotalens.badge": "MAIN PROJECT · FEATURED",
		"cotalens.meta": "NEXT.JS · DUCKDB-WASM · AUDITABLE AI",
		"cotalens.title": "CotaLens — Parliamentary Allowance Explorer (CEAP)",
		"cotalens.body":
			"Natural-language web app to explore open data from Brazil's Chamber of Deputies (305k records from 2025–2026). You ask a question, an LLM generates only a two-layer validated SELECT query, and DuckDB-WASM runs it directly in the browser over the official Parquet file.",
		"cotalens.h1":
			"Read-only SQL guard (<code>SELECT</code> / <code>WITH</code>) blocking writes, Zod-validated output, and visible SQL for auditing",
		"cotalens.h2":
			"100% in-browser analytical execution with DuckDB-WASM over official Parquet data, producing KPIs, Recharts charts, and CSV export",
		"cotalens.h3":
			"Offline demo mode with no API key required for instant testing, light/dark theme, and responsive layout",
		"cotalens.h4":
			"Automated E2E test coverage with Playwright and LLM mocking to validate the complete flow",
		"cotalens.fig1": "Natural-language query with KPIs and interactive chart",
		"cotalens.alt1": "Interactive CEAP spending chart in CotaLens dark theme",
		"cotalens.cap1": "CotaLens — Natural-language query with KPIs and interactive chart",
		"cotalens.zoom1": "Enlarge image: CotaLens interactive chart",
		"cotalens.fig2": "Inspect data drawer showing generated SQL and auditable table",
		"cotalens.alt2": "CotaLens Inspect data drawer displaying auditable SQL and table",
		"cotalens.cap2": "CotaLens — Inspect data drawer with generated SQL and auditable table",
		"cotalens.zoom2": "Enlarge image: CotaLens auditable SQL drawer",
		"cotalens.tags": "Technologies in the CotaLens project",
		"cotalens.open": "Open CotaLens",
		"rumos.badge": "FEATURED · OFFLINE-FIRST",
		"rumos.title": "Rumos — Interactive Study Guide",
		"rumos.body":
			"A free web application for planning technology studies. From the choice of career, fundamentals, technologies, level, and weekly hours, Rumos combines tracks without duplicate topics, respects prerequisites, and fits study into the student's real routine.",
		"rumos.h1":
			"Import of an academic schedule via <code>.ics</code>, CSV, or a manual timetable, exporting PDF, Markdown, and a calendar",
		"rumos.h2":
			"Self-assessment by stage, a catalog of project ideas with a starter guide, and quick search (Ctrl K / ⌘K)",
		"rumos.h3":
			"ES Modules architecture with no bundler, design tokens (Dark Lime / Light Lime), and an offline Service Worker",
		"rumos.h4":
			"Business rules validated by automated tests and an automated pipeline on GitHub Actions",
		"rumos.fig1": "Home screen and track building (Dark Lime theme)",
		"rumos.alt1": "Rumos home screen in the Dark Lime theme",
		"rumos.cap1": "Rumos — Home screen and track building (Dark Lime theme)",
		"rumos.zoom1": "Enlarge image: Rumos home screen",
		"rumos.fig2": "Interactive roadmap with progress and prerequisites",
		"rumos.alt2": "Rumos roadmap map view",
		"rumos.cap2": "Rumos — Interactive roadmap with progress and prerequisites",
		"rumos.zoom2": "Enlarge image: Rumos interactive roadmap",
		"zoom": "Enlarge",
		"rumos.tags": "Technologies in the Rumos project",
		"rumos.open": "Open Rumos",
		"repo": "View repository",
		"ts.meta": "CHROME EXTENSION · MANIFEST V3",
		"ts.body":
			"Open-source extension for instant expansion of shortcuts and dynamic templates (<code>{formdate}</code>, <code>{formmenu}</code>, <code>{formtext}</code>) in text fields on the web, with 100% local storage via <code>chrome.storage.local</code>, zero external dependencies, and unit tests.",
		"ts.fig": "Template and shortcut management panel",
		"ts.alt": "TextSwitch extension template management panel",
		"ts.cap": "TextSwitch — Template and shortcut management panel",
		"ts.zoom": "Enlarge image: TextSwitch extension panel",
		"ts.tags": "Technologies in the TextSwitch project",
		"ts.tests": "Unit tests",
		"land.meta": "FRONT-END · LAYOUT & ANIMATION",
		"land.title": "Interfaces and landing pages",
		"land.body":
			"A set of projects focused on semantic HTML5, modular CSS with variables, Grid, Flexbox, responsive layout, CSS animations, and native form validation.",
		"land.snitap": "<strong>Snitap:</strong> responsive landing page with fluid CSS animations",
		"land.zingen": "<strong>Zingen:</strong> product landing page with modular CSS and Grid",
		"land.news": "<strong>News Portal:</strong> dense editorial layout with CSS Grid and Flexbox",
		"land.travel": "<strong>Travelgram:</strong> responsive profile page with Flexbox",
		"land.tags": "Technologies in the front-end projects",
		"land.html": "Semantic HTML5",
		"land.responsive": "Responsive layout",
		"land.newsLink": "News Portal",
		"land.all": "All on GitHub",
		"contact.index": "06 // CONTACT",
		"contact.title": "Let's talk?",
		"contact.body":
			"Available for opportunities as a <strong>Junior Developer or Intern</strong> (Front-end / Full Stack) in Osasco, Barueri, Alphaville, São Paulo, or remote.",
		"cv.pt": "Resume (PT)",
		"cv.en": "Resume (EN)",
		"footer.brand": "Eduardo Nobilioni · Software Engineering",
		"lightbox.close": "Close preview (Esc)",
		"lightbox.closeText": "Close · Esc",
	});

	const textBase = new WeakMap();
	const htmlBase = new WeakMap();
	const attrBase = new WeakMap();
	let titleBase = null;
	let descriptionBase = null;

	function lookup(key) {
		return typeof key === "string" && Object.hasOwn(EN, key) ? EN[key] : null;
	}

	function rememberText(el) {
		if (!textBase.has(el)) textBase.set(el, el.textContent ?? "");
	}

	function rememberHtml(el) {
		if (!htmlBase.has(el)) htmlBase.set(el, el.innerHTML);
	}

	function rememberAttr(el, name) {
		let bag = attrBase.get(el);
		if (!bag) {
			bag = {};
			attrBase.set(el, bag);
		}
		if (bag[name] == null) bag[name] = el.getAttribute(name) ?? "";
		return bag;
	}

	function apply(lang) {
		const en = lang === "en";
		document.documentElement.lang = en ? "en" : "pt-BR";
		document.documentElement.dataset.uiLang = en ? "en" : "pt";

		if (titleBase == null) titleBase = document.title;
		const description = document.querySelector('meta[name="description"]');
		if (description && descriptionBase == null) descriptionBase = description.getAttribute("content") ?? "";
		document.title = en ? EN["meta.title"] : titleBase;
		if (description) description.setAttribute("content", en ? EN["meta.description"] : descriptionBase);

		document.querySelectorAll("[data-i18n]").forEach((el) => {
			rememberText(el);
			const value = lookup(el.dataset.i18n);
			el.textContent = en && value !== null ? value : textBase.get(el);
		});

		document.querySelectorAll("[data-i18n-html]").forEach((el) => {
			rememberHtml(el);
			const value = lookup(el.dataset.i18nHtml);
			el.innerHTML = en && value !== null ? value : htmlBase.get(el);
		});

		document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
			const bag = rememberAttr(el, "aria-label");
			const value = lookup(el.dataset.i18nAriaLabel);
			el.setAttribute("aria-label", en && value !== null ? value : bag["aria-label"]);
		});

		document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
			const bag = rememberAttr(el, "alt");
			const value = lookup(el.dataset.i18nAlt);
			el.setAttribute("alt", en && value !== null ? value : bag.alt);
		});

		document.querySelectorAll("[data-i18n-lightbox-alt]").forEach((el) => {
			const bag = rememberAttr(el, "data-lightbox-alt");
			const value = lookup(el.dataset.i18nLightboxAlt);
			el.setAttribute("data-lightbox-alt", en && value !== null ? value : bag["data-lightbox-alt"]);
		});

		document.querySelectorAll("[data-i18n-lightbox-caption]").forEach((el) => {
			const bag = rememberAttr(el, "data-lightbox-caption");
			const value = lookup(el.dataset.i18nLightboxCaption);
			el.setAttribute("data-lightbox-caption", en && value !== null ? value : bag["data-lightbox-caption"]);
		});

		paintLangToggle(en);

		try {
			localStorage.setItem("portfolio-lang", en ? "en" : "pt");
		} catch {
			/* private mode can block storage; the page still switches */
		}

		try {
			const url = new URL(location.href);
			if (en) url.searchParams.set("lang", "en");
			else url.searchParams.delete("lang");
			history.replaceState(null, "", url);
		} catch {
			/* file:// or restricted origins can disallow replaceState */
		}

		document.dispatchEvent(new CustomEvent("uilang", { detail: { lang: en ? "en" : "pt" } }));
	}

	function initial() {
		const query = new URLSearchParams(location.search).get("lang");
		if (query === "en" || query === "pt") return query;
		try {
			const saved = localStorage.getItem("portfolio-lang");
			if (saved === "en" || saved === "pt") return saved;
		} catch {
			/* ignore */
		}
		return "pt";
	}

	const FLAG_EN =
		'<svg viewBox="0 0 60 30" width="21" height="14" preserveAspectRatio="xMidYMid slice" focusable="false"><rect width="60" height="30" fill="#012169"/><path d="M0 0 L60 30 M60 0 L0 30" stroke="#fff" stroke-width="8"/><path d="M0 0 L60 30 M60 0 L0 30" stroke="#C8102E" stroke-width="4"/><path d="M30 0 V30 M0 15 H60" stroke="#fff" stroke-width="14"/><path d="M30 0 V30 M0 15 H60" stroke="#C8102E" stroke-width="8"/></svg>';
	const FLAG_PT =
		'<svg viewBox="0 0 20 14" width="21" height="14" preserveAspectRatio="xMidYMid slice" focusable="false"><rect width="20" height="14" fill="#009c3b"/><polygon points="10,1.15 18.6,7 10,12.85 1.4,7" fill="#ffdf00"/><circle cx="10" cy="7" r="2.55" fill="#002776"/></svg>';

	function paintLangToggle(showingEnglish) {
		const toggle = document.querySelector("#lang-toggle");
		if (!toggle) return;
		const dest = showingEnglish ? "pt" : "en";
		const label = dest === "en" ? "Switch to English" : "Mudar para português";
		const code = toggle.querySelector(".lang-code");
		const flag = toggle.querySelector(".lang-flag");
		if (code) code.textContent = dest === "en" ? "EN" : "PT";
		if (flag) flag.innerHTML = dest === "en" ? FLAG_EN : FLAG_PT;
		toggle.setAttribute("aria-label", label);
		toggle.setAttribute("title", label);
	}

	document.querySelector("#lang-toggle")?.addEventListener("click", () => {
		apply(document.documentElement.dataset.uiLang === "en" ? "pt" : "en");
	});

	apply(initial());

	window.__portfolioI18n = Object.freeze({
		apply,
		getLang: () => (document.documentElement.dataset.uiLang === "en" ? "en" : "pt"),
		get: (key) => lookup(key) ?? undefined,
	});
})();

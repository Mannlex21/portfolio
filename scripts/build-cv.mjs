// Genera public/CV_Manuel_Murillo_{ES,EN}.pdf:  node scripts/build-cv.mjs
// La experiencia sale de los mismos textos que usa el sitio (lib/locales).
// Requiere Chrome; con otra ruta, definir CHROME_PATH.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const CHROME =
	process.env.CHROME_PATH ??
	"C:/Program Files/Google/Chrome/Application/chrome.exe";
const root = join(import.meta.dirname, "..");

// El orden y las fechas deben coincidir con constants/workData.ts.
const JOBS = [
	{ id: "people-media", company: "People Media Group", from: "10/2026" },
	{ id: "sye-software", company: "SYE Software", from: "01/2025", to: "09/2026", city: "Ciudad de México" },
	{ id: "qualtop-group", company: "Qualtop Group", from: "04/2019", to: "01/2025", city: "Ciudad de México" },
	{ id: "mavi", company: "MAVI S.A. DE C.V.", from: "03/2018", to: "04/2019", city: "Guadalajara, Jal." },
	{ id: "ingenio-puga", company: "Ingenio de Puga S.A. DE C.V.", from: "08/2017", to: "03/2018", city: "Tepic, Nay." },
];

const PROJECTS = ["recetario-ai", "finance-ai"];

const SKILLS = [
	["Frontend", "Frontend", "Angular (17+), React, Next.js (App Router), Vue.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, PrimeNG, Angular Material, React MUI, Micro Frontends, Kendo UI, RxJS, React Query, Flutter, Dart"],
	["IA Engineering & Tools", "AI Engineering & Tools", "Vercel AI SDK, Zod, Server Actions, LLM Streaming (SSE)"],
	["Backend & APIs", "Backend & APIs", "C# .NET / ASP.NET, APIs RESTful, Node.js, Java (WildFly), Axios, MSW (Mock Service Worker)"],
	["Bases de Datos", "Databases", "Oracle SQL, SQL Server, MongoDB, Firebase, Supabase"],
	["Calidad, Herramientas & DevOps", "Quality, Tooling & DevOps", "SonarQube / SonarCloud, Git, TFS / Azure DevOps, Vite, Visual Studio, JWT"],
];

const TEXT = {
	es: {
		headline: "Desarrollador Full Stack Senior | Especialista en Frontend Escalable & Arquitectura .NET",
		profileTitle: "Perfil",
		profile: "Desarrollador Full Stack con 8+ años de experiencia especializado en la arquitectura y desarrollo de sistemas empresariales de alto rendimiento y misión crítica. Experto en el ecosistema Frontend moderno (Angular 17+, React, Vue.js, TypeScript) apoyado firmemente en desarrollo Backend con C# .NET y bases de datos relacionales (Oracle SQL, SQL Server). Demostrada capacidad para liderar flujos complejos en sectores públicos y financieros, garantizando la optimización de latencia, seguridad mediante JWT y la máxima calidad de código bajo estándares SonarQube/SonarCloud.",
		experience: "Experiencia Profesional",
		present: "Actualidad",
		projects: "Proyectos",
		education: "Educación",
		degree: "Ingeniería en Sistemas Computacionales",
		languages: "Idiomas",
		languageList: "<b>Español</b> — Nativo, <b>Inglés</b> — Técnico / Profesional B2",
		skills: "Conocimientos Técnicos",
	},
	en: {
		headline: "Senior Full Stack Developer | Scalable Frontend & .NET Architecture Specialist",
		profileTitle: "Profile",
		profile: "Full Stack Developer with 8+ years of experience specializing in the architecture and development of high-performance, mission-critical enterprise systems. Expert in the modern Frontend ecosystem (Angular 17+, React, Vue.js, TypeScript), backed by solid Backend development with C# .NET and relational databases (Oracle SQL, SQL Server). Proven ability to lead complex workflows in the public and financial sectors, with a focus on latency optimization, JWT security and code quality under SonarQube/SonarCloud standards.",
		experience: "Professional Experience",
		present: "Present",
		projects: "Projects",
		education: "Education",
		degree: "Systems Engineering (Ingeniería en Sistemas Computacionales)",
		languages: "Languages",
		languageList: "<b>Spanish</b> — Native, <b>English</b> — Technical / Professional B2",
		skills: "Technical Skills",
	},
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// «Título: detalle» pone el título en negritas.
const bullets = (items) =>
	`<ul>${items.map((item) => `<li>${esc(item).replace(/^([^:]{3,60}):/, "<b>$1:</b>")}</li>`).join("")}</ul>`;

function html(lang) {
	const t = TEXT[lang];
	const locale = JSON.parse(
		readFileSync(join(root, `src/app/lib/locales/${lang}.json`), "utf8"),
	);

	const jobs = JOBS.map((job) => {
		const info = locale.work.items[job.id];
		return `<section class="job">
			<div class="row"><div><b>${esc(info.role)},</b> <i>${esc(job.company)}</i></div>
			<div><b>${job.from} – ${job.to ?? t.present}</b>${job.city ? ` | <i>${job.city}</i>` : ""}</div></div>
			${info.projects.map((p) => `<h4>${esc(p.name)}</h4>${bullets(p.description)}`).join("")}
		</section>`;
	}).join("");

	const projects = PROJECTS.map((id) => {
		const p = locale.projects.items.find((item) => item.id === id);
		return `<section class="job"><div><b>${esc(p.title)}</b>, <i>${esc(p.tags.join(", "))}</i></div>
			${bullets([p.longDescription, ...p.responsibilities])}</section>`;
	}).join("");

	return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>CV Manuel Murillo</title><style>
		@page { size: A4; margin: 14mm 15mm; }
		body { font: 9.6pt/1.42 "Source Sans 3", "Segoe UI", Arial, sans-serif; color: #111; margin: 0; }
		h1 { font-size: 16.5pt; margin: 0; text-transform: uppercase; }
		.headline { font-size: 12pt; margin: 2px 0 8px; }
		.contact { display: flex; flex-wrap: wrap; gap: 4px 22px; }
		a { color: inherit; text-decoration: none; }
		h2 { font-size: 11pt; text-align: center; background: #ededed; padding: 5px; margin: 14px 0 8px; break-after: avoid; }
		h4 { margin: 6px 0 2px; font-size: 9.6pt; font-style: italic; break-after: avoid; }
		.row { display: flex; justify-content: space-between; gap: 12px; margin-top: 8px; break-after: avoid; }
		ul { margin: 2px 0; padding-left: 14px; }
		li { break-inside: avoid; }
		.job { margin-bottom: 6px; }
		.columns { display: flex; gap: 24px; break-inside: avoid; }
		.columns > div { flex: 1; }
	</style>
	<h1>Manuel Alejandro Murillo Macias</h1>
	<div class="headline">${esc(t.headline)}</div>
	<div class="contact">
		<a href="mailto:mannlexx21@gmail.com">mannlexx21@gmail.com</a><span>+52 311-126-3285</span>
		<a href="https://www.linkedin.com/in/mannlex21/">linkedin.com/in/mannlex21</a>
		<a href="https://github.com/Mannlex21">github.com/Mannlex21</a>
	</div>
	<h2>${t.profileTitle}</h2><div>${esc(t.profile)}</div>
	<h2>${t.experience}</h2>${jobs}
	<h2>${t.projects}</h2>${projects}
	<div class="columns">
		<div><h2>${t.education}</h2><b>${t.degree}</b><br><i>Instituto Tecnológico de Tepic</i><br><b>2012 – 2018</b> · <i>Tepic, Nay.</i></div>
		<div><h2>${t.languages}</h2>${t.languageList}</div>
	</div>
	<div style="break-inside: avoid"><h2>${t.skills}</h2>
	${SKILLS.map(([es, en, list]) => `<div><b>${esc(lang === "es" ? es : en)}:</b> ${esc(list)}</div>`).join("")}</div>`;
}

const work = mkdtempSync(join(tmpdir(), "cv-"));
for (const lang of ["es", "en"]) {
	const source = join(work, `${lang}.html`);
	writeFileSync(source, html(lang));
	const target = join(root, "public", `CV_Manuel_Murillo_${lang.toUpperCase()}.pdf`);
	execFileSync(CHROME, [
		"--headless=new",
		`--user-data-dir=${join(work, "profile")}`,
		"--no-pdf-header-footer",
		`--print-to-pdf=${target}`,
		pathToFileURL(source).href,
	], { stdio: "ignore" });
	console.log("✓", target);
}
rmSync(work, { recursive: true, force: true, maxRetries: 5 });

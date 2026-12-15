const FIGMA_SEPENINGGAL = "https://www.figma.com/proto/XtAzbhvuZpxVTDRRco0DnG/UI-UX---IT-Comp-2026?node-id=21-5&p=f&t=0UgXQCec7DsD1WQS-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=21%3A5";
const TRIPLETEN_DRIVE = "https://drive.google.com/drive/folders/1XkhJM0yt9nu0CU1J5bZNKCrHA4dq8lQU?usp=sharing";

// Each project: cat = filter categories, images = gallery (click an image to enlarge)
const grp = (label, files) => files.map((f, i) => ({ src: "assets/" + f, cap: `${label} — ${i + 1} / ${files.length}` }));
const projects = [
  { key:"photohunt", cat:"development design", type:"WEB DEVELOPMENT · UI/UX", title:"PhotoHunt", summary:"A photobox and photo studio reservation platform.",
    description:"A web-based platform that helps users discover and reserve photobox and photo studio services based on location, price, ratings, and availability. It covers both the customer side and the partner (mitra) side.",
    tasks:["Analyzed system requirements and reservation workflows in a collaborative Software Engineering project.","Developed system diagrams to represent business processes and system structures.","Designed interactive prototypes in Figma, including page flows and interactions using variables.","Contributed to web application development and deployment using Railway and Netlify."],
    tools:"Figma · HTML · CSS · JavaScript · Node.js · Express.js · MongoDB · Railway · Netlify",
    images: typeof PHOTOHUNT_IMAGES !== "undefined" ? PHOTOHUNT_IMAGES : [] },
  { key:"smartprice", cat:"development data", type:"WEB DEVELOPMENT · WEB SCRAPING", title:"PantauHarga — Smart Price Monitor", summary:"A book price monitoring app using data collected from Books to Scrape.",
    description:"A book price monitoring application that collects book information from the Books to Scrape website and presents the collected data in a simple dashboard.",
    tasks:["Worked with web-crawled book data from Books to Scrape.","Designed a dashboard to summarize collected products and price information.","Created a product list view to make book prices easier to browse.","Designed a product detail view to show price information and its recorded history."],
    tools:"Web Scraping · Books to Scrape · Dashboard Design",
    images:["smartprice.jpg","smartmonitor2.jpg","smartmonitor3.jpg","outputsmartprice.jpg"] },
  { key:"sepeninggal", cat:"design", type:"SYSTEM ANALYSIS · UI/UX", title:"Sepeninggal", summary:"A guided platform for post-bereavement administration.",
    description:"A human-centered public service platform concept that helps families navigate administrative procedures after the death of a family member, from death certificates and Family Cards to BPJS and other related services.",
    tasks:["Identified user problems and administrative challenges faced by families during bereavement.","Designed a user-centered website experience for users in emotionally vulnerable situations.","Created an organized checklist and step-by-step administrative journey.","Designed website UI and interactive prototypes using Figma."],
    tools:"Figma · User-Centered Design · UI/UX · Prototyping · Public Services",
    images:[...grp("Sepeninggal — Figma prototype",["sepeninggalfigma.jpg"]),...grp("Sepeninggal — mobile screens",["sepeninggal.png","sepeninggal1.png","sepeninggal2.png","sepeninggal3.png","sepeninggal4.png","sepeninggal5.png","sepeninggal6.png","sepeninggal7.png","sepeninggal8.png","sepeninggal9.png"])], link:FIGMA_SEPENINGGAL, linkLabel:"Open Sepeninggal Figma prototype ↗" },
  { key:"bemeyes", cat:"design", type:"UI/UX · ACCESSIBILITY", title:"Be My Eyes", summary:"An assistive app concept connecting blind users with volunteers.",
    description:"A mobile application design concept that helps visually impaired people understand their surroundings by connecting them with sighted volunteers through video calls.",
    tasks:["Designed the interface for an assistive mobile application.","Created user flows for connecting users and volunteers through video calls.","Focused on accessibility and ease of use.","Developed UI prototypes using Figma."],
    tools:"Figma · UI/UX Design · Accessibility · Prototyping",
    images:["bemyeyes.png","bemyeyes1.png","bemyeyes3.png"] },
  { key:"journey", cat:"design", type:"GAME UI DESIGN", title:"Journey Rush", summary:"An Indonesian-themed endless runner game interface.",
    description:"An Indonesian-themed endless runner game concept inspired by running games, featuring village and city environments and Indonesian Rupiah as an in-game reward element.",
    tasks:["Designed the game interface and visual elements.","Developed UI concepts for menus and gameplay.","Incorporated Indonesian environments and local elements into the game concept.","Created game UI designs using Figma."],
    tools:"Figma · Game UI Design",
    images:["jurneyrush.png","jurneyrushmap.jpg","jurneyrushmap1.jpg","jurneyrushmap2.jpg"] },
  { key:"tripleten", cat:"data", type:"DATA ANALYTICS · TRAINING", title:"TripleTen Data Analyst Bootcamp", summary:"Hands-on learning in analytics, visualization, and experimentation.",
    description:"Completed a seven-month Data Analytics program at TripleTen, with hands-on practice in data analysis, visualization, and business decision-making. Selected notebooks and final assignments are available in the project folder below.",
    tasks:["Practiced data analysis and manipulation using Python and Pandas.","Worked with SQL for querying and managing data.","Created dashboards and visualizations using Tableau.","Explored machine learning fundamentals, data pipelines, and A/B testing.","Worked through practical assignments and a final project using Jupyter Notebook and other deliverables."],
    tools:"Python · Pandas · SQL · Tableau · Jupyter Notebook · Machine Learning Fundamentals · Data Pipelines · A/B Testing",
    images:["sertifdata.png","tripleten.png"], link:TRIPLETEN_DRIVE, linkLabel:"Open TripleTen project folder ↗" },
  { key:"youtube", cat:"data", type:"DATA VISUALIZATION", title:"Exploring YouTube's Trending Videos with Tableau", summary:"Exploring patterns in trending videos with Tableau.",
    description:"An interactive Tableau dashboard project exploring YouTube trending videos and identifying patterns by date, country, and category.",
    tasks:["Explored and analyzed YouTube trending video datasets.","Visualized trending video history and category patterns.","Compared trending video activity across countries.","Presented findings through an interactive Tableau dashboard."],
    tools:"Tableau · Data Analysis · Data Visualization",
    images:["tableu.jpg"] },
  { key:"vrdrum", cat:"design threed", type:"3D DESIGN · BLENDER", title:"VR Drum (Blender)", summary:"A 3D virtual drum scene built in Blender.",
    description:"A 3D design project that builds a virtual drum environment in Blender, including a point-of-view render of the drum set.",
    tasks:["Built a 3D scene featuring a virtual drum set in Blender.","Arranged the scene and viewpoint to present the drum set from a player's point of view."],
    tools:"Blender · 3D Modeling",
    images:["vrdrumpov.jpg","vrdrum.jpg"] },
  { key:"goshi", cat:"marketing", type:"DIGITAL MARKETING · INTERNSHIP", title:"Goshi", summary:"Digital marketing internship: content, SEO, and customer analysis.",
    description:"A digital marketing internship supporting online promotional activities, website content publishing, and business profile management.",
    tasks:["Managed scheduled content publication through the company's website.","Created written and visual promotional content for products.","Conducted basic customer analysis based on location, time, and gender.","Researched keywords to support audience targeting and content optimization."],
    tools:"SEO · Copywriting · Content Management · Customer Analysis · Keyword Research · Google Business Profile",
    images:["goshi.jpg","goshi1.jpg","goshi2.jpg","goshi3.jpg","goshi4.jpg"] },
  { key:"anti", cat:"marketing design", type:"SOCIAL MEDIA · CONTENT DESIGN", title:"AntiKorupsiMuda", summary:"Social media management and content design for an academic project.",
    description:"An academic project focused on promoting anti-corruption awareness among young people through social media.",
    tasks:["Managed Instagram and TikTok social media accounts.","Created visual content and designed social media posts.","Developed content ideas and prepared materials for publication.","Monitored account insights and content performance."],
    tools:"Canva · Instagram · TikTok · Content Creation · Social Media Management",
    images:["ankor.jpg","ankor1.jpg","ankor2.jpg","ankor3.jpg","ankor4.jpg","ankor5.png"] },
  { key:"suarakita", cat:"design", type:"LOGO DESIGN · BRANDING", title:"SuaraKita UP!", summary:"A visual identity for a campus feedback and aspiration platform.",
    description:"A visual identity project for a Paramadina University campus platform that facilitates complaints, feedback, and aspirations from the academic community.",
    tasks:["Developed the visual identity concept for the platform.","Designed a logo representing communication, feedback, and student voices.","Created a supporting promotional poster to introduce the platform."],
    tools:"Canva · Logo Design · Visual Branding",
    images:["logosuarakita.png","postersuarakita.jpg"] },
  { key:"bakso", cat:"marketing design", type:"GRAPHIC DESIGN · PROMOTION", title:"Bakso Pengkolan", summary:"Promotional banner and menu design for a local food business.",
    description:"Promotional visual materials created for a local food business, including banners and menu designs.",
    tasks:["Designed promotional banners for the business.","Created menu layouts to present food products clearly.","Developed visual materials to support business branding and promotion."],
    tools:"Canva · Graphic Design · Promotional Design",
    images:["pengkolanbanner.jpg","pengkolan.jpg","pengkolanmenubanner.jpg","pengkolanmenu.png"] },
  { key:"himti", cat:"leadership", type:"ORGANIZATION · STUDENT ASSOCIATION", title:"HIMTI — Informatics Engineering Student Association", summary:"Member for the 2025/2026 term; took part in IT Fest, Reformatics, and IPRouting.",
    description:"Member of HIMTI, the Informatics Engineering student association at Paramadina University, for the 2025/2026 term. Took part in three of the association's work programs: IT Fest, Reformatics, and IPRouting.",
    tasks:["Member of HIMTI for the 2025/2026 term.","Took part in the work programs IT Fest, Reformatics, and IPRouting."],
    tools:"Teamwork · Event Collaboration · Student Organization",
    images:[...grp("HIMTI — Research and Technology department",["himti.jpg","himti1.jpg"]),...grp("IT Fest",["itfest.jpg","itfest1.jpg","itfest2.jpg","itfest3.jpg","itfest4.jpg"]),...grp("Reformatics",["reformatics.jpg","reformatics1.jpg"]),...grp("IPRouting",["iprouting.jpg","iprouting1.jpg","iprouting2.jpg","iprouting3.jpg","iprouting4.jpg","iprouting5.jpg"])] },
  { key:"psc", cat:"leadership", type:"ORGANIZATION · DISASTER MANAGEMENT", title:"Paramadina Social Care (PSC) — Disaster Management", summary:"Disaster management division: responding when disasters occur, plus PSC Peduli Kasih and PSC Berbagi.",
    description:"Member of the Disaster Management division of Paramadina Social Care (PSC), a student activity unit at Paramadina University. The division is responsible for responding when disasters occur. Took part in two PSC work programs: PSC Peduli Kasih and PSC Berbagi.",
    tasks:["Part of the division responsible for disaster response when disasters occur.","Took part in the PSC work programs PSC Peduli Kasih and PSC Berbagi."],
    tools:"Disaster Management · Community Service · Teamwork",
    images:[...grp("PSC Peduli Kasih",["pscpedulikasih.jpg","pscpedulikasih3.jpg","pscpedulikasih4.jpg"]),...grp("PSC Berbagi",["pscberbagi.jpg","pscberbagi1.jpg","pscberbagi2.jpg"])] },
  { key:"exmazarts", cat:"leadership", type:"ORGANIZATION · EVENT DIVISION", title:"Exmazarts — Event Division", summary:"Event division member for the Exmazarts event.",
    description:"Member of the event division for Exmazarts at Paramadina University.",
    tasks:["Member of the event division, supporting event planning and execution."],
    tools:"Event Management · Teamwork",
    images:grp("Exmazarts",["exmazarts.jpg","exmazarts1.jpg","exmazarts2.jpg","exmazarts3.jpg","exmazarts4.jpg","exmazarts5.jpg"]) },
  { key:"paramora", cat:"leadership", type:"LEADERSHIP · EVENT MANAGEMENT", title:"PARAMORA 4.0 — Chair of the Organizing Committee", summary:"Led a 51-member committee for a 400+ participant student orientation.",
    description:"Chair of the Organizing Committee of PARAMORA 4.0: Paramadina – Mosaic of Radiance, the student orientation event at Paramadina University, September 2026.",
    tasks:["Led and coordinated a committee of 51 members in organizing a university student orientation event attended by 400+ participants.","Oversaw end-to-end event planning, preparation, and execution to ensure activities ran according to the established timeline and objectives.","Managed administrative correspondence and coordinated event licensing and permit arrangements with relevant stakeholders.","Supervised inter-division coordination, monitored task progress, and facilitated communication to ensure effective teamwork.","Oversaw overall event operations, coordinated problem-solving, and ensured smooth execution throughout the event."],
    tools:"Leadership · Event Management · Coordination · Administration · Stakeholder Communication",
    images:grp("PARAMORA 4.0",["paramora1.jpg","paramora2.jpg","paramora0.jpg","paramora.jpg","paramora1b.jpg","paramora4.jpg"]) },
  { key:"asdos", cat:"leadership", type:"TEACHING EXPERIENCE", title:"Teaching Assistant — Algorithms & Programming", summary:"Teaching assistant for the Programming Algorithms practicum.",
    description:"Teaching assistant for the Programming Algorithms practicum at Paramadina University across two semesters: September 2025 – January 2026 (12 students) and September 2026 – January 2027 (17 students).",
    tasks:["Appointed through an official campus decree (SK) for the 2026 semester.","Assisted students with C++ and Python fundamentals, including loops and functions.","Guided students through practicum exercises and assignments.","Helped evaluate student assignments."],
    tools:"C++ · Python · Teaching · Mentoring",
    images:[{src:"assets/asdos2025.jpg",cap:"Teaching assistant practicum — 2025"},{src:"assets/asdos2026.png",cap:"Official campus decree (SK) — Teaching Assistant, 2026"}] }
];

projects.forEach(p => {
  p.images = p.images.map((im, i) => {
    const o = typeof im === "string" ? { src: "assets/" + im } : im;
    o.cap = o.cap || `${p.title} — ${i + 1} / ${p.images.length}`;
    return o;
  });
});

/* ---------- Kartu project (dibuat dari data di atas) ---------- */
const grid = document.getElementById("projectGrid");
grid.innerHTML = projects.map((p, i) => `
  <article class="project-card" data-category="${p.cat}" data-tone="${p.cat.split(" ")[0]}" data-project="${p.key}">
    <div class="pc-bar"><i></i><i></i><i></i><span>${p.key}.proj</span><b>${String(i + 1).padStart(2, "0")}</b></div>
    <div class="project-body" role="button" tabindex="0" aria-label="Open ${p.title}">
      <p class="project-type">${p.type}</p><h3>${p.title}</h3><p>${p.summary}</p>
    </div>
    <div class="pc-foot"><span>${p.images.length} ${p.images.length > 1 ? "photos" : "photo"}</span><button class="open-project" aria-label="Open ${p.title}">open</button></div>
  </article>`).join("");

/* ---------- Lightbox: klik gambar untuk memperbesar ---------- */
const lb = document.getElementById("lightbox");
const lbStage = lb.querySelector(".lb-stage");
const lbImg = lb.querySelector("img");
let lbList = [], lbIdx = 0;
function lbShow(i) {
  lbIdx = (i + lbList.length) % lbList.length;
  const it = lbList[lbIdx];
  lbImg.src = it.src; lbImg.alt = it.cap;
  document.getElementById("lbCap").textContent = it.cap;
  document.getElementById("lbCount").textContent = `${lbIdx + 1} / ${lbList.length}`;
  lbStage.classList.remove("zoomed"); lbStage.scrollTo(0, 0);
  lb.classList.toggle("single", lbList.length < 2);
}
function lbOpen(list, i) { lbList = list; lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); lbShow(i); }
function lbClose() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); lbImg.removeAttribute("src"); }
lbImg.addEventListener("click", () => lbStage.classList.toggle("zoomed"));
lb.querySelector(".lb-prev").addEventListener("click", () => lbShow(lbIdx - 1));
lb.querySelector(".lb-next").addEventListener("click", () => lbShow(lbIdx + 1));
lb.querySelector(".lb-close").addEventListener("click", lbClose);
lbStage.addEventListener("click", e => { if (e.target === lbStage) lbClose(); });
let touchX = null;
lbStage.addEventListener("touchstart", e => { touchX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
lbStage.addEventListener("touchend", e => {
  if (touchX === null || lbStage.classList.contains("zoomed")) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 60) lbShow(lbIdx + (dx < 0 ? 1 : -1));
  touchX = null;
});

/* ---------- Popup detail project ---------- */
const modal = document.getElementById("projectModal");
const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
function openProject(key) {
  const item = projects.find(p => p.key === key);
  if (!item) return;
  document.getElementById("modalType").textContent = item.type;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalDescription").textContent = item.description;
  document.getElementById("modalTools").textContent = "TOOLS & SKILLS: " + item.tools;
  document.getElementById("modalTasks").replaceChildren(...item.tasks.map(t => { const li = document.createElement("li"); li.textContent = t; return li; }));
  const gallery = document.getElementById("modalGallery");
  gallery.replaceChildren(...item.images.map((im, i) => {
    const b = document.createElement("button");
    b.className = "gallery-item"; b.type = "button"; b.setAttribute("aria-label", "Enlarge: " + im.cap);
    const img = document.createElement("img");
    img.src = im.src; img.alt = im.cap; img.loading = "lazy";
    b.append(img);
    b.addEventListener("click", () => lbOpen(item.images, i));
    return b;
  }));
  document.getElementById("modalGalleryHint").textContent = `${item.images.length} ${item.images.length > 1 ? "images" : "image"} — click any image to enlarge and zoom`;
  const external = document.getElementById("modalExternal");
  if (item.link) { external.href = item.link; external.textContent = item.linkLabel || "View project ↗"; external.hidden = false; }
  else { external.hidden = true; external.removeAttribute("href"); }
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-panel").scrollTop = 0;
}
grid.querySelectorAll(".project-card").forEach(card => {
  const open = () => openProject(card.dataset.project);
  card.querySelector(".open-project").addEventListener("click", open);
  const vis = card.querySelector(".project-body");
  vis.addEventListener("click", open);
  vis.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
});
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => {
  if (lb.classList.contains("open")) {
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowRight") lbShow(lbIdx + 1);
    if (e.key === "ArrowLeft") lbShow(lbIdx - 1);
  } else if (e.key === "Escape") closeModal();
});

/* ---------- Filter + pagination (6 cards per screen) ---------- */
const PER = 6;
let page = 0, currentFilter = "all";
const allCards = [...grid.querySelectorAll(".project-card")];
function applyView() {
  const list = allCards.filter(c => currentFilter === "all" || c.dataset.category.split(" ").includes(currentFilter));
  const pages = Math.max(1, Math.ceil(list.length / PER));
  page = Math.min(page, pages - 1);
  allCards.forEach(c => { c.hidden = true; });
  list.slice(page * PER, page * PER + PER).forEach(c => { c.hidden = false; });
  const where = currentFilter === "all" ? "" : ` WHERE category = '${currentFilter}'`;
  document.getElementById("queryLine").textContent = `SELECT * FROM projects${where} LIMIT ${PER} OFFSET ${page * PER};`;
  const from = list.length ? page * PER + 1 : 0, to = Math.min(list.length, page * PER + PER);
  document.getElementById("queryCount").textContent = `-- rows ${from}-${to} of ${list.length}`;
  document.getElementById("pgInfo").textContent = `page ${page + 1} / ${pages}`;
  document.getElementById("pgPrev").disabled = page === 0;
  document.getElementById("pgNext").disabled = page >= pages - 1;
  document.querySelector(".pager").classList.toggle("single", pages === 1);
}
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter; page = 0; applyView();
  });
});
document.getElementById("pgPrev").addEventListener("click", () => { page--; applyView(); });
document.getElementById("pgNext").addEventListener("click", () => { page++; applyView(); });
applyView();

/* ---------- Ticker dividers between sections ---------- */
const WORDS = "DEVELOPER ✦ DATA ANALYST ✦ UI/UX ✦ DIGITAL MARKETING ✦ CONTENT ✦ SEO ✦ DASHBOARDS ✦ 3D ✦ ".repeat(3);
const TICK_COLORS = ["var(--hl)", "var(--cyan)", "var(--acc)", "var(--paper)", "var(--hl)"];
document.querySelectorAll(".ticker").forEach((t, i) => {
  t.style.color = TICK_COLORS[i % TICK_COLORS.length];
  t.innerHTML = `<div class="ticker-track" style="animation-direction:${i % 2 ? "reverse" : "normal"}"><span>${WORDS}</span><span>${WORDS}</span></div>`;
});

/* ---------- Scroll animations (career section) ---------- */
document.querySelectorAll(".gitlog li").forEach((li, i) => li.style.setProperty("--d", `${i * 0.1}s`));
const revealEls = document.querySelectorAll(".reveal, .pop-title, .gitlog");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.2 });
  revealEls.forEach(el => io.observe(el));
} else revealEls.forEach(el => el.classList.add("in"));

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => { const o = nav.classList.toggle("open"); menuToggle.setAttribute("aria-expanded", String(o)); });
nav.querySelectorAll("a").forEach(l => l.addEventListener("click", () => { nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); }));
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) { event.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); }
  });
});

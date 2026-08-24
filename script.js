/* =====================================================================
   RAMIRU THISSERA — PORTFOLIO
   All editable content lives at the top of this file.
   You should not need to touch anything below "DO NOT EDIT BELOW THIS
   LINE" to update your site.
   ===================================================================== */

// =========================
// WEBSITE CONTENT
// Edit the values below to update your name, bio, links and images.
// =========================
const SITE = {
  name: "Ramiru Thissera",
  profession: "Graphic Designer · Multimedia Designer",
  bio: "Ramiru Thissera is a graphic and multimedia designer interested in visual storytelling, experimental design and digital experiences.",

  // Replace images/profile.jpg and images/logo.png with your own files.
  profileImage: "images/profile.jpg",
  logoImage: "images/logo.png",

  // Contact — leave blank ("") to hide a link. Do not commit real info
  // you don't want public; this is a static site, so this is visible
  // to anyone who views the page source.
  email: "hello@ramiruthissera.com",
  instagram: "https://instagram.com/",
  behance: "https://behance.net/",
  linkedin: "https://linkedin.com/",

  skills: [
    "Graphic Design", "Multimedia Design", "Visual Communication",
    "Branding", "Social Media Design", "Poster Design",
    "Photo Manipulation", "Motion Graphics", "Creative Direction",
    "AI-assisted Design"
  ],

  software: [
    "Adobe Photoshop", "Adobe Illustrator", "Adobe Premiere Pro",
    "Adobe After Effects", "Figma", "Other creative tools"
  ]
};

// =========================
// PROJECTS
// ADD NEW PROJECTS HERE.
// Copy an existing project object, change the details, and add your
// image to images/projects/. "layout" controls the card size in the
// grid: "feature" (large), "standard" (medium), or "small".
// =========================
const projects = [
  {
    title: "Solstice — Visual Identity",
    category: "Graphic Design",
    year: "2026",
    image: "images/projects/project-01.jpg",
    description: "A complete visual identity system built around light, shadow and the changing seasons — logotype, colour system, and print collateral.",
    role: "Graphic Designer",
    tools: ["Illustrator", "Photoshop", "Figma"],
    process: "Started from hand sketches exploring solar motifs, then refined the mark digitally before building a flexible grid system for print and packaging applications.",
    gallery: [],
    layout: "feature"
  },
  {
    title: "Ember Music Festival",
    category: "Branding",
    year: "2026",
    image: "images/projects/project-02.jpg",
    description: "Poster series and social campaign for an independent music festival, translating a warm, nocturnal atmosphere into a bold typographic system.",
    role: "Multimedia Designer",
    tools: ["Photoshop", "After Effects"],
    process: "Developed a modular poster template that could flex across formats, then extended the system into short-form animated teasers for social.",
    gallery: [],
    layout: "standard"
  },
  {
    title: "Terra Skincare Packaging",
    category: "Packaging",
    year: "2025",
    image: "images/projects/project-03.jpg",
    description: "Editorial packaging design for a minimalist skincare line, using warm clay tones and restrained typography to communicate material honesty.",
    role: "Graphic Designer",
    tools: ["Illustrator", "Photoshop"],
    process: "Explored material references first — clay, linen, unbleached paper — before letting those textures inform the final packaging surfaces.",
    gallery: [],
    layout: "small"
  },
  {
    title: "Afterglow — Motion Reel",
    category: "Motion Graphics",
    year: "2025",
    image: "images/projects/project-04.jpg",
    description: "A short kinetic-type reel exploring the transition between day and night through colour, rhythm and sound design.",
    role: "Multimedia Designer",
    tools: ["After Effects", "Premiere Pro"],
    process: "Storyboarded to a temp music track, then animated in layered comps so colour grading could be tuned independently in the final pass.",
    gallery: [],
    layout: "small"
  },
  {
    title: "Field Notes — Editorial Layout",
    category: "Editorial Design",
    year: "2025",
    image: "images/projects/project-05.jpg",
    description: "Layout system for an independent design journal, balancing dense text with generous margins and a warm, tactile colour palette.",
    role: "Graphic Designer",
    tools: ["InDesign", "Illustrator"],
    process: "Built a strict baseline grid first, then intentionally broke it in a few spreads to give the journal rhythm and surprise.",
    gallery: [],
    layout: "standard"
  }
];

// =========================
// JOURNAL POSTS
// ADD NEW JOURNAL POSTS HERE.
// Copy an existing post object and change the date, time, text and
// (optional) image. Newest posts should be added to the TOP of this
// array so they appear first automatically.
// =========================
const journalPosts = [
  {
    date: "August 24, 2026",
    time: "9:32 AM",
    text: "Experimenting with a new visual direction today. Sometimes changing one small detail completely changes the feeling of a design.",
    image: "images/journal/post-01.jpg"
  },
  {
    date: "August 18, 2026",
    time: "6:04 PM",
    text: "Spent the afternoon studying how warm gradients behave under glass and translucency. There's something about deep red light that feels alive.",
    image: ""
  },
  {
    date: "August 11, 2026",
    time: "11:20 AM",
    text: "First round of poster concepts for Ember Festival are done. Three directions, one clear favourite — but I'll let it sit overnight before deciding.",
    image: "images/journal/post-02.jpg"
  }
];

/* =====================================================================
   DO NOT EDIT BELOW THIS LINE
   (unless you're comfortable with JavaScript)
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("aboutBio").textContent = SITE.bio;

  renderCurrentlyCreating();
  renderProjects();
  renderJournal();
  renderTags("skillsTags", SITE.skills);
  renderTags("softwareTags", SITE.software);
  renderContactLinks();

  initNavScroll();
  initMobileMenu();
  initReveal();
  initCursorGlow();
  initModal();
});

/* ---------------- Currently Creating ---------------- */
function renderCurrentlyCreating(){
  const el = document.getElementById("currentlyText");
  if (journalPosts.length){
    el.textContent = `"${journalPosts[0].text}"`;
  } else if (projects.length){
    el.textContent = `Working on “${projects[0].title}” — ${projects[0].category}.`;
  } else {
    el.textContent = "Exploring new visual directions through light, typography and motion.";
  }
}

/* ---------------- Projects grid ---------------- */
function renderProjects(){
  const grid = document.getElementById("workGrid");
  grid.innerHTML = "";

  projects.forEach((project, index) => {
    const card = document.createElement("article");
    const layoutClass = project.layout === "feature" ? "project-card--feature"
                        : project.layout === "small" ? "project-card--small" : "";
    card.className = `project-card ${layoutClass}`.trim();
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View case study: ${project.title}`);

    card.innerHTML = `
      <img class="project-card__img" src="${project.image}" alt="${project.title}" loading="lazy"
           onerror="this.dataset.empty='true'; this.parentElement.querySelector('.project-card__placeholder').style.display='flex';">
      <div class="project-card__placeholder" style="display:none;">Add ${project.image}</div>
      <div class="project-card__scrim"></div>
      <div class="project-card__info">
        <div class="project-card__meta"><span>${project.category}</span><span>${project.year}</span></div>
        <h3 class="project-card__title">${project.title}</h3>
        <p class="project-card__desc">${project.description}</p>
      </div>
    `;

    const open = () => openProjectModal(index);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); open(); } });

    grid.appendChild(card);
  });
}

/* ---------------- Journal feed ---------------- */
function renderJournal(){
  const feed = document.getElementById("journalFeed");
  feed.innerHTML = "";

  const initials = SITE.name.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase();

  journalPosts.forEach(post => {
    const el = document.createElement("article");
    el.className = "journal-post glass reveal";
    el.innerHTML = `
      <div class="journal-post__head">
        <div class="journal-post__avatar">${initials}</div>
        <div class="journal-post__who">
          <div class="journal-post__name">${SITE.name}</div>
          <div class="journal-post__time">${post.date} · ${post.time}</div>
        </div>
      </div>
      <p class="journal-post__text">${post.text}</p>
      ${post.image ? `<img class="journal-post__img" src="${post.image}" alt="" loading="lazy" onerror="this.remove();">` : ""}
    `;
    feed.appendChild(el);
  });

  if (!journalPosts.length){
    feed.innerHTML = `<p style="color:var(--ivory-faint); text-align:center;">No journal posts yet — add one in script.js.</p>`;
  }
}

/* ---------------- Tags (skills / software) ---------------- */
function renderTags(containerId, items){
  const el = document.getElementById(containerId);
  el.innerHTML = items.map(item => `<span class="tag">${item}</span>`).join("");
}

/* ---------------- Contact links ---------------- */
function renderContactLinks(){
  const el = document.getElementById("contactLinks");
  const links = [
    SITE.email ? { label: "Email", href: `mailto:${SITE.email}` } : null,
    SITE.instagram ? { label: "Instagram", href: SITE.instagram } : null,
    SITE.behance ? { label: "Behance", href: SITE.behance } : null,
    SITE.linkedin ? { label: "LinkedIn", href: SITE.linkedin } : null,
  ].filter(Boolean);

  el.innerHTML = links.map(l =>
    `<a class="contact__link" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`
  ).join("");
}

/* ---------------- Nav scroll state ---------------- */
function initNavScroll(){
  const nav = document.getElementById("nav");
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------------- Mobile menu ---------------- */
function initMobileMenu(){
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");

  const close = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
}

/* ---------------- Scroll reveal ---------------- */
function initReveal(){
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)){
    targets.forEach(t => t.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });

  targets.forEach(t => io.observe(t));
}

/* ---------------- Cursor glow (desktop only) ---------------- */
function initCursorGlow(){
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;
  if (prefersReduced || isTouch) return;

  const glow = document.querySelector(".cursor-glow");
  let raf = null;

  window.addEventListener("mousemove", (e) => {
    glow.classList.add("is-active");
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    });
  }, { passive: true });

  window.addEventListener("mouseleave", () => glow.classList.remove("is-active"));
}

/* ---------------- Project detail modal ---------------- */
let lastFocusedEl = null;

function initModal(){
  const modal = document.getElementById("projectModal");
  const backdrop = document.getElementById("modalBackdrop");
  const closeBtn = document.getElementById("modalClose");

  const close = () => {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocusedEl) lastFocusedEl.focus();
  };

  backdrop.addEventListener("click", close);
  closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) close();
  });
}

function openProjectModal(index){
  const project = projects[index];
  const modal = document.getElementById("projectModal");
  lastFocusedEl = document.activeElement;

  document.getElementById("modalImage").src = project.image;
  document.getElementById("modalImage").alt = project.title;
  document.getElementById("modalCategory").textContent = project.category;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalYear").textContent = project.year;
  document.getElementById("modalDescription").textContent = project.description;
  document.getElementById("modalRole").textContent = project.role;
  document.getElementById("modalTools").innerHTML = project.tools.map(t => `<span class="tag">${t}</span>`).join("");

  const processWrap = document.getElementById("modalProcessWrap");
  if (project.process){
    processWrap.style.display = "";
    document.getElementById("modalProcess").textContent = project.process;
  } else {
    processWrap.style.display = "none";
  }

  const gallery = document.getElementById("modalGallery");
  gallery.innerHTML = (project.gallery || []).map(src =>
    `<img src="${src}" alt="${project.title} — additional artwork" loading="lazy" onerror="this.remove();">`
  ).join("");

  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

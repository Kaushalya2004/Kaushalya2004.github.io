/* ==========================================================
   1. EDIT YOUR CONTENT HERE
   ========================================================== */

// Optional: a form service URL (e.g. Formspree). Empty = open the visitor's email app.
const FORM_ENDPOINT = "";

// category: "uiux" | "creative" | "hardware"
// gallery items are [file, caption]. shape: "phone" | "tall" | "" (wide)
const shots = (folder, ext, names) => names.map(([file, caption]) => [`images/${folder}/${file}.${ext}`, caption]);

const PROJECTS = [
  {
    title: "Brewly",
    category: "uiux",
    tag: "Mobile UI/UX",
    summary: "A mobile ordering app for a coffee shop, from welcome screen to order tracking.",
    image: "images/brewly/cover.jpg",
    shape: "phone",
    gallery: shots("brewly", "webp", [
      ["welcome", "Welcome"], ["sign-in", "Sign In"], ["home", "Home Feed"], ["menu", "Coffee Menu"],
      ["product", "Product Options"], ["cart", "Cart"], ["checkout", "Checkout"],
      ["order-placed", "Order Placed"], ["tracking", "Track Order"], ["profile", "Profile"]
    ]),
    problem: "Ordering coffee on mobile should be seamless and joyful. Traditional apps often suffer from cluttered interfaces, confusing navigation, and disjointed checkout flows that cause cart abandonment.",
    role: "UI/UX design.",
    solution: "A streamlined, intuitive user flow—from welcome and personalized home feed to granular product customization, swift checkout, and real-time live order tracking—all unified under a cohesive design system.",
    result: "10 fully-connected high-fidelity screens optimized for mobile UX, improving task completion speed and order clarity with a consistent visual style.",
    tools: ["User Flows", "Wireframing", "Prototyping", "Design System"]
  },
  {
    title: "Bodime",
    category: "uiux",
    image: "images/bodime/cover.png",
    shape: "phone",
    // Bodime: seven separate screens, in the order a user meets them
    gallery: shots("bodime", "png", [
      ["Home", "Welcome"], ["CreateRoom", "Create Room"], ["RoomSettings", "Room Settings"],
      ["HomeDashboard", "Dashboard"], ["AddExpense", "Add Expense"],
      ["BalanceSettle", "Balance & Settle Up"], ["Activity", "Activity History"]
    ]),
    problem: "Shared boarding expenses among roommates often lead to missed tracking, awkward money reminders, and confusion when settling balances at the end of the month.",
    solution: "Designed Bodime — a clean mobile expense-tracking and splitting experience tailored for students and boarding roommates. Features onboarding, shared room setup, instant expense logging, live balance calculations, history logs, and instant settle-up flows.",
    result: "A comprehensive end-to-end mobile app UI/UX case study featuring user-centric boarding workflows, intuitive visual hierarchy, and an interactive Figma prototype.",
    role: "UI/UX Designer · Solo Case Study",
    tools: ["Figma", "Canva", "UI/UX Design", "Prototyping"]
  },
  {
    title: "Mind Blaster",
    category: "creative",
    tag: "Creative Coding",
    summary: "A grid-based bomb-avoidance game built in Processing.",
    image: "images/mind-blaster/cover.jpg",
    shape: "",
    gallery: [["images/mind-blaster/Mind_Blaster.png", "Game window"], ...shots("mind-blaster", "jpg", [
      ["game", "Game over screen"], ["processing", "Running in Processing"], ["mockup", "Early concept mock-up"]
    ])],
    problem: "Design an engaging grid-based bomb-avoidance game where every click carries real risk, requiring players to balance deduction, timing, and nerve without cluttered controls.",
    role: "Group project (team of three).",
    solution: "Built an algorithmic board generator in Processing with randomized mine placement, clue-number reveal logic, live countdown/score tracking, three-life risk management, custom sound effects, and instant restart.",
    result: "A complete, playable desktop game build with responsive feedback, clear HUD readability, and a submitted presentation/demo flow.",
    tools: ["Processing", "Java", "Interaction Design"]
  },
  {
    title: "Baymax",
    category: "hardware",
    tag: "Hardware/IoT",
    summary: "An autonomous fire-detection robot.",
    image: "images/baymax/cover.jpg",
    shape: "tall",
    gallery: shots("baymax", "jpg", [
      ["front", "Front view • Sensor Array & Chassis"],
      ["side", "Side view • Motor Assembly & Profile"],
      ["top", "Top view • Circuit Layout & Component Wiring"]
    ]),
    problem: "Early fire detection needs a system that can move. Standard fire detection systems are stationary, so they only watch the spot where they are installed.",
    role: "Team project.",
    solution: "Developed an autonomous fire-detection rover equipped with flame modules, obstacle-avoidance logic, and motor drive systems.",
    result: "A working Hardware V1 proof-of-concept integrating an Arduino microcontroller, autonomous roaming behavior, and flame sensor thresholds.",
    tools: ["Hardware Prototyping", "Sensors", "IoT"]
  }
];

// Certificates: [title, issuer and date, file name in images/certificates/]
const CERTIFICATES = [
  ["Coding Bootcamp × Software Solution Development", "University of Vavuniya · April 2026", "coding-bootcamp"],
  ["Introduction to Graphic Design: Basics of UI/UX", "Simplilearn SkillUp · May 2026", "graphic-design"],
  ["Introduction to GitHub & GitHub Actions", "Microsoft Student Ambassadors workshop · July 2026", "github-actions"],
  ["OOPs in Java", "Simplilearn SkillUp · August 2026", "java-oop"],
  ["Introduction to Artificial Intelligence", "Simplilearn SkillUp · July 2026", "intro-ai"],
  ["Introduction to Cybersecurity", "Cisco Networking Academy · April 2026", "cybersecurity"],
  ["IT, Microsoft Office & AI Tools Specialist", "The Advanced Learning Institute · August 2025", "it-office-ai"],
  ["3D Printing", "HP LIFE · December 2026", "3d-printing"],
  ["AI for Beginners", "HP LIFE · April 2026", "ai-beginners"],
  ["Introduction to Cybersecurity Awareness", "HP LIFE · May 2026", "cyber-awareness"],
  ["Business Email", "HP LIFE · April 2026", "business-email"],
  ["Preliminary English Course", "The Advanced Learning Institute · September 2025", "english"]
].map(([title, issuer, file]) => ({ title, issuer, file: `images/certificates/${file}.jpg` }));

/* ==========================================================
   2. HELPERS
   ========================================================== */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Creates an element with a class and optional text
function el(tag, className = "", text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

// Hides a missing image so the fallback text shows
function guard(img) {
  img.addEventListener("error", () => (img.hidden = true));
  if (img.complete && img.getAttribute("src") && !img.naturalWidth) img.hidden = true;
}

function imageSlot(src, alt, fallback) {
  const box = el("div", "media thumb");
  const img = el("img");
  img.alt = alt;
  img.loading = "lazy";
  guard(img);
  img.src = src;
  box.append(el("span", "", fallback), img);
  return box;
}

$$("img").forEach(guard);

/* ==========================================================
   3. THEME
   ========================================================== */
const themeButton = $("#theme-toggle");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const light = theme === "light";
  themeButton.textContent = light ? "🌙" : "☀️";
  themeButton.setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} mode`);
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved === "light" ? "light" : "dark");

themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch {}
  drawParticles();
});

/* ==========================================================
   4. NAVIGATION
   ========================================================== */
const menuButton = $("#menu-toggle");
const navLinks = $("#nav-links");

function setMenu(open) {
  navLinks.classList.toggle("show", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuButton.textContent = open ? "✕" : "☰";
}
menuButton.addEventListener("click", () => setMenu(!navLinks.classList.contains("show")));
navLinks.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
document.addEventListener("click", (e) => !e.target.closest(".navbar") && setMenu(false));

// Progress bar and active section link
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const ratio = max > 0 ? Math.min(scrollY / max, 1) : 0;
  $("#progress").style.transform = `scaleX(${ratio})`;

  let current = "home";
  $$("main section[id]").forEach((section) => {
    if (section.getBoundingClientRect().top < innerHeight * 0.4) current = section.id;
  });
  if (ratio > 0.99) current = "contact";
  $$("a", navLinks).forEach((a) => {
    if (a.hash === `#${current}`) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);

/* ==========================================================
   5. MODAL (shared)
   ========================================================== */
const modal = $("#modal");
const modalBody = $("#modal-body");

function openModal(title, ...content) {
  $("#modal-title").textContent = title;
  // Plain header by default (certificates); openCaseStudy() adds the rest
  modal.classList.remove("case", "obsidian", "dot-status", "cert-view");
  $("#modal-subtitle").hidden = $("#modal-status").hidden = true;
  $("#lightbox").hidden = true;
  modalBody.replaceChildren(...content);
  modal.showModal(); // focus handling and Esc are built in
  modal.scrollTop = 0;
  document.body.classList.add("locked");
}
$(".close", modal).addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => e.target === modal && modal.close());
modal.addEventListener("close", () => {
  document.body.classList.remove("locked");
  modalBody.replaceChildren();
});

/* ==========================================================
   6. PROJECTS
   ========================================================== */
/* ---------- Case-study modal content (EDIT HERE) ---------- */
// SWAP: fill "timeline" (e.g. "Aug – Sep 2026"). An empty one is not shown.
const CASE_INFO = {
  "Brewly": {
    subtitle: "Mobile Coffee Ordering & Tracking App — Case Study",
    status: "✓ Completed · 10 Screens",
    prototype: "https://www.figma.com/proto/EmJQnVBp7XG7cJZw7MmZPj/2024-ICTS-077_Brewly?node-id=1-3&p=f&viewport=44%2C249%2C0.17&t=sKA3n6NGw4zCLNcL-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A3&page-id=1%3A2",
    role: "UI/UX Design · Product Prototyping",
    timeline: "2 Weeks · Design Sprint",
    tools: ["Figma", "User Flows", "Wireframing", "Prototyping", "Design System"],
    swatchTitle: "Design System Palette",
    swatches: [["Coffee", "#4B2E1E"], ["Cream", "#FDF6EC"], ["Caramel", "#E5A93C"], ["Success", "#10B981"]],
    glassRepo: true, // amber glass GitHub button
    highlights: [
      "Size, milk and quantity are chosen on one product screen, eliminating extra steps.",
      "Checkout offers pick up or delivery, with card or cash option.",
      "Real-time order tracking shows estimated arrival time and each step of preparation."
    ],
    highlightIcons: ["sliders", "card", "clock"]
  },
  "Bodime": {
    subtitle: "Boarding House Expense-Splitting & Tracking Mobile App — UI/UX Case Study",
    status: "✓ Completed · UI/UX Concept",
    prototype: "https://www.figma.com/proto/kaqvWt7hHyCrc9giPNHDar/Bodime?node-id=1-2&p=f&viewport=-1271%2C-70%2C0.59&t=tvheMtGPj3s3zLtB-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
    glassRepo: true,
    timeline: "Independent Project · UI/UX Sprint",
    specsTitle: "System Features",
    specs: ["Room Setup", "Expense Split", "Balances", "History Log"],
    specChips: true, // rounded chips like Brewly, not a bordered grid
    galleryClass: "framed", // #121622 frame behind each screen
    highlights: [
      ["Roommate Grouping", "Seamless setup for shared rooms and joint expense groups."],
      ["Fair Split Calculations", "Instant equal or customized splitting for bills, rent, and groceries."],
      ["Easy Settle-Up", "Clear net debt views and easy balance resolution indicators."],
      ["Student-Centered UI", "High-contrast, clean boarding-life aesthetics and quick-add actions."]
    ],
    highlightIcons: ["people", "chart", "card", "phone"]
  },
  "Mind Blaster": {
    subtitle: "Grid-Based Bomb-Avoidance Game — Case Study",
    status: "✓ Completed · Playable Game",
    role: "Group Project (Team of Three) · Creative Coding & Game Logic",
    timeline: "Coursework Sprint · Processing Build",
    tools: ["Processing", "Java", "Interaction Design"],
    specs: ["Grid Logic", "Audio Synth", "Score State", "Event Loop"],
    glassRepo: true,
    highlights: [
      "Number clues help players judge the risk of the next click cleanly.",
      "Countdown timer, score, and remaining lives stay clearly visible during play.",
      "Custom audio cues and one-key/button restart keep replay loops fast."
    ],
    highlightIcons: ["hash", "clock", "sound"]
  },
  "Baymax": {
    subtitle: "Autonomous Fire-Detection Robot — Case Study",
    status: "✓ Hardware V1 · Prototype",
    statusDot: true,
    obsidian: true,
    role: "Hardware & IoT Prototyping · Physical Computing",
    timeline: "Coursework Project · Hardware V1",
    toolsTitle: "Core Components",
    tools: ["Hardware Prototyping", "Sensor Integration", "Arduino Uno", "Robotics & IoT"],
    dots: [["Flame Sensor Array", "#E5A93C"], ["Ultrasonic Ranging", "#10B981"], ["Motor Drive Shield", "#38BDF8"],
      ["Breadboard Circuitry", "#F43F5E"]],
    highlightTitle: "Key Engineering & UX Highlights",
    highlights: [
      ["Autonomous Rover Navigation", "Dual motor drives, ultrasonic hazard avoidance, and 360° flame detection modules."],
      ["Practical Embedded Power", "Compact battery pack, custom chassis layout, and integrated sensor signal routing."]
    ],
    highlightIcons: ["Robotics & IoT", "battery"]
  }
};

// Small "heading + content" block
function block(heading, ...content) {
  const box = el("section", "case-block");
  box.append(el("h4", "", heading), ...content);
  return box;
}

/* Inline icons: 24x24 line icons that follow the text colour */
const ICONS = {
  "Figma": '<path d="M12 3H9a3 3 0 0 0 0 6h3zM12 3h3a3 3 0 0 1 0 6h-3zM12 9H9a3 3 0 0 0 0 6h3zM12 15H9a3 3 0 1 0 3 3z"/><circle cx="15" cy="12" r="3"/>',
  "User Flows": '<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="7" r="2.5"/><path d="M6 7.5v9M18 9.500a8 8 0 0 1-9 7.500"/>',
  "Wireframing": '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>',
  "Prototyping": '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  "Design System": '<path d="m12 3 9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  "Processing": '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  "Java": '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.500a2.500 2.500 0 0 1 0 5H16M8 3v3M12 3v3"/>',
  "Interaction Design": '<path d="m5 3 14 7-6 2-2 6z"/>',
  hash: '<path d="M5 9h15M4 15h15M10 4 8 20M16 4l-2 16"/>',
  sound: '<path d="M11 5 6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',
  "Hardware Prototyping": '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  "Sensor Integration": '<circle cx="12" cy="12" r="2"/><path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
  "Arduino Uno": '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  "Robotics & IoT": '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13v1M15 13v1M9 17h6M2 13v3M22 13v3"/>',
  battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M22 11v2M7 11v2M11 11v2"/>',
  "Canva": '<circle cx="12" cy="12" r="9"/><path d="M15 9.500a4 4 0 1 0 0 5"/>',
  "UI/UX Design": '<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  "Interactive Prototype": '<path d="M8 5v14l11-7z"/>',
  people: '<circle cx="9" cy="8" r="3.500"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M16 5a3 3 0 0 1 0 6M18 14c2.500.500 4 2.500 4 6"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.160 19.490c.5.090.680-.220.680-.480v-1.690c-2.780.6-3.370-1.340-3.370-1.340-.450-1.160-1.110-1.470-1.110-1.470-.910-.620.070-.610.070-.610 1 .070 1.530 1.030 1.530 1.030.890 1.530 2.340 1.090 2.910.830.090-.650.350-1.090.630-1.340-2.220-.250-4.550-1.110-4.550-4.940 0-1.090.390-1.980 1.030-2.680-.1-.250-.450-1.270.1-2.650 0 0 .840-.270 2.750 1.020a9.580 9.580 0 0 1 5 0c1.910-1.290 2.750-1.020 2.750-1.020.550 1.380.2 2.400.1 2.650.640.7 1.030 1.590 1.030 2.680 0 3.840-2.340 4.680-4.570 4.930.360.310.680.920.680 1.850V21c0 .270.180.580.690.480A10 10 0 0 0 12 2z"/>'
};

function icon(name) {
  const box = el("span", "ico");
  box.setAttribute("aria-hidden", "true");
  box.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
  return box;
}

function chipList(items, withIcons) {
  const list = el("ul", "chips");
  list.append(...items.map((t) => {
    const item = el("li", "", t);
    if (withIcons && ICONS[t]) item.prepend(icon(t));
    return item;
  }));
  return list;
}

function caseStudy(p) {
  const info = CASE_INFO[p.title];
  const repo = CARD_INFO[p.title].repo; // no repo = no GitHub button

  // Left column: story and highlights
  const story = el("div", "case-story");
  const highlights = el("ul", "highlights");
  highlights.append(...info.highlights.map((t, i) => {
    // [title, text] pairs get a bold title; plain strings stay as they are
    const item = el("li", "", Array.isArray(t) ? "" : t);
    if (Array.isArray(t)) {
      const line = el("span");
      line.append(el("strong", "", `${t[0]}: `), t[1]);
      item.append(line);
    }
    if (info.highlightIcons) {
      item.className = "with-icon";
      item.prepend(icon(info.highlightIcons[i]));
    }
    return item;
  }));
  story.append(
    block("Problem", el("p", "", p.problem)),
    block("Solution", el("p", "", p.solution)),
    block("Result & Outcome", el("p", "", p.result)),
    block(info.highlightTitle || "Key UX Highlights", highlights)
  );

  // Right column: metadata card
  const meta = el("aside", "case-meta");
  meta.append(block("Role", el("p", "", info.role || p.role)));
  if (info.timeline) meta.append(block("Timeline", el("p", "", info.timeline)));
  meta.append(block(info.toolsTitle || "Core Tools", chipList(info.tools || p.tools, info.glassRepo || info.obsidian)));
  if (info.swatches) {
    const swatches = el("ul", "swatches");
    swatches.append(...info.swatches.map(([name, hex]) => {
      const item = el("li");
      const dot = el("i");
      dot.style.background = hex;
      item.title = `${name} ${hex}`;
      item.append(dot, el("span", "", name));
      return item;
    }));
    meta.append(block(info.swatchTitle || "Design System", swatches));
  }
  if (info.specs) {
    const specs = chipList(info.specs);
    specs.className = info.specChips ? "chips" : "specs";
    meta.append(block(info.specsTitle || "Engine Specifications", specs));
  }
  if (info.dots) {
    const list = el("ul", "dot-list");
    list.append(...info.dots.map(([name, hex]) => {
      const item = el("li", "", name);
      item.style.setProperty("--dot", hex);
      return item;
    }));
    meta.append(block("Hardware Specifications", list));
  }
  if (info.prototype) {
    const live = el("a", "gh-glass proto-link");
    live.href = info.prototype;
    live.target = "_blank";
    live.rel = "noopener noreferrer";
    live.append(icon("Prototyping"), el("span", "", "View Live Prototype"), icon("arrow"));
    meta.append(live);
  }
  if (repo && info.glassRepo) {
    const link = repoLink(repo, p.title, "gh-glass modal-repo");
    link.replaceChildren(icon("github"), el("span", "", "View Repository on GitHub"), icon("arrow"));
    link.removeAttribute("aria-label"); // the visible text already names it
    meta.append(link);
  } else if (repo) {
    meta.append(repoLink(repo, p.title, "btn modal-repo"));
  }

  const top = el("div", "case-grid");
  top.append(story, meta);

  // Gallery: phone screens get numbered steps
  const screens = p.shape === "phone";
  const count = String(p.gallery.length).padStart(2, "0");
  const gallery = el("div", `gallery ${p.shape}${screens ? " steps" : ""} ${info.galleryClass || ""}`);
  gallery.append(...p.gallery.map(([src, caption], i) => {
    const button = el("button", "shot");
    button.type = "button";
    button.append(imageSlot(src, `${p.title}: ${caption}`, caption));
    if (screens) button.append(el("small", "", `Step ${String(i + 1).padStart(2, "0")}`));
    button.append(el("span", "", caption));
    button.addEventListener("click", () => openLightbox(p.gallery, i, button));
    return button;
  }));

  const section = el("section", "case-gallery");
  section.append(
    el("h4", "", info.galleryTitle || (screens ? "Interactive Screen Gallery" : "Project Gallery")),
    el("p", "", info.galleryNote || (screens
      ? `${p.gallery.length} Key screens mapping the end-to-end user journey (01 — ${count})`
      : "Select a picture to view it larger.")),
    gallery
  );

  return [top, section];
}

function openCaseStudy(p) {
  const info = CASE_INFO[p.title];
  openModal(p.title, ...caseStudy(p));
  modal.classList.add("case");
  modal.classList.toggle("obsidian", Boolean(info.glassRepo || info.obsidian));
  modal.classList.toggle("dot-status", Boolean(info.statusDot));
  $("#modal-subtitle").textContent = info.subtitle;
  $("#modal-status").textContent = info.status;
  $("#modal-subtitle").hidden = $("#modal-status").hidden = false;
}

/* ---------- Screen lightbox (inside the modal) ---------- */
const lightbox = $("#lightbox");
let shotList = [];
let shotIndex = 0;
let shotOpener = null;

function showShot(index) {
  shotIndex = (index + shotList.length) % shotList.length;
  const [src, caption] = shotList[shotIndex];
  $("#lightbox-img").src = src;
  $("#lightbox-img").alt = caption;
  $("#lightbox-caption").textContent = `${caption} (${shotIndex + 1} of ${shotList.length})`;
}
function openLightbox(list, index, opener) {
  shotList = list;
  shotOpener = opener;
  showShot(index);
  lightbox.hidden = false;
  $(".lightbox-close").focus();
}
function closeLightbox() {
  lightbox.hidden = true;
  shotOpener?.focus({ preventScroll: true });
}
$(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => e.target === lightbox && closeLightbox());
$("#lightbox-prev").addEventListener("click", () => showShot(shotIndex - 1));
$("#lightbox-next").addEventListener("click", () => showShot(shotIndex + 1));
// Esc closes the preview first; a second Esc closes the modal
modal.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
  if (e.key === "ArrowLeft") showShot(shotIndex - 1);
  if (e.key === "ArrowRight") showShot(shotIndex + 1);
});

function card({ title, tag, summary, thumb, action, onOpen }) {
  const article = el("article", "card item");
  const body = el("div", "item-body");
  const button = el("button", "open", action);
  button.type = "button";
  button.setAttribute("aria-haspopup", "dialog");
  button.addEventListener("click", onOpen);
  if (tag) body.append(el("p", "tag", tag));
  body.append(el("h3", "", title), el("p", "", summary), button);
  article.append(thumb, body);
  return article;
}

/* ---------- Card details (EDIT HERE) ---------- */
// SWAP: paste the exact repository links. No "repo" line = no GitHub button.
const CARD_INFO = {
  "Brewly": {
    category: "UI/UX Design · Mobile App",
    repo: "https://github.com/Kaushalya2004/Brewly",
    badges: ["01 · Case Study", "UI/UX Design", "✓ Completed · Prototype Live"],
    pill: "Interactive Flow · 10 Screens",
    text: "A multi-screen mobile coffee ordering and tracking experience designed with thorough user research, user journey mapping, and a custom design system.",
    chips: ["Figma", "UI Flows", "Design System", "Mobile"],
    impact: "8+ user flows, comprehensive components & interactive micro-interactions."
  },
  "Bodime": {
    repo: "https://github.com/Kaushalya2004/Bodime",
    category: "UI/UX Design · Mobile App",
    badges: ["02 · Case Study", "UI/UX Design", "✓ Completed · UI/UX Concept"],
    pill: "Mobile App · 7 Screens",
    text: "A dedicated boarding house expense-splitting & tracking mobile app UI/UX case study. Solves shared student boarding bills with roommate grouping, live splitting, and instant balance settlement.",
    chips: ["Figma", "Canva", "UI/UX Design", "Prototyping"],
    impact: "Room setup, expense splitting and settle-up in one flow"
  },
  "Mind Blaster": {
    category: "Creative Coding · Interactive Game",
    repo: "https://github.com/Kaushalya2004/Mind_Blaster/tree/main/Mind_Blaster",
    image: "images/mind-blaster/Mind_Blaster.png",
    badges: ["03 · Game Build", "Processing / Java", "✓ Build Live"],
    pill: "2D Grid Engine",
    text: "A grid-based bomb-avoidance game built in Processing, featuring custom audio generation, score tracking, pathing logic, and algorithmic board generation.",
    chips: ["Processing", "Java", "Game Logic", "Custom Audio"],
    impact: "Dynamic difficulty scaling, procedural board logic & interactive sound effects."
  },
  "Baymax": {
    category: "Hardware / IoT · Physical Computing",
    badges: ["04 · Prototype", "Hardware / IoT", "Hardware V1"],
    pill: "Arduino Uno · 4 Sensors",
    text: "An autonomous fire-detection robot that uses flame and obstacle sensors to roam and detect fire.",
    chips: ["IoT / Sensors", "Arduino", "Robotics"],
    impact: "Real-time ultrasonic obstacle sensing & autonomous flame detection logic."
  }
};

function repoLink(url, title, className) {
  const link = el("a", className, "GitHub ↗");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `${title} on GitHub`);
  return link;
}

function projectCard(p) {
  const info = CARD_INFO[p.title];
  const article = el("article", "card item project");
  article.dataset.category = p.category;

  // Picture with badges on top and a pill at the bottom right
  const media = imageSlot(info.image || p.image, `${p.title} preview`, `${p.title} preview`);
  media.classList.add(`media-${p.category}`);
  const badges = el("ul", "badges-top");
  badges.append(...info.badges.map((b) => el("li", "", b)));
  media.append(badges, el("span", "pill", info.pill));

  const chips = el("ul", "tech");
  chips.append(...info.chips.map((c) => el("li", "", c)));

  const impact = el("p", "impact");
  impact.append(el("strong", "", "Impact: "), info.impact);

  const open = el("button", "study", "View case study →");
  open.type = "button";
  open.setAttribute("aria-haspopup", "dialog");
  open.addEventListener("click", () => openCaseStudy(p));

  const actions = el("div", "project-actions");
  actions.append(open);
  if (info.repo) actions.append(repoLink(info.repo, p.title, "repo"));

  const body = el("div", "item-body");
  body.append(el("h3", "", p.title), el("p", "", info.text), chips, impact, actions);
  if (info.category) body.prepend(el("small", "card-category", info.category));
  article.append(media, body);
  return article;
}

PROJECTS.forEach((p) => $("#project-grid").append(projectCard(p)));

$$(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.dataset.filter;
    $$(".filter").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    $$("#project-grid .item").forEach((item) => {
      item.hidden = choice !== "all" && item.dataset.category !== choice;
    });
    onScroll();
  });
});

/* ==========================================================
   7. CERTIFICATES AND LIGHTBOX
   ========================================================== */
// Extra details per file name: [filter categories, issuer group]  (EDIT HERE)
const CERT_INFO = {
  "coding-bootcamp": [["coding", "workshop"], "University & Industry Partners"],
  "graphic-design": [["design"], "Simplilearn SkillUp"],
  "github-actions": [["coding", "workshop"], "University & Industry Partners"],
  "java-oop": [["coding"], "Simplilearn SkillUp"],
  "intro-ai": [["coding"], "Simplilearn SkillUp"],
  "cybersecurity": [["security"], "University & Industry Partners"],
  "it-office-ai": [["security"], "The Advanced Learning Institute"],
  "3d-printing": [["design"], "HP LIFE"],
  "ai-beginners": [["coding"], "HP LIFE"],
  "cyber-awareness": [["security"], "HP LIFE"],
  "business-email": [["workshop"], "HP LIFE"],
  "english": [["workshop"], "The Advanced Learning Institute"]
};
const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

// Read the date out of "Issuer · Month Year", then sort newest first
const certs = CERTIFICATES.map((cert) => {
  const [by, when] = cert.issuer.split(" · ");
  const [month, year] = when.split(" ");
  const [categories, group] = CERT_INFO[cert.file.split("/").pop().replace(".jpg", "")];
  return { ...cert, by, when, categories, group, order: Number(year) * 12 + MONTHS.indexOf(month) };
}).sort((a, b) => b.order - a.order);

certs.forEach((cert, i) => {
  cert.node = card({
    title: cert.title,
    summary: cert.by,
    thumb: imageSlot(cert.file, cert.title, "Certificate"),
    action: "View certificate →",
    onOpen: () => openCertificate(i)
  });
  cert.node.classList.add("cert");
  $(".item-body p", cert.node).after(el("p", "cert-date", cert.when));
});

let certFilter = "all";
let grouped = true;
let visibleCerts = [];

function certList(items) {
  const list = el("div", "grid cert-list");
  list.append(...items.map((cert) => cert.node));
  return list;
}

function renderCertificates() {
  visibleCerts = certs.filter((c) => certFilter === "all" || c.categories.includes(certFilter));
  if (!grouped) return $("#cert-grid").replaceChildren(certList(visibleCerts));

  // The list is already sorted, so groups and their cards come out newest first
  const groups = new Map(); // only issuers with a match get a header
  visibleCerts.forEach((c) => groups.set(c.group, [...(groups.get(c.group) || []), c]));
  visibleCerts = [...groups.values()].flat(); // Prev/Next follows the screen order
  $("#cert-grid").replaceChildren(...[...groups].map(([name, items]) => {
    const section = el("section", "cert-group");
    const heading = el("h3", "", name);
    heading.append(el("span", "count", String(items.length)));
    section.append(heading, certList(items));
    return section;
  }));
}

$$(".cert-filter").forEach((button) => {
  button.addEventListener("click", () => {
    certFilter = button.dataset.cert;
    $$(".cert-filter").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    renderCertificates();
    onScroll();
  });
});
$("#cert-group").addEventListener("click", (e) => {
  grouped = !grouped;
  e.currentTarget.setAttribute("aria-pressed", String(grouped));
  renderCertificates();
  onScroll();
});
renderCertificates();

/* ---------- Certificate preview with Prev / Next ---------- */
let certIndex = 0;

function openCertificate(i) {
  const picture = el("img", "preview");
  const meta = el("p", "cert-meta");
  meta.setAttribute("aria-live", "polite");
  const prev = el("button", "btn", "← Prev");
  const next = el("button", "btn", "Next →");
  prev.type = next.type = "button";
  const nav = el("div", "cert-nav");
  nav.append(prev, next);

  const show = (index) => {
    certIndex = (index + visibleCerts.length) % visibleCerts.length;
    const cert = visibleCerts[certIndex];
    $("#modal-title").textContent = cert.title;
    meta.textContent = `${cert.by} · ${cert.when} (${certIndex + 1} of ${visibleCerts.length})`;
    picture.src = cert.file;
    picture.alt = cert.title;
  };
  prev.addEventListener("click", () => show(certIndex - 1));
  next.addEventListener("click", () => show(certIndex + 1));

  openModal("", meta, picture, nav); // Esc and backdrop click already close it
  modal.classList.add("cert-view");
  modal.onkeydown = (e) => {
    if (!modal.classList.contains("cert-view")) return;
    if (e.key === "ArrowLeft") show(certIndex - 1);
    if (e.key === "ArrowRight") show(certIndex + 1);
  };
  show(visibleCerts.indexOf(certs[i]));
}

/* Back to top */
const toTop = $("#to-top");
toTop.addEventListener("click", () => scrollTo({ top: 0 }));
addEventListener("scroll", () => (toTop.hidden = scrollY < 600), { passive: true });

/* ==========================================================
   8. CONTACT FORM
   ========================================================== */
const EMAIL = "kaushalyavihanga2004@gmail.com";

// Copy button: clipboard API, with a fallback for browsers that block it
const copyButton = $("#copy-email");
const copyLabel = $("#copy-label");
let copyTimer;

function copyFallback(text) {
  const box = el("textarea");
  box.value = text;
  document.body.append(box);
  box.select();
  const done = document.execCommand("copy");
  box.remove();
  if (!done) throw new Error("copy failed");
}

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL).catch(() => copyFallback(EMAIL));
    copyLabel.textContent = "Copied!";
  } catch {
    getSelection().selectAllChildren($("#email-text"));
    copyLabel.textContent = "Press Ctrl+C";
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => (copyLabel.textContent = "Copy"), 2000);
});

const form = $("#contact-form");
const statusText = $("#form-status");
const fields = $$("input, textarea", form);

function validate(field) {
  const value = field.value.trim();
  let message = "";
  if (!value) message = `Please enter your ${field.name}.`;
  else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    message = "Please enter a valid email address.";
  $(`#${field.name}-error`).textContent = message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

fields.forEach((field) => {
  field.addEventListener("blur", () => field.value && validate(field));
  field.addEventListener("input", () => field.getAttribute("aria-invalid") === "true" && validate(field));
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusText.textContent = "";
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) return invalid[0].focus();

  const data = new FormData(form);

  if (FORM_ENDPOINT) {
    const submit = $("[type=submit]", form);
    submit.disabled = true;
    statusText.textContent = "Sending…";
    try {
      const response = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error();
      form.reset();
      statusText.textContent = "Thanks! Your message has been sent.";
    } catch {
      statusText.textContent = "Couldn't send your message. Please use the Email button.";
    }
    submit.disabled = false;
    return;
  }

  const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
  location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  statusText.textContent = "Your email app should open. Press Send there to finish.";
});

/* ==========================================================
   9. BACKGROUND PARTICLES
   ========================================================== */
const canvas = $("#particles");
const ctx = canvas.getContext("2d");
const pointer = { x: -999, y: -999 };
let dots = [];
let frame = 0;

function resizeParticles() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(70, Math.floor(width / 18));
  dots = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3
  }));
  drawParticles();
}

function drawParticles() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  ctx.clearRect(0, 0, width, height);
  const color = document.documentElement.dataset.theme === "light" ? "79, 70, 229" : "56, 189, 248";

  dots.forEach((a, i) => {
    ctx.fillStyle = `rgba(${color}, .55)`;
    ctx.beginPath();
    ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2);
    ctx.fill();
    // Lines to nearby dots and to the pointer
    [...dots.slice(i + 1), pointer].forEach((b) => {
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance > 110) return;
      ctx.strokeStyle = `rgba(${color}, ${0.22 * (1 - distance / 110)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });
  });
}

function animate() {
  dots.forEach((d) => {
    d.x += d.vx;
    d.y += d.vy;
    if (d.x < 0 || d.x > canvas.clientWidth) d.vx *= -1;
    if (d.y < 0 || d.y > canvas.clientHeight) d.vy *= -1;
  });
  drawParticles();
  frame = requestAnimationFrame(animate);
}

// Runs only while the hero is on screen and motion is allowed
function updateAnimation() {
  cancelAnimationFrame(frame);
  if (!reducedMotion.matches) animate();
}

addEventListener("pointermove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
});
document.addEventListener("pointerleave", () => (pointer.x = pointer.y = -999));
addEventListener("resize", resizeParticles);
reducedMotion.addEventListener("change", updateAnimation);
resizeParticles();

updateAnimation();

/* ========== 10. SCROLL REVEAL ========== */
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  $$(".section h2, .section .card").forEach((node) => {
    node.classList.add("reveal");
    reveal.observe(node);
  });
}

$("#year").textContent = new Date().getFullYear();
onScroll();

/* ========== 11. SKILL FILTERS (new) ========== */
// Cards that don't match are dimmed, so the grid keeps its shape
$$(".skill-filter").forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.dataset.skill;
    $$(".skill-filter").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    $$(".skill-card").forEach((card) => {
      card.classList.toggle("dim", choice !== "all" && !card.dataset.groups.split(" ").includes(choice));
    });
  });
});

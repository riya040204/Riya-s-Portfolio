const projects = {
  traceforge: {
    eyebrow: "01 / CHAOS ENGINEERING & OBSERVABILITY",
    title: "TraceForge",
    description:
      "A chaos engineering and observability dashboard built around controlled failure experiments. Explore latency experiments, traces and performance signals to understand system resilience.",
    stack: ["React", "FastAPI", "Docker", "Kubernetes", "Observability"],
    links: [["GitHub profile", "https://github.com/riya040204"]],
  },
  bondiq: {
    eyebrow: "03 / FINANCIAL ENGINEERING",
    title: "BondIQ",
    description:
      "A Python bond analytics engine covering cash-flow generation, day-count conventions, pricing and yield-to-maturity, exposed through a FastAPI interface and supported by automated tests.",
    stack: ["Python", "FastAPI", "Pytest", "Financial mathematics"],
    links: [["GITHUB REPOSITORY", "https://github.com/riya040204/BondIQ"]],
  },
  cryptoflow: {
    eyebrow: "04 / DATA ENGINEERING",
    title: "CryptoFlow",
    description:
      "A cryptocurrency data engineering project organized around ingestion, PostgreSQL storage, processing and analytics, with producer, Spark, ML, Airflow and dashboard workstreams.",
    stack: ["Python", "PostgreSQL", "Apache Spark", "Airflow", "Docker"],
    links: [
      ["LIVE DASHBOARD", "https://cryptoflow-by-riya17.streamlit.app/"],
      ["GITHUB REPOSITORY", "https://github.com/riya040204/cryptoflow"],
    ],
  },
  sentinelx: {
    eyebrow: "02 / THREAT INTELLIGENCE",
    title: "SENTINELX WinterShield",
    description:
      "A full-stack threat intelligence and financial investigation platform.",
    stack: ["React", "FastAPI", "Threat Intelligence", "Data Visualization"],
    links: [
      ["LIVE DEMO", " http://15.207.89.88/"],
      ["Video Explanation", "https://youtu.be/ngs8J0LC9Wo?si=Fq8M_9YhvfvGjVAA"],
      [
        "GITHUB REPOSITORY",
        "https://github.com/riya040204/sentinelx-wintershield",
      ],
    ],
  },
  saferoute: {
    eyebrow: "05 / GEO-SPATIAL SAFETY",
    title: "SafeRoute AI",
    description:
      "An intelligent night-safety routing concept for two-wheelers and solo commuters, exploring lighting, population density, incident context and live weather as route signals.",
    stack: ["Python", "OpenStreetMap", "Geo-spatial data", "Routing"],
    links: [
      ["LIVE DEMO", "https://saferoute-ai-eight.vercel.app/"],
      ["GITHUB PROFILE", "https://github.com/riya040204"],
    ],
  },
  intellmeet: {
    eyebrow: "06 / ENTERPRISE COLLABORATION",
    title: "IntellMeet",
    description:
      "An AI-powered enterprise meeting platform with real-time video conferencing, automated transcription, GPT-powered summaries, Kanban task boards and analytics. Built during a full-stack internship at Zidio Development.",
    stack: [
      "React 19",
      "Node.js",
      "MongoDB",
      "WebRTC",
      "Socket.IO",
      "Whisper & GPT",
      "Docker",
      "Kubernetes",
    ],
    links: [["LIVE DEMO", "https://intellmeet-pi.vercel.app/login"]],
  },
  agrisense: {
    eyebrow: "07 / PRECISION AGRICULTURE",
    title: "AgriSense AI",
    description:
      "A smart agriculture interface bringing crop context, soil sensor readings and practical advisories together in one dashboard for clearer field decisions.",
    stack: ["React", "IoT sensor data", "Data visualization", "Agriculture"],
    links: [["GitHub profile", "https://github.com/riya040204/agrisense-ai"]],
  },
  lumen: {
    eyebrow: "08 / DIGITAL COMMERCE",
    title: "Lumen",
    description:
      "A clean skincare storefront concept with editorial product presentation and a guided skin-quiz experience.",
    stack: ["React", "Frontend development", "Product UX", "E-commerce"],
    links: [
      [["GITHUB REPOSITORY", "https://github.com/riya040204/lumen-skincare"]],
    ],
  },
};
const modal = document.getElementById("modal");
document.querySelectorAll("[data-project]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const p = projects[btn.dataset.project];
    document.getElementById("modalEyebrow").textContent = p.eyebrow;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalDescription").textContent = p.description;
    document.getElementById("modalStack").innerHTML = p.stack
      .map((x) => `<span>${x}</span>`)
      .join("");
    document.getElementById("modalLinks").innerHTML = p.links
      .map(
        ([label, url]) =>
          `<a href="${url}" target="_blank" rel="noreferrer">${label.toUpperCase()} ↗</a>`,
      )
      .join("");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }),
);
document.querySelectorAll("[data-close]").forEach((x) =>
  x.addEventListener("click", () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
});
const menu = document.getElementById("menu"),
  nav = document.getElementById("navLinks");
menu.addEventListener("click", () => nav.classList.toggle("open"));
nav
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open")),
  );
document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll("[data-edit]").forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    alert(`Add your ${a.dataset.edit} URL in index.html before publishing.`);
  }),
);
const sky = document.getElementById("sky"),
  sun = document.getElementById("sun"),
  stars = document.getElementById("stars"),
  progress = document.getElementById("progress"),
  chapterNo = document.getElementById("chapterNumber"),
  chapterName = document.getElementById("chapterName"),
  dots = [...document.querySelectorAll(".dot")],
  pages = [...document.querySelectorAll(".page")];
let targetProgress = 0,
  visualProgress = 0,
  animationFrame = 0;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
function paintWorld(p) {
  // The environment is one continuous scene driven by the page's scroll position.
  const golden = clamp(1 - Math.abs(p - 0.43) / 0.28);
  const dusk = clamp((p - 0.43) / 0.27);
  const night = clamp((p - 0.7) / 0.3);
  const daylight = 1 - clamp(p / 0.78);
  const sunX = 66 - 15 * Math.sin(Math.PI * clamp(p / 0.82));
  const sunY = 12 + 78 * clamp(p / 0.82);
  sun.style.left = sunX + "%";
  sun.style.top = sunY + "%";
  sun.style.transform = `translate(-50%,-50%) scale(${1 + 0.1 * golden})`;
  sun.style.opacity = String(1 - clamp((p - 0.73) / 0.12));
  sun.style.filter = `saturate(${1 + 0.35 * golden}) brightness(${1 - 0.22 * night})`;
  sun.style.boxShadow = `0 0 ${60 + 95 * golden}px ${25 + 48 * golden}px rgba(255,196,125,${0.2 + 0.25 * golden}),0 0 190px 75px rgba(255,150,95,${0.08 + 0.22 * golden})`;
  stars.style.opacity = String(night);
  document.querySelector(".moon").style.opacity = String(
    clamp((p - 0.8) / 0.13),
  );
  document.querySelector(".cloud-a").style.transform =
    `translate3d(${p * 110}px,${p * 18}px,0) scale(${1 + 0.08 * Math.sin(p * 8)})`;
  document.querySelector(".cloud-b").style.transform =
    `translate3d(${-p * 150}px,${-p * 12}px,0) scale(${1 + 0.06 * Math.cos(p * 7)})`;
  document.querySelectorAll(".cloud").forEach((el, i) => {
    el.style.opacity = String(0.9 - night * 0.75);
    el.style.filter = `blur(${30 + 12 * golden}px) brightness(${1 - 0.25 * night})`;
  });
  document.querySelector(".mountain-back").style.filter =
    `brightness(${1 - 0.42 * night + 0.2 * golden}) sepia(${0.12 * golden})`;
  document.querySelector(".mountain-mid").style.filter =
    `brightness(${1 - 0.34 * night + 0.14 * golden}) sepia(${0.1 * golden})`;
  document.querySelector(".mountain-front").style.filter =
    `brightness(${1 - 0.22 * night + 0.08 * golden})`;
  document.querySelector(".ground-glow").style.opacity = String(
    0.25 + golden * 0.95 - night * 0.2,
  );
  document.querySelector(".ground-glow").style.transform =
    `translateX(${(p - 0.5) * 50}px) scaleX(${1 + golden * 0.5})`;
  sky.style.setProperty("--night", night);
  sky.style.setProperty("--warmth", golden);
  sky.style.setProperty("--dusk", dusk);
  // A subtle full-scene exposure shift makes the light feel environmental, not just a background swap.
  sky.style.setProperty("--ambient", String(0.1 + night * 0.28));
}
function renderScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  targetProgress = max > 0 ? clamp(scrollY / max) : 0;
  progress.style.width = targetProgress * 100 + "%";
  if (!animationFrame) animationFrame = requestAnimationFrame(animateWorld);
  let idx = 0;
  pages.forEach((s, i) => {
    if (scrollY >= s.offsetTop - innerHeight * 0.45) idx = i;
  });
  chapterNo.textContent = String(idx + 1).padStart(2, "0");
  chapterName.textContent = pages[idx].dataset.chapter;
  dots.forEach((d, i) => d.classList.toggle("active", i === idx));
}
function animateWorld() {
  visualProgress += (targetProgress - visualProgress) * 0.095;
  if (Math.abs(targetProgress - visualProgress) < 0.0005)
    visualProgress = targetProgress;
  paintWorld(visualProgress);
  if (visualProgress !== targetProgress)
    animationFrame = requestAnimationFrame(animateWorld);
  else animationFrame = 0;
}
function updateSky() {
  renderScroll();
}
window.addEventListener("scroll", updateSky, { passive: true });
window.addEventListener("resize", updateSky);
updateSky();
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document
  .querySelectorAll(
    ".hero-copy,.hero-photo-wrap,.about-copy,.photo-stack,.project-card,.experience-layout>div,.skills-heading,.skill-orbit,.skill-groups,.contact-content",
  )
  .forEach((el) => {
    el.classList.add("fade-in");
    observer.observe(el);
  });

const GITHUB_USER = "samratghosh-msit";
const CONTACT_EMAIL = "samratghosh1211@gmail.com";

const PROJECT_DETAILS = {
  localmesh: {
    slug: "localmesh-architecture.json",
    category: "Local AI Systems & Multi-Agent · 100% Offline",
    title: "LocalMesh — Privacy-First Local Multi-Model AI Workspace",
    summary:
      "Desktop AI workspace for Windows tuned for 4 GB VRAM GPUs using a 4-node Ollama pipeline, zero-dependency SQLite + NumPy RAG, zero-copy file linking, and sandboxed AST tools — no PyTorch, LangChain, ChromaDB, Electron, or cloud APIs.",
    metrics: [
      { value: "Hit@1: 5/5", label: "RAG Retrieval (MRR 1.00)" },
      { value: "8/8 (100%)", label: "Router Schema Accuracy" },
      { value: "39× Faster", label: "Greeting (14.53s → 0.37s)" },
    ],
    highlights: [
      "Orchestrates 4 Ollama nodes within 4 GB VRAM: CPU Embedder (all-minilm), CPU Router (gemma3:1b with strict JSON Schema enum output), GPU Drafter/Vision (qwen3.5:2b), and optional GPU Critic (phi4-mini) via keep_alive: 0 swapping in Deep Relay mode.",
      "Zero-dependency RAG using PyMuPDF page-aware chunking, SHA-256 incremental indexing, normalized float32 SQLite BLOBs, NumPy cosine search, inline [file.pdf, p. X] citations, and zero-copy selective ~/Downloads linking.",
      "Hardened security & desktop UX: loopback-only outbound HTTP (trust_env=False), is_relative_to() path sandboxing, AST-only safe_calculate (no eval()), async HITL approval queue for mutating file actions, SSE streaming, Anki CSV export, and full pytest + live eval harness.",
    ],
    stack: ["Python", "FastAPI", "Ollama", "pywebview", "PyMuPDF", "NumPy", "SQLite", "httpx", "Pydantic", "pytest"],
    links: [
      { label: "GitHub Repository", url: "https://github.com/samratghosh-msit/localmesh", primary: true },
    ],
  },
  maidpc: {
    slug: "maidpc-architecture.json",
    category: "Windows Desktop Systems & Privacy · v1.0.0 Release",
    title: "MaidPC — 100% Offline Windows 11 Desktop Cleaner",
    summary:
      "Open-source, standalone Windows 11 cleaner inspired by SD Maid (Android) — zero telemetry, zero ads, zero outbound network requests, zero background services, packaged as a portable 12.5 MB PyInstaller executable.",
    metrics: [
      { value: "v1.0.0", label: "Portable MaidPC.exe" },
      { value: "0 Calls", label: "Network / Telemetry" },
      { value: "3 Suites", label: "Unit Test Coverage" },
    ],
    highlights: [
      "Hard-coded Win32 safety engine (safety.py): protects OS folders, Documents/OneDrive, SaveGames/*.sav/*.sol, browser logins/cookies, VS Code User, and Discord/Slack/Steam sessions; skips reparse points, symlinks, junctions, and Cloud Files placeholders.",
      "6 modular scanners: age-safe System Cleaner (>48h temp, CrashDumps, read-only Windows.old advisories), App/GPU Cache Cleaner (with running-app detection), Corpse Finder (cross-references Uninstall registry, Appx & Steam manifests), interactive squarified Treemap, File-Type glob cleaner, and exact SHA-256 Duplicate Finder.",
      "Recycle Bin deletion by default via send2trash, SSD detection, local JSON history/keep-list, optional opt-in Task Scheduler trigger, and automated unit tests (test_safety, test_corpse_scanner, test_new_features).",
    ],
    stack: ["Python", "CustomTkinter", "Win32 API", "psutil", "send2trash", "PyInstaller", "unittest"],
    links: [
      { label: "GitHub Repository", url: "https://github.com/samratghosh-msit/MaidPC", primary: true },
      { label: "Download v1.0.0 (.exe)", url: "https://github.com/samratghosh-msit/MaidPC/releases/tag/v1.0.0", primary: false },
    ],
  },
  "elliptic-gat": {
    slug: "elliptic-gat-architecture.json",
    category: "Graph ML · 0.8702 ROC-AUC",
    title: "Elliptic Bitcoin Fraud Detection (GAT & GCN)",
    summary:
      "3-layer multi-head Graph Attention Network detecting illicit Bitcoin transactions across 203,769 nodes and 234,355 directed edges under a strict temporal split.",
    metrics: [
      { value: "0.8702", label: "ROC-AUC" },
      { value: "77.19%", label: "Illicit Recall" },
      { value: "78.83%", label: "Test Accuracy" },
    ],
    highlights: [
      "Architected a 3-layer multi-head GATConv network (4 heads, ELU, dropout 0.4, residual linear skip connection; 175,622 trainable parameters), benchmarked against a 2-layer GCNConv baseline.",
      "Enforced strict temporal generalization: trained on time steps 1–34 and evaluated on future time steps 35–49 (16,670 labeled test transactions: 15,587 licit, 1,083 illicit).",
      "Mitigated severe class imbalance with inverse-frequency CrossEntropyLoss weights, gradient norm clipping, ReduceLROnPlateau scheduling, and early stopping on illicit F1.",
    ],
    stack: ["PyTorch Geometric", "PyTorch", "GATConv", "GCNConv", "scikit-learn", "Matplotlib", "Seaborn"],
    links: [
      { label: "GAT Repository", url: "https://github.com/samratghosh-msit/elliptic-gat-fraud-detection", primary: true },
      { label: "GCN Baseline", url: "https://github.com/samratghosh-msit/elliptic-gcn-fraud-detection", primary: false },
    ],
  },
  "elevator-pm": {
    slug: "elevator-pm-architecture.json",
    category: "Time-Series ML & Full-Stack · 152 → 17 Episodes",
    title: "Elevator Predictive Maintenance System",
    summary:
      "Unsupervised time-series anomaly pipeline on 112,001 4 Hz multi-sensor readings paired with a role-based Streamlit & SQLite maintenance operations portal.",
    metrics: [
      { value: "112,001", label: "4 Hz Sensor Rows" },
      { value: "152 → 17", label: "Episode Reduction" },
      { value: "27.15%", label: "Ramp Detection" },
    ],
    highlights: [
      "Audited 112,001 4 Hz observations (Zenodo Huawei Munich dataset), isolating 5,777 corrupted entries from ML training windows to prevent interpolation leakage and engineering 21 statistical/trend features across 5,062 valid 5-second windows.",
      "Trained a 300-tree Isolation Forest (chronological 80:20 split, 3% contamination) with 10-second gap episode consolidation (0.99% holdout flag rate; 14.12% shift and 27.15% ramp disturbance detection).",
      "Built dual-role Technician and Resident portals in Streamlit + SQLite with SHA-256 auth, Plotly 4 Hz telemetry replay, ticket search/filtering, and Pillow-sanitized inspection photo uploads with auto-cleanup on withdrawal.",
    ],
    stack: ["Python", "scikit-learn", "Pandas", "NumPy", "Streamlit", "Plotly", "SQLite", "Joblib", "Pillow"],
    links: [
      { label: "GitHub Repository", url: "https://github.com/samratghosh-msit/elevator-predictive-maintenance-system", primary: true },
    ],
  },
  "residential-access": {
    slug: "residential-vms-architecture.json",
    category: "Full-Stack AI · Collaborative 3-Tier Platform",
    title: "Residential Access & Visitor Management System",
    summary:
      "3-tier AI access-control system combining a Next.js frontend, Python FastAPI ML inference microservice, Dockerized PostgreSQL 16, InsightFace biometrics, and vision-LLM OCR.",
    metrics: [
      { value: "512-D", label: "Face Embeddings" },
      { value: "16 Tables", label: "PostgreSQL Schema" },
      { value: "3-Tier", label: "Dockerized Stack" },
    ],
    highlights: [
      "Co-engineered a 3-tier platform uniting a Next.js frontend, a Python FastAPI ML inference microservice, and Dockerized PostgreSQL 16 via Prisma ORM and psycopg2.",
      "Implemented InsightFace (buffalo_l) 512-D facial recognition and anti-impersonation verification using NumPy cosine similarity.",
      "Integrated vision-LLM pipelines (Groq/Gemini) for automated ID card extraction, license plate OCR, OTP visitor passes, and real-time gate approvals.",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL 16", "Docker", "InsightFace", "Prisma ORM", "psycopg2", "Groq / Gemini"],
    links: [],
  },
  "ai-resume-screening": {
    slug: "resume-screening-architecture.json",
    category: "Applied NLP / LLMs · Flikt Technology Summer 2026",
    title: "AI Resume Screening & Job Recommendation System",
    summary:
      "Multi-format resume analyzer combining Google Gemini API and local Hugging Face Transformers for skill-gap analysis, role matching, and structured profile summaries.",
    metrics: [
      { value: "Gemini 2.0", label: "Cloud LLM API" },
      { value: "TinyLlama / T5", label: "Local Models" },
      { value: "PDF & DOCX", label: "Resume Parsing" },
    ],
    highlights: [
      "Built end-to-end PDF (PyPDF2) and DOCX (python-docx) resume extraction feeding structured skill detection against curated technical and soft-skill vocabularies.",
      "Integrated Google Gemini API (gemini-2.0-flash) alongside offline Hugging Face models (TinyLlama-1.1B-Chat-v1.0 and google/flan-t5-small) with environment-based secret management.",
      "Delivered an interactive Gradio web interface outputting target engineering role recommendations, missing skill gaps, and formatted Markdown screening reports.",
    ],
    stack: ["Python", "Google Gemini API", "Hugging Face Transformers", "PyTorch", "Gradio", "PyPDF2", "python-docx"],
    links: [
      { label: "GitHub Repository", url: "https://github.com/samratghosh-msit/ai-resume-screening-system", primary: true },
    ],
  },
  "seal-dgcnn": {
    slug: "seal-dgcnn-architecture.json",
    category: "Graph ML · IEEE-CIS Dataset",
    title: "SEAL-DGCNN Financial Fraud Detection",
    summary:
      "SEAL-inspired Deep Graph Convolutional Neural Network classifying fraudulent financial links on an IEEE-CIS bipartite card-to-email transaction graph.",
    metrics: [
      { value: "3,250", label: "Graph Nodes" },
      { value: "20,000", label: "Labeled Edges" },
      { value: "k = 30", label: "SortPool Top-k" },
    ],
    highlights: [
      "Constructed a bipartite transaction graph linking payment card IDs (card1) to purchaser email domains (P_emaildomain) across 20,000 IEEE-CIS transactions.",
      "Implemented SEAL_DGCNN combining two GCNConv layers, SortAggregation(k=30), 1D Convolution, MaxPool1d, and a linear classifier head trained for 50 epochs.",
      "Addressed severe fraud class imbalance with pos_weight-adjusted BCEWithLogitsLoss and built NetworkX subgraph visualizations highlighting fraudulent links.",
    ],
    stack: ["PyTorch Geometric", "PyTorch", "DGCNN", "NetworkX", "scikit-learn", "Matplotlib", "Seaborn"],
    links: [
      { label: "GitHub Repository", url: "https://github.com/samratghosh-msit/seal-gnn-fraud-detection", primary: true },
    ],
  },
};

// Preloader fade-out
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  setTimeout(() => preloader.classList.add("hidden"), 400);
});

// Toast notification
let toastTimer = null;
const showToast = (msg) => {
  const toast = document.getElementById("toast");
  const label = document.getElementById("toast-msg");
  if (!toast || !label) return;
  label.textContent = msg;
  toast.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
};

// Theme toggle (persisted)
const themeToggle = document.getElementById("theme-toggle");
const metaTheme = document.getElementById("meta-theme-color");
const syncMetaTheme = (theme) => {
  if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#f6f7fa" : "#0a0e14");
};
syncMetaTheme(document.documentElement.getAttribute("data-theme") || "dark");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const curr = document.documentElement.getAttribute("data-theme") || "dark";
    const next = curr === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    syncMetaTheme(next);
    try {
      localStorage.setItem("sg-theme", next);
    } catch (e) {}
    showToast(next === "dark" ? "Dark theme enabled" : "Light theme enabled");
  });
}

// Copy email buttons
const copyEmail = () => {
  const onOk = () => showToast(`Copied: ${CONTACT_EMAIL}`);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(CONTACT_EMAIL).then(onOk).catch(() => fallbackCopy(CONTACT_EMAIL));
  } else {
    fallbackCopy(CONTACT_EMAIL);
  }
};

const fallbackCopy = (text) => {
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "absolute";
  el.style.left = "-9999px";
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand("copy");
    showToast(`Copied: ${text}`);
  } catch (e) {
    showToast(`Email: ${text}`);
  }
  document.body.removeChild(el);
};

document.querySelectorAll(".copy-email-btn").forEach((btn) => {
  btn.addEventListener("click", copyEmail);
});

// Scroll progress bar
const progressBar = document.getElementById("scroll-progress");
const updateProgress = () => {
  if (!progressBar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  progressBar.style.width = `${pct}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
if (menuToggle && mobileMenu) {
  const setOpen = (open) => {
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
  };
  menuToggle.addEventListener("click", () => setOpen(mobileMenu.hidden));
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Project domain filter tabs
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    projectCards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(" ");
      const show = filter === "all" || tags.includes(filter);
      card.classList.toggle("is-hidden", !show);
    });
  });
});

// Project Architecture & Metrics Modal
const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

const openModal = (id) => {
  const p = PROJECT_DETAILS[id];
  if (!p || !modal) return;
  document.getElementById("modal-slug").textContent = p.slug;
  document.getElementById("modal-category").textContent = p.category;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-summary").textContent = p.summary;

  document.getElementById("modal-metrics").innerHTML = p.metrics
    .map(
      (m) => `
      <div class="modal-metric-tile">
        <div class="modal-metric-val">${m.value}</div>
        <div class="modal-metric-lbl">${m.label}</div>
      </div>`
    )
    .join("");

  document.getElementById("modal-highlights").innerHTML = p.highlights
    .map((h) => `<li>${h}</li>`)
    .join("");

  document.getElementById("modal-stack").innerHTML = p.stack
    .map((s) => `<span>${s}</span>`)
    .join("");

  const linksEl = document.getElementById("modal-links");
  if (p.links.length > 0) {
    linksEl.innerHTML = p.links
      .map(
        (l) => `
        <a href="${l.url}" target="_blank" rel="noreferrer" class="btn btn-sm ${l.primary ? "btn-amber" : "btn-outline"}">
          ${l.label} <span aria-hidden="true">↗</span>
        </a>`
      )
      .join("");
  } else {
    linksEl.innerHTML = `<span class="card-note">Collaborative MSIT minor project — repository private / collaborator-hosted.</span>`;
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
};

const closeModal = () => {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
};

document.querySelectorAll(".arch-btn").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.projectId));
});
if (modalClose) modalClose.addEventListener("click", closeModal);
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Subtle Interactive GNN Node-Link Canvas in Hero
const initGnnCanvas = () => {
  const canvas = document.getElementById("gnn-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let nodes = [];
  let animId = null;

  const setup = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = Math.max(300, Math.floor(rect.width));
    height = canvas.height = Math.max(320, Math.floor(rect.height));
    const count = Math.min(34, Math.max(16, Math.floor(width / 42)));
    nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: Math.random() * 1.6 + 1.5,
      accent: idx % 3 === 0 ? "amber" : "cyan",
    }));
  };

  const drawFrame = () => {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const amberRgb = isLight ? "217, 119, 6" : "255, 159, 74";
    const cyanRgb = isLight ? "13, 148, 136" : "74, 229, 209";
    const maxDist = 148;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reduced) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * (isLight ? 0.2 : 0.22);
          const rgb = n.accent === "amber" || m.accent === "amber" ? amberRgb : cyanRgb;
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      const dotRgb = n.accent === "amber" ? amberRgb : cyanRgb;
      ctx.fillStyle = `rgba(${dotRgb}, ${isLight ? 0.45 : 0.58})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduced) {
      animId = requestAnimationFrame(drawFrame);
    }
  };

  setup();
  drawFrame();
  window.addEventListener("resize", () => {
    if (animId) cancelAnimationFrame(animId);
    setup();
    drawFrame();
  });
};
initGnnCanvas();

// Contribution graph fallback
const ghChart = document.getElementById("gh-chart");
const ghChartFallback = document.getElementById("gh-chart-fallback");
if (ghChart && ghChartFallback) {
  ghChart.addEventListener("error", () => {
    ghChart.hidden = true;
    ghChartFallback.hidden = false;
  });
}

// Language color map
const LANG_COLORS = {
  Python: "#3572A5",
  "Jupyter Notebook": "#FF9F4A",
  HTML: "#E34C26",
  CSS: "#563D7C",
  JavaScript: "#F1E05A",
  TypeScript: "#3178C6",
  Java: "#B07219",
  "C++": "#F34B7D",
  Shell: "#4AE5D1",
};

const renderLanguages = (entries) => {
  const bar = document.getElementById("lang-bar");
  const list = document.getElementById("lang-list");
  if (!bar || !list) return;

  const total = entries.reduce((sum, [, count]) => sum + count, 0);
  if (total === 0) return;

  bar.innerHTML = "";
  list.innerHTML = "";

  entries.forEach(([lang, count]) => {
    const pct = Math.round((count / total) * 100);
    const color = LANG_COLORS[lang] || "#4AE5D1";

    const seg = document.createElement("div");
    seg.className = "lang-segment";
    seg.style.width = `${pct}%`;
    seg.style.backgroundColor = color;
    seg.title = `${lang}: ${pct}%`;
    bar.appendChild(seg);

    const row = document.createElement("div");
    row.className = "lang-row";
    row.innerHTML = `
      <span class="lang-name">
        <span class="lang-dot" style="background:${color}"></span>
        ${lang}
      </span>
      <span class="lang-pct">${pct}% (${count} ${count === 1 ? "repo" : "repos"})</span>
    `;
    list.appendChild(row);
  });
};

// Default verified snapshot fallback
renderLanguages([
  ["Jupyter Notebook", 4],
  ["Python", 3],
  ["HTML", 1],
]);

// Live GitHub API sync
const syncGitHub = async () => {
  const statusEl = document.getElementById("gh-api-status");
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`),
    ]);

    if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API rate limit");

    const user = await userRes.json();
    const repos = await reposRes.json();

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value !== undefined && value !== null) el.textContent = value;
    };

    setText("term-repos", user.public_repos);
    setText("about-repos", user.public_repos);
    setText("stat-repos", user.public_repos);
    setText("stat-followers", user.followers);

    if (user.name) setText("gh-name", user.name);
    if (user.bio) setText("gh-bio", user.bio);
    if (user.created_at) setText("stat-since", new Date(user.created_at).getFullYear());
    if (user.avatar_url) {
      const avatar = document.getElementById("gh-avatar");
      if (avatar) avatar.src = user.avatar_url;
    }

    const totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
    setText("stat-stars", totalStars);

    const langCounts = {};
    repos.forEach((r) => {
      if (r.fork || !r.language) return;
      langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    });
    const sortedLangs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
    if (sortedLangs.length > 0) renderLanguages(sortedLangs);

    if (statusEl) statusEl.textContent = "Live data synced from api.github.com";
  } catch {
    if (statusEl) statusEl.textContent = "Showing verified snapshot (GitHub API rate-limited)";
  }
};

syncGitHub();

const GITHUB_USER = "samratghosh-msit";

// Preloader fade-out
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  setTimeout(() => preloader.classList.add("hidden"), 450);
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
  menuToggle.addEventListener("click", () => {
    setOpen(mobileMenu.hidden);
  });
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
    { threshold: 0.1 }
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
  ["Python", 1],
]);

// Live GitHub API sync (replaces brittle third-party SVG stat cards)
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

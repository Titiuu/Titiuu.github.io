const translations = {
  zh: {
    "nav.tech": "技术分享",
    "nav.papers": "论文解读",
    "nav.projects": "项目分享",
    "profile.eyebrow": "个人主页",
    "profile.role": "AI应用工程师",
    "profile.summary":
      "一个AI应用方向的开发者。目前是 Agent、大模型工程师。",
    "profile.focusTitle": "关注方向",
    "profile.focus": "Agent、大模型应用工程，以及能够真实落地的 AI 系统。",
    "board.eyebrow": "知识分享",
    "board.title": "我的博客笔记",
    "board.note": "大模型、Agent方向的技术和论文分享。",
    "columns.tech": "技术分享",
    "columns.papers": "论文解读",
    "columns.projects": "项目分享",
    "github.eyebrow": "开源轨迹",
    "github.title": "GitHub 贡献",
    "github.noteTemplate": "最近一年提交 {count} 次。",
    "github.syncing": "正在同步 GitHub 数据。",
    "github.link": "查看 GitHub",
    "search.label": "搜索博客",
    "search.placeholder": "搜索博客名称",
  },
  en: {
    "nav.tech": "Tech",
    "nav.papers": "Papers",
    "nav.projects": "Projects",
    "profile.eyebrow": "Personal site",
    "profile.role": "AI Application Engineer",
    "profile.summary":
      "A developer focused on AI applications. I currently work as an agent and large language model engineer.",
    "profile.focusTitle": "Focus",
    "profile.focus": "Agents, LLM application engineering, and AI systems that can become real products.",
    "board.eyebrow": "Knowledge Sharing",
    "board.title": "My Blog Notes",
    "board.note": "Technical and paper notes on LLMs and agents.",
    "columns.tech": "Tech Notes",
    "columns.papers": "Paper Reading",
    "columns.projects": "Project Logs",
    "github.eyebrow": "Open Source",
    "github.title": "GitHub Contributions",
    "github.noteTemplate": "{count} contributions in the last year.",
    "github.syncing": "Syncing GitHub data.",
    "github.link": "View GitHub",
    "search.label": "Search posts",
    "search.placeholder": "Search blog titles",
  },
};

const categoryNames = {
  tech: "技术分享",
  papers: "论文解读",
  projects: "项目分享",
};

const posts = Array.isArray(window.BLOG_POSTS) ? window.BLOG_POSTS : [];
const langButtons = document.querySelectorAll(".lang-button");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const translatablePlaceholders = document.querySelectorAll("[data-i18n-placeholder]");
const katexVersion = "0.18.7";
let mermaidInitialized = false;
let currentLanguage = "zh";
let homeListLayoutFrame = null;
let katexLoadPromise = null;
const markdownCache = new Map();

function readStoredLanguage() {
  try {
    return localStorage.getItem("preferred-language");
  } catch {
    return null;
  }
}

function storeLanguage(language) {
  try {
    localStorage.setItem("preferred-language", language);
  } catch {
    // Language switching should still work when storage is unavailable.
  }
}

function applyLanguage(language) {
  const dictionary = translations[language] || translations.zh;
  currentLanguage = translations[language] ? language : "zh";

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  translatablePlaceholders.forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (dictionary[key]) {
      node.placeholder = dictionary[key];
    }
  });

  document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  langButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === language);
  });
  renderGithubContributions();
  scheduleHomeListLayout();
}

function formatDate(date) {
  return date ? date.replaceAll("-", ".") : "";
}

function buildPostUrl(post) {
  return `category.html?category=${encodeURIComponent(post.category)}&post=${encodeURIComponent(post.slug)}`;
}

function sortByDate(items, direction = "desc") {
  return [...items].sort((a, b) => {
    const result = a.date.localeCompare(b.date) || a.title.localeCompare(b.title);
    return direction === "asc" ? result : -result;
  });
}

function renderHomeLists() {
  document.querySelectorAll("[data-home-category]").forEach((list) => {
    const category = list.dataset.homeCategory;
    const categoryPosts = sortByDate(posts.filter((post) => post.category === category)).slice(0, 5);

    if (categoryPosts.length === 0) {
      list.innerHTML = `<li class="empty-item">暂无文章</li>`;
      return;
    }

    list.innerHTML = categoryPosts
      .map(
        (post) => `
          <li>
            <time datetime="${post.date}">${formatDate(post.date)}</time>
            <a href="${buildPostUrl(post)}">${escapeHtml(post.title)}</a>
          </li>
        `,
      )
      .join("");
  });

  scheduleHomeListLayout();
}

function fitHomeLists() {
  const isMobile = window.matchMedia("(max-width: 820px)").matches;

  document.querySelectorAll("[data-home-category]").forEach((list) => {
    const items = [...list.children];
    items.forEach((item) => {
      item.hidden = false;
    });

    if (isMobile) {
      return;
    }

    const listBottom = list.getBoundingClientRect().bottom;
    let hasOverflowed = false;
    items.forEach((item) => {
      const itemBottom = item.getBoundingClientRect().bottom;
      if (hasOverflowed || itemBottom > listBottom + 1) {
        item.hidden = true;
        hasOverflowed = true;
      }
    });
  });
}

function scheduleHomeListLayout() {
  if (homeListLayoutFrame !== null) {
    cancelAnimationFrame(homeListLayoutFrame);
  }

  homeListLayoutFrame = requestAnimationFrame(() => {
    homeListLayoutFrame = null;
    fitHomeLists();
  });
}

function renderGithubContributions() {
  const grid = document.getElementById("github-contribution-grid");
  const note = document.getElementById("github-contributions-note");
  if (!grid || !note) {
    return;
  }

  const dictionary = translations[currentLanguage] || translations.zh;
  const data = window.GITHUB_CONTRIBUTIONS;

  if (!data || !Array.isArray(data.days) || data.days.length === 0) {
    note.textContent = dictionary["github.syncing"];
    grid.innerHTML = "";
    grid.classList.add("is-empty");
    return;
  }

  const count = Number.isFinite(data.total) ? data.total : 0;
  note.textContent = dictionary["github.noteTemplate"].replace("{count}", count);
  grid.classList.remove("is-empty");
  grid.innerHTML = data.days
    .map((day) => {
      const date = escapeHtml(day.date);
      const contributions = Number.isFinite(day.count) ? day.count : 0;
      const level = Math.max(0, Math.min(4, Number.isFinite(day.level) ? day.level : 0));
      const label =
        currentLanguage === "en"
          ? `${contributions} contributions on ${date}`
          : `${date} 提交 ${contributions} 次`;

      return `
        <span
          class="contribution-day"
          data-level="${level}"
          role="gridcell"
          aria-label="${escapeHtml(label)}"
          title="${escapeHtml(label)}"
        ></span>
      `;
    })
    .join("");
}

function setupGlobalSearch() {
  const form = document.getElementById("site-search-form");
  const input = document.getElementById("site-search-input");
  const results = document.getElementById("site-search-results");

  if (!form || !input || !results) {
    return;
  }

  function matches(query) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return [];
    }
    return posts
      .filter((post) => post.title.toLowerCase().includes(normalized))
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 6);
  }

  function renderResults(query) {
    const found = matches(query);
    if (!query.trim()) {
      results.innerHTML = "";
      results.classList.remove("is-open");
      return;
    }

    if (found.length === 0) {
      results.innerHTML = `<p>没有匹配的博客</p>`;
      results.classList.add("is-open");
      return;
    }

    results.innerHTML = found
      .map(
        (post) => `
          <a href="${buildPostUrl(post)}">
            <span>${escapeHtml(post.title)}</span>
            <small>${categoryNames[post.category]} · ${formatDate(post.date)}</small>
          </a>
        `,
      )
      .join("");
    results.classList.add("is-open");
  }

  input.addEventListener("input", () => renderResults(input.value));
  input.addEventListener("focus", () => renderResults(input.value));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const firstMatch = matches(input.value)[0];
    if (firstMatch) {
      window.location.href = buildPostUrl(firstMatch);
    }
  });

  document.addEventListener("click", (event) => {
    if (!form.contains(event.target)) {
      results.classList.remove("is-open");
    }
  });
}

function setupReaderPanels(reader) {
  const panels = [
    { name: "directory", panel: reader.querySelector(".reader-sidebar"),
      toggle: reader.querySelector(".reader-directory-toggle:not(.reader-outline-toggle)"), available: true },
    { name: "outline", panel: reader.querySelector(".reader-outline"),
      toggle: reader.querySelector(".reader-outline-toggle"), available: false },
  ];
  const backdrop = reader.querySelector(".reader-backdrop");
  const header = document.querySelector(".site-header");
  const mouseMode = matchMedia("(hover: hover) and (pointer: fine)");
  const timing = { enter: 150, leave: 300, idle: 4000, edge: 24 };
  let opened = null;
  let keyboard = false;
  let headerBottom = 0;
  let enterTimer;
  let leaveTimer;
  let idleTimer;
  let pendingPanel = null;
  let returnFocus;

  function clearTimers() {
    clearTimeout(enterTimer);
    clearTimeout(leaveTimer);
    clearTimeout(idleTimer);
    enterTimer = leaveTimer = idleTimer = undefined;
    pendingPanel = null;
  }

  function protectedFocus() {
    const active = document.activeElement;
    return opened?.panel.contains(active) &&
      (keyboard || active.matches("input, textarea, select, [contenteditable]"));
  }

  function setOpen(next = null, focusTarget) {
    if (next && !next.available) return;
    clearTimers();
    if (next && next !== opened) returnFocus = document.activeElement;
    const target = focusTarget || (opened?.panel.contains(document.activeElement) ? opened.toggle : null);
    // Move focus out before hiding the old panel from assistive technology.
    if (target && !next?.panel.contains(target)) target.focus({ preventScroll: true });
    opened = next;
    panels.forEach((item) => {
      const active = item === opened;
      reader.classList.toggle(`is-${item.name}-open`, active);
      item.toggle.setAttribute("aria-expanded", String(active));
      item.panel.inert = !active;
      item.panel.setAttribute("aria-hidden", String(!active));
      if (active && !mouseMode.matches) {
        item.panel.setAttribute("role", "dialog");
        item.panel.setAttribute("aria-modal", "true");
      } else {
        item.panel.removeAttribute("role");
        item.panel.removeAttribute("aria-modal");
      }
    });
    backdrop.hidden = !opened || mouseMode.matches;
    document.body.classList.toggle("reader-scroll-locked", Boolean(opened && !mouseMode.matches));
    if (target && next?.panel.contains(target)) target.focus({ preventScroll: true });
    if (opened) restartIdle();
  }

  function restartIdle() {
    clearTimeout(idleTimer);
    if (opened && mouseMode.matches && !protectedFocus()) {
      idleTimer = setTimeout(() => setOpen(), timing.idle);
    }
  }

  function scheduleLeave() {
    clearTimeout(enterTimer);
    enterTimer = undefined;
    pendingPanel = null;
    if (opened && !protectedFocus() && !leaveTimer) {
      leaveTimer = setTimeout(() => setOpen(), timing.leave);
    }
  }

  function updateHeader() {
    headerBottom = Math.max(0, header.getBoundingClientRect().bottom);
    reader.style.setProperty("--reader-header-bottom", `${headerBottom}px`);
  }

  reader.classList.add("is-immersive");
  updateHeader();
  new ResizeObserver(updateHeader).observe(header);
  window.addEventListener("resize", updateHeader);
  panels.forEach((item) => {
    const close = item.panel.querySelector(".reader-directory-close");
    item.toggle.hidden = !item.available;
    close.hidden = false;
    item.toggle.addEventListener("click", () => setOpen(opened === item ? null : item,
      opened === item ? item.toggle : close));
    close.addEventListener("click", () => setOpen(null, item.toggle));
    item.panel.addEventListener("wheel", restartIdle, { passive: true });
    item.panel.addEventListener("input", restartIdle);
    item.panel.addEventListener("focusin", () => {
      clearTimers();
      restartIdle();
    });
    item.panel.addEventListener("focusout", () => {
      queueMicrotask(() => {
        if (opened && !protectedFocus()) restartIdle();
      });
    });
  });
  setOpen();
  backdrop.addEventListener("click", () => setOpen(null,
    returnFocus instanceof HTMLElement && returnFocus.isConnected && returnFocus !== document.body
      ? returnFocus : opened?.toggle));

  document.addEventListener("pointerdown", (event) => {
    keyboard = false;
    if (opened?.panel.contains(event.target)) restartIdle();
    else if (opened && mouseMode.matches && !opened.toggle.contains(event.target)) setOpen();
  });
  document.addEventListener("pointermove", (event) => {
    if (!mouseMode.matches || event.pointerType === "touch") return;
    const candidate = panels.find((item) => item.available &&
      (item.toggle.contains(event.target) || (item === opened && item.panel.contains(event.target)) ||
        (event.clientY >= headerBottom && (item.name === "directory"
          ? event.clientX <= timing.edge : event.clientX >= innerWidth - timing.edge))));
    if (candidate) {
      clearTimeout(leaveTimer);
      leaveTimer = undefined;
      if (opened === candidate) restartIdle();
      else if (pendingPanel !== candidate) {
        clearTimeout(enterTimer);
        pendingPanel = candidate;
        enterTimer = setTimeout(() => setOpen(candidate), timing.enter);
      }
    } else scheduleLeave();
  });
  document.documentElement.addEventListener("pointerleave", scheduleLeave);
  document.addEventListener("keydown", (event) => {
    keyboard = true;
    if (!opened) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(null, opened.toggle);
      return;
    }
    if (opened.panel.contains(document.activeElement)) clearTimers();
    if (!mouseMode.matches && event.key === "Tab") {
      const items = [...opened.panel.querySelectorAll("button, input, a[href], [tabindex='0']")]
        .filter((item) => !item.disabled && item.getClientRects().length);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !opened.panel.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !opened.panel.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  mouseMode.addEventListener("change", () => setOpen());
  window.addEventListener("blur", () => {
    if (mouseMode.matches) setOpen();
  });
  return {
    close: (target) => setOpen(null, target),
    get readingLine() { return headerBottom + 24; },
    setOutlineAvailable(available) {
      const outline = panels[1];
      if (!available && opened === outline) setOpen(null, reader.querySelector(".markdown-preview"));
      if (!available && pendingPanel === outline) {
        clearTimeout(enterTimer);
        enterTimer = undefined;
        pendingPanel = null;
      }
      outline.available = available;
      outline.toggle.hidden = outline.panel.hidden = !available;
    },
  };
}

function setupReaderOutline(reader, preview, panels) {
  const list = reader.querySelector(".reader-outline-list");
  let headings = [];
  let links = [];
  let frame = 0;
  let pendingAnchor = null;

  function currentAnchor() {
    try { return decodeURIComponent(location.hash.slice(1)); }
    catch { return ""; }
  }

  function scrollToHeading(heading, behavior = "smooth") {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: Math.max(0, scrollY + heading.getBoundingClientRect().top - panels.readingLine),
      behavior: reduceMotion ? "instant" : behavior });
  }

  function update() {
    frame = 0;
    if (!headings.length) return;
    let active = 0;
    headings.forEach((heading, index) => {
      if (heading.getBoundingClientRect().top <= panels.readingLine + 2) active = index;
    });
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
      active = headings.length - 1;
    }
    links.forEach((link, index) => {
      link.classList.toggle("is-active", index === active);
      if (index === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function layoutChanged() {
    // Preserve the requested section as lazy images, math and diagrams settle.
    if (pendingAnchor?.isConnected) scrollToHeading(pendingAnchor, "instant");
    scheduleUpdate();
  }

  function followHash() {
    const target = headings.find((heading) => heading.id === currentAnchor());
    pendingAnchor = target || null;
    if (!target) return;
    scrollToHeading(target, "instant");
    scheduleUpdate();
  }

  function stopAnchorTracking() { pendingAnchor = null; }
  window.addEventListener("wheel", stopAnchorTracking, { passive: true });
  window.addEventListener("touchstart", stopAnchorTracking, { passive: true });
  window.addEventListener("pointerdown", stopAnchorTracking);
  window.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
      stopAnchorTracking();
    }
  });
  window.addEventListener("hashchange", followHash);
  window.addEventListener("popstate", followHash);
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", layoutChanged);
  new ResizeObserver(layoutChanged).observe(preview);
  new ResizeObserver(layoutChanged).observe(document.querySelector(".site-header"));
  preview.addEventListener("load", layoutChanged, true);

  list.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-heading-index]");
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const heading = headings[Number(link.dataset.headingIndex)];
    pendingAnchor = heading;
    panels.close(heading);
    if (currentAnchor() !== heading.id) history.pushState(null, "", link.getAttribute("href"));
    scrollToHeading(heading);
    scheduleUpdate();
  });

  return {
    clear() {
      panels.setOutlineAvailable(false);
      cancelAnimationFrame(frame);
      frame = 0;
      pendingAnchor = null;
      headings = [];
      links = [];
      list.replaceChildren();
    },
    build() {
      headings = [...preview.querySelectorAll("h2, h3")].filter((heading) => heading.textContent.trim());
      const usedIds = new Set([...document.querySelectorAll("[id]")]
        .filter((element) => !headings.includes(element)).map((element) => element.id));
      const hasLevelTwo = headings.some((heading) => heading.tagName === "H2");
      headings.forEach((heading, index) => {
        const text = heading.textContent.trim().replace(/\s+/g, " ");
        const base = heading.id || `section-${text.normalize("NFKC").toLowerCase()
          .replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "heading"}`;
        let id = base;
        let suffix = 2;
        while (usedIds.has(id)) id = `${base}-${suffix++}`;
        usedIds.add(id);
        heading.id = id;
        heading.tabIndex = -1;
        const item = document.createElement("li");
        item.classList.toggle("is-subheading", hasLevelTwo && heading.tagName === "H3");
        const link = document.createElement("a");
        link.href = `#${encodeURIComponent(id)}`;
        link.dataset.headingIndex = index;
        link.textContent = text;
        item.append(link);
        list.append(item);
      });
      links = [...list.querySelectorAll("a")];
      panels.setOutlineAvailable(headings.length > 0);
      followHash();
      scheduleUpdate();
    },
  };
}

function setupReaderPage() {
  const reader = document.querySelector("[data-reader]");
  if (!reader) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const requestedCategory = params.get("category");
  const category = categoryNames[requestedCategory] ? requestedCategory : "papers";
  const initialSlug = params.get("post");
  const title = document.getElementById("reader-title");
  const count = document.getElementById("reader-count");
  const list = document.getElementById("reader-list");
  const search = document.getElementById("category-search");
  const preview = document.getElementById("markdown-preview");
  const panels = setupReaderPanels(reader);
  const outline = setupReaderOutline(reader, preview, panels);
  const sortToggle = document.querySelector("[data-sort-toggle]");
  const sortLabel = sortToggle?.querySelector("[data-sort-label]");
  let direction = "desc";
  let selectedSlug = initialSlug;
  let selectionRequest = 0;

  document.title = `Titiuu | ${categoryNames[category]}`;
  title.textContent = categoryNames[category];
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.toggle("is-active", link.href.includes(`category=${category}`));
  });

  function categoryPosts() {
    const query = (search?.value || "").trim().toLowerCase();
    return sortByDate(
      posts.filter((post) => {
        return post.category === category && post.title.toLowerCase().includes(query);
      }),
      direction,
    );
  }

  async function loadPostMarkdown(post) {
    if (markdownCache.has(post.path)) {
      return markdownCache.get(post.path);
    }

    const response = await fetch(post.path);
    if (!response.ok) {
      throw new Error(`Unable to load ${post.path}: ${response.status}`);
    }

    const markdown = await response.text();
    markdownCache.set(post.path, markdown);
    return markdown;
  }

  async function selectPost(post, pushState = true) {
    const requestId = (selectionRequest += 1);
    outline.clear();

    if (!post) {
      preview.innerHTML = `<div class="empty-preview">没有找到可展示的文章。</div>`;
      return;
    }

    selectedSlug = post.slug;
    list.querySelectorAll("button").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.slug === selectedSlug);
    });

    if (pushState) {
      const url = `category.html?category=${encodeURIComponent(category)}&post=${encodeURIComponent(post.slug)}`;
      history.replaceState(null, "", url);
    }

    preview.innerHTML = `<div class="empty-preview">正在加载文章...</div>`;

    try {
      const markdown = await loadPostMarkdown(post);
      if (requestId !== selectionRequest) {
        return;
      }

      preview.innerHTML = renderMarkdown(markdown);
      enhanceRenderedMarkdown(preview, post.path);
      outline.build();
      renderMermaidDiagrams(preview);

      if (containsMath(markdown)) {
        try {
          await loadKatex();
          if (requestId === selectionRequest) {
            renderMathExpressions(preview);
          }
        } catch (error) {
          console.error("Unable to load KaTeX:", error);
        }
      }
    } catch {
      if (requestId !== selectionRequest) {
        return;
      }

      preview.innerHTML = `
        <div class="empty-preview">
          无法加载文章内容。请通过本地静态服务器或 GitHub Pages 访问页面。
        </div>
      `;
    }
  }

  function renderList(updateUrl = true) {
    const visiblePosts = categoryPosts();
    count.textContent = `${visiblePosts.length} 篇文章`;

    if (visiblePosts.length === 0) {
      list.innerHTML = `<li class="empty-item">没有匹配的文章</li>`;
      selectPost(null, false);
      return;
    }

    list.innerHTML = visiblePosts
      .map(
        (post) => `
          <li>
            <button type="button" data-slug="${post.slug}">
              <time datetime="${post.date}">${formatDate(post.date)}</time>
              <span>${escapeHtml(post.title)}</span>
            </button>
          </li>
        `,
      )
      .join("");

    list.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        const post = visiblePosts.find((item) => item.slug === button.dataset.slug);
        selectPost(post);
        panels.close(preview);
      });
    });

    const selected = visiblePosts.find((post) => post.slug === selectedSlug) || visiblePosts[0];
    selectPost(selected, updateUrl && selected.slug !== initialSlug);
  }

  window.addEventListener("popstate", () => {
    const slug = new URLSearchParams(location.search).get("post");
    if (slug === selectedSlug || !posts.some((post) => post.category === category && post.slug === slug)) return;
    selectedSlug = slug;
    if (search) search.value = "";
    renderList(false);
  });

  function updateSortToggle() {
    if (!sortToggle || !sortLabel) {
      return;
    }

    const isDesc = direction === "desc";
    sortLabel.textContent = isDesc ? "新到旧" : "旧到新";
    sortToggle.classList.toggle("is-desc", isDesc);
    sortToggle.classList.toggle("is-asc", !isDesc);
    sortToggle.setAttribute(
      "aria-label",
      isDesc ? "当前排序：新到旧，点击切换为旧到新" : "当前排序：旧到新，点击切换为新到旧",
    );
    sortToggle.title = isDesc ? "新到旧" : "旧到新";
  }

  search?.addEventListener("input", renderList);
  sortToggle?.addEventListener("click", () => {
    direction = direction === "desc" ? "asc" : "desc";
    updateSortToggle();
    renderList();
  });

  updateSortToggle();
  renderList();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderInline(value) {
  let text = escapeHtml(value);
  const images = [];
  text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (match, alt, src) => {
    if (!/^(?:https?:\/\/|\.?\.?\/|[a-zA-Z0-9_-]+\/)/.test(src)) return match;
    const token = `\u0000IMAGE${images.length}\u0000`;
    images.push(`<img src="${src}" alt="${alt}" loading="lazy">`);
    return token;
  });
  text = text.replace(/`([^`]+)`/g, "<code>$1</code>");
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
  return text.replace(/\u0000IMAGE(\d+)\u0000/g, (_, index) => images[Number(index)]);
}

function renderTable(lines) {
  const rows = lines
    .filter((line, index) => index !== 1)
    .map((line) => line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));

  const head = rows[0] || [];
  const body = rows.slice(1);

  return `
    <div class="table-wrap">
      <table>
        <thead><tr>${head.map((cell) => `<th>${renderInline(cell)}</th>`).join("")}</tr></thead>
        <tbody>
          ${body.map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderWithMarked(markdown) {
  if (!window.marked) {
    return "";
  }

  const html = window.marked.parse(markdown, {
    async: false,
    breaks: false,
    gfm: true,
  });

  return html
    .replace(
      /<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,
      '<div class="mermaid">$1</div>',
    )
    .replace(
      /<pre><code class="language-math">([\s\S]*?)<\/code><\/pre>/g,
      (_, expression) => `<div class="math-display">$$\n${expression}$$</div>`,
    );
}

function enhanceRenderedMarkdown(container, postPath) {
  const postUrl = new URL(postPath, document.baseURI);
  container.querySelectorAll("img[src]").forEach((image) => {
    const src = image.getAttribute("src");
    if (!src || /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(src)) {
      return;
    }
    image.setAttribute("src", new URL(src, postUrl).href);
  });

  container.querySelectorAll("a[href]").forEach((link) => {
    if (/^https?:\/\//i.test(link.getAttribute("href"))) {
      link.target = "_blank";
      link.rel = "noreferrer";
    }
  });
}

async function renderMermaidDiagrams(container) {
  const diagrams = container.querySelectorAll(".mermaid");
  if (!diagrams.length || !window.mermaid) {
    return;
  }

  try {
    if (!mermaidInitialized) {
      window.mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "base",
        themeVariables: {
          fontFamily: '"Source Serif 4", "Noto Serif SC", Georgia, serif',
          primaryColor: "#f7f4ec",
          primaryTextColor: "#1c2621",
          primaryBorderColor: "#d8d0c0",
          lineColor: "#244d3f",
          secondaryColor: "#eee7db",
          tertiaryColor: "#ffffff",
        },
      });
      mermaidInitialized = true;
    }

    await window.mermaid.run({ nodes: diagrams });
  } catch (error) {
    diagrams.forEach((diagram) => {
      diagram.classList.add("mermaid-fallback");
    });
  }
}

function containsMath(markdown) {
  return /```math\b|\$\$|(^|[^\\])\$(?!\s)/m.test(markdown);
}

function loadScript(src, integrity) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.integrity = integrity;
    script.crossOrigin = "anonymous";
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Unable to load ${src}`));
    document.head.append(script);
  });
}

function loadStylesheet(href, integrity) {
  return new Promise((resolve, reject) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.integrity = integrity;
    link.crossOrigin = "anonymous";
    link.onload = resolve;
    link.onerror = () => reject(new Error(`Unable to load ${href}`));
    document.head.append(link);
  });
}

function loadKatex() {
  if (!katexLoadPromise) {
    const baseUrl = `https://cdn.jsdelivr.net/npm/katex@${katexVersion}/dist`;
    const stylesheet = loadStylesheet(
      `${baseUrl}/katex.min.css`,
      "sha384-JctiRyLzXCrSoOOzFlSoWLdyzQl7OrrRnhyeBmzB6ZWtcjccUyc8lCQJqIbs3uQX",
    );
    const core = loadScript(
      `${baseUrl}/katex.min.js`,
      "sha384-+7Keh381hSkXmXqnjC0JBM/kzsN6TFj+wMKychSLjTvJ8/0ElMde2uKl8i6p6Buj",
    );

    katexLoadPromise = Promise.all([stylesheet, core]).then(() =>
      loadScript(
        `${baseUrl}/contrib/auto-render.min.js`,
        "sha384-bjyGPfbij8/NDKJhSGZNP/khQVgtHUE5exjm4Ydllo42FwIgYsdLO2lXGmRBf5Mz",
      ),
    );
  }

  return katexLoadPromise;
}

function renderMathExpressions(container) {
  if (!window.renderMathInElement) {
    return;
  }

  window.renderMathInElement(container, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
    ],
    throwOnError: false,
  });
}

function renderMarkdown(markdown) {
  const markedHtml = renderWithMarked(markdown);
  if (markedHtml) {
    return markedHtml;
  }

  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      index += 1;
      continue;
    }

    const fence = line.match(/^```(\w+)?/);
    if (fence) {
      const language = fence[1] || "text";
      const code = [];
      index += 1;
      while (index < lines.length && !lines[index].startsWith("```")) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      if (language.toLowerCase() === "mermaid") {
        html.push(`<div class="mermaid">${escapeHtml(code.join("\n"))}</div>`);
        continue;
      }
      if (language.toLowerCase() === "math") {
        html.push(`<div class="math-display">$$\n${escapeHtml(code.join("\n"))}\n$$</div>`);
        continue;
      }
      html.push(`<pre><code class="language-${language}">${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = Math.min(heading[1].length, 4);
      html.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      html.push("<hr />");
      index += 1;
      continue;
    }

    if (line.includes("|") && lines[index + 1] && /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[index + 1])) {
      const tableLines = [line, lines[index + 1]];
      index += 2;
      while (index < lines.length && lines[index].includes("|") && lines[index].trim()) {
        tableLines.push(lines[index]);
        index += 1;
      }
      html.push(renderTable(tableLines));
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\s*[-*]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*[-*]\s+/, ""));
        index += 1;
      }
      html.push(`<ul>${items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ul>`);
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\s*\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*\d+\.\s+/, ""));
        index += 1;
      }
      html.push(`<ol>${items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ol>`);
      continue;
    }

    if (/^\s*>\s+/.test(line)) {
      const quotes = [];
      while (index < lines.length && /^\s*>\s+/.test(lines[index])) {
        quotes.push(lines[index].replace(/^\s*>\s+/, ""));
        index += 1;
      }
      html.push(`<blockquote>${quotes.map(renderInline).join("<br />")}</blockquote>`);
      continue;
    }

    const paragraph = [line.trim()];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,6})\s+/.test(lines[index]) &&
      !/^```/.test(lines[index]) &&
      !/^\s*[-*]\s+/.test(lines[index]) &&
      !/^\s*\d+\.\s+/.test(lines[index]) &&
      !/^\s*>\s+/.test(lines[index])
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    html.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
  }

  return html.join("\n");
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
    storeLanguage(currentLanguage);
  });
});

applyLanguage(document.querySelector("[data-reader]") ? "zh" : readStoredLanguage() || "zh");
renderHomeLists();
setupGlobalSearch();
setupReaderPage();

window.addEventListener("resize", scheduleHomeListLayout);
document.fonts?.ready.then(scheduleHomeListLayout);

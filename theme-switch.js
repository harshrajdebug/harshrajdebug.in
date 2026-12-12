(() => {
  const icons = {
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>',
    christmas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l-5 7h3l-4 6h4l-3 4h10l-3-4h4l-4-6h3z"/><path d="M12 19v3"/></svg>',
  };
  const labels = { light: "Light theme", dark: "Dark theme", christmas: "Christmas theme" };

  const current = () => {
    if (window.__siteTheme) return window.__siteTheme.get();
    const r = document.documentElement;
    return r.dataset.tint === "christmas" ? "christmas" : r.dataset.theme || "light";
  };

  const sync = (el) => {
    const now = current();
    for (const b of el.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b.dataset.mode === now));
  };

  const build = () => {
    const el = document.createElement("div");
    el.id = "theme-switch";
    el.className = "city";
    el.setAttribute("role", "group");
    el.setAttribute("aria-label", "Theme");
    for (const mode of ["light", "dark", "christmas"]) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "city-panel";
      b.dataset.mode = mode;
      b.title = labels[mode];
      b.setAttribute("aria-label", labels[mode]);
      b.innerHTML = icons[mode];
      b.addEventListener("click", () => {
        if (window.__siteTheme) window.__siteTheme.set(mode);
        sync(el);
      });
      el.append(b);
    }
    return el;
  };

  const buildResume = () => {
    const wrap = document.createElement("div");
    wrap.id = "site-resume";
    wrap.className = "city";
    const a = document.createElement("a");
    a.className = "city-panel";
    a.href = "/harsh-raj-resume.pdf";
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg><span>Resume</span>';
    wrap.append(a);
    return wrap;
  };

  let el = null;
  let resume = null;
  const mount = () => {
    if (!el) el = build();
    if (!resume) resume = buildResume();
    if (!el.isConnected) document.body.append(el);
    if (!resume.isConnected) document.body.append(resume);
    sync(el);
  };

  const start = () => {
    mount();
    // Re-attach if hydration replaces the body content, and follow theme changes from other tabs.
    new MutationObserver(() => { if (el && !el.isConnected) mount(); else if (el) sync(el); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-tint"], childList: true, subtree: false });
    new MutationObserver(() => { if ((el && !el.isConnected) || (resume && !resume.isConnected)) mount(); }).observe(document.body, { childList: true });
  };

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
})();

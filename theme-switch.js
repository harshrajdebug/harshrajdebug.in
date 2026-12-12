(() => {
  const icons = {
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>',
    christmas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l-5 7h3l-4 6h4l-3 4h10l-3-4h4l-4-6h3z"/><path d="M12 19v3"/></svg>',
  };

  const current = () => {
    if (window.__siteTheme) return window.__siteTheme.get();
    const r = document.documentElement;
    return r.dataset.tint === "christmas" ? "christmas" : r.dataset.theme || "light";
  };

  const modes = ["light", "dark", "christmas"];
  const names = { light: "Light", dark: "Dark", christmas: "Christmas" };
  const chevron = '<svg class="ts-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  const sync = (el) => {
    const now = current();
    const t = el.querySelector(".ts-trigger");
    t.querySelector(".ts-icon").innerHTML = icons[now] || icons.light;
    t.setAttribute("aria-label", "Theme: " + names[now] + ". Change theme");
    t.title = "Theme: " + names[now];
    for (const b of el.querySelectorAll("[role=menuitemradio]")) b.setAttribute("aria-checked", String(b.dataset.mode === now));
  };

  const build = () => {
    const el = document.createElement("div");
    el.id = "theme-switch";
    el.className = "city";

    const t = document.createElement("button");
    t.type = "button";
    t.className = "city-panel ts-trigger";
    t.setAttribute("aria-haspopup", "menu");
    t.setAttribute("aria-expanded", "false");
    t.setAttribute("aria-controls", "theme-menu");
    t.innerHTML = '<span class="ts-icon"></span>' + chevron;

    const menu = document.createElement("div");
    menu.id = "theme-menu";
    menu.className = "city-panel ts-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", "Theme");
    menu.hidden = true;

    const items = modes.map((mode) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "menuitemradio");
      b.dataset.mode = mode;
      b.tabIndex = -1;
      b.innerHTML = icons[mode] + "<span>" + names[mode] + "</span>";
      b.addEventListener("click", () => {
        if (window.__siteTheme) window.__siteTheme.set(mode);
        close(true);
        sync(el);
      });
      menu.append(b);
      return b;
    });

    const open = () => {
      menu.hidden = false;
      t.setAttribute("aria-expanded", "true");
      const i = Math.max(0, modes.indexOf(current()));
      items[i].focus();
    };
    const close = (focusTrigger) => {
      if (menu.hidden) return;
      menu.hidden = true;
      t.setAttribute("aria-expanded", "false");
      if (focusTrigger) t.focus();
    };

    t.addEventListener("click", () => (menu.hidden ? open() : close(false)));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
    });
    menu.addEventListener("keydown", (e) => {
      const i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); items[(i + items.length - 1) % items.length].focus(); }
      else if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
      else if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
      else if (e.key === "Escape") { e.preventDefault(); close(true); }
      else if (e.key === "Tab") close(false);
    });
    document.addEventListener("pointerdown", (e) => { if (!el.contains(e.target)) close(false); });

    el.append(t, menu);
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

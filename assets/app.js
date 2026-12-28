"use strict";
/* Shanz Code — arsip snippet, markup & design system ala codeku.izzxd.my.id */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CFG = {
  brand: "SHANZ CODE",
  owner: "Shanz",
  username: "shanz",
  bio: "Arsip snippet siap pakai buat bot, scraper, dan web. Cari langsung di katalog, lihat versi raw-nya, atau salin ke project kamu.",
  channel: "https://whatsapp.com/channel/0029Vb9A26Y9Gv7RTyhVxL3T",
  github: "https://github.com/shandika1937",
  base: location.origin,
};
const TK = window.ShanzTok;
const FA = (n, style, extra) => `<i class="${style || "fa-solid"} fa-${n}"${extra ? " " + extra : ""} aria-hidden="true"></i>`;
const SVG = {
  logo: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"></path></svg>`,
  drawerCode: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"></path></svg>`,
  file: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"></path><path d="M14 3v5h5M9 13h6M9 17h4"></path></svg>`,
  user: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 20c1-4 4-6 8-6s7 2 8 6"></path></svg>`,
  zap: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"></path></svg>`,
  wa: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.2-4A8 8 0 1112 20a8 8 0 01-3.8-1z"></path><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z"></path></svg>`,
  search: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>`,
  shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"></path></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 8h14M5 16h14"></path></svg>`,
  x: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg>`,
  arrow: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16L16 8M9 8h7v7"></path></svg>`,
  dockCode: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"></path></svg>`,
  dockRequest: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"></path><path d="M14 3v5h5M9 13h6M9 17h4"></path></svg>`,
  dockOwner: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 20c1-4 4-6 8-6s7 2 8 6"></path></svg>`,
  dockAdmin: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"></path></svg>`,
};

const MQ_PAUSE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"></path></svg>`;
const MQ_PLAY = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>`;
const CLEAR_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>`;
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let pageCleanups = [];
function addCleanup(fn) { if (typeof fn === "function") pageCleanups.push(fn); }
function cleanupPage() {
  const list = pageCleanups;
  pageCleanups = [];
  for (const fn of list) { try { fn(); } catch (e) {} }
}

/* ---------- toast ---------- */
function toast(msg, type) {
  const c = $("#toast-container") || (() => { const d = document.createElement("div"); d.id = "toast-container"; document.body.appendChild(d); return d; })();
  const id = Math.random().toString(36).slice(2);
  const ic = { success: "fa-circle-check", error: "fa-triangle-exclamation", info: "fa-circle-info" }[type || "info"];
  const el = document.createElement("div");
  el.className = "toast " + (type || "info");
  el.innerHTML = FA(ic) + "<span>" + esc(msg) + "</span>";
  c.appendChild(el);
  const life = type === "error" ? 6500 : 3500;
  setTimeout(() => { el.classList.add("is-leaving"); setTimeout(() => el.remove(), 450); }, life);
}

/* ---------- theme ---------- */
function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem("shanzcodetheme"); } catch (e) {}
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.dataset.theme = theme;
  let tc = $('meta[name="theme-color"]');
  if (!tc) { tc = document.createElement("meta"); tc.name = "theme-color"; document.head.appendChild(tc); }
  tc.setAttribute("content", theme === "dark" ? "#0b0b0c" : "#ffffff");
}
function toggleTheme(btn) {
  const cur = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("shanzcodetheme", next); } catch (e) {}
  $$('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", next === "dark" ? "#0b0b0c" : "#ffffff"));
  btn.innerHTML = next === "dark" ? SVG.sun : SVG.moon;
  btn.setAttribute("aria-label", next === "dark" ? "Pakai tema terang" : "Pakai tema gelap");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && btn.animate) {
    btn.animate([{ transform: "rotate(-90deg) scale(0.84)" }, { transform: "none" }], { duration: 400, easing: "cubic-bezier(.16,1,.3,1)" });
  }
}

/* ---------- helpers ---------- */
function relTime(iso) {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  if (!Number.isFinite(diff) || diff < 0) return "";
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "baru saja";
  if (mins < 60) return mins + "m lalu";
  const hours = Math.floor(mins / 60);
  if (hours < 24) return hours + "j lalu";
  const days = Math.floor(hours / 24);
  return days < 30 ? days + "h lalu" : new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
}
function fmtNum(n) { return Number(n || 0).toLocaleString("id-ID"); }
function catLabel(raw) {
  const k = String(raw || "").trim().toLowerCase();
  const map = { tools: "Tools", scraper: "Scraper", downloader: "Downloader", script: "Script", anime: "Anime", ai: "AI", music: "Music", maker: "Maker", search: "Search", bot: "Bot", payment: "Payment", sports: "Sports", scrape: "scrape", plugin: "plugin" };
  return map[k] || String(raw || "");
}
function extOf(lang) { return (TK.langs[lang] || TK.langs.plain).ext; }
function fileOf(s) { return (s.slug || "kode") + "." + extOf(s.language); }
function langLabel(s) { return (TK.langs[s.language] || TK.langs.plain).label; }
function langColor(s) { return (TK.langs[s.language] || TK.langs.plain).color; }
function copyText(text, okMsg) {
  const done = () => toast(okMsg || "Kode udah disalin!", "success");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallback(text, done));
  } else fallback(text, done);
}
function fallback(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; ta.style.left = "-9999px";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); done(); } catch (e) { toast("Gagal menyalin.", "error"); }
  ta.remove();
}
function avatarHtml(name, size, src) {
  const sz = size || 24;
  if (src) return `<div class="avatar-sm" style="width:${sz}px;height:${sz}px"><img src="${esc(src)}" alt="${esc(name)}" width="${sz}" height="${sz}" style="width:100%;height:100%;object-fit:cover"></div>`;
  const initials = String(name || "S").trim().slice(0, 2).toUpperCase();
  return `<div class="avatar-sm" style="width:${sz}px;height:${sz}px">${esc(initials)}</div>`;
}

/* ---------- syntax render ---------- */
function hlLines(code, language, maxLines) {
  const lines = TK.highlight(code || "", language);
  return maxLines ? lines.slice(0, maxLines) : lines;
}
function tokHtml(spans) {
  return spans.map((s) => s.t === "plain" ? esc(s.v) : `<span class="tk tk-${s.t}">${esc(s.v)}</span>`).join("");
}

/* thumbnail flat (18 baris, terkunci dapat preview palsu) */
function flatThumb(s, lines) {
  const ln = lines || 18;
  const locked = !s.code;
  const lang = TK.detectLang(s.language, s.code || "");
  const meta = TK.langs[lang] || TK.langs.plain;
  const fileName = fileOf(s);
  const totalLines = locked ? 0 : (s.lineCount || String(s.code || "").replace(/\r\n?/g, "\n").split("\n").length);
  let rows;
  if (locked) {
    rows = [
      [{ t: "comment", v: "// kode ini dikunci pakai password" }],
      [{ t: "keyword", v: "const" }, { t: "plain", v: " " }, { t: "variable", v: "access" }, { t: "plain", v: " " }, { t: "operator", v: "=" }, { t: "plain", v: " " }, { t: "string", v: '"protected"' }, { t: "punct", v: ";" }],
      [{ t: "comment", v: "// buka halaman detail untuk membuka isi script" }],
    ];
  } else {
    rows = hlLines(s.code || "", lang, ln);
    if (!rows.length) rows = [[{ t: "comment", v: "// belum ada isi kode" }]];
  }
  const headMeta = locked ? "LOCKED" : (totalLines > 0 ? `${totalLines} baris · ${meta.ext.toUpperCase()}` : meta.ext.toUpperCase());
  const body = rows.map((sp, i) =>
    `<div class="th-line"><span class="th-ln">${i + 1}</span><span class="th-tx">${sp.length ? tokHtml(sp) : "&#8203;"}</span></div>`).join("");
  return `<div class="th-flat" data-lang="${esc(lang)}" aria-hidden="true">
    <div class="th-flat-head"><span class="th-flat-file">${esc(fileName)}</span><span class="th-flat-lang">${esc(headMeta)}</span></div>
    <div class="th-flat-body">${body}</div></div>`;
}

/* code viewer (vs) */
function viewerHtml(opts) {
  const { code, language, filename, maxHeight, showTabs, showStatus, showActions, id } = opts;
  const lang = TK.detectLang(language, code);
  const meta = TK.langs[lang] || TK.langs.plain;
  const lines = TK.highlight(code || "", lang);
  const gw = String(lines.length).length + 1.4 + "ch";
  const ico = `<span class="vs-ico" aria-hidden="true" style="width:18px;height:18px;font-size:7.92px;color:${meta.color};border-color:${meta.color}">${esc(meta.ext.slice(0, 3))}</span>`;
  const rows = lines.map((sp, i) =>
    `<div class="vs-line"><span class="vs-ln">${i + 1}</span><span class="vs-code">${sp.length ? tokHtml(sp) : "&#8203;"}</span></div>`).join("");
  const bar = (showTabs !== false || showActions !== false) ? `
    <div class="vs-bar">
      <div class="vs-bar-l">${showTabs !== false ? `<div class="vs-tab">${ico}<span class="vs-tab-name">${esc(filename)}</span></div>` : ""}</div>
      ${showActions !== false ? `<div class="vs-acts">
        <button type="button" class="vs-btn" data-vs="wrap" title="Aktifkan Word Wrap">${FA("text-width")}<span class="hidden-mobile-sm">Wrap</span></button>
        <button type="button" class="vs-btn" data-vs="raw" title="Lihat Raw Text">${FA("file-code")}<span class="hidden-mobile-sm">Raw</span></button>
        <button type="button" class="vs-btn" data-vs="dl" title="Unduh file" aria-label="Unduh file">${FA("download")}</button>
        <button type="button" class="vs-btn vs-copy" data-vs="copy" title="Salin kode"><span class="ic-swap" data-on="false">${FA("copy")}${FA("check")}</span><span>Salin</span></button>
      </div>` : ""}
    </div>
    <div class="vs-crumb"><span>shanz.code</span><span class="vs-sep">›</span><span>${esc(meta.label.toLowerCase())}</span><span class="vs-sep">›</span><span class="vs-ico" aria-hidden="true" style="width:14px;height:14px;font-size:6.16px;color:${meta.color};border-color:${meta.color}">${esc(meta.ext.slice(0, 3))}</span><b>${esc(filename)}</b></div>` : "";
  const status = showStatus !== false ? `
    <div class="vs-status"><div class="vs-status-l"><span>${FA("code-branch")} main</span><span class="hidden-mobile-sm">${FA("circle-xmark")} 0 ${FA("triangle-exclamation")} 0</span></div>
    <div class="vs-status-r"><span>Ln ${lines.length}, Col 1</span><span class="hidden-mobile-sm">Spaces: 2</span><span class="hidden-mobile-sm">UTF-8</span><span class="vs-lang">${esc(meta.label)}</span></div></div>` : "";
  return `<div class="vs" data-vs-root="" data-lang="${esc(lang)}" data-file="${esc(filename)}">${bar}
    <div class="vs-ed" style="max-height:${esc(maxHeight || "540px")}"><div class="vs-lines" style="--gw:${gw}">${rows}</div></div>${status}</div>`;
}
function bindViewer(root, code, filename, onRaw) {
  if (!root) return;
  const wrapBtn = root.querySelector('[data-vs="wrap"]');
  if (wrapBtn) wrapBtn.addEventListener("click", () => { root.classList.toggle("vs-wrap"); wrapBtn.classList.toggle("on"); });
  const copyBtn = root.querySelector('[data-vs="copy"]');
  if (copyBtn) copyBtn.addEventListener("click", () => {
    copyText(code, "Kode udah disalin!");
    const sw = copyBtn.querySelector(".ic-swap"); if (sw) { sw.dataset.on = "true"; setTimeout(() => (sw.dataset.on = "false"), 2000); }
  });
  const dlBtn = root.querySelector('[data-vs="dl"]');
  if (dlBtn) dlBtn.addEventListener("click", () => {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([code], { type: "text/plain" })); a.download = filename; a.click(); URL.revokeObjectURL(a.href);
    toast("Mengunduh " + filename, "info");
  });
  const rawBtn = root.querySelector('[data-vs="raw"]');
  if (rawBtn && onRaw) rawBtn.addEventListener("click", onRaw);
}

/* ---------- header / footer / dock ---------- */
function navLinks(active) {
  return [["/", "Kode", "home"], ["/request", "Request", "request"], ["/owner", "Owner", "owner"]]
    .map(([href, label, key]) => `<a class="mg"${key === active ? ' aria-current="page"' : ""} href="${href}">${label}</a>`).join("");
}
function headerHtml(active) {
  return `<header class="hd"><div class="wrap hd-wrap">
    <div class="hb">
      <a class="logo" aria-label="${CFG.brand} Beranda" href="/">
        <span class="sq logo-sq" aria-hidden="true">${SVG.logo}</span><span>${CFG.brand}</span>
      </a>
      <nav class="tn" aria-label="Navigasi utama"><i class="nv now" aria-hidden="true" style="opacity: 0; width: 0px; height: 0px; transform: translate3d(0px, 0, 0)"></i><i class="nv hov" aria-hidden="true" style="opacity: 0; width: 0px; height: 0px; transform: translate3d(0px, 0, 0)"></i>${navLinks(active)}</nav>
      <div class="hr">
        <a class="chip coin mg" href="/admin/login">${SVG.shield}<b>Masuk</b></a>
        <button type="button" class="sq theme-btn" aria-label="Ganti tema" title="Ganti tema">${document.documentElement.dataset.theme === "dark" ? SVG.sun : SVG.moon}</button>
        <button type="button" class="sq" id="menu-btn" aria-label="Buka menu" aria-expanded="false" aria-controls="nav-drawer">${SVG.menu}</button>
      </div>
    </div>
    <div id="nav-drawer" class="mw" aria-hidden="true"><div><nav aria-label="Menu navigasi"><small>Navigasi</small>
      <a class="mi" href="/" tabindex="-1"><span class="sq">${SVG.drawerCode}</span><span><b>Arsip Kode</b><span>cari, filter, preview, dan salin snippet</span></span></a>
      <a class="mi" href="/request" tabindex="-1"><span class="sq">${SVG.file}</span><span><b>Request Kode</b><span>minta script atau modul baru ke admin</span></span></a>
      <a class="mi" href="/owner" tabindex="-1"><span class="sq">${SVG.user}</span><span><b>Owner</b><span>profil creator &amp; link komunitas</span></span></a>
      <a class="mi" href="${CFG.github}" target="_blank" rel="noopener noreferrer" tabindex="-1"><span class="sq">${SVG.zap}</span><span><b>GitHub Shanz</b><span>source code &amp; update project</span></span><span class="gap"></span>${SVG.arrow}</a>
      <a class="mi" href="${CFG.channel}" target="_blank" rel="noopener noreferrer" tabindex="-1"><span class="sq">${SVG.wa}</span><span><b>Channel WhatsApp</b><span>kabar &amp; update terbaru</span></span><span class="gap"></span>${SVG.arrow}</a>
    </nav></div></div>
  </div></header>`;
}
function footerHtml() {
  return `<footer class="ft" id="ft"><div class="wrap">
    <div class="ft-grid">
      <div class="ft-a">
        <a class="logo" href="/"><span class="sq logo-sq" aria-hidden="true">${SVG.logo}</span><span>${CFG.brand}</span></a>
        <p>${esc(CFG.bio)}</p>
        <div class="ft-soc">
          <a href="${CFG.channel}" target="_blank" rel="noopener noreferrer" aria-label="Saluran WhatsApp">${SVG.wa}</a>
        </div>
      </div>
      <div class="ft-b"><h3>Menu</h3><ul>
        <li><a href="/">${SVG.logo}Arsip Kode</a></li>
        <li><a href="/request">${SVG.file}Request Kode</a></li>
        <li><a href="/owner">${SVG.user}Owner</a></li>
      </ul></div>
      <div class="ft-b"><h3>Ekosistem</h3><ul>
        <li><a href="${CFG.channel}" target="_blank" rel="noopener noreferrer">${SVG.wa}Channel WhatsApp</a></li>
      </ul></div>
    </div>
    <div class="ft-end"><span>© ${new Date().getFullYear()} ${CFG.brand}</span><span>SHANZ CODE</span></div>
  </div></footer>`;
}
function dockHtml(active) {
  const items = [
    { href: "/", label: "Kode", icon: SVG.dockCode, key: "home" },
    { href: "/request", label: "Request", icon: SVG.dockRequest, key: "request" },
    { href: "/owner", label: "Owner", icon: SVG.dockOwner, key: "owner" },
    { href: "/admin/login", label: "Masuk", icon: SVG.dockAdmin, key: "admin" },
  ];
  const idx = items.findIndex((it) => it.key === active);
  return `<nav class="dock" aria-label="Navigasi bawah"><div class="dock-in" style="--n:${items.length}">
    <span class="dock-ind" aria-hidden="true" style="transform:translateX(${100 * Math.max(idx, 0)}%);opacity:${idx < 0 ? 0 : 1}"></span>
    ${items.map((it, i) => `<a href="${it.href}"${i === idx ? ' aria-current="page"' : ""}>${it.icon}<span>${it.label}</span></a>`).join("")}
  </div></nav>`;
}

let shellReady = false;
let navUpdateActive = null;
let closeDrawerFn = null;

function ensureShell(active, mcls, inner) {
  const app = $("#app");
  app.innerHTML = `<div class="app-shell"><a href="#main-content" class="skip-link">Langsung ke konten utama</a>
    ${headerHtml(active)}<main id="main-content" class="${mcls}">${inner}</main>${footerHtml()}</div>${dockHtml(active)}`;
  const tb = $(".theme-btn"); if (tb) tb.addEventListener("click", () => toggleTheme(tb));
  initNav();
  shellReady = true;
}

function updateShell(active) {
  const nav = $(".tn");
  if (nav) {
    const navActiveHref = active === "home" ? "/" : active === "request" ? "/request" : active === "owner" ? "/owner" : null;
    $$("a.mg", nav).forEach((a) => {
      if (navActiveHref && a.getAttribute("href") === navActiveHref) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    const hov = $(".nv.hov", nav); if (hov) hov.style.opacity = "0";
    if (navUpdateActive) navUpdateActive();
  }
  const dock = $(".dock");
  if (dock) {
    const map = { home: "/", request: "/request", owner: "/owner", admin: "/admin/login" };
    const links = $$("a", dock);
    let idx = -1;
    links.forEach((a, i) => {
      const cur = active && a.getAttribute("href") === map[active];
      if (cur) { a.setAttribute("aria-current", "page"); idx = i; }
      else a.removeAttribute("aria-current");
    });
    const ind = $(".dock-ind", dock);
    if (ind) {
      ind.style.transform = `translateX(${100 * Math.max(idx, 0)}%)`;
      ind.style.opacity = idx < 0 ? "0" : "1";
    }
  }
}

function mount(active, inner, extra) {
  const mcls = "main-area content-wrapper" + (extra === "home" ? " is-home" : "");
  if (!shellReady) {
    ensureShell(active, mcls, inner);
  } else {
    updateShell(active);
    const main = $("#main-content");
    if (main) {
      main.className = mcls;
      main.innerHTML = inner;
    }
  }
  if (closeDrawerFn) closeDrawerFn();
}

function initNav() {
  const nav = $(".tn"), header = $(".hd");
  const mb = $("#menu-btn"), mw = $("#nav-drawer");
  if (nav) {
    const now = nav.querySelector(".nv.now"), hov = nav.querySelector(".nv.hov");
    const setActive = () => {
      const a = nav.querySelector('a[aria-current="page"]');
      if (!a) {
        nav.classList.remove("sl-on");
        if (now) { now.style.opacity = "0"; now.style.width = "0px"; now.style.height = "0px"; now.style.transform = "translate3d(0px, 0, 0)"; }
        return;
      }
      nav.classList.add("sl-on");
      if (now) {
        now.style.opacity = "1";
        now.style.width = a.offsetWidth + "px";
        now.style.height = a.offsetHeight + "px";
        now.style.transform = `translate3d(${a.offsetLeft}px, 0, 0)`;
      }
    };
    const setHover = (a) => {
      if (!hov) return;
      if (!a) { hov.style.opacity = "0"; return; }
      hov.style.opacity = "1";
      hov.style.width = a.offsetWidth + "px";
      hov.style.height = a.offsetHeight + "px";
      hov.style.transform = `translate3d(${a.offsetLeft}px, 0, 0)`;
    };
    navUpdateActive = () => {
      setActive();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => { if (nav.isConnected) setActive(); });
      }
    };
    navUpdateActive();
    window.addEventListener("resize", setActive);
    nav.querySelectorAll("a.mg").forEach((a) => {
      a.addEventListener("pointerenter", () => {
        if (a.getAttribute("aria-current") === "page") { if (hov) hov.style.opacity = "0"; return; }
        setHover(a);
      });
    });
    nav.addEventListener("pointerleave", () => { if (hov) hov.style.opacity = "0"; });
  }
  if (mb && mw && header) {
    const setOpen = (open) => {
      mw.classList.toggle("open", open);
      mw.setAttribute("aria-hidden", String(!open));
      mb.setAttribute("aria-expanded", String(open));
      mb.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      mb.innerHTML = open ? SVG.x : SVG.menu;
      $$(".mi", mw).forEach((a) => { a.tabIndex = open ? 0 : -1; });
    };
    closeDrawerFn = () => { if (mw.classList.contains("open")) setOpen(false); };
    mb.addEventListener("click", () => setOpen(!mw.classList.contains("open")));
    $$(".mi", mw).forEach((a) => a.addEventListener("click", () => setOpen(false)));
    const onKey = (e) => {
      if (e.key === "Escape" && mw.classList.contains("open")) { setOpen(false); mb.focus(); }
    };
    const onDown = (e) => {
      if (mw.classList.contains("open") && !header.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
  }
}

/* efek global ditangani assets/fx.js */
function pointerEffects() {}

/* ---------- preview modal ---------- */
let activePreview = null;
function openPreview(s) {
  if (!s || activePreview) return;
  const prev = document.createElement("div");
  prev.className = "preview-backdrop";
  prev.setAttribute("role", "dialog"); prev.setAttribute("aria-modal", "true"); prev.setAttribute("aria-label", "Preview " + s.title);
  const locked = !!s.locked && !s.code;
  const thumb = String(s.thumbnail || "").trim();
  const hasThumb = thumb && (thumb.startsWith("/") && !thumb.startsWith("//") || /^https?:\/\//i.test(thumb));
  prev.innerHTML = `<div class="preview-sheet">
    <div class="preview-head"><div class="preview-head-main">
      <div class="preview-badges"><span class="category-badge">${FA("folder-open")}${esc(catLabel(s.category || "general"))}</span><span class="lang-badge">${esc(s.language || "code")}</span>${s.locked ? `<span class="lang-badge" title="Dikunci pakai password">${FA("lock", "fa-solid", 'style="font-size:var(--font-size-small);margin-right:4px"')}Password</span>` : ""}</div>
      <h2 class="preview-title">${esc(s.title)}</h2></div>
      <button type="button" class="preview-close" aria-label="Tutup preview">${FA("xmark")}</button></div>
    <div class="preview-body">
      ${hasThumb ? `<div class="detail-thumb" style="margin-bottom:12px"><img src="${esc(thumb)}" alt="Thumbnail ${esc(s.title)}" loading="lazy"></div>` : ""}
      ${s.description ? `<p class="preview-desc">${esc(s.description)}</p>` : ""}
      <div class="preview-meta"><div style="display:flex;align-items:center;gap:6px;min-width:0">${avatarHtml(s.authorName, 22, s.authorAvatar)}<span class="preview-author">${esc(s.authorName || CFG.owner)}</span></div>
        <span>${FA("eye", "fa-regular", 'style="margin-right:4px"')}${fmtNum(s.views)} views</span></div>
      ${locked ? `<div style="padding:24px 16px;text-align:center;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--term-bg);color:var(--text-muted)"><i class="fa-solid fa-lock" style="font-size:var(--font-size-h2);color:var(--green);margin-bottom:8px"></i><div style="font-weight:600;color:var(--text)">Kode ini dikunci</div><div style="font-size:var(--font-size-body)">Buka halaman lengkapnya buat masukin password.</div></div>`
        : viewerHtml({ code: s.code || "", language: s.language, filename: fileOf(s), maxHeight: "min(46vh, 380px)", showTabs: true, showStatus: true, showActions: true })}
      ${(s.tags || []).length ? `<div class="tags-row" style="margin-top:12px">${s.tags.map((t) => `<span class="tag-pill">#${esc(t)}</span>`).join("")}</div>` : ""}
    </div>
    <div class="preview-actions">
      <button type="button" class="btn btn-secondary btn-sm" data-pc><span class="ic-swap" data-on="false">${FA("copy")}${FA("check")}</span><span data-pc-label>Salin Kode</span></button>
      <a class="btn btn-primary btn-sm" href="/code/${encodeURIComponent(s.slug)}" data-open>${FA("arrow-up-right-from-square")}<span>Buka lengkap</span></a>
      <button type="button" class="btn btn-sm btn-cancel" data-px>Tutup</button>
    </div></div>`;
  const previousFocus = document.activeElement;
  const prevOverflow = document.body.style.overflow;
  document.body.appendChild(prev);
  document.body.style.overflow = "hidden";

  let closing = false, timer = null, copyTimer = null;
  const sw = prev.querySelector("[data-pc] .ic-swap");
  const pcLabel = prev.querySelector("[data-pc-label]");
  const setCopied = (v) => {
    if (sw) sw.dataset.on = String(v);
    if (pcLabel) pcLabel.textContent = v ? "Tersalin!" : "Salin Kode";
  };
  const teardown = (restoreFocus) => {
    if (timer) clearTimeout(timer);
    if (copyTimer) clearTimeout(copyTimer);
    window.removeEventListener("keydown", onKey);
    prev.remove();
    document.body.style.overflow = prevOverflow;
    if (activePreview && activePreview.root === prev) activePreview = null;
    if (restoreFocus && previousFocus && previousFocus.focus && document.contains(previousFocus)) {
      try { previousFocus.focus(); } catch (e) {}
    }
  };
  const close = (immediate) => {
    if (closing) return;
    closing = true;
    if (immediate) { teardown(false); return; }
    prev.classList.add("is-closing");
    timer = setTimeout(() => teardown(true), 260);
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  window.addEventListener("keydown", onKey);
  activePreview = { root: prev, close, removeNow: () => { if (closing && !prev.isConnected) return; closing = true; teardown(false); } };

  prev.addEventListener("click", (e) => { if (e.target === prev) close(); });
  const closeBtn = prev.querySelector(".preview-close");
  closeBtn.addEventListener("click", () => close());
  prev.querySelector("[data-px]").addEventListener("click", () => close());
  if (hasThumb) {
    const img = prev.querySelector(".detail-thumb img");
    if (img) img.addEventListener("error", () => { const p = img.parentElement; if (p) p.style.display = "none"; });
  }
  const vs = prev.querySelector("[data-vs-root]");
  if (vs) bindViewer(vs, locked ? "" : (s.code || ""), fileOf(s));
  prev.querySelector("[data-pc]").addEventListener("click", () => {
    if (locked) { toast("Kode ini dikunci, buka halamannya dulu", "info"); return; }
    copyText(s.code || "", "Kode udah disalin!");
    setCopied(true);
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => setCopied(false), 2000);
  });
  try { closeBtn.focus(); } catch (e) {}
}

/* ---------- card ---------- */
function flashCopy(btn, ms) {
  if (!btn) return;
  btn.dataset.on = "true";
  const sw = btn.querySelector(".ic-swap"); if (sw) sw.dataset.on = "true";
  btn.setAttribute("aria-label", "Kode tersalin");
  clearTimeout(btn._copyT);
  btn._copyT = setTimeout(() => {
    btn.dataset.on = "false";
    if (sw) sw.dataset.on = "false";
    btn.setAttribute("aria-label", "Salin kode");
  }, ms || 1800);
}
function bindPreviewCopy(scope, all) {
  $$("[data-preview]", scope).forEach((b) => b.onclick = () => {
    if (activePreview) return;
    const s = all.find((x) => x.slug === b.dataset.preview);
    if (s) openPreview(s);
  });
  $$("[data-copy]", scope).forEach((b) => b.onclick = (e) => {
    e.preventDefault(); e.stopPropagation();
    const s = all.find((x) => x.slug === b.dataset.copy);
    if (!s) return;
    if (s.locked && !s.code) { toast("Kode ini dikunci, buka halamannya dulu", "info"); return; }
    copyText(s.code || "", "Kode udah disalin!");
    flashCopy(b, 1800);
  });
}
function cardHtml(s, onTag) {
  const lines = s.lineCount || (s.code || "").replace(/\r\n?/g, "\n").split("\n").length;
  return `<article class="snippet-card tl">
    <a class="snippet-thumb" aria-label="Buka detail ${esc(s.title)}" href="/code/${encodeURIComponent(s.slug)}">${flatThumb(s)}</a>
    <div class="sc-body">
      <div class="badges-row"><span class="st">${esc(catLabel(s.category || "general"))}</span><span class="st out">${esc(s.language || "javascript")}</span>${s.locked ? `<span class="st pro" title="Dikunci pakai password">Kunci</span>` : ""}</div>
      <h3><a href="/code/${encodeURIComponent(s.slug)}">${esc(s.title)}</a></h3>
      ${s.description ? `<p class="snippet-desc">${esc(s.description)}</p>` : ""}
      ${(s.tags || []).length ? `<div class="tags-row">${s.tags.slice(0, 3).map((t) => `<button type="button" class="tag-pill tag-btn" data-tag="${esc(t)}">#${esc(t)}</button>`).join("")}</div>` : ""}
      <div class="snippet-meta">
        <div class="author">${avatarHtml(s.authorName, 24, s.authorAvatar)}<span>${esc(s.authorName || CFG.owner)}</span><span class="meta-time">· ${relTime(s.createdAt)}</span></div>
        <div class="stat-icons"><span title="${s.views || 0} views">${FA("eye", "fa-regular")} ${fmtNum(s.views)}</span></div>
      </div>
      <div class="snippet-actions">
        <button type="button" class="btn btn-outline btn-sm" data-preview="${esc(s.slug)}" title="Intip cepat tanpa pindah halaman">Preview</button>
        <a href="/code/${encodeURIComponent(s.slug)}/raw" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm raw-btn" title="Buka versi teks mentah (raw)">Raw</a>
        <a class="btn btn-primary btn-sm" title="Buka halaman lengkapnya" href="/code/${encodeURIComponent(s.slug)}">Buka</a>
        <button type="button" class="btn btn-outline btn-sm morph copy-ib" data-copy="${esc(s.slug)}" data-on="false" title="${s.locked && !s.code ? "Terkunci" : "Salin kode"}" aria-label="Salin kode"><span class="ic-swap" data-on="false" aria-hidden="true">${FA("copy")}${FA("check")}</span></button>
      </div>
    </div></article>`;
}
function listRowHtml(s) {
  const lines = s.lineCount || (s.code || "").replace(/\r\n?/g, "\n").split("\n").length;
  return `<article class="snippet-row tl">
    <div class="sr-main">
      <div class="badges-row"><span class="st">${esc(catLabel(s.category || "general"))}</span><span class="st out">${esc(s.language || "javascript")}</span>${s.locked ? `<span class="st pro">Kunci</span>` : ""}<span class="sr-lines">${lines} baris</span></div>
      <h3><a href="/code/${encodeURIComponent(s.slug)}">${esc(s.title)}</a></h3>
      <div class="sr-meta"><span class="sr-file">${esc(fileOf(s))}</span><span>·</span><span>${FA("eye", "fa-regular")} ${fmtNum(s.views)}</span><span>·</span><span>${relTime(s.createdAt)}</span></div>
    </div>
    <div class="sr-acts">
      <button type="button" class="btn btn-outline btn-sm" data-preview="${esc(s.slug)}">Preview</button>
      <a href="/code/${encodeURIComponent(s.slug)}/raw" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Raw</a>
      <a href="/code/${encodeURIComponent(s.slug)}" class="btn btn-primary btn-sm">Buka</a>
      <button type="button" class="btn btn-outline btn-sm morph copy-ib" data-copy="${esc(s.slug)}" data-on="false" title="${s.locked && !s.code ? "Terkunci" : "Salin kode"}" aria-label="Salin kode"><span class="ic-swap" data-on="false" aria-hidden="true">${FA("copy")}${FA("check")}</span></button>
    </div></article>`;
}

/* ---------- data ---------- */
let CODES = null;
async function loadCodes() {
  if (CODES) return CODES;
  const r = await fetch("/data/codes.json", { cache: "no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  CODES = await r.json();
  for (const c of CODES) {
    if (!c.slug) c.slug = c.id || String(Math.random()).slice(2, 8);
    c.language = TK.detectLang(c.language, c.code);
  }
  return CODES;
}

/* ---------- home effects ---------- */
function runCountUp(el, target) {
  const value = Number(target) || 0;
  if (reduceMotion()) { el.textContent = fmtNum(value); return; }
  let raf = 0;
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - start) / 820);
    el.textContent = fmtNum(Math.round(value * (1 - Math.pow(1 - p, 4))));
    if (p < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  addCleanup(() => cancelAnimationFrame(raf));
}
function initHeroFx() {
  if (reduceMotion()) return;
  const hero = $(".code-hero"), fx = hero && $(".fx", hero);
  if (!hero || !fx) return;
  const els = $$("i", fx); if (!els.length) return;
  let tx = 0, ty = 0, sx = 0, sy = 0, raf = 0;
  const onMove = (e) => {
    const r = hero.getBoundingClientRect();
    tx = Math.max(-1, Math.min(1, (e.clientX - r.left) / (r.width || 1) * 2 - 1));
    ty = Math.max(-1, Math.min(1, (e.clientY - r.top) / (r.height || 1) * 2 - 1));
  };
  window.addEventListener("mousemove", onMove, { passive: true });
  const loop = () => {
    sx += (tx - sx) * .08; sy += (ty - sy) * .08;
    const scroll = Math.min(window.scrollY, 900);
    for (const el of els) {
      const d = parseFloat(el.dataset.d || "0.05");
      el.style.transform = `translate3d(${(sx * d * 520).toFixed(1)}px,${(sy * d * 520 - scroll * d * 2.4).toFixed(1)}px,0)`;
    }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  addCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMove); });
}
function initMarquee() {
  const wrap = $(".mq"), mqt = $(".mqt"), btn = $(".mq-toggle");
  if (!wrap || !mqt || !btn) return;
  let paused = false, offset = 0, lastScroll = window.scrollY, vel = 0, raf = 0;
  const renderBtn = () => {
    wrap.classList.toggle("is-paused", paused);
    btn.setAttribute("aria-pressed", String(paused));
    btn.setAttribute("aria-label", paused ? "Putar ticker kategori" : "Jeda ticker kategori");
    btn.title = paused ? "Putar" : "Jeda";
    btn.innerHTML = paused ? MQ_PLAY : MQ_PAUSE;
  };
  renderBtn();
  btn.addEventListener("click", () => { paused = !paused; renderBtn(); });
  if (reduceMotion()) return;
  const loop = () => {
    const half = mqt.scrollWidth / 2;
    const sy = window.scrollY;
    const dv = sy - lastScroll; lastScroll = sy;
    vel += (dv - vel) * .1;
    if (!paused && half > 0) {
      offset -= .55 + .32 * vel;
      offset = ((offset % half) + half) % half - half;
      mqt.style.transform = `translate3d(${offset.toFixed(1)}px,0,0)`;
    }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  addCleanup(() => cancelAnimationFrame(raf));
}

/* ---------- page: home ---------- */
async function pageHome(token) {
  document.title = CFG.brand + " — Arsip Kode";
  const qp = new URLSearchParams(location.search);
  const qRaw = String(qp.get("q") || qp.get("tag") || "").trim();
  const state = { cat: "Semua", lang: "all", access: "all", sort: "new", view: "grid", q: qRaw.toLowerCase(), shown: 12 };
  const catOn = (c) => state.cat !== "Semua" && String(state.cat).toLowerCase() === String(c).toLowerCase();
  const isFiltered = () => !!(state.q.trim() || state.cat !== "Semua" || state.lang !== "all" || state.access !== "all");

  const defaultCats = ["Tools", "Bot", "Web", "Script", "Anime", "Scraper", "Downloader", "Other"].map((raw) => ({ key: raw.toLowerCase(), label: catLabel(raw), count: 0 }));
  const fallbackTicker = ["SCRAPER", "BOT", "TOOLS", "JAVASCRIPT", "PYTHON", "#SCRIPT"];
  const tickerHtml = (list) => [0, 1].map(() => `<div class="mqt-group">${list.map((t) => `<span>${esc(t)}<i></i></span>`).join("")}</div>`).join("");
  const catsButtons = (stats, total) => `<button type="button" class="${state.cat === "Semua" ? "on" : ""}" data-cat="Semua">Semua (${total})</button>` + stats.map((c) => `<button type="button" class="${catOn(c.label) ? "on" : ""}" data-cat="${esc(c.label)}">${esc(c.label)}${c.count > 0 ? ` (${c.count})` : ""}</button>`).join("");

  const inner = `<div class="page-enter"><div class="home-izz">
    <div class="wrap">
      <section class="code-hero" id="top">
        <div class="fx" aria-hidden="true"><i data-d=".04" class="fx-a"><b></b></i><i data-d=".07" class="fx-b"><b></b></i><i data-d=".05" class="fx-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"></path></svg></i><i data-d=".03" class="fx-d"><b></b></i></div>
        <div class="code-hero-grid">
          <div class="code-hero-l">
            <span class="pill-izz"><span class="dot-izz" aria-hidden="true"></span><span id="hero-pill-text">kumpulan kode · siap copas</span></span>
            <h1 class="d" aria-label="Arsip kode. Baca, salin, langsung jalan.">
              <span class="ch" aria-hidden="true"><b style="--i:0">A</b><b style="--i:1">R</b><b style="--i:2">S</b><b style="--i:3">I</b><b style="--i:4">P</b></span><span> </span><span class="ch" aria-hidden="true"><b style="--i:5">K</b><b style="--i:6">O</b><b style="--i:7">D</b><b style="--i:8">E</b><b style="--i:9">.</b></span><br>
              <span class="hl hl-reveal"><span class="ch" aria-hidden="true"><b style="--i:11">B</b><b style="--i:12">A</b><b style="--i:13">C</b><b style="--i:14">A</b><b style="--i:15">,</b></span><span> </span><span class="ch" aria-hidden="true"><b style="--i:16">S</b><b style="--i:17">A</b><b style="--i:18">L</b><b style="--i:19">I</b><b style="--i:20">N</b><b style="--i:21">,</b></span></span><br>
              <span class="hl hl-reveal hl-delay"><span class="ch" aria-hidden="true"><b style="--i:23">L</b><b style="--i:24">A</b><b style="--i:25">N</b><b style="--i:26">G</b><b style="--i:27">S</b><b style="--i:28">U</b><b style="--i:29">N</b><b style="--i:30">G</b></span><span> </span><span class="ch" aria-hidden="true"><b style="--i:31">J</b><b style="--i:32">A</b><b style="--i:33">L</b><b style="--i:34">A</b><b style="--i:35">N</b><b style="--i:36">.</b></span></span>
            </h1>
            <p class="hero-lead">kumpulan scraper, plugin bot, helper, sampe modul siap pakai. cari langsung di sini, intip isi lengkap atau versi raw-nya, lalu salin ke project kamu</p>
            <form class="hero-search-form" role="search">
              <label class="fbox hero-fbox">${SVG.search}<input type="search" id="q" value="${esc(qRaw)}" placeholder="cari script, bahasa, atau tag di sini..." aria-label="Cari snippet kode"><button type="button" class="ib" id="q-clear" aria-label="Hapus pencarian" style="display:${state.q ? "" : "none"}">${CLEAR_ICON}</button><kbd class="kbd-hint" aria-hidden="true" style="display:${state.q ? "none" : ""}">/</kbd></label>
            </form>
            <div class="iga" style="max-width:420px;margin-top:14px"><button type="button" class="go mg" id="go-all">liat semua kode</button><a class="btn hero-sec mg" href="/request">Request Script</a></div>
          </div>
          <aside class="repo-pulse card tl" aria-label="Ringkasan arsip kode">
            <div class="rp-top"><div><span class="small">Ringkasan Arsip</span><h2>yang lagi rame</h2></div><span class="st free">Live</span></div>
            <div class="rp-stats" id="rp-stats"><div class="rp-stat"><small>Script</small><b class="tabular">...</b></div><div class="rp-stat"><small>Total Views</small><b class="tabular">...</b></div></div>
            <div class="rp-langs" id="rp-langs" style="display:none"></div>
            <div id="rp-latest-slot"></div>
          </aside>
        </div>
      </section>
    </div>
    <div class="mq-wrap"><div class="mq-row"><div class="mq" id="mq"><div class="mqt mqt-js" id="mqt" aria-hidden="true">${tickerHtml(fallbackTicker)}</div></div><button type="button" class="mq-toggle" id="mq-toggle" aria-pressed="false" aria-label="Jeda ticker kategori" title="Jeda">${MQ_PAUSE}</button></div></div>
    <div class="wrap">
      <section id="katalog" class="catalog-sec" aria-label="Katalog snippet kode">
        <div class="workbench card">
          <div class="wb-top"><div><span class="small">Katalog</span><h2 class="catalog-title" id="cat-title">0 Snippet Siap Pakai</h2></div>
            <div class="wb-controls">
              <div class="sort-pills" role="group" aria-label="Urutkan snippet"><button type="button" class="${state.sort === "new" ? "on" : ""}" data-sort="new">Terbaru</button><button type="button" class="${state.sort === "pop" ? "on" : ""}" data-sort="pop">Populer</button><button type="button" class="${state.sort === "long" ? "on" : ""}" data-sort="long">Terpanjang</button></div>
              <div class="sort-pills" role="group" aria-label="Mode tampilan"><button type="button" class="${state.view === "grid" ? "on" : ""}" data-view="grid" aria-label="Tampilan kartu" title="Tampilan kartu"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg></button><button type="button" class="${state.view === "list" ? "on" : ""}" data-view="list" aria-label="Tampilan daftar" title="Tampilan daftar"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"></path></svg></button></div>
            </div>
          </div>
          <div class="cats" id="cats" role="group" aria-label="Filter kategori">${catsButtons(defaultCats, 0)}</div>
          <div class="wb-subrow">
            <div class="lgs" id="lgs" role="group" aria-label="Filter bahasa dan akses"><button type="button" class="${state.lang === "all" ? "on" : ""}" data-lang="all">Semua bahasa</button><button type="button" class="${state.access === "open" ? "on" : ""}" data-access="open">Terbuka</button><button type="button" class="${state.access === "locked" ? "on" : ""}" data-access="locked">Terkunci</button></div>
            <button type="button" class="btn btn-sm btn-outline wb-reset" id="wb-reset" style="display:${isFiltered() ? "" : "none"}">Reset filter</button>
          </div>
        </div>
        <div class="${state.view === "list" ? "snippets-list" : "snippets-grid"}" id="grid">${Array.from({ length: 6 }).map(() => `<div class="skeleton skeleton-card" style="height:340px"></div>`).join("")}</div>
        <div class="catalog-more" id="more"></div>
      </section>
      <p class="foot">Creator ${esc(CFG.owner)}</p>
    </div>
  </div></div>`;
  mount("home", inner, "home");

  const grid = $("#grid"), more = $("#more"), catTitle = $("#cat-title");
  const qInput = $("#q"), qClear = $("#q-clear"), qKbd = $(".hero-fbox .kbd-hint");
  const resetBtn = $("#wb-reset"), form = $(".hero-search-form");
  const scrollKatalog = () => { const k = $("#katalog"); if (k) k.scrollIntoView({ behavior: "smooth", block: "start" }); };

  initHeroFx();
  initMarquee();

  let all;
  try { all = await loadCodes(); } catch (e) {
    if (token !== routeToken) return;
    cleanupPage();
    mount("home", `<div class="wrap"><div class="empty-state"><h3>Gagal memuat arsip</h3><p>${esc(e.message)}</p></div></div>`, "home");
    return;
  }
  if (token !== routeToken) return;

  const catMap = new Map();
  for (const c of defaultCats) catMap.set(c.key, { ...c });
  for (const s of all) {
    const raw = String(s.category || "General").trim();
    const key = raw.toLowerCase();
    if (!catMap.has(key)) catMap.set(key, { key, label: catLabel(raw), count: 0 });
    catMap.get(key).count++;
  }
  const catStats = [...catMap.values()].sort((a, b) => b.count - a.count);
  const cats = catStats.map((c) => c.label);
  const langsAll = [...new Set(all.map((s) => s.language))];
  const totalViews = all.reduce((a, s) => a + Number(s.views || 0), 0);
  const latest = all.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
  const totalCount = all.length || 1;
  const langStats = langsAll.map((l) => ({ lang: l, count: all.filter((s) => s.language === l).length }))
    .sort((a, b) => b.count - a.count).slice(0, 6)
    .map((x) => ({ ...x, pct: Math.max(2, Math.round(100 * x.count / totalCount)) }));
  const langs = langStats.map((x) => x.lang);
  const tagCount = new Map();
  for (const s of all) for (const t of (s.tags || [])) {
    const k = String(t).trim().toLowerCase();
    if (k) tagCount.set(k, (tagCount.get(k) || 0) + 1);
  }
  const topTags = [...tagCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t]) => "#" + t);
  const ticker = []; const seenTicker = new Set();
  for (const x of [...catStats.slice(0, 6).map((c) => c.label), ...topTags]) {
    const raw = String(x).trim(), u = raw.toUpperCase();
    if (raw && !seenTicker.has(u)) { seenTicker.add(u); ticker.push(raw); }
  }
  if (!ticker.length) ticker.push(...fallbackTicker);
  const tickerGroups = tickerHtml(ticker);

  const catParam = qp.get("cat");
  if (catParam) { const f = catStats.find((c) => c.key === String(catParam).toLowerCase()); if (f) state.cat = f.label; }
  const langParam = (qp.get("lang") || "").toLowerCase();
  if (langParam === "all" || langs.includes(langParam)) state.lang = langParam;

  const pill = $("#hero-pill-text");
  if (pill) pill.textContent = `kumpulan kode · ${fmtNum(all.length)} script`;
  const statsEl = $("#rp-stats");
  if (statsEl) statsEl.innerHTML = `<div class="rp-stat"><small>Script</small><b class="tabular" data-count="${all.length}">0</b></div><div class="rp-stat"><small>Total Views</small><b class="tabular" data-count="${totalViews}">0</b></div>`;
  const rpLangs = $("#rp-langs");
  if (rpLangs && langStats.length) {
    rpLangs.style.display = "";
    rpLangs.innerHTML = `<div class="rp-langs-head"><span class="small">Komposisi Bahasa</span><span class="rp-cat-cnt">${catStats.length} kategori</span></div>
      <div class="lang-bar" aria-hidden="true">${langStats.map((x) => `<span style="width:${x.pct}%;background:${langColor({ language: x.lang })}"></span>`).join("")}</div>
      <div class="lang-legend">${langStats.map((x) => `<button type="button" class="lang-leg-btn${state.lang === x.lang ? " on" : ""}" data-lang="${esc(x.lang)}"><i aria-hidden="true" style="background:${langColor({ language: x.lang })}"></i><span>${esc(langLabel({ language: x.lang }))}</span><em>${x.pct}%</em></button>`).join("")}</div>`;
  }
  const latestSlot = $("#rp-latest-slot");
  if (latestSlot) latestSlot.innerHTML = latest ? `<a class="rp-latest" href="/code/${encodeURIComponent(latest.slug)}"><span class="st out">baru masuk</span><b>${esc(latest.title)}</b><span class="rp-time">${relTime(latest.createdAt)}</span></a>` : "";
  const mqt = $("#mqt");
  if (mqt) mqt.innerHTML = tickerGroups;
  const catsEl = $("#cats");
  if (catsEl) catsEl.innerHTML = catsButtons(catStats, all.length);
  const lgsEl = $("#lgs");
  if (lgsEl) lgsEl.innerHTML = `<button type="button" class="${state.lang === "all" ? "on" : ""}" data-lang="all">Semua bahasa</button>${langStats.map((x) => `<button type="button" class="${state.lang === x.lang ? "on" : ""}" data-lang="${esc(x.lang)}">${esc(langLabel({ language: x.lang }))} (${x.count})</button>`).join("")}<button type="button" class="${state.access === "open" ? "on" : ""}" data-access="open">Terbuka</button><button type="button" class="${state.access === "locked" ? "on" : ""}" data-access="locked">Terkunci</button>`;

  function filtered() {
    let list = all.filter((s) => {
      if (state.cat !== "Semua" && String(s.category || "").toLowerCase() !== String(state.cat).toLowerCase()) return false;
      if (state.lang !== "all" && s.language !== state.lang) return false;
      if (state.access === "open" && s.locked) return false;
      if (state.access === "locked" && !s.locked) return false;
      if (state.q) {
        const hay = [s.title, s.description, s.language, s.category, s.authorName, (s.tags || []).join(" ")].join(" ").toLowerCase();
        if (!hay.includes(state.q)) return false;
      }
      return true;
    });
    if (state.sort === "new") list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (state.sort === "pop") list.sort((a, b) => (b.views || 0) - (a.views || 0));
    if (state.sort === "long") list.sort((a, b) => (b.lineCount || 0) - (a.lineCount || 0));
    return list;
  }
  function updateControls() {
    $$("[data-cat]").forEach((x) => x.classList.toggle("on", state.cat === "Semua" ? x.dataset.cat === "Semua" : catOn(x.dataset.cat)));
    $$(".lgs [data-lang], .lang-leg-btn").forEach((x) => x.classList.toggle("on", String(x.dataset.lang) === state.lang));
    $$("[data-access]").forEach((x) => x.classList.toggle("on", state.access === x.dataset.access));
    $$("[data-sort]").forEach((x) => x.classList.toggle("on", state.sort === x.dataset.sort));
    $$("[data-view]").forEach((x) => x.classList.toggle("on", state.view === x.dataset.view));
    if (qClear) qClear.style.display = state.q.trim() ? "" : "none";
    if (qKbd) qKbd.style.display = state.q.trim() ? "none" : "";
    if (resetBtn) resetBtn.style.display = isFiltered() ? "" : "none";
  }
  function render() {
    const list = filtered();
    catTitle.textContent = isFiltered() ? `${list.length} Hasil Ditemukan` : `${all.length.toLocaleString("id-ID")} Snippet Siap Pakai`;
    grid.className = state.view === "list" ? "snippets-list" : "snippets-grid";
    grid.innerHTML = list.length
      ? list.slice(0, state.shown).map((s) => state.view === "list" ? listRowHtml(s) : cardHtml(s)).join("")
      : `<div class="empty-state"><i>${FA("magnifying-glass")}</i><h3>Nggak ada kode yang cocok</h3><p style="max-width:460px;margin:6px auto 16px">coba kata kunci lain atau bersihin filter yang lagi aktif</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button type="button" class="btn btn-primary btn-sm" id="empty-reset">Reset filter</button><a href="/request" class="btn btn-sm">Request script</a></div></div>`;
    const remaining = list.length - state.shown;
    more.innerHTML = remaining > 0
      ? `<button type="button" class="btn mg" id="more-btn">Muat lebih banyak (${remaining} tersisa)</button>` + (remaining > 12 ? `<button type="button" class="btn btn-outline" id="all-btn">Tampilkan semua</button>` : "")
      : "";
    if ($("#more-btn")) $("#more-btn").onclick = () => { state.shown += 12; render(); };
    if ($("#all-btn")) $("#all-btn").onclick = () => { state.shown = list.length; render(); };
    const er = $("#empty-reset");
    if (er) er.onclick = () => {
      state.q = ""; state.cat = "Semua"; state.lang = "all"; state.access = "all"; state.shown = 12;
      if (qInput) qInput.value = "";
      render(); updateControls();
    };
    bindPreviewCopy(grid, all);
    $$("[data-tag]", grid).forEach((b) => b.onclick = () => {
      state.q = String(b.dataset.tag || "").toLowerCase(); state.shown = 12;
      if (qInput) qInput.value = b.dataset.tag || "";
      render(); updateControls(); scrollKatalog();
    });
    updateControls();
  }

  $$("[data-cat]").forEach((b) => b.onclick = () => { state.cat = b.dataset.cat; state.shown = 12; render(); });
  $$(".lgs [data-lang]").forEach((b) => b.onclick = () => { state.lang = b.dataset.lang; state.shown = 12; render(); });
  $$(".lang-leg-btn").forEach((b) => b.onclick = () => {
    state.lang = state.lang === b.dataset.lang ? "all" : b.dataset.lang; state.shown = 12; render(); scrollKatalog();
  });
  $$("[data-access]").forEach((b) => b.onclick = () => {
    state.access = state.access === b.dataset.access ? "all" : b.dataset.access; state.shown = 12; render();
  });
  $$("[data-sort]").forEach((b) => b.onclick = () => { state.sort = b.dataset.sort; render(); });
  $$("[data-view]").forEach((b) => b.onclick = () => { state.view = b.dataset.view; render(); });
  if (resetBtn) resetBtn.onclick = () => {
    state.q = ""; state.cat = "Semua"; state.lang = "all"; state.access = "all"; state.sort = "new"; state.shown = 12;
    if (qInput) qInput.value = "";
    render(); updateControls();
  };
  if (qInput) qInput.addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); state.shown = 12; render(); });
  if (qClear) qClear.onclick = () => { state.q = ""; if (qInput) { qInput.value = ""; qInput.focus(); } state.shown = 12; render(); };
  if (form) form.addEventListener("submit", (e) => { e.preventDefault(); scrollKatalog(); });
  const onKey = (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    e.preventDefault(); if (qInput) qInput.focus();
  };
  window.addEventListener("keydown", onKey);
  addCleanup(() => window.removeEventListener("keydown", onKey));
  $("#go-all").onclick = scrollKatalog;

  $$(".rp-stat b[data-count]").forEach((el) => runCountUp(el, Number(el.dataset.count)));
  render();
}

/* ---------- page: detail ---------- */
async function pageDetail(slug, token) {
  mount("home", `<div class="container"><div class="page-enter"><div style="max-width:1000px;margin:0 auto;padding-top:8px"><div style="display:flex;flex-direction:column;gap:16px"><div class="skeleton" style="height:160px"></div><div class="skeleton" style="height:420px"></div></div></div></div></div>`);
  let all;
  try { all = await loadCodes(); } catch (e) {
    if (token !== routeToken) return;
    mount("home", `<div class="container"><div class="empty-state"><h3>Gagal memuat</h3><p>${esc(e.message)}</p></div></div>`); return;
  }
  if (token !== routeToken) return;
  const s = all.find((x) => x.slug === slug || x.id === slug);
  if (!s) {
    mount("home", `<div class="container"><div class="empty-state" style="margin-top:40px"><h3>Script-nya tidak ada</h3><p>Tautannya mungkin keliru, atau script-nya sudah ditarik dari arsip.</p><p style="margin-top:14px"><a class="btn btn-sm" href="/">${FA("arrow-left")} Kembali ke Daftar</a></p></div></div>`);
    return;
  }
  document.title = s.title + " — " + CFG.brand;
  const fileName = fileOf(s);
  const linesCount = s.lineCount || (s.code || "").replace(/\r\n?/g, "\n").split("\n").length;
  const isLocked = !!s.locked && !s.code;
  s.views = Number(s.views || 0) + 1;

  const inner = `<div class="container"><div class="page-enter"><div style="max-width:1000px;margin:0 auto;padding-top:8px">
    <div style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <a class="btn btn-sm" href="/#katalog">${FA("arrow-left")} Kembali ke Daftar</a>
      <div style="display:flex;gap:8px;align-items:center"><a class="category-badge" href="/?cat=${encodeURIComponent(catLabel(s.category))}#katalog">${FA("folder-open", "fa-solid", 'style="font-size:var(--font-size-small)"')}${esc(catLabel(s.category))}</a><span class="lang-badge">${esc(s.language || "")}</span>${s.locked ? `<span class="lang-badge" title="Dikunci pakai password">${FA("lock", "fa-solid", 'style="font-size:var(--font-size-small);margin-right:4px"')}Password</span>` : ""}</div>
    </div>
    <div class="detail-head" style="margin-bottom:20px">
      <div class="detail-head-top"><div class="detail-title"><h1 style="font-size:var(--font-size-h2);font-weight:600;line-height:1.3;margin-bottom:8px">${esc(s.title)}</h1></div></div>
      <div class="detail-meta">
        <span>${avatarHtml(s.authorName, 24, s.authorAvatar)}<a class="author-link" href="/owner" style="margin-left:4px">${esc(s.authorName || CFG.owner)}</a></span><span>•</span>
        <span>${FA("clock", "fa-regular")} ${relTime(s.createdAt)}</span><span>•</span>
        <span>${FA("eye", "fa-regular")} ${fmtNum(s.views)} views</span>
      </div>
      ${isLocked ? "" : `<div class="detail-actions" style="margin-top:12px">
        <button type="button" class="action-btn action-primary" id="d-copy"><span class="ic-swap" data-on="false">${FA("copy")}${FA("check")}</span><span id="d-copy-label">Salin Kode</span></button>
        <button type="button" class="action-btn" id="d-dl">${FA("download")}<span>Unduh file</span></button>
        <a href="/code/${encodeURIComponent(s.slug)}/raw" target="_blank" rel="noopener noreferrer" class="action-btn">${FA("file-code")}<span>View Raw</span></a>
        <button type="button" class="action-btn" id="d-embed" title="Salin kode iframe buat website">${FA("code")}<span>Embed</span></button>
        <button type="button" class="action-btn" id="d-share" title="Salin link halaman kode ini">${FA("share-nodes")}<span>Share</span></button>
      </div>`}
    </div>
    ${s.description ? `<div class="detail-desc" style="margin-bottom:16px"><i class="fa-solid fa-circle-info"></i><span>${esc(s.description)}</span></div>` : ""}
    ${(s.tags || []).length ? `<div class="detail-tags" style="margin-bottom:16px"><div class="tags-row">${s.tags.map((t) => `<span class="tag-pill">#${esc(t)}</span>`).join("")}</div></div>` : ""}
    ${isLocked ? `<form class="card-form" id="lock-form" style="max-width:460px;margin:8px auto 32px;padding:24px;text-align:center">
      <i class="fa-solid fa-lock" style="font-size:var(--font-size-h2);color:var(--green);margin-bottom:8px"></i>
      <h3 style="margin-bottom:4px">Kode ini dikunci</h3>
      <p style="color:var(--text-muted);font-size:var(--font-size-body);margin-bottom:12px">Masukin password buat ngeliat isi kodenya.</p>
      <div class="form-group" style="margin-bottom:12px"><input type="password" id="lock-pass" placeholder="Password" autocomplete="off" maxlength="64"></div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button type="submit" class="btn btn-primary" id="lock-submit">${FA("lock-open")} Buka kode</button>
        <button type="button" class="btn btn-secondary" id="lock-share">${FA("share-nodes")} Salin link</button>
      </div>
    </form>` : `<div style="margin-bottom:32px">
      ${viewerHtml({ code: s.code || "", language: s.language, filename: fileName, maxHeight: "680px", showTabs: true, showStatus: true, showActions: true })}
    </div>`}
  </div></div></div>`;
  mount("home", inner);

  const root = $("[data-vs-root]");
  if (root) bindViewer(root, s.code || "", fileName, () => window.open("/code/" + encodeURIComponent(s.slug) + "/raw", "_blank"));
  if (isLocked) {
    const lockForm = $("#lock-form"), lockShare = $("#lock-share");
    if (lockForm) lockForm.onsubmit = (e) => {
      e.preventDefault();
      const pass = ($("#lock-pass") && $("#lock-pass").value || "").trim();
      if (!pass) { toast("Isi passwordnya dulu ya", "error"); return; }
      toast("Kode terkunci ini nggak bisa dibuka di arsip statis", "error");
    };
    if (lockShare) lockShare.onclick = () => copyText(location.origin + "/code/" + encodeURIComponent(s.slug), "Link kodenya udah disalin!");
  }
  if (!isLocked) {
    const copyBtn = $("#d-copy"), copyLabel = $("#d-copy-label"), copySw = $("#d-copy .ic-swap");
    let copyTimer = null;
    if (copyBtn) copyBtn.onclick = () => {
      copyText(s.code || "", "Kode udah disalin!");
      copyBtn.classList.add("is-copied");
      if (copySw) copySw.dataset.on = "true";
      if (copyLabel) copyLabel.textContent = "Udah Disalin!";
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        if (copySw) copySw.dataset.on = "false";
        if (copyLabel) copyLabel.textContent = "Salin Kode";
      }, 2000);
    };
    addCleanup(() => clearTimeout(copyTimer));
    const dlBtn = $("#d-dl");
    if (dlBtn) dlBtn.onclick = () => {
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([s.code || ""], { type: "text/plain" })); a.download = fileName; a.click(); URL.revokeObjectURL(a.href);
      toast("Mengunduh " + fileName, "info");
    };
    const embedBtn = $("#d-embed");
    if (embedBtn) embedBtn.onclick = () => copyText(`<iframe src="${location.origin}/code/${encodeURIComponent(s.slug)}?embed=1" width="100%" height="420" style="border:0;border-radius:12px"></iframe>`, "Kode embed disalin!");
    const shareBtn = $("#d-share");
    if (shareBtn) shareBtn.onclick = async () => {
      const url = location.origin + "/code/" + encodeURIComponent(s.slug);
      if (navigator.share) { try { await navigator.share({ title: s.title, url }); return; } catch (e) {} }
      copyText(url, "Link kodenya udah disalin!");
    };
  }
}

/* ---------- page: request ---------- */
function pageRequest() {
  document.title = "Request — " + CFG.brand;
  const inner = `<div class="container"><div class="page-enter"><div style="max-width:840px;margin:0 auto;padding-top:8px">
    <div class="section-head" style="margin-bottom:20px"><div><h2>${FA("clipboard-question")} Request kode &amp; fitur</h2><p>Kalau mau request scrape, join channel aja dulu ya!</p></div></div>
    <div class="card-form" style="max-width:100%;padding:24px;margin-bottom:32px;text-align:center">
      <h2 style="font-size:var(--font-size-h1)">${FA("whatsapp", "fa-brands", 'style="color:var(--green)"')} Mau request script?</h2>
      <p class="sub">Kalau mau request script join channel aja. Request lewat halaman ini ditutup, biar nggak spam. Join channel WhatsApp-nya, terus request di sana ya!</p>
      <a href="${CFG.channel}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:auto;display:inline-flex">${FA("whatsapp", "fa-brands")} Join Channel WhatsApp</a>
    </div>
    <div class="section-head" style="margin-bottom:16px"><div><h3>${FA("list-check", "fa-solid", 'style="color:var(--blue);margin-right:8px"')}Request yang bisa kamu minta</h3></div></div>
    <div class="snippets-grid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">
      ${[["Scraper", "Ambil data dari situs, API, atau aplikasi.", "spider"], ["Downloader", "Unduh video, foto, audio, atau dokumen.", "cloud-arrow-down"], ["Bot", "Plugin bot WhatsApp, Telegram, atau Discord.", "robot"], ["Tools", "Helper, converter, dan utilitas harian.", "screwdriver-wrench"]].map(([t, d, ic]) => `<div class="card tl"><span class="category-badge" style="width:max-content">${FA(ic)}${t}</span><h3 style="margin:10px 0 6px;font-size:var(--font-size-h1)">${t}</h3><p class="sub" style="margin:0">${d}</p></div>`).join("")}
    </div>
  </div></div></div>`;
  mount("request", inner);
}

/* ---------- page: owner ---------- */
async function pageOwner(token) {
  document.title = "Owner — " + CFG.brand;
  let all = [];
  try { all = await loadCodes(); } catch (e) {}
  if (token !== routeToken) return;
  const totalViews = all.reduce((a, s) => a + Number(s.views || 0), 0);
  const cats = new Set(all.map((s) => s.category)).size;
  const inner = `<div class="container"><div class="page-enter"><div style="max-width:1040px;margin:0 auto;padding-top:8px;padding-bottom:36px">
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-md);box-shadow:var(--shadow);overflow:hidden;margin-bottom:32px">
      <div style="position:relative;width:100%;height:220px;background:linear-gradient(135deg,#111827,#1f2937 55%,#ffc531);border-bottom:1px solid var(--border)"></div>
      <div style="padding:0 24px 24px;position:relative">
        <div style="position:relative;margin-top:-72px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px">
          <div style="width:132px;height:132px;border-radius:50%;border:1px solid var(--border);background:var(--yellow);display:grid;place-items:center;box-shadow:var(--shadow);font:800 44px var(--font-body);color:#111">S</div>
          <span class="category-badge" style="background:var(--yellow);color:var(--on-accent)">${FA("circle-check")}Creator resmi</span>
        </div>
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap">
          <div>
            <h1 style="font-size:var(--font-size-h2);line-height:1.15;margin-bottom:6px">${esc(CFG.owner)}</h1>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;color:var(--text-muted);font-weight:500"><span>@${esc(CFG.username)}</span><span>•</span><span>JavaScript Developer</span></div>
            <p style="margin-top:12px;color:var(--text-muted);max-width:520px">Dev ${esc(CFG.brand)}. masih vibe coder, belajar bareng <b style="color:var(--text)">JavaScript</b>.</p>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap">
            <div class="card" style="padding:12px 16px;min-width:110px"><div style="font:800 20px var(--font-body)">${fmtNum(all.length)}</div><span class="small">Script</span></div>
            <div class="card" style="padding:12px 16px;min-width:110px"><div style="font:800 20px var(--font-body)">${fmtNum(totalViews)}</div><span class="small">Views</span></div>
            <div class="card" style="padding:12px 16px;min-width:110px"><div style="font:800 20px var(--font-body)">${cats}</div><span class="small">Kategori</span></div>
          </div>
        </div>
      </div>
    </div>
    <section style="margin-bottom:32px">
      <div class="section-head" style="margin-bottom:16px"><div><h2>${FA("link")} Link resmi &amp; komunitas</h2><p>Ikutin atau chat langsung developernya lewat link di bawah.</p></div></div>
      <div class="snippets-grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
        <a class="card tl" href="${CFG.channel}" target="_blank" rel="noopener noreferrer" style="display:flex;flex-direction:column;gap:10px">
          <span class="sq" style="width:52px;height:52px">${FA("whatsapp", "fa-brands", 'style="font-size:22px"')}</span>
          <h3 style="font-size:var(--font-size-h1)">WhatsApp Channel</h3>
          <p class="sub" style="margin:0;color:var(--text-muted)">Update script terbaru, tips ngoding, rilis kode, dan ngobrol bareng sesama developer.</p>
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:var(--font-size-body);font-weight:600;color:var(--color-secondary)"><span>Gabung channel</span>${FA("arrow-right")}</div>
        </a>
        <a class="card tl" href="${CFG.channel}" target="_blank" rel="noopener noreferrer" style="display:flex;flex-direction:column;gap:10px">
          <span class="sq" style="width:52px;height:52px">${FA("code-branch", "fa-solid", 'style="font-size:22px"')}</span>
          <h3 style="font-size:var(--font-size-h1)">Arsip Kode</h3>
          <p class="sub" style="margin:0;color:var(--text-muted)">Snippet dan modul kode yang dibagiin sama developernya.</p>
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:var(--font-size-body);font-weight:600;color:var(--color-secondary)"><span>Buka katalog</span>${FA("arrow-right")}</div>
        </a>
      </div>
    </section>
    <section>
      <div class="section-head" style="margin-bottom:16px"><div><h2>${FA("code")} Koleksi Kode oleh ${esc(CFG.owner)}</h2><p>Snippet dan modul kode yang dibagiin sama developernya.</p></div></div>
      <div class="snippets-grid">${all.slice(0, 6).map((s) => cardHtml(s)).join("")}</div>
    </section>
  </div></div></div>`;
  mount("owner", inner);
  bindPreviewCopy($("#main-content"), all);
  $$("[data-tag]", $("#main-content")).forEach((b) => b.onclick = () => navigate("/?tag=" + encodeURIComponent(b.dataset.tag)));
}

/* ---------- page: admin login (stub) ---------- */
function pageAdminLogin() {
  document.title = "Masuk Admin — " + CFG.brand;
  const inner = `<div class="container"><div class="page-enter"><div style="max-width:460px;margin:40px auto;padding:28px;border:1px solid var(--c-line);border-radius:18px;background:var(--c-paper);text-align:center">
    <span class="sq" style="width:52px;height:52px;margin:0 auto 14px;display:grid">${SVG.shield}</span>
    <h2 style="font-size:var(--font-size-h2);margin-bottom:6px">Masuk Admin</h2>
    <p class="sub" style="margin-bottom:18px">Panel admin belum tersedia di arsip ini. Kalau butuh sesuatu, join channel WhatsApp aja ya.</p>
    <a href="${CFG.channel}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:auto;display:inline-flex">${FA("whatsapp", "fa-brands")} Join Channel WhatsApp</a>
  </div></div></div>`;
  mount("admin", inner);
}

/* ---------- raw page ---------- */
async function pageRaw(slug) {
  let all;
  try { all = await loadCodes(); } catch (e) { document.body.textContent = "Gagal memuat: " + e.message; return; }
  const s = all.find((x) => x.slug === slug || x.id === slug);
  document.body.innerHTML = "";
  const pre = document.createElement("pre");
  pre.style.cssText = "margin:0;padding:16px;font:13px/1.6 ui-monospace,Menlo,Consolas,monospace;white-space:pre;overflow:auto;min-height:100dvh;background:var(--color-background,#fff);color:var(--color-text-primary,#111)";
  pre.textContent = s ? (s.code || "") : "Script tidak ada.";
  document.body.appendChild(pre);
}

/* ---------- router ---------- */
let routeToken = 0;
function showRouteBar() {
  const old = $(".route-bar");
  if (old) old.remove();
  const bar = document.createElement("div");
  bar.className = "route-bar";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  setTimeout(() => { if (bar.isConnected) bar.remove(); }, 900);
}
function removePreviewNow() {
  if (activePreview) { try { activePreview.removeNow(); } catch (e) {} }
}
function scrollAfterRoute(hash) {
  if (hash && hash.length > 1) {
    let el = null;
    try { el = document.getElementById(decodeURIComponent(hash.slice(1))) || document.querySelector(hash); } catch (e) { el = null; }
    if (el) { el.scrollIntoView(); return; }
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}
async function renderCurrent(opts) {
  opts = opts || {};
  const token = ++routeToken;
  cleanupPage();
  removePreviewNow();
  if (opts.routeBar) showRouteBar();
  const path = location.pathname.replace(/^\/+|\/+$/g, "");
  const hash = location.hash;
  const rawMatch = path.match(/^code\/([^/]+)\/raw$/);
  if (rawMatch) { await pageRaw(decodeURIComponent(rawMatch[1])); return; }
  const codeMatch = path.match(/^code\/([^/]+)$/);
  if (codeMatch) await pageDetail(decodeURIComponent(codeMatch[1]), token);
  else if (path === "request") pageRequest();
  else if (path === "owner") await pageOwner(token);
  else if (path === "admin/login" || path === "admin") pageAdminLogin();
  else if (path === "" || path === "index.html") await pageHome(token);
  else mount(null, `<div class="container"><div class="page-enter"><div class="empty-state" style="margin-top:40px"><h3>Halamannya tidak ada</h3><p>Tautannya mungkin keliru.</p><p style="margin-top:14px"><a class="btn btn-sm" href="/">Kembali ke katalog</a></p></div></div></div>`);
  if (token !== routeToken) return;
  scrollAfterRoute(hash);
}
async function navigate(href) {
  let url;
  try { url = new URL(href, location.href); } catch (e) { return; }
  if (url.origin !== location.origin) { location.href = href; return; }
  const samePath = url.pathname === location.pathname && url.search === location.search;
  if (samePath && url.hash) {
    history.pushState({}, "", url.href);
    let el = null;
    try { el = document.getElementById(decodeURIComponent(url.hash.slice(1))); } catch (e) { el = null; }
    if (el) el.scrollIntoView(); else scrollAfterRoute(url.hash);
    return;
  }
  if (samePath) { window.scrollTo({ top: 0, left: 0, behavior: "smooth" }); return; }
  history.pushState({}, "", url.href);
  await renderCurrent({ routeBar: true });
}
document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
  if (!a) return;
  if (a.hasAttribute("download")) return;
  const target = a.getAttribute("target");
  if (target && target !== "_self") return;
  let url;
  try { url = new URL(a.href, location.href); } catch (err) { return; }
  if (url.origin !== location.origin) return;
  if (/\/raw\/?$/.test(url.pathname)) return;
  if (/\.[a-zA-Z0-9]{2,5}$/.test(url.pathname) && !/^\/(?:code|owner|request|admin)(?:\/|$)/.test(url.pathname)) return;
  e.preventDefault();
  navigate(url.href);
});

initTheme();
renderCurrent();
window.addEventListener("popstate", () => { renderCurrent({ routeBar: true }); });

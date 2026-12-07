var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function flag(value) {
  const raw = unwrapValue(value);
  if (raw === !0 || raw === 1) return !0;
  if (typeof raw == "string") {
    const text = raw.trim().toLowerCase();
    return text === "true" || text === "1" || text === "on" || text === "yes";
  }
  return !1;
}
__name(flag, "flag");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "qr-btn ghost" : tone === "light" ? "qr-btn light" : "qr-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "qr-dark" : scheme === "light" ? "qr-light" : "qr-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Vibes&family=Fustat:wght@300;400;500;600;700;800&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("qr-kit-font", on), document.getElementById("qr-fonts")) return;
  const link = document.createElement("link");
  link.id = "qr-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("qr-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--qr-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".qr-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".qr-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#22223b; --ink-soft:#44445e; --muted:#85859a; --line:#e6e0d2; --page:#fbf8f1; --card:#ffffff; --soft:#f0ebdf; --soft-2:#e3dccb; --accent:#e63946; --accent-2:#2b6cb0;", DARK = "--ink:#f1f0f8; --ink-soft:#d3d2e2; --muted:#9e9db5; --line:rgba(241,240,248,.13); --page:#15161e; --card:#1e1f2b; --soft:#262836; --soft-2:#303244; --accent:#ff5d6b; --accent-2:#6aa6e8;", baseCss = `
html[data-lp-editing="0"] .qr-empty, html[data-lp-editing="0"] .qr-hint { display: none !important; }
.qr-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.qr-host) { background: #fbf8f1; }
html.qr-mode-light { ${LIGHT} }
html.qr-mode-dark { ${DARK} }
html.qr-mode-dark body:has(.qr-host) { background: #15161e; }
.component-card:has(> .qr-host:not(:empty)) { min-height: 0; }
.qr-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--qr-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.qr-kit-font .qr-root { --display:'Vibes', cursive; --sans:'Fustat', system-ui, sans-serif; font-family: var(--sans); }
.qr-root.qr-light { ${LIGHT} }
.qr-root.qr-dark, html.qr-mode-dark .qr-root.qr-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.qr-mode-light) body:has(.qr-host) { background: #15161e; }
  html:not(.qr-mode-light) .qr-root.qr-auto { ${DARK} }
}
.qr-root *, .qr-root *::before, .qr-root *::after { box-sizing: border-box; }
.qr-root img { max-width: 100%; display: block; }
.qr-root :where(a) { color: inherit; text-decoration: none; }
.qr-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.qr-root :where(ul, ol) { padding: 0; list-style: none; }
.qr-root :where(button, a, input, select, textarea) { font: inherit; }
.qr-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.qr-sec { padding-block: clamp(56px, 8vw, 112px); }
.qr-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.qr-head.is-start { margin-inline: 0; text-align: start; }
.qr-lead { color: var(--muted); margin-top: 10px; }
.qr-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.qr-root a.qr-btn, .qr-root button.qr-btn { color: var(--color-primary-reverse, #fff); }
.qr-root a.qr-btn.ghost, .qr-root button.qr-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.qr-root a.qr-btn.ghost:hover, .qr-root button.qr-btn.ghost:hover { border-color: var(--ink); }
.qr-root a.qr-btn.light, .qr-root button.qr-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.qr-btn:focus-visible, .qr-root a:focus-visible, .qr-root button:focus-visible, .qr-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.qr-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.qr-rev.in { opacity: 1; transform: none; }
.qr-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.qr-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.qr-hint { font-size: .72rem; color: var(--muted); }
.qr-kicker { display: inline-block; margin: 0 0 8px; padding: 2px 12px; background: #ffe066; color: #22223b; font-weight: 700; font-size: .84rem; transform: rotate(-2deg); }
.qr-h2 { font-family: var(--display); font-weight: 400; font-size: clamp(2.2rem, 5vw, 3.6rem); line-height: 1.3; }
.qr-btn { border-radius: 999px; padding-inline: 28px; font-weight: 800; box-shadow: 3px 3px 0 var(--ink); }
.qr-btn:hover { transform: translate(-1px, -1px); box-shadow: 5px 5px 0 var(--ink); }
.qr-card { background: var(--card); border-radius: 8px; }
@media (prefers-reduced-motion: reduce) {
  .qr-rev { opacity: 1; transform: none; transition: none; }
  .qr-root *, .qr-root *::before, .qr-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="qr-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function parseEnd(value) {
  const m = String(value ?? "").trim().replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s]+(\d{1,2}):(\d{2}))?/);
  if (!m) return null;
  const at = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), m[4] ? Number(m[4]) : 23, m[5] ? Number(m[5]) : 59).getTime();
  return Number.isFinite(at) ? at : null;
}
__name(parseEnd, "parseEnd");
function partsOf(end) {
  const left = Math.max(0, end - Date.now());
  return {
    d: Math.floor(left / 864e5),
    h: Math.floor(left % 864e5 / 36e5),
    m: Math.floor(left % 36e5 / 6e4),
    s: Math.floor(left % 6e4 / 1e3),
    over: left <= 0
  };
}
__name(partsOf, "partsOf");
function mount(host, id, css2) {
  host.classList.add("qr-host"), injectFonts(), injectStyles("qr-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.qr-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: qr-ofin .35s ease; }
@keyframes qr-ofin { from { opacity: 0; } }
.qr-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.qr-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.qr-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.qr-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.qr-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.qr-of-time b { font-variant-numeric: tabular-nums; }
.qr-of-note { display: block; opacity: .75; font-size: .76rem; }
.qr-of-pic img, .qr-of-pic .qr-ph { width: 100%; height: 100%; object-fit: cover; }

.qr-of-card { position: relative; display: grid; gap: 22px; align-items: center; max-width: 880px; margin-inline: auto; padding: clamp(34px, 5vw, 54px) clamp(24px, 4vw, 44px) clamp(28px, 4vw, 40px); background: #ffe066; color: #22223b; transform: rotate(-1deg); box-shadow: 0 30px 40px -30px rgba(0,0,0,.5); }
@container (min-width: 760px) { .qr-of-card { grid-template-columns: auto 1fr 200px; } }
.qr-of-tape { position: absolute; top: -14px; left: 50%; width: 140px; height: 30px; margin-left: -70px; background: rgba(230,57,70,.5); transform: rotate(3deg); }
.qr-of-big { font-family: var(--display); font-size: clamp(4rem, 10vw, 6rem); line-height: 1; color: #e63946; transform: rotate(-6deg); }
.qr-of-body { display: grid; gap: 10px; justify-items: start; }
.qr-of-kick { font-weight: 800; }
.qr-of-title { font-family: var(--display); font-weight: 400; font-size: clamp(2rem, 4.6vw, 3rem); line-height: 1.25; }
.qr-of-code { border: 2px dashed #22223b; }
.qr-of-code code { color: #22223b; }
.qr-of-code button { background: #22223b; color: #ffe066; }
.qr-of-time { font-weight: 700; }
.qr-of-pic { padding: 8px 8px 26px; background: #fff; transform: rotate(4deg); box-shadow: 0 14px 22px -16px rgba(0,0,0,.5); aspect-ratio: 4 / 5; }`, _DeskOffer = class _DeskOffer extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.copied = !1, this.pop = !1, this.tick = 0, this.timers = [];
  }
  firstUpdated() {
    const cfg = getConfig(this.config), key = "qr-offer-seen";
    parseEnd(cfg.ends) && this.timers.push(window.setInterval(() => {
      if (!this.isConnected) return this.clear();
      this.tick++;
    }, 1e3));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try {
      window.self !== window.top && (editing = !0);
    } catch {
      editing = !0;
    }
    let seen = !1;
    try {
      seen = sessionStorage.getItem(key) === "1";
    } catch {
      seen = !1;
    }
    flag(cfg.popup) && !editing && !seen && this.timers.push(window.setTimeout(() => {
      if (this.isConnected) {
        this.pop = !0;
        try {
          sessionStorage.setItem(key, "1");
        } catch {
        }
      }
    }, Math.max(1, numOf(cfg.delay, 8)) * 1e3));
  }
  clear() {
    this.timers.forEach((id) => {
      window.clearInterval(id), window.clearTimeout(id);
    }), this.timers = [];
  }
  async copy(code) {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement("textarea");
      area.value = code, document.body.appendChild(area), area.select();
      try {
        document.execCommand("copy");
      } catch {
      }
      area.remove();
    }
    this.copied = !0, window.setTimeout(() => {
      this.copied = !1;
    }, 1800);
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "qr-desk-offer", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config);
    this.tick;
    const code = String(cfg.code || "").trim(), end = parseEnd(cfg.ends), p = end ? partsOf(end) : null, card = /* @__PURE__ */ __name((inPop) => html`<div class=${`qr-of-card ${inPop ? "is-pop" : "qr-rev"}`}>
      <span class="qr-of-tape" aria-hidden="true"></span>
      ${localizedString(cfg.percent) ? html`<p class="qr-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="qr-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="qr-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="qr-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="qr-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="qr-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="qr-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="qr-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="qr-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`, "card");
    return html`<section id="offer" class=${`qr-root qr-sec qr-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">${card(!1)}</div>
      ${this.pop ? html`<div class="qr-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e) => {
      e.target === e.currentTarget && (this.pop = !1);
    }}>
        <div class="qr-of-popin"><button type="button" class="qr-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => {
      this.pop = !1;
    }}>✕</button>${card(!0)}</div>
      </div>` : nothing}
    </section>`;
  }
};
__name(_DeskOffer, "DeskOffer");
let DeskOffer = _DeskOffer;
__decorateClass([
  property({ type: Object })
], DeskOffer.prototype, "config");
__decorateClass([
  state()
], DeskOffer.prototype, "copied");
__decorateClass([
  state()
], DeskOffer.prototype, "pop");
__decorateClass([
  state()
], DeskOffer.prototype, "tick");
typeof DeskOffer < "u" && DeskOffer.registerSallaComponent("salla-desk-offer");
export {
  DeskOffer as default
};

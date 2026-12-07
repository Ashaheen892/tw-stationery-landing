var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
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
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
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
function emptyCopy() {
  return html`<p class="qr-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="qr-head ${extra}">
    ${kicker ? html`<p class="qr-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="qr-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="qr-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function priceText(amount) {
  const sar = `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`, api = window.Salla;
  if (api != null && api.money)
    try {
      const formatted = String(api.money(amount)).trim();
      if (/(?:ر\.?\s?س|\bSAR\b|\bSR\b)/.test(formatted) && !/(?:ج\.?\s?م|EGP|USD|\$|AED|د\.?\s?إ)/.test(formatted)) return formatted;
    } catch {
    }
  return sar;
}
__name(priceText, "priceText");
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
const css = `.qr-ku { display: grid; gap: 26px; align-items: center; }
@container (min-width: 900px) { .qr-ku { grid-template-columns: 1fr 1fr; } }
.qr-ku-box { position: relative; padding: 26px 22px 22px; border-radius: 8px; background: #e8d9bd; color: #3a2e1c; box-shadow: inset 0 -10px 0 rgba(0,0,0,.06); }
.qr-ku-box::before { content: ""; position: absolute; inset: -14px 18px auto; height: 26px; border-radius: 6px; background: #d9c6a1; transform: rotate(-2deg); }
.qr-ku-grid { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.qr-ku-grid div { display: grid; align-content: end; gap: 2px; min-height: 96px; padding: 10px; border-radius: 6px; background: #fffdf6; font-size: .8rem; }
.qr-ku-grid div b { font-size: 1.4rem; font-family: var(--display); color: #e63946; line-height: 1; }
.qr-ku-math { display: grid; gap: 8px; }
.qr-ku-math p { display: flex; justify-content: space-between; gap: 10px; padding: 10px 0; border-bottom: 1px dashed var(--line); }
.qr-ku-math p.is-total { border-bottom: 0; font-size: 1.3rem; font-weight: 800; }
.qr-ku-math s { color: var(--muted); }
.qr-ku-save { display: inline-block; justify-self: start; padding: 6px 14px; border: 2px solid var(--accent); color: var(--accent); font-weight: 800; border-radius: 999px; transform: rotate(-3deg); }`, _KitUnbox = class _KitUnbox extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "qr-kit-unbox", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ name: localizedString(row.name), price: numOf(row.price) })).filter((row) => row.name), sum = items.reduce((total, row) => total + row.price, 0), price = numOf(cfg.price);
    return html`<section id="unbox" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="qr-ku">
          <div class="qr-ku-box qr-rev"><div class="qr-ku-grid">${items.map((row, i) => html`<div><b>${localDigits(i + 1)}</b>${row.name}</div>`)}</div></div>
          <div class="qr-ku-math qr-rev" style="--i:1">
            ${items.map((row) => html`<p><span>${row.name}</span><s>${priceText(row.price)}</s></p>`)}
            <p class="is-total"><span>${t({ ar: "سعر الصندوق", en: "Box price" })}</span><span>${priceText(price)}</span></p>
            ${sum > price ? html`<span class="qr-ku-save">${t({ ar: `توفّر ${priceText(sum - price)}`, en: `You save ${priceText(sum - price)}` })}</span>` : nothing}
            ${renderCta(cfg.button, String(cfg.url || ""))}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_KitUnbox, "KitUnbox");
let KitUnbox = _KitUnbox;
__decorateClass([
  property({ type: Object })
], KitUnbox.prototype, "config");
typeof KitUnbox < "u" && KitUnbox.registerSallaComponent("salla-kit-unbox");
export {
  KitUnbox as default
};

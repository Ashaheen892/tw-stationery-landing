import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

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
.qr-of-pic { padding: 8px 8px 26px; background: #fff; transform: rotate(4deg); box-shadow: 0 14px 22px -16px rgba(0,0,0,.5); aspect-ratio: 4 / 5; }`;

export default class DeskOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "qr-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-desk-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`qr-of-card ${inPop ? "is-pop" : "qr-rev"}`}>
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
    </div>`;
    return html`<section id="offer" class=${`qr-root qr-sec qr-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="qr-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="qr-of-popin"><button type="button" class="qr-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}

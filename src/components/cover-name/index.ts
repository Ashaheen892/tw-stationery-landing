import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.qr-cn { display: grid; gap: 28px; align-items: center; }
@container (min-width: 900px) { .qr-cn { grid-template-columns: 1fr 1fr; } }
.qr-cn-book { position: relative; justify-self: center; width: min(80vw, 320px); aspect-ratio: 3 / 4; padding: 30px 26px; padding-inline-start: 46px; border-radius: 6px 16px 16px 6px; background: var(--c); color: var(--t, #fff); box-shadow: 16px 16px 0 -6px var(--soft-2), 0 30px 50px -30px rgba(0,0,0,.6); transition: background .4s; display: grid; align-content: space-between; }
html[dir="rtl"] .qr-cn-book { border-radius: 16px 6px 6px 16px; box-shadow: -16px 16px 0 -6px var(--soft-2), 0 30px 50px -30px rgba(0,0,0,.6); }
.qr-cn-book::before { content: ""; position: absolute; inset-block: 0; inset-inline-start: 18px; width: 4px; background: rgba(255,255,255,.35); }
.qr-cn-book::after { content: ""; position: absolute; inset-block: 0; inset-inline-end: 32px; width: 14px; background: rgba(0,0,0,.18); }
.qr-cn-book small { font-size: .72rem; letter-spacing: .2em; opacity: .75; }
.qr-cn-book b { font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.2; overflow-wrap: anywhere; }
.qr-cn-book b.is-hand { font-family: var(--display); font-weight: 400; }
.qr-cn-book b.is-print { font-family: var(--sans); font-weight: 800; letter-spacing: .04em; }
.qr-cn-form { display: grid; gap: 16px; }
.qr-cn-form input[type=text] { padding: 14px 16px; border: 0; border-bottom: 2px solid var(--ink); background: transparent; color: var(--ink); font: inherit; font-size: 1.2rem; }
.qr-cn-cols { display: flex; flex-wrap: wrap; gap: 10px; }
.qr-cn-cols button { width: 44px; height: 56px; border: 0; border-radius: 4px 10px 10px 4px; cursor: pointer; box-shadow: inset 6px 0 0 rgba(255,255,255,.3); }
.qr-cn-cols button.is-on { outline: 3px solid var(--ink); outline-offset: 3px; }
.qr-cn-seg { display: inline-flex; gap: 6px; }
.qr-cn-seg button { padding: 8px 16px; border: 2px solid var(--ink); background: none; color: var(--ink); cursor: pointer; border-radius: 999px; }
.qr-cn-seg button.is-on { background: var(--ink); color: var(--page); }
.qr-cn-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
.qr-cn-buy strong { font-size: 1.4rem; }`;

export default class CoverName extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private name: string | null = null;
  @state() private cover = 0;
  @state() private font = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-cover-name", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const covers = rows<Record<string, any>>(cfg, "covers").map((row) => ({ name: localizedString(row.name), color: String(row.color || "#22223b"), ink: String(row.ink || "#ffffff") })).filter((row) => row.name);
    const ci = Math.min(this.cover, Math.max(0, covers.length - 1));
    const cover = covers[ci];
    const name = (this.name ?? localizedString(cfg.sample)).slice(0, 24);
    const price = numOf(cfg.price);
    return html`<section id="name" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap qr-cn">
        <div class="qr-cn-book qr-rev" style=${cover ? `--c:${cover.color};--t:${cover.ink}` : ""} aria-live="polite">
          <small>${localizedString(cfg.cover_line)}</small>
          <b class=${this.font ? "is-print" : "is-hand"}>${name || "—"}</b>
          <small>${localDigits(new Date().getFullYear())}</small>
        </div>
        <div class="qr-cn-form qr-rev" style="--i:1">
          ${heading(cfg, "is-start")}
          <input type="text" maxlength="24" .value=${name} aria-label=${t({ ar: "الاسم على الغلاف", en: "Name on the cover" })} @input=${(e: Event) => { this.name = (e.target as HTMLInputElement).value; }} />
          ${covers.length ? html`<div class="qr-cn-cols" role="radiogroup" aria-label=${t({ ar: "لون الغلاف", en: "Cover colour" })}>${covers.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === ci ? "true" : "false"} aria-label=${row.name} title=${row.name} class=${i === ci ? "is-on" : ""} style=${`background:${row.color}`} @click=${() => { this.cover = i; }}></button>`)}</div>` : nothing}
          <div class="qr-cn-seg" role="group"><button type="button" class=${this.font ? "" : "is-on"} @click=${() => { this.font = 0; }}>${t({ ar: "خط يدوي", en: "Handwritten" })}</button><button type="button" class=${this.font ? "is-on" : ""} @click=${() => { this.font = 1; }}>${t({ ar: "خط مطبوع", en: "Printed" })}</button></div>
          <div class="qr-cn-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
        </div>
      </div>
    </section>`;
  }
}

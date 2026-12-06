import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.qr-is { display: grid; gap: 22px; align-items: center; }
@container (min-width: 900px) { .qr-is { grid-template-columns: 1fr 1fr; } }
.qr-is-pad { position: relative; padding: 26px; border-radius: 6px; background: #fffdf6; color: #22223b; box-shadow: 0 0 0 1px var(--line), 0 26px 40px -30px rgba(0,0,0,.4); }
.qr-is-pad svg { width: 100%; height: auto; }
.qr-is-pad path { fill: none; stroke: var(--c); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1400; stroke-dashoffset: 1400; animation: qr-draw 2.2s ease forwards; }
@keyframes qr-draw { to { stroke-dashoffset: 0; } }
.qr-is-pad b { position: absolute; bottom: 18px; inset-inline-end: 22px; font-family: var(--display); font-size: 1.8rem; color: var(--c); }
.qr-is-pens { display: grid; grid-template-columns: repeat(auto-fill, minmax(70px, 1fr)); gap: 12px; }
.qr-is-pens button { display: grid; justify-items: center; gap: 6px; padding: 0; border: 0; background: none; color: var(--ink-soft); font-size: .78rem; cursor: pointer; }
.qr-is-pens i { width: 22px; height: 110px; border-radius: 4px 4px 12px 12px; background: linear-gradient(180deg, var(--c) 0 22%, #2b2b35 22% 26%, var(--c) 26% 80%, #d9d9d9 80%); clip-path: polygon(0 0, 100% 0, 100% 86%, 50% 100%, 0 86%); transition: transform .3s; }
.qr-is-pens button.is-on { color: var(--ink); font-weight: 700; }
.qr-is-pens button.is-on i { transform: translateY(-10px); }
.qr-is-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-top: 18px; }
.qr-is-buy strong { font-size: 1.4rem; }`;

export default class InkSwatches extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;
  private drawn = -1;
  protected updated() {
    if (this.drawn === this.at) return;
    this.drawn = this.at;
    this.querySelectorAll<SVGPathElement>(".qr-is-pad path").forEach((path) => {
      path.style.animation = "none";
      void path.getBoundingClientRect();
      path.style.animation = "";
    });
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-ink-swatches", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const pens = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), color: String(row.color || "#22223b") })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, pens.length - 1));
    const pen = pens[at];
    const price = numOf(cfg.price);
    return html`<section id="ink" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">
        ${heading(cfg)}
        ${pen ? html`<div class="qr-is">
          <div class="qr-is-pad qr-rev" style=${`--c:${pen.color}`}>
            ${html`<svg viewBox="0 0 400 200" aria-hidden="true"><path d="M20 140 C 60 40, 100 40, 120 120 S 180 170, 200 90 S 260 20, 280 110 S 340 160, 380 60"></path><path d="M30 180 L 360 176" style="animation-delay:.6s"></path></svg>`}
            <b>${pen.name}</b>
          </div>
          <div class="qr-rev" style="--i:1">
            <div class="qr-is-pens" role="radiogroup">${pens.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} style=${`--c:${row.color}`} @click=${() => { this.at = i; }}><i aria-hidden="true"></i>${row.name}</button>`)}</div>
            <div class="qr-is-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${localizedString(cfg.set_label) ? html`<span>${localizedString(cfg.set_label)}</span>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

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
.qr-ku-save { display: inline-block; justify-self: start; padding: 6px 14px; border: 2px solid var(--accent); color: var(--accent); font-weight: 800; border-radius: 999px; transform: rotate(-3deg); }`;

export default class KitUnbox extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-kit-unbox", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), price: numOf(row.price) })).filter((row) => row.name);
    const sum = items.reduce((total, row) => total + row.price, 0);
    const price = numOf(cfg.price);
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
}

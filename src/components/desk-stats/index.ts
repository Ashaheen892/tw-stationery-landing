import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.qr-ds { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 18px; }
.qr-ds-item { display: grid; justify-items: center; gap: 10px; text-align: center; }
.qr-ds-item b { display: grid; place-items: center; min-width: 150px; min-height: 110px; padding: 10px 20px; border: 3px solid var(--accent); border-radius: 58% 42% 55% 45% / 48% 60% 40% 52%; font-family: var(--display); font-weight: 400; font-size: 2.6rem; line-height: 1; transform: rotate(-3deg); }
.qr-ds-item:nth-child(even) b { border-color: var(--accent-2); border-radius: 45% 55% 40% 60% / 60% 45% 55% 40%; transform: rotate(2deg); }
.qr-ds-item span { color: var(--ink-soft); font-size: .9rem; }`;

export default class DeskStats extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".qr-ds-item b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-desk-stats", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="qr-ds">${items.map((row, at) => html`<div class="qr-ds-item qr-rev" style=${`--i:${at}`}><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

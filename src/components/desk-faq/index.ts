import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.qr-dq { max-width: 900px; margin-inline: auto; position: relative; padding: 18px clamp(16px, 3vw, 34px); padding-inline-start: clamp(56px, 7vw, 86px); background: var(--card) repeating-linear-gradient(0deg, transparent 0 31px, color-mix(in srgb, var(--accent-2) 22%, transparent) 31px 32px); box-shadow: 0 0 0 1px var(--line); }
.qr-dq::before { content: ""; position: absolute; inset-block: 0; inset-inline-start: clamp(38px, 5vw, 60px); border-inline-start: 2px solid color-mix(in srgb, var(--accent) 55%, transparent); }
.qr-dq summary { list-style: none; position: relative; padding: 14px 0 6px; cursor: pointer; font-weight: 700; }
.qr-dq summary::-webkit-details-marker { display: none; }
.qr-dq summary::before { content: "؟"; position: absolute; inset-inline-start: calc(-1 * clamp(42px, 5.6vw, 64px)); top: 8px; font-family: var(--display); font-size: 1.8rem; color: var(--accent); }
html[dir="ltr"] .qr-dq summary::before { content: "?"; }
.qr-dq details[open] summary { color: var(--accent-2); }
.qr-dq p { padding: 0 0 14px; font-family: var(--display); font-size: 1.2rem; line-height: 1.6; color: var(--accent-2); }`;

export default class DeskFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-desk-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="qr-dq qr-rev">${items.map((row, at) => html`<details ?open=${at === 0}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

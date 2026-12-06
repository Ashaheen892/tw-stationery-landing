import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.qr-sr { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 24px; }
.qr-sr-note { position: relative; display: grid; align-content: space-between; gap: 14px; min-height: 220px; padding: 26px 20px 18px; background: var(--c); color: #2b2b2b; box-shadow: 0 14px 22px -16px rgba(0,0,0,.45); }
.qr-sr-note:nth-child(4n+1) { --c: #ffe066; transform: rotate(-2deg); }
.qr-sr-note:nth-child(4n+2) { --c: #ffc9d6; transform: rotate(1.5deg); }
.qr-sr-note:nth-child(4n+3) { --c: #bfe3ff; transform: rotate(-1deg); }
.qr-sr-note:nth-child(4n) { --c: #c9f2c7; transform: rotate(2deg); }
.qr-sr-note::before { content: ""; position: absolute; top: -10px; left: 50%; width: 60px; height: 20px; margin-left: -30px; background: rgba(255,255,255,.6); }
.qr-sr-note p { font-family: var(--display); font-size: 1.25rem; line-height: 1.5; }
.qr-sr-note small { font-size: .82rem; opacity: .75; }`;

export default class StickyReviews extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-sticky-reviews", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), text: localizedString(row.text) })).filter((row) => row.text);
    return html`<section id="reviews" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="qr-sr">${items.map((row, i) => html`<figure class="qr-sr-note qr-rev" style=${`--i:${i % 4}`}><p>${row.text}</p><figcaption><b>${row.name}</b> ${row.note ? html`<small>· ${row.note}</small>` : nothing}</figcaption></figure>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.qr-dp { display: grid; gap: 26px; align-items: end; }
@container (min-width: 880px) { .qr-dp { grid-template-columns: 1fr 1.3fr; } }
.qr-dp-copy p:last-child { margin-top: 10px; color: var(--ink-soft); }
.qr-dp-sign { display: grid; grid-template-columns: repeat(2, 1fr); gap: 26px 18px; }
.qr-dp-item { display: grid; gap: 2px; padding-bottom: 10px; border-bottom: 2px solid var(--ink); color: var(--ink); }
.qr-dp-item b { font-family: var(--display); font-weight: 400; font-size: 1.7rem; line-height: 1.3; color: var(--accent-2); transform: rotate(-2deg); transform-origin: right; }
.qr-dp-item img { max-height: 40px; width: auto; }
.qr-dp-item small { color: var(--muted); font-size: .76rem; letter-spacing: .06em; }`;

export default class DeskPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-desk-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap qr-dp">
        <div class="qr-dp-copy qr-rev">
          ${localizedString(cfg.kicker) ? html`<p class="qr-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="qr-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="qr-dp-sign qr-rev" style="--i:1">${items.map((row) => row.url
          ? html`<a class="qr-dp-item" href=${row.url}>${inner(row)}</a>`
          : html`<div class="qr-dp-item">${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

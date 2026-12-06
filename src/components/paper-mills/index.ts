import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.qr-pm { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
.qr-pm-card { position: relative; display: grid; grid-template-columns: 86px 1fr; gap: 14px; align-items: center; padding: 16px 16px 16px 16px; padding-top: 30px; border-radius: 4px; background: #fffdf6 repeating-linear-gradient(0deg, transparent 0 23px, #cfe0f2 23px 24px); color: #22223b; box-shadow: 0 0 0 1px var(--line); border-top: 22px solid #f3b4bd; }
.qr-pm-card::before { content: ""; position: absolute; top: -14px; inset-inline-start: 14px; width: 10px; height: 10px; border-radius: 50%; background: var(--page); }
.qr-pm-card figure { width: 86px; height: 86px; overflow: hidden; background: var(--soft); border-radius: 4px; }
.qr-pm-card img { width: 100%; height: 100%; object-fit: cover; }
.qr-pm-card figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 2.4rem; color: #e63946; }
.qr-pm-card small { display: block; color: #6b6b7b; font-size: .8rem; }`;

export default class PaperMills extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-paper-mills", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure><div>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}</div>`;
    return html`<section id="brands" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="qr-pm">${items.map((row, at) => row.url
          ? html`<a class="qr-pm-card qr-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="qr-pm-card qr-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

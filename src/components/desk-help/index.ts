import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.qr-dc { max-width: 760px; margin-inline: auto; background: #fffdf6; color: #22223b; box-shadow: 0 0 0 1px var(--line), 0 30px 40px -30px rgba(0,0,0,.4); }
.qr-dc-top { padding: clamp(24px, 4vw, 40px); padding-top: 40px; border-top: 16px solid var(--accent); background: repeating-linear-gradient(0deg, transparent 0 31px, #cfe0f2 31px 32px); text-align: center; }
.qr-dc-top .qr-h2 { color: #22223b; }
.qr-dc-top p { margin-top: 8px; color: #4a4a5e; }
.qr-dc-hours { font-weight: 700; color: #2b6cb0; }
.qr-dc-tabs { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); border-top: 2px dashed #b8b8c8; }
.qr-dc-tabs a { display: grid; gap: 4px; justify-items: center; padding: 18px 12px; text-align: center; border-inline-end: 2px dashed #b8b8c8; transition: background .2s; }
.qr-dc-tabs a:last-child { border-inline-end: 0; }
.qr-dc-tabs a:hover { background: #fff3c4; }
.qr-dc-tabs small { color: #e63946; font-weight: 700; font-size: .78rem; }
.qr-dc-tabs b { overflow-wrap: anywhere; font-size: .94rem; }`;

export default class DeskHelp extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-desk-help", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="qr-wrap">
        <div class="qr-dc qr-rev">
          <div class="qr-dc-top">
            ${localizedString(cfg.kicker) ? html`<p class="qr-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="qr-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="qr-dc-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="qr-dc-tabs">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}

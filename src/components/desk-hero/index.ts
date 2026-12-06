import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.qr-dh { position: relative; overflow: hidden; }
.qr-dh-page { position: relative; display: grid; gap: clamp(26px, 5vw, 56px); align-items: center; padding: clamp(26px, 5vw, 60px); padding-inline-start: clamp(46px, 7vw, 90px); border-radius: 6px; background: var(--card) repeating-linear-gradient(0deg, transparent 0 31px, color-mix(in srgb, var(--accent-2) 22%, transparent) 31px 32px); box-shadow: 0 30px 60px -44px rgba(30,30,60,.5); }
.qr-dh-page::before { content: ""; position: absolute; inset-block: 0; inset-inline-start: clamp(30px, 5vw, 64px); border-inline-start: 2px solid color-mix(in srgb, var(--accent) 55%, transparent); }
@container (min-width: 900px) { .qr-dh-page { grid-template-columns: 1.1fr .9fr; } }
.qr-dh-title { margin: 6px 0 14px; font-family: var(--display); font-size: clamp(2.6rem, 6.6vw, 4.8rem); line-height: 1.25; }
.qr-dh-title em { position: relative; font-style: normal; color: var(--accent); white-space: nowrap; }
.qr-dh-title em svg { position: absolute; inset-inline: -4%; bottom: -10px; width: 108%; height: 18px; }
.qr-dh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-top: 24px; }
.qr-dh-tag { display: inline-grid; place-items: center; min-width: 92px; padding: 10px 16px; background: #ffe066; color: #22223b; font-weight: 800; font-size: 1.2rem; transform: rotate(-4deg); box-shadow: 0 10px 18px -14px rgba(0,0,0,.6); }
.qr-dh-photo { position: relative; justify-self: center; width: min(100%, 440px); padding: 12px 12px 40px; background: #fff; transform: rotate(2deg); box-shadow: 0 24px 40px -28px rgba(0,0,0,.55); }
.qr-dh-photo figure { aspect-ratio: 1; overflow: hidden; background: var(--soft); }
.qr-dh-photo img { width: 100%; height: 100%; object-fit: cover; }
.qr-dh-photo::before, .qr-dh-photo::after { content: ""; position: absolute; width: 110px; height: 30px; background: rgba(230,57,70,.45); }
.qr-dh-photo::before { top: -12px; inset-inline-start: -24px; transform: rotate(-30deg); }
.qr-dh-photo::after { bottom: 14px; inset-inline-end: -26px; transform: rotate(-24deg); background: rgba(43,108,176,.4); }
.qr-dh-photo p { position: absolute; inset-inline: 0; bottom: 8px; text-align: center; font-family: var(--display); font-size: 1.2rem; color: #22223b; }`;

export default class DeskHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-desk-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    return html`<section class=${`qr-root qr-sec qr-dh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">
        <div class="qr-dh-page">
          <div class="qr-rev">
            ${localizedString(cfg.kicker) ? html`<p class="qr-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            <h1 class="qr-dh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}<svg viewBox="0 0 200 18" preserveAspectRatio="none" aria-hidden="true"><path d="M2 12 C 40 2, 80 18, 120 8 S 180 4, 198 12" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"></path></svg></em>` : nothing}</h1>
            ${localizedString(cfg.text) ? html`<p class="qr-lead">${localizedString(cfg.text)}</p>` : nothing}
            <div class="qr-dh-buy">${price ? html`<span class="qr-dh-tag">${priceText(price)}</span>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
          <div class="qr-dh-photo qr-rev" style="--i:1"><figure>${img(cfg.image, title)}</figure>${localizedString(cfg.caption) ? html`<p>${localizedString(cfg.caption)}</p>` : nothing}</div>
        </div>
      </div>
    </section>`;
  }
}

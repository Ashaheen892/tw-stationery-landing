import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy, pickOf } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.qr-pt { display: grid; gap: 22px; align-items: start; }
@container (min-width: 900px) { .qr-pt { grid-template-columns: 1.1fr .9fr; } }
.qr-pt-sheet { aspect-ratio: 4 / 3; border-radius: 4px; background-color: #fffdf6; box-shadow: 0 0 0 1px var(--line), 10px 10px 0 -4px var(--soft), 0 30px 40px -30px rgba(0,0,0,.4); transition: background-image .3s; }
.qr-pt-sheet.is-lined { background-image: repeating-linear-gradient(0deg, transparent 0 27px, #a9c4e4 27px 28px); }
.qr-pt-sheet.is-dotted { background-image: radial-gradient(#9aa4b8 1.4px, transparent 1.6px); background-size: 20px 20px; }
.qr-pt-sheet.is-grid { background-image: linear-gradient(#cdd6e4 1px, transparent 1px), linear-gradient(90deg, #cdd6e4 1px, transparent 1px); background-size: 20px 20px; }
.qr-pt-sheet.is-blank { background-image: none; }
.qr-pt-tabs { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; }
.qr-pt-tabs button { display: grid; gap: 4px; padding: 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); text-align: start; cursor: pointer; }
.qr-pt-tabs button.is-on { border-color: var(--accent-2); box-shadow: 4px 4px 0 var(--accent-2); }
.qr-pt-tabs small { color: var(--muted); font-size: .76rem; }
.qr-pt-info { display: grid; gap: 10px; margin-top: 16px; }
.qr-pt-info p { color: var(--ink-soft); }
.qr-pt-info dl { display: flex; flex-wrap: wrap; gap: 20px; margin: 0; }
.qr-pt-info dt { font-size: .76rem; color: var(--muted); }
.qr-pt-info dd { margin: 0; font-weight: 700; }`;

export default class PaperTypes extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-paper-types", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), kind: pickOf(row.kind, "lined"), use: localizedString(row.use), pages: localizedString(row.pages), gsm: localizedString(row.gsm) }))
      .filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="paper" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="qr-pt">
          <div class=${`qr-pt-sheet qr-rev is-${item.kind}`} role="img" aria-label=${item.name}></div>
          <div class="qr-rev" style="--i:1">
            <div class="qr-pt-tabs" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}><b>${row.name}</b><small>${row.use}</small></button>`)}</div>
            <div class="qr-pt-info" aria-live="polite">
              <dl>${item.pages ? html`<div><dt>${t({ ar: "الصفحات", en: "Pages" })}</dt><dd>${item.pages}</dd></div>` : nothing}${item.gsm ? html`<div><dt>${t({ ar: "سماكة الورق", en: "Paper weight" })}</dt><dd>${item.gsm}</dd></div>` : nothing}</dl>
              ${renderCta(cfg.button, String(cfg.url || ""))}
            </div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}

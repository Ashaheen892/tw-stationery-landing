import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.qr-sl { display: grid; gap: 20px; }
.qr-sl-grades { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.qr-sl-grades button { padding: 10px 18px; border: 0; border-radius: 6px 6px 0 0; background: var(--soft); color: var(--ink-soft); font-weight: 700; cursor: pointer; }
.qr-sl-grades button.is-on { background: var(--accent-2); color: #fff; }
.qr-sl-paper { max-width: 860px; margin-inline: auto; width: 100%; padding: 24px clamp(18px, 4vw, 40px); padding-inline-start: clamp(50px, 7vw, 80px); position: relative; background: var(--card) repeating-linear-gradient(0deg, transparent 0 31px, color-mix(in srgb, var(--accent-2) 22%, transparent) 31px 32px); border-radius: 4px; box-shadow: 0 0 0 1px var(--line); }
.qr-sl-paper::before { content: ""; position: absolute; inset-block: 0; inset-inline-start: clamp(34px, 5vw, 56px); border-inline-start: 2px solid color-mix(in srgb, var(--accent) 50%, transparent); }
.qr-sl-paper label { display: grid; grid-template-columns: 24px 1fr auto; gap: 12px; align-items: center; min-height: 32px; cursor: pointer; }
.qr-sl-paper input { width: 18px; height: 18px; accent-color: var(--accent); }
.qr-sl-paper label.is-off span { text-decoration: line-through; color: var(--muted); }
.qr-sl-paper em { font-style: normal; color: var(--muted); font-size: .86rem; }
.qr-sl-sum { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px; margin-top: 16px; padding-top: 14px; border-top: 2px solid var(--ink); }
.qr-sl-sum strong { font-family: var(--display); font-size: 2rem; color: var(--accent); }`;

export default class SchoolList extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private grade = 0;
  @state() private off: string[] = [];

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "qr-school-list", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const grades = rows<Record<string, any>>(cfg, "grades").map((row) => localizedString(row.name)).filter(Boolean);
    const gi = Math.min(this.grade, Math.max(0, grades.length - 1));
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), qty: localizedString(row.qty), price: numOf(row.price), grades: String(row.grades || "").split(/[,،\s]+/).map((v) => Number(v) - 1).filter((v) => v >= 0) }))
      .filter((row) => row.name && (!row.grades.length || row.grades.includes(gi)));
    const on = items.filter((row) => !this.off.includes(row.name));
    const total = on.reduce((sum, row) => sum + row.price, 0);
    const flip = (name: string) => { this.off = this.off.includes(name) ? this.off.filter((n) => n !== name) : [...this.off, name]; };
    return html`<section id="school" class=${`qr-root qr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="qr-wrap">
        ${heading(cfg)}
        <div class="qr-sl">
          ${grades.length > 1 ? html`<div class="qr-sl-grades" role="tablist">${grades.map((name, i) => html`<button type="button" role="tab" aria-selected=${i === gi ? "true" : "false"} class=${i === gi ? "is-on" : ""} @click=${() => { this.grade = i; }}>${name}</button>`)}</div>` : nothing}
          ${items.length ? html`<div class="qr-sl-paper qr-rev">
            ${items.map((row) => html`<label class=${this.off.includes(row.name) ? "is-off" : ""}><input type="checkbox" .checked=${!this.off.includes(row.name)} @change=${() => flip(row.name)} /><span>${row.name}${row.qty ? html` <em>× ${row.qty}</em>` : nothing}</span><em>${priceText(row.price)}</em></label>`)}
            <div class="qr-sl-sum" aria-live="polite"><span>${t({ ar: `${localDigits(on.length)} قطعة`, en: `${on.length} items` })} · <strong>${priceText(total)}</strong></span>${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}

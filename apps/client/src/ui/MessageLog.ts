import { el } from "./dom";
import type { Tone } from "./describeEvent";

const MAX_VISIBLE = 5;
const LIFETIME_MS = 8000;

export class MessageLog {
  constructor(private readonly host: HTMLElement) {}

  push(text: string, tone: Tone = "info"): void {
    const node = el("div", { class: `msg ${tone}` }, text);
    this.host.append(node);
    while (this.host.children.length > MAX_VISIBLE) this.host.firstElementChild?.remove();
    setTimeout(() => node.remove(), LIFETIME_MS);
  }
}

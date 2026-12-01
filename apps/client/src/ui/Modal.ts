/** Fenêtre modale unique (menus, dieux, objectifs, fin de partie). */

import { el } from "./dom";

export class Modal {
  private onCloseHandler: (() => void) | null = null;

  constructor(private readonly host: HTMLElement) {
    host.addEventListener("click", (e) => {
      if (e.target === host && host.dataset.dismissable === "true") this.close();
    });
  }

  get isOpen(): boolean {
    return !this.host.hidden;
  }

  /** `dismissable` : un clic hors de la fenêtre la ferme. */
  open(
    content: Array<Node | string>,
    options: { wide?: boolean; dismissable?: boolean; onClose?: () => void } = {},
  ): void {
    this.onCloseHandler = options.onClose ?? null;
    this.host.dataset.dismissable = String(options.dismissable ?? true);
    this.host.replaceChildren(
      el("div", { class: options.wide ? "card wide" : "card" }, ...content),
    );
    this.host.hidden = false;
  }

  close(): void {
    if (this.host.hidden) return;
    this.host.hidden = true;
    this.host.replaceChildren();
    const handler = this.onCloseHandler;
    this.onCloseHandler = null;
    handler?.();
  }
}

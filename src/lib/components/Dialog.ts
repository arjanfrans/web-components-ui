import { register, variable } from '../framework/register';
import { prefersReducedMotion } from '../framework/platform';

const DISMISS_DISTANCE = 100;
const SETTLE_DURATION = 200;

interface SheetDrag {
    pointerId: number;
    startY: number;
    distance: number;
}

export class Dialog extends HTMLElement {
    private readonly dialog: HTMLDialogElement;
    private drag?: SheetDrag;

    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        const style = document.createElement('style');

        style.textContent = `
      :host {
        display: contents;
      }

      dialog {
        box-sizing: border-box;
        width: ${variable('dialog-width', 'min(90vw, 600px)')};
        max-width: ${variable('dialog-max-width', 'calc(100% - 6px - 2em)')};
        margin: ${variable('dialog-margin', 'auto')};
        max-height: 90vh;
        padding: 0 0 ${variable('dialog-padding-bottom', '0')};
        border: none;
        border-radius: ${variable('dialog-radius', variable('border-xs'))};
        background-color: var(--semantic-background-default);
        color: var(--semantic-text-default);
        font-family: ${variable('font-family-default')};
        box-shadow: ${variable('dialog-shadow', variable('shadow-dark'))};
      }

      dialog[open] {
        display: flex;
        flex-direction: column;
        animation: dialog-enter ${variable('dialog-enter-duration', '0ms')} ${variable('dialog-enter-easing', 'ease-out')};
      }

      @keyframes dialog-enter {
        from {
          transform: ${variable('dialog-enter-transform', 'none')};
          opacity: ${variable('dialog-enter-opacity', '1')};
        }
      }

      .grabber {
        display: ${variable('dialog-grabber-display', 'none')};
        flex-shrink: 0;
        padding-block: 10px;
      }

      .grabber::before {
        content: "";
        display: block;
        width: 36px;
        height: 4px;
        margin-inline: auto;
        border-radius: 2px;
        background-color: rgba(var(--semantic-text-default_rgb), 0.3);
      }

      :host(:not([closable]):not([light-dismiss])) .grabber {
        display: none;
      }

      .grabber,
      .header {
        touch-action: ${variable('dialog-handle-touch-action', 'auto')};
      }

      dialog::backdrop {
        background: rgba(0, 0, 0, 0.6);
      }

      dialog:focus-visible {
        outline: none;
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: ${variable('spacing-sm')};
        padding: ${variable('spacing-md')};
        padding-bottom: 0;
      }

      .content {
        flex: 1;
        overflow: auto;
        padding: ${variable('spacing-md')};
      }

      .actions {
        display: flex;
        justify-content: flex-end;
        gap: ${variable('spacing-sm')};
        padding: ${variable('spacing-md')};
        padding-top: 0;
      }

      [hidden] {
        display: none !important;
      }

      .close-button {
        margin-left: auto;
        background: transparent;
        border: none;
        color: inherit;
        font-size: 16px;
        cursor: pointer;
      }

      .close-button:focus-visible {
        outline: 2px solid var(--semantic-stroke-highlight);
      }
    `;

        this.dialog = document.createElement('dialog');
        this.dialog.innerHTML = `
      <div class="grabber"></div>
      <div class="header" hidden>
        <slot name="header"></slot>
        <button class="close-button" aria-label="Close" hidden>✕</button>
      </div>
      <div class="content"><slot></slot></div>
      <div class="actions" hidden><slot name="actions"></slot></div>
    `;

        shadow.append(style, this.dialog);

        this.dialog.querySelectorAll('slot[name]').forEach((slot) => {
            slot.addEventListener('slotchange', () => this.updateSectionVisibility());
        });

        this.dialog.querySelector('.close-button')!.addEventListener('click', () => this.close());
        this.dialog.addEventListener('click', this.handleBackdropClick);
        this.dialog.addEventListener('close', this.handleClose);

        this.dialog.querySelectorAll<HTMLElement>('.grabber, .header').forEach((handle) => {
            handle.addEventListener('pointerdown', this.handleDragStart);
            handle.addEventListener('pointermove', this.handleDragMove);
            handle.addEventListener('pointerup', this.handleDragEnd);
            handle.addEventListener('pointercancel', this.handleDragCancel);
        });
    }

    static get observedAttributes() {
        return ['open', 'closable'];
    }

    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
        if (oldValue === newValue) {
            return;
        }

        if (name === 'closable') {
            this.closeButton.hidden = newValue === null;
            this.updateSectionVisibility();
        } else if (name === 'open') {
            this.syncOpen();
        }
    }

    connectedCallback() {
        this.syncOpen();
    }

    private get closeButton(): HTMLButtonElement {
        return this.dialog.querySelector<HTMLButtonElement>('.close-button')!;
    }

    private updateSectionVisibility() {
        const hasHeader = this.querySelector(':scope > [slot="header"]') !== null;
        const hasActions = this.querySelector(':scope > [slot="actions"]') !== null;

        this.dialog.querySelector<HTMLElement>('.header')!.hidden = !hasHeader && this.closeButton.hidden;
        this.dialog.querySelector<HTMLElement>('.actions')!.hidden = !hasActions;
    }

    private syncOpen() {
        if (!this.isConnected) {
            return;
        }

        if (this.open && !this.dialog.open) {
            this.dialog.showModal();
        } else if (!this.open && this.dialog.open) {
            this.dialog.close();
        }
    }

    private handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== this.dialog || !this.hasAttribute('light-dismiss')) {
            return;
        }

        const rect = this.dialog.getBoundingClientRect();
        const inside =
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;

        if (!inside) {
            this.close();
        }
    };

    private get isDraggable(): boolean {
        return getComputedStyle(this.dialog.querySelector('.grabber')!).display !== 'none';
    }

    private handleDragStart = (event: PointerEvent) => {
        const startedOnControl = event
            .composedPath()
            .some((target) => target instanceof Element && target.matches('button, a, input, select, textarea'));

        if (startedOnControl || !event.isPrimary || !this.isDraggable) {
            return;
        }

        this.drag = { pointerId: event.pointerId, startY: event.clientY, distance: 0 };
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    };

    private handleDragMove = (event: PointerEvent) => {
        if (!this.drag || event.pointerId !== this.drag.pointerId) {
            return;
        }

        this.drag.distance = Math.max(0, event.clientY - this.drag.startY);
        this.dialog.style.transform = `translateY(${this.drag.distance}px)`;
    };

    private handleDragEnd = (event: PointerEvent) => {
        if (!this.drag || event.pointerId !== this.drag.pointerId) {
            return;
        }

        const dismissDistance = Math.min(DISMISS_DISTANCE, this.dialog.offsetHeight / 2);

        if (this.drag.distance >= dismissDistance) {
            this.settleSheet('translateY(100%)', () => this.close());
        } else {
            this.settleSheet('translateY(0)');
        }
    };

    private handleDragCancel = () => {
        if (this.drag) {
            this.settleSheet('translateY(0)');
        }
    };

    private settleSheet(transform: string, onSettled?: () => void) {
        const from = this.dialog.style.transform || 'translateY(0)';

        this.drag = undefined;
        this.dialog.style.transform = transform;

        const animation = this.dialog.animate([{ transform: from }, { transform }], {
            duration: prefersReducedMotion() ? 0 : SETTLE_DURATION,
            easing: 'ease-out',
        });

        animation.onfinish = () => {
            onSettled?.();

            if (!this.drag) {
                this.dialog.style.transform = '';
            }
        };
    }

    private handleClose = () => {
        this.drag = undefined;
        this.dialog.style.transform = '';
        this.removeAttribute('open');
        this.dispatchEvent(new Event('close', { bubbles: true, composed: true }));
    };

    show() {
        this.open = true;
    }

    close() {
        this.open = false;
    }

    get open(): boolean {
        return this.hasAttribute('open');
    }

    set open(value: boolean) {
        this.toggleAttribute('open', value);
    }
}

register('dialog', Dialog);

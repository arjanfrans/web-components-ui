import { getPrefix, register, variable } from '../../framework/register';
import { createRippleLayer } from '../../framework/ripple';

export class TabButton extends HTMLElement {
    constructor() {
        super();

        const shadow = this.attachShadow({ mode: 'open' });
        const style = document.createElement('style');

        style.textContent = `
      :host {
        display: inline-flex;
        justify-content: center;
        align-items: center;
        padding: ${variable('tab-padding', '10px')};
        --${getPrefix()}-button-font-size: ${variable('tab-font-size')};
        background: var(--tab-button-bg, transparent);
        border-radius: ${variable('tab-radius', '0')};
        min-width: 0;
        cursor: pointer;
        transition: background 0.3s;
      }

      ::slotted(${getPrefix()}-typography) {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      :host([active]) {
        font-weight: ${variable('tab-active-weight', 'bold')};
        color: ${variable('tab-active-color', 'inherit')};
        --${getPrefix()}-button-font-weight: ${variable('tab-active-weight')};
      }

      :host(:hover) {
        background: ${variable('tab-hover-background', 'rgba(var(--semantic-background-highlight_rgb), 0.1)')};
      }

      :host(:focus-visible) {
        outline: 2px solid var(--semantic-stroke-highlight);
        outline-offset: -2px;
      }
    `;

        shadow.appendChild(style);
        const slot = document.createElement('slot');

        shadow.append(slot, createRippleLayer(this));
    }
}

register('tab-button', TabButton);

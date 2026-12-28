import { register, variable } from '../framework/register';
import { createRippleLayer } from '../framework/ripple';
import { stretchStyle } from './styles/stretch.ts';

export class NavButton extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        shadow.innerHTML = `
        <style>
          :host {
            position: relative;
            box-sizing: ${variable('nav-button-box-sizing', 'content-box')};
            min-height: ${variable('nav-button-min-height', 'auto')};
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: ${variable('nav-button-padding', variable('spacing-sm'))};
            border-radius: ${variable('nav-button-radius', '0')};
            gap: ${variable('spacing-sm')};
            font-family: ${variable('nav-button-font-family', 'inherit')};
            cursor: pointer;
            user-select: none;
          }

          ${stretchStyle()}
  
          :host(:hover) {
            background-color: ${variable('nav-button-hover-background', 'rgba(var(--semantic-stroke-highlight_rgb), 0.05)')};
          }

          :host(:active) {
            background-color: ${variable('nav-button-active-background', 'rgba(var(--semantic-stroke-highlight_rgb), 0.05)')};
          }


          :host([border-bottom]) {
            border-bottom: ${variable('nav-button-border', '1px solid var(--semantic-stroke-default)')};
          }

          :host([border-top]) {
            border-top: ${variable('nav-button-border', '1px solid var(--semantic-stroke-default)')};
          }
  
          .text {
            flex: 1;
          }
  
          .icon {
            display: inline-block;
            width: 1em;
            height: 1em;
            transform: rotate(0) scale(1.2);
            fill: ${variable('nav-button-icon-fill', 'var(--semantic-text-default)')};
            stroke: ${variable('nav-button-icon-stroke', 'none')};
            stroke-width: 2.5;
            stroke-linecap: round;
            stroke-linejoin: round;
          }

          :host(:not([arrow])) .icon {
            display: ${variable('nav-button-forward-icon-display', 'inline-block')};
          }

          :host([arrow="left"]) {
            flex-direction: row-reverse;
          }
  
          :host([arrow="left"]) .icon {
            transform: rotate(180deg) scale(1.2);
            stroke: ${variable('nav-button-back-icon-stroke', 'none')};
          }
  
          :host([arrow="none"]) .icon {
            display: none;
          }
        </style>
        <span class="text"><slot></slot></span>
        <svg class="icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 6l6 6-6 6" />
        </svg>
      `;
        shadow.append(createRippleLayer(this));

        this.update();
    }

    static get observedAttributes() {
        return ['border-top', 'border-bottom', 'arrow'];
    }

    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
        if (NavButton.observedAttributes.includes(name) && oldValue !== newValue) {
            this.update();
        }
    }

    private update(): void {
        if (!this.hasAttribute('border-top') && !this.hasAttribute('border-bottom')) {
            this.setAttribute('border-bottom', '');
        }
    }
}

register('nav-button', NavButton);

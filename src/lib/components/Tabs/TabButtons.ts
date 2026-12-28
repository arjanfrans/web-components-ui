import { getPrefix, register, variable } from '../../framework/register';

export class TabButtons extends HTMLElement {
    private readonly resizeObserver = new ResizeObserver(() => this.repositionActiveIndicator());

    constructor() {
        super();

        const shadow = this.attachShadow({ mode: 'open' });
        const style = document.createElement('style');

        style.textContent = `
      :host {
        position: relative;
        display: flex;
        box-sizing: ${variable('tabs-box-sizing', 'content-box')};
        border-bottom: ${variable('tabs-border', '1px solid var(--semantic-stroke-default)')};
        border-radius: ${variable('tabs-radius', '0')};
        background: ${variable('tabs-background', 'none')};
        margin: ${variable('tabs-margin', '0')};
        padding: ${variable('tabs-padding', '0')};
        list-style: none;
        overflow: hidden;
        width: ${variable('tabs-width', '100%')};
      }

      ::slotted(${getPrefix()}-tab-button) {
        flex: 1;
        padding: ${variable('tab-padding', '10px')};
        text-align: center;
        background: transparent;
        border: none;
        cursor: pointer;
        transition: background 0.3s;
        position: relative;
        z-index: 1;
      }

      .active-indicator {
        position: absolute;
        bottom: ${variable('tab-indicator-inset', '0')};
        height: ${variable('tab-indicator-height', '2px')};
        border-radius: ${variable('tab-indicator-radius', '0')};
        box-shadow: ${variable('tab-indicator-shadow', 'none')};
        background-color: var(--tab-button-active-border-color, ${variable('tab-indicator-background', 'var(--semantic-stroke-highlight)')});
        transition: left 0.3s ease, width 0.3s ease;
        z-index: 0;
      }
    `;

        shadow.appendChild(style);

        // Slot for the buttons
        const slot = document.createElement('slot');

        slot.addEventListener('slotchange', () => {
            this.observeSizes();
            this.updateActiveIndicator();
        });
        shadow.appendChild(slot);

        // Active indicator element
        const activeIndicator = document.createElement('div');

        activeIndicator.className = 'active-indicator';
        shadow.appendChild(activeIndicator);
    }

    connectedCallback() {
        this.observeSizes();

        requestAnimationFrame(() => {
            this.updateActiveIndicator();
        });
    }

    disconnectedCallback() {
        this.resizeObserver.disconnect();
    }

    private observeSizes() {
        this.resizeObserver.disconnect();
        [this, ...this.children].forEach((element) => {
            this.resizeObserver.observe(element, { box: 'border-box' });
        });
    }

    private repositionActiveIndicator() {
        const indicator = this.shadowRoot!.querySelector<HTMLElement>('.active-indicator')!;

        indicator.style.transition = 'none';
        this.updateActiveIndicator();
        indicator.getBoundingClientRect();
        indicator.style.transition = '';
    }

    public updateActiveIndicator() {
        const slot = this.shadowRoot?.querySelector('slot');
        const tabButtons = slot?.assignedElements() || [];

        const activeButton = tabButtons.find((button) => button.hasAttribute('active'));

        if (activeButton) {
            const activeIndicator = this.shadowRoot?.querySelector('.active-indicator') as HTMLElement;

            const buttonRect = activeButton.getBoundingClientRect();
            const containerRect = this.getBoundingClientRect();

            activeIndicator.style.left = `${buttonRect.left - containerRect.left}px`;
            activeIndicator.style.width = `${buttonRect.width}px`;
        }
    }
}

register('tab-buttons', TabButtons);

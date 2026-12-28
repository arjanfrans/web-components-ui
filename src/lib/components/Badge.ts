import { getPrefix, register, variable } from '../framework/register';
import { getPlatform } from '../framework/platform';
import type { BottomNavigationAction } from './BottomNavigation/BottomNavigationAction';
import { Platform } from './variables/Platform';

const ICON_OVERLAP = 2;

export class Badge extends HTMLElement {
    private readonly badgeElement: HTMLSpanElement;
    private readonly contentWrapper: HTMLDivElement;
    private readonly resizeObserver = new ResizeObserver(() => this.updateIconAnchor());

    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const style = document.createElement('style');

        style.textContent = `
  :host {
    display: flex;
    position: relative;
    align-items: center;
    justify-content: center;
    width: max-content;
  }

  .badge {
    position: absolute;
    top: 0;
    right: 0;
    background-color: var(--semantic-background-highlight);
    color: var(--semantic-text-inverted);
    border-radius: ${variable('badge-radius', '15px')};
    box-sizing: border-box;
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    line-height: 20px;
    text-align: center;
    display: block;
    font-size: 0.75rem;
    font-weight: bold;

    /* Use CSS variables for offset with fallback */
    transform: translate(calc(75% + var(--offset-x, 0px)), calc(-50% + var(--offset-y, 0px)));
    z-index: 1;
  }

  .badge.icon-anchored {
    box-sizing: border-box;
    right: auto;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    font-size: 11px;
    line-height: 16px;
    text-align: center;
    transform: translate(-50%, -50%);
  }

  :host([hidden]) .badge {
    display: none;
  }
`;

        shadow.appendChild(style);

        // Content wrapper for the slotted content
        this.contentWrapper = document.createElement('div');
        this.contentWrapper.className = 'content-wrapper';
        shadow.appendChild(this.contentWrapper);

        // Slot for the content
        const slot = document.createElement('slot');

        slot.addEventListener('slotchange', () => this.observeNavigationAction());
        this.contentWrapper.appendChild(slot);

        // Badge element
        this.badgeElement = document.createElement('span');
        this.badgeElement.className = 'badge';
        shadow.appendChild(this.badgeElement);

        // Initialize badge content
        this.updateBadge();
        this.updateOffset();
    }

    static get observedAttributes() {
        return ['content', 'hidden', 'offset-x', 'offset-y'];
    }

    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
        if (name === 'content' && oldValue !== newValue) {
            this.updateBadge();
        } else if (name === 'hidden' && oldValue !== newValue) {
            this.updateVisibility();
        } else if ((name === 'offset-x' || name === 'offset-y') && oldValue !== newValue) {
            this.updateOffset();
        }
    }

    connectedCallback() {
        this.observeNavigationAction();
    }

    disconnectedCallback() {
        this.resizeObserver.disconnect();
    }

    private get navigationAction(): BottomNavigationAction | null {
        return this.querySelector<BottomNavigationAction>(`:scope > ${getPrefix()}-bottom-navigation-action`);
    }

    private observeNavigationAction() {
        this.resizeObserver.disconnect();

        if (this.navigationAction) {
            this.resizeObserver.observe(this.navigationAction, { box: 'border-box' });
        }
    }

    private updateIconAnchor() {
        const iconContainer = this.navigationAction?.iconContainer;
        const isAnchored = Boolean(iconContainer) && getPlatform(this) !== Platform.DEFAULT;

        this.badgeElement.classList.toggle('icon-anchored', isAnchored);

        if (!iconContainer || !isAnchored) {
            this.badgeElement.style.left = '';
            this.badgeElement.style.top = '';

            return;
        }

        const host = this.getBoundingClientRect();
        const container = iconContainer.getBoundingClientRect();
        const padding = parseFloat(getComputedStyle(iconContainer).paddingTop);
        const iconRadius = Math.min(container.width, container.height) / 2 - padding;
        const centerX = container.left + container.width / 2 - host.left;
        const centerY = container.top + container.height / 2 - host.top;

        this.badgeElement.style.left = `${centerX + iconRadius}px`;
        this.badgeElement.style.top = `${centerY - iconRadius + ICON_OVERLAP}px`;
    }

    private updateBadge() {
        this.badgeElement.textContent = this.getAttribute('content') || '';
    }

    private updateVisibility() {
        const isHidden = this.hasAttribute('hidden');

        this.badgeElement.style.display = isHidden ? 'none' : 'block';
    }

    // Property setters and getters
    set content(value: string) {
        this.setAttribute('content', value);
    }

    get content() {
        return this.getAttribute('content') || '';
    }

    set hidden(value: boolean) {
        if (value) {
            this.setAttribute('hidden', '');
        } else {
            this.removeAttribute('hidden');
        }
    }

    get hidden() {
        return this.hasAttribute('hidden');
    }

    private updateOffset() {
        const offsetX = this.getAttribute('offset-x') || '0px';
        const offsetY = this.getAttribute('offset-y') || '0px';

        this.badgeElement.style.setProperty('--offset-x', offsetX);
        this.badgeElement.style.setProperty('--offset-y', offsetY);
    }
}

register('badge', Badge);

import { InvalidChildrenError } from '../framework/InvalidChildrenError';
import { register, variable } from '../framework/register';
import { onChildrenReady } from '../framework/onChildrenReady';
import { stretchStyle } from './styles/stretch.ts';

export class Select extends HTMLElement {
    private select?: HTMLSelectElement;
    private readonly selectContainer: HTMLDivElement;

    constructor() {
        super();
        // Attach the shadow root
        const shadow = this.attachShadow({ mode: 'open' });

        // Create a style element
        const style = document.createElement('style');

        style.textContent = `
            :host {
                display: flex;
                flex-direction: column;
                width: max-content;
            }
            
            ${stretchStyle()}

            :host .container {
                position: relative;
                display: flex;
                height: ${variable('select-height', '2em')};
                border-radius: ${variable('select-radius', '0')};
                overflow: hidden;
            }

            :host .container:not(.pointer-focus):has(select:focus-visible) {
                outline: 2px solid var(--semantic-stroke-highlight);
                outline-offset: 2px;
            }

            :host .container::after {
                --icon-offset: 6px;
                content: ${variable('select-icon-content', "'\\25BC'")};
                position: absolute;
                top: 0;
                right: ${variable('select-icon-offset', '0')};
                width: ${variable('select-icon-width', 'auto')};
                height: ${variable('select-icon-height', 'auto')};
                padding: ${variable('select-icon-padding', 'var(--icon-offset)')};
                mask: ${variable('select-icon-mask', 'none')};
                background: ${variable('select-icon-background', 'rgba(var(--semantic-background-inverted_rgb), 0.1)')};
                transition: .25s all ease;
                pointer-events: none;
            }

            :host .container:hover::after {
                color: var(--semantic-text-highlight);
            }
            
            :host select>option {
                background: var(--semantic-background-default);
            }

            :host select {
                --select-offset: calc(${variable('spacing-sm')} + 26px);
                /* Reset Select */
                appearance: none;
                border: 0;
                outline: none;
                box-shadow: ${variable('select-shadow', 'none')};
                width: 100%;
                font-size: 1em;
                font-family: ${variable('select-font-family', 'revert')};

                /* Personalize */
                flex: 1;
                padding-inline: ${variable('spacing-md')};
                padding-block: 0;
                color: var(--semantic-text-default);
                background: rgba(var(--semantic-background-inverted_rgb), 0.1);
                background-image: none;
                cursor: pointer;

                padding-right: var(--select-offset);
            }
        `;

        this.selectContainer = document.createElement('div');
        this.selectContainer.classList.add('container');
        shadow.append(style, this.selectContainer);

        this.selectContainer.addEventListener('pointerdown', () => this.setPointerFocus(true));
        this.selectContainer.addEventListener('keydown', () => this.setPointerFocus(false));
        this.selectContainer.addEventListener('focusout', () => this.setPointerFocus(false));
    }

    connectedCallback() {
        onChildrenReady(() => this.moveSelectIntoShadow());
    }

    private setPointerFocus(value: boolean) {
        this.selectContainer.classList.toggle('pointer-focus', value);
    }

    private moveSelectIntoShadow() {
        if (this.select) {
            return;
        }

        const select = this.querySelector('select');

        if (!select) {
            throw new InvalidChildrenError(this, ['select']);
        }

        this.select = select;
        this.selectContainer.append(select);

        const selected = this.getAttribute('selected');

        if (selected !== null) {
            select.value = selected;
        }

        select.addEventListener('change', () => {
            this.dispatchSelectChange();
        });
    }

    // Method to dispatch the select-change event
    private dispatchSelectChange() {
        const event = new CustomEvent('select-change', {
            detail: { value: this.select?.value }, // Directly use select value
            bubbles: true, // Allow the event to bubble up
            composed: true, // Allow the event to cross shadow DOM boundaries
        });

        this.dispatchEvent(event);
    }

    // Reflect the 'value' attribute to the property
    static get observedAttributes() {
        return ['selected'];
    }

    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
        if (Select.observedAttributes.includes(name) && oldValue !== newValue) {
            if (name === 'selected' && this.select) {
                this.select.value = newValue || '';
            }
        }
    }
}

register('select', Select);

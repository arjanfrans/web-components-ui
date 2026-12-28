import { register, variable } from '../framework/register';
import { applyListItemStyles } from '../framework/list-item-styles';

type ListVariant = 'text' | 'app';

export class List extends HTMLElement {
    constructor() {
        super();
        // Attach the shadow root
        const shadow = this.attachShadow({ mode: 'open' });

        const style = document.createElement('style');

        style.textContent = `
      :host {
        display: block;
        padding: 0;
        margin: 0;
        width: ${variable('list-width', 'max-content')};
      }

      /* Style the slotted list (ul or ol) */
      ::slotted(ul),
      ::slotted(ol) {
        margin: 0;
        padding: 0;
        list-style-position: inside; /* Ensures the markers are inside */
      }

      /* Custom bullet styling for unordered lists */
      ::slotted(ul) {
        list-style-type: disc; /* Use a bullet for unordered lists */
      }

      :host([variant="app"]) {
        width: 100%;
      }

      :host([variant="app"]) ::slotted(ul),
      :host([variant="app"]) ::slotted(ol) {
        list-style: none;
        overflow: hidden;
        background-color: ${variable('app-list-background', 'transparent')};
        border-radius: ${variable('app-list-radius', '0')};
      }

      /* Style list items inside the slotted ul/ol */
      ::slotted(ul li),
      ::slotted(ol li) {
        padding: 0.5em 0;
        border-bottom: 1px solid #ddd;
      }

      /* Custom numbering for ordered lists */
      ::slotted(ol) {
        list-style-type: decimal; /* Use numbers for ordered lists */
        counter-reset: item; /* Reset counter for custom numbering */
      }

      ::slotted(ol li) {
        counter-increment: item;
      }

      ::slotted(ol li::before) {
        content: counters(item, ".") " ";
        font-weight: bold;
        margin-right: 0.5em;
      }
    `;

        // Append the style to the shadow root
        shadow.appendChild(style);

        // Create and append the slot element
        const slot = document.createElement('slot');

        shadow.appendChild(slot);
    }

    get variant(): ListVariant {
        return this.getAttribute('variant') === 'app' ? 'app' : 'text';
    }

    set variant(value: ListVariant) {
        this.setAttribute('variant', value);
    }

    connectedCallback() {
        applyListItemStyles(this);
    }
}

register('list', List);

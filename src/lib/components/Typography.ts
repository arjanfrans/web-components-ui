import { register, variable } from '../framework/register';

type Display =
    | 'title'
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'subtitle1'
    | 'subtitle2'
    | 'body1'
    | 'body2'
    | 'button'
    | 'caption'
    | 'overline';

export class Typography extends HTMLElement {
    private shadow: ShadowRoot;

    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });

        // Create a style element
        const style = document.createElement('style');

        style.textContent = `          
            :host {
              display: inline;
            }
            
            /* General reset for slotted elements */
            ::slotted(h1), ::slotted(h2), ::slotted(h3), ::slotted(h4), ::slotted(h5), ::slotted(h6),
            ::slotted(p) {
              margin: 0;
              padding: 0;
              color: inherit;
              text-align: inherit;
            }

            :host([display="title"]) ::slotted(*), :host([display="title"]) {
                font-family: ${variable('font-family-heading')};
                font-size: ${variable('heading-size', variable('font-size-title'))}; /* Large font size */
                font-weight: ${variable('heading-weight', '400')};
                line-height: 1.2;
                letter-spacing: 0em;
            }
            
            /* Heading 1 */
            :host([display="h1"]) ::slotted(*), :host([display="h1"]) {
                font-family: ${variable('font-family-heading')};
                font-size: ${variable('heading-size', variable('font-size-xxl'))}; /* Large font size */
                font-weight: ${variable('heading-weight', '400')};
                line-height: 1.167;
                letter-spacing: -0.01562em;
            }
            
            /* Heading 2 */
            :host([display="h2"]) ::slotted(*), :host([display="h2"]) {
                font-family: ${variable('font-family-heading')};
                font-size: ${variable('heading-size', variable('font-size-xl'))}; /* Extra-large font size */
                font-weight: ${variable('heading-weight', '300')};
                line-height: 1.2;
                letter-spacing: -0.00833em;
            }
            
            /* Heading 3 */
            :host([display="h3"]) ::slotted(*), :host([display="h3"]) {
                font-family: ${variable('font-family-heading')};
                font-size: ${variable('heading-size', variable('font-size-lg'))}; /* Large font size */
                font-weight: ${variable('heading-weight', '400')};
                line-height: 1.167;
                letter-spacing: 0em;
            }
            
            /* Heading 4 */
            :host([display="h4"]) ::slotted(*), :host([display="h4"]) {
                font-family: ${variable('font-family-heading')};
                font-size: ${variable('heading-size', variable('font-size-md'))}; /* Medium font size */
                font-weight: ${variable('heading-weight', '400')};
                line-height: 1.235;
                letter-spacing: 0.00735em;
            }
            
            /* Heading 5 */
            :host([display="h5"]) ::slotted(*), :host([display="h5"]) {
                font-family: ${variable('font-family-heading')};
                font-size: ${variable('heading-size', variable('font-size-sm'))}; /* Small font size */
                font-weight: ${variable('heading-weight', '400')};
                line-height: 1.334;
                letter-spacing: 0em;
            }
            
            /* Heading 6 */
            :host([display="h6"]) ::slotted(*), :host([display="h6"]) {
                font-family: ${variable('font-family-heading')};
                font-size: ${variable('heading-size', variable('font-size-xs'))}; /* Small font size */
                font-weight: ${variable('heading-weight', '500')};
                line-height: 1.6;
                letter-spacing: 0.0075em;
            }
            
            /* Subtitle 1 */
            :host([display="subtitle1"]) ::slotted(*), :host([display="subtitle1"]) {
                font-family: ${variable('font-family-default')};
                font-size: ${variable('font-size-md')}; /* Medium font size */
                font-weight: 400;
                line-height: 1.75;
                letter-spacing: 0.00938em;
            }
            
            /* Subtitle 2 */
            :host([display="subtitle2"]) ::slotted(*), :host([display="subtitle2"]) {
                font-family: ${variable('font-family-default')};
                font-size: ${variable('font-size-sm')}; /* Small font size */
                font-weight: 500;
                line-height: 1.57;
                letter-spacing: 0.00714em;
            }
            
            /* Body 1 */
            :host([display="body1"]) ::slotted(*), :host([display="body1"]) {
                font-family: ${variable('font-family-default')};
                font-size: ${variable('font-size-default')}; /* Medium font size */
                font-weight: 400;
                line-height: 1.5;
                letter-spacing: 0.00938em;
            }
            
            /* Body 2 */
            :host([display="body2"]) ::slotted(*), :host([display="body2"]) {
                font-family: ${variable('font-family-default')};
                font-size: ${variable('font-size-sm')}; /* Small font size */
                font-weight: 400;
                line-height: 1.43;
                letter-spacing: 0.01071em;
            }
            
            /* Button */
            :host([display="button"]) ::slotted(*), :host([display="button"]) {
                font-family: ${variable('font-family-default')};
                font-size: ${variable('button-font-size', variable('font-size-sm'))}; /* Small font size */
                font-weight: ${variable('button-font-weight', '500')};
                line-height: 1.75;
                letter-spacing: ${variable('button-letter-spacing', '0.02857em')};
                text-transform: ${variable('button-text-transform', 'uppercase')};
            }
            
            /* Caption */
            :host([display="caption"]) ::slotted(*), :host([display="caption"]) {
                font-family: ${variable('font-family-default')};
                font-size: ${variable('font-size-sm')}; /* Extra-small font size */
                font-weight: 400;
                line-height: 1.66;
                letter-spacing: 0.03333em;
            }
            
            /* Overline */
            :host([display="overline"]) ::slotted(*), :host([display="overline"]) {
                font-family: ${variable('font-family-default')};
                font-size: ${variable('font-size-xs')}; /* Extra-small font size */
                font-weight: 400;
                line-height: 2.66;
                letter-spacing: 0.08333em;
                text-transform: uppercase;
            }
        `;
        this.shadow.appendChild(style);

        const slot = document.createElement('slot');

        this.shadow.appendChild(slot);
    }

    set display(display: Display) {
        this.setAttribute('display', display);
    }

    get display() {
        return (this.getAttribute('display') as Display) || '';
    }

    static get observedAttributes() {
        return ['display'];
    }
}

register('typography', Typography);

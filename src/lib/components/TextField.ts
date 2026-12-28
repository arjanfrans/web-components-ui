import { register, variable } from '../framework/register';
import { stretchStyle } from './styles/stretch.ts';

type TextFieldType = 'text' | 'search' | 'email' | 'password' | 'number' | 'url' | 'tel';

export class TextField extends HTMLElement {
    static formAssociated = true;

    private readonly internals: ElementInternals;
    private readonly inputElement: HTMLInputElement;
    private readonly labelElement: HTMLLabelElement;

    constructor() {
        super();
        this.internals = this.attachInternals();

        const shadow = this.attachShadow({ mode: 'open', delegatesFocus: true });
        const style = document.createElement('style');

        style.textContent = `
      :host {
        display: inline-flex;
        width: max-content;
      }

      ${stretchStyle()}

      :host([disabled]) {
        opacity: 0.5;
      }

      label {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: ${variable('spacing-xs')};
        width: 100%;
        font-family: ${variable('font-family-default')};
        font-size: ${variable('font-size-sm')};
        color: var(--semantic-text-default);
      }

      .label {
        display: ${variable('field-label-display', 'contents')};
        position: absolute;
        inset-inline-start: 16px;
        max-width: calc(100% - 32px);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: ${variable('field-label-white-space', 'inherit')};
        pointer-events: ${variable('field-label-pointer-events', 'inherit')};
        color: ${variable('field-label-color', 'inherit')};
        font-size: ${variable('field-label-font-size', variable('font-size-sm'))};
        line-height: ${variable('field-label-line-height', 'inherit')};
        transform: translateY(16px);
        transform-origin: 0 0;
        transition: ${variable('field-label-transition', 'none')};
      }

      label:is(:focus-within, .has-value) .label {
        transform: translateY(8px) scale(0.75);
      }

      label:focus-within .label {
        color: ${variable('field-label-focus-color', 'inherit')};
      }

      input {
        box-sizing: border-box;
        width: 100%;
        height: ${variable('field-height', '2em')};
        padding-block: 1px;
        padding-inline: ${variable('field-padding-inline', variable('spacing-sm'))};
        border: 1px solid rgba(var(--semantic-text-default_rgb), 0.4);
        border-width: ${variable('field-border-width', '1px')};
        border-radius: ${variable('field-radius', variable('border-xs'))};
        background: ${variable('field-background', 'var(--semantic-background-default)')};
        color: var(--semantic-text-default);
        font-family: ${variable('font-family-default')};
        font-size: ${variable('font-size-default')};
        transition: border-color 0.2s;
      }

      .has-label input {
        padding-block: ${variable('field-labelled-padding-block', '1px')};
      }

      .has-label:not(:focus-within) input::placeholder {
        opacity: ${variable('field-resting-placeholder-opacity', 'revert')};
      }

      input::placeholder {
        color: rgba(var(--semantic-text-default_rgb), 0.6);
      }

      input:hover:not(:disabled) {
        border-color: var(--semantic-stroke-hover);
      }

      input:focus-visible {
        outline: none;
        border-color: var(--semantic-stroke-highlight);
        box-shadow: ${variable('field-focus-shadow', '0 0 0 1px var(--semantic-stroke-highlight)')};
      }

      input:disabled {
        cursor: not-allowed;
        background: rgba(var(--semantic-background-inverted_rgb), 0.05);
      }
    `;

        this.labelElement = document.createElement('label');

        const labelText = document.createElement('span');
        const labelSlot = document.createElement('slot');

        labelText.className = 'label';
        labelSlot.name = 'label';
        labelSlot.addEventListener('slotchange', () => {
            this.labelElement.classList.toggle('has-label', labelSlot.assignedNodes().length > 0);
        });
        labelText.append(labelSlot);

        this.inputElement = document.createElement('input');
        this.labelElement.append(labelText, this.inputElement);
        shadow.append(style, this.labelElement);

        this.inputElement.addEventListener('input', this.handleInput);
        this.inputElement.addEventListener('change', this.handleChange);
    }

    static get observedAttributes() {
        return [
            'type',
            'value',
            'placeholder',
            'disabled',
            'readonly',
            'required',
            'maxlength',
            'name',
            'autocomplete',
        ];
    }

    connectedCallback() {
        this.syncFormValue();
    }

    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
        if (oldValue === newValue) {
            return;
        }

        if (name === 'value') {
            this.inputElement.value = newValue ?? '';
            this.syncFormValue();
        } else if (name === 'name') {
            return;
        } else if (newValue === null) {
            this.inputElement.removeAttribute(name);
        } else {
            this.inputElement.setAttribute(name, newValue);
        }

        if (name === 'required' || name === 'maxlength') {
            this.syncFormValue();
        }
    }

    formResetCallback() {
        this.inputElement.value = this.getAttribute('value') ?? '';
        this.syncFormValue();
    }

    formDisabledCallback(disabled: boolean) {
        this.inputElement.disabled = disabled;
    }

    private handleInput = () => {
        this.syncFormValue();
    };

    private handleChange = () => {
        this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    };

    private syncFormValue() {
        this.labelElement.classList.toggle('has-value', this.inputElement.value !== '');
        this.internals.setFormValue(this.inputElement.value);
        this.internals.setValidity(this.inputElement.validity, this.inputElement.validationMessage, this.inputElement);
    }

    get value(): string {
        return this.inputElement.value;
    }

    set value(value: string) {
        this.inputElement.value = value;
        this.syncFormValue();
    }

    get type(): TextFieldType {
        return (this.getAttribute('type') as TextFieldType) || 'text';
    }

    set type(value: TextFieldType) {
        this.setAttribute('type', value);
    }

    get disabled(): boolean {
        return this.hasAttribute('disabled');
    }

    set disabled(value: boolean) {
        this.toggleAttribute('disabled', value);
    }

    get form(): HTMLFormElement | null {
        return this.internals.form;
    }

    get validity(): ValidityState {
        return this.internals.validity;
    }

    checkValidity(): boolean {
        return this.internals.checkValidity();
    }

    reportValidity(): boolean {
        return this.internals.reportValidity();
    }

    select() {
        this.inputElement.select();
    }
}

register('text-field', TextField);

import { register, variable } from '../framework/register';
import { isTouchPlatform } from '../framework/platform';
import { Typography } from './Typography';

const DRAG_THRESHOLD = 3;

interface KnobDrag {
    pointerId: number;
    startX: number;
    startLeft: number;
    minLeft: number;
    maxLeft: number;
    moved: boolean;
}

export class Switch extends HTMLElement {
    private readonly toggleSwitch: HTMLDivElement;
    private readonly switchKnob: HTMLDivElement;
    private readonly inputElement: HTMLInputElement;
    private readonly labelElement: Typography;
    private drag?: KnobDrag;
    private ignoreNextClick = false;

    constructor() {
        super();
        // Attach the shadow root
        const shadow = this.attachShadow({ mode: 'open' });

        // Create a style element
        const style = document.createElement('style');

        style.textContent = `
            :host {
                display: inline-flex;
                align-items: ${variable('switch-align', 'flex-start')};
            }

            .toggle-switch {
                --width: ${variable('switch-width', '42px')};
                --height: ${variable('switch-height', '24px')};
                --inset: ${variable('switch-inset', '2px')};
                --unchecked-size: ${variable('switch-knob-size', '20px')};
                --checked-size: ${variable('switch-knob-size-checked', '20px')};
                --knob-size: var(--unchecked-size);
                width: var(--width);
                height: var(--height);
                touch-action: ${variable('switch-touch-action', 'auto')};
                background-color: ${variable('switch-track-color', 'var(--semantic-stroke-default)')};
                box-shadow: ${variable('switch-track-outline', 'none')};
                border-radius: calc(var(--height) / 2);
                position: relative;
                transition: background-color 0.2s;
                flex-shrink: 0;
                cursor: pointer;
            }

            .switch-knob {
                width: var(--knob-size);
                height: var(--knob-size);
                background-color: ${variable('switch-knob-color', 'var(--semantic-background-default)')};
                box-shadow: ${variable('switch-knob-shadow', 'none')};
                border-radius: ${variable('border-sm')};
                position: absolute;
                top: calc((var(--height) - var(--knob-size)) / 2);
                left: calc(var(--inset) + (var(--checked-size) - var(--unchecked-size)) / 2);
                transition: ${variable('switch-knob-transition', 'left 0.2s')};
            }

            :host([checked]) .toggle-switch {
                --knob-size: var(--checked-size);
                background-color: var(--semantic-stroke-highlight);
                box-shadow: none;
            }

            :host([checked]) .switch-knob {
                left: calc(var(--width) - var(--checked-size) - var(--inset));
                background-color: ${variable('switch-knob-color-checked', variable('switch-knob-color', 'var(--semantic-background-default)'))};
            }

            .switch-knob.dragging {
                transition: none;
            }

            .toggle-switch:focus-visible {
                outline: 2px solid var(--semantic-stroke-highlight);
                outline-offset: 2px;
            }

            :host([disabled]) .toggle-switch {
                cursor: not-allowed;
                opacity: 0.6;
            }

            input {
                display: none;
            }

            .label {
                margin-left: ${variable('spacing-sm')};
                cursor: auto;
            }

            .required-asterisk::after {
                content: " *";
                color: red; /* Optional: To highlight the asterisk */
            }
        `;

        // Append the style to the shadow root
        shadow.appendChild(style);

        // Create the hidden checkbox input element
        this.inputElement = document.createElement('input');
        this.inputElement.type = 'checkbox';
        shadow.appendChild(this.inputElement);

        // Create the toggle switch container
        this.toggleSwitch = document.createElement('div');
        this.toggleSwitch.classList.add('toggle-switch');
        this.toggleSwitch.setAttribute('role', 'switch');
        shadow.appendChild(this.toggleSwitch);

        // Create the switch knob
        this.switchKnob = document.createElement('div');
        this.switchKnob.classList.add('switch-knob');
        this.toggleSwitch.appendChild(this.switchKnob);

        // Create the label element
        this.labelElement = new Typography();
        this.labelElement.display = 'body1';
        this.labelElement.classList.add('label');

        shadow.appendChild(this.labelElement);

        // Add click event listener to the toggle switch
        this.toggleSwitch.addEventListener('click', () => {
            if (this.ignoreNextClick) {
                this.ignoreNextClick = false;

                return;
            }

            if (!this.disabled) {
                this.toggle();
            }
        });

        this.toggleSwitch.addEventListener('keydown', this.handleKeyDown);
        this.toggleSwitch.addEventListener('pointerdown', this.handleDragStart);
        this.toggleSwitch.addEventListener('pointermove', this.handleDragMove);
        this.toggleSwitch.addEventListener('pointerup', this.handleDragEnd);
        this.toggleSwitch.addEventListener('pointercancel', this.handleDragCancel);

        // Initialize attributes
        if (!this.hasAttribute('checked')) {
            this.checked = false;
        }

        if (!this.hasAttribute('disabled')) {
            this.disabled = false;
        }

        this.updateAccessibility();

        // Set initial content for the label
        this.updateLabel();
    }

    static get observedAttributes() {
        return ['checked', 'disabled', 'name', 'value', 'required', 'label'];
    }

    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
        if (name === 'checked' && oldValue !== newValue) {
            this.updateCheckedState();
        } else if (name === 'disabled' && oldValue !== newValue) {
            this.updateDisabledState();
        } else if (name === 'name' && oldValue !== newValue) {
            this.inputElement.name = newValue || '';
        } else if (name === 'value' && oldValue !== newValue) {
            this.inputElement.value = newValue || '';
        } else if (name === 'required' && oldValue !== newValue) {
            this.inputElement.required = newValue !== null;
            this.updateLabel(); // Update the label when required attribute changes
        } else if (name === 'label' && oldValue !== newValue) {
            this.updateLabel();
        }
    }

    private handleKeyDown = (event: KeyboardEvent) => {
        if (event.key !== ' ') {
            return;
        }

        event.preventDefault();

        if (!this.disabled && !event.repeat) {
            this.toggle();
        }
    };

    private updateAccessibility() {
        this.toggleSwitch.tabIndex = this.disabled ? -1 : 0;
        this.toggleSwitch.setAttribute('aria-checked', String(this.checked));
        this.toggleSwitch.setAttribute('aria-disabled', String(this.disabled));
        this.toggleSwitch.setAttribute('aria-required', String(this.required));
        this.toggleSwitch.setAttribute('aria-label', this.label);
    }

    private toggle() {
        this.checked = !this.checked;
        this.dispatchEvent(new Event('change'));
    }

    private handleDragStart = (event: PointerEvent) => {
        this.ignoreNextClick = false;

        if (this.disabled || !event.isPrimary || !isTouchPlatform(this)) {
            return;
        }

        const startLeft = this.switchKnob.offsetLeft;
        const oppositeLeft = this.toggleSwitch.clientWidth - startLeft - this.switchKnob.offsetWidth;

        this.drag = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startLeft,
            minLeft: Math.min(startLeft, oppositeLeft),
            maxLeft: Math.max(startLeft, oppositeLeft),
            moved: false,
        };
        this.toggleSwitch.setPointerCapture(event.pointerId);
    };

    private handleDragMove = (event: PointerEvent) => {
        if (!this.drag || event.pointerId !== this.drag.pointerId) {
            return;
        }

        const distance = event.clientX - this.drag.startX;

        if (!this.drag.moved && Math.abs(distance) < DRAG_THRESHOLD) {
            return;
        }

        const left = Math.min(this.drag.maxLeft, Math.max(this.drag.minLeft, this.drag.startLeft + distance));

        this.drag.moved = true;
        this.switchKnob.classList.add('dragging');
        this.switchKnob.style.left = `${left}px`;
    };

    private handleDragEnd = (event: PointerEvent) => {
        if (!this.drag || event.pointerId !== this.drag.pointerId) {
            return;
        }

        const { moved } = this.drag;
        const knobCenter = this.switchKnob.offsetLeft + this.switchKnob.offsetWidth / 2;
        const droppedChecked = knobCenter > this.toggleSwitch.clientWidth / 2;

        this.resetDrag();

        if (!moved) {
            return;
        }

        this.ignoreNextClick = true;

        if (droppedChecked !== this.checked) {
            this.toggle();
        }
    };

    private handleDragCancel = () => this.resetDrag();

    private resetDrag() {
        this.drag = undefined;
        this.switchKnob.classList.remove('dragging');
        this.switchKnob.style.left = '';
    }

    private updateCheckedState() {
        this.inputElement.checked = this.checked;
        if (this.checked) {
            this.setAttribute('checked', '');
        } else {
            this.removeAttribute('checked');
        }

        this.updateAccessibility();
    }

    private updateDisabledState() {
        this.inputElement.disabled = this.disabled;
        if (this.disabled) {
            this.setAttribute('disabled', '');
        } else {
            this.removeAttribute('disabled');
        }

        this.updateAccessibility();
    }

    private updateLabel() {
        this.updateAccessibility();
        this.labelElement.textContent = this.label;
        if (this.required) {
            this.labelElement.classList.add('required-asterisk');
        } else {
            this.labelElement.classList.remove('required-asterisk');
        }
    }

    set checked(value: boolean) {
        if (value) {
            this.setAttribute('checked', '');
        } else {
            this.removeAttribute('checked');
        }
    }

    get checked() {
        return this.hasAttribute('checked');
    }

    set disabled(value: boolean) {
        if (value) {
            this.setAttribute('disabled', '');
        } else {
            this.removeAttribute('disabled');
        }
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set name(value: string) {
        this.setAttribute('name', value);
    }

    get name() {
        return this.getAttribute('name') || '';
    }

    set value(value: string) {
        this.setAttribute('value', value);
    }

    get value() {
        return this.getAttribute('value') || '';
    }

    set required(value: boolean) {
        if (value) {
            this.setAttribute('required', '');
        } else {
            this.removeAttribute('required');
        }
    }

    get required() {
        return this.hasAttribute('required');
    }

    set label(value: string) {
        this.setAttribute('label', value);
    }

    get label() {
        return this.getAttribute('label') || '';
    }

    // Provide form-like behavior by returning the input element
    get form() {
        return this.inputElement.form;
    }

    // Required for form submission
    get validity() {
        return this.inputElement.validity;
    }

    get validationMessage() {
        return this.inputElement.validationMessage;
    }

    checkValidity() {
        return this.inputElement.checkValidity();
    }

    reportValidity() {
        return this.inputElement.reportValidity();
    }

    // Support setting focus on the component
    focus() {
        this.toggleSwitch.focus();
    }
}

register('switch', Switch);

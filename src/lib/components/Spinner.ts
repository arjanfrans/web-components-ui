import { register, variable } from '../framework/register';

type SpinnerSize = 'small' | 'large';

const SPOKE_COUNT = 8;
const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

export class Spinner extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const style = document.createElement('style');

        style.textContent = `
            :host {
                display: inline-block;
                width: ${variable('spinner-size', '50px')};
                height: ${variable('spinner-size', '50px')};
                overflow: hidden;
            }

            :host([size="small"]) {
                width: ${variable('spinner-size-small', '30px')};
                height: ${variable('spinner-size-small', '30px')};
            }

            :host([size="large"]) {
                width: ${variable('spinner-size-large', '70px')};
                height: ${variable('spinner-size-large', '70px')};
            }

            svg {
                width: 100%;
                height: 100%;
                animation: rotate ${variable('spinner-rotate-duration', '2s')} linear infinite;
            }

            .spokes {
                display: ${variable('spinner-spokes-display', 'none')};
                stroke: var(--semantic-text-default);
                stroke-width: 5;
                stroke-linecap: round;
            }

            .spokes line {
                opacity: 0.15;
                animation: fade-spoke 0.8s linear infinite;
            }

            @keyframes fade-spoke {
                from {
                    opacity: 0.6;
                }
            }

            circle {
                display: ${variable('spinner-ring-display', 'inline')};
                fill: none;
                stroke-width: 4;
                stroke: var(--semantic-stroke-highlight);
                stroke-dasharray: 150, 200;
                stroke-dashoffset: 0;
                animation: dash 1.5s ease-in-out infinite;
            }

            @keyframes rotate {
                100% {
                    transform: rotate(360deg);
                }
            }

            @keyframes dash {
                0% {
                    stroke-dasharray: 1, 200;
                    stroke-dashoffset: 0;
                }
                50% {
                    stroke-dasharray: 100, 200;
                    stroke-dashoffset: -50;
                }
                100% {
                    stroke-dasharray: 1, 200;
                    stroke-dashoffset: -150;
                }
            }
        `;

        const svg = document.createElementNS(SVG_NAMESPACE, 'svg');

        svg.setAttribute('viewBox', '0 0 50 50');

        const circle = document.createElementNS(SVG_NAMESPACE, 'circle');

        circle.setAttribute('cx', '25');
        circle.setAttribute('cy', '25');
        circle.setAttribute('r', '20');

        svg.append(circle, this.createSpokes());
        shadow.appendChild(style);
        shadow.appendChild(svg);
    }

    private createSpokes(): SVGGElement {
        const spokes = document.createElementNS(SVG_NAMESPACE, 'g');

        spokes.setAttribute('class', 'spokes');

        for (let index = 0; index < SPOKE_COUNT; index++) {
            const spoke = document.createElementNS(SVG_NAMESPACE, 'line');

            spoke.setAttribute('x1', '25');
            spoke.setAttribute('x2', '25');
            spoke.setAttribute('y1', '5');
            spoke.setAttribute('y2', '14');
            spoke.setAttribute('transform', `rotate(${(index * 360) / SPOKE_COUNT} 25 25)`);
            spoke.style.animationDelay = `${(index / SPOKE_COUNT - 1) * 0.8}s`;
            spokes.append(spoke);
        }

        return spokes;
    }

    static get observedAttributes() {
        return ['size', 'color'];
    }

    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
        if (name === 'size' && oldValue !== newValue) {
            this.updateSize();
        }

        if (name === 'color' && oldValue !== newValue) {
            this.updateColor();
        }
    }

    private updateSize() {
        this.setAttribute('size', this.size);
    }

    private updateColor() {
        this.style.setProperty('--spinner-color', this.color);
    }

    set size(value: SpinnerSize) {
        this.setAttribute('size', value);
    }

    get size(): SpinnerSize {
        return (this.getAttribute('size') as SpinnerSize) || 'small';
    }

    set color(value: string) {
        this.setAttribute('color', value);
    }

    get color(): string {
        return this.getAttribute('color') || '#000';
    }
}

register('spinner', Spinner);

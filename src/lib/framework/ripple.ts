import { Platform } from '../components/variables/Platform.ts';
import { getPlatform, prefersReducedMotion } from './platform.ts';

const RIPPLE_DURATION = 450;

export function createRippleLayer(trigger: HTMLElement): HTMLSpanElement {
    const layer = document.createElement('span');

    Object.assign(layer.style, {
        position: 'absolute',
        inset: '0',
        overflow: 'hidden',
        borderRadius: 'inherit',
        pointerEvents: 'none',
    });

    trigger.addEventListener('pointerdown', (event) => {
        if (getPlatform(trigger) === Platform.ANDROID) {
            showRipple(layer, event);
        }
    });

    return layer;
}

function showRipple(container: HTMLElement, event: PointerEvent): void {
    if (prefersReducedMotion()) {
        return;
    }

    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const radius = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));
    const ripple = document.createElement('span');

    Object.assign(ripple.style, {
        position: 'absolute',
        left: `${x - radius}px`,
        top: `${y - radius}px`,
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
        borderRadius: '50%',
        backgroundColor: 'currentColor',
    });

    container.append(ripple);

    const animation = ripple.animate(
        [
            { transform: 'scale(0.2)', opacity: 0.2 },
            { transform: 'scale(1)', opacity: 0.16, offset: 0.6 },
            { transform: 'scale(1)', opacity: 0 },
        ],
        { duration: RIPPLE_DURATION, easing: 'ease-out' },
    );

    animation.onfinish = () => ripple.remove();
    animation.oncancel = () => ripple.remove();
}

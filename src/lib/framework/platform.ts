import { Breakpoint } from '../components/variables/Breakpoint.ts';
import { Platform } from '../components/variables/Platform.ts';
import { getPrefix, variable } from './register.ts';

type ResolvedPlatform = Exclude<Platform, Platform.AUTO>;
type Variables = Record<string, string>;

const systemFonts = {
    fontFamilyDefault: 'system-ui, sans-serif',
    fontFamilyHeading: 'system-ui, sans-serif',
};

const platformDefaults: Record<ResolvedPlatform, Record<string, string>> = {
    [Platform.DEFAULT]: {},
    [Platform.IOS]: {
        ...systemFonts,
        fontSizeTitle: '2.125rem',
        fontSizeXxl: '1.75rem',
        fontSizeXl: '1.375rem',
        fontSizeLg: '1.25rem',
        fontSizeMd: '1.0625rem',
        fontSizeDefault: '1.0625rem',
        fontSizeSm: '0.9375rem',
        fontSizeXs: '0.8125rem',
        appBarHeight: '44px',
        bottomNavigationHeight: '50px',
        bottomNavigationOffset: 'env(safe-area-inset-bottom, 0px)',
    },
    [Platform.ANDROID]: {
        ...systemFonts,
        fontSizeTitle: '2.8125rem',
        fontSizeSm: '0.875rem',
        fontSizeXs: '0.75rem',
        bottomNavigationHeight: '80px',
        bottomNavigationOffset: 'env(safe-area-inset-bottom, 0px)',
    },
    [Platform.DESKTOP]: {
        ...systemFonts,
        fontSizeTitle: '2.5rem',
        fontSizeXxl: '1.75rem',
        fontSizeXl: '1.375rem',
        fontSizeLg: '1.125rem',
        fontSizeMd: '1rem',
        fontSizeDefault: '0.9375rem',
        fontSizeSm: '0.875rem',
        fontSizeXs: '0.75rem',
        appBarHeight: '48px',
    },
};

function iconMask(path: string, attributes: string): string {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' ${attributes}><path d='${path}'/></svg>`;

    return `url("data:image/svg+xml,${encodeURIComponent(svg)}") center / contain no-repeat`;
}

const strokedIcon = "fill='none' stroke='black' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'";

const selectIconVariables: Variables = {
    'select-icon-content': '""',
    'select-icon-height': '100%',
    'select-icon-padding': '0',
    'select-icon-background': 'currentColor',
    'select-font-family': 'inherit',
};

const stableHoverVariables: Variables = {
    'button-hover-background': 'var(--semantic-background-highlight)',
    'button-hover-tint': 'transparent',
    'button-hover-stroke': 'var(--semantic-stroke-highlight)',
    'button-hover-text': 'var(--semantic-text-highlight)',
    'button-hover-shadow': 'none',
};

const platformVariables: Record<ResolvedPlatform, Variables> = {
    [Platform.DEFAULT]: {},
    [Platform.IOS]: {
        ...selectIconVariables,
        ...stableHoverVariables,
        'app-bar-neutral-background': 'rgba(var(--semantic-background-default_rgb), 0.8)',
        'bottom-navigation-background': 'rgba(var(--semantic-background-default_rgb), 0.8)',
        'bottom-navigation-border': '0.5px solid rgba(var(--semantic-text-default_rgb), 0.3)',
        'bar-backdrop-filter': 'blur(20px) saturate(180%)',
        'button-radius': '12px',
        'button-min-height': '44px',
        'button-active-opacity': '0.5',
        'field-radius': '10px',
        'snackbar-radius': '14px',
        'badge-radius': '999px',
        'switch-width': '51px',
        'switch-height': '31px',
        'switch-knob-size': '27px',
        'switch-knob-size-checked': '27px',
        'switch-knob-color': '#ffffff',
        'switch-knob-shadow': '0 3px 8px rgba(0, 0, 0, 0.15), 0 1px 1px rgba(0, 0, 0, 0.16)',
        'switch-knob-transition': 'left 0.25s cubic-bezier(0.32, 0.72, 0, 1)',
        'switch-align': 'center',
        'switch-touch-action': 'pan-y',
        'dialog-radius': '14px',
        'dialog-shadow': '0 10px 40px rgba(0, 0, 0, 0.2)',
        'dialog-enter-duration': '400ms',
        'dialog-enter-easing': 'cubic-bezier(0.32, 0.72, 0, 1)',
        'dialog-enter-transform': 'scale(1.08)',
        'dialog-enter-opacity': '0',
        'heading-weight': '600',
        'button-font-size': '1.0625rem',
        'button-font-weight': '600',
        'button-letter-spacing': '0',
        'button-text-transform': 'none',
        'tabs-box-sizing': 'border-box',
        'tabs-border': 'none',
        'tabs-radius': '9px',
        'tabs-background': 'rgba(var(--semantic-text-default_rgb), 0.1)',
        'tabs-padding': '2px',
        'tabs-margin': '8px',
        'tabs-width': 'auto',
        'tab-padding': '5px 10px',
        'tab-font-size': '0.8125rem',
        'tab-active-weight': '600',
        'tab-hover-background': 'transparent',
        'tab-indicator-inset': '2px',
        'tab-indicator-height': 'calc(100% - 4px)',
        'tab-radius': '7px',
        'tab-indicator-radius': '7px',
        'tab-indicator-background': 'var(--semantic-background-elevated)',
        'tab-indicator-shadow': '0 3px 8px rgba(0, 0, 0, 0.12), 0 1px 1px rgba(0, 0, 0, 0.08)',
        'bottom-navigation-padding': '0px',
        'bottom-navigation-action-gap': '2px',
        'bottom-navigation-action-padding': '4px',
        'bottom-navigation-icon-height': '26px',
        'bottom-navigation-label-size': '0.625rem',
        'bottom-navigation-label-weight': '500',
        'bottom-navigation-hover-color': 'currentColor',
        'app-bar-padding-block': '0px',
        'app-bar-title-size': '1.0625rem',
        'app-bar-title-weight': '600',
        'app-bar-title-align': 'center',
        'app-bar-shadow': '0 0.5px 0 rgba(var(--semantic-text-default_rgb), 0.3)',
        'list-width': '100%',
        'list-item-padding': '11px 16px 11px 0',
        'list-item-inset': '16px',
        'list-item-separator': '1px solid var(--semantic-stroke-light)',
        'list-item-active-background': 'rgba(var(--semantic-text-default_rgb), 0.1)',
        'checkbox-size': '22px',
        'checkbox-border-width': '1.5px',
        'checkbox-radius': '6px',
        'checkbox-mark-size': '12px',
        'radio-size': '22px',
        'radio-border-width': '1.5px',
        'radio-dot-size': '8px',
        'radio-transform': 'translateY(-1.5px)',
        'select-height': '36px',
        'select-radius': '10px',
        'chip-radius': '999px',
        'chip-hover-color': 'currentColor',
        'chip-hover-background': 'transparent',
        'card-border': 'none',
        'card-radius': '12px',
        'card-shadow': '0 0 0 1px rgba(var(--semantic-text-default_rgb), 0.08)',
        'snackbar-padding': '14px 16px',
        'snackbar-shadow': '0 8px 24px rgba(0, 0, 0, 0.2)',
        'snackbar-enter-duration': '400ms',
        'snackbar-enter-transform': 'translateY(24px)',
        'tooltip-radius': '8px',
        'tooltip-padding': '6px 10px',
        'tooltip-font-size': '0.8125rem',
        'select-icon-width': '14px',
        'select-icon-offset': '10px',
        'select-icon-mask': iconMask('M7 9l5-5 5 5M7 15l5 5 5-5', strokedIcon),
        'field-height': '44px',
        'field-padding-inline': '12px',
        'field-border-width': '0',
        'field-background': 'rgba(var(--semantic-text-default_rgb), 0.07)',
        'field-focus-shadow': 'none',
        'spinner-size': '28px',
        'spinner-size-small': '20px',
        'spinner-size-large': '37px',
        'spinner-rotate-duration': '0s',
        'spinner-ring-display': 'none',
        'spinner-spokes-display': 'inline',
        'nav-button-box-sizing': 'border-box',
        'nav-button-min-height': '44px',
        'nav-button-padding': '10px 16px',
        'nav-button-border': '1px solid var(--semantic-stroke-light)',
        'nav-button-hover-background': 'transparent',
        'nav-button-active-background': 'rgba(var(--semantic-text-default_rgb), 0.1)',
        'nav-button-icon-fill': 'none',
        'nav-button-icon-stroke': 'rgba(var(--semantic-text-default_rgb), 0.3)',
        'nav-button-back-icon-stroke': 'var(--semantic-stroke-highlight)',
        'app-list-background': 'rgba(var(--semantic-text-default_rgb), 0.05)',
        'app-list-radius': '12px',
        'app-list-row-min-height': '44px',
        'app-list-row-padding': '10px 16px',
        'app-list-separator-inset': '16px',
    },
    [Platform.ANDROID]: {
        ...selectIconVariables,
        ...stableHoverVariables,
        'bottom-navigation-background':
            'color-mix(in srgb, var(--semantic-background-highlight) 8%, var(--semantic-background-default))',
        'bottom-navigation-border': 'none',
        'button-radius': '999px',
        'button-min-height': '40px',
        'field-radius': '4px',
        'snackbar-radius': '4px',
        'badge-radius': '999px',
        'switch-width': '52px',
        'switch-height': '32px',
        'switch-inset': '4px',
        'switch-knob-size': '16px',
        'switch-knob-size-checked': '24px',
        'switch-knob-transition': 'left 0.2s, top 0.2s, width 0.2s, height 0.2s',
        'switch-align': 'center',
        'switch-touch-action': 'pan-y',
        'dialog-radius': '28px',
        'dialog-shadow': '0 4px 8px 3px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.3)',
        'dialog-enter-duration': '300ms',
        'dialog-enter-easing': 'cubic-bezier(0.05, 0.7, 0.1, 1)',
        'dialog-enter-transform': 'translateY(-24px)',
        'dialog-enter-opacity': '0',
        'button-font-size': '0.875rem',
        'button-letter-spacing': '0.00625em',
        'button-text-transform': 'none',
        'tab-padding': '14px 16px',
        'tab-font-size': '0.875rem',
        'tab-active-weight': '500',
        'tab-active-color': 'var(--semantic-text-highlight)',
        'tab-hover-background': 'transparent',
        'tab-indicator-height': '3px',
        'tab-indicator-radius': '3px 3px 0 0',
        'bottom-navigation-padding': '0px',
        'bottom-navigation-action-gap': '4px',
        'bottom-navigation-action-padding': '4px',
        'bottom-navigation-icon-width': '64px',
        'bottom-navigation-icon-height': '32px',
        'bottom-navigation-icon-padding': '4px',
        'bottom-navigation-icon-radius': '16px',
        'bottom-navigation-indicator-background': 'rgba(var(--semantic-background-highlight_rgb), 0.16)',
        'bottom-navigation-label-size': '0.75rem',
        'bottom-navigation-label-weight': '500',
        'bottom-navigation-hover-color': 'currentColor',
        'app-bar-padding-block': '0px',
        'app-bar-title-size': '1.375rem',
        'app-bar-title-weight': '400',
        'app-bar-title-align': 'flex-start',
        'app-bar-shadow': 'none',
        'list-width': '100%',
        'list-item-padding': '16px',
        'list-item-active-background': 'rgba(var(--semantic-text-default_rgb), 0.1)',
        'checkbox-size': '18px',
        'checkbox-radius': '2px',
        'checkbox-mark-size': '12px',
        'radio-size': '20px',
        'radio-dot-size': '10px',
        'radio-dot-color': 'var(--semantic-background-highlight)',
        'radio-checked-background': 'transparent',
        'radio-transform': 'translateY(-1.5px)',
        'select-height': '56px',
        'select-radius': '4px 4px 0 0',
        'chip-radius': '8px',
        'chip-hover-color': 'currentColor',
        'chip-hover-background': 'transparent',
        'card-border': 'none',
        'card-radius': '12px',
        'card-shadow': '0 1px 2px rgba(0, 0, 0, 0.3), 0 1px 3px 1px rgba(0, 0, 0, 0.15)',
        'snackbar-padding': '14px 16px',
        'snackbar-shadow': '0 4px 8px 3px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.3)',
        'snackbar-enter-duration': '250ms',
        'snackbar-enter-transform': 'translateY(24px)',
        'tooltip-radius': '4px',
        'tooltip-padding': '4px 8px',
        'tooltip-font-size': '0.75rem',
        'switch-track-color': 'rgba(var(--semantic-text-default_rgb), 0.1)',
        'switch-track-outline': 'inset 0 0 0 2px rgba(var(--semantic-text-default_rgb), 0.5)',
        'switch-knob-color': 'rgba(var(--semantic-text-default_rgb), 0.55)',
        'switch-knob-color-checked': 'var(--semantic-background-default)',
        'select-icon-width': '24px',
        'select-icon-offset': '12px',
        'select-icon-mask': iconMask('M7 10l5 5 5-5z', ''),
        'select-shadow': 'inset 0 -1px 0 rgba(var(--semantic-text-default_rgb), 0.5)',
        'field-height': '56px',
        'field-padding-inline': '16px',
        'field-border-width': '0 0 1px',
        'field-background': 'rgba(var(--semantic-text-default_rgb), 0.07)',
        'field-focus-shadow': 'inset 0 -1px 0 var(--semantic-stroke-highlight)',
        'field-labelled-padding-block': '24px 8px',
        'field-resting-placeholder-opacity': '0',
        'field-label-display': 'block',
        'field-label-white-space': 'nowrap',
        'field-label-pointer-events': 'none',
        'field-label-color': 'rgba(var(--semantic-text-default_rgb), 0.7)',
        'field-label-focus-color': 'var(--semantic-text-highlight)',
        'field-label-font-size': '1rem',
        'field-label-line-height': '24px',
        'field-label-transition': 'transform 0.15s, color 0.15s',
        'spinner-size': '48px',
        'spinner-size-small': '24px',
        'spinner-size-large': '64px',
        'nav-button-box-sizing': 'border-box',
        'nav-button-min-height': '56px',
        'nav-button-padding': '8px 16px',
        'nav-button-border': '1px solid var(--semantic-stroke-light)',
        'nav-button-hover-background': 'transparent',
        'nav-button-active-background': 'transparent',
        'nav-button-icon-fill': 'none',
        'nav-button-icon-stroke': 'var(--semantic-text-default)',
        'nav-button-back-icon-stroke': 'var(--semantic-text-default)',
        'nav-button-forward-icon-display': 'none',
        'app-list-row-min-height': '56px',
        'app-list-row-padding': '8px 16px',
        'app-list-separator-height': '0',
    },
    [Platform.DESKTOP]: {
        ...selectIconVariables,
        'button-radius': '6px',
        'button-active-opacity': '0.85',
        'field-radius': '6px',
        'snackbar-radius': '8px',
        'badge-radius': '999px',
        'switch-width': '40px',
        'switch-height': '22px',
        'switch-knob-size': '18px',
        'switch-knob-size-checked': '18px',
        'switch-knob-shadow': '0 1px 2px rgba(0, 0, 0, 0.25)',
        'dialog-radius': '10px',
        'dialog-shadow': '0 16px 48px rgba(0, 0, 0, 0.3)',
        'dialog-enter-duration': '150ms',
        'dialog-enter-transform': 'scale(0.97)',
        'dialog-enter-opacity': '0',
        'heading-weight': '600',
        'button-font-size': '0.875rem',
        'button-letter-spacing': '0',
        'button-text-transform': 'none',
        'tab-padding': '8px 12px',
        'tab-font-size': '0.875rem',
        'tab-active-weight': '600',
        'bottom-navigation-icon-height': '28px',
        'bottom-navigation-label-size': '0.75rem',
        'bottom-navigation-label-weight': '500',
        'app-bar-padding-block': '0px',
        'app-bar-title-size': '0.9375rem',
        'app-bar-title-weight': '600',
        'list-item-padding': '6px 8px',
        'list-item-radius': '6px',
        'list-item-active-background': 'rgba(var(--semantic-text-default_rgb), 0.1)',
        'checkbox-size': '16px',
        'checkbox-border-width': '1px',
        'checkbox-radius': '4px',
        'checkbox-mark-size': '10px',
        'radio-size': '16px',
        'radio-border-width': '1px',
        'radio-dot-size': '6px',
        'radio-transform': 'translateY(-1.5px)',
        'select-height': '32px',
        'select-radius': '6px',
        'chip-radius': '6px',
        'card-radius': '8px',
        'snackbar-padding': '10px 14px',
        'snackbar-shadow': '0 8px 24px rgba(0, 0, 0, 0.25)',
        'snackbar-enter-duration': '150ms',
        'snackbar-enter-transform': 'translateY(8px)',
        'tooltip-radius': '4px',
        'tooltip-padding': '4px 8px',
        'tooltip-font-size': '0.75rem',
        'select-icon-width': '12px',
        'select-icon-offset': '10px',
        'select-icon-mask': iconMask('M5 9l7 7 7-7', strokedIcon),
        'field-height': '32px',
        'field-padding-inline': '10px',
        'spinner-size': '32px',
        'spinner-size-small': '16px',
        'spinner-size-large': '48px',
        'nav-button-box-sizing': 'border-box',
        'nav-button-min-height': '36px',
        'nav-button-padding': '6px 12px',
        'nav-button-radius': '6px',
        'nav-button-border': 'none',
        'nav-button-hover-background': 'rgba(var(--semantic-text-default_rgb), 0.05)',
        'nav-button-active-background': 'rgba(var(--semantic-text-default_rgb), 0.1)',
        'nav-button-icon-fill': 'none',
        'nav-button-icon-stroke': 'rgba(var(--semantic-text-default_rgb), 0.5)',
        'nav-button-back-icon-stroke': 'rgba(var(--semantic-text-default_rgb), 0.7)',
        'app-list-row-min-height': '36px',
        'app-list-row-padding': '6px 12px',
        'app-list-row-radius': '6px',
        'app-list-separator-height': '0',
    },
};

function bottomSheetVariables(radius: string): Variables {
    return {
        'dialog-width': '100%',
        'dialog-max-width': '100%',
        'dialog-margin': 'auto 0 0',
        'dialog-radius': `${radius} ${radius} 0 0`,
        'dialog-padding-bottom': 'env(safe-area-inset-bottom, 0px)',
        'dialog-enter-transform': 'translateY(100%)',
        'dialog-enter-opacity': '1',
        'dialog-grabber-display': 'block',
        'dialog-handle-touch-action': 'none',
    };
}

const phoneVariables: Record<ResolvedPlatform, Variables> = {
    [Platform.DEFAULT]: {},
    [Platform.IOS]: bottomSheetVariables('14px'),
    [Platform.ANDROID]: bottomSheetVariables('28px'),
    [Platform.DESKTOP]: {},
};

function toDeclarations(variables: Variables): string {
    return Object.entries(variables)
        .map(([name, value]) => `--${getPrefix()}-${name}: ${value};`)
        .join('\n');
}

export function detectPlatform(): ResolvedPlatform {
    const { userAgent, maxTouchPoints } = navigator;
    const isIPadWithDesktopUserAgent = /Macintosh/.test(userAgent) && maxTouchPoints > 1;

    if (/Android/.test(userAgent)) {
        return Platform.ANDROID;
    }

    if (/iPhone|iPad|iPod/.test(userAgent) || isIPadWithDesktopUserAgent) {
        return Platform.IOS;
    }

    return Platform.DESKTOP;
}

export function resolvePlatform(value: string | null): ResolvedPlatform {
    switch (value) {
        case Platform.AUTO:
            return detectPlatform();
        case Platform.IOS:
        case Platform.ANDROID:
        case Platform.DESKTOP:
            return value;
        default:
            return Platform.DEFAULT;
    }
}

export function getPlatformDefaults(platform: ResolvedPlatform): Record<string, string> {
    return platformDefaults[platform];
}

export function generatePlatformCSS(platform: ResolvedPlatform): string {
    if (platform === Platform.DEFAULT) {
        return '';
    }

    return `
      :host {
        color-scheme: light dark;
        --${getPrefix()}-nav-button-font-family: ${variable('font-family-default')};
        --${getPrefix()}-platform: ${platform};
        ${toDeclarations(platformVariables[platform])}
      }

      :host([theme='light']) {
        color-scheme: light;
      }

      :host([theme='dark']) {
        color-scheme: dark;
      }

      @media (max-width: ${Breakpoint.MD - 1}px) {
        :host {
          ${toDeclarations(phoneVariables[platform])}
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :host {
          --${getPrefix()}-dialog-enter-duration: 0ms;
          --${getPrefix()}-snackbar-enter-duration: 0ms;
          --${getPrefix()}-switch-knob-transition: none;
          --${getPrefix()}-field-label-transition: none;
        }
      }
    `;
}

export function getPlatform(element: Element): ResolvedPlatform {
    return resolvePlatform(getComputedStyle(element).getPropertyValue(`--${getPrefix()}-platform`).trim());
}

export function isTouchPlatform(element: Element): boolean {
    const platform = getPlatform(element);

    return platform === Platform.IOS || platform === Platform.ANDROID;
}

export function prefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

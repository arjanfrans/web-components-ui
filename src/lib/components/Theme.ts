import { register, getPrefix } from '../framework/register';
import { Breakpoint } from './variables/Breakpoint';
import { generateColorPalette, generateCSSVariables } from '../framework/color-palette';
import { generatePlatformCSS, getPlatformDefaults, resolvePlatform } from '../framework/platform';

export class Theme extends HTMLElement {
    private shadow: ShadowRoot;
    private styleElement?: HTMLElement = undefined;
    private defaultStyles = {
        fontSizeTitle: '4.25rem',
        fontSizeXxl: '2rem', // Heading 2 / Extra Extra Large
        fontSizeXl: '1.75rem', // Heading 3 / Extra Large
        fontSizeLg: '1.5rem', // Heading 4 / Large
        fontSizeMd: '1.125rem',
        fontSizeSm: '0.975rem',
        fontSizeXs: '0.85rem',
        fontSizeDefault: '1rem', // Default font size
        fontFamilyDefault: 'sans-serif',
        fontFamilyHeading: 'arial',
        fontFamilyCode: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
        colorPrimary: '#ed1c24',
        colorTextLight: '#000000',
        colorTextDark: '#ffffff',
        colorBackgroundLight: '#ffffff',
        colorBackgroundDark: '#000000',
        cardMediaSizeSmall: '24px', // Card media size small
        cardMediaSizeMedium: '64px', // Card media size medium
        cardMediaSizeLarge: '128px', // Card media size large
        appBarHeight: '64px',
        bottomNavigationHeight: '72px',
        bottomNavigationOffset: '0px',
    };

    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });

        const slot = document.createElement('slot');

        this.shadow.append(slot);

        this.updateStyles();
    }

    static get observedAttributes() {
        return [
            'platform',
            'font-family-heading',
            'font-family-default',
            'font-family-code',
            'font-size-title',
            'font-size-xxl',
            'font-size-xl',
            'font-size-lg',
            'font-size-md',
            'font-size-sm',
            'font-size-xs',
            'font-size-default',
            'color-primary-light',
            'color-primary-dark',
            'color-text-dark',
            'color-background-dark',
            'color-text-light',
            'color-background-light',
            'card-media-size-sm',
            'card-media-size-md',
            'card-media-size-lg',
            'app-bar-height',
            'bottom-navigation-height',
            'bottom-navigation-offset',
        ];
    }

    attributeChangedCallback() {
        this.updateStyles();
    }

    updateStyles() {
        const platform = resolvePlatform(this.getAttribute('platform'));
        const defaults = { ...this.defaultStyles, ...getPlatformDefaults(platform) };

        const fontSizeTitle = this.getAttribute('font-size-title') || defaults.fontSizeTitle;
        const fontSizeXxl = this.getAttribute('font-size-xxl') || defaults.fontSizeXxl;
        const fontSizeXl = this.getAttribute('font-size-xl') || defaults.fontSizeXl;
        const fontSizeLg = this.getAttribute('font-size-lg') || defaults.fontSizeLg;
        const fontSizeMd = this.getAttribute('font-size-md') || defaults.fontSizeMd;
        const fontSizeSm = this.getAttribute('font-size-sm') || defaults.fontSizeSm;
        const fontSizeXs = this.getAttribute('font-size-xs') || defaults.fontSizeXs;
        const fontSizeDefault = this.getAttribute('font-size-default') || defaults.fontSizeDefault;

        const fontFamilyDefault = this.getAttribute('font-family-default') || defaults.fontFamilyDefault;
        const fontFamilyHeading = this.getAttribute('font-family-heading') || defaults.fontFamilyHeading;
        const fontFamilyCode = this.getAttribute('font-family-code') || defaults.fontFamilyCode;

        const colorPrimaryLight = this.getAttribute('color-primary-light') || defaults.colorPrimary;

        const colorPrimaryDark = this.getAttribute('color-primary-dark') || defaults.colorPrimary;
        const colorTextLight = this.getAttribute('color-text-light') || defaults.colorTextLight;
        const colorTextDark = this.getAttribute('color-text-dark') || defaults.colorTextDark;

        const colorBackgroundLight = this.getAttribute('color-background-light') || defaults.colorBackgroundLight;
        const colorBackgroundDark = this.getAttribute('color-background-dark') || defaults.colorBackgroundDark;

        const cardMediaSizeLarge = this.getAttribute('card-media-size-lg') || defaults.cardMediaSizeLarge;
        const cardMediaSizeMedium = this.getAttribute('card-media-size-md') || defaults.cardMediaSizeMedium;
        const cardMediaSizeSmall = this.getAttribute('card-media-size-sm') || defaults.cardMediaSizeSmall;

        const appBarHeight = this.getAttribute('app-bar-height') || defaults.appBarHeight;
        const bottomNavigationHeight = this.getAttribute('bottom-navigation-height') || defaults.bottomNavigationHeight;

        const bottomNavigationOffset = this.getAttribute('bottom-navigation-offset') || defaults.bottomNavigationOffset;

        const palette = generateColorPalette(
            colorPrimaryLight,
            colorPrimaryDark,
            colorTextLight,
            colorBackgroundLight,
            colorTextDark,
            colorBackgroundDark,
        );
        const cssVariables = generateCSSVariables(palette);

        if (this.styleElement) {
            this.shadow.removeChild(this.styleElement);
        }

        this.styleElement = document.createElement('style');

        this.styleElement.textContent = `
      :host {
        display: flex;
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        height: 100%;
        width: 100%;

        --${getPrefix()}-shadow-light: 0 2px 4px rgba(0,0,0,0.05);
        --${getPrefix()}-shadow-dark: 0 2px 4px rgba(0,0,0,0.3);

        --${getPrefix()}-font-family-default: ${fontFamilyDefault};
        --${getPrefix()}-font-family-heading: ${fontFamilyHeading};
        --${getPrefix()}-font-family-code: ${fontFamilyCode};
        --${getPrefix()}-font-size-default: ${fontSizeDefault};
        --${getPrefix()}-font-size-title: ${fontSizeTitle};
        --${getPrefix()}-font-size-xxl: ${fontSizeXxl};
        --${getPrefix()}-font-size-xl: ${fontSizeXl};
        --${getPrefix()}-font-size-lg: ${fontSizeLg};
        --${getPrefix()}-font-size-md: ${fontSizeMd};
        --${getPrefix()}-font-size-sm: ${fontSizeSm};
        --${getPrefix()}-font-size-xs: ${fontSizeXs};

        --${getPrefix()}-border-xs: 4px;
        --${getPrefix()}-border-sm: 15px;

        /* Spacing Variables */
        --${getPrefix()}-spacing-xs: 4px; 
        --${getPrefix()}-spacing-sm: 8px;    
        --${getPrefix()}-spacing-md: 16px;  
        --${getPrefix()}-spacing-lg: 20px;     
        --${getPrefix()}-spacing-xl: 24px;   
        --${getPrefix()}-spacing-2xl: 28px;   
        --${getPrefix()}-spacing-3xl: 32px;  
        --${getPrefix()}-spacing-4xl: 48px;    
        --${getPrefix()}-spacing-5xl: 56px;  

        /* Media Sizes */
        --${getPrefix()}-card-media-size-sm: ${cardMediaSizeSmall};
        --${getPrefix()}-card-media-size-md: ${cardMediaSizeMedium};
        --${getPrefix()}-card-media-size-lg: ${cardMediaSizeLarge};

        --${getPrefix()}-app-bar-height: ${appBarHeight};
        --${getPrefix()}-bottom-navigation-height: ${bottomNavigationHeight};
        --${getPrefix()}-bottom-navigation-offset: ${bottomNavigationOffset};
      }

      @media (min-width: ${Breakpoint.MD}px) {
        :host {
          /* Desktop Spacing Variables in rem */
          --${getPrefix()}-spacing-xs: 8px;    
          --${getPrefix()}-spacing-sm: 16px;    
          --${getPrefix()}-spacing-md: 24px;   
          --${getPrefix()}-spacing-lg: 32px;   
          --${getPrefix()}-spacing-xl: 40px;   
          --${getPrefix()}-spacing-2xl: 48px;   
          --${getPrefix()}-spacing-3xl: 56px;  
          --${getPrefix()}-spacing-4xl: 64px;   
          --${getPrefix()}-spacing-5xl: 72px;   
        }
      }

      ${cssVariables}

      ${generatePlatformCSS(platform)}
    `;

        this.shadow.appendChild(this.styleElement);
    }
}

register('theme', Theme);

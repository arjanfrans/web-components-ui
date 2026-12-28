import { getPrefix, variable } from './register.ts';

const styledRoots = new WeakSet<Node>();
let sheet: CSSStyleSheet | undefined;

function getSheet(): CSSStyleSheet {
    if (sheet) {
        return sheet;
    }

    const item = `${getPrefix()}-list:not([variant="app"]) > :is(ul, ol) > li`;
    const row = `${getPrefix()}-list[variant="app"] > :is(ul, ol) > li`;
    const navButton = `${getPrefix()}-nav-button`;

    sheet = new CSSStyleSheet();
    sheet.replaceSync(`
      :where(${item}) {
        padding: ${variable('list-item-padding')};
        margin-inline-start: ${variable('list-item-inset')};
        border-radius: ${variable('list-item-radius')};
      }

      :where(${item}:not(:last-child)) {
        border-bottom: ${variable('list-item-separator')};
      }

      :where(${item}:has(a, button):active) {
        background-color: ${variable('list-item-active-background')};
      }

      :where(${row}) {
        position: relative;
        display: flex;
        align-items: center;
        box-sizing: border-box;
        min-height: ${variable('app-list-row-min-height', '44px')};
        padding: ${variable('app-list-row-padding', variable('spacing-sm'))};
        font-family: ${variable('font-family-default')};
        font-size: ${variable('font-size-default')};
        border-radius: ${variable('app-list-row-radius', '0')};
      }

      :where(${row}:has(> ${navButton})) {
        padding: 0;
      }

      :where(${row} > ${navButton}) {
        --${getPrefix()}-nav-button-border: none;
        --${getPrefix()}-nav-button-box-sizing: border-box;
        flex: 1;
      }

      :where(${row}:not(:last-child))::after {
        content: "";
        position: absolute;
        inset: auto 0 0 ${variable('app-list-separator-inset', '0')};
        height: ${variable('app-list-separator-height', '1px')};
        background-color: var(--semantic-stroke-light);
        pointer-events: none;
      }

      :where(${row}:has(> a, > button):active) {
        background-color: ${variable('list-item-active-background', 'rgba(var(--semantic-text-default_rgb), 0.1)')};
      }
    `);

    return sheet;
}

/** List items are nested in slotted lists, which shadow styles cannot reach. */
export function applyListItemStyles(element: Element): void {
    const root = element.getRootNode();

    if (styledRoots.has(root) || !(root instanceof Document || root instanceof ShadowRoot)) {
        return;
    }

    root.adoptedStyleSheets = [getSheet(), ...root.adoptedStyleSheets];
    styledRoots.add(root);
}

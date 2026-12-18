import * as React from 'react';
import { ActionMenuProps } from './action-menu.js';
import { ActionSheetProps } from './action-sheet.js';
import { MenuActionItem, MenuActionSelectHandler, MenuActionRenderContext } from './menu-actions.js';
import '../stable/dropdown-menu.js';
import 'radix-ui';
import '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';
import '../stable/mobile-slide.js';
import 'vaul';

type ResponsiveActionMenuMode = "auto" | "desktop" | "mobile";
type ResponsiveActionMenuProps = Omit<React.ComponentPropsWithoutRef<"div">, "children" | "title"> & {
    mode?: ResponsiveActionMenuMode;
    trigger: React.ReactElement;
    items: MenuActionItem[];
    label?: string;
    title?: React.ReactNode;
    description?: React.ReactNode;
    emptyMessage?: React.ReactNode;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    onItemSelect?: MenuActionSelectHandler;
    renderItem?: (item: MenuActionItem, context: MenuActionRenderContext) => React.ReactNode;
    desktopProps?: Omit<ActionMenuProps, "trigger" | "items" | "onItemSelect" | "renderItem">;
    mobileProps?: Omit<ActionSheetProps, "trigger" | "items" | "onItemSelect" | "renderItem">;
};
declare function ResponsiveActionMenu({ mode, ...props }: ResponsiveActionMenuProps): React.JSX.Element;

export { ResponsiveActionMenu, type ResponsiveActionMenuMode, type ResponsiveActionMenuProps };

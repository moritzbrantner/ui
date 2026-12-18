import * as React from 'react';
import { ContextMenu, ContextMenuContent } from '../stable/context-menu.js';
import { MenuActionItem, MenuActionSelectHandler, MenuActionRenderContext } from './menu-actions.js';
import 'radix-ui';
import '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';

type DataAttributes = {
    [key: `data-${string}`]: string | number | boolean | undefined;
};
type ContextActionMenuProps = Omit<React.ComponentProps<typeof ContextMenu>, "children"> & {
    children: React.ReactElement;
    items: MenuActionItem[];
    label?: string;
    emptyMessage?: React.ReactNode;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    onItemSelect?: MenuActionSelectHandler;
    renderItem?: (item: MenuActionItem, context: MenuActionRenderContext) => React.ReactNode;
    contentProps?: React.ComponentProps<typeof ContextMenuContent> & DataAttributes;
};
declare function ContextActionMenu({ children, items, label, emptyMessage, header, footer, onItemSelect, renderItem, contentProps, onOpenChange, ...props }: ContextActionMenuProps): React.JSX.Element;

export { ContextActionMenu, type ContextActionMenuProps };

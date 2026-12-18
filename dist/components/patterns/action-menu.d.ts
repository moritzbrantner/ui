import * as React from 'react';
import { DropdownMenu, DropdownMenuContent } from '../stable/dropdown-menu.js';
import { MenuActionItem, MenuActionSelectHandler, MenuActionRenderContext } from './menu-actions.js';
import 'radix-ui';
import '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';

type DataAttributes = {
    [key: `data-${string}`]: string | number | boolean | undefined;
};
type ActionMenuProps = Omit<React.ComponentProps<typeof DropdownMenu>, "children"> & {
    trigger: React.ReactElement;
    items: MenuActionItem[];
    label?: string;
    align?: React.ComponentProps<typeof DropdownMenuContent>["align"];
    side?: React.ComponentProps<typeof DropdownMenuContent>["side"];
    sideOffset?: number;
    emptyMessage?: React.ReactNode;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    onItemSelect?: MenuActionSelectHandler;
    renderItem?: (item: MenuActionItem, context: MenuActionRenderContext) => React.ReactNode;
    contentProps?: React.ComponentProps<typeof DropdownMenuContent> & DataAttributes;
};
declare function ActionMenu({ trigger, items, label, align, side, sideOffset, emptyMessage, header, footer, onItemSelect, renderItem, contentProps, open, defaultOpen, onOpenChange, ...props }: ActionMenuProps): React.JSX.Element;

export { ActionMenu, type ActionMenuProps };

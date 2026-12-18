import * as React from 'react';
import { Button } from '../stable/button.js';
import { DropdownMenu, DropdownMenuContent } from '../stable/dropdown-menu.js';
import 'class-variance-authority';
import '../stable/button-variants.js';
import 'class-variance-authority/types';
import 'radix-ui';
import '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';

type NotificationMenuItem = {
    id: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    unread?: boolean;
    icon?: React.ReactNode;
    meta?: React.ReactNode;
    disabled?: boolean;
    onSelect?: () => void;
    onMarkRead?: (itemId: string, item: NotificationMenuItem) => void;
};
type DataAttributes = Record<`data-${string}`, string | number | boolean | undefined>;
type NotificationMenuProps = {
    modal?: React.ComponentProps<typeof DropdownMenu>["modal"];
    label?: string;
    titleHref?: string;
    titleLinkProps?: Omit<React.ComponentPropsWithoutRef<"a">, "children" | "href">;
    unreadCount?: number;
    maxCount?: number;
    items?: NotificationMenuItem[];
    emptyLabel?: React.ReactNode;
    markAllReadLabel?: React.ReactNode;
    markReadLabel?: React.ReactNode;
    optimisticReadState?: boolean;
    onMarkAllRead?: () => void;
    onMarkRead?: (itemId: string, item: NotificationMenuItem) => void;
    align?: "start" | "center" | "end";
    sideOffset?: number;
    maxItems?: number;
    className?: string;
    triggerProps?: Omit<React.ComponentProps<typeof Button>, "children"> & DataAttributes;
    contentProps?: React.ComponentProps<typeof DropdownMenuContent> & DataAttributes;
};
declare function NotificationMenu({ modal, label, titleHref, titleLinkProps, unreadCount, maxCount, items, emptyLabel, markAllReadLabel, markReadLabel, optimisticReadState, onMarkAllRead, onMarkRead, align, sideOffset, maxItems, className, triggerProps, contentProps, }: NotificationMenuProps): React.ReactElement;

export { NotificationMenu, type NotificationMenuItem, type NotificationMenuProps };

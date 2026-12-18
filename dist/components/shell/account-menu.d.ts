import * as React from 'react';
import { DropdownMenu, DropdownMenuContent } from '../stable/dropdown-menu.js';
import 'radix-ui';
import '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';

type AccountMenuUser = {
    name: React.ReactNode;
    email?: React.ReactNode;
    imageUrl?: string | null;
    initials?: string;
    meta?: React.ReactNode;
};
type AccountMenuItem = {
    id: string;
    label: React.ReactNode;
    icon?: React.ReactNode;
    disabled?: boolean;
    destructive?: boolean;
    onSelect?: () => void;
};
type DataAttributes = Record<`data-${string}`, string | number | boolean | undefined>;
type AccountMenuProps = Omit<React.ComponentPropsWithoutRef<"button">, "children"> & {
    user: AccountMenuUser | null;
    modal?: React.ComponentProps<typeof DropdownMenu>["modal"];
    label?: string;
    guestLabel?: React.ReactNode;
    items?: AccountMenuItem[];
    triggerVariant?: "icon" | "inline";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    triggerProps?: Omit<React.ComponentPropsWithoutRef<"button">, "children"> & DataAttributes;
    contentProps?: React.ComponentProps<typeof DropdownMenuContent> & DataAttributes;
};
declare function AccountMenu({ user, modal, label, guestLabel, items, triggerVariant, align, sideOffset, className, triggerProps, contentProps, ...buttonProps }: AccountMenuProps): React.ReactElement;

export { AccountMenu, type AccountMenuItem, type AccountMenuProps, type AccountMenuUser };

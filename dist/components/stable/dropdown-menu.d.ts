import * as React from 'react';
import { DropdownMenu as DropdownMenu$1 } from 'radix-ui';
import { H as HotkeyHintProps } from '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';

declare function DropdownMenu({ ...props }: React.ComponentProps<typeof DropdownMenu$1.Root>): React.JSX.Element;
declare function DropdownMenuPortal({ ...props }: React.ComponentProps<typeof DropdownMenu$1.Portal>): React.JSX.Element;
declare function DropdownMenuTrigger({ ...props }: React.ComponentProps<typeof DropdownMenu$1.Trigger>): React.JSX.Element;
declare function DropdownMenuContent({ className, align, sideOffset, ...props }: React.ComponentProps<typeof DropdownMenu$1.Content>): React.JSX.Element;
declare function DropdownMenuGroup({ ...props }: React.ComponentProps<typeof DropdownMenu$1.Group>): React.JSX.Element;
declare function DropdownMenuItem({ className, inset, variant, ...props }: React.ComponentProps<typeof DropdownMenu$1.Item> & {
    inset?: boolean;
    variant?: "default" | "destructive";
}): React.JSX.Element;
declare function DropdownMenuCheckboxItem({ className, children, checked, inset, ...props }: React.ComponentProps<typeof DropdownMenu$1.CheckboxItem> & {
    inset?: boolean;
}): React.JSX.Element;
declare function DropdownMenuRadioGroup({ ...props }: React.ComponentProps<typeof DropdownMenu$1.RadioGroup>): React.JSX.Element;
declare function DropdownMenuRadioItem({ className, children, inset, ...props }: React.ComponentProps<typeof DropdownMenu$1.RadioItem> & {
    inset?: boolean;
}): React.JSX.Element;
declare function DropdownMenuLabel({ className, inset, ...props }: React.ComponentProps<typeof DropdownMenu$1.Label> & {
    inset?: boolean;
}): React.JSX.Element;
declare function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<typeof DropdownMenu$1.Separator>): React.JSX.Element;
declare function DropdownMenuShortcut({ alwaysShowShortcut, children, className, shortcut, ...props }: React.ComponentProps<"span"> & HotkeyHintProps): React.JSX.Element | null;
declare function DropdownMenuSub({ ...props }: React.ComponentProps<typeof DropdownMenu$1.Sub>): React.JSX.Element;
declare function DropdownMenuSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof DropdownMenu$1.SubTrigger> & {
    inset?: boolean;
}): React.JSX.Element;
declare function DropdownMenuSubContent({ className, ...props }: React.ComponentProps<typeof DropdownMenu$1.SubContent>): React.JSX.Element;

type DropdownMenuProps = React.ComponentProps<typeof DropdownMenu>;
type DropdownMenuPortalProps = React.ComponentProps<typeof DropdownMenuPortal>;
type DropdownMenuTriggerProps = React.ComponentProps<typeof DropdownMenuTrigger>;
type DropdownMenuContentProps = React.ComponentProps<typeof DropdownMenuContent>;
type DropdownMenuGroupProps = React.ComponentProps<typeof DropdownMenuGroup>;
type DropdownMenuLabelProps = React.ComponentProps<typeof DropdownMenuLabel>;
type DropdownMenuItemProps = React.ComponentProps<typeof DropdownMenuItem>;
type DropdownMenuCheckboxItemProps = React.ComponentProps<typeof DropdownMenuCheckboxItem>;
type DropdownMenuRadioGroupProps = React.ComponentProps<typeof DropdownMenuRadioGroup>;
type DropdownMenuRadioItemProps = React.ComponentProps<typeof DropdownMenuRadioItem>;
type DropdownMenuSeparatorProps = React.ComponentProps<typeof DropdownMenuSeparator>;
type DropdownMenuShortcutProps = React.ComponentProps<typeof DropdownMenuShortcut>;
type DropdownMenuSubProps = React.ComponentProps<typeof DropdownMenuSub>;
type DropdownMenuSubTriggerProps = React.ComponentProps<typeof DropdownMenuSubTrigger>;
type DropdownMenuSubContentProps = React.ComponentProps<typeof DropdownMenuSubContent>;

export { DropdownMenu, DropdownMenuCheckboxItem, type DropdownMenuCheckboxItemProps, DropdownMenuContent, type DropdownMenuContentProps, DropdownMenuGroup, type DropdownMenuGroupProps, DropdownMenuItem, type DropdownMenuItemProps, DropdownMenuLabel, type DropdownMenuLabelProps, DropdownMenuPortal, type DropdownMenuPortalProps, type DropdownMenuProps, DropdownMenuRadioGroup, type DropdownMenuRadioGroupProps, DropdownMenuRadioItem, type DropdownMenuRadioItemProps, DropdownMenuSeparator, type DropdownMenuSeparatorProps, DropdownMenuShortcut, type DropdownMenuShortcutProps, DropdownMenuSub, DropdownMenuSubContent, type DropdownMenuSubContentProps, type DropdownMenuSubProps, DropdownMenuSubTrigger, type DropdownMenuSubTriggerProps, DropdownMenuTrigger, type DropdownMenuTriggerProps };

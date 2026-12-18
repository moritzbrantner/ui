import * as React from 'react';
import { ContextMenu as ContextMenu$1 } from 'radix-ui';
import { H as HotkeyHintProps } from '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';

declare function ContextMenu({ ...props }: React.ComponentProps<typeof ContextMenu$1.Root>): React.JSX.Element;
declare function ContextMenuTrigger({ className, ...props }: React.ComponentProps<typeof ContextMenu$1.Trigger>): React.JSX.Element;
declare function ContextMenuGroup({ ...props }: React.ComponentProps<typeof ContextMenu$1.Group>): React.JSX.Element;
declare function ContextMenuPortal({ ...props }: React.ComponentProps<typeof ContextMenu$1.Portal>): React.JSX.Element;
declare function ContextMenuSub({ ...props }: React.ComponentProps<typeof ContextMenu$1.Sub>): React.JSX.Element;
declare function ContextMenuRadioGroup({ ...props }: React.ComponentProps<typeof ContextMenu$1.RadioGroup>): React.JSX.Element;
declare function ContextMenuContent({ className, ...props }: React.ComponentProps<typeof ContextMenu$1.Content> & {
    side?: "top" | "right" | "bottom" | "left";
}): React.JSX.Element;
declare function ContextMenuItem({ className, inset, variant, ...props }: React.ComponentProps<typeof ContextMenu$1.Item> & {
    inset?: boolean;
    variant?: "default" | "destructive";
}): React.JSX.Element;
declare function ContextMenuSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof ContextMenu$1.SubTrigger> & {
    inset?: boolean;
}): React.JSX.Element;
declare function ContextMenuSubContent({ className, ...props }: React.ComponentProps<typeof ContextMenu$1.SubContent>): React.JSX.Element;
declare function ContextMenuCheckboxItem({ className, children, checked, inset, ...props }: React.ComponentProps<typeof ContextMenu$1.CheckboxItem> & {
    inset?: boolean;
}): React.JSX.Element;
declare function ContextMenuRadioItem({ className, children, inset, ...props }: React.ComponentProps<typeof ContextMenu$1.RadioItem> & {
    inset?: boolean;
}): React.JSX.Element;
declare function ContextMenuLabel({ className, inset, ...props }: React.ComponentProps<typeof ContextMenu$1.Label> & {
    inset?: boolean;
}): React.JSX.Element;
declare function ContextMenuSeparator({ className, ...props }: React.ComponentProps<typeof ContextMenu$1.Separator>): React.JSX.Element;
declare function ContextMenuShortcut({ alwaysShowShortcut, children, className, shortcut, ...props }: React.ComponentProps<"span"> & HotkeyHintProps): React.JSX.Element | null;

type ContextMenuProps = React.ComponentProps<typeof ContextMenu>;
type ContextMenuTriggerProps = React.ComponentProps<typeof ContextMenuTrigger>;
type ContextMenuContentProps = React.ComponentProps<typeof ContextMenuContent>;
type ContextMenuItemProps = React.ComponentProps<typeof ContextMenuItem>;
type ContextMenuCheckboxItemProps = React.ComponentProps<typeof ContextMenuCheckboxItem>;
type ContextMenuRadioItemProps = React.ComponentProps<typeof ContextMenuRadioItem>;
type ContextMenuLabelProps = React.ComponentProps<typeof ContextMenuLabel>;
type ContextMenuSeparatorProps = React.ComponentProps<typeof ContextMenuSeparator>;
type ContextMenuShortcutProps = React.ComponentProps<typeof ContextMenuShortcut>;
type ContextMenuGroupProps = React.ComponentProps<typeof ContextMenuGroup>;
type ContextMenuPortalProps = React.ComponentProps<typeof ContextMenuPortal>;
type ContextMenuSubProps = React.ComponentProps<typeof ContextMenuSub>;
type ContextMenuSubContentProps = React.ComponentProps<typeof ContextMenuSubContent>;
type ContextMenuSubTriggerProps = React.ComponentProps<typeof ContextMenuSubTrigger>;
type ContextMenuRadioGroupProps = React.ComponentProps<typeof ContextMenuRadioGroup>;

export { ContextMenu, ContextMenuCheckboxItem, type ContextMenuCheckboxItemProps, ContextMenuContent, type ContextMenuContentProps, ContextMenuGroup, type ContextMenuGroupProps, ContextMenuItem, type ContextMenuItemProps, ContextMenuLabel, type ContextMenuLabelProps, ContextMenuPortal, type ContextMenuPortalProps, type ContextMenuProps, ContextMenuRadioGroup, type ContextMenuRadioGroupProps, ContextMenuRadioItem, type ContextMenuRadioItemProps, ContextMenuSeparator, type ContextMenuSeparatorProps, ContextMenuShortcut, type ContextMenuShortcutProps, ContextMenuSub, ContextMenuSubContent, type ContextMenuSubContentProps, type ContextMenuSubProps, ContextMenuSubTrigger, type ContextMenuSubTriggerProps, ContextMenuTrigger, type ContextMenuTriggerProps };

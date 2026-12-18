import * as React from 'react';
import { Menubar as Menubar$1 } from 'radix-ui';
import { H as HotkeyHintProps } from '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';

declare function Menubar({ className, ...props }: React.ComponentProps<typeof Menubar$1.Root>): React.JSX.Element;
declare function MenubarMenu({ ...props }: React.ComponentProps<typeof Menubar$1.Menu>): React.JSX.Element;
declare function MenubarGroup({ ...props }: React.ComponentProps<typeof Menubar$1.Group>): React.JSX.Element;
declare function MenubarPortal({ ...props }: React.ComponentProps<typeof Menubar$1.Portal>): React.JSX.Element;
declare function MenubarRadioGroup({ ...props }: React.ComponentProps<typeof Menubar$1.RadioGroup>): React.JSX.Element;
declare function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof Menubar$1.Trigger>): React.JSX.Element;
declare function MenubarContent({ className, align, alignOffset, sideOffset, ...props }: React.ComponentProps<typeof Menubar$1.Content>): React.JSX.Element;
declare function MenubarItem({ className, inset, variant, ...props }: React.ComponentProps<typeof Menubar$1.Item> & {
    inset?: boolean;
    variant?: "default" | "destructive";
}): React.JSX.Element;
declare function MenubarCheckboxItem({ className, children, checked, inset, ...props }: React.ComponentProps<typeof Menubar$1.CheckboxItem> & {
    inset?: boolean;
}): React.JSX.Element;
declare function MenubarRadioItem({ className, children, inset, ...props }: React.ComponentProps<typeof Menubar$1.RadioItem> & {
    inset?: boolean;
}): React.JSX.Element;
declare function MenubarLabel({ className, inset, ...props }: React.ComponentProps<typeof Menubar$1.Label> & {
    inset?: boolean;
}): React.JSX.Element;
declare function MenubarSeparator({ className, ...props }: React.ComponentProps<typeof Menubar$1.Separator>): React.JSX.Element;
declare function MenubarShortcut({ alwaysShowShortcut, children, className, shortcut, ...props }: React.ComponentProps<"span"> & HotkeyHintProps): React.JSX.Element | null;
declare function MenubarSub({ ...props }: React.ComponentProps<typeof Menubar$1.Sub>): React.JSX.Element;
declare function MenubarSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof Menubar$1.SubTrigger> & {
    inset?: boolean;
}): React.JSX.Element;
declare function MenubarSubContent({ className, ...props }: React.ComponentProps<typeof Menubar$1.SubContent>): React.JSX.Element;

type MenubarProps = React.ComponentProps<typeof Menubar>;
type MenubarPortalProps = React.ComponentProps<typeof MenubarPortal>;
type MenubarMenuProps = React.ComponentProps<typeof MenubarMenu>;
type MenubarTriggerProps = React.ComponentProps<typeof MenubarTrigger>;
type MenubarContentProps = React.ComponentProps<typeof MenubarContent>;
type MenubarGroupProps = React.ComponentProps<typeof MenubarGroup>;
type MenubarSeparatorProps = React.ComponentProps<typeof MenubarSeparator>;
type MenubarLabelProps = React.ComponentProps<typeof MenubarLabel>;
type MenubarItemProps = React.ComponentProps<typeof MenubarItem>;
type MenubarShortcutProps = React.ComponentProps<typeof MenubarShortcut>;
type MenubarCheckboxItemProps = React.ComponentProps<typeof MenubarCheckboxItem>;
type MenubarRadioGroupProps = React.ComponentProps<typeof MenubarRadioGroup>;
type MenubarRadioItemProps = React.ComponentProps<typeof MenubarRadioItem>;
type MenubarSubProps = React.ComponentProps<typeof MenubarSub>;
type MenubarSubTriggerProps = React.ComponentProps<typeof MenubarSubTrigger>;
type MenubarSubContentProps = React.ComponentProps<typeof MenubarSubContent>;

export { Menubar, MenubarCheckboxItem, type MenubarCheckboxItemProps, MenubarContent, type MenubarContentProps, MenubarGroup, type MenubarGroupProps, MenubarItem, type MenubarItemProps, MenubarLabel, type MenubarLabelProps, MenubarMenu, type MenubarMenuProps, MenubarPortal, type MenubarPortalProps, type MenubarProps, MenubarRadioGroup, type MenubarRadioGroupProps, MenubarRadioItem, type MenubarRadioItemProps, MenubarSeparator, type MenubarSeparatorProps, MenubarShortcut, type MenubarShortcutProps, MenubarSub, MenubarSubContent, type MenubarSubContentProps, type MenubarSubProps, MenubarSubTrigger, type MenubarSubTriggerProps, MenubarTrigger, type MenubarTriggerProps };

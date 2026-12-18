import * as React from 'react';
import { Command as Command$1 } from 'cmdk';
import { Dialog } from './dialog.js';
import { H as HotkeyHintProps } from '../../hotkey-visibility-CGD5FKIO.js';
import 'radix-ui';
import '../../hotkey-shortcuts-CLZ51tj4.js';

declare function Command({ className, ...props }: React.ComponentProps<typeof Command$1>): React.JSX.Element;
declare function CommandDialog({ title, description, children, className, showCloseButton, ...props }: React.ComponentProps<typeof Dialog> & {
    title?: string;
    description?: string;
    className?: string;
    showCloseButton?: boolean;
}): React.JSX.Element;
declare function CommandInput({ className, ...props }: React.ComponentProps<typeof Command$1.Input>): React.JSX.Element;
declare function CommandList({ className, ...props }: React.ComponentProps<typeof Command$1.List>): React.JSX.Element;
declare function CommandEmpty({ className, ...props }: React.ComponentProps<typeof Command$1.Empty>): React.JSX.Element;
declare function CommandGroup({ className, ...props }: React.ComponentProps<typeof Command$1.Group>): React.JSX.Element;
declare function CommandSeparator({ className, ...props }: React.ComponentProps<typeof Command$1.Separator>): React.JSX.Element;
declare function CommandItem({ className, children, ...props }: React.ComponentProps<typeof Command$1.Item>): React.JSX.Element;
declare function CommandShortcut({ alwaysShowShortcut, children, className, shortcut, ...props }: React.ComponentProps<"span"> & HotkeyHintProps): React.JSX.Element | null;

type CommandProps = React.ComponentProps<typeof Command>;
type CommandDialogProps = React.ComponentProps<typeof CommandDialog>;
type CommandInputProps = React.ComponentProps<typeof CommandInput>;
type CommandListProps = React.ComponentProps<typeof CommandList>;
type CommandEmptyProps = React.ComponentProps<typeof CommandEmpty>;
type CommandGroupProps = React.ComponentProps<typeof CommandGroup>;
type CommandItemProps = React.ComponentProps<typeof CommandItem>;
type CommandShortcutProps = React.ComponentProps<typeof CommandShortcut>;
type CommandSeparatorProps = React.ComponentProps<typeof CommandSeparator>;

export { Command, CommandDialog, type CommandDialogProps, CommandEmpty, type CommandEmptyProps, CommandGroup, type CommandGroupProps, CommandInput, type CommandInputProps, CommandItem, type CommandItemProps, CommandList, type CommandListProps, type CommandProps, CommandSeparator, type CommandSeparatorProps, CommandShortcut, type CommandShortcutProps };

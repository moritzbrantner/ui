import * as React from 'react';
import { CommandDialog } from '../stable/command.js';
import 'cmdk';
import '../stable/dialog.js';
import 'radix-ui';
import '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';

type CommandPaletteAction = {
    id: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    icon?: React.ReactNode;
    shortcut?: React.ReactNode;
    keywords?: string[];
    disabled?: boolean;
    checked?: boolean;
    destructive?: boolean;
    onSelect?: () => void;
};
type CommandPaletteGroup = {
    id: string;
    label?: React.ReactNode;
    actions: readonly CommandPaletteAction[];
};
type CommandPaletteProps = Omit<React.ComponentProps<typeof CommandDialog>, "children"> & {
    groups: readonly CommandPaletteGroup[];
    placeholder?: string;
    emptyMessage?: React.ReactNode;
    loading?: boolean;
    loadingMessage?: React.ReactNode;
    footer?: React.ReactNode;
};
declare function CommandPalette({ groups, placeholder, emptyMessage, loading, loadingMessage, footer, onOpenChange, className, ...props }: CommandPaletteProps): React.JSX.Element;

export { CommandPalette, type CommandPaletteAction, type CommandPaletteGroup, type CommandPaletteProps };

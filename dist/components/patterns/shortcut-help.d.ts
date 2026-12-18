import * as React from 'react';
import { Dialog } from '../stable/dialog.js';
import 'radix-ui';

type ShortcutHelpItem = {
    id: string;
    label: React.ReactNode;
    shortcut: React.ReactNode;
    description?: React.ReactNode;
};
type ShortcutHelpGroup = {
    id: string;
    label: React.ReactNode;
    shortcuts: readonly ShortcutHelpItem[];
};
type ShortcutListProps = React.ComponentProps<"div"> & {
    groups: readonly ShortcutHelpGroup[];
};
type ShortcutHelpDialogProps = Omit<React.ComponentProps<typeof Dialog>, "children"> & {
    groups: readonly ShortcutHelpGroup[];
    title?: React.ReactNode;
    description?: React.ReactNode;
};
declare function ShortcutList({ groups, className, ...props }: ShortcutListProps): React.JSX.Element;
declare function ShortcutHelpDialog({ groups, title, description, ...props }: ShortcutHelpDialogProps): React.JSX.Element;

export { ShortcutHelpDialog, type ShortcutHelpDialogProps, type ShortcutHelpGroup, type ShortcutHelpItem, ShortcutList, type ShortcutListProps };

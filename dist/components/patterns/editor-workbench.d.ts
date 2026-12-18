import * as React from 'react';
import { CommandPaletteAction, CommandPaletteGroup } from './command-palette.js';
import { ShortcutHelpGroup } from './shortcut-help.js';
import { WorkbenchLayoutProps } from './workbench-layout.js';
import '../stable/command.js';
import 'cmdk';
import '../stable/dialog.js';
import 'radix-ui';
import '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';
import 'react-resizable-panels';
import '../stable/resizable.js';

type EditorWorkbenchCommand = Omit<CommandPaletteAction, "shortcut"> & {
    groupId?: string;
    groupLabel?: React.ReactNode;
    shortcut?: string;
};
type EditorWorkbenchProps = Omit<WorkbenchLayoutProps, "toolbar" | "leftPanel" | "rightPanel" | "bottomPanel"> & {
    commands?: readonly EditorWorkbenchCommand[];
    toolbar?: React.ReactNode;
    navigator?: React.ReactNode;
    inspector?: React.ReactNode;
    bottomPanel?: React.ReactNode;
    selectionSummary?: React.ReactNode;
    commandPaletteOpen?: boolean;
    defaultCommandPaletteOpen?: boolean;
    onCommandPaletteOpenChange?: (open: boolean) => void;
    shortcutHelpOpen?: boolean;
    defaultShortcutHelpOpen?: boolean;
    onShortcutHelpOpenChange?: (open: boolean) => void;
    enableKeyboardShortcuts?: boolean;
    commandPaletteShortcut?: string;
    shortcutHelpShortcut?: string;
    commandPalettePlaceholder?: string;
    commandPaletteEmptyMessage?: React.ReactNode;
};
type EditorSelectionSummaryProps = React.ComponentProps<"div"> & {
    children: React.ReactNode;
};
declare function EditorWorkbench({ commands, toolbar, navigator, inspector, bottomPanel, selectionSummary, commandPaletteOpen, defaultCommandPaletteOpen, onCommandPaletteOpenChange, shortcutHelpOpen, defaultShortcutHelpOpen, onShortcutHelpOpenChange, enableKeyboardShortcuts, commandPaletteShortcut, shortcutHelpShortcut, commandPalettePlaceholder, commandPaletteEmptyMessage, children, ...layoutProps }: EditorWorkbenchProps): React.JSX.Element;
declare function EditorSelectionSummary({ className, children, ...props }: EditorSelectionSummaryProps): React.JSX.Element;
declare function createEditorCommandPaletteGroups(commands: readonly EditorWorkbenchCommand[]): CommandPaletteGroup[];
declare function createEditorShortcutGroups(commands: readonly EditorWorkbenchCommand[]): ShortcutHelpGroup[];
declare function matchesEditorShortcut(event: KeyboardEvent, shortcut: string): boolean;

export { EditorSelectionSummary, type EditorSelectionSummaryProps, EditorWorkbench, type EditorWorkbenchCommand, type EditorWorkbenchProps, createEditorCommandPaletteGroups, createEditorShortcutGroups, matchesEditorShortcut };

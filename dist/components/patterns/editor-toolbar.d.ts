import * as React from 'react';
import { Button } from '../stable/button.js';
import { ToolbarProps, ToolbarGroup } from '../stable/toolbar.js';
import 'class-variance-authority';
import '../stable/button-variants.js';
import 'class-variance-authority/types';
import '../stable/separator.js';
import 'radix-ui';

type EditorToolbarDensity = "compact" | "default" | "comfortable";
type EditorToolbarOrientation = "horizontal" | "vertical";
type EditorToolbarProps = Omit<ToolbarProps, "density"> & {
    /** Arrow-key axis. Vertical toolbars stack their contents. */
    orientation?: EditorToolbarOrientation;
    /** Control rhythm for `EditorToolbarButton`s. `default` follows the theme's density tokens. */
    density?: EditorToolbarDensity;
    /** `wrap` lets groups flow onto new rows; `scroll` keeps one row and scrolls it on narrow surfaces. */
    overflow?: "wrap" | "scroll";
    /** Wrap focus from the last item to the first and back. */
    loop?: boolean;
};
/**
 * Editor command bar implementing the WAI-ARIA toolbar pattern: a single Tab stop, with arrow
 * keys, Home, and End moving between items. Text inputs keep their own caret keys. A nested
 * composite that manages its own roving focus (for example a default `ToggleGroup`) stays one
 * stop with its own arrow keys; pass `rovingFocus={false}` to a `ToggleGroup` to join its items
 * to the toolbar sequence instead.
 */
declare function EditorToolbar({ orientation, density, overflow, loop, className, children, onKeyDown, onFocus, ref, ...props }: EditorToolbarProps): React.JSX.Element;
type EditorToolbarGroupProps = React.ComponentProps<typeof ToolbarGroup>;
/** Labelled cluster of related toolbar commands. Give it an `aria-label`. */
declare function EditorToolbarGroup({ className, ...props }: EditorToolbarGroupProps): React.JSX.Element;
type EditorToolbarButtonProps = Omit<React.ComponentProps<typeof Button>, "size" | "aria-pressed"> & {
    /** Accessible command name, also shown in the tooltip. */
    label: string;
    icon?: React.ReactNode;
    /** Display-only shortcut hint, for example `Mod+Z`. */
    shortcut?: string;
    /** Toggle state; renders `aria-pressed` when defined. */
    pressed?: boolean;
    /** Show `label` next to the icon instead of only in the tooltip. */
    showLabel?: boolean;
    /** Show the hover/focus tooltip. Defaults to `true` for icon-only buttons. */
    tooltip?: boolean;
};
/** Icon-first toolbar command with tooltip, shortcut hint, toggle state, and coarse-pointer sizing. */
declare function EditorToolbarButton({ label, icon, shortcut, pressed, showLabel, tooltip, variant, className, children, ...props }: EditorToolbarButtonProps): React.JSX.Element;

export { EditorToolbar, EditorToolbarButton, type EditorToolbarButtonProps, type EditorToolbarDensity, EditorToolbarGroup, type EditorToolbarGroupProps, type EditorToolbarOrientation, type EditorToolbarProps };

import * as React from 'react';
import { Button } from '../stable/button.js';
import 'class-variance-authority';
import '../stable/button-variants.js';
import 'class-variance-authority/types';

type EditorPaneLayoutOrientation = "horizontal" | "vertical";
type EditorPaneSide = "start" | "end";
type EditorPanePresentation = "docked" | "overlay";
type EditorPaneContextValue = {
    id: string;
    label: string;
    side: EditorPaneSide;
    open: boolean;
    closable: boolean;
    presentation: EditorPanePresentation;
    orientation: EditorPaneLayoutOrientation;
    setOpen: (open: boolean) => void;
};
/** Returns the surrounding pane state, or `null` outside an `EditorPane`. */
declare function useEditorPane(): EditorPaneContextValue | null;
type EditorPaneLayoutProps = React.ComponentProps<"div"> & {
    /** `horizontal` places start/end panes left/right of the main region; `vertical` places them above/below. */
    orientation?: EditorPaneLayoutOrientation;
    /**
     * `auto` docks panes and switches horizontal layouts to overlay drawers below `narrowBreakpoint`.
     * `docked` and `overlay` force one presentation.
     */
    presentation?: "auto" | EditorPanePresentation;
    /**
     * Container inline size in pixels below which `auto` presentation uses overlay panes and docked
     * splitters get full-size touch grab areas.
     */
    narrowBreakpoint?: number;
    onPresentationChange?: (presentation: EditorPanePresentation) => void;
};
declare function EditorPaneLayout({ orientation, presentation, narrowBreakpoint, onPresentationChange, className, ref, children, ...props }: EditorPaneLayoutProps): React.JSX.Element;
type EditorPaneMainProps = React.ComponentProps<"div">;
/** The dominant work surface between panes. It always takes the remaining space. */
declare function EditorPaneMain({ className, ...props }: EditorPaneMainProps): React.JSX.Element;
type EditorPaneProps = Omit<React.ComponentProps<"section">, "aria-label"> & {
    /** Which edge of the layout the pane is attached to. */
    side: EditorPaneSide;
    /** Accessible pane name, also used by the resizer, rail, and toggle labels. */
    label: string;
    /** Controlled size in pixels along the layout axis. */
    size?: number;
    defaultSize?: number;
    onSizeChange?: (size: number) => void;
    /** Called once a pointer or keyboard resize finishes; a good moment to persist layout. */
    onResizeEnd?: (size: number) => void;
    minSize?: number;
    maxSize?: number;
    resizable?: boolean;
    collapsible?: boolean;
    /** Controlled docked collapse state. */
    collapsed?: boolean;
    defaultCollapsed?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    /** Controlled open state while the layout presents panes as overlays. */
    overlayOpen?: boolean;
    defaultOverlayOpen?: boolean;
    onOverlayOpenChange?: (open: boolean) => void;
    /** Show a compact rail with an expand button while the pane is collapsed or a closed overlay. */
    rail?: boolean;
    keyboardStep?: number;
    largeKeyboardStep?: number;
};
declare function EditorPane({ side, label, id, size: sizeProp, defaultSize, onSizeChange, onResizeEnd, minSize, maxSize, resizable, collapsible, collapsed: collapsedProp, defaultCollapsed, onCollapsedChange, overlayOpen: overlayOpenProp, defaultOverlayOpen, onOverlayOpenChange, rail, keyboardStep, largeKeyboardStep, className, style, children, onKeyDown, onBlur, onFocus, ...props }: EditorPaneProps): React.JSX.Element;
type EditorPaneHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
    title: React.ReactNode;
    actions?: React.ReactNode;
    /** Render the built-in hide/close control when the pane can close. Defaults to `true`. */
    closeButton?: boolean;
};
/** Compact pane title row with optional actions and the pane's hide/close control. */
declare function EditorPaneHeader({ title, actions, closeButton, className, ...props }: EditorPaneHeaderProps): React.JSX.Element;
type EditorPaneContentProps = React.ComponentProps<"div">;
/** Scrollable pane body that keeps the header fixed. */
declare function EditorPaneContent({ className, ...props }: EditorPaneContentProps): React.JSX.Element;
type EditorPaneToggleProps = Omit<React.ComponentProps<typeof Button>, "onClick"> & {
    /** The `id` of the `EditorPane` this button shows and hides. */
    paneId: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
};
/**
 * Toolbar-friendly button that shows or hides a pane in both docked and overlay presentation. It
 * reaches panes in its own `EditorPaneLayout` and in any layout nested inside it, so a toolbar can
 * be the first child of an outer vertical layout.
 */
declare function EditorPaneToggle({ paneId, variant, size, className, children, onClick, disabled, ...props }: EditorPaneToggleProps): React.JSX.Element;

export { EditorPane, EditorPaneContent, type EditorPaneContentProps, type EditorPaneContextValue, EditorPaneHeader, type EditorPaneHeaderProps, EditorPaneLayout, type EditorPaneLayoutOrientation, type EditorPaneLayoutProps, EditorPaneMain, type EditorPaneMainProps, type EditorPanePresentation, type EditorPaneProps, type EditorPaneSide, EditorPaneToggle, type EditorPaneToggleProps, useEditorPane };

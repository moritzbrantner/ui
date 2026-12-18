import * as React from 'react';

type EditorInspectorProps = React.ComponentProps<"section"> & {
    /** Accessible name when no `EditorInspectorHeader` title labels the surface. */
    label?: string;
};
/**
 * Inspector surface for app-owned selection properties: a fixed header, a scrolling body of
 * `PropertySection`s and `PropertyRow`s, and an optional fixed footer. Rows switch between stacked
 * and side-by-side labels from the inspector content width, not the viewport.
 */
declare function EditorInspector({ label, className, "aria-labelledby": ariaLabelledBy, ...props }: EditorInspectorProps): React.JSX.Element;
type EditorInspectorHeaderProps = Omit<React.ComponentProps<"header">, "title"> & {
    title: React.ReactNode;
    /** Secondary line such as the selection summary (`3 nodes selected`). */
    description?: React.ReactNode;
    actions?: React.ReactNode;
};
declare function EditorInspectorHeader({ title, description, actions, className, children, ...props }: EditorInspectorHeaderProps): React.JSX.Element;
type EditorInspectorContentProps = React.ComponentProps<"div">;
/** Scrolling body. Place `PropertySection`s here; sections are separated by the surface rhythm. */
declare function EditorInspectorContent({ className, ...props }: EditorInspectorContentProps): React.JSX.Element;
type EditorInspectorFooterProps = React.ComponentProps<"footer">;
/** Fixed footer for apply/reset or status. Omit it for immediately-applied edits. */
declare function EditorInspectorFooter({ className, ...props }: EditorInspectorFooterProps): React.JSX.Element;

export { EditorInspector, EditorInspectorContent, type EditorInspectorContentProps, EditorInspectorFooter, type EditorInspectorFooterProps, EditorInspectorHeader, type EditorInspectorHeaderProps, type EditorInspectorProps };

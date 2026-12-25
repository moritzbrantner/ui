import * as React from 'react';
import { ThemeMode } from '../stable/theme-mode-switch.js';

/** One entry of a project family, for example a lab, a game or a tool. */
type ShowcaseProject = {
    id: string;
    name: string;
    summary: string;
    /** Groups projects in the directory. */
    topic: string;
    /** Published site. Projects without one link to their source. */
    href?: string;
    /** Absolute URL of a 1200 by 630 image for link previews. */
    previewHref?: string;
    sourceHref: string;
};
type ShowcaseLink = {
    label: string;
    href: string;
    /** What the linked work contributes here. */
    description?: string;
};
type ShowcaseNavItem = {
    label: string;
    href: string;
    active?: boolean;
};
type ShowcaseShellProps = React.ComponentPropsWithoutRef<"div"> & {
    projects: readonly ShowcaseProject[];
    currentId: string;
    /** Home of the current project. Defaults to its published site. */
    homeHref?: string;
    nav?: readonly ShowcaseNavItem[];
    /** Own packages and projects this one is built with. */
    builtWith?: readonly ShowcaseLink[];
    /** Renders the home and page links, for example a router link. Defaults to `a`. */
    linkComponent?: React.ElementType;
    /** Plural name of the family, used for the directory. */
    familyLabel?: string;
};
/** Current theme of the document, for canvases that cannot read CSS variables. */
declare function useShowcaseTheme(): ThemeMode;
type ShowcaseDirectoryProps = React.ComponentPropsWithoutRef<"div"> & {
    projects: readonly ShowcaseProject[];
    currentId?: string;
    /** On phones, lists the names only, two per row. */
    compact?: boolean;
};
/** Lists a project family grouped by topic. */
declare function ShowcaseDirectory({ projects, currentId, compact, className, ...props }: ShowcaseDirectoryProps): React.JSX.Element;
/**
 * Shared header and footer that connect the sites of one project family.
 * The page inside renders its own `main`, for example through `PageContent`.
 */
declare function ShowcaseShell({ projects, currentId, homeHref, nav, builtWith, linkComponent: LinkComponent, familyLabel, className, children, ...props }: ShowcaseShellProps): React.JSX.Element;

export { ShowcaseDirectory, type ShowcaseDirectoryProps, type ShowcaseLink, type ShowcaseNavItem, type ShowcaseProject, ShowcaseShell, type ShowcaseShellProps, useShowcaseTheme };

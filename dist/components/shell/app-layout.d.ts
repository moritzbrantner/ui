import * as React from 'react';

type ActionBarProps = React.ComponentProps<"div"> & {
    align?: "start" | "end" | "between";
    sticky?: boolean;
};
declare function ActionBar({ className, align, sticky, ...props }: ActionBarProps): React.JSX.Element;

type PageShellProps = React.ComponentProps<"div"> & {
    maxWidth?: "default" | "wide" | "full";
    padding?: "default" | "compact" | "none";
    background?: "default" | "muted" | "none";
};
declare function PageShell({ className, children, maxWidth, padding, background, ...props }: PageShellProps): React.JSX.Element;
type PageHeaderProps = React.ComponentProps<"header"> & {
    align?: "start" | "center";
};
declare function PageHeader({ className, align, ...props }: PageHeaderProps): React.JSX.Element;
declare function PageTitle({ className, ...props }: React.ComponentProps<"h1">): React.JSX.Element;
declare function PageDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function PageActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function PageContent({ className, ...props }: React.ComponentProps<"main">): React.JSX.Element;
type SurfaceProps = React.ComponentProps<"section"> & {
    variant?: "default" | "muted" | "transparent";
    padding?: "default" | "compact" | "none";
};
declare function Surface({ className, variant, padding, ...props }: SurfaceProps): React.JSX.Element;
declare function SurfaceHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SurfaceTitle({ className, ...props }: React.ComponentProps<"h2">): React.JSX.Element;
declare function SurfaceDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function SurfaceAction({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SurfaceContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SurfaceFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
type SectionGridProps = React.ComponentProps<"div"> & {
    columns?: "one" | "two" | "three" | "sidebar-left" | "sidebar-right";
    gap?: "default" | "compact" | "loose";
};
declare function SectionGrid({ className, columns, gap, ...props }: SectionGridProps): React.JSX.Element;

type PageActionsProps = React.ComponentProps<typeof PageActions>;
type PageContentProps = React.ComponentProps<typeof PageContent>;
type PageDescriptionProps = React.ComponentProps<typeof PageDescription>;
type PageTitleProps = React.ComponentProps<typeof PageTitle>;
type SurfaceActionProps = React.ComponentProps<typeof SurfaceAction>;
type SurfaceContentProps = React.ComponentProps<typeof SurfaceContent>;
type SurfaceDescriptionProps = React.ComponentProps<typeof SurfaceDescription>;
type SurfaceFooterProps = React.ComponentProps<typeof SurfaceFooter>;
type SurfaceHeaderProps = React.ComponentProps<typeof SurfaceHeader>;
type SurfaceTitleProps = React.ComponentProps<typeof SurfaceTitle>;

export { ActionBar, type ActionBarProps, PageActions, type PageActionsProps, PageContent, type PageContentProps, PageDescription, type PageDescriptionProps, PageHeader, type PageHeaderProps, PageShell, type PageShellProps, PageTitle, type PageTitleProps, SectionGrid, type SectionGridProps, Surface, SurfaceAction, type SurfaceActionProps, SurfaceContent, type SurfaceContentProps, SurfaceDescription, type SurfaceDescriptionProps, SurfaceFooter, type SurfaceFooterProps, SurfaceHeader, type SurfaceHeaderProps, type SurfaceProps, SurfaceTitle, type SurfaceTitleProps };

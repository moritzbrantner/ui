import * as React from 'react';

declare function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">): React.JSX.Element;
declare function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">): React.JSX.Element;
declare function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
declare function BreadcrumbLink({ asChild, className, ...props }: React.ComponentProps<"a"> & {
    asChild?: boolean;
}): React.JSX.Element;
declare function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
declare function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;

type BreadcrumbProps = React.ComponentProps<typeof Breadcrumb>;
type BreadcrumbListProps = React.ComponentProps<typeof BreadcrumbList>;
type BreadcrumbItemProps = React.ComponentProps<typeof BreadcrumbItem>;
type BreadcrumbLinkProps = React.ComponentProps<typeof BreadcrumbLink>;
type BreadcrumbPageProps = React.ComponentProps<typeof BreadcrumbPage>;
type BreadcrumbSeparatorProps = React.ComponentProps<typeof BreadcrumbSeparator>;
type BreadcrumbEllipsisProps = React.ComponentProps<typeof BreadcrumbEllipsis>;

export { Breadcrumb, BreadcrumbEllipsis, type BreadcrumbEllipsisProps, BreadcrumbItem, type BreadcrumbItemProps, BreadcrumbLink, type BreadcrumbLinkProps, BreadcrumbList, type BreadcrumbListProps, BreadcrumbPage, type BreadcrumbPageProps, type BreadcrumbProps, BreadcrumbSeparator, type BreadcrumbSeparatorProps };

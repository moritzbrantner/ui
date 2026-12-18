import * as React from 'react';

declare function Skeleton({ className, role, "aria-label": ariaLabel, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type SkeletonProps = React.ComponentProps<typeof Skeleton>;

export { Skeleton, type SkeletonProps };

import * as React from 'react';

type LiveIndicatorStatus = "active" | "streaming" | "syncing" | "healthy" | "stale" | "alert";
type LiveIndicatorSize = "sm" | "md";
type LiveIndicatorProps = React.ComponentPropsWithoutRef<"div"> & {
    status: LiveIndicatorStatus;
    label?: React.ReactNode;
    detail?: React.ReactNode;
    size?: LiveIndicatorSize;
    pulse?: boolean;
};
declare function LiveIndicator({ status, label, detail, size, pulse, role, "aria-live": ariaLive, className, ...props }: LiveIndicatorProps): React.JSX.Element;

export { LiveIndicator, type LiveIndicatorProps, type LiveIndicatorSize, type LiveIndicatorStatus };

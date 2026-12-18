import * as React from 'react';

type MetricDeltaTone = "positive" | "negative" | "neutral" | "warning";
type MetricStripItemData = {
    id: string;
    label: React.ReactNode;
    value: React.ReactNode;
    delta?: React.ReactNode;
    deltaTone?: MetricDeltaTone;
    description?: React.ReactNode;
    icon?: React.ComponentType<{
        className?: string;
    }>;
};
type MetricStripProps = React.ComponentProps<"div"> & {
    items?: readonly MetricStripItemData[];
};
type MetricStripItemProps = React.ComponentProps<"div"> & {
    item?: MetricStripItemData;
};
type MetricDeltaProps = React.ComponentProps<"span"> & {
    tone?: MetricDeltaTone;
};
declare function MetricStrip({ items, children, className, ...props }: MetricStripProps): React.JSX.Element;
declare function MetricStripItem({ item, children, className, ...props }: MetricStripItemProps): React.JSX.Element;
declare function MetricDelta({ tone, className, ...props }: MetricDeltaProps): React.JSX.Element;

export { MetricDelta, type MetricDeltaProps, MetricStrip, MetricStripItem, type MetricStripItemData, type MetricStripItemProps, type MetricStripProps };

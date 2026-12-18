import * as React from 'react';

type InfographicProps = React.ComponentProps<"figure"> & {
    ariaLabel?: string;
    caption?: React.ReactNode;
};
type InfographicMetricProps = React.ComponentProps<"div"> & {
    label: React.ReactNode;
    value: React.ReactNode;
    description?: React.ReactNode;
    color?: string;
};
type InfographicMetricGridProps = React.ComponentProps<"div">;
type InfographicCalloutProps = React.ComponentProps<"aside"> & {
    tone?: "default" | "accent" | "success" | "warning" | "danger";
};
type InfographicLegendItem = {
    id: string;
    label: React.ReactNode;
    color?: string;
};
type InfographicLegendProps = React.ComponentProps<"div"> & {
    items?: readonly InfographicLegendItem[];
};
declare function Infographic({ ariaLabel, caption, children, className, ...props }: InfographicProps): React.JSX.Element;
declare function InfographicHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function InfographicTitle({ className, ...props }: React.ComponentProps<"h3">): React.JSX.Element;
declare function InfographicDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function InfographicBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function InfographicFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function InfographicMetricGrid({ className, ...props }: InfographicMetricGridProps): React.JSX.Element;
declare function InfographicMetric({ label, value, description, color, className, ...props }: InfographicMetricProps): React.JSX.Element;
declare function InfographicCallout({ tone, className, ...props }: InfographicCalloutProps): React.JSX.Element;
declare function InfographicLegend({ items, children, className, ...props }: InfographicLegendProps): React.JSX.Element;
declare function InfographicSource({ className, ...props }: React.ComponentProps<"figcaption">): React.JSX.Element;

type InfographicHeaderProps = React.ComponentProps<typeof InfographicHeader>;
type InfographicTitleProps = React.ComponentProps<typeof InfographicTitle>;
type InfographicDescriptionProps = React.ComponentProps<typeof InfographicDescription>;
type InfographicBodyProps = React.ComponentProps<typeof InfographicBody>;
type InfographicFooterProps = React.ComponentProps<typeof InfographicFooter>;
type InfographicSourceProps = React.ComponentProps<typeof InfographicSource>;

export { Infographic, InfographicBody, type InfographicBodyProps, InfographicCallout, type InfographicCalloutProps, InfographicDescription, type InfographicDescriptionProps, InfographicFooter, type InfographicFooterProps, InfographicHeader, type InfographicHeaderProps, InfographicLegend, type InfographicLegendItem, type InfographicLegendProps, InfographicMetric, InfographicMetricGrid, type InfographicMetricGridProps, type InfographicMetricProps, type InfographicProps, InfographicSource, type InfographicSourceProps, InfographicTitle, type InfographicTitleProps };

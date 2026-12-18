import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';

declare function StatGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function Stat({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function StatLabel({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function StatValue({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare const statDeltaVariants: (props?: ({
    variant?: "positive" | "negative" | "neutral" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function StatDelta({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof statDeltaVariants>): React.JSX.Element;
declare function StatDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;

type StatProps = React.ComponentProps<typeof Stat>;
type StatDeltaProps = React.ComponentProps<typeof StatDelta>;
type StatDescriptionProps = React.ComponentProps<typeof StatDescription>;
type StatGroupProps = React.ComponentProps<typeof StatGroup>;
type StatLabelProps = React.ComponentProps<typeof StatLabel>;
type StatValueProps = React.ComponentProps<typeof StatValue>;

export { Stat, StatDelta, type StatDeltaProps, StatDescription, type StatDescriptionProps, StatGroup, type StatGroupProps, StatLabel, type StatLabelProps, type StatProps, StatValue, type StatValueProps, statDeltaVariants };

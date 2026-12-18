import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
declare const alertVariants: (props?: ({
    variant?: "default" | "destructive" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function Alert({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>): React.JSX.Element;
declare function AlertTitle({ className, level, ...props }: React.ComponentProps<"h3"> & {
    level?: HeadingLevel;
}): React.JSX.Element;
declare function AlertDescription({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AlertAction({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type AlertProps = React.ComponentProps<typeof Alert>;
type AlertTitleProps = React.ComponentProps<typeof AlertTitle>;
type AlertDescriptionProps = React.ComponentProps<typeof AlertDescription>;
type AlertActionProps = React.ComponentProps<typeof AlertAction>;

export { Alert, AlertAction, type AlertActionProps, AlertDescription, type AlertDescriptionProps, type AlertProps, AlertTitle, type AlertTitleProps };

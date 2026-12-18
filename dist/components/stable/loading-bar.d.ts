import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';

declare const loadingBarVariants: (props?: ({
    size?: "default" | "xs" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const loadingBarIndicatorVariants: (props?: ({
    variant?: "default" | "destructive" | "secondary" | "muted" | "primary" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type LoadingBarProps = React.ComponentProps<"div"> & VariantProps<typeof loadingBarVariants> & VariantProps<typeof loadingBarIndicatorVariants> & {
    value?: number | null;
    max?: number;
    label?: string;
    showValue?: boolean;
    indeterminate?: boolean;
};
declare function LoadingBar({ className, value, max, size, variant, label, showValue, indeterminate, "aria-label": ariaLabel, ...props }: LoadingBarProps): React.JSX.Element;

export { LoadingBar, type LoadingBarProps, loadingBarIndicatorVariants, loadingBarVariants };

import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';

declare const spinnerVariants: (props?: ({
    size?: "default" | "xs" | "sm" | "lg" | "xl" | null | undefined;
    variant?: "default" | "destructive" | "secondary" | "muted" | "primary" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const dotsSpinnerVariants: (props?: ({
    size?: "default" | "xs" | "sm" | "lg" | "xl" | null | undefined;
    variant?: "default" | "destructive" | "secondary" | "muted" | "primary" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const pulseSpinnerVariants: (props?: ({
    size?: "default" | "xs" | "sm" | "lg" | "xl" | null | undefined;
    variant?: "default" | "destructive" | "secondary" | "muted" | "primary" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const geometricSpinnerVariants: (props?: ({
    size?: "default" | "xs" | "sm" | "lg" | "xl" | null | undefined;
    variant?: "default" | "destructive" | "secondary" | "muted" | "primary" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type SpinnerAccessibilityProps = {
    label?: string;
    decorative?: boolean;
};
type SpinnerProps = React.ComponentProps<"svg"> & VariantProps<typeof spinnerVariants> & SpinnerAccessibilityProps;
type DotsSpinnerProps = React.ComponentProps<"span"> & VariantProps<typeof dotsSpinnerVariants> & SpinnerAccessibilityProps;
type PulseSpinnerProps = React.ComponentProps<"span"> & VariantProps<typeof pulseSpinnerVariants> & SpinnerAccessibilityProps;
type GeometricSpinnerProps = React.ComponentProps<"svg"> & VariantProps<typeof geometricSpinnerVariants> & SpinnerAccessibilityProps;
declare function Spinner({ className, size, variant, label, decorative, "aria-label": ariaLabel, strokeWidth, ...props }: SpinnerProps): React.JSX.Element;
declare function DotsSpinner({ className, size, variant, label, decorative, "aria-label": ariaLabel, ...props }: DotsSpinnerProps): React.JSX.Element;
declare function PulseSpinner({ className, size, variant, label, decorative, "aria-label": ariaLabel, ...props }: PulseSpinnerProps): React.JSX.Element;
declare function OrbitSpinner({ className, size, variant, label, decorative, "aria-label": ariaLabel, strokeWidth, ...props }: GeometricSpinnerProps): React.JSX.Element;
declare function BlocksSpinner({ className, size, variant, label, decorative, "aria-label": ariaLabel, ...props }: GeometricSpinnerProps): React.JSX.Element;
declare function PolygonSpinner({ className, size, variant, label, decorative, "aria-label": ariaLabel, strokeWidth, ...props }: GeometricSpinnerProps): React.JSX.Element;

type BlocksSpinnerProps = React.ComponentProps<typeof BlocksSpinner>;
type OrbitSpinnerProps = React.ComponentProps<typeof OrbitSpinner>;
type PolygonSpinnerProps = React.ComponentProps<typeof PolygonSpinner>;

export { BlocksSpinner, type BlocksSpinnerProps, DotsSpinner, type DotsSpinnerProps, type GeometricSpinnerProps, OrbitSpinner, type OrbitSpinnerProps, PolygonSpinner, type PolygonSpinnerProps, PulseSpinner, type PulseSpinnerProps, Spinner, type SpinnerProps, dotsSpinnerVariants, geometricSpinnerVariants, pulseSpinnerVariants, spinnerVariants };

import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import { buttonVariants } from './button-variants.js';
import 'class-variance-authority/types';

type SharedProps = VariantProps<typeof buttonVariants> & {
    className?: string;
    asChild?: boolean;
    dragX?: boolean;
    onDrag?: React.ComponentProps<"button">["onDrag"] | boolean;
};
type ButtonProps = SharedProps & Omit<React.ComponentProps<"button">, "onDrag">;
declare function Button(props: ButtonProps): React.JSX.Element;

export { Button, type ButtonProps, buttonVariants };

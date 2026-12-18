import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import { ToggleGroup as ToggleGroup$1 } from 'radix-ui';
import { toggleVariants } from './toggle.js';
import 'class-variance-authority/types';

declare function ToggleGroup({ className, variant, size, spacing, orientation, children, style, ...props }: React.ComponentProps<typeof ToggleGroup$1.Root> & VariantProps<typeof toggleVariants> & {
    spacing?: number | string;
    orientation?: "horizontal" | "vertical";
}): React.JSX.Element;
declare function ToggleGroupItem({ className, children, variant, size, ...props }: React.ComponentProps<typeof ToggleGroup$1.Item> & VariantProps<typeof toggleVariants>): React.JSX.Element;

type ToggleGroupProps = React.ComponentProps<typeof ToggleGroup>;
type ToggleGroupItemProps = React.ComponentProps<typeof ToggleGroupItem>;

export { ToggleGroup, ToggleGroupItem, type ToggleGroupItemProps, type ToggleGroupProps };

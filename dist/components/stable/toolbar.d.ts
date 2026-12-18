import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import { Separator } from './separator.js';
import 'radix-ui';

declare const toolbarVariants: (props?: ({
    justify?: "end" | "start" | "between" | null | undefined;
    density?: "compact" | "default" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function Toolbar({ className, justify, density, ...props }: React.ComponentProps<"div"> & VariantProps<typeof toolbarVariants>): React.JSX.Element;
declare function ToolbarGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ToolbarTitle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ToolbarSpacer({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ToolbarSeparator({ className, orientation, ...props }: React.ComponentProps<typeof Separator>): React.JSX.Element;

type ToolbarProps = React.ComponentProps<typeof Toolbar>;
type ToolbarGroupProps = React.ComponentProps<typeof ToolbarGroup>;
type ToolbarTitleProps = React.ComponentProps<typeof ToolbarTitle>;
type ToolbarSpacerProps = React.ComponentProps<typeof ToolbarSpacer>;
type ToolbarSeparatorProps = React.ComponentProps<typeof ToolbarSeparator>;

export { Toolbar, ToolbarGroup, type ToolbarGroupProps, type ToolbarProps, ToolbarSeparator, type ToolbarSeparatorProps, ToolbarSpacer, type ToolbarSpacerProps, ToolbarTitle, type ToolbarTitleProps, toolbarVariants };

import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';

declare function Empty({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function EmptyHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare const emptyMediaVariants: (props?: ({
    variant?: "default" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function EmptyMedia({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>): React.JSX.Element;
declare function EmptyTitle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function EmptyDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function EmptyContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type EmptyProps = React.ComponentProps<typeof Empty>;
type EmptyHeaderProps = React.ComponentProps<typeof EmptyHeader>;
type EmptyTitleProps = React.ComponentProps<typeof EmptyTitle>;
type EmptyDescriptionProps = React.ComponentProps<typeof EmptyDescription>;
type EmptyContentProps = React.ComponentProps<typeof EmptyContent>;
type EmptyMediaProps = React.ComponentProps<typeof EmptyMedia>;

export { Empty, EmptyContent, type EmptyContentProps, EmptyDescription, type EmptyDescriptionProps, EmptyHeader, type EmptyHeaderProps, EmptyMedia, type EmptyMediaProps, type EmptyProps, EmptyTitle, type EmptyTitleProps };

import * as React from 'react';
import { Popover as Popover$1 } from 'radix-ui';

declare function Popover({ ...props }: React.ComponentProps<typeof Popover$1.Root>): React.JSX.Element;
declare function PopoverTrigger({ ...props }: React.ComponentProps<typeof Popover$1.Trigger>): React.JSX.Element;
declare function PopoverContent({ className, align, sideOffset, ...props }: React.ComponentProps<typeof Popover$1.Content>): React.JSX.Element;
declare function PopoverAnchor({ ...props }: React.ComponentProps<typeof Popover$1.Anchor>): React.JSX.Element;
declare function PopoverHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function PopoverTitle({ className, ...props }: React.ComponentProps<"h2">): React.JSX.Element;
declare function PopoverDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;

type PopoverProps = React.ComponentProps<typeof Popover>;
type PopoverAnchorProps = React.ComponentProps<typeof PopoverAnchor>;
type PopoverContentProps = React.ComponentProps<typeof PopoverContent>;
type PopoverDescriptionProps = React.ComponentProps<typeof PopoverDescription>;
type PopoverHeaderProps = React.ComponentProps<typeof PopoverHeader>;
type PopoverTitleProps = React.ComponentProps<typeof PopoverTitle>;
type PopoverTriggerProps = React.ComponentProps<typeof PopoverTrigger>;

export { Popover, PopoverAnchor, type PopoverAnchorProps, PopoverContent, type PopoverContentProps, PopoverDescription, type PopoverDescriptionProps, PopoverHeader, type PopoverHeaderProps, type PopoverProps, PopoverTitle, type PopoverTitleProps, PopoverTrigger, type PopoverTriggerProps };

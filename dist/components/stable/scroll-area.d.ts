import * as React from 'react';
import { ScrollArea as ScrollArea$1 } from 'radix-ui';

declare function ScrollArea({ className, children, ...props }: React.ComponentProps<typeof ScrollArea$1.Root>): React.JSX.Element;
declare function ScrollBar({ className, orientation, ...props }: React.ComponentProps<typeof ScrollArea$1.ScrollAreaScrollbar>): React.JSX.Element;

type ScrollAreaProps = React.ComponentProps<typeof ScrollArea>;
type ScrollBarProps = React.ComponentProps<typeof ScrollBar>;

export { ScrollArea, type ScrollAreaProps, ScrollBar, type ScrollBarProps };

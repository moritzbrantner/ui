import * as React from 'react';
import { Tooltip as Tooltip$1 } from 'radix-ui';

declare function TooltipProvider({ delayDuration, ...props }: React.ComponentProps<typeof Tooltip$1.Provider>): React.JSX.Element;
declare function Tooltip({ ...props }: React.ComponentProps<typeof Tooltip$1.Root>): React.JSX.Element;
declare function TooltipTrigger({ ...props }: React.ComponentProps<typeof Tooltip$1.Trigger>): React.JSX.Element;
declare function TooltipContent({ className, sideOffset, children, ...props }: React.ComponentProps<typeof Tooltip$1.Content>): React.JSX.Element;

type TooltipProps = React.ComponentProps<typeof Tooltip>;
type TooltipContentProps = React.ComponentProps<typeof TooltipContent>;
type TooltipProviderProps = React.ComponentProps<typeof TooltipProvider>;
type TooltipTriggerProps = React.ComponentProps<typeof TooltipTrigger>;

export { Tooltip, TooltipContent, type TooltipContentProps, type TooltipProps, TooltipProvider, type TooltipProviderProps, TooltipTrigger, type TooltipTriggerProps };

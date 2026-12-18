import * as React from 'react';
import { Collapsible as Collapsible$1 } from 'radix-ui';

declare function Collapsible({ ...props }: React.ComponentProps<typeof Collapsible$1.Root>): React.JSX.Element;
declare function CollapsibleTrigger({ ...props }: React.ComponentProps<typeof Collapsible$1.CollapsibleTrigger>): React.JSX.Element;
declare function CollapsibleContent({ ...props }: React.ComponentProps<typeof Collapsible$1.CollapsibleContent>): React.JSX.Element;

type CollapsibleProps = React.ComponentProps<typeof Collapsible>;
type CollapsibleTriggerProps = React.ComponentProps<typeof CollapsibleTrigger>;
type CollapsibleContentProps = React.ComponentProps<typeof CollapsibleContent>;

export { Collapsible, CollapsibleContent, type CollapsibleContentProps, type CollapsibleProps, CollapsibleTrigger, type CollapsibleTriggerProps };

import * as React from 'react';
import * as ResizablePrimitive from 'react-resizable-panels';

declare function ResizablePanelGroup({ className, ...props }: ResizablePrimitive.GroupProps): React.JSX.Element;
declare function ResizablePanel({ className, ...props }: ResizablePrimitive.PanelProps): React.JSX.Element;
declare function ResizableHandle({ withHandle, decorative, elementRef, className, ...props }: ResizablePrimitive.SeparatorProps & {
    withHandle?: boolean;
    decorative?: boolean;
}): React.JSX.Element;

type ResizableHandleProps = React.ComponentProps<typeof ResizableHandle>;
type ResizablePanelProps = React.ComponentProps<typeof ResizablePanel>;
type ResizablePanelGroupProps = React.ComponentProps<typeof ResizablePanelGroup>;

export { ResizableHandle, type ResizableHandleProps, ResizablePanel, ResizablePanelGroup, type ResizablePanelGroupProps, type ResizablePanelProps };

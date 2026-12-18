import * as React from 'react';

type ResizableTabsItem = {
    value: string;
    label: React.ReactNode;
    content: React.ReactNode;
    disabled?: boolean;
    icon?: React.ReactNode;
    triggerClassName?: string;
    contentClassName?: string;
    defaultSize?: number;
    minSize?: number;
    maxSize?: number;
};
type ResizableTabsProps = Omit<React.ComponentProps<"div">, "children" | "defaultValue" | "onChange"> & {
    items: ResizableTabsItem[];
    orientation?: "horizontal" | "vertical";
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    order?: string[];
    defaultOrder?: string[];
    resizable?: boolean;
    listVariant?: "default" | "line";
    listClassName?: string;
    triggerClassName?: string;
    contentClassName?: string;
    panelClassName?: string;
    resizeHandleClassName?: string;
    withResizeHandles?: boolean;
    triggerDefaultSize?: number;
    triggerMinSize?: number;
    triggerMaxSize?: number;
};
declare function ResizableTabs({ items, order: orderProp, defaultOrder, resizable, orientation, defaultValue, value, onValueChange, listVariant, listClassName, triggerClassName, contentClassName, panelClassName, resizeHandleClassName, withResizeHandles, triggerDefaultSize, triggerMinSize, triggerMaxSize, className, ...props }: ResizableTabsProps): React.JSX.Element;

export { ResizableTabs, type ResizableTabsItem, type ResizableTabsProps };

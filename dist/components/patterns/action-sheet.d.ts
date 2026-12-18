import * as React from 'react';
import { MobileSlide, MobileSlideContent, MobileSlideBody } from '../stable/mobile-slide.js';
import { MenuActionItem, MenuActionSelectHandler, MenuActionRenderContext } from './menu-actions.js';
import 'vaul';

type DataAttributes = {
    [key: `data-${string}`]: string | number | boolean | undefined;
};
type ActionSheetProps = Omit<React.ComponentProps<typeof MobileSlide>, "children" | "direction"> & {
    trigger?: React.ReactElement;
    items: MenuActionItem[];
    title?: React.ReactNode;
    description?: React.ReactNode;
    direction?: "top" | "right" | "bottom" | "left";
    emptyMessage?: React.ReactNode;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    showCloseButton?: boolean;
    closeOnSelect?: boolean;
    onItemSelect?: MenuActionSelectHandler;
    renderItem?: (item: MenuActionItem, context: MenuActionRenderContext) => React.ReactNode;
    contentProps?: React.ComponentProps<typeof MobileSlideContent> & DataAttributes;
    bodyProps?: React.ComponentProps<typeof MobileSlideBody> & DataAttributes;
};
declare function ActionSheet({ trigger, items, title, description, direction, emptyMessage, header, footer, showCloseButton, closeOnSelect, onItemSelect, renderItem, contentProps, bodyProps, open, defaultOpen, onOpenChange, ...props }: ActionSheetProps): React.JSX.Element;

export { ActionSheet, type ActionSheetProps };

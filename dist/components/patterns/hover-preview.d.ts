import * as React from 'react';
import { HoverCard, HoverCardContent } from '../stable/hover-card.js';
import 'radix-ui';

type DataAttributes = {
    [key: `data-${string}`]: string | number | boolean | undefined;
};
type HoverPreviewProps = Omit<React.ComponentProps<typeof HoverCard>, "children"> & {
    trigger: React.ReactElement;
    title?: React.ReactNode;
    description?: React.ReactNode;
    media?: React.ReactNode;
    meta?: React.ReactNode;
    children?: React.ReactNode;
    align?: React.ComponentProps<typeof HoverCardContent>["align"];
    side?: React.ComponentProps<typeof HoverCardContent>["side"];
    sideOffset?: number;
    contentProps?: React.ComponentProps<typeof HoverCardContent> & DataAttributes;
};
declare function HoverPreview({ trigger, title, description, media, meta, children, align, side, sideOffset, contentProps, ...props }: HoverPreviewProps): React.JSX.Element;

export { HoverPreview, type HoverPreviewProps };

import * as React from 'react';
import { MediaGalleryItem, OnGallerySelect } from './media-gallery-types.js';

type ImageThumbnailStripOrientation = "horizontal" | "vertical";
type ImageThumbnailStripSize = "sm" | "md" | "lg";
type ImageThumbnailStripProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
    defaultSelectedId?: string;
    items: MediaGalleryItem[];
    onSelect?: OnGallerySelect;
    orientation?: ImageThumbnailStripOrientation;
    scrollOnSelect?: boolean;
    selectedId?: string;
    showCount?: boolean;
    size?: ImageThumbnailStripSize;
};
declare function ImageThumbnailStrip({ "aria-label": ariaLabel, className, defaultSelectedId, items, onSelect, orientation, scrollOnSelect, selectedId, showCount, size, ...props }: ImageThumbnailStripProps): React.JSX.Element;

export { ImageThumbnailStrip, type ImageThumbnailStripProps };

import * as React from 'react';
import { MediaGalleryItem, OnGallerySelect, ImageGallerySelection } from './media-gallery-types.js';

type ImageGalleryVariant = "grid" | "masonry" | "stack";
type ImageGalleryCardVariant = "default" | "borderless" | "elevated";
type ImageGalleryProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
    cardVariant?: ImageGalleryCardVariant;
    columns?: number;
    defaultSelectedId?: string;
    gap?: number | string;
    items: MediaGalleryItem[];
    onSelect?: OnGallerySelect;
    renderItem?: (item: MediaGalleryItem, state: {
        index: number;
        isSelected: boolean;
        select: () => void;
        selection: ImageGallerySelection;
    }) => React.ReactNode;
    selectedId?: string;
    showCaption?: boolean;
    showOverlay?: boolean;
    variant?: ImageGalleryVariant;
};
declare function ImageGallery({ cardVariant, className, columns, defaultSelectedId, gap, items, onSelect, renderItem, selectedId, showCaption, showOverlay, style, variant, ...props }: ImageGalleryProps): React.JSX.Element;

export { ImageGallery, type ImageGalleryProps };

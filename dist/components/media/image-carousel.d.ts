import * as React from 'react';
import { MediaGalleryItem } from './media-gallery-types.js';

type ImageCarouselProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
    autoPlay?: boolean;
    autoPlayIntervalMs?: number;
    items: MediaGalleryItem[];
    layout?: "cover" | "contain";
    onSlideActivate?: (index: number, item: MediaGalleryItem) => void;
    onSlideChange?: (index: number, item: MediaGalleryItem) => void;
    showCaptions?: boolean;
    showControls?: boolean;
    showIndicators?: boolean;
};
declare function ImageCarousel({ autoPlay, autoPlayIntervalMs, className, items, layout, onSlideActivate, onSlideChange, showCaptions, showControls, showIndicators, ...props }: ImageCarouselProps): React.JSX.Element;

export { ImageCarousel, type ImageCarouselProps };

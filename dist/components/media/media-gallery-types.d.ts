import * as React from 'react';

type MediaGalleryItem = {
    id: string;
    src: string;
    alt: string;
    caption?: string;
    description?: string;
    height?: number;
    metadata?: Record<string, unknown>;
    thumbnailSrc?: string;
    title?: string;
    width?: number;
};
type ImageGallerySelection = {
    id: string;
    index: number;
    item: MediaGalleryItem;
};
type OnGallerySelect = (selection: ImageGallerySelection) => void;
type OnGalleryKeyNav = (selection: ImageGallerySelection, event: React.KeyboardEvent<HTMLElement>) => void;

export type { ImageGallerySelection, MediaGalleryItem, OnGalleryKeyNav, OnGallerySelect };

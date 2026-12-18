import * as React from 'react';
import { ScrollArea } from '../stable/scroll-area.js';
import 'radix-ui';

type DocumentViewerRect = {
    x: number;
    y: number;
    width: number;
    height: number;
};
type DocumentViewerHighlight = {
    id: string;
    pageId: string;
    rects: DocumentViewerRect[];
    label?: string;
    color?: string;
    metadata?: Record<string, unknown>;
};
type DocumentViewerPageData = {
    id: string;
    pageNumber: number;
    width: number;
    height: number;
    imageSrc?: string;
    text?: string;
    renderPage?: (page: DocumentViewerPageData) => React.ReactNode;
    metadata?: Record<string, unknown>;
};
type DocumentViewerProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
    pages?: DocumentViewerPageData[];
    highlights?: DocumentViewerHighlight[];
    currentPageId?: string | null;
    defaultPageId?: string | null;
    onPageChange?: (page: DocumentViewerPageData) => void;
    selectedHighlightId?: string | null;
    onHighlightSelect?: (highlight: DocumentViewerHighlight | null) => void;
    renderPage?: (page: DocumentViewerPageData) => React.ReactNode;
    loading?: boolean;
    error?: React.ReactNode;
    emptyMessage?: React.ReactNode;
    defaultZoom?: number;
    zoom?: number;
    onZoomChange?: (zoom: number) => void;
};
type DocumentViewerToolbarProps = React.ComponentProps<"div"> & {
    pageNumber?: number;
    pageCount: number;
    zoom: number;
    rotation: number;
    canGoPrevious?: boolean;
    canGoNext?: boolean;
    onPreviousPage?: () => void;
    onNextPage?: () => void;
    onZoomChange?: (zoom: number) => void;
    onFitWidth?: () => void;
    onRotate?: () => void;
};
type DocumentViewerPageProps = React.ComponentProps<"div"> & {
    page: DocumentViewerPageData;
    highlights?: DocumentViewerHighlight[];
    selectedHighlightId?: string | null;
    zoom?: number;
    rotation?: number;
    renderPage?: (page: DocumentViewerPageData) => React.ReactNode;
    onHighlightSelect?: (highlight: DocumentViewerHighlight) => void;
};
type DocumentViewerThumbnailsProps = React.ComponentProps<typeof ScrollArea> & {
    pages: DocumentViewerPageData[];
    currentPageId?: string | null;
    onPageSelect?: (page: DocumentViewerPageData) => void;
};
type DocumentViewerSearchProps = React.ComponentProps<"div"> & {
    query: string;
    matches: DocumentViewerPageData[];
    onQueryChange?: (query: string) => void;
    onMatchSelect?: (page: DocumentViewerPageData) => void;
};
declare function DocumentViewer({ pages, highlights, currentPageId, defaultPageId, onPageChange, selectedHighlightId, onHighlightSelect, renderPage, loading, error, emptyMessage, defaultZoom, zoom, onZoomChange, className, ...props }: DocumentViewerProps): React.JSX.Element;
declare function DocumentViewerToolbar({ pageNumber, pageCount, zoom, rotation, canGoPrevious, canGoNext, onPreviousPage, onNextPage, onZoomChange, onFitWidth, onRotate, className, ...props }: DocumentViewerToolbarProps): React.JSX.Element;
declare function DocumentViewerSearch({ query, matches, onQueryChange, onMatchSelect, className, ...props }: DocumentViewerSearchProps): React.JSX.Element;
declare function DocumentViewerThumbnails({ pages, currentPageId, onPageSelect, className, ...props }: DocumentViewerThumbnailsProps): React.JSX.Element;
declare function DocumentViewerPage({ page, highlights, selectedHighlightId, zoom, rotation, renderPage, onHighlightSelect, className, ...props }: DocumentViewerPageProps): React.JSX.Element;

export { DocumentViewer, type DocumentViewerHighlight, DocumentViewerPage, type DocumentViewerPageData, type DocumentViewerPageProps, type DocumentViewerProps, type DocumentViewerRect, DocumentViewerSearch, type DocumentViewerSearchProps, DocumentViewerThumbnails, type DocumentViewerThumbnailsProps, DocumentViewerToolbar, type DocumentViewerToolbarProps };

import * as React from 'react';

type AssetBrowserView = "grid" | "list";
type AssetBrowserSelectionMode = "none" | "single" | "multiple";
type AssetBrowserLayout = "default" | "mobile";
type AssetBrowserItemType = "folder" | "image" | "video" | "audio" | "document" | "archive" | "file";
type AssetBrowserItem = {
    id: string;
    name: string;
    type: AssetBrowserItemType;
    url?: string;
    thumbnailUrl?: string;
    mimeType?: string;
    size?: number;
    updatedAt?: string | Date;
    description?: string;
    metadata?: Record<string, React.ReactNode>;
};
type AssetBrowserProps = Omit<React.ComponentProps<"div">, "onChange"> & {
    items: AssetBrowserItem[];
    view?: AssetBrowserView;
    defaultView?: AssetBrowserView;
    onViewChange?: (view: AssetBrowserView) => void;
    selectionMode?: AssetBrowserSelectionMode;
    selectedItemIds?: string[];
    defaultSelectedItemIds?: string[];
    onSelectionChange?: (itemIds: string[], items: AssetBrowserItem[]) => void;
    onOpenItem?: (item: AssetBrowserItem) => void;
    onUpload?: (files: File[]) => void;
    uploadLabel?: string;
    searchPlaceholder?: string;
    emptyMessage?: React.ReactNode;
    layout?: AssetBrowserLayout;
    showPreview?: boolean;
    virtualized?: boolean;
    estimatedItemHeight?: number;
    maxRenderedItems?: number;
};
type AssetBrowserItemCardProps = React.ComponentProps<"button"> & {
    item: AssetBrowserItem;
    selected?: boolean;
    selectionMode?: AssetBrowserSelectionMode;
};
type AssetBrowserItemRowProps = React.ComponentProps<"button"> & {
    item: AssetBrowserItem;
    selected?: boolean;
    selectionMode?: AssetBrowserSelectionMode;
};
type AssetBrowserPreviewProps = React.ComponentProps<"aside"> & {
    item?: AssetBrowserItem;
};
declare function AssetBrowser({ items, view, defaultView, onViewChange, selectionMode, selectedItemIds, defaultSelectedItemIds, onSelectionChange, onOpenItem, onUpload, uploadLabel, searchPlaceholder, emptyMessage, layout, showPreview, virtualized, estimatedItemHeight: _estimatedItemHeight, maxRenderedItems, className, ...props }: AssetBrowserProps): React.JSX.Element;
declare const AssetBrowserItemCard: React.MemoExoticComponent<({ item, selected, selectionMode, className, ...props }: AssetBrowserItemCardProps) => React.JSX.Element>;
declare const AssetBrowserItemRow: React.MemoExoticComponent<({ item, selected, selectionMode, className, ...props }: AssetBrowserItemRowProps) => React.JSX.Element>;
declare function AssetBrowserPreview({ item, className, ...props }: AssetBrowserPreviewProps): React.JSX.Element;

export { AssetBrowser, type AssetBrowserItem, AssetBrowserItemCard, type AssetBrowserItemCardProps, AssetBrowserItemRow, type AssetBrowserItemRowProps, type AssetBrowserLayout, AssetBrowserPreview, type AssetBrowserPreviewProps, type AssetBrowserProps, type AssetBrowserSelectionMode, type AssetBrowserView };

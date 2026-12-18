import * as React from 'react';

type UploadQueueItemStatus = "queued" | "uploading" | "complete" | "error" | "canceled";
type UploadQueueFile = {
    id: string;
    name: React.ReactNode;
    description?: React.ReactNode;
    sizeLabel?: React.ReactNode;
    progress?: number;
    status: UploadQueueItemStatus;
    error?: React.ReactNode;
    preview?: React.ReactNode;
};
type UploadQueueProps = React.ComponentProps<"div"> & {
    items: readonly UploadQueueFile[];
    emptyState?: React.ReactNode;
    onRetry?: (item: UploadQueueFile) => void;
    onCancel?: (item: UploadQueueFile) => void;
    onRemove?: (item: UploadQueueFile) => void;
};
type UploadQueueItemProps = React.ComponentProps<"div"> & {
    item: UploadQueueFile;
    onRetry?: (item: UploadQueueFile) => void;
    onCancel?: (item: UploadQueueFile) => void;
    onRemove?: (item: UploadQueueFile) => void;
};
declare function UploadQueue({ items, emptyState, onRetry, onCancel, onRemove, className, ...props }: UploadQueueProps): React.JSX.Element;
declare function UploadQueueItem({ item, onRetry, onCancel, onRemove, className, ...props }: UploadQueueItemProps): React.JSX.Element;

export { UploadQueue, type UploadQueueFile, UploadQueueItem, type UploadQueueItemProps, type UploadQueueItemStatus, type UploadQueueProps };

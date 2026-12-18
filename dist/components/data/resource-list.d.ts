import * as React from 'react';
import { Button } from '../stable/button.js';
import { FilterBarFilter } from './filter-bar.js';
import 'class-variance-authority';
import '../stable/button-variants.js';
import 'class-variance-authority/types';
import '../stable/popover.js';
import 'radix-ui';
import './search-field.js';
import '../stable/input.js';

type RefreshIntervalOption = {
    label: React.ReactNode;
    value: number;
};
type RefreshControlProps = Omit<React.ComponentProps<"div">, "onChange"> & {
    autoRefresh?: boolean;
    autoRefreshLabel?: React.ReactNode;
    disabled?: boolean;
    intervalLabel?: string;
    intervalMs?: number;
    intervalOptions?: RefreshIntervalOption[];
    isRefreshing?: boolean;
    lastUpdated?: React.ReactNode;
    onAutoRefreshChange?: (enabled: boolean) => void;
    onIntervalMsChange?: (intervalMs: number) => void;
    onRefresh: () => void;
    refreshLabel?: React.ReactNode;
    refreshingLabel?: React.ReactNode;
};
declare function RefreshControl({ autoRefresh, autoRefreshLabel, disabled, intervalLabel, intervalMs, intervalOptions, isRefreshing, lastUpdated, onAutoRefreshChange, onIntervalMsChange, onRefresh, refreshLabel, refreshingLabel, className, children, ...props }: RefreshControlProps): React.JSX.Element;

type ReorderId = string | number;
type ReorderChange = {
    id: ReorderId;
    fromIndex: number;
    toIndex: number;
};
type ReorderableListProps = React.ComponentProps<"div"> & {
    onReorder?: (change: ReorderChange) => void;
};
type ReorderableItemProps = Omit<React.ComponentProps<"div">, "id"> & {
    id: ReorderId;
    index: number;
    disabled?: boolean;
};
type ReorderHandleProps = Omit<React.ComponentProps<"button">, "disabled" | "ref"> & {
    disabled?: boolean;
};
declare function ReorderableList({ onReorder, className, children, role, ...props }: ReorderableListProps): React.JSX.Element;
declare function ReorderableItem({ id, index, disabled, className, children, role, ...props }: ReorderableItemProps): React.JSX.Element;
declare function ReorderHandle({ disabled, className, children, type, "aria-label": ariaLabel, ...props }: ReorderHandleProps): React.JSX.Element;

type ResourceListStatus = "idle" | "loading" | "empty" | "error";
type ResourceListProps = React.ComponentProps<"section"> & {
    title?: React.ReactNode;
    description?: React.ReactNode;
    toolbar?: React.ReactNode;
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    searchPlaceholder?: string;
    filters?: FilterBarFilter[];
    onClearFilter?: (id: string) => void;
    onClearAll?: () => void;
    filterActions?: React.ReactNode;
    filterChildren?: React.ReactNode;
    selectedCount?: number;
    totalCount?: number;
    selectionLabel?: React.ReactNode;
    onClearSelection?: () => void;
    selectionActions?: React.ReactNode;
    status?: ResourceListStatus;
    loadingLabel?: React.ReactNode;
    emptyTitle?: React.ReactNode;
    emptyDescription?: React.ReactNode;
    errorTitle?: React.ReactNode;
    errorDescription?: React.ReactNode;
    stateActions?: React.ReactNode;
};
declare function ResourceList({ title, description, toolbar, searchValue, onSearchChange, searchPlaceholder, filters, onClearFilter, onClearAll, filterActions, filterChildren, selectedCount, totalCount, selectionLabel, onClearSelection, selectionActions, status, loadingLabel, emptyTitle, emptyDescription, errorTitle, errorDescription, stateActions, className, children, ...props }: ResourceListProps): React.JSX.Element;
declare function ResourceListHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ResourceListToolbar({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ResourceListContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ResourceListResetButton({ children, ...props }: React.ComponentProps<typeof Button>): React.JSX.Element;

type ResourceListContentProps = React.ComponentProps<typeof ResourceListContent>;
type ResourceListHeaderProps = React.ComponentProps<typeof ResourceListHeader>;
type ResourceListResetButtonProps = React.ComponentProps<typeof ResourceListResetButton>;
type ResourceListToolbarProps = React.ComponentProps<typeof ResourceListToolbar>;

export { RefreshControl, type RefreshControlProps, type RefreshIntervalOption, type ReorderChange, ReorderHandle, type ReorderHandleProps, type ReorderId, ReorderableItem, type ReorderableItemProps, ReorderableList, type ReorderableListProps, ResourceList, ResourceListContent, type ResourceListContentProps, ResourceListHeader, type ResourceListHeaderProps, type ResourceListProps, ResourceListResetButton, type ResourceListResetButtonProps, type ResourceListStatus, ResourceListToolbar, type ResourceListToolbarProps };

import * as React from 'react';
import { RowData, ColumnDef, Table, SortingState, ColumnFiltersState, VisibilityState, RowSelectionState, PaginationState, OnChangeFn, Column } from '@tanstack/react-table';
import { Button } from '../stable/button.js';
import 'class-variance-authority';
import '../stable/button-variants.js';
import 'class-variance-authority/types';

type DataGridDensity = "compact" | "comfortable" | "spacious";
type DataGridStatus = "idle" | "loading" | "error" | "empty";
type DataGridColumnFilterKind = "text" | "number" | "date" | "boolean";
type DataGridColumnFilterMeta = {
    dataGridFilter?: DataGridColumnFilterKind | false;
};
type DataGridControlledState = {
    sorting?: SortingState;
    columnFilters?: ColumnFiltersState;
    columnVisibility?: VisibilityState;
    rowSelection?: RowSelectionState;
    globalFilter?: string;
    pagination?: PaginationState;
};
type DataGridServerProps = {
    state?: DataGridControlledState;
    onSortingChange?: OnChangeFn<SortingState>;
    onColumnFiltersChange?: OnChangeFn<ColumnFiltersState>;
    onColumnVisibilityChange?: OnChangeFn<VisibilityState>;
    onRowSelectionChange?: OnChangeFn<RowSelectionState>;
    onGlobalFilterChange?: OnChangeFn<string>;
    onPaginationChange?: OnChangeFn<PaginationState>;
    manualSorting?: boolean;
    manualFiltering?: boolean;
    manualPagination?: boolean;
    pageCount?: number;
    rowCount?: number;
};
declare module "@tanstack/react-table" {
    interface ColumnMeta<TData extends RowData, TValue> extends DataGridColumnFilterMeta {
    }
}
type DataGridProps<TData, TValue = unknown> = Omit<React.ComponentProps<"div">, "children"> & {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    getRowId?: (originalRow: TData, index: number, parent?: {
        id: string;
    }) => string;
    enableRowSelection?: boolean;
    pageSize?: number;
    searchPlaceholder?: string;
    emptyMessage?: React.ReactNode;
    loadingMessage?: React.ReactNode;
    error?: React.ReactNode;
    loading?: boolean;
    density?: DataGridDensity;
    onDensityChange?: (density: DataGridDensity) => void;
    onSelectedRowsChange?: (rows: TData[]) => void;
    toolbar?: React.ReactNode | ((table: Table<TData>) => React.ReactNode);
} & DataGridServerProps;
type DataGridToolbarProps<TData> = React.ComponentProps<"div"> & {
    table?: Table<TData>;
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    searchPlaceholder?: string;
    children?: React.ReactNode;
};
type DataGridPaginationProps<TData> = React.ComponentProps<"div"> & {
    table: Table<TData>;
};
type DataGridColumnHeaderProps<TData, TValue> = React.ComponentProps<"button"> & {
    column: Column<TData, TValue>;
    title: React.ReactNode;
};
type DataGridViewOptionsProps<TData> = React.ComponentProps<typeof Button> & {
    table: Table<TData>;
};
declare function DataGrid<TData, TValue = unknown>({ columns, data, getRowId, enableRowSelection, pageSize, searchPlaceholder, emptyMessage, loadingMessage, error, loading, density, onSelectedRowsChange, toolbar, state: controlledState, onSortingChange, onColumnFiltersChange, onColumnVisibilityChange, onRowSelectionChange, onGlobalFilterChange, onPaginationChange, manualSorting, manualFiltering, manualPagination, pageCount, rowCount, className, ...props }: DataGridProps<TData, TValue>): React.JSX.Element;
declare function DataGridToolbar<TData>({ table, searchValue, onSearchChange, searchPlaceholder, children, className, ...props }: DataGridToolbarProps<TData>): React.JSX.Element;
declare function DataGridPagination<TData>({ table, className, ...props }: DataGridPaginationProps<TData>): React.JSX.Element;
declare function DataGridColumnHeader<TData, TValue>({ column, title, className, ...props }: DataGridColumnHeaderProps<TData, TValue>): React.JSX.Element;
declare function DataGridViewOptions<TData>({ table, className, ...props }: DataGridViewOptionsProps<TData>): React.JSX.Element | null;

export { DataGrid, type DataGridColumnFilterKind, type DataGridColumnFilterMeta, DataGridColumnHeader, type DataGridColumnHeaderProps, type DataGridControlledState, type DataGridDensity, DataGridPagination, type DataGridPaginationProps, type DataGridProps, type DataGridServerProps, type DataGridStatus, DataGridToolbar, type DataGridToolbarProps, DataGridViewOptions, type DataGridViewOptionsProps };

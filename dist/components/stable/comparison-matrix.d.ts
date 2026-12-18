import * as React from 'react';

type ComparisonMatrixCellTone = "positive" | "negative" | "neutral" | "warning";
type ComparisonMatrixColumn = {
    id: string;
    label: React.ReactNode;
    description?: React.ReactNode;
};
type ComparisonMatrixRowData = {
    id: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    values: Record<string, React.ReactNode>;
    toneByColumn?: Partial<Record<string, ComparisonMatrixCellTone>>;
};
type ComparisonMatrixProps = React.ComponentProps<"div"> & {
    columns?: readonly ComparisonMatrixColumn[];
    rows?: readonly ComparisonMatrixRowData[];
    emptyValue?: React.ReactNode;
};
type ComparisonMatrixHeaderProps = React.ComponentProps<"th">;
type ComparisonMatrixRowProps = React.ComponentProps<"tr">;
type ComparisonMatrixCellProps = React.ComponentProps<"td"> & {
    tone?: ComparisonMatrixCellTone;
};
type ComparisonMatrixBadgeProps = React.ComponentProps<"span"> & {
    tone?: ComparisonMatrixCellTone;
};
declare function ComparisonMatrix({ columns, rows, emptyValue, children, className, ...props }: ComparisonMatrixProps): React.JSX.Element;
declare function ComparisonMatrixHeader({ className, ...props }: ComparisonMatrixHeaderProps): React.JSX.Element;
declare function ComparisonMatrixRow({ className, ...props }: ComparisonMatrixRowProps): React.JSX.Element;
declare function ComparisonMatrixCell({ tone, className, ...props }: ComparisonMatrixCellProps): React.JSX.Element;
declare function ComparisonMatrixBadge({ tone, className, ...props }: ComparisonMatrixBadgeProps): React.JSX.Element;

export { ComparisonMatrix, ComparisonMatrixBadge, type ComparisonMatrixBadgeProps, ComparisonMatrixCell, type ComparisonMatrixCellProps, type ComparisonMatrixCellTone, type ComparisonMatrixColumn, ComparisonMatrixHeader, type ComparisonMatrixHeaderProps, type ComparisonMatrixProps, ComparisonMatrixRow, type ComparisonMatrixRowData, type ComparisonMatrixRowProps };

import * as React from 'react';

type AtlasTone = "positive" | "negative" | "neutral" | "warning" | "critical";
type KpiItem = {
    id: React.Key;
    label: React.ReactNode;
    value: React.ReactNode;
    delta?: React.ReactNode;
    tone?: AtlasTone;
    meta?: React.ReactNode;
};
type KpiStripProps = React.ComponentProps<"dl"> & {
    items: readonly KpiItem[];
};
declare function KpiStrip({ items, className, ...props }: KpiStripProps): React.JSX.Element;
type DeltaCellProps = React.ComponentProps<"span"> & {
    value: React.ReactNode;
    delta: number;
    suffix?: React.ReactNode;
    precision?: number;
};
declare function DeltaCell({ value, delta, suffix, precision, className, ...props }: DeltaCellProps): React.JSX.Element;
type MapLegendItem = {
    id: React.Key;
    label: React.ReactNode;
    description?: React.ReactNode;
    color?: string;
    visible?: boolean;
};
type MapLegendProps = React.ComponentProps<"div"> & {
    items: readonly MapLegendItem[];
    onVisibilityChange?: (id: React.Key, visible: boolean) => void;
    title?: React.ReactNode;
};
declare function MapLegend({ items, onVisibilityChange, title, className, ...props }: MapLegendProps): React.JSX.Element;
type OperationalColumn = {
    key: string;
    label: React.ReactNode;
    align?: "left" | "right";
};
type OperationalRow = {
    id: React.Key;
    cells: Readonly<Record<string, React.ReactNode>>;
    tone?: AtlasTone;
};
type OperationalTableProps = React.ComponentProps<"div"> & {
    columns: readonly OperationalColumn[];
    rows: readonly OperationalRow[];
    caption?: React.ReactNode;
};
declare function OperationalTable({ columns, rows, caption, className, ...props }: OperationalTableProps): React.JSX.Element;
type AlertRailItem = {
    id: React.Key;
    title: React.ReactNode;
    detail?: React.ReactNode;
    timestamp?: React.ReactNode;
    severity?: Exclude<AtlasTone, "positive" | "negative">;
};
type AlertRailProps = React.ComponentProps<"ol"> & {
    items: readonly AlertRailItem[];
};
declare function AlertRail({ items, className, ...props }: AlertRailProps): React.JSX.Element;
type SparklineCellProps = React.ComponentProps<"div"> & {
    values: readonly number[];
    value?: React.ReactNode;
    label?: React.ReactNode;
    width?: number;
    height?: number;
};
declare function SparklineCell({ values, value, label, width, height, className, ...props }: SparklineCellProps): React.JSX.Element;

export { AlertRail, type AlertRailItem, type AlertRailProps, type AtlasTone, DeltaCell, type DeltaCellProps, type KpiItem, KpiStrip, type KpiStripProps, MapLegend, type MapLegendItem, type MapLegendProps, type OperationalColumn, type OperationalRow, OperationalTable, type OperationalTableProps, SparklineCell, type SparklineCellProps };

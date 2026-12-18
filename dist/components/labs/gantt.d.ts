import * as React from 'react';

type GanttDateInput = Date | string | number;
type GanttScale = "day" | "week" | "month";
type GanttTaskStatus = "pending" | "active" | "done" | "blocked";
type GanttTask = {
    id: string;
    label: string;
    start: GanttDateInput;
    end?: GanttDateInput;
    progress?: number;
    status?: GanttTaskStatus;
    color?: string;
    group?: string;
    groupLabel?: string;
    dependencies?: string[];
    children?: GanttTask[];
    milestone?: boolean;
    disabled?: boolean;
    metadata?: Record<string, unknown>;
};
type GanttMarker = {
    id: string;
    date: GanttDateInput;
    label?: string;
    color?: string;
};
type GanttProps = Omit<React.ComponentProps<"figure">, "onSelect"> & {
    tasks: GanttTask[];
    markers?: GanttMarker[];
    ariaLabel?: string;
    caption?: React.ReactNode;
    startDate?: GanttDateInput;
    endDate?: GanttDateInput;
    scale?: GanttScale;
    columnWidth?: number;
    rowHeight?: number;
    labelWidth?: number;
    selectedTaskId?: string | null;
    onTaskSelect?: (task: GanttTask) => void;
    expandedTaskIds?: string[];
    defaultExpandedTaskIds?: string[];
    onExpandedTaskIdsChange?: (taskIds: string[]) => void;
    showToday?: boolean;
    today?: GanttDateInput;
    showDependencyLines?: boolean;
    showProgressLabels?: boolean;
    taskRenderer?: (task: GanttTask, context: {
        selected: boolean;
        progress: number;
        color: string;
    }) => React.ReactNode;
    emptyLabel?: string;
    formatDate?: (date: Date, scale: GanttScale) => string;
    virtualized?: boolean;
    visibleTaskWindow?: {
        start: number;
        end: number;
    };
};
type NormalizedGanttTask = GanttTask & {
    startDate: Date;
    endDate: Date;
    depth: number;
    parentId?: string;
    hasChildren: boolean;
};
type GanttDateRange = {
    start: Date;
    end: Date;
};
type GanttTick = {
    id: string;
    start: Date;
    end: Date;
    label: string;
    major: boolean;
};
type GanttTaskMetrics = {
    left: number;
    width: number;
    center: number;
};
declare function Gantt({ tasks, markers, ariaLabel, caption, startDate, endDate, scale, columnWidth, rowHeight, labelWidth, selectedTaskId, onTaskSelect, expandedTaskIds, defaultExpandedTaskIds, onExpandedTaskIdsChange, showToday, today, showDependencyLines, showProgressLabels, taskRenderer, emptyLabel, formatDate, virtualized, visibleTaskWindow, className, ...props }: GanttProps): React.JSX.Element;
declare function normalizeGanttTasks(tasks: GanttTask[]): NormalizedGanttTask[];
declare function getGanttParentTaskIds(tasks: NormalizedGanttTask[]): string[];
declare function getVisibleGanttTasks(tasks: NormalizedGanttTask[], expandedTaskIds: ReadonlySet<string>): NormalizedGanttTask[];
declare function parseGanttDate(input: GanttDateInput): Date;
declare function getGanttDateRange(tasks: NormalizedGanttTask[], options?: {
    markers?: Date[];
    startDate?: GanttDateInput;
    endDate?: GanttDateInput;
    today?: GanttDateInput;
}): GanttDateRange;
declare function getGanttTicks(range: GanttDateRange, scale?: GanttScale, formatDate?: (date: Date, scale: GanttScale) => string): GanttTick[];
declare function getGanttTaskMetrics(task: NormalizedGanttTask, range: GanttDateRange, dayWidth: number): GanttTaskMetrics;
declare function formatGanttDate(date: Date, scale?: GanttScale): string;
declare function getGanttDayDiff(start: Date, end: Date): number;

export { Gantt, type GanttDateInput, type GanttDateRange, type GanttMarker, type GanttProps, type GanttScale, type GanttTask, type GanttTaskMetrics, type GanttTaskStatus, type GanttTick, type NormalizedGanttTask, formatGanttDate, getGanttDateRange, getGanttDayDiff, getGanttParentTaskIds, getGanttTaskMetrics, getGanttTicks, getVisibleGanttTasks, normalizeGanttTasks, parseGanttDate };

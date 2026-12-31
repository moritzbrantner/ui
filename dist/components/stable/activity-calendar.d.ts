import * as React from 'react';

type ActivityCalendarVariant = "year" | "months" | "compact";

type ActivityCalendarDay = {
    date: string;
    value: number;
    label?: string;
};
type ActivityCalendarLegendLabels = {
    less?: React.ReactNode;
    more?: React.ReactNode;
};
type ActivityCalendarProps = Omit<React.ComponentProps<"div">, "children"> & {
    data: readonly ActivityCalendarDay[];
    /** First day shown, as `YYYY-MM-DD`. */
    startDate?: string;
    /** Last day shown, as `YYYY-MM-DD`. Without either date the range ends on the reader's today. */
    endDate?: string;
    levels?: number;
    weekStartsOn?: 0 | 1;
    variant?: ActivityCalendarVariant;
    showMonthLabels?: boolean;
    showWeekdayLabels?: boolean;
    showLegend?: boolean;
    locale?: string | readonly string[];
    legendLabels?: ActivityCalendarLegendLabels;
    formatTooltip?: (day: ActivityCalendarDay) => React.ReactNode;
    formatValue?: (value: number) => string;
    onDayClick?: (day: ActivityCalendarDay) => void;
};
declare function ActivityCalendar({ data, startDate, endDate, levels, weekStartsOn, variant, showMonthLabels, showWeekdayLabels, showLegend, locale, legendLabels, formatTooltip, formatValue, onDayClick, className, "aria-label": ariaLabel, ...props }: ActivityCalendarProps): React.JSX.Element;

export { ActivityCalendar, type ActivityCalendarDay, type ActivityCalendarLegendLabels, type ActivityCalendarProps, type ActivityCalendarVariant };
